#!/usr/bin/env node
/*
 * サイト全体の文章の機械点検(npm run tenken)。
 * 2026-12 の全ページ点検(10の観点)で見つかった「くり返し起きる間違い」を、ここで止める。
 * 新しく見つかった型は、ルール表(RULES)に1行足す。
 *
 * - error: 公開してはいけないもの(暦とちがう曜日、仮置き、空のリンク、読みの誤り など)。1件でもあれば終了コード1。
 * - warn : 目で確かめるもの(数だけ表示)。--verbose で場所も出す。
 */
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const verbose = process.argv.includes("--verbose");

function walk(dir, out = []) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|mjs)$/.test(n)) out.push(p);
  }
  return out;
}
const files = ["src/app", "src/components", "src/lib"].flatMap((d) => walk(join(ROOT, d)));
const rel = (p) => relative(ROOT, p);
const isManabi = (p) => /manabi/.test(rel(p)); // 作業場所の名前(wt-commons など)に引っぱられないよう、リポジトリの中の道すじで見る
const isCommons = (p) => /commons/.test(rel(p));
const isCity = (p) => !isManabi(p) && !isCommons(p) && !/hinopon/.test(rel(p));

/* ---------- 1. 曜日を暦で確かめる ---------- */
const W = "月火水木金土日";
function checkDow(path, text, push) {
  text.split("\n").forEach((line, i) => {
    let reiwa = null;
    const re = /(令和(\d+|元)年|(20\d\d)年)?(\d{1,2})月(\d{1,2})日[（(]([月火水木金土日])|令和(\d+|元)年|(20\d\d)年/g;
    let m;
    while ((m = re.exec(line))) {
      const yr = (r, a) => (r ? (r === "元" ? 2019 : 2018 + Number(r)) : Number(a));
      if (m[7] || m[8]) { reiwa = yr(m[7], m[8]); continue; }
      const mo = Number(m[4]), d = Number(m[5]), w = m[6];
      // 年が日付の前に付いていれば、その年だけ。付いていなければ、同じ行の前の年・令和8〜9年(2026〜2027)のどれかに合えばよい
      const years = m[1] ? [yr(m[2], m[3])] : [...(reiwa ? [reiwa] : []), 2026, 2027];
      const ok = years.some((y) => {
        const dt = new Date(Date.UTC(y, mo - 1, d));
        return dt.getUTCMonth() === mo - 1 && W[(dt.getUTCDay() + 6) % 7] === w;
      });
      if (!ok) push("error", "曜日が暦とちがう", path, i + 1, m[0]);
    }
  });
}

/* ---------- 2. ルール表 ---------- */
// [重さ, 名前, 対象ファイルの条件, 正規表現, (任意)除外する正規表現]
const RULES = [
  ["error", "市の名前は「日野原市」", () => true, /檜原市/],
  ["error", "仮置きのまま公開しない", isCity, /0XXX|XXXX|000-0000|要確認|画像準備中/, /placeholder/],
  ["error", "中身のないリンク(資料がないなら文字だけにする)", (p) => !/manabi\/design/.test(p), /href(=|: )["']#["']/],
  ["error", "タイトルに市の名前を二重に付けない", (p) => /src\/app/.test(p), /title: "[^"]*\| 日野原市"/],
  ["error", "千葉県の市に、ほかの県の地名・動物を書かない", isCity, /ライチョウ|佐久市|小諸|ハローワーク松本|〒384-|0439-/],
  ["error", "終わったサービス・古い制度の名前", isCity, /LINE ?Pay|4種混合|日本工業規格/],
  // まなび: ふりがなの読みちがい
  ["error", "ふりがなの読みちがい", isManabi, /野\{の\}さい|体\{からだ\}いく|野\{の\}きゅう|住\{す\}もう|(わる|かける|ひく)数\{すう\}|何\{なん\}を|表\{ひょう\}と裏/],
  ["error", "図形の角は「かく」と読む", (p) => /sansu[3-6]/.test(p), /角\{かど\}/],
  ["error", "「1日{ついたち}」は日付だけ(平均などは「にち」)", isManabi, /(?<!月)1日\{ついたち\}/],
  ["error", "「゜」は はねる音ではない(はねる音は「ん」)", isManabi, /゜[^\n]{0,8}はねる/],
  ["error", "物は「ある」、生きものは「いる」(りんごが います、は まちがい。まざる ときは 文を 分ける)", isManabi, /(りんご|みかん|いちご|バナナ|どんぐり|おはじき|ボール|えんぴつ|ブロック|タイル|カード|クッキー|ケーキ|あめ|おかし|おにぎり|たまご|コップ|おさら|はこ|かさ|ノート|ふうせん|いし|石|花|はな|くるま|車|本)(\{[^}]*\})?\s*[がもは]\s+([0-9０-９]+[^\s"]*\s+)?い(ます|ました|ません|る[。、!?」"\s]|ない[。、!?」"\s])/],
  // まなび: 学年ページの見出し・ボタンは、その学年までに習う漢字で(src/lib/manabi/gakunen-ji.ts の gk を通す)
  ["error", "学年・教科の名前は gk(文, 学年) を通す(習った漢字は漢字で書く)", (p) => /src\/(app|components)\/manabi/.test(p) && !/design/.test(p), /(?<!\$)\{(g|grade|x|c\.grade|b\.grade)\}ねん|>\s*(こくご|さんすう|しゃかい|りか|きょうか)\s*<|(?<!\$)\{(s\.kana|c!?\.subjectKana)\}/],
  ["error", "進め方の決まり文句を置かない(「1つずつ すすもう…もどって いいよ」は画面のボタンで分かる)", isManabi, /まえの ステップに もどって|1つずつ すすもう/],
  ["error", "数え方を指定しない(「ゆびで さして」「1つ さわったら 1つ 言う」は不要。「かぞえて みよう」でよい)", isManabi, /ゆびで さ(して|しながら)|1つ さわったら 1つ/],
  ["error", "多い・少ないは「線で むすぶ」でなく、くばる・ならべる で比べる(Play kubaru・Figure match)", (p) => /manabi\/(sansu1|bamen|scaffold|wakes)/.test(p), /せんで むす|むすばれ|ずつ むす/],
  // コモンズ: docs/commons-kakikata.md の点検表
  ["error", "コモンズで使わない言葉", isCommons, /あなた|3分で|責任を持|保証します|ずっと(〜|続)/, /公共SaaS推進顧問/],
  // 目で確かめるもの
  ["warn", "ひのぽんの語尾「ぽん」は1つのふきだしに1回まで", () => true, /who: "hinopon"[^\n]*text: "[^"]*(?<!ひの)ぽん[^"]*(?<!ひの)ぽん/],
  ["warn", "子ども向けの文に「〜」を置かず、具体的な例文を書く(数のはんい 0〜4 はよい)", isManabi, /(text|q|say): "[^"]*(?<![0-9０-９])〜/, /「〜」の(しるし|記号)/],
  ["error", "えらぶ問題は「どれ?/どっち?/だれ?」でなく動作(〜を 選ぼう/タッチしよう)で終える", isManabi, /ch\("[^"]*(どっち|どれ|だれ|どちら)[?？]"/],
  ["error", "子どもへの問いかけ(〜かな?)は はら先生の ふきだしで(地の文・キャプションに書かない)", isManabi, /\{ t: "p", text: "[^"]*かな[?？]"|caption: "[^"]*かな[?？]"/],
  ["error", "よろこぶ なかまは Cheer(ランダム)を通す。ひのぽん等を決めうちで出さない(Cheer.tsx の CheerAnim / CheerDone)", (p) => /components\/manabi\/(?!Cheer\.tsx)/.test(p), /<CharacterAnim[^>]*anim="(joy|laugh)"/],
  ["error", "「まえ」を左右で決めつけない(図の front で見せる)", isManabi, /前\{まえ\}(\(左|は 左)\{|前\{まえ\}は ひだりがわ|まえ\(ひだり\)|うしろ\(みぎ\)/],
  ["warn", "大人向けの文は「子ども」に統一(お子さん・お子様は使わない)", isManabi, /お子(さん|様)/],
  ["error", "部署名の旧い書き方(src/lib/busho.ts の名前にする)", isCity, /高齢者支援課|農林振興課|観光振興課|学校教育課|都市建設課|出納室|市民課[（ ]国保係|総務課 ?契約検査係|建設課 ?住宅係|財政課（契約検査係）/],
  ["warn", "日付の「予定」「現在」「発令中」は期日が過ぎたら書き直す", isCity, /発令中/],
];

/* ---------- 3. 実行 ---------- */
const found = [];
const push = (level, name, path, line, hit) => found.push({ level, name, path: rel(path), line, hit });
for (const f of files) {
  const text = readFileSync(f, "utf8");
  if (/scripts\/tenken|manabi\/design\.ts/.test(f)) continue; // design.ts は「よくまちがえる言いかた」の見本を持つ
  checkDow(f, text, push);
  // 学びの流れ(ステップ・れんしゅう・えらぶ)を持つ ページは 1本道(UnitFlow)で 組む。
  // 単元だけ 直して ばめんが 取りのこされた(2026-12-14 たか「昨日指摘したのに直っていない」)ので、ページの 種類で なく 部品で 見る
  if (/src\/app\/manabi\/.*page\.tsx$/.test(f) && /<(Steps|Practice|Erabu)\b/.test(text) && !/<UnitFlow\b/.test(text))
    push("error", "学びの流れを持つページは UnitFlow の1本道にする(ほかへのリンクは おしまいだけ)", f, 1, "UnitFlow なし");
  for (const [level, name, when, re, skip] of RULES) {
    if (!when(f)) continue;
    text.split("\n").forEach((line, i) => {
      const m = line.match(re);
      if (m && !(skip && skip.test(line))) push(level, name, f, i + 1, m[0]);
    });
  }
}

/* ---------- 4. まなび: なかまの 会話の 型(src/lib/manabi/kaiwa.ts、/manabi/design#kaiwa) ---------- */
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { checkKaiwa } = await jiti.import("../src/lib/manabi/kaiwa.ts");
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  const { HOOKS } = await jiti.import("../src/lib/manabi/hooks.ts");
  const { WAKES } = await jiti.import("../src/lib/manabi/wakes.ts");
  const { BAMEN } = await jiti.import("../src/lib/manabi/bamen.ts");
  for (const p of checkKaiwa(courses, HOOKS, WAKES, BAMEN))
    found.push({ level: "error", name: `会話の型: ${p.rule}`, path: p.at, line: "", hit: p.text ?? "" });
  // はら先生の ヒント(src/lib/manabi/hints.ts): どの 問題にも、中身の ある ヒントが 出る
  const { checkHints } = await jiti.import("../src/lib/manabi/hints.ts");
  const { helpFigure, hintFor } = await jiti.import("../src/lib/manabi/scaffold.ts");
  for (const p of checkHints(courses, BAMEN, (ex) => hintFor(ex, helpFigure(ex) ?? ex.fig)))
    found.push({ level: "error", name: `ヒント: ${p.rule}`, path: p.at, line: "", hit: p.text ?? "" });
}

/* ---------- 4a. まなび: 単元の なぞ(Unit.nazo)。目指す 状態から 作る(2026-12-18 たか「どういう状態を目指すべきかが全然考慮されてない」) ---------- */
// なぞは、その単元で 身に つく 力が ある 子だけが 速く 正しく 答えられる 1問(VUGMMJAQWjRvo5rx861HGR の 0章・なぞの条件)。
// 機械で 見られる ものだけ 止める: 1つずつ 数えれば 当たる 図(ぱっと見なし)/記号(あ・い)で 答える/こたえが えらびに ない
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  const COUNTABLE = new Set(["tenframe", "tens", "dots"]);
  for (const c of courses) for (const u of c.units ?? []) {
    const z = u.nazo;
    if (!z) continue;
    const at = `${c.slug}/${u.slug}`;
    if (z.zu.k === "fig" && COUNTABLE.has(z.zu.fig.k) && !z.zu.flash)
      found.push({ level: "error", name: "なぞ: 1つずつ 数えれば 当たる 図は ぱっと見(flash)にする", path: at, line: "", hit: z.zu.fig.k });
    const sym = z.choices.filter((x) => /^[あいうえ]$/.test(x));
    if (sym.length) found.push({ level: "error", name: "なぞ: 記号(あ・い)で 答えさせない(数か 図で)", path: at, line: "", hit: sym.join("・") });
    if (!z.choices.includes(z.seikai)) found.push({ level: "error", name: "なぞ: こたえが えらびに ない", path: at, line: "", hit: z.seikai });
    if (!z.choices.includes("わからない")) found.push({ level: "error", name: "なぞ: 「わからない」を えらべる ように する", path: at, line: "", hit: "" });
  }
}

/* ---------- 4b. まなび:「どこで つかう?」の 場面は、わかった ことを つかう 場面にする(DS #wake) ---------- */
// 「〜を 知る/分かる/気づく/感じる/学ぶ/味わう/理解する」は 学ぶ めあてで、つかう 場面に ならない(2026-12-15 たか「どこで つかう? と中身が一致してない」)
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  const { WAKES } = await jiti.import("../src/lib/manabi/wakes.ts");
  const NOT_USE = /([をがとにで、 ]|か )(知る|しる|分かる|わかる|気づく|きづく|感じる|かんじる|学ぶ|まなぶ|味わう|あじわう|理解する)。?$/;
  for (const c of courses) for (const u of c.units ?? []) {
    const w = u.wake ?? WAKES[`${c.slug}/${u.slug}`];
    if (!w) continue;
    for (const sc of w.scenes) {
      const plain = sc.text.replace(/\{[^}]*\}/g, "");
      if (NOT_USE.test(plain)) found.push({ level: "error", name: "「どこで つかう?」の 場面が、つかう 場面に なっていない(〜を 知る・分かる・気づく などは 学ぶ めあて。〜する とき/〜で 〜する に)", path: `${c.slug}/${u.slug}`, line: "", hit: plain });
    }
    if (w.scenes.length !== 3) found.push({ level: "error", name: "「どこで つかう?」の 場面は 3つ", path: `${c.slug}/${u.slug}`, line: "", hit: `${w.scenes.length}つ` });
  }
}

/* ---------- 4c. まなび: 子どもに 見せる 題は 問いの 形(Unit.toi、docs/manabi-hensan.md 4.10) ---------- */
// 2026-12-17 たか「あいさつっていいね・友達を大切に、は答えを決めつけていて嫌。なるべく問いの形に。なんでかなって」
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  for (const c of courses) for (const u of c.units ?? []) {
    const t = u.toi ?? u.title;
    if (!/[?？]$/.test(t)) found.push({ level: "error", name: "単元の 題は 問いの 形にする(toi を 書く。答えを 先に 言わない)", path: `${c.slug}/${u.slug}`, line: "", hit: t });
  }
}

/* ---------- 4d. まなび: 答えを 先に わたさない・冗談の 外れを 置かない(docs/manabi-hensan.md 4.12) ---------- */
// 2026-12-19 たか「なぜ?」(2年生活の「ここが たいせつ。ささえて くれた 人に 気づく」と、理由の ない「聞いても いい?と きいてから」)
// 同日「せいかいないのでは」(「ふりかえる ときに つかえるのは? しゃしん/テレビ/ゲーム」で ゲームが ×)
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  const { BAMEN } = await jiti.import("../src/lib/manabi/bamen.ts");
  const plain = (s) => String(s).replace(/\{[^}]*\}/g, "");
  // 子どもが 本当に しがちな まちがいで なく、えらぶ 子の いない 外れ(Haladyna ほか 2002「外れは もっともらしく」)
  const JOKE = /^(なにも しない|みないふり|みない ふり|すぐ すてる|ねころぶ|ねむい から|らくを する|だれも しない|テレビ|ゲーム|ふざける|こわす|ほんに らくがき|どなる)$/;
  // ほしい と ひつようを 分ける 単元では、ゲームは 子どもが 本当に まよう えらび
  const OK = new Set(["okane/hoshii-to-hitsuyou|ゲーム"]);
  const walk = (o, at, moral) => {
    if (Array.isArray(o)) return o.forEach((x) => walk(x, at, moral));
    if (!o || typeof o !== "object") return;
    if (o.t === "key" && moral) found.push({ level: "error", name: "道徳では「ここが たいせつ」で 結論を わたさない(t: \"toi\" で 問いかける)", path: at, line: "", hit: plain(o.text) });
    if (typeof o.q === "string" && Array.isArray(o.choices) && !o.open) {
      for (const ch of o.choices) if (ch !== o.a && JOKE.test(plain(ch)) && !OK.has(`${at}|${plain(ch)}`)) found.push({ level: "error", name: "えらぶ 子の いない 外れ(本当に しがちな まちがいで 作る。答えが 1つで ないなら open)", path: at, line: "", hit: `${plain(o.q)} → ${plain(ch)}` });
      if (moral && /((^|[^こ])とは|言えることは|いえることは)[?？]$/.test(plain(o.q))) found.push({ level: "error", name: "道徳で 価値の 答えを 1つに 決める 問い(open に して、えらんだ あとに ほかの 見方を then で 見せる)", path: at, line: "", hit: plain(o.q) });
      return;
    }
    for (const v of Object.values(o)) walk(v, at, moral);
  };
  for (const c of courses) for (const u of c.units ?? []) walk(u, `${c.slug}/${u.slug}`, /^doutoku/.test(c.slug));
  for (const b of BAMEN ?? []) walk(b, `bamen/${b.slug}`, false);
}

/* ---------- 5. 部署名・電話番号・内線は部署マスタ(src/lib/busho.ts)に合わせる ---------- */
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { BUSHO, MADOGUCHI } = await jiti.import("../src/lib/busho.ts");
  const known = new Set([...BUSHO.map((b) => b.tel), ...MADOGUCHI.map((x) => x.tel)]);
  const extOf = new Map(BUSHO.map((b) => [b.tel, b.ext]));
  for (const f of files) {
    if (!isCity(f) || /src\/lib\/busho\.ts$/.test(f)) continue;
    readFileSync(f, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(/0100-88-(?:1\d{3}|83\d\d)/g))
        if (!known.has(m[0])) push("error", "部署マスタ(src/lib/busho.ts)にない市役所の電話番号", f, i + 1, m[0]);
      for (const m of line.matchAll(/(0100-88-\d{4})[^0-9\n<]{0,4}内線 ?(\d+)/g))
        if (extOf.has(m[1]) && m[1] !== "0100-88-1111" && extOf.get(m[1]) !== m[2]) push("error", "内線が部署マスタ(src/lib/busho.ts)とちがう", f, i + 1, m[0]);
    });
  }
}

/* ---------- 6. sitemap(src/app/sitemap.ts)に載っていないページ ---------- */
// 公開ページを足したら sitemap にも足す。[slug] などの自動生成と noindex のページは見ない
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { default: sitemap } = await jiti.import("../src/app/sitemap.ts");
  const listed = new Set(sitemap().map((u) => new URL(u.url).pathname));
  for (const f of files) {
    if (!/\/page\.tsx$/.test(f)) continue;
    const route = rel(f).replace(/^src\/app/, "").replace(/\/page\.tsx$/, "").replace(/\/\([^)]*\)/g, "") || "/";
    if (/\[/.test(route)) continue;
    if (/robots:\s*\{[^}]*index:\s*false|noindex/.test(readFileSync(f, "utf8"))) continue;
    if (!listed.has(route)) push("warn", "sitemap(src/app/sitemap.ts)に載っていないページ", f, "", route);
  }
}

/* ---------- 7. 書いてある 絵・写真の ファイルが public/ に ない ---------- */
// 2026-12-15: 1年「10までの かず」の写真3まいを ほかの 絵と 入れかえる ときに 消し、スマホで 絵が 出なかった。
// まなびは 公開してはいけないので error。市サイトの 未作成の 絵は warn(画像の 充実は まなびから)
{
  const { existsSync } = await import("node:fs");
  for (const f of files) {
    readFileSync(f, "utf8").split("\n").forEach((line, i) => {
      for (const m of line.matchAll(/["'`](\/(?:manabi|images|hinopon|commons)\/[^"'`$]+\.(?:jpe?g|png|webp|svg|gif))["'`]/g))
        if (!existsSync(join(ROOT, "public", m[1])))
          push(m[1].startsWith("/manabi/") || isManabi(f) ? "error" : "warn", "絵・写真の ファイルが public/ に ない", f, i + 1, m[1]);
    });
  }
}

/* ---------- 8. まなび: 直しきれて いない 型は 件数を ふやさない(scripts/kijun.json、docs/manabi-shiteki.md) ---------- */
// 2026-12-15 たか「はら先生の ヒントが 決まり文句」。問題に hint が なく 図からも ヒントを 作れない ときの
// 「もんだいを もういちど ゆっくり よんで…」は 何も 助けて いない。新しい 問題には その問題の ヒントを 書く。
{
  const { createJiti } = await import("jiti");
  const jiti = createJiti(import.meta.url, { alias: { "@": join(ROOT, "src") } });
  const { courses } = await jiti.import("../src/lib/manabi/courses.ts");
  const { hintFor } = await jiti.import("../src/lib/manabi/scaffold.ts");
  const kijun = JSON.parse(readFileSync(join(ROOT, "scripts/kijun.json"), "utf8"));
  const FALLBACK = hintFor({ q: "", a: "" }, undefined);
  const where = [];
  for (const c of courses)
    for (const u of c.units)
      for (const ex of [...(u.steps ?? []).flatMap((s) => [s.check, ...(s.more ?? [])]), ...u.practice])
        if (ex && !ex.open && hintFor(ex, ex.help ?? ex.fig) === FALLBACK) where.push(`${c.slug}/${u.slug}`);
  const n = where.length;
  if (n > kijun["hint-kimari"])
    for (const w of where.slice(-(n - kijun["hint-kimari"]))) push("error", `はら先生の ヒントが 決まり文句(${n}件 > 基準 ${kijun["hint-kimari"]}件。新しい 問題には hint を 書く)`, "src/lib/manabi", "", w);
  else if (n < kijun["hint-kimari"]) console.log(`△ ヒントの 決まり文句が ${n}件に へった。scripts/kijun.json の hint-kimari を ${n} に 下げる`);
}

/* ---------- 9. まなび: 総点検(2026-12-23)で 足した 観点(scripts/kanten.mjs、観点の 番号は docs/manabi-kanten.md) ---------- */
// 型ごとに 上限(scripts/kijun.json の kanten。書いて いない 型は 0)を こえたら 止める。「目で 見る」型は 数だけ 出す(場所は npm run kanten)
{
  const { checkKanten, RULES: KANTEN } = await import("./kanten.mjs");
  const cap = JSON.parse(readFileSync(join(ROOT, "scripts/kijun.json"), "utf8")).kanten ?? {};
  const all = await checkKanten();
  for (const [name, level] of Object.entries(KANTEN)) {
    const xs = all.filter((x) => x.rule === name);
    const max = cap[name] ?? 0;
    if (level === "me") for (const x of xs) found.push({ level: "warn", name: `目で 見る: ${name}`, path: x.at, line: "", hit: x.hit });
    else if (xs.length > max) for (const x of xs) found.push({ level: "error", name: `${name}(${xs.length}件 > 上限 ${max}件)`, path: x.at, line: "", hit: x.hit });
    else if (xs.length < max) console.log(`△ 「${name}」が ${xs.length}件に へった。scripts/kijun.json の kanten を ${xs.length} に 下げる`);
  }
}

const groups = new Map();
for (const x of found) {
  const k = `${x.level}\t${x.name}`;
  if (!groups.has(k)) groups.set(k, []);
  groups.get(k).push(x);
}
let errors = 0;
for (const [k, xs] of groups) {
  const [level, name] = k.split("\t");
  if (level === "error") errors += xs.length;
  console.log(`${level === "error" ? "✗" : "△"} ${name}: ${xs.length}件`);
  if (level === "error" || verbose) for (const x of xs.slice(0, 40)) console.log(`    ${x.path}${x.line === "" ? "" : ":" + x.line}  ${x.hit}`);
}
if (!groups.size) console.log("点検: 問題は見つかりませんでした");
process.exit(errors ? 1 : 0);
