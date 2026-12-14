// ばめん(生活の場面)のきまり(docs/manabi-hensan.md 4.7)
// 単元のデータは拡張子なしの import を使うので、jiti で読む。
import { test } from "node:test";
import assert from "node:assert/strict";
import { createJiti } from "jiti";

const jiti = createJiti(import.meta.url, { alias: { "@": new URL("../src", import.meta.url).pathname } });
const { BAMEN, CHIKARA, MONOGATARI } = await jiti.import("../src/lib/manabi/bamen.ts");
const { courses } = await jiti.import("../src/lib/manabi/courses.ts");

const course = (slug) => courses.find((c) => c.slug === slug);
const unit = (id) => {
  const [c, u] = id.split("/");
  const co = course(c);
  // 体験で 学ぶので 閉じた 単元(taiken.ts)も、学校で 習う ものとして タグに 使える。であうは 開いた 単元だけ
  const un = co?.units.find((x) => x.slug === u) ?? co?.closedUnits?.find((x) => x.slug === u);
  return un ? { c: co, u: un } : undefined;
};

test("slug が重ならない", () => {
  const s = BAMEN.map((b) => b.slug);
  assert.equal(new Set(s).size, s.length);
});

test("タグと単元が実在し、タグはそのコマの単元の指導要領コードにある", () => {
  for (const b of BAMEN)
    for (const [i, k] of b.koma.entries()) {
      const at = `${b.slug} コマ${i + 1}`;
      assert.ok(k.tags.length > 0, `${at}: タグがない`);
      assert.ok(k.units.length > 0, `${at}: 単元がない`);
      for (const id of k.units) assert.ok(unit(id), `${at}: 単元 ${id} がない`);
      for (const t of k.tags) {
        const [c, code] = t.split(":");
        assert.ok(course(c)?.cs[code], `${at}: タグ ${t} が指導要領コードにない`);
        assert.ok(k.units.some((id) => id.startsWith(c + "/") && unit(id).u.cs.includes(code)), `${at}: タグ ${t} を教える単元がコマの units にない`);
      }
      for (const c of k.chikara ?? []) assert.ok(CHIKARA[c], `${at}: 力のタグ ${c} がない`);
    }
});

test("新しい概念は1つずつ: 1つの場面に「であう」は1つまで。であうコマは単元1つへ進み、たしかめを置かない", () => {
  for (const b of BAMEN) {
    const d = b.koma.filter((k) => k.yaku === "deau");
    assert.ok(d.length <= 1, `${b.slug}: であうが ${d.length} つ`);
    for (const k of d) {
      assert.equal(k.units.length, 1, `${b.slug}: であうコマの単元は1つ`);
      const [dc, du] = k.units[0].split("/");
      assert.ok(course(dc).units.some((x) => x.slug === du), `${b.slug}: であうの単元 ${k.units[0]} は閉じている(サイトで学べない)`);
      assert.ok(!k.check && !k.erabu, `${b.slug}: であうコマに問題を置かない(まだ習っていない)`);
      assert.ok(unit(k.units[0]).u.term >= b.term, `${b.slug}: であうの単元 ${k.units[0]} は場面より前の学期に習っている(つかうにする)`);
    }
  }
});

test("先回りしない: つかう・えらぶコマは、その時期までに習った単元だけ", () => {
  for (const b of BAMEN) {
    const di = b.koma.findIndex((k) => k.yaku === "deau");
    const deauUnit = di >= 0 ? b.koma[di].units[0] : null;
    for (const [i, k] of b.koma.entries()) {
      if (k.yaku === "deau") continue;
      for (const id of k.units) {
        const { c, u } = unit(id);
        assert.ok(c.grade <= b.grade, `${b.slug} コマ${i + 1}: ${id} は後の学年`);
        if (c.grade === b.grade) assert.ok(u.term <= b.term, `${b.slug} コマ${i + 1}: ${id} は ${u.term}学期(場面は ${b.term}学期)`);
        if (id === deauUnit) assert.ok(i > di, `${b.slug} コマ${i + 1}: ${id} は「であう」より後で使う`);
      }
    }
  }
});

test("服を着た計算問題にしない: 場面に「えらぶ」が1つ以上。えらぶコマは答えを決めつけない", () => {
  for (const b of BAMEN) {
    const e = b.koma.filter((k) => k.yaku === "erabu");
    assert.ok(e.length >= 1, `${b.slug}: えらぶがない`);
    for (const k of e) {
      assert.ok(k.erabu && k.erabu.options.length >= 2, `${b.slug}: えらぶコマに選ぶものが2つ以上`);
      assert.ok(!k.check || k.check.open, `${b.slug}: えらぶコマに正解のある問題を置かない`);
      for (const o of k.erabu.options) assert.ok(o.after.length > 0, `${b.slug}:「${o.label}」のあとのようすがない`);
    }
    for (const k of b.koma.filter((x) => x.yaku === "tsukau")) assert.ok(k.check, `${b.slug}「${k.title}」: つかうコマにたしかめがない`);
  }
});

// ことば: 子ども向けの文の漢字にはすべてふりがな。題・選ぶことばはひらがな(ふりがなを出せない)
const KANJI = /[一-鿿々]/;
const bare = (s) => KANJI.test(s.replace(/[一-鿿々]+\{[^}]+\}/g, ""));
const texts = (blocks) =>
  blocks.flatMap((x) =>
    x.t === "p" || x.t === "key" || x.t === "say" ? [x.text] : x.t === "story" ? [x.title ?? "", x.by ?? "", ...x.lines] : x.t === "fig" || x.t === "play" || x.t === "diagram" || x.t === "photo" ? [x.caption ?? ""] : [],
  );

test("子ども向けの文の漢字にふりがながあり、題と選ぶことばに漢字がない", () => {
  for (const g of Object.values(MONOGATARI)) {
    for (const s of [...texts(g.intro), g.lead]) assert.ok(!bare(s), `ものがたり: ふりがなのない漢字「${s}」`);
    assert.ok(!KANJI.test(g.title), `ものがたりの題に漢字: ${g.title}`);
  }
  for (const b of BAMEN) {
    for (const s of [b.title, b.toi, b.kisetsu]) assert.ok(!KANJI.test(s), `${b.slug}: 題・問いに漢字「${s}」`);
    const body = [...texts(b.matome)];
    for (const k of b.koma) {
      assert.ok(!KANJI.test(k.title), `${b.slug}: コマの題に漢字「${k.title}」`);
      body.push(...texts(k.body));
      if (k.check) {
        body.push(k.check.q, k.check.hint ?? "", k.check.why ?? "");
        for (const s of [k.check.a, ...(k.check.choices ?? [])]) assert.ok(!KANJI.test(s), `${b.slug}: 選ぶことばに漢字「${s}」`);
      }
      if (k.erabu) {
        body.push(k.erabu.q);
        for (const o of k.erabu.options) {
          assert.ok(!KANJI.test(o.label), `${b.slug}: 選ぶことばに漢字「${o.label}」`);
          body.push(...texts(o.after));
        }
      }
    }
    for (const s of body) assert.ok(!bare(s), `${b.slug}: ふりがなのない漢字「${s}」`);
  }
});
