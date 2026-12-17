"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import type { Map as MlMap, LngLatBoundsLike } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { bun, plain } from "./bun";
import { CHIHOU, CHO_AT, KEN, KEN_BY, KEN_E, choName, type Ken } from "@/lib/manabi/chizucho";
import { TH, TOI, TOI_BY, type Toi } from "@/lib/manabi/chizucho-toi";
import { KEN_GEO } from "@/lib/manabi/chizucho-geo";

/*
 * まなびの 地図帳(/manabi/chizucho)。
 * 2026-12-17 たか「丸暗記させるのは嫌。でも地図帳的な機能は持たせたい」「Googleマップの時代なので、チープにしすぎない」。
 *
 * - 地図は MapLibre(WebGL)。指で つまんで 大きく、なめらかに 動かせる。形は Natural Earth の 本物の 形、
 *   下じきに 国土地理院の 陰影起伏図(山の でこぼこ。字の ない タイル)を うすく かさねる。
 * - 県を 押すと 下(大きい 画面は 左)に カードが 出て、県庁の ある 市・気候・よく 知られて いる もの・となりの 県。
 * - おぼえる テストは おかない。ひらいた 数も 数えない(たか 12/17「開いてからがスタート。開くことが目的化しても仕方ない」)。
 * - 「問いから さがす」: みかんが たくさん とれるのは どこ? を 押すと、その 県が 光る。
 * - 地名の ふだは DOM で 出す(ふりがなを つける ため)。かさなる ふだは かくす(大きい 県を さき)。
 * - 日野原市は 架空の まちなので、この 地図には おかない。
 * 入口: ?ken=12(その 県を ひらく)・?toi=mikan・?from=shakai4/todoufuken(単元へ もどる)
 */

const JAPAN: LngLatBoundsLike = [[122.9, 24.0], [146.0, 45.6]];
const SEA = "#d8ebf3";
const LAND_OUT = "#ece9e1";
const BLANK = "#fbfaf6";
const HI = "#f08a3c";

const noop = () => () => {};
/** 単元から 来たとき(?from=shakai4/todoufuken) */
const readFrom = () => new URLSearchParams(location.search).get("from");

/** 県名の さがす用(ひらがな・漢字・「県」なし どれでも) */
const norm = (s: string) => s.replace(/\s/g, "").replace(/[ァ-ン]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60));
/** 漢字だけ(ふりがなを とる) */
const kanji = (s: string) => s.replace(/\{[^}]*\}/g, "");
/** 地図の ふだ: 「県」「都」「府」を とる(北海道は そのまま) */
const short = (k: Ken) => (k.c === 1 ? "北海道" : kanji(k.name).replace(/[都府県]$/, ""));
const shortYomi = (k: Ken) => (k.c === 1 ? k.yomi : k.yomi.replace(/(けん|と|ふ)$/, ""));
function search(q: string): Ken[] {
  const n = norm(q);
  if (!n) return [];
  return KEN.filter((k) => k.yomi.startsWith(n) || kanji(k.name).startsWith(n) || short(k).startsWith(n) || (n.length >= 2 && k.yomi.includes(n))).slice(0, 6);
}

/** 大きい 県から ふだを 出す(かさなったら 小さい ほうを かくす) */
const FIRST = [13, 1, 27, 47];
const ORDER = [...KEN].sort((a, b) => {
  const s = (k: Ken) => {
    const [w, so, e, n] = KEN_GEO[k.c].box;
    return FIRST.includes(k.c) ? 100 - FIRST.indexOf(k.c) : (e - w) * (n - so);
  };
  return s(b) - s(a);
});

export default function Chizucho({ units = {} }: { /** 単元から 来たときの「もどる」(教科/単元 → 単元の 題) */ units?: Record<string, string> }) {
  const box = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MlMap | null>(null);
  const tags = useRef<Map<number, HTMLElement>>(new Map());
  const choRef = useRef<{ el: HTMLElement; marker: import("maplibre-gl").Marker } | null>(null);
  const [ready, setReady] = useState(false);
  const [broken, setBroken] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const [toi, setToi] = useState<Toi | null>(null);
  // 問いは 1つずつ。ならびは 地図が できたら まぜる(はじめの 表示は いつも 同じに して、サーバーと そろえる)
  const [order, setOrder] = useState<number[]>(() => TOI.map((_, i) => i));
  const [qi, setQi] = useState(0);
  const cur = TOI[order[qi % order.length]];
  // 地方の 色(はじめは ぬって おく。白地図にも できる)
  const [color, setColor] = useState(true);
  const [q, setQ] = useState("");
  const from = useSyncExternalStore(noop, readFrom, () => null);
  const hits = useMemo(() => search(q), [q]);

  // ---------- 地図を つくる(1回だけ) ----------
  useEffect(() => {
    let dead = false;
    let map: MlMap | null = null;
    const tagEls = tags.current;
    (async () => {
      const mod = await import("maplibre-gl");
      // UMD なので、まとめかたに よって default の 下に 入る
      const ml = ((mod as unknown as { default?: typeof mod }).default ?? mod) as typeof mod;
      if (dead || !box.current) return;
      // worker は 配布物を そのまま 読む(scripts/copy-ort.mjs が public/maplibre に 置く)。まとめ直した worker は 本番で 動かなかった
      ml.setWorkerUrl(`${location.origin}/maplibre/maplibre-gl-csp-worker.js`);
      let m: MlMap;
      try {
        m = new ml.Map({
          container: box.current,
          bounds: JAPAN,
          fitBoundsOptions: { padding: 12 },
          maxBounds: [[112, 16], [158, 52]],
          minZoom: 3,
          maxZoom: 10,
          dragRotate: false,
          pitchWithRotate: false,
          touchPitch: false,
          attributionControl: false,
          style: {
            version: 8,
            // 形の データは worker(blob)が 読むので、ページの 場所からの 絶対 URL に する
            sources: {
              mawari: { type: "geojson", data: `${location.origin}/manabi/chizucho/mawari.json` },
              ken: { type: "geojson", data: `${location.origin}/manabi/chizucho/nihon.json`, promoteId: "c" },
              // 国土地理院タイル(陰影起伏図)。字の ない 山の でこぼこ。出典の 表示が いる
              hill: {
                type: "raster",
                tiles: ["https://cyberjapandata.gsi.go.jp/xyz/hillshademap/{z}/{x}/{y}.png"],
                tileSize: 256,
                minzoom: 2,
                maxzoom: 16,
                attribution: '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院</a>',
              },
            },
            layers: [
              { id: "sea", type: "background", paint: { "background-color": SEA } },
              { id: "riku", type: "fill", source: "mawari", filter: ["==", ["get", "k"], "riku"], paint: { "fill-color": LAND_OUT } },
              {
                id: "ken",
                type: "fill",
                source: "ken",
                paint: {
                  "fill-color": [
                    "case",
                    ["boolean", ["feature-state", "hi"], false], HI,
                    ["boolean", ["feature-state", "on"], false], ["coalesce", ["feature-state", "col"], BLANK],
                    BLANK,
                  ],
                  "fill-opacity": ["case", ["boolean", ["feature-state", "dim"], false], 0.45, 1],
                  "fill-color-transition": { duration: 450 },
                  "fill-opacity-transition": { duration: 450 },
                },
              },
              { id: "hill", type: "raster", source: "hill", paint: { "raster-opacity": ["interpolate", ["linear"], ["zoom"], 4, 0.22, 8, 0.38], "raster-fade-duration": 250 } },
              { id: "mizu", type: "fill", source: "mawari", filter: ["==", ["get", "k"], "mizu"], paint: { "fill-color": SEA } },
              { id: "sakai", type: "line", source: "ken", paint: { "line-color": "#9aa3ad", "line-width": ["interpolate", ["linear"], ["zoom"], 4, 0.5, 9, 1.6], "line-opacity": 0.8 } },
              {
                id: "sel",
                type: "line",
                source: "ken",
                paint: {
                  "line-color": "#1e2246",
                  "line-width": ["interpolate", ["linear"], ["zoom"], 4, ["case", ["boolean", ["feature-state", "sel"], false], 2, 0], 9, ["case", ["boolean", ["feature-state", "sel"], false], 3.5, 0]],
                },
              },
            ],
          },
        });
      } catch {
        setBroken(true);
        return;
      }
      map = m;
      mapRef.current = m;
      m.touchZoomRotate.disableRotation();
      m.keyboard.disableRotation();
      m.addControl(new ml.AttributionControl({ compact: true, customAttribution: "形: Natural Earth" }), "bottom-right");

      // 県の ふだ(DOM)
      for (const k of KEN) {
        const el = document.createElement("button");
        el.type = "button";
        el.className = "czc-tag";
        el.dataset.c = String(k.c);
        el.setAttribute("aria-label", kanji(k.name));
        el.tabIndex = -1;
        el.innerHTML = `<b>${short(k)}</b><small>${shortYomi(k)}</small>`;
        el.addEventListener("click", (e) => {
          e.stopPropagation();
          window.dispatchEvent(new CustomEvent("czc:pick", { detail: k.c }));
        });
        new ml.Marker({ element: el, anchor: "center" }).setLngLat(KEN_GEO[k.c].at).addTo(m);
        tags.current.set(k.c, el);
      }

      // 県庁の ある 所の ◎(えらんだ 県だけ 出す)
      {
        const el = document.createElement("div");
        el.className = "czc-cho";
        el.hidden = true;
        el.innerHTML = "<i></i><span></span>";
        const marker = new ml.Marker({ element: el, anchor: "left", offset: [-8, 0] }).setLngLat(CHO_AT[1]).addTo(m);
        choRef.current = { el, marker };
      }

      m.on("click", "ken", (e) => {
        const c = e.features?.[0]?.properties?.c;
        if (c) window.dispatchEvent(new CustomEvent("czc:pick", { detail: Number(c) }));
      });
      m.on("click", (e) => {
        if (!m.queryRenderedFeatures(e.point, { layers: ["ken"] }).length) window.dispatchEvent(new CustomEvent("czc:pick", { detail: 0 }));
      });
      m.on("mouseenter", "ken", () => (m.getCanvas().style.cursor = "pointer"));
      m.on("mouseleave", "ken", () => (m.getCanvas().style.cursor = ""));
      m.on("error", () => {}); // 山の でこぼこの タイルが とどかなくても 地図は 動かす
      // 「load」は 山の でこぼこの タイルを ぜんぶ まつので、県の 形が 読めた ところで 始める
      let started = false;
      const start = () => {
        if (dead || started) return;
        started = true;
        setReady(true);
        const p = new URLSearchParams(location.search);
        const k = Number(p.get("ken"));
        // ぬりや ふだの 用意が できてから うごかす
        setTimeout(() => {
          const want = TOI.findIndex((t) => t.id === p.get("toi"));
          const o = TOI.map((_, i) => i);
          for (let i = o.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [o[i], o[j]] = [o[j], o[i]];
          }
          if (want >= 0) o.unshift(...o.splice(o.indexOf(want), 1));
          setOrder(o);
          setQi(0);
          if (KEN_BY[k]) window.dispatchEvent(new CustomEvent("czc:pick", { detail: k }));
          else if (p.get("toi")) window.dispatchEvent(new CustomEvent("czc:toi", { detail: p.get("toi") }));
        }, 60);
      };
      m.on("sourcedata", (e) => {
        if (e.sourceId === "ken" && e.isSourceLoaded) start();
      });
      m.once("load", start);
    })();
    return () => {
      dead = true;
      map?.remove();
      mapRef.current = null;
      tagEls.clear();
      choRef.current = null;
    };
  }, []);

  // ---------- 地名の ふだを かさならない ように ----------
  const layoutTags = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;
    const placed: [number, number, number, number][] = [];
    const want = new Set<number>([...(sel ? [sel] : []), ...(toi?.ans ?? [])]);
    const order = [...ORDER.filter((k) => want.has(k.c)), ...ORDER.filter((k) => !want.has(k.c))];
    for (const k of order) {
      const el = tags.current.get(k.c);
      if (!el) continue;
      const p = map.project(KEN_GEO[k.c].at);
      const w = (short(k).length * 14 + 14) / 2;
      const h = 17;
      const r: [number, number, number, number] = [p.x - w, p.y - h, p.x + w, p.y + h];
      const hit = placed.some((o) => r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1]);
      const show = !hit;
      el.classList.toggle("off", !show);
      el.classList.toggle("sel", k.c === sel);
      el.classList.toggle("hi", !!toi?.ans.includes(k.c));
      if (show) placed.push(r);
    }
  }, [sel, toi]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    let raf = 0;
    const f = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(layoutTags);
    };
    f();
    map.on("move", f);
    map.on("resize", f);
    return () => {
      cancelAnimationFrame(raf);
      map.off("move", f);
      map.off("resize", f);
    };
  }, [ready, layoutTags]);

  // ---------- 県の ぬり(地方の 色・光る・えらんだ) ----------
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !ready) return;
    for (const k of KEN) {
      map.setFeatureState(
        { source: "ken", id: k.c },
        {
          on: color,
          col: CHIHOU[k.chihou].color,
          hi: !!toi?.ans.includes(k.c),
          dim: !!toi && !toi.ans.includes(k.c),
          sel: k.c === sel,
        },
      );
    }
  }, [ready, toi, sel, color]);

  // 県庁の ◎
  useEffect(() => {
    const c = choRef.current;
    if (!c || !ready) return;
    if (!sel) {
      c.el.hidden = true;
      return;
    }
    c.marker.setLngLat(CHO_AT[sel]);
    c.el.querySelector("span")!.textContent = kanji(KEN_BY[sel].cho).replace(/\(.*\)$/, "");
    // 出しなおして ぽんと 出す
    c.el.hidden = true;
    void c.el.offsetWidth;
    c.el.hidden = false;
  }, [sel, ready]);

  // ---------- うごき ----------
  const pad = useCallback(() => {
    const wide = window.matchMedia("(min-width: 900px)").matches;
    const h = box.current?.clientHeight ?? 600;
    return wide ? { top: 150, bottom: 60, left: 440, right: 80 } : { top: 80, bottom: Math.round(h * 0.48), left: 32, right: 64 };
  }, []);

  const fly = useCallback(
    (b: LngLatBoundsLike, maxZoom = 7.2) => {
      mapRef.current?.fitBounds(b, { padding: pad(), maxZoom, duration: 900, essential: false });
    },
    [pad],
  );

  const pick = useCallback(
    (c: number) => {
      if (!c) {
        setSel(null);
        return;
      }
      setSel(c);
      setQ("");
      const [w, s, e, n] = KEN_GEO[c].box;
      fly([[w, s], [e, n]], 7);
    },
    [fly],
  );

  useEffect(() => {
    const on = (e: Event) => pick((e as CustomEvent<number>).detail);
    window.addEventListener("czc:pick", on);
    return () => window.removeEventListener("czc:pick", on);
  }, [pick]);

  const ask = useCallback(
    (t: Toi | null) => {
      setToi(t);
      setSel(null);
      if (!t) return;
      let w = 180, s = 90, e = -180, n = -90;
      for (const c of t.ans) {
        const b = KEN_GEO[c].box;
        w = Math.min(w, b[0]); s = Math.min(s, b[1]); e = Math.max(e, b[2]); n = Math.max(n, b[3]);
      }
      fly([[w, s], [e, n]], 6.4);
    },
    [fly],
  );

  const nextToi = () => {
    setQi((i) => i + 1);
    home();
  };

  const home = () => {
    setSel(null);
    setToi(null);
    mapRef.current?.fitBounds(JAPAN, { padding: 12, duration: 900 });
  };

  // 入口(?ken= / ?toi=)は 地図が できた ときに 1回だけ(load で 送る)
  useEffect(() => {
    const on = (e: Event) => {
      const t = TOI_BY[(e as CustomEvent<string>).detail];
      if (t) ask(t);
    };
    window.addEventListener("czc:toi", on);
    return () => window.removeEventListener("czc:toi", on);
  }, [ask]);

  // Esc で とじる
  useEffect(() => {
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (sel) setSel(null);
      else if (toi) setToi(null);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [sel, toi]);

  const k = sel ? KEN_BY[sel] : null;
  const back = from && units[from] ? { href: `/manabi/${from}`, title: units[from] } : null;

  return (
    <div className="czc" data-sheet={k || toi ? "on" : undefined}>
      <div className="czc-map" ref={box} aria-label="日本の 地図。県を 押すと、その 県の ことが 出ます。" role="region" />
      {broken && <p className="czc-broken">{bun("この 画面{がめん}では 地図{ちず}を 出{だ}せませんでした。下{した}の 名前{なまえ}から 県{けん}を えらんでね。")}</p>}

      {/* 上: もどる・さがす・問い */}
      <div className="czc-top">
        <div className="czc-bar">
          {back ? (
            <Link className="czc-back" href={back.href} aria-label={`「${plain(back.title)}」に もどる`}>
              <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
            </Link>
          ) : null}
          <label className="czc-search">
            <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true"><circle cx={10.5} cy={10.5} r={6.5} fill="none" stroke="currentColor" strokeWidth={2.6} /><path d="M15.5 15.5 20 20" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" /></svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && hits[0]) pick(hits[0].c);
              }}
              placeholder="県の 名前で さがす"
              aria-label="県の 名前で さがす"
              enterKeyHint="search"
            />
            {q && (
              <button type="button" className="czc-x" aria-label="けす" onClick={() => setQ("")}>
                <svg viewBox="0 0 24 24" width={16} height={16} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
              </button>
            )}
          </label>
          {q && (
            <ul className="czc-hits" role="listbox" aria-label="さがした 県">
              {hits.length ? (
                hits.map((h) => (
                  <li key={h.c}>
                    <button type="button" onClick={() => pick(h.c)}>
                      <i style={{ background: CHIHOU[h.chihou].color }} aria-hidden="true" />
                      <span>{bun(h.name)}</span>
                      <small>{bun(CHIHOU[h.chihou].name)}</small>
                    </button>
                  </li>
                ))
              ) : (
                <li className="none">{bun("見{み}つからないよ。ひらがなでも さがせるよ。")}</li>
              )}
            </ul>
          )}
        </div>
        {!toi && cur && (
          <div className="czc-q1" key={cur.id} aria-live="polite">
            <p className="czc-q1-th">{bun(TH[cur.th])}</p>
            <p className="czc-q1-q">{bun(cur.q)}</p>
            <div className="czc-q1-do">
              <button type="button" className="see" onClick={() => ask(cur)}>
                {bun("地図{ちず}で 見{み}る")}
              </button>
              <button type="button" className="next" onClick={() => setQi((i) => i + 1)}>
                {bun("ほかの 問{と}い")}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 右: 大きく・小さく・ぜんたい */}
      <div className="czc-zoom">
        <button type="button" aria-label="大きく" onClick={() => mapRef.current?.zoomIn()}>
          <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
        </button>
        <button type="button" aria-label="小さく" onClick={() => mapRef.current?.zoomOut()}>
          <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true"><path d="M5 12h14" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
        </button>
        <button type="button" aria-label="日本 ぜんたい" onClick={home}>
          <svg viewBox="0 0 24 24" width={20} height={20} aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>

      {/* ぬりかた */}
      {!k && !toi && (
        <div className="czc-foot">
          <button type="button" className="czc-mode" role="switch" aria-checked={color} onClick={() => setColor(!color)}>
            {bun("地方{ちほう}の 色{いろ}")}
            <i aria-hidden="true" />
          </button>
        </div>
      )}

      {/* 県の カード */}
      {k && (
        <section className="czc-sheet" aria-label={plain(k.name)} key={k.c}>
          <button type="button" className="czc-close" aria-label="とじる" onClick={() => setSel(null)}>
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
          </button>
          <p className="czc-chihou">
            <i style={{ background: CHIHOU[k.chihou].color }} aria-hidden="true" />
            {bun(CHIHOU[k.chihou].name)}
          </p>
          <h2>{bun(k.name)}</h2>
          {KEN_E[k.c] && (
            <div className="czc-e">
              <Image src={`/manabi/photo/chizucho-${k.c}.webp`} alt={KEN_E[k.c]} width={1200} height={896} sizes="(min-width: 900px) 340px, 92vw" quality={85} />
            </div>
          )}
          <dl>
            <div>
              <dt>{bun(`${choName(k)}の ある 所{ところ}`)}</dt>
              <dd>{bun(k.cho)}</dd>
            </div>
            <div>
              <dt>{bun("土地{とち}と 天気{てんき}")}</dt>
              <dd>{bun(k.kikou)}</dd>
            </div>
          </dl>
          <h3>{bun("よく 知{し}られて いる もの")}</h3>
          <ul className="czc-toku">
            {k.toku.map((t) => (
              <li key={t.t}>{bun(t.t)}</li>
            ))}
          </ul>
          {KEN_GEO[k.c].nb.length > 0 && (
            <>
              <h3>{bun("となりの 県{けん}")}</h3>
              <ul className="czc-nb">
                {KEN_GEO[k.c].nb.map((c) => (
                  <li key={c}>
                    <button type="button" onClick={() => pick(c)}>
                      <i style={{ background: CHIHOU[KEN_BY[c].chihou].color }} aria-hidden="true" />
                      {bun(KEN_BY[c].name)}
                    </button>
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>
      )}

      {/* 問いの カード */}
      {!k && toi && (
        <section className="czc-sheet" aria-label={plain(toi.q)}>
          <button type="button" className="czc-close" aria-label="とじる" onClick={() => setToi(null)}>
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth={3} strokeLinecap="round" /></svg>
          </button>
          <h2 className="czc-q">{bun(toi.q)}</h2>
          <p className="czc-note">{bun(toi.note)}</p>
          <ul className="czc-nb">
            {toi.ans.map((c) => (
              <li key={c}>
                <button type="button" onClick={() => pick(c)}>
                  <i style={{ background: HI }} aria-hidden="true" />
                  {bun(KEN_BY[c].name)}
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="czc-next" onClick={nextToi}>
            {bun("つぎの 問{と}い")}
            <svg viewBox="0 0 24 24" width={18} height={18} aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </section>
      )}

      {/* 地図が 出せない ときと、読みあげ用の 一覧 */}
      <nav className={broken ? "czc-list" : "czc-list czc-sr"} aria-label="都道府県の 一覧">
        <ul>
          {KEN.map((x) => (
            <li key={x.c}>
              <button type="button" onClick={() => pick(x.c)}>{bun(x.name)}</button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
