// まなびの みちの 地図(MichiWorld)で、物が 重なって いないかを 数える(npm run check:chizu)。
//
// 決まり(docs/manabi-chizu.md): 地図の 上に 置く 物(かんばん・小物・動物・はりつく 帯)は、
// 見出し・帯・ほかの かんばんに 重ならない(小物・動物は 奥の 層なので 丸・ふきだし・カードには かかって よい。かんばんは どれにも 重ならない)。帯は ページの 題に 重ならない。
//   かさなり: 地図の 物 と 道の 物 の 箱が 重なる(小物の 絵は 透明な ふちが あるので 10% 内がわで はかる)
//   ふだ:     字が 丸の よこの ふだ(.up-tag)の わくや 画面の 外へ 出る / ふだが となりの 丸に 重なる
//   帯:       地図の 上で ヘッダーの すぐ下(64px)に はりつく / いちばん 上では 題(h1)の 下に ある
//   もくじ:   カードや 題の 字が、もくじの わくの 右へ 出て 切れる(スマホは 押すと 出る 面、PC 1100px〜 は 地図の よこ)
//
// 使い方: dev か start の サーバーを 立ててから
//   node scripts/check-chizu.mjs [--base http://localhost:3100] [--width 390] [--only /manabi/michi/sansu,/manabi/okane]
import { chromium } from "playwright";

const args = Object.fromEntries(process.argv.slice(2).reduce((acc, a, i, arr) => {
  if (a.startsWith("--")) acc.push([a.slice(2), arr[i + 1]?.startsWith("--") || arr[i + 1] === undefined ? "1" : arr[i + 1]]);
  return acc;
}, []));
const BASE = args.base ?? "http://localhost:3100";
const WIDTHS = (args.width ?? "375,390").split(",").map(Number);
const HEADER = 64;

async function pages() {
  if (args.only) return args.only.split(",");
  const html = await (await fetch(`${BASE}/manabi`)).text();
  const roads = [...new Set([...html.matchAll(/href="(\/manabi\/michi\/[a-z0-9-]+)"/g)].map((m) => m[1]))];
  return [...roads, "/manabi/okane", "/manabi/joho"];
}

/** ページの 中で: 地図の 物と 道の 物の 重なりを 数える */
function inspect() {
  const box = (e, k = 0) => {
    const r = e.getBoundingClientRect();
    const dx = r.width * k, dy = r.height * k;
    return { l: r.left + dx, r: r.right - dx, t: r.top + scrollY + dy, b: r.bottom + scrollY - dy };
  };
  const hit = (a, b) => Math.min(a.r, b.r) - Math.max(a.l, b.l) > 2 && Math.min(a.b, b.b) - Math.max(a.t, b.t) > 2;
  const seen = (e) => { const s = getComputedStyle(e); return s.display !== "none" && s.visibility !== "hidden" && Number(s.opacity) > 0.05 && e.getBoundingClientRect().width > 0; };
  const name = (e) => {
    const c = [...e.classList].filter((x) => /^(mw|up)-/.test(x))[0] ?? e.tagName.toLowerCase();
    const img = (e.matches("img") ? e : e.querySelector("img"))?.getAttribute("src")?.split("/").slice(-2).join("/");
    const t = (e.textContent ?? "").trim().replace(/\s+/g, " ").slice(0, 16);
    return `${c}${img ? `(${img})` : t ? `「${t}」` : ""}`;
  };
  const mw = document.querySelector(".mw.on");
  if (!mw) return { map: false, bad: [] };
  const top = [...mw.querySelectorAll(".mw-obi")].filter(seen).map((e) => ({ e, b: box(e) }));
  const art = [...mw.querySelectorAll(".mw-deco, .mw-pet")].filter(seen).map((e) => ({ e, b: box(e, 0.1) }));
  const road = [...mw.querySelectorAll(".up-node, .up-tag, .up-card, .up-sum, .up-note, .up-all, .up-term > .up-band, .up-term > .up-lead, .up-tabs, .mw-bar")].filter(seen).map((e) => ({ e, b: box(e) }));
  const bad = [];
  for (const a of [...top, ...art])
    for (const z of [...road, ...top]) {
      if (a.e === z.e || a.e.contains(z.e) || z.e.contains(a.e)) continue;
      if (top.includes(a) && top.includes(z) && top.indexOf(z) < top.indexOf(a)) continue;
      // 小物・動物は 丸・ふきだし・カードに かかって よい(奥の 層。たか 12/20「レイヤー 違う わけだし」)
      if (art.includes(a) && z.e.matches(".up-node, .up-tag, .up-card")) continue;
      if (hit(a.b, z.b)) bad.push(`${name(a.e)} × ${name(z.e)} (y=${Math.round(Math.max(a.b.t, z.b.t))})`);
    }
  // ふだ: 長い 文節が 折れずに わくの 外へ 出る(2026-12-23。375px で 18件 あった)
  const g = document.createRange();
  const nodes = [...mw.querySelectorAll(".up-node")].filter(seen).map((e) => ({ e, b: box(e, 0.05) }));
  for (const e of [...mw.querySelectorAll(".up-tag")].filter(seen)) {
    const f = box(e);
    let out = 0;
    const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!n.nodeValue.trim() || n.parentElement.closest("rt")) continue;
      g.selectNodeContents(n);
      for (const q of g.getClientRects()) out = Math.max(out, q.right - f.r, f.l - q.left);
    }
    if (out > 1) bad.push(`${name(e)} の 字が わくから ${Math.round(out)}px 出る (y=${Math.round(f.t)})`);
    if (f.l < 0 || f.r > innerWidth) bad.push(`${name(e)} が 画面の 外へ 出る (y=${Math.round(f.t)})`);
    for (const z of nodes) if (hit(f, z.b)) bad.push(`${name(e)} × ${name(z.e)} (y=${Math.round(f.t)})`);
  }
  return { map: true, bad };
}

/** もくじ(sel の わく)の 中で、カードか 題の 字が 右へ はみ出して 切れて いる もの */
function mokuji(sel) {
  const s = document.querySelector(sel);
  if (!s || !s.querySelector(".mw-ar")) return [`もくじ(${sel})が ない`];
  const right = s.getBoundingClientRect().left + s.clientLeft + s.clientWidth;
  const g = document.createRange();
  const bad = [];
  for (const c of s.querySelectorAll(".mw-ar")) {
    const t = c.querySelector("b");
    g.selectNodeContents(t);
    const ji = Math.max(...[...g.getClientRects()].map((r) => r.right)) - t.getBoundingClientRect().right;
    const card = c.getBoundingClientRect().right - right;
    if (card > 1) bad.push(`もくじの カード「${t.textContent.slice(0, 16)}」が わくから ${Math.round(card)}px 出て 切れる`);
    if (ji > 1) bad.push(`もくじの 題「${t.textContent.slice(0, 16)}」の 字が ${Math.round(ji)}px 切れる`);
  }
  return bad;
}
const PC = 1168; // もくじが よこに 出る はば(1100px〜)

const browser = await chromium.launch();
let total = 0;
for (const width of WIDTHS) {
  const page = await browser.newPage({ viewport: { width, height: 844 } });
  await page.goto(`${BASE}/manabi`, { waitUntil: "load", timeout: 120000 });
  for (const path of await pages()) {
    // はじめの 位置を 決める 画面を とばして、みちを 出す(manabi:michi-start:<みち>)
    const key = path.split("/").pop();
    await page.evaluate((k) => localStorage.setItem(`manabi:michi-start:${k}`, "1"), key);
    await page.goto(BASE + path, { waitUntil: "load", timeout: 120000 });
    await page.waitForTimeout(2500);
    // 置き場所を はかる(パララックスの ずれは 見る 位置で かわるので 止める。小物は 丸の 下の 層、動物は ±18px で 置く ときの あきの 中)
    await page.addStyleTag({ content: "*,*::before,*::after{animation:none!important;transition:none!important}" });
    // 下まで 見て 遅れて 出る 物も 置かせる
    const H = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < H; y += 800) { await page.evaluate((v) => window.scrollTo(0, v), y); await page.waitForTimeout(30); }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);
    const r = await page.evaluate(inspect);
    // 帯: いちばん 上では 題の 下、地図の まん中では ヘッダーの すぐ下
    const bar = await page.evaluate(async (HEADER) => {
      const b = document.querySelector(".mw-bar");
      if (!b) return [];
      const out = [];
      const h1 = document.querySelector("main h1");
      if (h1 && b.getBoundingClientRect().top < h1.getBoundingClientRect().bottom) out.push("帯が 題(h1)に 重なる");
      const mw = document.querySelector(".mw.on");
      const m = mw.getBoundingClientRect();
      window.scrollTo(0, m.top + scrollY + m.height / 2);
      await new Promise((res) => setTimeout(res, 300));
      const t = Math.round(b.getBoundingClientRect().top);
      if (t !== HEADER + 8) out.push(`帯が はりつかない(上から ${t}px)`);
      return out;
    }, HEADER);
    // もくじ: スマホは 押して 出す。PC の はばは さいごに 1回だけ 見る
    const list = [];
    if (r.map && (await page.locator(".mw-bar button").count())) {
      if (width < 1100) {
        await page.locator(".mw-bar button").click();
        await page.waitForSelector(".mw-sheet .mw-ar");
        list.push(...(await page.evaluate(mokuji, ".mw-sheet")));
        await page.locator(".mw-sheet .x").click();
      }
      if (width === WIDTHS.at(-1)) {
        await page.setViewportSize({ width: Math.max(width, PC), height: 844 });
        await page.waitForTimeout(500);
        if (await page.locator(".mw-side").count()) list.push(...(await page.evaluate(mokuji, ".mw-side")).map((x) => `PC ${x}`));
        await page.setViewportSize({ width, height: 844 });
      }
    }
    const bad = [...r.bad, ...bar, ...list];
    total += bad.length;
    console.log(`${bad.length ? "NG" : "OK"} ${width} ${path}${r.map ? "" : "(地図なし)"} ${bad.length ? `${bad.length}件` : ""}`);
    for (const x of bad.slice(0, 20)) console.log(`   ${x}`);
    if (bad.length > 20) console.log(`   ほか ${bad.length - 20}件`);
  }
  await page.close();
}
await browser.close();
console.log(total ? `重なり ${total}件` : "重なり 0件");
process.exit(total ? 1 : 0);
