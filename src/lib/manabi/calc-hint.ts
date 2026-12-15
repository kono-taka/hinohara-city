/*
 * しき(計算)の ヒント
 *
 * 「44 - 39 =」のような しきだけの 問題で、まちがえた ときに はら先生が 出す ひとこと。
 * こたえは 言わない。その しきで まず どこから・どう 考えるかを、その数を つかって 1つだけ 言う。
 * 図が ある 問題は 図の ヒント(scaffold.ts)が 先。図が ない しきは ここで つくる。
 */

type N = { kind: "int" | "dec" | "frac"; v: number; s: string; n?: number; d?: number; places?: number };

const KU = "九九{くく}";
const KEISAN = "計算{けいさん}";
const ICHI = "一{いち}の位{くらい}";
const JUU = "十{じゅう}の位{くらい}";

function parse(s: string): N | undefined {
  let m: RegExpMatchArray | null;
  if ((m = s.match(/^(\d+)\/(\d+)$/))) return { kind: "frac", v: Number(m[1]) / Number(m[2]), s, n: Number(m[1]), d: Number(m[2]) };
  if ((m = s.match(/^(\d+)\.(\d+)$/))) return { kind: "dec", v: Number(s), s, places: m[2].length };
  if (/^\d+$/.test(s)) return { kind: "int", v: Number(s), s };
  return undefined;
}

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const lcm = (a: number, b: number) => (a / gcd(a, b)) * b;
/** わる数 b で はじめて われる、上からの けた(744÷6 → 7、312÷4 → 31) */
const lead = (a: number, b: number) => {
  const s = String(a);
  for (let i = 1; i <= s.length; i++) if (Number(s.slice(0, i)) >= b) return Number(s.slice(0, i));
  return a;
};
const zeros = (v: number) => (String(v).match(/0+$/)?.[0].length ?? 0);
/** 小数を 0.1(0.01…)が いくつ分かに なおす */
const units = (x: N, p: number) => Math.round(x.v * 10 ** p);
/** 小数点を p けた 右に うつした 数(2.88 → 28.8)。2進数の ずれを 出さないよう 文字で 丸める */
const shift = (v: number, p: number) => String(Number((v * 10 ** p).toFixed(6)));
const unitName = (p: number) => (p === 1 ? "0.1" : p === 2 ? "0.01" : "0.001");

function addSub(a: N, b: N, op: "+" | "-"): string | undefined {
  const verb = op === "+" ? "たそう" : "ひこう";
  if (a.kind === "frac" || b.kind === "frac") {
    if (a.kind === "int" && b.kind === "frac") return `${a.s}を ${b.d! * a.v}/${b.d} と 考{かんが}えよう。分母{ぶんぼ}が そろえば、分子{ぶんし}どうしを ${verb}。`;
    if (a.kind !== "frac" || b.kind !== "frac") return undefined;
    if (a.d === b.d) return `分母{ぶんぼ}は ${a.d}の まま。分子{ぶんし}どうしを ${verb}: ${a.n} ${op === "+" ? "+" : "−"} ${b.n}。`;
    return `分母{ぶんぼ}を そろえよう(通分{つうぶん})。${a.d}と ${b.d}の 最小公倍数{さいしょうこうばいすう}は ${lcm(a.d!, b.d!)}。`;
  }
  if (a.kind === "dec" || b.kind === "dec") {
    const p = Math.max(a.places ?? 0, b.places ?? 0);
    if (p === 1 && a.v < 10 && b.v < 10) return `${unitName(1)}が いくつ分{ぶん}かで 考{かんが}えよう。${a.s}は ${unitName(1)}が ${units(a, 1)}こ、${b.s}は ${unitName(1)}が ${units(b, 1)}こ。`;
    const pad = (x: N) => (x.places ?? 0) < p ? `${x.s}を ${x.v.toFixed(p)} と 考{かんが}えると、` : "";
    return `小数点{しょうすうてん}の 位置{いち}を たてに そろえて 書{か}こう。${pad(a) || pad(b)}整数{せいすう}と 同{おな}じように 下{した}の 位{くらい}から ${verb}。`;
  }
  const x = a.v, y = b.v;
  if (x < 10 && y < 10) return op === "+" ? `${x}から ${y}つ ふえると いくつかな。` : `${x}から ${y}つ へると いくつかな。`;
  for (const u of [100, 10]) {
    if (x % u === 0 && y % u === 0) return `${u}の まとまりで 考{かんが}えよう。${x}は ${u}が ${x / u}こ、${y}は ${u}が ${y / u}こ。`;
  }
  const ox = x % 10, oy = y % 10;
  if (op === "+") {
    const s = ox + oy;
    return s >= 10
      ? `${ICHI}から たそう。${ox} + ${oy} = ${s}。10を こえたので、${JUU}に 1 くり上{あ}げるよ。`
      : `${ICHI}から たそう。${ox} + ${oy} = ${s}。つぎに ${JUU}。`;
  }
  if (y < 10 && ox >= oy) return `${ICHI}だけ ひけば いいよ。${ox} − ${oy} は?`;
  if (ox >= oy) return `${ICHI}から ひこう。${ox} − ${oy} = ${ox - oy}。つぎに ${JUU}。`;
  const tensDigit = Math.floor(x / 10) % 10;
  if (tensDigit === 0) return `${ICHI}は ${ox} − ${oy} で ひけない。${JUU}が 0なので、もっと 上{うえ}の 位{くらい}から じゅんに 10を かりて こよう。`;
  return `${ICHI}は ${ox} − ${oy} で ひけない。${JUU}から 10 かりて、${ox + 10} − ${oy} に しよう。`;
}

function mul(a: N, b: N): string | undefined {
  if (a.kind === "frac" || b.kind === "frac") {
    if (a.kind === "frac" && b.kind === "int") return `分子{ぶんし}に ${b.s}を かけよう。分母{ぶんぼ}は ${a.d}の まま。`;
    if (a.kind === "frac" && b.kind === "frac") {
      const can = gcd(a.n!, b.d!) > 1 || gcd(b.n!, a.d!) > 1;
      return `分子{ぶんし}どうし、分母{ぶんぼ}どうしを かけよう。${can ? "かける 前{まえ}に、ななめの 数{かず}で 約分{やくぶん}できるよ。" : ""}`;
    }
    return undefined;
  }
  if (a.kind === "dec" || b.kind === "dec") {
    const p = (a.places ?? 0) + (b.places ?? 0);
    const A = a.kind === "dec" ? units(a, a.places!) : a.v;
    const B = b.kind === "dec" ? units(b, b.places!) : b.v;
    return `小数点{しょうすうてん}が ないものとして ${A} × ${B} を ${KEISAN}しよう。そのあと、小数点{しょうすうてん}より 下{した}の けたを あわせて ${p}けたに するよ。`;
  }
  const x = a.v, y = b.v;
  if (y === 0) return `「${x}が 0こ」と 考{かんが}えよう。`;
  if (x === 0) return `「0が ${y}こ」と 考{かんが}えよう。`;
  if (x === 10) return `「10が ${y}こ」と 考{かんが}えよう。`;
  if (y === 10 || y === 100) return `${y}を かけると、位{くらい}が ${y === 10 ? "1つ" : "2つ"} 上{あ}がって、右{みぎ}に 0が ${y === 10 ? "1つ" : "2つ"} つくよ。`;
  if (x < 10 && y < 10) return `${x}の だんの ${KU}を 思{おも}い出{だ}そう。`;
  if (y < 10) {
    const p = (x % 10) * y;
    return p >= 10
      ? `${ICHI}から かけよう。${x % 10} × ${y} = ${p}。${Math.floor(p / 10)}を ${JUU}に くり上{あ}げて おこう。`
      : `${ICHI}から かけよう。${x % 10} × ${y} = ${p}。つぎに ${JUU}。`;
  }
  if (y % 10 === 0) return `${x} × ${y / 10} を ${KEISAN}して、さいごに 0を 1つ つけよう。`;
  return `${x} × ${y % 10} と ${x} × ${y - (y % 10)} に 分{わ}けて ${KEISAN}し、あわせよう。`;
}

function div(a: N, b: N, amari: boolean): string | undefined {
  if (a.kind === "frac" || b.kind === "frac") {
    const pre = a.kind === "dec" ? `${a.s}を 分数{ぶんすう}に なおそう(${a.s} = ${units(a, a.places!)}/${10 ** a.places!})。` : b.kind === "dec" ? `${b.s}を 分数{ぶんすう}に なおそう(${b.s} = ${units(b, b.places!)}/${10 ** b.places!})。` : "";
    if (b.kind === "int") return `${b.s}で わる ときは、分母{ぶんぼ}に ${b.s}を かけよう。`;
    const r = b.kind === "frac" ? `÷${b.n}/${b.d} は ×${b.d}/${b.n} に なるよ。` : "";
    return `${pre}わる数{かず}の 分母{ぶんぼ}と 分子{ぶんし}を 入{い}れかえて、かけ算{ざん}に しよう。${r}`;
  }
  if (b.kind === "dec") {
    const p = b.places!;
    return `わる数{かず}が 整数{せいすう}に なるように、両方{りょうほう}の 小数点{しょうすうてん}を ${p}けた 右{みぎ}に うつそう。${a.s}÷${b.s} → ${shift(a.v, p)}÷${units(b, p)}`;
  }
  if (a.kind === "dec") {
    const A = units(a, a.places!);
    if (A % b.v === 0 && a.places === 1) return `${a.s}は ${unitName(1)}が ${A}こ。${A}÷${b.s} を 考{かんが}えよう。`;
    return `わられる数{かず}の 小数点{しょうすうてん}に そろえて、商{しょう}にも 小数点{しょうすうてん}を うとう。わりきれない ときは 0を つけたして わりすすめよう。`;
  }
  const x = a.v, y = b.v;
  if (x % y !== 0 && !amari) return `わりきれないよ。${x}を ${x}.0 と 考{かんが}えて、0を つけたして わりすすめよう。`;
  if (x === 0) return `0こを ${y}人{にん}で 分{わ}けると 考{かんが}えよう。`;
  if (y === 1) return `${x}こを 1人{ひとり}で ぜんぶ もらうと 考{かんが}えよう。`;
  if (amari) return `${y}の だんで、${x}を こえない いちばん 大{おお}きい 答{こた}えを さがそう。のこりが あまり。あまりは ${y}より 小{ちい}さく なるよ。`;
  if (x / y <= 9 && y <= 9) return `${y}の だんの ${KU}で、${y} × □ = ${x} に なる □を さがそう。`;
  if (y === 10 || y === 100) return `${y}で わると、位{くらい}が ${y === 10 ? "1つ" : "2つ"} 下{さ}がって、右{みぎ}の 0が ${y === 10 ? "1つ" : "2つ"} とれるよ。`;
  const z = Math.min(zeros(x), zeros(y));
  if (z > 0) return `わられる数{かず}と わる数{かず}の 0を、同{おな}じ 数{かず}だけ けして 考{かんが}えよう。${x}÷${y} → ${x / 10 ** z}÷${y / 10 ** z}`;
  if (y < 10 && x % 10 === 0 && (x / 10) % y === 0 && x / 10 <= 9 * y) return `10の まとまりで 考{かんが}えよう。${x}は 10が ${x / 10}こ。`;
  const l = lead(x, y);
  if (y < 10) return `大{おお}きい 位{くらい}から わろう。まず ${l}÷${y}。`;
  const r = Math.round(y / 10) * 10;
  return `まず ${l}÷${y}。${y}を ${r}と みて、商{しょう}の 見当{けんとう}を つけよう。`;
}

/** しきだけの 問題(「44 - 39 =」など)の ヒント。しきで ない ときは undefined */
export function calcHint(q: string, a: string): string | undefined {
  const s = q.replace(/\s/g, "").replace(/−/g, "-").replace(/=$/, "");
  if (!/^[\d./+\-×÷()]+$/.test(s) || /=/.test(s)) return undefined;
  const ops = s.match(/[+\-×÷]/g) ?? [];
  if (s.includes("(")) return `( )の 中{なか}を さきに ${KEISAN}しよう。`;
  if (ops.length >= 2) {
    if (ops.every((o) => o === "×")) {
      const ns = s.split("×").map(Number);
      if (ns.includes(25) && ns.includes(4)) return `かける じゅんばんを かえても 答{こた}えは 同{おな}じ。25 × 4 = 100 を さきに ${KEISAN}すると らくだよ。`;
      return `かける じゅんばんを かえても 答{こた}えは 同{おな}じ。${KEISAN}しやすい 組{く}み合{あ}わせを さきに しよう。`;
    }
    if (ops.some((o) => o === "×" || o === "÷") && ops.some((o) => o === "+" || o === "-")) return `×と ÷を、+と −より さきに ${KEISAN}しよう。`;
    const m = s.match(/^([\d.]+)([+\-])([\d.]+)/);
    return m ? `まえから じゅんに ${KEISAN}しよう。まず ${m[1]} ${m[2] === "-" ? "−" : "+"} ${m[3]}。` : undefined;
  }
  const m = s.match(/^([\d./]+)([+\-×÷])([\d./]+)$/);
  if (!m) return undefined;
  const x = parse(m[1]), y = parse(m[3]);
  if (!x || !y) return undefined;
  switch (m[2]) {
    case "+":
    case "-":
      return addSub(x, y, m[2]);
    case "×":
      return mul(x, y);
    case "÷":
      return div(x, y, /あまり/.test(a));
  }
}
