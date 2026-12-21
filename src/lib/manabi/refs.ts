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
  mextSeikatsu: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 生活 第1学年及び第2学年 内容(2) 家庭と生活・(3) 地域と生活・(4) 公共物や公共施設の利用",
  },
  mextShakai4: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 社会 第4学年 内容(2) 人々の健康や生活環境を支える事業",
  },
  mextShakai5: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 社会 第5学年 内容(2) 我が国の農業や水産業における食料生産・(3) 我が国の工業生産・(4) 我が国の産業と情報との関わり",
  },
  mextShakai6: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 社会 第6学年 内容(1) 我が国の政治の働き",
  },
  mextKatei5: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 家庭 内容C(1) 物や金銭の使い方と買物",
  },
  mextDoutoku: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 特別の教科 道徳 内容(A 節度,節制/B 友情,信頼/C 勤労,公共の精神)",
  },
  mextSansu: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 算数 各学年の内容(数と計算・変化と関係)",
  },
  mischel1989: {
    by: "Mischel, W., Shoda, Y., Rodriguez, M. L.",
    title: "Delay of gratification in children(Science 244, 1989)",
    url: "https://doi.org/10.1126/science.2658056",
  },
  webley1993: {
    by: "Sonuga-Barke, E. J. S., Webley, P.",
    title: "Children's Saving: A Study in the Development of Economic Behaviour(Lawrence Erlbaum, 1993)",
  },
  jahoda1981: {
    by: "Jahoda, G.",
    title: "The development of thinking about economic institutions: The bank(Cahiers de Psychologie Cognitive, 1981)",
  },
  smith1776: {
    by: "アダム・スミス",
    title: "国富論(1776) 第1編第1章 分業について",
  },
  ntaKids: {
    by: "国税庁",
    title: "税の学習コーナー(小学生向け)",
  },
  minpo: {
    by: "民法(明治29年法律第89号)",
    title: "第522条(契約の成立と方式)・第5条(未成年者の法律行為)",
    url: "https://laws.e-gov.go.jp/law/129AC0000000089",
  },
  /* 3つの力: じょうほう */
  mextJohoTebiki: {
    by: "文部科学省",
    title: "教育の情報化に関する手引(追補版)(2020) 第2章 情報活用能力の育成・情報モラル教育",
    url: "https://www.mext.go.jp/a_menu/shotou/zyouhou/detail/mext_00117.html",
  },
  mextSousoku: {
    by: "文部科学省",
    title: "小学校学習指導要領(平成29年告示) 第1章 総則 第2の2(1)(情報活用能力を学習の基盤となる資質・能力とする)",
  },
  kumar2017: {
    by: "Kumar ほか(CSCW 2017)",
    title: "\"No Telling Passcodes Out Because They're Private\": Understanding Children's Mental Models of Privacy and Security Online",
    url: "https://pearl.umd.edu/wp-content/uploads/2019/01/Kumar_etal-2017-CSCW.pdf",
  },
  biaShare: {
    by: "Google",
    title: "Be Internet Awesome カリキュラム「Share with Care」(2021)",
    url: "https://storage.googleapis.com/gweb-interland.appspot.com/en-us/hub/pdfs/2021/BIA_Curriculum_Smart_ShareWithCare_June-2021.pdf",
  },
  tokyoSmartphone: {
    by: "東京都",
    title: "令和6年度 家庭における青少年のスマートフォン等の利用等に関する調査",
    url: "https://www.metro.tokyo.lg.jp/information/press/2025/04/2025043010",
  },
  shegLateral: {
    by: "スタンフォード大学教育大学院(Wineburg・McGrew)",
    title: "専門家はネットの情報をどう確かめるか(横に読む lateral reading)",
    url: "https://ed.stanford.edu/news/stanford-scholars-observe-experts-see-how-they-evaluate-credibility-information-online",
  },
  soumuTrouble: {
    by: "総務省",
    title: "インターネットトラブル事例集(2025年版)",
    url: "https://www.soumu.go.jp/use_the_internet_wisely/trouble/",
  },
});

export const ref = (k: keyof typeof SRC, use: string): Ref => ({ ...SRC[k], use });
