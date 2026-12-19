// みちの なぞの ようす と「つぎの なぞ」の きまり(トップと みちの 面が 同じ 答えに なる)
import { test } from "node:test";
import assert from "node:assert/strict";
import { nazoState, nazoHref, nextNazo } from "../src/lib/manabi/michi-next.ts";

const list = ["a", "b", "c", "d"].map((s) => ({ id: `sansu1/${s}`, href: `/manabi/sansu1/${s}`, title: s, koma: s === "c" ? 3 : undefined }));
const starts = ["sansu1/a", "sansu1/c"];

test("ようす: まだ・とちゅう・とけた・とびこえた", () => {
  const k = { units: { "sansu1/a": { done: 1 }, "sansu1/b": { done: 1, tobi: true }, "sansu1/c": { koma: [0] } } };
  assert.deepEqual(list.map((n) => nazoState(n, k)), ["toketa", "tobikoeta", "tochuu", "mada"]);
});

test("とちゅうの なぞは まだの こまから", () => {
  assert.equal(nazoHref(list[2], { units: {} }), "/manabi/sansu1/c?k=1");
  assert.equal(nazoHref(list[2], { units: { "sansu1/c": { koma: [0] } } }), "/manabi/sansu1/c?k=2");
  assert.equal(nazoHref(list[2], { units: { "sansu1/c": { koma: [0, 1, 2] } } }), "/manabi/sansu1/c?k=3");
  assert.equal(nazoHref(list[0], { units: {} }), "/manabi/sansu1/a");
});

test("はじめての 子には つぎの なぞを きめない", () => {
  assert.equal(nextNazo(list, { units: {} }, "", starts), undefined);
});

test("はじめの 位置は 単元の id でも、前の 版の 学年の 数字でも", () => {
  assert.equal(nextNazo(list, { units: {} }, "sansu1/b", starts).n.id, "sansu1/b");
  assert.equal(nextNazo(list, { units: {} }, "2", starts).n.id, "sansu1/c");
});

test("とちゅうで さいごに ひらいた なぞが つづきから", () => {
  const k = { units: { "sansu1/a": { done: 1 }, "sansu1/c": { koma: [0] } }, last: { path: "/manabi/sansu1/c?k=2" } };
  const x = nextNazo(list, k, "", starts);
  assert.equal(x.word, "つづきから");
  assert.equal(x.href, "/manabi/sansu1/c?k=2");
});

test("いちばん 先の とけた なぞの つぎ(とびこえた 先へ)", () => {
  const k = { units: { "sansu1/c": { done: 1, tobi: true } } };
  assert.equal(nextNazo(list, k, "", starts).n.id, "sansu1/d");
  // 先が ぜんぶ とけて いたら、前の まだの なぞ
  assert.equal(nextNazo(list, { units: { "sansu1/d": { done: 1 } } }, "", starts).n.id, "sansu1/a");
});

test("ふりかえりの 丸が つぎなら、ふりかえりを さす(みちの つぎの 丸と 同じ)", () => {
  const l2 = list.map((n, i) => (i === 1 ? { ...n, furi: { id: "michi-sansu/furikaeri-1", href: "/manabi/michi/sansu/furikaeri/1" } } : n));
  const k = { units: { "sansu1/a": { done: 1 }, "sansu1/b": { done: 1 } } };
  const x = nextNazo(l2, k, "", starts);
  assert.equal(x.word, "ふりかえり");
  assert.equal(x.href, "/manabi/michi/sansu/furikaeri/1");
  k.units["michi-sansu/furikaeri-1"] = { done: 1 };
  assert.equal(nextNazo(l2, k, "", starts).n.id, "sansu1/c");
});
