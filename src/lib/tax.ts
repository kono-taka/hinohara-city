// 給料と税金の目安を出す計算（手取り計算・ふるさと納税の上限で共通に使う）
// 対象: 令和8年（2026年）分の所得税と、それにもとづく令和9年度の住民税。会社員（給与だけ）の場合の目安。
//
// 使っている決まり（令和7年度・令和8年度の税制改正後）
//   給与所得控除: 収入220万円以下は74万円。それを超えると 30%+8万 → 20%+44万 → 10%+110万 → 上限195万円
//     （国税庁の表は660万円未満を4千円刻みで計算するが、ここでは式のまま計算する。差は数百円）
//   所得税の基礎控除: 合計所得489万円以下104万円 / 655万円以下67万円 / 2,350万円以下62万円 / 以降48・32・16・0万円
//   住民税の基礎控除: 43万円（2,400万円超は29・15・0万円）。住民税の給与所得控除の最低額も令和9年度分から74万円
//   所得税の税率: 5〜45%の7段階、復興特別所得税は所得税額の2.1%
//   住民税の所得割: 10%。調整控除あり
//   社会保険料: 会社員の目安として、健康保険5.0%（40〜64歳は介護保険を足して5.8%）、厚生年金9.15%（月65万円が上限）、雇用保険0.5%（令和8年度・一般の事業）
//
// あくまで目安。実際の額は、住む市区町村・加入する健康保険・ほかの控除（医療費・生命保険・住宅ローンなど）で変わる。

export type Family = {
  spouse: boolean; // 配偶者控除を受ける（配偶者の収入が給与だけで136万円以下などの場合）
  general: number; // 一般の扶養親族（16〜18歳、23〜69歳）
  specific: number; // 特定扶養親族（19〜22歳）
  elderly: number; // 70歳以上の扶養親族（同居していない場合）
};

export const NO_FAMILY: Family = { spouse: false, general: 0, specific: 0, elderly: 0 };

/** 給与所得控除（令和8年分〜） */
export function salaryDeduction(income: number): number {
  if (income <= 2_200_000) return Math.min(income, 740_000);
  if (income <= 3_600_000) return Math.floor(income * 0.3) + 80_000;
  if (income <= 6_600_000) return Math.floor(income * 0.2) + 440_000;
  if (income <= 8_500_000) return Math.floor(income * 0.1) + 1_100_000;
  return 1_950_000;
}

/** 所得税の基礎控除（令和8・9年分） */
export function basicDeductionIncomeTax(totalIncome: number): number {
  if (totalIncome <= 4_890_000) return 1_040_000;
  if (totalIncome <= 6_550_000) return 670_000;
  if (totalIncome <= 23_500_000) return 620_000;
  if (totalIncome <= 24_000_000) return 480_000;
  if (totalIncome <= 24_500_000) return 320_000;
  if (totalIncome <= 25_000_000) return 160_000;
  return 0;
}

/** 住民税の基礎控除 */
export function basicDeductionResident(totalIncome: number): number {
  if (totalIncome <= 24_000_000) return 430_000;
  if (totalIncome <= 24_500_000) return 290_000;
  if (totalIncome <= 25_000_000) return 150_000;
  return 0;
}

/** 社会保険料（会社員の本人負担の目安、年額） */
export function socialInsurance(income: number, age40to64: boolean): number {
  const health = income * (age40to64 ? 0.058 : 0.05);
  const pension = Math.min(income, 650_000 * 12) * 0.0915;
  const employment = income * 0.005;
  return Math.round(health + pension + employment);
}

/** 扶養などの人的控除（所得税・住民税）。配偶者控除は本人の合計所得900万円以下の満額で見る */
export function familyDeductions(f: Family, totalIncome: number): { incomeTax: number; resident: number; diff: number } {
  // 本人の合計所得が多いと配偶者控除が減る（900万円超で段階的に、1,000万円超で0）
  const spouseIT = !f.spouse ? 0 : totalIncome <= 9_000_000 ? 380_000 : totalIncome <= 9_500_000 ? 260_000 : totalIncome <= 10_000_000 ? 130_000 : 0;
  const spouseRT = !f.spouse ? 0 : totalIncome <= 9_000_000 ? 330_000 : totalIncome <= 9_500_000 ? 220_000 : totalIncome <= 10_000_000 ? 110_000 : 0;
  const incomeTax = spouseIT + f.general * 380_000 + f.specific * 630_000 + f.elderly * 480_000;
  const resident = spouseRT + f.general * 330_000 + f.specific * 450_000 + f.elderly * 380_000;
  // 人的控除の差（住民税の調整控除に使う）: 基礎5万・配偶者5万・一般5万・特定18万・老人10万
  const diff = 50_000 + (spouseIT > 0 ? 50_000 : 0) + f.general * 50_000 + f.specific * 180_000 + f.elderly * 100_000;
  return { incomeTax, resident, diff };
}

const BRACKETS: [number, number, number][] = [
  // [上限, 税率, 控除額]
  [1_949_000, 0.05, 0],
  [3_299_000, 0.1, 97_500],
  [6_949_000, 0.2, 427_500],
  [8_999_000, 0.23, 636_000],
  [17_999_000, 0.33, 1_536_000],
  [39_999_000, 0.4, 2_796_000],
  [Infinity, 0.45, 4_796_000],
];

/** 課税所得に対する所得税率（ふるさと納税の計算に使う） */
export function incomeTaxRate(taxable: number): number {
  for (const [max, rate] of BRACKETS) if (taxable <= max) return rate;
  return 0.45;
}

/** 所得税（復興特別所得税を含む）。課税所得は千円未満切り捨て、税額は百円未満切り捨て */
export function incomeTax(taxable: number): number {
  const t = Math.floor(Math.max(0, taxable) / 1000) * 1000;
  let base = 0;
  for (const [max, rate, ded] of BRACKETS) {
    if (t <= max) { base = t * rate - ded; break; }
  }
  return Math.floor((Math.max(0, base) * 1.021) / 100) * 100;
}

export type TaxResult = {
  income: number; // 給与収入
  salaryDeduction: number;
  totalIncome: number; // 給与所得（合計所得）
  social: number; // 社会保険料
  taxableIT: number; // 所得税の課税所得
  taxableRT: number; // 住民税の課税所得
  incomeTax: number; // 所得税（復興税込み）
  residentShotokuwari: number; // 住民税の所得割（調整控除後）
  residentTax: number; // 住民税（所得割＋均等割5,000円＋森林環境税1,000円）
  takeHome: number; // 手取り（年）
  rate: number; // 所得税率（ふるさと納税用）
  businessTax: number; // 個人事業税（自営業のみ。会社員は0）
};

export function computeTax(income: number, family: Family = NO_FAMILY, age40to64 = false, extra = 0): TaxResult {
  const sd = salaryDeduction(income);
  const totalIncome = Math.max(0, income - sd);
  const social = income > 0 ? socialInsurance(income, age40to64) : 0;
  return finish(income, sd, totalIncome, social, family, 0, extra);
}

/** 所得（合計所得）と社会保険料から、所得税・住民税を出す（会社員・自営業で共通） */
function finish(income: number, sd: number, totalIncome: number, social: number, family: Family, businessTax = 0, extra = 0): TaxResult {
  // extra: 医療費控除・iDeCoの掛金など、所得税・住民税の両方で差し引く控除の合計
  const fam = familyDeductions(family, totalIncome);
  const taxableIT = Math.max(0, Math.floor((totalIncome - social - extra - basicDeductionIncomeTax(totalIncome) - fam.incomeTax) / 1000) * 1000);
  const taxableRT = Math.max(0, Math.floor((totalIncome - social - extra - basicDeductionResident(totalIncome) - fam.resident) / 1000) * 1000);
  const it = incomeTax(taxableIT);
  // 住民税の所得割（10%）と調整控除
  let adjust = 0;
  if (taxableRT > 0 && totalIncome <= 25_000_000) {
    adjust = taxableRT <= 2_000_000
      ? Math.min(fam.diff, taxableRT) * 0.05
      : Math.max((fam.diff - (taxableRT - 2_000_000)) * 0.05, 2_500);
  }
  const shotokuwari = Math.max(0, Math.floor((taxableRT * 0.1 - adjust) / 100) * 100);
  // 均等割（住民税5,000円）と森林環境税（1,000円）は、所得が少なくてかからない人もいるが、ここでは住民税がかかる人に足す
  const residentTax = shotokuwari > 0 ? shotokuwari + 6_000 : 0;
  return {
    income, salaryDeduction: sd, totalIncome, social, taxableIT, taxableRT,
    incomeTax: it, residentShotokuwari: shotokuwari, residentTax,
    takeHome: income - social - it - residentTax - businessTax,
    rate: incomeTaxRate(taxableIT),
    businessTax,
  };
}

export type Age = "u40" | "40to64" | "o65";
export type Blue = "blue65" | "blue10" | "white";
export const BLUE_DEDUCTION: Record<Blue, number> = { blue65: 650_000, blue10: 100_000, white: 0 };

// 自営業の社会保険料の目安（令和8年度）
//   国民年金: 月17,920円（日本年金機構）。65歳以上は払わない扱いにする
//   国民健康保険: 市区町村で料率がちがう。ここでは平均的な形として
//     （所得−43万円）×10%（40〜64歳は介護分を足して12%）＋均等割5万円、上限96万円（介護分ありは113万円）
export const KOKUMIN_NENKIN_MONTH = 17_920;
export function kokuhoEstimate(totalIncome: number, age: Age): number {
  const base = Math.max(0, totalIncome - 430_000);
  const kaigo = age === "40to64";
  const fee = base * (kaigo ? 0.12 : 0.1) + 50_000;
  return Math.round(Math.min(fee, kaigo ? 1_130_000 : 960_000));
}

/** 自営業（個人事業主）の場合。売上−経費−青色申告特別控除 が事業所得になる */
export function computeTaxBusiness(sales: number, expenses: number, blue: Blue, family: Family = NO_FAMILY, age: Age = "u40", extra = 0): TaxResult {
  const profit = Math.max(0, sales - expenses);
  const blueDed = Math.min(profit, BLUE_DEDUCTION[blue]);
  const totalIncome = profit - blueDed;
  const social = profit > 0 ? kokuhoEstimate(totalIncome, age) + (age === "o65" ? 0 : KOKUMIN_NENKIN_MONTH * 12) : 0;
  // 個人事業税: （青色申告特別控除の前の所得−事業主控除290万円）×5%（多くの業種の税率。業種により3〜5%、かからない業種もある）
  const businessTax = Math.floor(Math.max(0, profit - 2_900_000) * 0.05 / 100) * 100;
  // 手取りは、売上から経費を引いた「もうけ」から税金と保険料を引いたもの
  return finish(profit, blueDed, totalIncome, social, family, businessTax, extra);
}

/**
 * ふるさと納税で、自己負担2,000円で済む寄付額の上限（目安）
 * 住民税の特例分 =（寄付−2,000円）×（90%−所得税率×1.021）が、住民税所得割の20%を超えない範囲
 */
export function furusatoLimit(t: TaxResult): number {
  if (t.residentShotokuwari <= 0) return 0;
  const ratio = 0.9 - t.rate * 1.021;
  const limit = (t.residentShotokuwari * 0.2) / ratio + 2_000;
  return Math.floor(limit / 1000) * 1000; // 千円単位に切り捨てて、少し控えめに出す
}

/** 万円の入力（例「450」）を円にする。全角・カンマ・小数OK */
export function parseMan(input: string): number {
  const s = (input ?? "")
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[．]/g, ".")
    .replace(/[,，\s万円]/g, "");
  if (!/^\d+(\.\d+)?$/.test(s)) return 0;
  return Math.round(Number(s) * 10_000);
}
