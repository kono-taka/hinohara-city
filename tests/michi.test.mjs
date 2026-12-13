// 3つの力の道すじ: 前にやる単元が実在し、目安の学年が先回りしていないか
import { test } from "node:test";
import assert from "node:assert/strict";
import { HASHIRA, allUnits, findMichiUnit } from "../src/lib/manabi/michi.ts";

test("記号が重ならない", () => {
  const codes = HASHIRA.flatMap((h) => allUnits(h).map((x) => x.code));
  assert.equal(new Set(codes).size, codes.length);
});

test("前にやる単元はすべてあり、目安の学年が後ろにならない", () => {
  for (const h of HASHIRA)
    for (const x of allUnits(h))
      for (const c of x.mae) {
        const p = findMichiUnit(c);
        assert.ok(p, `${x.code} の前 ${c} がない`);
        assert.ok(p.meyasu <= x.meyasu, `${x.code}(${x.meyasu}年) の前 ${c} が ${p.meyasu}年`);
      }
});

test("前にやる単元をたどっても輪にならない", () => {
  const seen = new Map();
  const visit = (c, stack) => {
    assert.ok(!stack.includes(c), `輪: ${[...stack, c].join(" → ")}`);
    if (seen.get(c)) return;
    for (const p of findMichiUnit(c).mae) visit(p, [...stack, c]);
    seen.set(c, true);
  };
  for (const h of HASHIRA) for (const x of allUnits(h)) visit(x.code, []);
});
