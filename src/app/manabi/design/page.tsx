import TalkIcon from "@/components/manabi/TalkIcon";
import Link from "next/link";
import type { Metadata } from "next";
import { manabiMeta } from "@/lib/manabi/seo";
import { Illust, illusts, type IllustName } from "@/components/manabi/Illust";
import Figure from "@/components/manabi/Figure";
import { colors, subjectColors, type as typeScale, motion, principles, voices, wording, flow, sizes, cursors, kaiwa } from "@/lib/manabi/design";
import MotionDemo from "./MotionDemo";
import TapDemo from "./TapDemo";
import NavDemo from "./NavDemo";
import Diagram from "@/components/manabi/Diagram";
import { bun } from "@/components/manabi/bun";

export const metadata: Metadata = manabiMeta({
  title: "つくる人のための決まり(デザインシステム)",
  description: "まなびのはらっぱ のデザインシステム。色・文字・余白・かたち・うごき・イラスト・部品の決まり。",
  path: "/manabi/design",
  noindex: true,
});

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mx-sec-title mx-reveal" style={{ marginBottom: 20 }}>{children}</h2>;
}

const ANIM_USES: { id: "hinopon" | "noppy" | "harasensei"; face: "think" | "surprise" | "happy" | "proud" | "sad"; name: string; when: string }[] = [
  { id: "noppy", face: "think", name: "かんがえる", when: "問いかけ・ヒント" },
  { id: "noppy", face: "surprise", name: "おどろく", when: "意外な事実" },
  { id: "hinopon", face: "happy", name: "わらう", when: "せいかい・たのしい" },
  { id: "hinopon", face: "proud", name: "よろこぶ", when: "おしまい・できた" },
  { id: "noppy", face: "sad", name: "なく", when: "くやしい(すぐ はげます)" },
];

export default function DesignPage() {
  const names = Object.keys(illusts) as IllustName[];
  return (
    <main className="mx-s-sansu">
      <section className="mx-hero" style={{ background: "var(--mx-ink)" }}>
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>デザインシステム</span></nav>
          <h1 className="mx-in">つくる人のための決まり</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            まなびのはらっぱ の教材をつくる人が使う、見た目・動き・ことば・学びの流れの決まり(デザインシステム)です。このページのボタンやカードは見本で、押しても先へは進みません。保護者・先生に向けた説明は「おうちのかた・先生へ」にあります。
          </p>
        </div>
      </section>

      <div className="mx-wrap">
        <H>考え方</H>
        <div className="mx-grid">
          {principles.map((p, i) => (
            <div key={p.title} className="mx-card mx-in" style={{ ["--i" as string]: i }}>
              <div className="mx-chip sun">{String(i + 1).padStart(2, "0")}</div>
              <h3 style={{ fontSize: 22, marginTop: 12 }}>{p.title}</h3>
              <p style={{ marginTop: 8, color: "var(--mx-ink-2)" }}>{p.body}</p>
            </div>
          ))}
        </div>

        <H>色</H>
        <div className="mx-swatches">
          {Object.entries(colors).map(([k, c]) => (
            <div key={k} className="mx-swatch mx-reveal">
              <div className="c" style={{ background: c.value, boxShadow: k === "surface" ? "inset 0 0 0 1px var(--mx-line)" : undefined }} />
              <div><strong>{c.name}</strong><br /><span className="mx-spec">{c.value}</span><br />{c.use}</div>
            </div>
          ))}
        </div>
        <h3 style={{ margin: "32px 0 12px" }}>教科の色(1つの教科のページは、この色と おひさま色だけ)</h3>
        <div className="mx-swatches">
          {Object.entries(subjectColors).map(([k, c]) => (
            <div key={k} className="mx-swatch mx-reveal">
              <div className="c" style={{ background: `linear-gradient(90deg, ${c.value} 0 50%, ${c.deep} 50% 75%, ${c.soft} 75%)` }} />
              <div><strong>{c.name}</strong><br /><span className="mx-spec">{c.value} / {c.deep} / {c.soft}</span></div>
            </div>
          ))}
        </div>

        <H>文字と行間</H>
        <div className="mx-card">
          <p style={{ color: "var(--mx-ink-2)", fontSize: 14 }}>書体: {typeScale.family}。見出しは詰め(palt)、子ども向け本文は字間を少し広げます。</p>
          {typeScale.scale.map((t) => (
            <div key={t.name} className="mx-reveal" style={{ display: "grid", gridTemplateColumns: "140px 1fr", gap: 16, alignItems: "baseline", padding: "14px 0", borderTop: "1px solid var(--mx-line)" }}>
              <div className="mx-spec">{t.name}<br />{t.size}px / 行間 {t.lh} / {t.weight}</div>
              <div style={{ fontSize: Math.min(t.size, 56), lineHeight: t.lh, fontWeight: t.weight, letterSpacing: t.ls, fontFeatureSettings: t.palt ? '"palt"' : undefined }}>
                {t.sample}
              </div>
            </div>
          ))}
        </div>

        <H>うごき</H>
        <p className="mx-sec-lead">速く・短く・意味のある動きだけを使います。かわいさは、ゴムまりのように「ぷにっ」とつぶれて「ぽよん」と戻る はずみで出します。端末の「視差効果を減らす」設定では、すべての動きを止めます。</p>
        <div className="mx-adult" style={{ marginBottom: 20 }}>
          <table className="mx-table">
            <thead><tr><th>名前</th><th>値</th><th>使う場面</th></tr></thead>
            <tbody>
              {motion.map((m) => (
                <tr key={m.name}><td><strong>{m.name}</strong></td><td className="mx-spec">{m.value}</td><td>{m.use}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <MotionDemo />

        <span id="rules" />
        <H>見分けのルール: 押せる・読むだけ・区切り</H>
        <p className="mx-sec-lead">見た目だけで「押せるかどうか」がわかるように、部品を3つに分けています。どの部品も、このどれかひとつのルールに従います。</p>
        <div className="mx-rule-grid">
          <div className="mx-rule">
            <h3>押せる</h3>
            <ul>
              <li>2pxのふちと、下に厚み(エッジ)がある</li>
              <li>矢印(→)や ▼ で行き先を示す</li>
              <li>指をのせると浮き、押すと沈む</li>
            </ul>
            <div className="demo">
              <span className="mx-btn sm">ボタン</span>
              <span className="mn-choice" style={{ minHeight: 44, display: "inline-flex", alignItems: "center" }}>えらぶ</span>
              <a className="mx-card mx-unit-card" href="#rules" style={{ padding: "10px 14px", width: "100%", height: "auto" }}><span className="mx-unit-no">1</span><span className="t">リンクのカード</span></a>
            </div>
          </div>
          <div className="mx-rule">
            <h3>読むだけ</h3>
            <ul>
              <li>ふち・影・厚みはつけない</li>
              <li>うすい色の面か、左の色の線</li>
              <li>角は控えめにし、丸いピル形にはしない</li>
            </ul>
            <div className="demo">
              <div className="mn-key" style={{ margin: 0, fontSize: 16, width: "100%" }}>まとめや大事なこと</div>
              <div className="mx-card" style={{ padding: "12px 16px", width: "100%", fontSize: 15 }}>説明のカード</div>
              <span className="mx-chip">ラベル</span>
            </div>
          </div>
          <div className="mx-rule">
            <h3>区切り</h3>
            <ul>
              <li>面は使わず、見出しと細い線と余白で分ける</li>
              <li>見出しのアイコンは箱に入れない</li>
            </ul>
            <div className="demo" style={{ display: "block" }}>
              <div className="mx-sec-h" style={{ marginBottom: 8 }}><span className="ic"><Illust name="book" size={28} /></span><h2 style={{ fontSize: 20 }}>セクションの見出し</h2></div>
              <p style={{ margin: 0, fontSize: 15, color: "var(--mx-ink-2)" }}>ここから中身がはじまります。</p>
            </div>
          </div>
        </div>

        <span id="words" />
        <H>ことばのルール: だれが、だれに話すか</H>
        <p className="mx-sec-lead">文章も部品のひとつです。見出し・ふきだし・ボタン・説明の1つのかたまりは、下のどれか1つの声だけで書きます。声をまぜると「だれ目線?」とわかりにくくなります。</p>
        <div className="mx-rule-grid">
          {voices.map((v) => (
            <div key={v.key} className="mx-rule">
              <h3>{v.name}</h3>
              <p className="mx-spec" style={{ margin: "0 0 8px" }}>{v.who}</p>
              <ul>
                {v.rules.map((r) => <li key={r}>{r}</li>)}
              </ul>
              <div className="demo" style={{ display: "block" }}>
                <p style={{ margin: 0, fontSize: 15 }}><b style={{ color: "var(--mx-good)" }}>よい</b> {v.ok}</p>
                {v.ng && <p style={{ margin: "4px 0 0", fontSize: 15, color: "var(--mx-ink-2)" }}><b style={{ color: "var(--mx-retry)" }}>さける</b> {v.ng}</p>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ overflowX: "auto", marginTop: 20 }}>
          <table className="mx-table">
            <thead><tr><th>さける言いかた</th><th>こう書く</th></tr></thead>
            <tbody>
              {wording.map(([a, b]) => <tr key={a}><td>{a}</td><td><strong>{b}</strong></td></tr>)}
            </tbody>
          </table>
        </div>

        <H>タッチで こたえる</H>
        <p className="mx-sec-lead">「うえと したの どちらが おおい?」と文字でえらばせるより、絵の中のおおいほうを直接さわる方が1年生には自然です。えらぶ答えがぜんぶ絵の中にある問題(くらべる・ならび・グラフ・かたち)は、ボタンを出さずに絵をタッチして答えます。問題文は「〜を タッチしよう」で終えます。</p>
        <TapDemo />
        <p className="mx-spec" style={{ marginTop: 12 }}>
          つかい方: Exercise に choices と fig を入れるだけ。choices がすべて図の中の名前(match: うえ/した、bars・cups・grid: ラベル、graph・row: 絵の名前、solids: 「はこの かたち」など)なら、自動でタッチ式になります。かたちの問題で fig がないときは、かたちの図を自動でつけます。
        </p>

        <span id="furigana" />
        <H>ふりがな: 習った漢字は、タップで読む</H>
        <p className="mx-sec-lead">ふりがなは 本文より うすく します(--mx-rt-ink: 本文の 色の 66%。地の色に たいして 約5:1)。同じ こさだと、漢字を 習って いない 子には どれが 本文か わかりにくく なります。色の ついた 地でも 本文の 色から うすめるので、どこでも 同じ 見え方に なります。</p>
        <p className="mx-sec-lead">漢字は、大人がふつう漢字で書く言葉なら1026字の中から使い、ふりがなをつけます。そのページの学年より前に習う字だけでできた言葉は、ふりがなをかくし、タップ(クリック)すると漢字の上に読みが出ます。読みながら、自分で読めるかためせます。1字でもまだ習っていない字があれば、ふりがなはいつも出します。</p>
        <div className="mx-card" data-g="3" style={{ fontSize: 22, fontWeight: 700, lineHeight: 2.2 }}>
          {bun("3年{ねん}の ページの 見本{みほん}: 学校{がっこう}で 先生{せんせい}に 漢字{かんじ}の 書{か}き方{かた}を 教{おそ}わったよ。")}
        </div>
        <p className="mx-spec" style={{ marginTop: 12 }}>
          つかい方: 文は「学校{"{がっこう}"}」の書き方で書くだけ。bun() が字ごとの学年(src/lib/manabi/kanji-grade-map.ts、配当表)から言葉の学年を data-k につけ、ページの main の data-g(単元・教科・学年・漢字一覧で自動)とくらべて CSS がかくします。かくれた言葉には点線の下線が出ます。ボタン・リンクの中では、いつもふりがなを出します。学年のないページ(トップ・50音表など)はぜんぶ出します。
        </p>

        <span id="flow" />
        <H>ながれは、矢印の図で</H>
        <p className="mx-sec-lead">じゅんばんに進むもの(ものが届くまで、作り方、1日の流れ)は、①②③の番号カードではなく、矢印でつないだフロー図で見せます。番号は「何番目か」しか伝えませんが、矢印は「つぎにどうなるか」を目で伝えます。4つまでは横、5つ以上とスマホではたてにならべます。</p>
        <div className="mn-fig-item">
          <Diagram d={{ k: "steps", items: [{ icon: "tree", text: "りんごを そだてる" }, { icon: "apple", text: "お店{みせ}に とどく" }, { icon: "girl", text: "買{か}う" }] }} caption="ながれの 図(k: steps)" />
        </div>
        <p className="mx-spec" style={{ marginTop: 12 }}>
          つかい方: {"{ t: \"diagram\", d: { k: \"steps\", items: [{ icon, text }, …] } }"}。くりかえすものは k: cycle(わ)、時間の長さがあるものは k: timeline を使います。
        </p>

        <span id="susumu" />
        <H>学びの流れ: すすむ・こたえる・まちがえる・おしまい</H>
        <p className="mx-sec-lead">部品の見た目だけでなく、子どもが「つぎに何をするか」で迷わないための決まりです。単元は長い1枚にせず、いま見るものを1つにします。</p>
        <div className="mx-grid">
          {flow.map((f) => (
            <div key={f.title} className="mx-card flat">
              <h3 style={{ fontSize: 19 }}>{f.title}</h3>
              <p style={{ marginTop: 8, color: "var(--mx-ink-2)", fontSize: 16 }}>{f.body}</p>
              <p className="mx-spec" style={{ marginTop: 8 }}>{f.part}</p>
            </div>
          ))}
        </div>
        <p className="mx-spec" style={{ marginTop: 12 }}>点検や下見で全部を1ページに並べたいときは、単元のURLに ?all=1 を付けます。</p>

        <span id="sizes" />
        <H>数の基準</H>
        <div className="mx-adult" style={{ marginBottom: 20 }}>
          <table className="mx-table">
            <thead><tr><th>なにを</th><th>基準</th><th>補足</th></tr></thead>
            <tbody>
              {sizes.map((z) => <tr key={z.name}><td><strong>{z.name}</strong></td><td>{z.value}</td><td>{z.note}</td></tr>)}
            </tbody>
          </table>
        </div>

        <span id="cursor" />
        <H>カーソル</H>
        <p className="mx-sec-lead">マウスで使うときのしるしです。押せるところに乗ると、白いやじるしが、きいろのゆびさしに変わります。色と形の両方が変わるので、押せる場所がひと目で分かります。まなびの中だけで使い、タッチの端末では出ません。</p>
        <div className="mx-cur-demo">
          {cursors.map((c) => (
            <div key={c.key} className="mx-cur-tile" style={{ cursor: `var(${c.token})` }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={`/manabi/cursors/${c.key}.svg`} width={64} height={64} alt="" />
              <strong>{c.name}</strong>
              <small>{c.use}</small>
              <code>{c.token}</code>
            </div>
          ))}
        </div>
        <p className="mx-spec" style={{ marginTop: 12 }}>マウスをタイルに乗せると、そのカーソルになります。部品のCSSでは cursor: pointer と書かず、var(--mx-cur-pointer, pointer) を使います。当たる点は、やじるしの先・ゆびの先・えんぴつの先です(src/app/manabi/cursor.css)。絵を読めないブラウザでは、ふつうのカーソルになります。</p>

        <span id="nav" />
        <H>まえ・つぎ</H>
        <p className="mx-sec-lead">1つずつ見ていくもの(50音表の字、漢字一覧の字)は、くわしく見るまどの下に「まえ・つぎ」をおきます。ボタンには前と後の字も見せ、まん中に「いま何番目か」を出します。スマホではまどの下にとめ、PCは ← → キーでも動けます。</p>
        <NavDemo />
        <p className="mx-spec" style={{ marginTop: 12 }}>つかい方: src/components/manabi/StepNav.tsx に list・cur・onGo をわたします。</p>

        <span id="adult" />
        <H>大人向けの説明は、子どもの動線の外に</H>
        <p className="mx-sec-lead">「おうちのかた・先生へ」の欄(AdultZone)は、子どもの「おしまい・つぎの たんげんへ」より後ろに置き、最初はたたんでおきます。学習者が毎回、大人向けの説明をスクロールしなくてすむようにします。とじているときは1行だけ。開いても要点だけ(この単元のポイント2〜3文+ねらい、教え方の流れ)を見せ、つまずき・指導要領・出典は AdultMore でさらにたたみます。色は青灰色、文字はふつうのゴシック。#teach などのリンクで来たときは自動でひらきます。</p>

        <span id="kaiwa" />
        <H>なかまの 会話の 型</H>
        <p className="mx-sec-lead">はら先生・のっぴー・ひのぽんが話すことで、子どもが入りやすくなるようにします。説明と、子どもへの問いかけ(〜かな・〜して みよう)は はら先生の仕事。のっぴーは読んでいる子と同じ目線でこまったり気づいたりし、ひのぽんはおうえんします。1画面ずつ、だれが何を言うかの順を決めています。</p>
        <div className="mx-grid">
          {kaiwa.roles.map((r) => (
            <div key={r.id} className="mx-card flat" style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <TalkIcon id={r.id} face="happy" size={56} />
              <span>
                <b>{r.name}</b>
                <br /><small>{r.does}</small>
                <br /><small style={{ color: "var(--mx-ink-2)" }}>しない: {r.not}</small>
              </span>
            </div>
          ))}
        </div>
        <div className="mx-grid" style={{ marginTop: 16 }}>
          {kaiwa.scenes.map((sc) => (
            <div key={sc.at} className="mx-card flat">
              <h3 style={{ fontSize: 19 }}>{sc.at}</h3>
              <ol style={{ margin: "8px 0 0", paddingLeft: 20, fontSize: 16 }}>
                {sc.order.map((o) => <li key={o}>{o}</li>)}
              </ol>
              {sc.note && <p className="mx-spec" style={{ marginTop: 8 }}>{sc.note}</p>}
            </div>
          ))}
        </div>
        <div className="mx-rule" style={{ marginTop: 16 }}>
          <h3>きまり</h3>
          <ul>{kaiwa.rules.map((r) => <li key={r}>{r}</li>)}</ul>
        </div>
        <p className="mx-spec" style={{ marginTop: 12 }}>つかい方: 文は単元ごとに書きます({"{ t: \"say\", who: \"harasensei\", text }"})。型から外れると npm run tenken(ビルドの前に自動)が止めます(src/lib/manabi/kaiwa.ts)。正本は src/lib/manabi/design.ts の kaiwa と docs/manabi-hensan.md 5章。</p>

        <span id="hook" />
        <H>なかまの ひとことは、単元ごとに</H>
        <p className="mx-sec-lead">単元のはじめのひとことは、決まった文をくりかえさず、その場面の身近な疑問や思いちがいから入ります。のっぴーは疑問・思いちがい、ひのぽんはさそう役(〜ぽん)。すぐ下の「かんがえよう」の問いと同じことは言いません。正本は src/lib/manabi/hooks.ts。</p>

        <span id="pace" />
        <H>自分の ペースで ひらく(低学年は 自動で ながさない)</H>
        <p className="mx-sec-lead">家で 1人で 学ぶ ことを 前に して 作ります。1・2年の ページでは、順番の 図(Steps・Flow)は 自動で すすめず、「うごかす ▶」を おして 1つずつ ひらきます(下の「つぎへ」と まぎれない 名前に する。2026-12-15 子ども役レビュー)。名前と やくめを 覚える ものは「〜は なにを する ところ?」と きいて、タップで 答えが 出る 形(PicQuiz)に します。3年から上は これまでどおり 自動で うごき、「とめる」で とめられます。</p>
        <p className="mx-spec">つかい方: 学年は main[data-g] から 自動で 決まる(Diagram の usePace)。絵を しらべる ブロックは {"{ t: \"picquiz\", img, w, h, alt, spots: [{ x, y, name, a }] }"}。見本は 1年生活「がっこう たんけん」。</p>

        <span id="yutori" />
        <H>みちみちに しない(文の量と すきま)</H>
        <p className="mx-sec-lead">ひらいた ときに 文字が つまって 見えると、子どもは 読む前に「うっ」と なります。1つの まとまりの 地の文は 2文まで、ふきだしは 1回の やりとりで 1文ずつ。行間は 2くらい、まとまりの 間は 16px 以上 あけます。ふきだしの 名前は、その まとまりで はじめて 出た ときだけ 見せます(2回目からは 顔だけ。読み上げには のこす)。カードは 題と 小さな 見出しだけに して、問いや 説明は 開いた 先の ページで 書きます。</p>
        <p className="mx-spec">つかい方: 名前は Blocks が 自動で 1回目だけ 出す。学年の はじめの ものがたり(.gr-mono)と カード(.bm-card)の すきまは src/components/manabi/bamen.css。</p>

        <span id="wake" />
        <H>まなぶ わけ: どこで つかう?</H>
        <p className="mx-sec-lead">学ぶことの意味・おもしろさ・くらしとのつながりには、1つの単元で3回にわけて触れます。はじめのひとことで「あれ?」を、まとめの後の「どこで つかう?」でくらしや社会の場面3つと、なかまのひとこと(人がなぜそれを大切にしてきたか)を、さいごの「くらしと つながる」で家でやってみることを。新しい言葉は足しません。</p>
        <p className="mx-sec-lead">見出しは「どこで つかう?」なので、3つの場面は どれも「わかったことを つかう ところ」を書きます。「〜を 知る」「〜が 分かる」「〜に 気づく」「〜を 感じる」は 学ぶ めあてで、つかう 場面に なりません。「〜する とき。」か「(どこで)、〜する。」の形で、子どもが その場で する ことを 書きます。たとえば「運動すると、脈が速くなるわけを知る」でなく「運動のあと、脈が速くなるわけを、心臓の図で説明する」。</p>
        <p className="mx-sec-lead">3まいの カードは 同じ かたちに そろえます。写真が ある 場面も アイコンの 場面も、左の 絵の わくは 同じ 大きさ。写真が 3まい そろう 単元だけ、広い 画面で たての 写真カードを 3つ ならべます。</p>
        <p className="mx-spec">つかい方: Unit.wake = {"{ scenes: [{ icon, photo?, text }, …3つ], wow, who? }"}。カードの かたちは ul.mn-wake(写真が ぜんぶ ある ときは .all-photo)が 決める。文の形は npm run tenken が 止める。見本は2年算数「時こくと時間」、1年国語「カタカナ」。</p>

        <span id="anim" />
        <H>なかまは うごいて こたえる</H>
        <p className="mx-sec-lead">ひのぽんたちは、顔の絵だけでなく体ごと動きます。ふきだしの顔は、その場面の表情に合う動きを、画面に見えたときに1回だけして、その表情で止まります。顔をタップすると、もう1回。動きっぱなしにはしません(読むじゃまになるため)。動きを減らす設定の端末では動かさず、表情の絵だけを出します。</p>
        <div className="mx-card">
          <div className="mx-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))" }}>
            {ANIM_USES.map((a) => (
              <div key={a.face} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <TalkIcon id={a.id} face={a.face} size={56} />
                <span><b>{a.name}</b><br /><small>{a.when}</small></span>
              </div>
            ))}
          </div>
          <p className="mx-spec" style={{ marginTop: 12 }}>
            ばめんと 動き: 問いかけ・ヒント=かんがえる(のっぴー・はら先生)/意外な事実=おどろく/せいかい・たのしい=わらう/単元のおしまい・できた=よろこぶ(大きく)/うっかりミス=ころぶ(すぐ「もう1回」)/くやしい=なく(はげましの前だけ)。1画面で同時に動くのは1人まで。新しい動きは1つずつ足し、/hinopon で見本を見せてから使います。
          </p>
          <p className="mx-spec">つかい方: ふきだし(say・hooks・wake)は表情 face を書けば自動で動きます(src/components/manabi/TalkIcon.tsx の FACE_ANIM)。結果の表示は CharacterAnim(全身)。トップのステージや なかまの しょうかいのような全身の絵は Cast(src/components/manabi/Cast.tsx): ふだんはゆっくりゆれ、見えたら1回、タップでつぎの動き。ステージだけは9秒ごとに1人ずつ動く。動きの正本は src/lib/hinopon/anim.ts。</p>
        </div>

        <H>ボタン</H>
        <div className="mx-card">
          <div className="mx-row">
            <button type="button" className="mx-btn">つぎへ</button>
            <button type="button" className="mx-btn sun">はじめる</button>
            <button type="button" className="mx-btn ghost">もどる</button>
            <button type="button" className="mx-btn dark">おうちのかた</button>
            <button type="button" className="mx-btn sm">ちいさい</button>
          </div>
          <p className="mx-spec" style={{ marginTop: 12 }}>
            ぷっくりした立体(下に4pxの濃い色)。さわると2px浮き、押すと沈んで少し縮む(ばねの動き 200ms)。高さは52px以上で、指でも押しやすく。
          </p>
          <div className="mx-row">
            <button type="button" className="mn-choice">えらぶ</button>
            <button type="button" className="mn-choice picked">えらんだ</button>
            <input className="mx-input" aria-label="入力の見本" defaultValue="7" />
            <span className="mx-chip">チップ</span>
            <span className="mx-chip subj">教科</span>
            <span className="mx-chip sun">おしらせ</span>
          </div>
        </div>

        <H>イラストとアイコン</H>
        <p className="mx-sec-lead">48×48の枠、インク色の線(2.5)、塗りは3色まで、顔は点の目と小さな口だけ。絵文字は使いません。</p>
        <div className="mx-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(110px, 1fr))" }}>
          {names.map((n) => (
            <div key={n} className="mx-card mx-reveal" style={{ display: "grid", placeItems: "center", gap: 8, padding: 16, background: n.startsWith("s-") ? "var(--mx-subj)" : undefined }}>
              <Illust name={n} size={64} />
              <span className="mx-spec" style={{ color: n.startsWith("s-") ? "#fff" : undefined }}>{n}</span>
            </div>
          ))}
        </div>

        <H>図</H>
        <p className="mx-sec-lead">算数の図はデータから自動で描きます。色は教科色とさんご色、線はインク色。</p>
        <div className="mx-row" style={{ alignItems: "flex-start" }}>
          <div className="mn-fig"><Figure fig={{ k: "tenframe", n: 13 }} /></div>
          <div className="mn-fig"><Figure fig={{ k: "clock", h: 8, m: 25 }} /></div>
          <div className="mn-fig"><Figure fig={{ k: "groups", parts: [3, 2] }} /></div>
          <div className="mn-fig"><Figure fig={{ k: "row", items: ["dog", "cat", "rabbit", "bear"], mark: [2] }} /></div>
        </div>

        <H>カードとまとめ</H>
        <div className="mx-grid">
          <a href="#" className="mx-card"><strong>押せるカード</strong><p className="mx-spec" style={{ marginTop: 8 }}>さわると4px持ち上がり、影が深くなる</p></a>
          <div className="mx-card flat"><strong>平らなカード</strong><p className="mx-spec" style={{ marginTop: 8 }}>押せないまとまり</p></div>
          <div className="mx-card soft"><strong>教科色のカード</strong><p className="mx-spec" style={{ marginTop: 8 }}>くらしと つながる など</p></div>
        </div>
        <div className="mn-key">たいせつな ことは、おひさま色の はこに まとめる。</div>
      </div>
    </main>
  );
}
