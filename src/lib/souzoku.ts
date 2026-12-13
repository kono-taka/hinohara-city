// 相続税の目安（法定相続分どおりに分けた場合）
// 国税庁 タックスアンサー No.4152（計算の流れ）・No.4155（速算表）にもとづく。
//   基礎控除 = 3,000万円 + 600万円 × 法定相続人の数
//   課税遺産総額を法定相続分で分けたと仮定して速算表で税額を出し、合計したものを実際の取り分で割りふる
//   配偶者は「配偶者の税額軽減」で、法定相続分（または1億6千万円）までは税金がかからない
//   兄弟姉妹は税額が2割増し
// 生命保険金・死亡退職金の非課税枠（500万円×法定相続人の数）も入れられるようにする。

export type Heirs = {
  spouse: boolean;
  children: number; // 子ども（亡くなった子の代わりに相続する孫も含めて数える）
  parents: number; // 子どもがいないときの父母（0〜2）
  siblings: number; // 子どもも父母もいないときの兄弟姉妹
};

const TABLE: [number, number, number][] = [
  [10_000_000, 0.1, 0],
  [30_000_000, 0.15, 500_000],
  [50_000_000, 0.2, 2_000_000],
  [100_000_000, 0.3, 7_000_000],
  [200_000_000, 0.4, 17_000_000],
  [300_000_000, 0.45, 27_000_000],
  [600_000_000, 0.5, 42_000_000],
  [Infinity, 0.55, 72_000_000],
];

export function quickTax(amount: number): number {
  const a = Math.floor(Math.max(0, amount) / 1000) * 1000; // 千円未満切り捨て
  for (const [max, rate, ded] of TABLE) if (a <= max) return Math.max(0, Math.floor(a * rate - ded));
  return 0;
}

export type Share = { who: "spouse" | "child" | "parent" | "sibling"; label: string; ratio: number };

/** 法定相続分。子 → 父母 → 兄弟姉妹 の順で、先の順位がいれば後の順位は相続人にならない */
export function legalShares(h: Heirs): Share[] {
  const out: Share[] = [];
  const others: { who: Share["who"]; n: number; label: string; spouseRatio: number } | null =
    h.children > 0 ? { who: "child", n: h.children, label: "子ども", spouseRatio: 1 / 2 }
    : h.parents > 0 ? { who: "parent", n: Math.min(h.parents, 2), label: "親", spouseRatio: 2 / 3 }
    : h.siblings > 0 ? { who: "sibling", n: h.siblings, label: "兄弟姉妹", spouseRatio: 3 / 4 }
    : null;
  if (h.spouse) out.push({ who: "spouse", label: "配偶者", ratio: others ? others.spouseRatio : 1 });
  if (others) {
    const rest = h.spouse ? 1 - others.spouseRatio : 1;
    for (let i = 0; i < others.n; i++) out.push({ who: others.who, label: `${others.label}${others.n > 1 ? ` ${i + 1}` : ""}`, ratio: rest / others.n });
  }
  return out;
}

export type SouzokuResult = {
  heirsCount: number;
  basic: number; // 基礎控除
  insuranceExempt: number; // 生命保険金の非課税枠（使った分）
  taxableEstate: number; // 課税遺産総額（基礎控除を引いたあと）
  totalTax: number; // 相続税の総額（配偶者の税額軽減の前）
  payable: number; // 実際に納める合計（法定相続分どおり分けた場合）
  perHeir: { label: string; share: number; amount: number; tax: number }[];
};

export function computeSouzoku(estate: number, insurance: number, debts: number, h: Heirs): SouzokuResult {
  const shares = legalShares(h);
  const n = shares.length;
  const insuranceExempt = Math.min(insurance, 5_000_000 * n);
  const net = Math.max(0, estate + insurance - insuranceExempt - debts);
  const basic = 30_000_000 + 6_000_000 * n;
  const taxableEstate = Math.max(0, net - basic);
  const totalTax = shares.reduce((sum, s) => sum + quickTax(taxableEstate * s.ratio), 0);
  const perHeir = shares.map((s) => {
    let tax = net > 0 ? Math.floor((totalTax * ((net * s.ratio) / net)) / 100) * 100 : 0;
    if (s.who === "spouse") tax = 0; // 法定相続分どおりなら、配偶者の税額軽減で0
    if (s.who === "sibling") tax = Math.floor((tax * 1.2) / 100) * 100;
    return { label: s.label, share: s.ratio, amount: Math.round(net * s.ratio), tax };
  });
  return {
    heirsCount: n, basic, insuranceExempt, taxableEstate, totalTax,
    payable: perHeir.reduce((a, b) => a + b.tax, 0), perHeir,
  };
}
