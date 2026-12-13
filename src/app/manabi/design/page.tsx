import Link from "next/link";
import type { Metadata } from "next";
import { Illust, illusts, type IllustName } from "@/components/manabi/Illust";
import Figure from "@/components/manabi/Figure";
import { colors, subjectColors, type as typeScale, motion, principles, voices, wording } from "@/lib/manabi/design";
import MotionDemo from "./MotionDemo";
import TapDemo from "./TapDemo";

export const metadata: Metadata = {
  title: "デザインシステム",
  description: "まなびのはらっぱ のデザインシステム。色・文字・余白・かたち・うごき・イラスト・部品の決まり。",
  robots: { index: false },
};

function H({ children }: { children: React.ReactNode }) {
  return <h2 className="mx-sec-title mx-reveal" style={{ marginBottom: 20 }}>{children}</h2>;
}

export default function DesignPage() {
  const names = Object.keys(illusts) as IllustName[];
  return (
    <main className="mx-s-sansu">
      <section className="mx-hero" style={{ background: "var(--mx-ink)" }}>
        <div className="mx-hero-shape a" />
        <div className="mx-hero-shape b" />
        <div className="mx-wrap">
          <nav className="mx-crumb"><Link href="/manabi">まなび</Link><span>›</span><span>デザインシステム</span></nav>
          <h1 className="mx-in">Manabi Design System</h1>
          <p className="mx-in" style={{ ["--i" as string]: 1 }}>
            まなびのはらっぱ の見た目・動き・ことばの決まりです。市サイトとは別の、子ども向けWeb教材のためのデザインです。部品はすべてここの値だけを使って作ります。
          </p>
        </div>
      </section>

      <div className="mx-wrap">
        <H>3つの考え方</H>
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
        <p className="mx-sec-lead">速く・短く・意味のある動きだけを使います。端末の「視差効果を減らす」設定では、すべての動きを止めます。</p>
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
