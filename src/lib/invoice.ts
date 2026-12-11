// 請求書・見積書メーカーの計算ロジック（画面から切り離して、テストで確かめられるようにする）
// 金額はすべて円の整数で扱う。数量だけは小数第2位まで認める（例: 1.5時間）。

export type TaxRate = 10 | 8 | 0; // 0 = 消費税の対象外（非課税・不課税）
export type PriceMode = "excl" | "incl"; // 単価を税抜で入れるか、税込で入れるか
export type Rounding = "floor" | "round" | "ceil"; // 端数処理（切り捨て・四捨五入・切り上げ）
export type DocKind = "invoice" | "estimate";
export type Honorific = "御中" | "様";

export type LineItem = {
  id: string;
  name: string;
  qty: string; // 入力のまま持つ（空欄や途中の入力でも壊れないように）
  unit: string;
  price: string;
  rate: TaxRate;
};

export type InvoiceDoc = {
  kind: DocKind;
  number: string;
  issueDate: string; // YYYY-MM-DD
  tradeDate: string; // 取引年月日（自由記述。例: 2026年12月分）
  dueDate: string; // 請求書は支払期限、見積書は有効期限
  subject: string;
  toName: string;
  honorific: Honorific;
  fromName: string;
  fromAddress: string;
  fromTel: string;
  regNo: string; // 適格請求書発行事業者の登録番号（T+13桁）
  bank: string;
  note: string;
  priceMode: PriceMode;
  rounding: Rounding;
  items: LineItem[];
};

export type RateSummary = {
  rate: TaxRate;
  amount: number; // 明細の合計（priceMode のとおり。税抜 or 税込）
  base: number; // 税抜の対象額
  tax: number; // 消費税額
  incl: number; // 税込の額
};

export type InvoiceTotals = {
  lines: { id: string; amount: number }[];
  byRate: RateSummary[]; // 明細のある税率だけ。10% → 8% → 対象外 の順
  subtotal: number; // 税抜の合計
  tax: number; // 消費税の合計
  total: number; // 税込の合計（請求金額）
};

/** 全角数字・カンマ・空白を取り除いて数値にする。読めなければ null */
export function parseNumber(input: string): number | null {
  const s = input
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[．]/g, ".")
    .replace(/[－ー−]/g, "-")
    .replace(/[,，\s円]/g, "");
  if (s === "" || s === "-" || s === ".") return null;
  if (!/^-?\d+(\.\d+)?$/.test(s)) return null;
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

/** 整数どうしの割り算を、指定の端数処理で整数にする（負の数は絶対値で処理して符号を戻す） */
export function roundDiv(numerator: number, denominator: number, mode: Rounding): number {
  if (denominator <= 0) throw new Error("denominator must be positive");
  const sign = numerator < 0 ? -1 : 1;
  const n = Math.abs(numerator);
  const q = Math.floor(n / denominator);
  const r = n - q * denominator;
  let result = q;
  if (mode === "ceil" && r > 0) result = q + 1;
  if (mode === "round" && r * 2 >= denominator) result = q + 1;
  return sign * result || 0;
}

/** 明細1行の金額。数量は小数第2位まで、単価は円単位（小数は四捨五入して円にする） */
export function lineAmount(item: Pick<LineItem, "qty" | "price">, rounding: Rounding): number {
  const qty = parseNumber(item.qty);
  const price = parseNumber(item.price);
  if (qty === null || price === null) return 0;
  const qtyHundredths = Math.round(qty * 100);
  const yen = Math.round(price);
  return roundDiv(qtyHundredths * yen, 100, rounding);
}

const RATE_ORDER: TaxRate[] = [10, 8, 0];

/** 書類全体の計算。消費税は「税率ごとに合計してから1回だけ端数処理」する（インボイスのルール） */
export function computeTotals(doc: Pick<InvoiceDoc, "items" | "priceMode" | "rounding">): InvoiceTotals {
  const lines = doc.items.map((it) => ({ id: it.id, rate: it.rate, amount: lineAmount(it, doc.rounding) }));
  const used = new Set(doc.items.filter((it) => it.name.trim() !== "" || lineAmount(it, doc.rounding) !== 0).map((it) => it.rate));

  const byRate: RateSummary[] = RATE_ORDER.filter((r) => used.has(r)).map((rate) => {
    const amount = lines.filter((l) => l.rate === rate).reduce((s, l) => s + l.amount, 0);
    if (rate === 0) return { rate, amount, base: amount, tax: 0, incl: amount };
    if (doc.priceMode === "excl") {
      const tax = roundDiv(amount * rate, 100, doc.rounding);
      return { rate, amount, base: amount, tax, incl: amount + tax };
    }
    const tax = roundDiv(amount * rate, 100 + rate, doc.rounding);
    return { rate, amount, base: amount - tax, tax, incl: amount };
  });

  const subtotal = byRate.reduce((s, r) => s + r.base, 0);
  const tax = byRate.reduce((s, r) => s + r.tax, 0);
  const total = byRate.reduce((s, r) => s + r.incl, 0);
  return { lines: lines.map(({ id, amount }) => ({ id, amount })), byRate, subtotal, tax, total };
}

/** 登録番号の形だけを確かめる（T＋13桁）。全角や空白、ハイフンは取り除いて判定する */
export function normalizeRegNo(input: string): string {
  return input
    .replace(/[０-９Ａ-Ｚａ-ｚ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[\s\-－ー]/g, "")
    .toUpperCase();
}

export function isValidRegNoFormat(input: string): boolean {
  return /^T\d{13}$/.test(normalizeRegNo(input));
}

export type Requirement = { key: string; label: string; ok: boolean };

/** 適格請求書（インボイス）に必要な記載事項がそろっているか */
export function invoiceRequirements(doc: InvoiceDoc): Requirement[] {
  const totals = computeTotals(doc);
  const hasItems = doc.items.some((it) => it.name.trim() !== "");
  const taxable = totals.byRate.some((r) => r.rate !== 0);
  return [
    { key: "from", label: "発行する人（事業者）の名前", ok: doc.fromName.trim() !== "" },
    { key: "regNo", label: "登録番号（T＋13桁）", ok: isValidRegNoFormat(doc.regNo) },
    { key: "tradeDate", label: "取引の日付（取引年月日）", ok: doc.tradeDate.trim() !== "" },
    { key: "items", label: "取引の内容（品目）", ok: hasItems },
    { key: "byRate", label: "税率ごとの合計と税率", ok: hasItems && taxable },
    { key: "tax", label: "税率ごとの消費税額", ok: hasItems && taxable },
    { key: "to", label: "受け取る人（宛先）の名前", ok: doc.toName.trim() !== "" },
  ];
}

export function formatYen(n: number): string {
  return `${n < 0 ? "-" : ""}¥${Math.abs(n).toLocaleString("ja-JP")}`;
}

/** YYYY-MM-DD → 2026年12月11日 */
export function formatDateJa(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  if (!m) return iso;
  return `${Number(m[1])}年${Number(m[2])}月${Number(m[3])}日`;
}

export function rateLabel(rate: TaxRate): string {
  return rate === 0 ? "対象外" : rate === 8 ? "8%（軽減）" : "10%";
}

let seq = 0;
export function newItem(rate: TaxRate = 10): LineItem {
  seq += 1;
  return { id: `i${Date.now().toString(36)}${seq}`, name: "", qty: "1", unit: "式", price: "", rate };
}

export function emptyDoc(today: string): InvoiceDoc {
  return {
    kind: "invoice",
    number: "",
    issueDate: today,
    tradeDate: "",
    dueDate: "",
    subject: "",
    toName: "",
    honorific: "御中",
    fromName: "",
    fromAddress: "",
    fromTel: "",
    regNo: "",
    bank: "",
    note: "",
    priceMode: "excl",
    rounding: "floor",
    items: [newItem(10)],
  };
}

/** 保存データを読み込む。壊れていても止めず、足りない所は空の値で補う */
export function restoreDoc(raw: unknown, today: string): InvoiceDoc {
  const base = emptyDoc(today);
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;
  const str = (k: keyof InvoiceDoc) => (typeof r[k] === "string" ? (r[k] as string) : (base[k] as string));
  const pick = <T extends string>(v: unknown, opts: readonly T[], d: T): T => (opts.includes(v as T) ? (v as T) : d);
  const items = Array.isArray(r.items)
    ? (r.items as unknown[]).flatMap((x) => {
        if (!x || typeof x !== "object") return [];
        const o = x as Record<string, unknown>;
        const it = newItem(10);
        return [{
          id: typeof o.id === "string" ? o.id : it.id,
          name: typeof o.name === "string" ? o.name : "",
          qty: typeof o.qty === "string" ? o.qty : "1",
          unit: typeof o.unit === "string" ? o.unit : "",
          price: typeof o.price === "string" ? o.price : "",
          rate: ([10, 8, 0] as const).includes(o.rate as TaxRate) ? (o.rate as TaxRate) : 10,
        }];
      })
    : base.items;
  return {
    kind: pick(r.kind, ["invoice", "estimate"] as const, "invoice"),
    number: str("number"),
    issueDate: str("issueDate") || today,
    tradeDate: str("tradeDate"),
    dueDate: str("dueDate"),
    subject: str("subject"),
    toName: str("toName"),
    honorific: pick(r.honorific, ["御中", "様"] as const, "御中"),
    fromName: str("fromName"),
    fromAddress: str("fromAddress"),
    fromTel: str("fromTel"),
    regNo: str("regNo"),
    bank: str("bank"),
    note: str("note"),
    priceMode: pick(r.priceMode, ["excl", "incl"] as const, "excl"),
    rounding: pick(r.rounding, ["floor", "round", "ceil"] as const, "floor"),
    items: items.length ? items : base.items,
  };
}
