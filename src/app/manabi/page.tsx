import { IMA } from "@/lib/manabi/ima";
import { bun } from "@/components/manabi/bun";
import Link from "next/link";
import type { Metadata } from "next";
import { ldJson, manabiMeta, siteLd } from "@/lib/manabi/seo";
import { Illust, type IllustName } from "@/components/manabi/Illust";
import GradePicker from "@/components/manabi/GradePicker";
import NextNazo from "@/components/manabi/NextNazo";
import { ROADS, findRoad, roadPath } from "@/lib/manabi/michi-road";
import { roadNazoList, roadStarts } from "@/lib/manabi/michi-nazo-list";
import "@/components/manabi/nazo.css";
import "@/components/manabi/ooui.css";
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


/** トップに 出す みちの 名前(全学年の 入口なので 漢字+ふりがな) */
const ROAD_NAME: Record<string, string> = {
  sansu: "算数{さんすう}の みち",
  kokugo: "国語{こくご}の みち",
  seikatsu: "生活{せいかつ}の みち",
  rika: "理科{りか}の みち",
  shakai: "社会{しゃかい}の みち",
  eigo: "英語{えいご}の みち",
  katei: "家庭{かてい}の みち",
  jitsugi: "音楽{おんがく}・図工{ずこう}・体育{たいいく}の みち",
};

/** なかまの 絵(PC は いちばん 上の 右、スマホは「なかまを しょうかい」の 上) */
function Stage({ className }: { className: string }) {
  return (
    <div className={`mx-stage ${className}`} aria-hidden="true">
      <div className="mx-stage-bg" />
      {stage.map((it, i) => (
        <div key={it.name} className="mx-stage-item mx-pop-in" style={{ left: it.left, top: it.top, width: it.size, ["--i" as string]: i + 2 }}>
          {NAKAMA_E.includes(it.name) ? (
            <Image className="mx-stage-e" src={`/manabi/nakama/${it.name}-e.webp`} alt="" width={320} height={320} quality={90} priority />
          ) : CAST[it.name] ? <Cast id={it.name as "hinopon"} anims={CAST[it.name]} every={9} /> : <Illust name={it.name} size={160} />}
        </div>
      ))}
    </div>
  );
}

export default function ManabiHome() {
  const road = findRoad("sansu")!;
  const nazoList = roadNazoList(road);
  /** みちの 写真(はじめ・まん中・おわりの ほうから 1まいずつ) */
  const peek = (list: { photo?: string }[]) => [0.12, 0.45, 0.85].map((p) => list[Math.floor(list.length * p)]?.photo).filter((x): x is string => !!x);
  /** 教科の みち(どうとくは「いまを 生きる 力」から 入る。同じ ものへの 入口は 1つ) */
  const MICHI = ROADS.filter((r) => r.key !== "doutoku").map((r) => ({ href: roadPath(r), name: ROAD_NAME[r.key] ?? r.name, th: r.key === "sansu" ? peek(nazoList) : peek(roadNazoList(r)) }));
  /** はらっぱに ある もの(名前は ものの 名前。全学年の 入口なので 漢字+ふりがな) */
  const MONO: { href: string; name: string; th: string[] }[] = [
    { href: "/manabi/kanji", name: "漢字{かんじ}", th: ["山", "川", "日"] },
    { href: "/manabi/zukan", name: "草花{くさばな}と 虫{むし}", th: ["hotokenoza", "minminzemi", "nazuna"].map((x) => `/manabi/zukan/zukan-${x}.webp`) },
    { href: "/manabi/chizucho", name: "日本{にほん}の 地図{ちず}", th: [1, 13, 47].map((x) => `/manabi/photo/chizucho-${x}.webp`) },
  ];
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
            <p className="gr-lead mx-in" style={{ ["--i" as string]: 2 }}>
              <span>{bun(lead[0])}</span>
              <br />
              <span>{bun(lead[1])}</span>
            </p>
            {/* 何年生かを 聞く 前に、さわれる もの(なぞ)を 1つ 見せる(12/19 たか「オブジェクト指向UIで」) */}
            <NextNazo road={road.key} name="算数{さんすう}の みち" list={nazoList} starts={roadStarts(road)} />
          </div>
          <Stage className="mx-stage-hero" />
        </div>
      </section>

      <div className="mx-wrap">
        {/* 教科の みち。学年を えらばなくても、どの 教科からでも 入れる(12/19 全部の 教科が 学年またぎの みちに なった) */}
        <h2 className="mx-sec-title mx-reveal">{bun("教科{きょうか}の みち")}</h2>
        <ul className="ob-mono">
          {MICHI.map((m) => (
            <li key={m.href} className="mx-reveal">
              <Link href={m.href}>
                <span className="th" aria-hidden="true">
                  {m.th.map((t) => (t.startsWith("/") ? <Image key={t} src={t} alt="" width={160} height={160} sizes="(max-width: 720px) 14vw, 80px" quality={75} /> : <span key={t}>{t}</span>))}
                </span>
                <b>{bun(m.name)}</b>
              </Link>
            </li>
          ))}
        </ul>

        {/* はらっぱに ある もの。やる こと(べんきょう・ドリル)で なく、もの(字・生きもの・地図)を ならべる */}
        <h2 className="mx-sec-title mx-reveal">{bun("はらっぱに ある もの")}</h2>
        <ul className="ob-mono">
          {MONO.map((m) => (
            <li key={m.href} className="mx-reveal">
              <Link href={m.href}>
                <span className="th" aria-hidden="true">
                  {m.th.map((t) => (t.startsWith("/") ? <Image key={t} src={t} alt="" width={160} height={160} sizes="(max-width: 720px) 14vw, 80px" quality={75} /> : <span key={t}>{t}</span>))}
                </span>
                <b>{bun(m.name)}</b>
              </Link>
            </li>
          ))}
        </ul>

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

        {/* 学年は 入口の 手続きで なく、さがす ときの しぼりこみ */}
        <h2 className="mx-sec-title mx-reveal">{bun("学年{がくねん}で さがす")}</h2>
        <GradePicker />


        <h2 className="mx-sec-title mx-reveal">なかまを しょうかい</h2>
        {/* スマホでは 上の 絵を ここに(はじめの 画面を なぞと みちに つかう) */}
        <Stage className="mx-stage-sp" />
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

        {/* おうちの 方・先生 向けは いちばん 下に(子どもの じゃまに ならない ように) */}
        <div className="ob-oya mx-reveal">
          <p className="gr-home-facts">学習指導要領にそった小学1〜6年の教科を、無料・広告なし・登録なしで。</p>
          <p className="gr-home-more"><Link href="/manabi/about">おうちのかた・先生へ</Link></p>
        </div>
      </div>
    </main>
  );
}
