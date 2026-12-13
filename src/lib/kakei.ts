// 家計の見直しシートの計算ロジック（画面から切り離して、テストで確かめられるようにする）
// 金額はすべて「1か月あたりの円」の整数で扱う。ボーナスと預貯金だけは別に持つ。
//
// 目安の割合は、家計相談でよく使われる「手取りに対する割合」の一例。
// 家族の人数・住む地域・持ち家か賃貸かで大きく変わるので、画面では「目安より多め」とだけ伝え、良し悪しは決めつけない。

export type Group = "fixed" | "variable" | "saving";

export type Category = {
  key: string;
  label: string;
  group: Group;
  example: string; // 何を入れるかの例
  guide: number | null; // 手取りに対する目安の割合（%）。貯蓄は「これ以上」、ほかは「これ以下」
  hint: string; // 見直しのヒント（何年たっても通用することだけを書く）
};

export const CATEGORIES: Category[] = [
  { key: "housing", label: "住まい", group: "fixed", example: "家賃・住宅ローン・管理費", guide: 25,
    hint: "いちばん大きな固定費です。住宅ローンは金利や借り換えの条件を、賃貸は更新のときに家賃の相場を確かめましょう。" },
  { key: "utilities", label: "水道・光熱", group: "fixed", example: "電気・ガス・水道", guide: 6,
    hint: "料金プランや契約の容量（アンペア）が今の暮らしに合っているかを確かめましょう。" },
  { key: "telecom", label: "通信", group: "fixed", example: "スマホ・インターネット", guide: 5,
    hint: "使っているデータ量に合ったプランか、家族の分も含めて見直しましょう。一度見直すと毎月効きます。" },
  { key: "insurance", label: "保険", group: "fixed", example: "生命保険・医療保険・学資保険", guide: 7,
    hint: "保障が重なっていないか、公的な保障（健康保険の高額療養費や遺族年金など）で足りる部分がないかを確かめましょう。" },
  { key: "car", label: "車・交通", group: "fixed", example: "車のローン・駐車場・ガソリン・定期代", guide: null,
    hint: "車は持っているだけでかかるお金（税金・保険・車検・駐車場）が大きくなりがちです。年に1回、全部で月いくらかを数えてみましょう。" },
  { key: "education", label: "教育", group: "fixed", example: "学費・給食費・習い事・塾", guide: null,
    hint: "進学の時期にまとまったお金がかかります。今の支出とは別に、いつ・いくら必要かを書き出しておくと安心です。" },
  { key: "subscription", label: "サブスク・会費", group: "fixed", example: "動画・音楽・アプリ・ジム", guide: null,
    hint: "使っていないものがないか、ひとつずつ確かめましょう。小さな金額でも、年にすると大きくなります。" },
  { key: "food", label: "食費", group: "variable", example: "食料品・外食・お弁当", guide: 15,
    hint: "外食と家での食事を分けて書き出すと、どこで増えているかが分かります。" },
  { key: "daily", label: "日用品", group: "variable", example: "洗剤・ティッシュ・消耗品", guide: 3,
    hint: "買い置きのしすぎや、ついで買いがないかを確かめましょう。" },
  { key: "medical", label: "医療", group: "variable", example: "病院・薬", guide: null,
    hint: "1年の医療費が多いときは、確定申告の医療費控除が使えることがあります。領収書をとっておきましょう。" },
  { key: "clothing", label: "衣服・美容", group: "variable", example: "服・靴・美容院", guide: null,
    hint: "月ごとにばらつくので、1年分を12で割って入れると実態に近くなります。" },
  { key: "leisure", label: "趣味・交際", group: "variable", example: "レジャー・交際費・お祝い", guide: null,
    hint: "楽しみのお金は削りすぎると長続きしません。先に上限を決めておく方法がおすすめです。" },
  { key: "allowance", label: "こづかい", group: "variable", example: "家族それぞれのこづかい", guide: null,
    hint: "家族で金額を決めておくと、ほかの費目と混ざらず管理しやすくなります。" },
  { key: "other", label: "その他", group: "variable", example: "上のどれにも入らないもの", guide: null,
    hint: "「その他」が大きいときは、中身を書き出して費目を分けると見直す場所が見えてきます。" },
  { key: "saving", label: "先取り貯蓄・積立", group: "saving", example: "給料から先に分けている貯金・積立", guide: 10,
    hint: "給料が入ったらすぐ別の口座に分ける「先取り」が、いちばん確実な貯め方です。" },
];

export const GROUP_LABEL: Record<Group, string> = {
  fixed: "毎月ほぼ同じ支出（固定費）",
  variable: "月によって変わる支出（変動費）",
  saving: "貯蓄",
};

export type Entry = { now: string; after: string }; // 入力のまま持つ（空欄や途中の入力でも壊れないように）

export type KakeiDoc = {
  income: string; // 毎月の手取り（家族の合計）
  bonus: string; // ボーナスの手取り（1年分）
  deposits: string; // 今の預貯金
  entries: Record<string, Entry>;
};

/** 全角数字・カンマ・空白・円を取り除いて円の整数にする。読めない・空欄は 0、マイナスも 0 */
export function parseYen(input: string): number {
  const s = (input ?? "")
    .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[．]/g, ".")
    .replace(/[,，\s円]/g, "");
  if (!/^\d+(\.\d+)?$/.test(s)) return 0;
  const n = Math.round(Number(s));
  return Number.isFinite(n) && n > 0 ? n : 0;
}

/** 見直し後の金額。空欄なら「今と同じ」とみなす */
export function afterAmount(e: Entry): number {
  return e.after.trim() === "" ? parseYen(e.now) : parseYen(e.after);
}

export type Line = {
  key: string;
  now: number;
  after: number;
  share: number | null; // 手取りに対する割合（%、小数1桁）。手取りが0なら null
  overGuide: boolean; // 目安から外れている（貯蓄は目安より少ない、ほかは目安より多い）
};

export type Side = {
  fixed: number;
  variable: number;
  spending: number; // 固定費＋変動費
  saving: number; // 先取り貯蓄
  balance: number; // 手取り −（支出＋先取り貯蓄）。マイナスは赤字
  yearly: number; // 1年でたまるお金 = (先取り貯蓄 ＋ 毎月の残り) × 12 ＋ ボーナス
  saveRate: number | null; // 手取りのうち、たまるお金の割合（%）。ボーナスは含めない
};

export type Verdict = "deficit" | "thin" | "ok";

export type KakeiResult = {
  income: number;
  bonus: number;
  deposits: number;
  lines: Line[];
  now: Side;
  after: Side;
  hasAfter: boolean; // 見直し後をひとつでも入れたか
  cut: number; // 見直しで減る支出（毎月）。増えた費目は差し引く
  verdict: Verdict;
  emergencyTarget: number; // 生活防衛資金の目安 = 支出の6か月分（見直し後）
  emergencyMonths: number | null; // 今の預貯金で暮らせる月数（小数1桁）。支出が0なら null
};

const pct = (part: number, whole: number): number | null =>
  whole > 0 ? Math.round((part / whole) * 1000) / 10 : null;

function side(income: number, bonus: number, amounts: Record<string, number>): Side {
  let fixed = 0, variable = 0, saving = 0;
  for (const c of CATEGORIES) {
    const v = amounts[c.key] ?? 0;
    if (c.group === "fixed") fixed += v;
    else if (c.group === "variable") variable += v;
    else saving += v;
  }
  const spending = fixed + variable;
  const balance = income - spending - saving;
  const yearly = (saving + balance) * 12 + bonus;
  return { fixed, variable, spending, saving, balance, yearly, saveRate: pct(saving + balance, income) };
}

export function computeKakei(doc: KakeiDoc): KakeiResult {
  const income = parseYen(doc.income);
  const bonus = parseYen(doc.bonus);
  const deposits = parseYen(doc.deposits);
  const nowAmounts: Record<string, number> = {};
  const afterAmounts: Record<string, number> = {};
  let hasAfter = false;
  const lines: Line[] = CATEGORIES.map((c) => {
    const e = doc.entries[c.key] ?? { now: "", after: "" };
    const now = parseYen(e.now);
    const after = afterAmount(e);
    if (e.after.trim() !== "") hasAfter = true;
    nowAmounts[c.key] = now;
    afterAmounts[c.key] = after;
    const share = pct(now, income);
    const overGuide = c.guide !== null && share !== null && (now > 0 || c.group === "saving")
      ? (c.group === "saving" ? share < c.guide : share > c.guide)
      : false;
    return { key: c.key, now, after, share, overGuide };
  });
  const nowSide = side(income, bonus, nowAmounts);
  const afterSide = side(income, bonus, afterAmounts);
  const verdict: Verdict = nowSide.balance < 0 ? "deficit" : (nowSide.saveRate ?? 0) < 10 ? "thin" : "ok";
  const emergencyTarget = afterSide.spending * 6;
  const emergencyMonths = afterSide.spending > 0 ? Math.floor((deposits / afterSide.spending) * 10) / 10 : null;
  return {
    income, bonus, deposits, lines, now: nowSide, after: afterSide, hasAfter,
    cut: nowSide.spending - afterSide.spending,
    verdict, emergencyTarget, emergencyMonths,
  };
}

export function formatYen(n: number): string {
  return `${n < 0 ? "−" : ""}${Math.abs(Math.round(n)).toLocaleString("ja-JP")}円`;
}

/** 大きな金額を「123万4,000円」のように読みやすくする（1万円未満はそのまま） */
export function formatMan(n: number): string {
  const sign = n < 0 ? "−" : "";
  const a = Math.abs(Math.round(n));
  if (a < 10000) return `${sign}${a.toLocaleString("ja-JP")}円`;
  const man = Math.floor(a / 10000);
  const rest = a % 10000;
  return `${sign}${man.toLocaleString("ja-JP")}万${rest ? rest.toLocaleString("ja-JP") : ""}円`;
}

export function emptyKakei(): KakeiDoc {
  const entries: Record<string, Entry> = {};
  for (const c of CATEGORIES) entries[c.key] = { now: "", after: "" };
  return { income: "", bonus: "", deposits: "", entries };
}

/** 保存データを読み戻す。形が違っても壊れず、知らない項目は捨てる */
export function restoreKakei(raw: unknown): KakeiDoc {
  const base = emptyKakei();
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
  base.income = str(r.income);
  base.bonus = str(r.bonus);
  base.deposits = str(r.deposits);
  const entries = r.entries && typeof r.entries === "object" ? (r.entries as Record<string, unknown>) : {};
  for (const c of CATEGORIES) {
    const e = entries[c.key];
    if (e && typeof e === "object") {
      const o = e as Record<string, unknown>;
      base.entries[c.key] = { now: str(o.now), after: str(o.after) };
    }
  }
  return base;
}
