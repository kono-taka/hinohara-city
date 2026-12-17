"use client";
/*
 * /manabi/kiroku「きろくの かぎ」。
 * 子ども: いまの かぎを 見る・べつの 端末の かぎを 入れる(絵を えらぶ か QR を 読む)。
 * おうちのかた: 見守りURLを 送る・単元の きろくを もどす・かぎを 作りなおす・サーバーに おかない。
 */
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import KagiCard from "./KagiCard";
import KagiInput from "./KagiInput";
import { bun } from "./bun";
import { kagiParse, type Kagi } from "@/lib/manabi/kagi";
import { kaeru, mimamoriUrl, modosu, saikai, tsukuru, tsunagu, useKiroku, yameru } from "@/lib/manabi/kiroku";
import { useProgress } from "@/lib/manabi/progress";
import type { Catalog } from "@/lib/manabi/kiroku-catalog";

const noop = () => () => {};
/** QR から 来た とき(#k=…)の かぎ */
function useHashKagi(): Kagi | null {
  const h = useSyncExternalStore(
    (cb) => (window.addEventListener("hashchange", cb), () => window.removeEventListener("hashchange", cb)),
    () => window.location.hash,
    () => "",
  );
  const m = /k=([0-9-]+)/.exec(h);
  return m ? kagiParse(m[1]) : null;
}
const clearHash = () => history.replaceState(null, "", window.location.pathname);

function useServerOn(): boolean | null {
  const [on, setOn] = useState<boolean | null>(null);
  useEffect(() => {
    fetch("/api/manabi/kiroku")
      .then((r) => setOn(r.ok))
      .catch(() => setOn(false));
  }, []);
  return on;
}

type Msg = { ok: boolean; text: string } | null;

export default function Kiroku({ catalog }: { catalog: Catalog }) {
  const kr = useKiroku();
  const hashKagi = useHashKagi();
  const on = useServerOn();
  const [mode, setMode] = useState<"miru" | "ireru">("miru");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<Msg>(null);
  const ready = useSyncExternalStore(noop, () => true, () => false);

  const connect = async (k: Kagi) => {
    setBusy(true);
    setMsg(null);
    const r = await tsunagu(k);
    setBusy(false);
    if (r === "ok") {
      clearHash();
      setMode("miru");
      setMsg({ ok: true, text: "つながったよ。これまでの きろくが ここでも 見られるよ。" });
    } else if (r === "nai") setMsg({ ok: false, text: "その かぎは 見つからなかったよ。絵の じゅんばんと すうじを たしかめてね。" });
    else if (r === "limit") setMsg({ ok: false, text: "なんども ためしたので、すこし 休んでから もう いちど ためしてね。" });
    else setMsg({ ok: false, text: "いまは つなげなかったよ。すこし たってから ためしてね。" });
  };

  if (!ready || !kr.ready) return <div className="kg-page" />;

  if (on === false && !kr.k) {
    return (
      <div className="kg-page">
        <p className="kg-lead">{bun("いまは じゅんびを して いるよ。もう すこし まってね。")}</p>
      </div>
    );
  }

  // QR を 読んで 来た
  if (hashKagi && kr.k !== `${hashKagi.e.join("-")}-${hashKagi.n}`) {
    return (
      <div className="kg-page">
        <h2 className="kg-h">{bun("この かぎで つなぐ?")}</h2>
        <p className="kg-lead">{bun("「つなぐ」を おすと、まえに やった ところの つづきから できるよ。")}</p>
        <KagiCard kagi={hashKagi} qr={false} />
        {msg && <p className={`kg-msg ${msg.ok ? "ok" : "ng"}`}>{bun(msg.text)}</p>}
        <div className="kg-acts">
          <button type="button" className="mx-btn" disabled={busy} onClick={() => connect(hashKagi)}>
            {busy ? "つないで いるよ…" : "つなぐ"}
          </button>
          <button type="button" className="mx-btn ghost sm" onClick={clearHash}>
            やめる
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="kg-page">
      {msg && <p className={`kg-msg ${msg.ok ? "ok" : "ng"}`}>{bun(msg.text)}</p>}
      {mode === "ireru" ? (
        <>
          <h2 className="kg-h">{bun("かぎを 入れる")}</h2>
          <p className="kg-lead">{bun("ほかの タブレットや スマホで 見た かぎの 絵を、おなじ じゅんばんで えらんでね。")}</p>
          <KagiInput onDone={connect} busy={busy} />
          <div className="kg-acts">
            <button type="button" className="mx-btn ghost sm" onClick={() => setMode("miru")}>
              やめる
            </button>
          </div>
        </>
      ) : kr.kagi && !kr.kireta ? (
        <>
          <p className="kg-lead">{bun("この かぎが あれば、ほかの タブレットや スマホでも、やった ところの つづきから できるよ。")}</p>
          <KagiCard kagi={kr.kagi} />
          <p className="kg-sub">{bun("おうちの 人に この がめんを 見せてね。")}</p>
          <div className="kg-acts">
            <button type="button" className="mx-btn ghost sm" onClick={() => setMode("ireru")}>
              ほかで 見た かぎを 入れる
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="kg-lead">
            {kr.kireta
              ? bun("この かぎは もう つかえないよ。おうちの 人に 聞いてみてね。")
              : kr.off
                ? bun("いまは この タブレットや スマホの 中だけに きろくして いるよ。")
                : bun("まだ かぎが ないよ。たんげんを 1つ やると できるよ。")}
          </p>
          <div className="kg-acts">
            <button type="button" className="mx-btn" onClick={() => setMode("ireru")}>
              もって いる かぎを 入れる
            </button>
            {!kr.off && (
              <button
                type="button"
                className="mx-btn ghost sm"
                disabled={busy}
                onClick={async () => {
                  setBusy(true);
                  const ok = await tsukuru();
                  setBusy(false);
                  if (!ok) setMsg({ ok: false, text: "いまは つくれなかったよ。すこし たってから ためしてね。" });
                }}
              >
                あたらしい かぎを つくる
              </button>
            )}
          </div>
        </>
      )}
      <Otona kr={kr} catalog={catalog} setMsg={setMsg} />
    </div>
  );
}

/** おうちのかたへ(大人の 文) */
function Otona({ kr, catalog, setMsg }: { kr: ReturnType<typeof useKiroku>; catalog: Catalog; setMsg: (m: Msg) => void }) {
  const { units } = useProgress();
  const [ask, setAsk] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const done = Object.entries(units)
    .filter(([, u]) => u.done)
    .sort((a, b) => (b[1].done ?? 0) - (a[1].done ?? 0));
  const url = kr.m ? mimamoriUrl(kr.m) : "";

  const send = async () => {
    if (!url) return;
    if (navigator.share) {
      try {
        await navigator.share({ title: "まなびのはらっぱ 見守りページ", url });
        return;
      } catch {
        /* やめた ときは なにも しない */
        return;
      }
    }
    await navigator.clipboard?.writeText(url).catch(() => {});
    setCopied(true);
  };

  const confirm = (key: string, label: string, run: () => Promise<boolean>, okText: string) =>
    ask === key ? (
      <span className="kg-confirm">
        <button
          type="button"
          className="mx-btn dark sm"
          onClick={async () => {
            setAsk(null);
            setMsg((await run()) ? { ok: true, text: okText } : { ok: false, text: "うまく いきませんでした。時間をおいて、もう一度お試しください。" });
          }}
        >
          はい、{label}
        </button>
        <button type="button" className="mx-btn ghost sm" onClick={() => setAsk(null)}>
          やめる
        </button>
      </span>
    ) : (
      <button type="button" className="mx-btn ghost sm" onClick={() => setAsk(key)}>
        {label}
      </button>
    );

  return (
    <section className="mx-sec kg-otona" id="otona">
      <div className="mx-sec-h"><h2>おうちのかたへ</h2></div>
      <div className="mx-adult">
        <h3>見守りURL</h3>
        {url ? (
          <>
            <p>子どもの進みぐあいを、離れた場所からいつでも見られるページです。ご自分あてにLINEやメールで送るか、ブックマークしてください。端末をなくしたときや機種変更のときも、このページから記録を引き継げます。</p>
            <div className="kg-acts left">
              <button type="button" className="mx-btn sm" onClick={send}>
                見守りURLを送る
              </button>
              <a className="mx-btn ghost sm" href={url}>
                見守りページを開く
              </a>
            </div>
            {copied && <p className="kg-note">URLをコピーしました。LINEやメールに貼り付けてください。</p>}
            <p className="kg-note">見守りURLを知っている人は、記録を見たり引き継いだりできます。ご家族の中だけでお使いください。</p>
          </>
        ) : (
          <p>記録の「かぎ」ができると、ここに見守りURLが出ます。かぎは、単元を1つ進めると自動でできます。</p>
        )}

        <h3>記録の置き場所と、預からないもの</h3>
        <p>進みぐあいは、この端末の中と、まなびのはらっぱのサーバーの両方に保存します。サーバーに置くのは、でたらめに作った番号と、どの単元をどこまで進めたかだけです。名前や連絡先、端末の情報は預かりません。かぎ(絵4まいと数字)は、サイトがくじ引きのように作ります。</p>

        {done.length > 0 && (
          <>
            <h3>単元の記録をもどす</h3>
            <p>大人が試しに解いた単元などを「まだ」にもどせます。ほかの端末にも反映されます。</p>
            <ul className="kg-modosu">
              {done.slice(0, 30).map(([id]) => (
                <li key={id}>
                  <span>
                    <small>{catalog[id] ? `${catalog[id].g ? `${catalog[id].g}年 ` : ""}${catalog[id].s}` : ""}</small>
                    {catalog[id]?.t ?? id}
                  </span>
                  {confirm(`m:${id}`, "もどす", () => modosu(id), "記録をもどしました。")}
                </li>
              ))}
            </ul>
          </>
        )}

        {kr.k && !kr.kireta && (
          <>
            <h3>かぎを作り直す</h3>
            <p>かぎや見守りURLを家族以外に知られたかもしれないときに使います。新しいかぎと見守りURLに変わり、前のものは使えなくなります。ほかの端末は、新しいかぎでつなぎ直してください。</p>
            <div className="kg-acts left">{confirm("kaeru", "作り直す", kaeru, "新しいかぎに変えました。見守りURLも新しくなりました。")}</div>
          </>
        )}

        <h3>サーバーに置かない</h3>
        {kr.off ? (
          <>
            <p>いまは、この端末の中だけに保存しています。ほかの端末への引き継ぎと見守りURLは使えません。</p>
            <div className="kg-acts left">{confirm("saikai", "サーバーへの保存を始める", saikai, "サーバーへの保存を始めました。")}</div>
          </>
        ) : (
          <>
            <p>サーバーの記録を消して、この端末の中だけに保存します。ほかの端末への引き継ぎと見守りURLは使えなくなります。</p>
            <div className="kg-acts left">{confirm("yameru", "サーバーの記録を消す", yameru, "サーバーの記録を消しました。これからは、この端末の中だけに保存します。")}</div>
          </>
        )}
        <p className="kg-note"><Link href="/manabi/about#anshin">記録の扱いについて</Link></p>
      </div>
    </section>
  );
}
