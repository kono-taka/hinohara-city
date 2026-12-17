import { bun } from "@/components/manabi/bun";
import Link from "next/link";
import type { Metadata } from "next";
import { ldJson, manabiMeta, siteLd } from "@/lib/manabi/seo";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import GradePicker from "@/components/manabi/GradePicker";
import Diagram from "@/components/manabi/Diagram";
import { Resume } from "@/components/manabi/Marks";
import { characters } from "@/lib/manabi/characters";
import Cast from "@/components/manabi/Cast";
import Image from "next/image";
import type { AnimId } from "@/lib/hinopon/anim";

/** なかまを しょうかいの 絵(Gemini で 描きこんだ 版。12/17 たか「3人はトップの紹介のところだけ、このリアルなやつに」)。
 *  ほかの 場所(ふきだし・正解)は これまでの 線の 絵と うごきの まま */
const NAKAMA_E: string[] = ["hinopon", "noppy", "harasensei"];

/** なかまごとの うごき(1つめは 見えた ときに 1回。あとは じゅんばんに) */
const CAST: Record<string, AnimId[]> = {
  hinopon: ["joy", "laugh", "surprise"],
  noppy: ["think", "surprise", "laugh"],
  harasensei: ["think", "joy", "surprise"],
};

export const metadata: Metadata = manabiMeta({
  title: "まなびのはらっぱ｜だれでも学べるWeb教科書(小学1〜6年・無料)",
  absolute: true,
  description:
    "日野原市が無料で公開するWeb教科書。小学1〜6年の国語・算数・理科・社会などを、学習指導要領にそった単元ごとに、さわって試せる図や練習問題、ミニゲームで学べます。登録不要・広告なし。",
  path: "/manabi",
});

const stage: { name: IllustName; left: string; top: string; size?: string }[] = [
  { name: "hinopon", left: "26%", top: "26%", size: "44%" },
  { name: "noppy", left: "64%", top: "50%", size: "30%" },
  { name: "harasensei", left: "4%", top: "54%", size: "32%" },
  { name: "star", left: "66%", top: "10%", size: "18%" },
  { name: "pencil", left: "8%", top: "12%", size: "18%" },
  { name: "note", left: "44%", top: "76%", size: "16%" },
];

/*
 * いちばん上の ことば(たか 12/17「はらっぱ=無料・開かれている・明るく安心。どこでも ひらける ではない」「ためしの はん は謎」)。
 * トップは 全学年 共通なので、ひらがなだけに しない(漢字+ふりがな。たか「6年生からしたら子ども扱い」)。
 * 試作: ?an=1〜5 で 5つの 案を 見くらべる。きまったら 1つに する。
 */
const AN: { h: [string, string]; lead: string }[] = [
  { h: ["みんなの はらっぱで", "学{まな}ぼう。"], lead: "1年生{ねんせい}から 6年生{ねんせい}までの 教科書{きょうかしょ}が そろって いるよ。さわって 試{ため}して、「なぜ?」を 考{かんが}えよう。" },
  { h: ["いつでも 開{あ}いてる、", "まなびの はらっぱ。"], lead: "1年生{ねんせい}から 6年生{ねんせい}までの 教科書{きょうかしょ}が そろって いるよ。さわって 試{ため}して、「なぜ?」を 考{かんが}えよう。" },
  { h: ["広{ひろ}くて 明{あか}るい、", "まなびの はらっぱ。"], lead: "1年生{ねんせい}から 6年生{ねんせい}までの 教科書{きょうかしょ}が そろって いるよ。さわって 試{ため}して、「なぜ?」を 考{かんが}えよう。" },
  { h: ["いつでも ひらいた、", "まなびの はらっぱ。"], lead: "1年生{ねんせい}から 6年生{ねんせい}までの 教科書{きょうかしょ}が そろって いるよ。さわって 試{ため}して、「なぜ?」を 考{かんが}えよう。" },
  { h: ["いつでも ひらけた、", "まなびの はらっぱ。"], lead: "1年生{ねんせい}から 6年生{ねんせい}までの 教科書{きょうかしょ}が そろって いるよ。さわって 試{ため}して、「なぜ?」を 考{かんが}えよう。" },
];

export default async function ManabiHome({ searchParams }: { searchParams: Promise<{ an?: string }> }) {
  const n = Math.min(Math.max(Number((await searchParams).an) || 1, 1), AN.length);
  const an = AN[n - 1];
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ldJson(siteLd()) }} />
      <section className="mx-hero mx-home-hero">
        <div className="mx-wrap">
          <div>
            <h1 className="mx-in" style={{ ["--i" as string]: 1 }}>
              <span>{bun(an.h[0])}</span>
              <br />
              <span>{bun(an.h[1])}</span>
            </h1>
            <p className="gr-ask mx-in" style={{ ["--i" as string]: 3 }}>{bun("何年生{なんねんせい}?")}</p>
            <GradePicker />
            <Resume />
            <p className="gr-lead mx-in" style={{ ["--i" as string]: 2 }}>
              {bun(an.lead)}
            </p>
            <p className="gr-home-facts mx-in" style={{ ["--i" as string]: 4 }}>学習指導要領にそった小学1〜6年の全教科を、無料・広告なし・登録なしで。</p>
            <p className="gr-home-more mx-in" style={{ ["--i" as string]: 4 }}><Link href="/manabi/about">おうちのかた・先生へ</Link></p>
          </div>
          <div className="mx-stage" aria-hidden="true">
            <div className="mx-stage-bg" />
            {stage.map((it, i) => (
              <div key={it.name} className="mx-stage-item mx-pop-in" style={{ left: it.left, top: it.top, width: it.size, ["--i" as string]: i + 2 }}>
                {CAST[it.name] ? <Cast id={it.name as "hinopon"} anims={CAST[it.name]} every={9} /> : <Illust name={it.name} size={160} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-wrap">
        <h2 className="mx-sec-title mx-reveal">なかまを しょうかい</h2>
        <p className="mx-sec-lead mx-reveal">「日」「野」「原」から うまれた 3にん。どの きょうかにも でて くるよ。</p>
        <div className="mx-grid mx-chars-grid">
          {characters.map((c, i) => (
            <div key={c.name} className={`mx-card mx-char-card mx-reveal`} style={{ ["--i" as string]: i }}>
              <span className="pic">
                {NAKAMA_E.includes(c.icon) ? (
                  <Image className="mx-char-e" src={`/manabi/nakama/${c.icon}-e.webp`} alt="" width={240} height={240} quality={90} />
                ) : CAST[c.icon] ? <Cast id={c.icon as "hinopon"} anims={CAST[c.icon]} size={112} /> : <Illust name={c.icon} size={112} />}
              </span>
              <span className="kanji" aria-hidden="true">{c.kanji}</span>
              <h3>{bun(c.name.replace("先生", "先生{せんせい}"))}</h3>
              <span className="mx-chip">{c.role}</span>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mx-sec-title mx-reveal">まなびの すすめかた</h2>
        <p className="mx-sec-lead mx-reveal">たんげんは、この じゅんに すすむよ。</p>
        <Diagram
          d={{
            k: "steps",
            items: [
              { icon: "idea", text: "かんがえよう" },
              { icon: "play", text: "すこしずつ やって みよう" },
              { icon: "practice", text: "れんしゅう" },
              { icon: "think", text: "なぜ? を かんがえよう" },
            ],
          }}
        />
      </div>
    </main>
  );
}
