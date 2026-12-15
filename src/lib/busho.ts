/*
 * 市役所の部署マスタ(部署名・電話番号・内線・場所)。
 * 部署の名前と電話番号は、ここ1か所に置き、ページはここから引く(docs/hasshin-tebiki.md「部署名・電話番号・料金は、くわしいページ1か所に置き…」)。
 * 組織・部署案内(/shisei/soshiki)と問い合わせ窓口(/inquiry)の表は、この一覧から作る。
 * npm run tenken が、ここにない市役所の電話番号(0100-88-1xxx・0100-88-83xx)と、部署名の旧い書き方を止める。
 */

export type Busho = {
  /** 部署名(正式) */
  name: string;
  /** 直通電話 */
  tel: string;
  /** 内線 */
  ext: string;
  /** 場所(組織・部署案内の見出し) */
  floor: string;
  /** 主な担当業務 */
  duties: string;
  /** 問い合わせ窓口(/inquiry)に出すときの、短い業務の説明とメール */
  inquiry?: { label: string; mail: string };
};

export const DAIHYO_TEL = "0100-88-1111";
export const DAIHYO_FAX = "0100-88-1199";

export const FLOORS = ["1階", "2階", "3階", "4階", "教育委員会棟（別棟）"] as const;

export const BUSHO: Busho[] = [
  // 1階
  { name: "市民課", tel: "0100-88-1113", ext: "212", floor: "1階", duties: "住民登録・戸籍・印鑑登録・マイナンバーカード・各種証明書の交付・国民年金", inquiry: { label: "住民登録・戸籍・マイナンバー・国民年金", mail: "shimin@city.hinohara.lg.jp" } },
  { name: "税務課", tel: "0100-88-1116", ext: "221", floor: "1階", duties: "市民税・固定資産税・軽自動車税・国民健康保険税・納税証明", inquiry: { label: "市税・固定資産税", mail: "zeimu@city.hinohara.lg.jp" } },
  { name: "収納課", tel: "0100-88-1119", ext: "231", floor: "1階", duties: "市税・保険料等の収納・口座振替・徴収猶予・換価の猶予" },
  { name: "会計課", tel: "0100-88-1120", ext: "241", floor: "1階", duties: "市の収入・支出の審査および執行" },
  // 2階
  { name: "総務課", tel: "0100-88-1121", ext: "121", floor: "2階", duties: "文書管理・情報公開・個人情報保護・庁舎管理・人事・防災・危機管理", inquiry: { label: "情報公開・防災・職員採用", mail: "somu@city.hinohara.lg.jp" } },
  { name: "企画政策課", tel: "0100-88-1114", ext: "101", floor: "2階", duties: "総合計画・財政・広報・広聴・ふるさと納税・移住定住・統計", inquiry: { label: "総合計画・広報・移住定住・ふるさと納税", mail: "kikaku@city.hinohara.lg.jp" } },
  { name: "財政課", tel: "0100-88-1111", ext: "111", floor: "2階", duties: "予算編成・決算・財政分析・市有財産管理", inquiry: { label: "予算・決算", mail: "zaisei@city.hinohara.lg.jp" } },
  { name: "秘書広報課", tel: "0100-88-1102", ext: "102", floor: "2階", duties: "市長・副市長の秘書、記者会見・広報誌・ウェブサイト管理" },
  { name: "情報管理課", tel: "0100-88-1132", ext: "132", floor: "2階", duties: "情報システム管理・電子行政・サイバーセキュリティ" },
  { name: "契約検査課", tel: "0100-88-1122", ext: "122", floor: "2階", duties: "入札・契約・工事検査・物品調達" },
  { name: "施設管理課", tel: "0100-88-1133", ext: "133", floor: "2階", duties: "市の公共施設の管理・修繕" },
  { name: "上下水道課", tel: "0100-88-1170", ext: "170", floor: "2階", duties: "水道・下水道の使用手続き・料金・漏水修理" },
  // 3階
  { name: "健康推進課", tel: "0100-88-1165", ext: "165", floor: "3階", duties: "国民健康保険・後期高齢者医療・健康診断・予防接種・母子保健", inquiry: { label: "国民健康保険・予防接種・健診", mail: "kenko@city.hinohara.lg.jp" } },
  { name: "介護保険課", tel: "0100-88-1162", ext: "162", floor: "3階", duties: "介護保険・認定調査・高齢者支援・地域包括ケア", inquiry: { label: "介護保険・高齢者支援", mail: "koreisha@city.hinohara.lg.jp" } },
  { name: "福祉課", tel: "0100-88-1161", ext: "161", floor: "3階", duties: "生活保護・障がい福祉・生活困窮者支援・ひとり親家庭の医療費助成・民生委員", inquiry: { label: "生活保護・障がい福祉・生活困窮", mail: "fukushi@city.hinohara.lg.jp" } },
  { name: "子育て支援課", tel: "0100-88-1172", ext: "172", floor: "3階", duties: "保育所入所・放課後学童・児童手当・ひとり親支援・子育て相談", inquiry: { label: "保育所・児童手当", mail: "kosodate@city.hinohara.lg.jp" } },
  { name: "選挙管理委員会事務局", tel: "0100-88-8340", ext: "340", floor: "3階", duties: "選挙の執行・選挙人名簿管理・期日前投票" },
  { name: "監査委員事務局", tel: "0100-88-8350", ext: "350", floor: "3階", duties: "市の財政・事業の監査・検査" },
  // 4階
  { name: "建設課", tel: "0100-88-1181", ext: "181", floor: "4階", duties: "道路・河川・橋梁の管理、公共交通・バス路線・デマンドタクシー・開発許可", inquiry: { label: "道路・河川・公共交通", mail: "kensetsu@city.hinohara.lg.jp" } },
  { name: "都市計画課", tel: "0100-88-1185", ext: "185", floor: "4階", duties: "都市計画・建築確認・景観・空き家対策" },
  { name: "住宅課", tel: "0100-88-1182", ext: "182", floor: "4階", duties: "市営住宅管理・住宅リフォーム補助・住宅相談" },
  { name: "環境対策課", tel: "0100-88-1136", ext: "152", floor: "4階", duties: "ごみ・資源物収集、環境保全・ゼロカーボン推進・霊園", inquiry: { label: "ごみ・リサイクル・自然環境", mail: "kankyo@city.hinohara.lg.jp" } },
  { name: "農林課", tel: "0100-88-1143", ext: "143", floor: "4階", duties: "農業振興・農地転用・林業・農業公園・有害鳥獣対策", inquiry: { label: "農林業・農地", mail: "norin@city.hinohara.lg.jp" } },
  { name: "農業委員会事務局", tel: "0100-88-1144", ext: "144", floor: "4階", duties: "農地の売買・貸し借りの許可、農地転用の審議、農業者年金" },
  { name: "産業振興課", tel: "0100-88-1141", ext: "141", floor: "4階", duties: "商工業振興・観光・移住定住・企業誘致・雇用促進", inquiry: { label: "商工・観光・企業誘致", mail: "kanko@city.hinohara.lg.jp" } },
  { name: "議会事務局", tel: "0100-88-8321", ext: "321", floor: "4階", duties: "市議会の運営・会議録・傍聴の受付" },
  // 教育委員会棟
  { name: "教育総務課", tel: "0100-88-8301", ext: "301", floor: "教育委員会棟（別棟）", duties: "学校教育・学校管理・就学援助・就学相談・教育相談・教育政策", inquiry: { label: "小中学校・教育委員会", mail: "gakko@city.hinohara.lg.jp" } },
  { name: "生涯学習課", tel: "0100-88-8311", ext: "311", floor: "教育委員会棟（別棟）", duties: "図書館・公民館・スポーツ振興・文化財保護・社会教育", inquiry: { label: "図書館・文化・スポーツ", mail: "shogai@city.hinohara.lg.jp" } },
  { name: "学校給食センター", tel: "0100-88-8320", ext: "320", floor: "教育委員会棟（別棟）", duties: "市立小中学校の給食調理・食育推進" },
];

/** 部署ではないが、市役所の番号帯(0100-88-1xxx・83xx)を使う窓口 */
export const MADOGUCHI: { name: string; tel: string }[] = [
  { name: "市役所代表", tel: DAIHYO_TEL },
  { name: "市役所代表FAX", tel: DAIHYO_FAX },
  { name: "上下水道課 緊急専用（24時間）", tel: "0100-88-1275" },
  { name: "粗大ごみ受付", tel: "0100-88-1200" },
  { name: "日野原市観光案内所", tel: "0100-88-1150" },
  { name: "白嶺ビジターセンター", tel: "0100-88-1155" },
  { name: "ひのはらやまびこ祭り実行委員会事務局", tel: "0100-88-1145" },
  { name: "日野原市消防本部", tel: "0100-88-1190" },
  { name: "選挙管理委員会事務局FAX", tel: "0100-88-8341" },
  { name: "日野原市商工会", tel: "0100-88-1300" },
];

const byName = new Map(BUSHO.map((b) => [b.name, b]));

/** 部署名から、マスタの1件を返す(ない名前なら undefined) */
export function busho(name: string): Busho | undefined {
  return byName.get(name);
}

/** 「0100-88-1161（内線 161）」の形 */
export function telWithExt(name: string): string | undefined {
  const b = byName.get(name);
  return b && `${b.tel}（内線 ${b.ext}）`;
}
