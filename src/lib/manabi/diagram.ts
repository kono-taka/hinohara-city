import type { IllustName } from "@/components/manabi/Illust";
import type { EId } from "@/components/manabi/e";

/*
 * 図解と説明アニメーション(国語・生活・音楽・図工・体育・道徳)
 * 単元のデータには「何を見せるか」だけを書き、描きかたと動きは components/manabi/Diagram.tsx がそろえる。
 * 動きは画面に入ったときに始まり、「動きを減らす」設定では最後の絵で止まる。
 */

/** 体の動き(体育・音楽の棒人間アニメーション) */
export type Motion =
  | "run" // はしる
  | "jump" // りょうあしで まえに とぶ
  | "kenpa" // ケンパー
  | "balance" // かたあしバランス(ひこうき)
  | "throw" // なげる
  | "catch" // とる
  | "roll" // まえころがり
  | "bounce" // はくに あわせて はずむ
  | "bear" // くまあるき
  | "rope" // なわとび
  | "float" // けのび・うく
  | "skip" // スキップ
  | "sing"; // しせいよく うたう

export type DItem = { icon?: IllustName; text: string };

export type Diagram =
  /** じゅんばん(①→②→③)。いまの手順が光る */
  | { k: "steps"; items: DItem[] }
  /**
   * ながれ(人から人へ、ものや お金が うごく)。矢印で つなぐ。①②③の カードに しない。
   * arrows[i] は items[i] → items[i+1] の あいだ。go=矢印の 向きに 動く もの、back=反対向きに 動く もの
   */
  | { k: "flow"; items: DItem[]; arrows?: { go?: string; back?: string }[] }
  /** めぐる もの(きせつ・いのち)。まるく つながる */
  | { k: "cycle"; items: DItem[]; center?: string }
  /** 大きくなる・ふえる(じぶんの せいちょう など) */
  | { k: "timeline"; items: DItem[] }
  /** ならべる(順番の ない ことがら)。矢印も 番号も 出さない。順番が ある ものは steps */
  | { k: "list"; items: DItem[] }
  /** なかま分け。いくつかの まとまりを ならべて、それぞれに 入る ものを 書く(くらべる・うつりかわる ではない ので 矢印は 出さない) */
  | { k: "kinds"; groups: { title: string; icon?: IllustName; items: string[] }[] }
  /** 2つを くらべる。good を つけると、そちらに まる */
  | { k: "compare"; a: DItem & { title: string }; b: DItem & { title: string }; good?: "a" | "b" }
  /** ことばの くみたて。read は よみかた、label は やくわり */
  /** 短歌・俳句。句ごとに たて書きで ならべ、1音を 1ますで 見せる(5・7・5 の 長さの ちがいが 目で わかる)。ku は かなで書く */
  | { k: "uta"; ku: string[] }
  | { k: "chips"; parts: { text: string; label?: string; read?: string; hi?: boolean }[] }
  /** あいうえおの くちの かたち */
  | { k: "mouth" }
  /** かんじの なりたち(え → じ) */
  | { k: "kanji"; chars: ("山" | "川" | "木" | "日" | "月" | "人" | "口" | "火" | "水" | "田")[] }
  /** よこだんほどうの わたりかた */
  | { k: "crossing" }
  /** はくと リズム。ta=たん、tt=たた、un=うん */
  | { k: "beat"; pattern: string; bpm?: number }
  /** けんばん。seq は「ド レ ミ」のように */
  | { k: "keys"; seq: string; fingers?: boolean }
  /** おとの つよさ・おおきさ(level 1〜5) */
  | { k: "volume"; items: { label: string; level: number }[] }
  /** いろを まぜる */
  | { k: "mix"; a: string; b: string; out: string; names: [string, string, string] }
  /** からだの うごき */
  | { k: "move"; motion: Motion; points?: string[] }
  /** おって きると、ひらくと おなじ かたちが 2つ */
  | { k: "fold" }
  /** こころの おもさ(まえ → あと) */
  | { k: "heart"; before: string; act: string; after: string }
  /** どうする? えらぶと どうなる?(こたえは 1つでは ない) */
  /** 名前を指した絵(実物の形・つなぎ方・位置。components/manabi/e/ に SVG で描く) */
  | { k: "e"; id: EId }
  | { k: "branch"; scene: string; options: { text: string; then: string }[] };
