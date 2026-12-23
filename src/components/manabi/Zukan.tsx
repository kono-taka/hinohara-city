"use client";

import { useLeave } from "@/lib/manabi/kirikae";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { bun } from "./bun";
import { Illust } from "./Illust";
import { KINDS, KISETSU, ZUKAN, type Kisetsu, type ZukanItem, type ZukanKind } from "@/lib/manabi/zukan";

/*
 * みぢかな 草花と 虫の ずかん(/manabi/zukan)。
 * 草花・虫を きりかえ、きせつで しぼり、カードを ひらくと 見分ける ところ・どこに いるか・豆ちしき。
 * 「見つけた!」は 子どもが 外で 見つけたら 自分で つける しるし(端末の 中だけ。ごほうび・ランキングは なし)。
 * 入口は #kusa / #mushi で どちらを ひらくか えらべる(単元からの リンク)。
 */
const KEY = "manabi:zukan:v1";
const KLABEL: Record<Kisetsu, string> = { haru: "はる", natsu: "なつ", aki: "あき", fuyu: "ふゆ" };

const subs = new Set<() => void>();
function subscribe(cb: () => void) {
  subs.add(cb);
  window.addEventListener("storage", cb);
  window.addEventListener("hashchange", cb);
  return () => {
    subs.delete(cb);
    window.removeEventListener("storage", cb);
    window.removeEventListener("hashchange", cb);
  };
}
const readRaw = () => {
  try {
    return localStorage.getItem(KEY) || "{}";
  } catch {
    return "{}";
  }
};

/** 見つけた しるし(端末の 中だけ) */
function useFound() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "{}");
  const found = useMemo<Record<string, true>>(() => {
    try {
      return JSON.parse(raw);
    } catch {
      return {};
    }
  }, [raw]);
  const toggle = (id: string) => {
    const next = { ...found };
    if (next[id]) delete next[id];
    else next[id] = true;
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    subs.forEach((f) => f());
  };
  return { found, toggle };
}

/** 単元から 来たとき(?from=rika3/konchu) */
const readFrom = () => new URLSearchParams(location.search).get("from");

/** #kusa / #mushi */
const readHash = (): ZukanKind | null => {
  const h = location.hash.slice(1);
  return h === "kusa" || h === "mushi" ? h : null;
};

function Photo({ it, sizes }: { it: ZukanItem; sizes: string }) {
  if (!it.photo) {
    return (
      <span className="zk-ph zk-none" aria-hidden>
        <Illust name={it.kind === "kusa" ? "leaf" : "bug"} size={56} />
      </span>
    );
  }
  return (
    <span className="zk-ph">
      <Image src={it.photo} alt={it.alt} width={1200} height={896} sizes={sizes} quality={90} />
    </span>
  );
}

export default function Zukan({ items = ZUKAN, units = {} }: { items?: ZukanItem[]; units?: Record<string, string> }) {
  const fromKey = useSyncExternalStore(subscribe, readFrom, () => null);
  const from = fromKey && units[fromKey] ? { href: `/manabi/${fromKey}`, title: units[fromKey] } : null;
  const hashKind = useSyncExternalStore(subscribe, readHash, () => null);
  const [picked, setKind] = useState<ZukanKind | null>(null);
  const kind: ZukanKind = picked ?? hashKind ?? "kusa";
  const [season, setSeason] = useState<Kisetsu | "all">("all");
  const [open, setOpen] = useState<ZukanItem | null>(null);
  const [item, leaving] = useLeave(open);
  // 押した カードの 場所(画面の まん中からの きょり)。窓は そこから ひらく
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const { found, toggle } = useFound();

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const all = items.filter((x) => x.kind === kind);
  const list = useMemo(() => all.filter((x) => season === "all" || x.kisetsu.includes(season)), [all, season]);
  const n = all.filter((x) => found[x.id]).length;

  return (
    <>
      {from && (
        <Link className="zk-back-unit" href={from.href}>← {bun(`「${from.title}」に もどる`)}</Link>
      )}
      <div className="zk-tabs" role="tablist" aria-label="草花か 虫か">
        {KINDS.map((k) => (
          <button key={k.key} type="button" role="tab" aria-selected={kind === k.key} onClick={() => { setKind(k.key); setSeason("all"); history.replaceState(null, "", `#${k.key}`); }}>
            {bun(k.label)}
          </button>
        ))}
      </div>
      <p className="zk-lead">
        {bun(kind === "kusa" ? "校庭{こうてい}や 道{みち}ばたで 見{み}つかる 草{くさ}花{ばな}。" : "校庭{こうてい}や 道{みち}ばたで 見{み}つかる 虫{むし}。あしが 6本{ぽん}で、体{からだ}が 頭{あたま}・むね・はらの 3つに 分{わ}かれる 虫{むし}を、こん虫{ちゅう}と いうよ。")}
      </p>
      <p className="zk-how">{bun("外{そと}で 本物{ほんもの}を 見{み}つけたら、「見{み}つけた!」を おそう。")}</p>
      <p className="zk-q">{bun("いつ 見{み}られる?")}</p>
      <div className="zk-season" role="group" aria-label="いつ 見られるかで えらぶ">
        <button type="button" aria-pressed={season === "all"} onClick={() => setSeason("all")}>ぜんぶ</button>
        {KISETSU.filter((s) => all.some((x) => x.kisetsu.includes(s.key))).map((s) => (
          <button key={s.key} type="button" aria-pressed={season === s.key} onClick={() => setSeason(s.key)}>{s.label}</button>
        ))}
      </div>
      <p className="zk-sum" aria-live="polite">
        {season === "all" ? (
          <>
            <b>{all.length}</b>しゅるい ちゅう <b>{n}</b>しゅるい {bun("見{み}つけたよ")}
          </>
        ) : (
          <>
            {KLABEL[season]}に {bun(kind === "kusa" ? "見{み}られる 草{くさ}花{ばな}は" : "見{み}られる 虫{むし}は")} <b>{list.length}</b>しゅるい
          </>
        )}
      </p>
      <ul className="zk-grid">
        {list.map((it) => (
          <li key={it.id}>
            <button type="button" className={found[it.id] ? "zk-card got" : "zk-card"} onClick={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setOrigin({ x: r.left + r.width / 2 - window.innerWidth / 2, y: r.top + r.height / 2 - window.innerHeight / 2 });
              setOpen(it);
            }}>
              <Photo it={it} sizes="(min-width: 640px) 240px, 50vw" />
              <span className="zk-name" style={{ ["--n" as string]: it.name.length }}>{it.name}</span>
              {found[it.id] && <span className="zk-stamp">見{"​"}つけた</span>}
            </button>
          </li>
        ))}
      </ul>

      {item && (
        <div className={`zk-back${leaving ? " is-leaving" : ""}`} onClick={() => setOpen(null)}>
          <div className="zk-dlg" style={{ ["--ox" as string]: `${origin.x}px`, ["--oy" as string]: `${origin.y}px` }} role="dialog" aria-modal="true" aria-labelledby="zk-dlg-h" onClick={(e) => e.stopPropagation()}>
            <Photo it={item} sizes="(min-width: 640px) 600px, 100vw" />
            <div className="zk-body">
              <h2 id="zk-dlg-h">{item.name}</h2>
              <p className="zk-tags">
                <span className="zk-when">{bun("見{み}られる きせつ:")} {item.kisetsu.map((k) => KLABEL[k]).join("・")}</span>
                {item.kind === "mushi" && (item.konchu ? <span className="zk-k">{bun("こん虫{ちゅう}")}</span> : <span className="zk-nk">{bun("こん虫{ちゅう}では ない")}</span>)}
              </p>
              <dl>
                <dt>{bun("ここを 見{み}れば わかる")}</dt>
                <dd>{bun(item.miwake)}</dd>
                <dt>{bun("どこに いる?")}</dt>
                <dd>{bun(item.doko)}</dd>
                {item.konchu && (
                  <>
                    <dt>{bun("体{からだ}と 育{そだ}ち方{かた}")}</dt>
                    <dd>
                      {bun("あしは 6本{ぽん}。体{からだ}は 頭{あたま}・むね・はらの 3つに 分{わ}かれる。")}
                      <br />
                      {bun(item.sanagi ? "たまご → よう虫{ちゅう} → さなぎ → せい虫{ちゅう}(おとな)と 育{そだ}つ。" : "たまご → よう虫{ちゅう} → せい虫{ちゅう}(おとな)と 育{そだ}つ。さなぎには ならない。")}
                    </dd>
                  </>
                )}
                <dt>へえ!</dt>
                <dd>{bun(item.mame)}</dd>
              </dl>
              <p className="zk-how">{bun("外{そと}で 本物{ほんもの}を 見{み}つけたら おそう。")}</p>
              <div className="zk-acts">
                <button type="button" className={found[item.id] ? "zk-found on" : "zk-found"} aria-pressed={!!found[item.id]} onClick={() => toggle(item.id)}>
                  {found[item.id] ? bun("見{み}つけた! しるしが ついたよ") : bun("見{み}つけた!")}
                </button>
                <button type="button" className="zk-close" onClick={() => setOpen(null)}>とじる</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
