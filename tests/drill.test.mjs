// れんしゅうドリル(/manabi/drill)の問題の自動点検
// 実行: npm test(node --experimental-strip-types --test)
import { test } from "node:test";
import assert from "node:assert/strict";
import { CALC, ROUND, WORDS_1, calcRound, fromKey, kanjiRound, mada, makeRng, recOf, wordFor } from "../src/lib/manabi/drill.ts";
import { KANJI_GROUPS } from "../src/lib/manabi/kanji1.ts";
import { GRADE_GROUPS } from "../src/lib/manabi/kanji-grades.ts";

const kiri = (x) => Number(x.toFixed(6));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const isShou = (x) => !Number.isInteger(x);
const keta = (x) => (String(x).split(".")[1] ?? "").length;
const eval2 = (q) => {
  if (q.kind === "frac") {
    // 分子・分母を かけあわせて たしかめる(作る側と ちがう 道すじ: 答え × 分母 で くらべる)
    const v = { "+": q.a[0] / q.a[1] + q.b[0] / q.b[1], "-": q.a[0] / q.a[1] - q.b[0] / q.b[1], "×": (q.a[0] / q.a[1]) * (q.b[0] / q.b[1]), "÷": q.a[0] / q.a[1] / (q.b[0] / q.b[1]) }[q.op];
    assert.ok(Math.abs(q.ans[0] / q.ans[1] - v) < 1e-9, q.key);
    assert.equal(gcd(q.ans[0], q.ans[1]), 1, q.key);
    return q.ans;
  }
  if (q.op === "+") return [kiri(q.a + q.b)];
  if (q.op === "-") return [kiri(q.a - q.b)];
  if (q.op === "×") return [kiri(q.a * q.b)];
  if (q.op === "÷") return [kiri(q.a / q.b)];
  return [Math.floor(q.a / q.b), q.a % q.b];
};
const digits = (n) => String(n).length;
const carry = (a, b) => { for (; a || b; a = Math.floor(a / 10), b = Math.floor(b / 10)) if ((a % 10) + (b % 10) >= 10) return true; return false; };
const borrow = (a, b) => { for (; b; a = Math.floor(a / 10), b = Math.floor(b / 10)) if (a % 10 < b % 10) return true; return false; };

/** 学年の範囲(指導要領)を ドリルごとに 確かめる */
const RANGE = {
  "c1-tasu": (q) => q.op === "+" && q.a <= 9 && q.b <= 9 && q.a + q.b <= 10,
  "c1-hiku": (q) => q.op === "-" && q.a <= 10 && q.b >= 1 && q.a - q.b >= 1,
  "c1-kuriagari": (q) => q.op === "+" && q.a <= 9 && q.b <= 9 && q.a + q.b > 10,
  "c1-kurisagari": (q) => q.op === "-" && q.a >= 11 && q.a <= 18 && q.b <= 9 && q.a % 10 < q.b,
  "c2-tasu": (q) => q.op === "+" && digits(q.a) === 2 && digits(q.b) === 2 && q.a + q.b <= 99 && carry(q.a, q.b),
  "c2-hiku": (q) => q.op === "-" && digits(q.a) === 2 && digits(q.b) === 2 && q.a > q.b && borrow(q.a, q.b),
  "c2-kuku1": (q) => q.op === "×" && [2, 3, 4, 5].includes(q.a) && q.b >= 1 && q.b <= 9,
  "c2-kuku2": (q) => q.op === "×" && [1, 6, 7, 8, 9].includes(q.a) && q.b >= 1 && q.b <= 9,
  "c2-kuku": (q) => q.op === "×" && q.a >= 1 && q.a <= 9 && q.b >= 1 && q.b <= 9,
  "c3-tasu": (q) => q.op === "+" && digits(q.a) === 3 && digits(q.b) === 3 && q.a + q.b <= 999 && carry(q.a, q.b),
  "c3-hiku": (q) => q.op === "-" && digits(q.a) === 3 && digits(q.b) === 3 && q.a > q.b && borrow(q.a, q.b),
  "c3-waru": (q) => q.op === "÷" && q.a % q.b === 0 && q.b >= 2 && q.b <= 9 && q.a / q.b >= 1 && q.a / q.b <= 9,
  "c3-amari": (q) => q.op === "÷r" && q.b >= 2 && q.b <= 9 && q.a % q.b > 0 && Math.floor(q.a / q.b) <= 9,
  "c3-kake": (q) => q.op === "×" && digits(q.a) === 2 && digits(q.b) === 1,
  "c4-waru1": (q) => q.op === "÷" && q.a % q.b === 0 && digits(q.b) === 1 && q.a <= 999 && q.a / q.b > 10,
  "c4-waru2": (q) => q.op === "÷" && q.a % q.b === 0 && digits(q.b) === 2 && q.a <= 999,
  "c4-amari": (q) => q.op === "÷r" && q.a % q.b > 0 && digits(q.b) === 2 && q.a <= 999 && Math.floor(q.a / q.b) <= 9,
  "c4-shotasu": (q) => q.op === "+" && isShou(q.a) && isShou(q.b) && keta(q.a) <= 2 && keta(q.b) <= 2,
  "c4-shohiku": (q) => q.op === "-" && isShou(q.a) && isShou(q.b) && q.a > q.b && keta(q.a) <= 2 && keta(q.b) <= 2,
  "c4-shokake": (q) => q.op === "×" && keta(q.a) === 1 && Number.isInteger(q.b),
  "c4-showaru": (q) => q.op === "÷" && keta(q.a) === 1 && Number.isInteger(q.b) && keta(q.ans[0]) <= 1,
  "c5-shokake": (q) => q.op === "×" && keta(q.a) === 1 && keta(q.b) === 1,
  "c5-showaru": (q) => q.op === "÷" && keta(q.b) === 1 && keta(q.a) <= 2 && keta(q.ans[0]) <= 1,
  "c5-buntasu": (q) => q.kind === "frac" && q.op === "+" && q.a[1] !== q.b[1] && q.ans[1] <= 60,
  "c5-bunhiku": (q) => q.kind === "frac" && q.op === "-" && q.a[1] !== q.b[1] && q.ans[0] > 0 && q.ans[1] <= 60,
  "c6-bunseisuu": (q) => q.kind === "frac" && (q.op === "×" || q.op === "÷") && q.b[1] === 1 && q.ans[1] > 1,
  "c6-bunkake": (q) => q.kind === "frac" && q.op === "×" && q.b[1] > 1 && q.ans[1] > 1,
  "c6-bunwaru": (q) => q.kind === "frac" && q.op === "÷" && q.b[1] > 1 && q.ans[1] > 1,
};

test("計算ドリル: 答えが正しく、学年の範囲に入り、1回に同じ問題が出ない", () => {
  for (const d of CALC) {
    assert.ok(RANGE[d.id], `範囲の点検がない: ${d.id}`);
    for (let seed = 1; seed <= 300; seed++) {
      const qs = calcRound(d, makeRng(seed), []);
      assert.equal(qs.length, ROUND, d.id);
      assert.equal(new Set(qs.map((q) => q.key)).size, ROUND, d.id);
      for (const q of qs) {
        assert.deepEqual(q.ans, eval2(q), `${d.id} ${q.key}`);
        assert.ok(q.ans.every((x) => (d.shousuu || Number.isInteger(x)) && x >= 0), `${d.id} ${q.key}`);
        assert.ok(RANGE[d.id](q), `${d.id} の範囲外: ${q.key}`);
        assert.deepEqual(fromKey(q.key), q);
      }
    }
  }
});

test("計算ドリル: 1〜6年 ぜんぶに ある", () => {
  for (const g of [1, 2, 3, 4, 5, 6]) assert.ok(CALC.some((d) => d.g === g), `${g}年`);
});

test("分数: 約分できる 答えは まちがいと 分ける", () => {
  const q = fromKey("1/6+1/3");
  assert.deepEqual(q.ans, [1, 2]);
  assert.ok(mada(q, 3, 6));
  assert.ok(!mada(q, 1, 2));
  assert.ok(!mada(q, 2, 6));
  assert.ok(!mada(q, 0, 0));
});

test("計算ドリル: まちがえた問題が次の回に先に入る", () => {
  const d = CALC.find((x) => x.id === "c1-kuriagari");
  const qs = calcRound(d, makeRng(7), ["8+5", "9+7", "6+6", "7+4"]);
  assert.equal(qs.filter((q) => ["8+5", "9+7", "6+6", "7+4"].includes(q.key)).length, 3);
});

const lists = { 1: KANJI_GROUPS.flatMap((x) => x.list) };
for (const g of [2, 3, 4, 5, 6]) lists[g] = GRADE_GROUPS[g].flatMap((x) => x.list);
const knownOf = (g) => new Set(Object.entries(lists).filter(([x]) => Number(x) <= g).flatMap(([, l]) => l.map((k) => k.c)));

test("1年の言葉: 80字ぶんあり、その字と1年の字・かなだけでできている", () => {
  const one = new Set(lists[1].map((k) => k.c));
  assert.equal(Object.keys(WORDS_1).length, 80);
  for (const k of lists[1]) {
    const [w, y] = WORDS_1[k.c];
    assert.ok(w.includes(k.c), k.c);
    assert.ok([...w].every((ch) => !/[一-鿿]/.test(ch) || one.has(ch)), w);
    assert.match(y, /^[ぁ-ゖー]+$/);
  }
});

test("漢字ドリル: 10問、選択肢3つに答えが1つ、言葉は習った字だけ", () => {
  for (const g of [1, 2, 3, 4, 5, 6]) {
    const known = knownOf(g);
    let usable = 0;
    for (const k of lists[g]) if (wordFor(k, g, known, makeRng(1))) usable++;
    assert.ok(usable / lists[g].length > 0.8, `${g}年: 問題にできる字が少ない(${usable}/${lists[g].length})`);
    for (const kind of ["yomi", "kaki"])
      for (let seed = 1; seed <= 40; seed++) {
        const qs = kanjiRound(kind, lists[g], g, known, makeRng(seed), [], []);
        assert.equal(qs.length, ROUND);
        assert.equal(new Set(qs.map((q) => q.key)).size, ROUND);
        for (const q of qs) {
          assert.ok(q.word.includes(q.target));
          assert.ok([...q.word].every((ch) => !/[一-鿿]/.test(ch) || known.has(ch)), q.word);
          assert.equal(q.choices.length, 3, `${g} ${kind} ${q.word}`);
          assert.equal(new Set(q.choices).size, 3);
          assert.equal(q.choices.filter((c) => c === q.ans).length, 1);
          if (kind === "kaki") assert.ok(q.choices.every((c) => c === q.target || !q.word.includes(c)));
        }
      }
  }
});

test("漢字ドリル: まちがえた字 → まだの字 の順に出る", () => {
  const known = knownOf(2);
  const seen = lists[2].slice(0, 30).map((k) => k.c);
  const qs = kanjiRound("kaki", lists[2], 2, known, makeRng(3), ["雲", "夏"], seen);
  const keys = qs.map((q) => q.key);
  assert.ok(keys.includes("雲") && keys.includes("夏"));
  assert.ok(keys.every((c) => c === "雲" || c === "夏" || !seen.includes(c)));
});

test("記録: なにもない字は 0 からはじまる", () => {
  assert.deepEqual(recOf({}, "x"), { stamps: 0, miss: [], seen: [], ok: [] });
});
