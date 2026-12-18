"use client";
/*
 * /manabi/mimamori#m=… 見守りページ(おうちのかた向け。大人の 文)。
 * 進みぐあいを 見る だけ。ここから 問題は 解けない(大人が 試しに 解いて 子どもの 記録に 入らない ように)。
 * 下の「子どもの端末をつなぐ」で かぎ(絵4まい+数字+QR)を 出し、子どもの 端末で 読めば 記録が もどる。
 */
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import KagiCard from "./KagiCard";
import { miru } from "@/lib/manabi/kiroku";
import type { Kagi } from "@/lib/manabi/kagi";
import type { Store } from "@/lib/manabi/progress";
import type { Catalog } from "@/lib/manabi/kiroku-catalog";

const WD = ["日", "月", "火", "水", "木", "金", "土"];
const hi = (t: number) => {
  const d = new Date(t);
  return `${d.getMonth() + 1}月${d.getDate()}日(${WD[d.getDay()]})`;
};

function useToken(): string | null {
  return useSyncExternalStore(
    (cb) => (window.addEventListener("hashchange", cb), () => window.removeEventListener("hashchange", cb)),
    () => /m=([A-Za-z0-9_-]+)/.exec(window.location.hash)?.[1] ?? "",
    () => null,
  );
}

type State = { s: Store; at: number; now: number } | "loading" | "nai" | "limit" | "off";

export default function Mimamori({ catalog }: { catalog: Catalog }) {
  const token = useToken();
  const [st, setSt] = useState<State>("loading");
  const [kagi, setKagi] = useState<Kagi | null>(null);
  const [kagiBusy, setKagiBusy] = useState(false);

  useEffect(() => {
    if (!token) return;
    let live = true;
    miru(token).then((r) => {
      if (!live) return;
      setSt(r.ok ? { ...r.v, now: Date.now() } : r.ng === "net" ? "off" : r.ng);
    });
    return () => {
      live = false;
    };
  }, [token]);

  if (token === "") return <p className="mi-wait">見守りURLが正しく開けませんでした。送られたURLを、最後までそのまま開いてください。</p>;
  if (st === "loading") return <p className="mi-wait">読み込んでいます…</p>;
  if (st === "nai")
    return <p className="mi-wait">この見守りURLでは、記録が見つかりませんでした。URLが途中で切れていないか、かぎが作り直されていないかをお確かめください。</p>;
  if (st === "limit") return <p className="mi-wait">短い時間に何度も開かれたため、しばらく表示を止めています。時間をおいて開き直してください。</p>;
  if (st === "off") return <p className="mi-wait">いまは記録を読み込めませんでした。時間をおいて開き直してください。</p>;

  const units = Object.entries(st.s.units);
  const done = units.filter(([, u]) => u.done).sort((a, b) => (b[1].done ?? 0) - (a[1].done ?? 0));
  const week = st.now - 7 * 86400e3;
  const doneWeek = done.filter(([, u]) => (u.done ?? 0) >= week).length;
  const going = units.filter(([, u]) => !u.done && (u.steps?.length || u.koma?.length));

  // 学年・教科ごと(ゴールした 数 / 単元の 数)
  const groups = new Map<string, { g: number; s: string; done: number; total: number }>();
  for (const c of Object.values(catalog)) {
    const k = `${c.g}:${c.s}`;
    const x = groups.get(k) ?? { g: c.g, s: c.s, done: 0, total: 0 };
    x.total++;
    groups.set(k, x);
  }
  for (const [id] of done) {
    const c = catalog[id];
    if (c) groups.get(`${c.g}:${c.s}`)!.done++;
  }
  const touched = [...groups.values()].filter((x) => x.done > 0).sort((a, b) => a.g - b.g || b.done - a.done);
  const name = (id: string) => (catalog[id] ? `${catalog[id].g ? `${catalog[id].g}年 ` : ""}${catalog[id].s}「${catalog[id].t}」` : id);

  return (
    <div className="mi">
      <div className="mi-nums">
        <div><b>{done.length}</b><small>ゴールした単元</small></div>
        <div><b>{doneWeek}</b><small>この7日間</small></div>
        <div><b className="sm">{st.at ? hi(st.at) : "まだありません"}</b><small>最後に学んだ日</small></div>
      </div>

      {st.s.last && (
        <section className="mi-sec">
          <h2>いま取り組んでいる単元</h2>
          <p>{st.s.last.label}</p>
        </section>
      )}

      <section className="mi-sec">
        <h2>学年・教科ごとの進みぐあい</h2>
        {touched.length ? (
          <ul className="mi-bars">
            {touched.map((x) => (
              <li key={`${x.g}${x.s}`}>
                <span className="l">{x.g ? `${x.g}年 ` : ""}{x.s}</span>
                <span className="bar"><i style={{ width: `${Math.round((x.done / x.total) * 100)}%` }} /></span>
                <span className="n">{x.done} / {x.total}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p>まだゴールした単元はありません。単元を最後まで進めると、ここに出ます。</p>
        )}
      </section>

      {done.length > 0 && (
        <section className="mi-sec">
          <h2>最近ゴールした単元</h2>
          <ul className="mi-list">
            {done.slice(0, 12).map(([id, u]) => (
              <li key={id}><small>{hi(u.done!)}</small>{name(id)}</li>
            ))}
          </ul>
        </section>
      )}

      {going.length > 0 && (
        <section className="mi-sec">
          <h2>途中の単元</h2>
          <ul className="mi-list">
            {going.slice(0, 8).map(([id]) => (
              <li key={id}>{name(id)}</li>
            ))}
          </ul>
        </section>
      )}

      <section className="mi-sec" id="tsunagu">
        <h2>子どもの端末をつなぐ</h2>
        <p>新しいタブレットやスマホで続きから始めたいとき、記録が消えてしまったときに使います。下のボタンで「きろくの かぎ」を出し、子どもの端末のカメラでQRコードを読んでください。QRが読めない端末では、まなびのメニューの「きろくの かぎ」から、絵と数字を順に選んでも入れられます。</p>
        {kagi ? (
          <KagiCard kagi={kagi} />
        ) : (
          <button
            type="button"
            className="mx-btn sm"
            disabled={kagiBusy}
            onClick={async () => {
              setKagiBusy(true);
              const r = await miru(token!, true);
              setKagiBusy(false);
              if (r.ok && r.v.kagi) setKagi(r.v.kagi);
            }}
          >
            きろくの かぎを出す
          </button>
        )}
      </section>

      <section className="mi-sec">
        <h2>このページについて</h2>
        <p>このページは見るためのページで、ここから問題を解くことはできません。大人が試しに解いても、子どもの記録には入りません。見守りURLを知っている人は記録を見たり引き継いだりできるので、ご家族の中だけでお使いください。知られたかもしれないときは、子どもの端末の「きろくの かぎ」のページで作り直せます。</p>
        <p><Link href="/manabi/about#anshin">記録の扱いについて</Link></p>
      </section>
    </div>
  );
}
