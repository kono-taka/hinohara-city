// くらしのお金の計算（住宅ローン・借りられる額・つみたて投資・iDeCo・医療費控除・贈与税・年収の壁）。
// 税の部分は src/lib/tax.ts（令和8年分）にそろえる。あくまで目安。

// ---------- 住宅ローン ----------
export type Repay = "ganri" | "ganpon"; // 元利均等 / 元金均等

export type LoanResult = {
  monthlyFirst: number; // 1回目の返済額（元利均等は毎月同じ）
  monthlyLast: number;
  total: number; // 返済の合計
  interest: number; // 利息の合計
  yearly: { year: number; balance: number; paidPrincipal: number; paidInterest: number }[];
};

/** 毎月返済（ボーナス返済なし）。金利は年利（%）、年数は1〜50年 */
export function loan(principal: number, ratePct: number, years: number, repay: Repay = "ganri"): LoanResult {
  const n = Math.round(years * 12);
  const r = ratePct / 100 / 12;
  if (principal <= 0 || n <= 0) return { monthlyFirst: 0, monthlyLast: 0, total: 0, interest: 0, yearly: [] };
  const fixed = r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
  let balance = principal;
  let total = 0;
  let first = 0;
  let last = 0;
  const yearly: LoanResult["yearly"] = [];
  let yP = 0;
  let yI = 0;
  for (let k = 1; k <= n; k++) {
    const interest = balance * r;
    const princ = repay === "ganri" ? fixed - interest : principal / n;
    const pay = princ + interest;
    balance = Math.max(0, balance - princ);
    total += pay;
    yP += princ;
    yI += interest;
    if (k === 1) first = pay;
    last = pay;
    if (k % 12 === 0 || k === n) {
      yearly.push({ year: Math.ceil(k / 12), balance: Math.round(balance), paidPrincipal: Math.round(yP), paidInterest: Math.round(yI) });
      yP = 0;
      yI = 0;
    }
  }
  return { monthlyFirst: Math.round(first), monthlyLast: Math.round(last), total: Math.round(total), interest: Math.round(total - principal), yearly };
}

/** 毎月の返済額から、借りられる額（元利均等）を逆算する */
export function principalFromMonthly(monthly: number, ratePct: number, years: number): number {
  const n = Math.round(years * 12);
  const r = ratePct / 100 / 12;
  if (monthly <= 0 || n <= 0) return 0;
  return Math.floor(r === 0 ? monthly * n : (monthly * (1 - Math.pow(1 + r, -n))) / r);
}

/**
 * 年収から借りられる額の目安。返済負担率（年間返済額 ÷ 年収）を、ゆとりの目安（20%・25%）と、
 * 金融機関の審査でよく使われる上限（年収400万円未満30%、以上35%。フラット35の基準）で出す。
 * 審査用の金利（screenPct）は、実際の金利より高めで見ることが多い。
 */
export function borrowable(annualIncome: number, ratePct: number, years: number, otherMonthly = 0) {
  const at = (ratio: number) => {
    const m = Math.max(0, (annualIncome * ratio) / 12 - otherMonthly);
    return { ratio, monthly: Math.floor(m), principal: principalFromMonthly(m, ratePct, years) };
  };
  const max = annualIncome < 4_000_000 ? 0.3 : 0.35;
  return { safe: at(0.2), normal: at(0.25), max: at(max) };
}

// ---------- つみたて投資 ----------
export type GrowthPoint = { year: number; paid: number; value: number };

/** 毎月の積立と、はじめの元手を、年利（%）の複利（月ごと）で増やした場合 */
export function tsumitate(monthly: number, years: number, ratePct: number, initial = 0): GrowthPoint[] {
  const r = ratePct / 100 / 12;
  let value = initial;
  let paid = initial;
  const out: GrowthPoint[] = [{ year: 0, paid: Math.round(paid), value: Math.round(value) }];
  for (let k = 1; k <= Math.round(years * 12); k++) {
    value = value * (1 + r) + monthly;
    paid += monthly;
    if (k % 12 === 0) out.push({ year: k / 12, paid: Math.round(paid), value: Math.round(value) });
  }
  return out;
}

/** 目標額のために、毎月いくら積み立てればよいか */
export function monthlyForGoal(goal: number, years: number, ratePct: number): number {
  const n = Math.round(years * 12);
  const r = ratePct / 100 / 12;
  if (n <= 0 || goal <= 0) return 0;
  return Math.ceil(r === 0 ? goal / n : (goal * r) / (Math.pow(1 + r, n) - 1));
}

// ---------- iDeCo ----------
export type IdecoType = "self" | "employeeNoPension" | "employeeWithPension" | "civil" | "homemaker";

/** 掛金の上限（月額、令和8年12月分の掛金から） */
export const IDECO_LIMIT: Record<IdecoType, number> = {
  self: 75_000, // 自営業・フリーランス（国民年金基金・付加保険料と合わせて）
  employeeNoPension: 62_000, // 会社員（会社の企業年金なし）
  employeeWithPension: 62_000, // 会社員（企業年金あり。会社の掛金と合わせた枠の中で）
  civil: 62_000, // 公務員（共済の掛金相当額と合わせた枠の中で）
  homemaker: 23_000, // 専業主婦・主夫（第3号被保険者）
};

// ---------- 医療費控除 ----------
/**
 * 医療費控除の額。（払った医療費 − 保険などで補てんされた額）−（10万円 か 総所得金額等の5% の少ない方）、上限200万円
 * 補てんされた額は、その給付の対象になった医療費からだけ引く（こえた分はほかの医療費から引かない）。
 * 画面では「その治療や出産にかかった額まで」で入れてもらう
 */
export function iryouhiDeduction(paid: number, covered: number, totalIncome: number): number {
  const net = Math.max(0, paid - covered);
  const floor = Math.min(100_000, Math.floor(totalIncome * 0.05));
  return Math.min(2_000_000, Math.max(0, net - floor));
}

/** セルフメディケーション税制の控除額。対象の市販薬の購入額 − 12,000円、上限88,000円 */
export function selfMedDeduction(bought: number): number {
  return Math.min(88_000, Math.max(0, bought - 12_000));
}

// ---------- 贈与税（暦年課税） ----------
const ZOUYO_GENERAL: [number, number, number][] = [
  [2_000_000, 0.1, 0], [3_000_000, 0.15, 100_000], [4_000_000, 0.2, 250_000], [6_000_000, 0.3, 650_000],
  [10_000_000, 0.4, 1_250_000], [15_000_000, 0.45, 1_750_000], [30_000_000, 0.5, 2_500_000], [Infinity, 0.55, 4_000_000],
];
const ZOUYO_SPECIAL: [number, number, number][] = [
  [2_000_000, 0.1, 0], [4_000_000, 0.15, 100_000], [6_000_000, 0.2, 300_000], [10_000_000, 0.3, 900_000],
  [15_000_000, 0.4, 1_900_000], [30_000_000, 0.45, 2_650_000], [45_000_000, 0.5, 4_150_000], [Infinity, 0.55, 6_400_000],
];
export const ZOUYO_BASIC = 1_100_000;

/**
 * 1年間（1月〜12月）にもらった額の贈与税。special = 父母・祖父母から、1月1日に18歳以上の子・孫がもらう場合（特例税率）
 * 基礎控除後の額は千円未満切り捨て、税額は百円未満切り捨て
 */
export function zouyoTax(amount: number, special: boolean): { taxable: number; tax: number; rate: number } {
  const taxable = Math.floor(Math.max(0, amount - ZOUYO_BASIC) / 1000) * 1000;
  if (taxable <= 0) return { taxable: 0, tax: 0, rate: 0 };
  for (const [max, rate, ded] of special ? ZOUYO_SPECIAL : ZOUYO_GENERAL) {
    if (taxable <= max) return { taxable, tax: Math.floor((taxable * rate - ded) / 100) * 100, rate };
  }
  return { taxable, tax: 0, rate: 0 };
}

/** 一般と特例が混ざる年（国税庁 No.4408 の按分の計算） */
export function zouyoMixed(general: number, special: number): number {
  const total = general + special;
  if (total <= ZOUYO_BASIC) return 0;
  if (general === 0) return zouyoTax(special, true).tax;
  if (special === 0) return zouyoTax(general, false).tax;
  const a = zouyoTax(total, false).tax * (general / total);
  const b = zouyoTax(total, true).tax * (special / total);
  return Math.floor((a + b) / 100) * 100;
}

// ---------- 年収の壁（パート・アルバイトの本人の給与収入、令和8年分） ----------
export type Kabe = { amount: number; who: "self" | "family"; title: string; body: string; kind: "tax" | "hoken" };

export const KABE: Kabe[] = [
  { amount: 1_100_000, who: "self", kind: "tax", title: "住民税がかかりはじめる（目安）", body: "住民税は、所得税より低い年収からかかります。かかりはじめる額は、住んでいる市区町村や家族の人数で違います。日野原市にお住まいの方は、市役所の税務課でお確かめいただけます。" },
  { amount: 1_300_000, who: "self", kind: "hoken", title: "家族の健康保険の扶養から外れる", body: "これからの1年の収入の見込みが130万円以上になると、家族の健康保険の扶養から外れ、自分で健康保険と年金に入ります（60歳以上などは180万円）。" },
    { amount: 1_690_000, who: "family", kind: "tax", title: "夫や妻の税金で差し引ける額が減りはじめる", body: "夫や妻が受ける控除（配偶者特別控除）が、年収に応じて少しずつ減ります。169万円までは、差し引ける額は38万円のまま変わりません。" },
  { amount: 1_780_000, who: "self", kind: "tax", title: "自分に所得税がかかりはじめる", body: "こえた分にだけ税金がかかるので、手取りが逆に減ることはありません。" },
  { amount: 2_070_000, who: "family", kind: "tax", title: "夫や妻の税金で差し引ける額がなくなる", body: "夫や妻が受ける控除が0円になります。" },
];

/** その壁をこえているか。社会保険の130万円は「以上」、税金は「こえたら」 */
export function kabePassed(k: Kabe, income: number): boolean {
  return k.kind === "hoken" ? income >= k.amount : income > k.amount;
}

/** 年収（パート本人）に対して、こえている壁とこの先の壁 */
export function kabeStatus(income: number) {
  return { passed: KABE.filter((k) => kabePassed(k, income)), next: KABE.filter((k) => !kabePassed(k, income)) };
}

// ---------- 消費税（インボイス登録した小さな個人事業者） ----------
export type Gyoushu = 1 | 2 | 3 | 4 | 5 | 6;
/** 簡易課税のみなし仕入率（第1種〜第6種） */
export const MINASHI: Record<Gyoushu, number> = { 1: 0.9, 2: 0.8, 3: 0.7, 4: 0.6, 5: 0.5, 6: 0.4 };
export const GYOUSHU_LABEL: Record<Gyoushu, string> = {
  1: "卸売業", 2: "小売業", 3: "製造業・建設業・農林漁業など", 4: "飲食店など（ほかに当てはまらない事業）", 5: "サービス業・運輸・金融など", 6: "不動産業",
};

/** 売上（税込）に含まれる消費税（国と地方の合計）。軽減税率8%の分は別に渡す */
export function uriageZei(sales10: number, sales8 = 0): number {
  return Math.floor((sales10 * 10) / 110 + (sales8 * 8) / 108);
}

/**
 * 納める消費税の目安。
 * tokurei: 令和8年分は2割特例（売上の税の20%）、令和9・10年分は3割特例（30%。個人事業者のみ）
 * kani: 簡易課税（売上の税 ×（1 − みなし仕入率））
 * 百円未満は切り捨て
 */
export function shohizei(sales10: number, sales8: number, gyoushu: Gyoushu, year: 2026 | 2027 | 2028) {
  const tax = uriageZei(sales10, sales8);
  const ratio = year === 2026 ? 0.2 : 0.3;
  const round = (n: number) => Math.floor(Math.round(n) / 100) * 100;
  return { uriageTax: tax, tokurei: round(tax * ratio), tokureiRatio: ratio, kani: round(tax * (1 - MINASHI[gyoushu])) };
}

// ---------- 時給・月給から年収へ（年収の壁チェック） ----------
/** 1年は52週として、時給 × 1日の時間 × 週の日数 × 52 */
export const WEEKS_PER_YEAR = 52;
export function annualFromHourly(hourly: number, hoursPerDay: number, daysPerWeek: number): number {
  return Math.round(hourly * hoursPerDay * daysPerWeek * WEEKS_PER_YEAR);
}
/** 月給 × 12 ＋ 賞与（1年の合計） */
export function annualFromMonthly(monthly: number, bonus = 0): number {
  return Math.round(monthly * 12 + bonus);
}
/** 時給で、年収 target 円以下に収めるための週の時間の上限（0.1時間きざみで切り捨て） */
export function weeklyHoursFor(target: number, hourly: number): number {
  if (hourly <= 0) return 0;
  return Math.floor((target / (hourly * WEEKS_PER_YEAR)) * 10 + 1e-9) / 10;
}

// ---------- 老後資金（65歳から、年金で足りない分） ----------
/**
 * 公的年金の例（令和8年度の月額。厚生労働省「令和8年度の年金額改定について」）。
 * 多様な例は、令和6年度に65歳になった方の平均的な加入期間から出した概算
 */
export const NENKIN_REI = {
  kokuminMangaku: 70_608, // 国民年金（老齢基礎年金）を40年納めた1人分
  fuufu: 237_279, // 会社員として40年働いた人と、その間ずっと扶養に入っていた配偶者の、夫婦2人分
  kaishaOtoko: 176_793, // 会社員の期間が中心の男性
  kaishaOnna: 134_640, // 会社員の期間が中心の女性
  jieiOtoko: 63_513, // 自営業など（国民年金だけ）の期間が中心の男性
  jieiOnna: 61_771, // 自営業など（国民年金だけ）の期間が中心の女性
} as const;

/** 65歳以上の無職世帯の、1か月の消費支出（総務省「家計調査（家計収支編）」2025年平均） */
export const ROUGO_SEIKATSUHI = { fuufu: 263_979, hitori: 148_445 } as const;

/**
 * 年金から引かれる税金と保険料（介護保険料・住民税など）の割合の目安。
 * 家計調査（2025年）で、65歳以上の無職世帯の実収入に対する非消費支出は、夫婦で約13%・ひとりで約10%
 */
export const NENKIN_HIKARERU = 0.1;

export type RougoInput = {
  pension: number; // 年金の見込み（月額・額面。世帯の合計）
  living: number; // 老後の生活費（月額）
  age: number; // いまの年齢
  until: number; // 何歳までの分を考えるか
  savings: number; // 老後に使える貯え（いまの貯金・退職金の見込みなど）
};

export const ROUGO_START = 65;

/** 年金の手取りで生活費をまかなえない分を、65歳（いまが65歳以上なら、いま）から until 歳まで足し合わせる */
export function rougo({ pension, living, age, until, savings }: RougoInput) {
  const net = Math.round(pension * (1 - NENKIN_HIKARERU));
  const gapMonthly = Math.max(0, living - net);
  const from = Math.max(age, ROUGO_START);
  const years = Math.max(0, until - from);
  const need = gapMonthly * 12 * years;
  const toPrepare = Math.max(0, need - savings);
  const yearsToStart = Math.max(0, ROUGO_START - age);
  return { net, gapMonthly, years, need, toPrepare, yearsToStart };
}

// ---------- 教育費（子どもひとり分） ----------
export type Setchi = "kou" | "shi"; // 公立 / 私立
export type Gakko = "youchien" | "shou" | "chuu" | "kou";

/**
 * 学校ごとの学習費の合計（円）。文部科学省「令和5年度 子供の学習費調査」の、学年ごとの平均を足した額。
 * 学校に払うお金・給食費・塾や習いごとの費用を含み、食費などの生活費は含まない
 */
export const GAKUSHUHI: Record<Gakko, { label: string; from: number; years: number; kou: number; shi: number }> = {
  youchien: { label: "幼稚園", from: 3, years: 3, kou: 532_177, shi: 1_038_087 },
  shou: { label: "小学校", from: 6, years: 6, kou: 2_017_378, shi: 10_974_394 },
  chuu: { label: "中学校", from: 12, years: 3, kou: 1_626_213, shi: 4_671_589 },
  kou: { label: "高校", from: 15, years: 3, kou: 1_787_328, shi: 3_077_235 },
};

/** 小学校から高校までの進み方 */
export const SHINRO: { key: string; label: string; shou: Setchi; chuu: Setchi; kou: Setchi }[] = [
  { key: "kou", label: "小・中・高とも公立", shou: "kou", chuu: "kou", kou: "kou" },
  { key: "kou-shi", label: "高校だけ私立", shou: "kou", chuu: "kou", kou: "shi" },
  { key: "chuu-shi", label: "中学から私立", shou: "kou", chuu: "shi", kou: "shi" },
  { key: "shou-shi", label: "小学校から私立", shou: "shi", chuu: "shi", kou: "shi" },
];

/**
 * 大学の4年間に、学校に納めるお金（入学料＋（授業料＋施設設備費）× 4年）。
 * 国立は国の省令の標準額、私立は文部科学省「私立大学等の令和7年度入学者に係る学生納付金等調査」の平均
 */
export const DAIGAKU: { key: string; label: string; nyugaku: number; nenkan: number }[] = [
  { key: "kokuritsu", label: "国立大学", nyugaku: 282_000, nenkan: 535_800 },
  { key: "bunkei", label: "私立大学（文科系）", nyugaku: 219_951, nenkan: 850_392 + 141_892 },
  { key: "rikei", label: "私立大学（理科系）", nyugaku: 245_362, nenkan: 1_195_313 + 161_378 },
];
export const DAIGAKU_NEN = 4;
export const daigakuTotal = (d: { nyugaku: number; nenkan: number }) => d.nyugaku + d.nenkan * DAIGAKU_NEN;

/** その学校のうち、いまの年齢から先にかかる分（年数で割り振る） */
export function gakkoRest(g: Gakko, setchi: Setchi, age: number): number {
  const s = GAKUSHUHI[g];
  const left = Math.min(s.years, Math.max(0, s.from + s.years - Math.max(age, s.from)));
  return Math.round((s[setchi] * left) / s.years);
}

/** いまの年齢から高校卒業までの学習費（youchien が null なら幼稚園の分は入れない） */
export function gakushuhiRest(age: number, shinro: { shou: Setchi; chuu: Setchi; kou: Setchi }, youchien: Setchi | null = null): number {
  return (youchien ? gakkoRest("youchien", youchien, age) : 0)
    + gakkoRest("shou", shinro.shou, age) + gakkoRest("chuu", shinro.chuu, age) + gakkoRest("kou", shinro.kou, age);
}

/**
 * 児童手当（令和6年10月からの制度）を、いまの年齢から高校卒業まで受け取る額の目安。
 * 3歳未満は月15,000円、3歳から高校生年代までは月10,000円。第3子以降は、どの年齢でも月30,000円。
 * 年齢は誕生日で区切り、高校卒業は18歳の誕生日までとして数える（実際は18歳になった年度の3月まで）
 */
export function jidouTeate(age: number, daisanshi = false): number {
  const a = Math.max(0, age);
  const under3 = Math.max(0, 3 - a) * 12;
  const over3 = Math.max(0, 18 - Math.max(a, 3)) * 12;
  return daisanshi ? (under3 + over3) * 30_000 : under3 * 15_000 + over3 * 10_000;
}
