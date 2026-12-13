import type { Ref } from "./types";

/*
 * よりどころ(教材づくりで参考にした研究・公的資料)
 * 単元の refs に、use(この単元で どう生かしたか)を足して使う。
 * 確かめた資料だけを載せる。URLは 公開されている 原典か、それを要約した 公的機関の ページ。
 */

type Src = Omit<Ref, "use">;
const src = <T extends Record<string, Src>>(o: T) => o;

export const SRC = src({
  /* 国語 */
  fukagawa2017: {
    by: "深川美也子(金沢大学)",
    title: "幼児の音韻意識の発達とひらがな読み習得の関係(2017)",
    url: "https://kanazawa-u.repo.nii.ac.jp/record/5569/files/AA12162559-33%2059-69.pdf",
  },
  yokohamaShosha: {
    by: "横浜市教育センター(監修 青山浩之・横浜国立大学)",
    title: "書写指導サポートブック 〜横浜の書写指導〜(2023)",
    url: "https://www.edu.city.yokohama.jp/tr/ky/hamaup/theme04/docs/syosya/20230801syosya.pdf",
  },
  hitsujun1958: {
    by: "文部省",
    title: "筆順指導の手びき(1958)",
  },
  haitou: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 別表 学年別漢字配当表",
  },
  /* 生活 */
  hondaPromise: {
    by: "本田技研工業(ITARDA 交通事故分析レポートの紹介)",
    title: "お子さまを身近な交通事故から守るために伝えたい3つのやくそく",
    url: "https://global.honda/jp/safetyinfo/promises/",
  },
  saitama7: {
    by: "埼玉県",
    title: "7歳の一人歩きに注意(1都3県 平成25〜29年の累計)",
    url: "https://www.pref.saitama.lg.jp/a0311/saftey-chidl/7sai_no_hitori_aruki.html",
  },
  /* 図工 */
  vts: {
    by: "Abigail Housen・Philip Yenawine",
    title: "Visual Thinking Strategies(VTS)",
    url: "https://www.gvsu.edu/artmuseum/visual-thinking-strategies-152.htm",
  },
  /* 道徳 */
  mextDoutokuQA: {
    by: "文部科学省",
    title: "平成29年改訂の小・中学校学習指導要領に関するQ&A〈道徳に関すること〉",
    url: "https://www.mext.go.jp/content/1422362_001.pdf",
  },
  casel: {
    by: "CASEL",
    title: "What Is the CASEL Framework?(SELの5つの力)",
    url: "https://casel.org/fundamentals-of-sel/what-is-the-casel-framework/",
  },
  durlak2011: {
    by: "Durlak, J. A. ほか",
    title: "The impact of enhancing students' social and emotional learning: a meta-analysis(Child Development, 2011)",
    url: "https://pubmed.ncbi.nlm.nih.gov/21291449/",
  },
  lieberman2007: {
    by: "Lieberman, M. D. ほか",
    title: "Putting feelings into words: affect labeling(Psychological Science, 2007)",
    url: "https://pubmed.ncbi.nlm.nih.gov/17576282/",
  },
  /* 3つの力: お金 */
  shiruporutoProgram: {
    by: "金融広報中央委員会(現 金融経済教育推進機構 J-FLEC)",
    title: "金融教育プログラム 学校における金融教育の年齢層別目標(2021年改訂)",
    url: "https://www.shiruporuto.jp/public/data/survey/program/mokuhyo/",
  },
  ajello1987: {
    by: "Ajello, A. M., Bombi, A. S., Pontecorvo, C., Zucchermaglio, C.",
    title: "Teaching economics in primary school: The concepts of work and profit(International Journal of Behavioral Development, 1987)",
    url: "https://doi.org/10.1177/016502548701000104",
  },
  berti1986: {
    by: "Berti, A. E., Bombi, A. S., De Beni, R.",
    title: "The development of economic notions: Single sequence or separate acquisition?(Journal of Economic Psychology, 1986)",
    url: "https://research.unipd.it/handle/11577/2521409",
  },
  mextShakai3: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 社会 第3学年 内容(2) 地域に見られる生産や販売の仕事",
  },
});

export const ref = (k: keyof typeof SRC, use: string): Ref => ({ ...SRC[k], use });
