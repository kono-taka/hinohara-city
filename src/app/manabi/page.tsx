import { IMA } from "@/lib/manabi/ima";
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
 *  ぽこ先生も 同じ 絵柄で(12/19 たか「Gemini版もほしい」)。
 *  ほかの 場所(ふきだし・正解)は これまでの 線の 絵と うごきの まま */
const NAKAMA_E: string[] = ["hinopon", "noppy", "harasensei", "pokosensei"];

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

/** いまを 生きる 力(じょうほう・おかね・えいご・どうとく)。12/18 たか「『現代を生きる力』みたいなまとめ方」。どうとくも 学年で 分けない(/manabi/doutoku) */


const stage: { name: IllustName; left: string; top: string; size?: string }[] = [
  { name: "hinopon", left: "26%", top: "26%", size: "44%" },
  { name: "noppy", left: "64%", top: "50%", size: "30%" },
  { name: "harasensei", left: "4%", top: "54%", size: "32%" },
  { name: "pokosensei", left: "66%", top: "6%", size: "28%" },
  { name: "pencil", left: "8%", top: "12%", size: "18%" },
  { name: "note", left: "44%", top: "76%", size: "16%" },
];

/*
 * いちばん上の ことば(たか 12/17「はらっぱ=無料・開かれている・明るく安心」→ 5案から「いつでも ひらけた」)。
 * ひらけた は ひらがな(開けた=いつでも入れる と 拓けた=見晴らしがよく明るい の 両方に 読める)。
 * トップは 全学年 共通なので、ひらがなだけに しない(漢字+ふりがな。たか「6年生からしたら子ども扱い」)。
 */
const an = { h: ["いつでも ひらけた、", "まなびの はらっぱ。"] };
/* 見出しの 下の 1文(たか 12/17「全部は言い過ぎ。体育・音楽は全部は教えられない。短く」) */
// 読点で 2行に 分ける(スマホで「自分の|ペースで」と 切れないように)
const lead = ["小学校{しょうがっこう}で 習{なら}う ことを、", "自分{じぶん}の ペースで 学{まな}ぼう。"];

export default function ManabiHome() {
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
              <span>{bun(lead[0])}</span>
              <br />
              <span>{bun(lead[1])}</span>
            </p>
            <p className="gr-home-facts mx-in" style={{ ["--i" as string]: 4 }}>学習指導要領にそった小学1〜6年の教科を、無料・広告なし・登録なしで。</p>
            <p className="gr-home-more mx-in" style={{ ["--i" as string]: 4 }}><Link href="/manabi/about">おうちのかた・先生へ</Link></p>
          </div>
          <div className="mx-stage" aria-hidden="true">
            <div className="mx-stage-bg" />
            {stage.map((it, i) => (
              <div key={it.name} className="mx-stage-item mx-pop-in" style={{ left: it.left, top: it.top, width: it.size, ["--i" as string]: i + 2 }}>
                {NAKAMA_E.includes(it.name) ? (
                  <Image className="mx-stage-e" src={`/manabi/nakama/${it.name}-e.webp`} alt="" width={320} height={320} quality={90} priority />
                ) : CAST[it.name] ? <Cast id={it.name as "hinopon"} anims={CAST[it.name]} every={9} /> : <Illust name={it.name} size={160} />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-wrap">
        {/* 学年の ない みち(michi-road.ts、ためし。12/18 たか「やってみよう」) */}
        <h2 className="mx-sec-title mx-reveal">{bun("学年{がくねん}を こえて すすむ")}</h2>
        <p className="mx-sec-lead mx-reveal">{bun("1ねんせいから 6ねんせいまでが 1本{ぽん}の みち。なぞを といて すすもう。")}</p>
        <div className="mx-grid subjects">
          <Link href="/manabi/michi/sansu" className="mx-card mx-subject std mx-s-sansu mx-reveal">
            <Illust name="s-sansu" size={56} />
            <span>
              <h3>さんすうの みち</h3>
              <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--mx-ink-2)" }}>{bun("もう わかる なぞは とびこえて いい")}</p>
            </span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>

        <h2 className="mx-sec-title mx-reveal">なかまを しょうかい</h2>
        <p className="mx-sec-lead mx-reveal">{bun("「日」「野」「原」から うまれた 3にんと、情報{じょうほう}の 先生{せんせい}。")}</p>
        <div className="mx-grid mx-chars-grid">
          {characters.map((c, i) => (
            <div key={c.name} className={`mx-card mx-char-card mx-reveal`} style={{ ["--i" as string]: i }}>
              <span className="pic">
                {CAST[c.icon] ? <Cast id={c.icon as "hinopon"} anims={CAST[c.icon]} size={112} /> : <Illust name={c.icon} size={112} />}
              </span>
              <span className="kanji" aria-hidden="true">{c.kanji}</span>
              <h3>{bun(c.name.replace("先生", "先生{せんせい}"))}</h3>
              <span className="mx-chip">{c.role}</span>
              <p>{c.text}</p>
            </div>
          ))}
        </div>

        <h2 className="mx-sec-title mx-reveal">{bun("いまを 生{い}きる 力{ちから}")}</h2>
        <p className="mx-sec-lead mx-reveal">{bun("情報{じょうほう}・お金{かね}・言葉{ことば}・心{こころ}。学年{がくねん}で 分{わ}けずに、くらしの 中{なか}で すぐ 使{つか}える 学{まな}びだよ。")}</p>
        <div className="mx-grid subjects">
          {IMA.map((x, i) => (
            <Link key={x.key} href={x.href} className={`mx-card mx-subject std mx-s-${x.key} mx-reveal`} style={{ ["--i" as string]: i }}>
              <Illust name={`s-${x.key}` as IllustName} size={56} />
              <span>
                <h3>{bun(x.title)}</h3>
                <p style={{ margin: "6px 0 0", fontSize: 13, color: "var(--mx-ink-2)" }}>{bun(x.sub)}</p>
              </span>
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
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
