import { calcHint } from "./calc-hint";
import type { Exercise, Figure } from "./types";

/*
 * つまずいた ときの たすけ(算数)
 *
 * 教える人が そばに いなくても、まちがえた ときに 次の手が 出るように する。
 *   1かいめ: ヒント + たすけの図(図が なければ しきから つくる)
 *   2かいめ: 「こたえと かんがえかた」を 見られる
 * 図は「かぞえれば わかる」形に する(ひきざんの ことばを まだ 知らなくても とける)。
 */

const num = (s: string) => Number(s);

/** しきや ことばから、かぞえれば わかる 図を つくる */
export function helpFigure(ex: Exercise): Figure | undefined {
  if (ex.help) return ex.help;
  const q = ex.q;
  let m: RegExpMatchArray | null;
  // n は a と いくつ?(かくれて いる ぶんを かぞえる)
  if ((m = q.match(/(\d+)は (\d+)と いくつ/))) {
    const n = num(m[1]);
    const a = num(m[2]);
    if (n <= 20 && a <= n) return { k: "parts", n, show: a };
  }
  // ぜんぶで n こ。みえて いるのは a こ。(かくれた ぶんを はこで かこんで こく、見えて いる ぶんは うすく)
  if ((m = q.match(/ぜんぶで (\d+)こ。みえて いるのは (\d+)こ/))) {
    const n = num(m[1]);
    const a = num(m[2]);
    if (n <= 20 && a <= n) return { k: "parts", n, show: a };
  }
  // ●が n こ。いっぱいの わくの ほかに なんこ?(10の わく)
  if ((m = q.match(/^●が (\d+)こ。いっぱいの わく/))) return { k: "tenframe", n: num(m[1]), focus: "rest" };
  // ●が a こ。あと いくつで 10こ?(10の わくの あいた ますを かぞえる)
  if ((m = q.match(/●が (\d+)こ。あと いくつで 10こ/))) return { k: "tenframe", n: num(m[1]), focus: "empty" };
  // a と b で いくつ
  if ((m = q.match(/^(\d+)と (\d+)で いくつ/))) {
    const a = num(m[1]);
    const b = num(m[2]);
    if (a === 10) return { k: "tens", tens: 1, ones: b };
    if (a + b <= 10) return { k: "groups", parts: [a, b] };
    if (a < 10 && b < 10) return { k: "make10", a, b };
  }
  // a + b (+ c) =
  if ((m = q.match(/^(\d+) \+ (\d+) \+ (\d+) =$/))) return { k: "groups", parts: [num(m[1]), num(m[2]), num(m[3])] };
  if ((m = q.match(/^(\d+) \+ (\d+) =$/))) {
    const a = num(m[1]);
    const b = num(m[2]);
    if (a + b <= 10) return { k: "groups", parts: [a, b] };
    if (a < 10 && b < 10) return { k: "make10", a: Math.max(a, b), b: Math.min(a, b) };
    if (a === 10 && b < 10) return { k: "tenframe", n: a + b };
    if (a % 10 === 0 && b % 10 === 0) return { k: "tens", tens: (a + b) / 10, ones: 0 };
    if (b < 10 && a < 100) return { k: "tens", tens: Math.floor(a / 10), ones: (a % 10) + b };
  }
  // a × b =(かけ算は アレイ。「b こずつ a れつ」ではなく「a こずつ b つぶん」なので a が 1つぶん)
  if ((m = q.match(/^(\d+) × (\d+) =$/))) {
    const a = num(m[1]);
    const b = num(m[2]);
    if (a <= 10 && b <= 10) return { k: "array", rows: b, cols: a };
  }
  // a - b - c =
  if ((m = q.match(/^(\d+) - (\d+) - (\d+) =$/))) {
    const a = num(m[1]);
    if (a <= 20) return { k: "take", n: a, minus: num(m[2]) + num(m[3]) };
  }
  // a - b =
  if ((m = q.match(/^(\d+) - (\d+) =$/))) {
    const a = num(m[1]);
    const b = num(m[2]);
    if (a <= 10) return { k: "take", n: a, minus: b };
    if (a < 20 && b < 10 && a % 10 < b) return { k: "break10", n: a, minus: b };
    if (a <= 20) return { k: "take", n: a, minus: b };
  }
  return undefined;
}

/**
 * まちがえた ときの ヒント(はら先生)
 *   1. 問題に 書いた hint(hints.ts から つく ものも ふくむ)
 *   2. 図に あわせた ヒント
 *   3. しき だけの 問題は、その しきの 数で つくる(calc-hint.ts)
 * どれも なければ undefined(中身の ない「もういちど よんで」は 出さない。tenken が 止める)
 */
export function hintFor(ex: Exercise, fig: Figure | undefined): string | undefined {
  if (ex.hint) return ex.hint;
  return figHint(fig) ?? calcHint(ex.q, ex.a);
}

function figHint(fig: Figure | undefined): string | undefined {
  switch (fig?.k) {
    case "parts":
      return "はこの 中{なか}の 赤{あか}い ●(かくれて いる ぶん)を かぞえて みよう。";
    case "groups":
      return "●を ぜんぶ かぞえて みよう。";
    case "take":
      return "×が ついて いない ●だけを かぞえて みよう。";
    case "make10":
      return "ひだりの わくは いっぱいで 10。みぎの わくの ●を かぞえて、「10と いくつ」と かんがえよう。";
    case "break10":
      return "ひだりの わく(10)から ×の ぶんを とったよ。のこった ●と、みぎの わくの ●を あわせて かぞえよう。";
    case "tenframe":
      return "わくが いっぱいで 10。●が ある ますと、あいて いる ますを かぞえて みよう。";
    case "tens":
      return "たばは 1つで 10。たばを 10、20、30…と かぞえてから、ばらを たそう。";
    case "match":
      return "あいてが いなくて あまって いる ●を かぞえて みよう。";
    case "line":
      return "かずの せんの めもりを かぞえて みよう。";
    case "dots":
      return "●を かぞえて みよう。";
    case "row":
      return "「まえ」の やじるしの がわから かぞえて みよう。";
    case "clock":
      return "みじかい はりが「なんじ」、ながい はりが「なんぷん」だよ。";
    case "bars":
    case "grid":
      return "ますを 1つずつ かぞえて くらべて みよう。";
    case "cups":
      return "みずの たかさを よこに ならべて くらべて みよう。";
    case "graph":
      return "えを 1つずつ かぞえて、いちばん たかい ところを さがそう。";
    case "array":
      return "1れつに いくつ あるかを見{み}て、れつの かずだけ たして いこう。";
    case "frac":
      return "ぜんたいを いくつに わけたか(下{した}の かず)と、色{いろ}の ついた ぶん(上{うえ}の かず)を かぞえよう。";
    case "place":
      return "位{くらい}ごとに 1つずつ 見{み}て いこう。0の 位{くらい}も わすれずに。";
    case "scale":
      return "1めもりが いくつかを、さいしょに たしかめよう。";
    case "rect":
      return "たての ながさと よこの ながさを たしかめよう。";
    case "angle":
      return "かどの ひらきぐあいを 見{み}よう。直角{ちょっかく}(90°)より 大{おお}きいかな、小{ちい}さいかな。";
    case "tape":
      return "テープ図{ず}で、わかって いる ところと もとめる ところ(きいろ)を たしかめよう。";
    case "shapes":
      return "へんの かずと、かどの かたちを 見{み}て みよう。";
    case "zu":
      return "図{ず}に 書{か}いて ある 長{なが}さや 角{かく}と、もとめる ところ(?)を たしかめよう。";
    case "rittai":
      return fig.w || fig.h || fig.r || fig.dia || fig.area
        ? "図{ず}に 書{か}いて ある 長{なが}さを たしかめて、式{しき}に あてはめよう。"
        : "見{み}えない ところは 点線{てんせん}で かいて あるよ。うらがわも わすれずに かぞえよう。";
    case "bargraph":
      return "1めもりが いくつかを たしかめてから、ぼうの 高{たか}さを よもう。";
    case "table":
      return "表{ひょう}の たてと よこが まじわる ところを よもう。";
    default:
      return undefined;
  }
}
