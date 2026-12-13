import type { Metadata } from "next";
import Icon, { ICON_NAMES } from "@/components/commons/Icon";
import { LogoMark } from "@/components/commons/Logo";
import { ChoiceDemo, RevealDemo, TickDemo } from "./Demo";

export const metadata: Metadata = {
  title: "Commons Design System",
  description: "ひのはらコモンズ（日野原市の公共SaaS）のデザインシステム。色・文字・行間・余白・角・影・動き・部品・アイコンのきまり。",
  alternates: { canonical: "/commons/design" },
};

const colors = [
  ["森の緑 700", "--cm-forest-700", "ブランド・主なボタン・文字のリンク"],
  ["森の緑 500", "--cm-forest-500", "フォーカスの輪・グラフ"],
  ["森の緑 100", "--cm-forest-100", "アイコンの台・選んだ印の地"],
  ["朝日 500", "--cm-sun-500", "アクセント（面積は小さく）"],
  ["空 500", "--cm-sky-500", "しごとのツール・グラフ"],
  ["木の実 500", "--cm-berry-500", "そなえのツール・グラフ"],
  ["墨", "--cm-ink", "本文"],
  ["墨 2", "--cm-ink-2", "補足"],
  ["地", "--cm-bg", "ページの地"],
  ["注意", "--cm-warn", "目安から外れたとき"],
  ["危険", "--cm-danger", "赤字・消す操作"],
];

const types = [
  ["大見出し", "--cm-text-3xl", "34〜68px / 800 / 行間1.18", "cm-display", "お金の計算を、市がお手伝いします。"],
  ["見出し", "--cm-text-2xl", "26〜36px / 800 / 行間1.35", "cm-h2", "信頼できる道具の、つくり方。"],
  ["小見出し", "--cm-text-xl", "21〜24px / 700 / 行間1.4", "cm-h3", "毎月お金がたまる家計です"],
  ["リード", "lead", "17〜20px / 400 / 行間1.95", "cm-lead", "図書館の本のように、だれでも、登録なしで、安心して使えます。"],
  ["本文", "--cm-text-body", "17px / 400 / 行間1.9 / 字間0.03em", "", "入れた内容は市に送られず、お使いの端末のブラウザの中にだけ保存されます。"],
  ["補足", "--cm-text-sm", "14px / 400 / 行間1.8", "cm-note", "目安は、家族の人数・住む地域・働き方で大きく変わります。"],
];

const eases = [
  ["ease-out", "--cm-ease-out", "--cm-dur-enter", "現れる・広がる。ほとんどの動きはこれ。"],
  ["spring", "--cm-ease-spring", "--cm-dur-move", "押した手ごたえ・選んだ印。少し行きすぎて戻る。"],
  ["in-out", "--cm-ease-in-out", "--cm-dur-move", "画面の中を移動する。"],
];

// 文章のきまり（12/13 の通し点検で見つかったことから）
const TEXT_RULES = [
  "ツールの札は「ひとこと」と「説明」で役を分けます。ひとことは何がわかるか、説明は何を入れるか・ほかに何ができるか。同じことを言いなおしません。",
  "「入力は端末の中だけ」は、札と、入力欄のそばの一文で伝えます。1ページに2か所まで（札と、入力欄のそばの一文）。ほかの場所では書きません。",
  "せりふや案内で画面の部品を名指すときは、画面にある文言そのままにします（「この範囲で切り抜く」「いま使えるツール」など）。画面にない見出しを名指しません。",
  "「〜のきほん」の3つめの段落に、すぐ上の注記と同じことを書きません。",
  "同じ期限や数字は、ツールと「制度のしくみ」で同じ書き方にします（例: 亡くなったことを知った日の翌日から10か月以内）。",
  "相談先は、そのページの内容に合う窓口だけを書きます。",
  "ことばは、使う前に1文で説明します（所得・所得割・インボイスなど）。",
];

export default function DesignPage() {
  return (
    <main className="cm-container">
      <div className="cm-toolhead">
        <span className="cm-eyebrow" data-enter>デザインのきまり</span>
        <h1 data-enter style={{ marginTop: 14, "--i": 1 } as React.CSSProperties}>Commons Design System</h1>
        <p className="cm-lead" data-enter style={{ "--i": 2 } as React.CSSProperties}>
          ひのはらコモンズのすべてのツールは、このデザインシステムでつくります。見た目と操作がそろっていれば、ひとつ使えた人は、ほかのツールも迷わず使えます。静かな画面に、手ごたえのある動き。公共の道具としての信頼感と、使っていて気持ちのいい軽さの両立をめざしています。
        </p>
      </div>

      <section className="cm-ds-block" style={{ paddingTop: 24 }}>
        <h2>ロゴ</h2>
        <p>日野原の「日・野・原」から、朝日がのぼる原っぱ。表示されたとき、朝日が少し弾んでのぼります。</p>
        <div className="cm-ds-panel" style={{ display: "flex", flexWrap: "wrap", gap: 32, alignItems: "center" }}>
          <LogoMark size={96} id="ds1" />
          <LogoMark size={56} id="ds2" />
          <LogoMark size={34} id="ds3" />
          <div className="cm-brand" style={{ pointerEvents: "none" }}>
            <LogoMark id="ds4" />
            <span className="cm-brand__text"><span className="cm-brand__name">ひのはらコモンズ</span><span className="cm-brand__sub">HINOHARA COMMONS</span></span>
          </div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>色</h2>
        <p>深い森の緑と、朝日の黄色。色の面積は小さく保ち、伝えたいところにだけ使います。</p>
        <div className="cm-ds-panel">
          <div className="cm-swatches">
            {colors.map(([name, v, use]) => (
              <div className="cm-swatch" key={v}>
                <i style={{ background: `var(${v})` }} />
                <div><b>{name}</b><code>{v}</code><div style={{ padding: 0, marginTop: 2 }}>{use}</div></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>文字と行間</h2>
        <p>欧文と数字は Inter、和文は Noto Sans JP。本文は17px・行間1.9で、長く読んでも疲れない組み方にします。見出しは字詰め（palt）をかけて引き締め、数字は等幅にして金額が揺れないようにします。</p>
        <div className="cm-ds-panel">
          {types.map(([name, token, spec, cls, sample]) => (
            <div className="cm-type-row" key={name}>
              <div><b style={{ fontSize: 14 }}>{name}</b><br /><code>{token}<br />{spec}</code></div>
              <div className={cls}>{sample}</div>
            </div>
          ))}
          <div className="cm-type-row">
            <div><b style={{ fontSize: 14 }}>数字</b><br /><code>tabular-nums</code></div>
            <div className="cm-num" style={{ fontSize: 26, fontWeight: 700 }}>1,234,567円　9,876,543円</div>
          </div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>余白・角・影</h2>
        <p>余白は4の倍数。角は小さな部品ほど小さく、大きな面ほど丸く。影は重ねて柔らかく、浮かせたいものだけに付けます。</p>
        <div className="cm-ds-panel" style={{ display: "grid", gap: 28 }}>
          <div className="cm-scale">
            {[4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map((n) => (
              <div key={n}><span style={{ width: n, height: n, background: "var(--cm-forest-300)", borderRadius: 3, display: "block" }} />{n}</div>
            ))}
          </div>
          <div className="cm-scale">
            {[["xs", 6], ["sm", 12], ["md", 16], ["lg", 22], ["xl", 32], ["pill", 999]].map(([k, r]) => (
              <div key={k}><span style={{ width: 72, height: 56, border: "1.5px solid var(--cm-forest-500)", background: "var(--cm-forest-50)", borderRadius: Number(r), display: "block" }} />{k}</div>
            ))}
          </div>
          <div className="cm-scale" style={{ gap: 28 }}>
            {[1, 2, 3].map((n) => (
              <div key={n}><span style={{ width: 120, height: 80, background: "#fff", borderRadius: 16, boxShadow: `var(--cm-shadow-${n})`, display: "block" }} />shadow-{n}</div>
            ))}
          </div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>動き</h2>
        <p>動きは飾りではなく、手ごたえです。押したら縮んで弾み、選んだら印が満ち、数字が変わったら小さく跳ねる。動きを減らす設定の人には、動かしません。</p>
        <div className="cm-ds-panel">
          {eases.map(([name, ease, dur, use]) => (
            <div className="cm-ease" key={name} tabIndex={0} style={{ "--ease": `var(${ease})`, "--dur": `var(${dur})` } as React.CSSProperties}>
              <div><b>{name}</b><code>{ease} / {dur}</code><div className="cm-note" style={{ fontSize: 12.5 }}>{use}</div></div>
              <div className="cm-ease__track"><span className="cm-ease__dot" /></div>
            </div>
          ))}
          <p className="cm-note" style={{ marginTop: 10 }}>ふれる（または選ぶ）と動きます。時間: 瞬間120ms・反応200ms・移動320ms・登場640ms・演出1000ms。順番に現れるときは70msずつずらします。</p>
          <div style={{ display: "grid", gap: 28, marginTop: 28 }}>
            <div><b style={{ fontSize: 14.5 }}>数字が変わる</b><div style={{ marginTop: 10 }}><TickDemo /></div></div>
            <div><b style={{ fontSize: 14.5 }}>順番に現れる</b><div style={{ marginTop: 10 }}><RevealDemo /></div></div>
          </div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>ボタン</h2>
        <p>主なボタンは1画面にひとつ。ふれると少し浮き、押すと縮んで弾みます。進むボタンの矢印は、進む方向へ少し動きます。</p>
        <div className="cm-ds-panel" style={{ display: "grid", gap: 16 }}>
          <div className="cm-actions">
            <button type="button" className="cm-btn cm-btn--primary cm-btn--lg">始める<Icon name="arrow" className="cm-btn__arrow" /></button>
            <button type="button" className="cm-btn cm-btn--primary">印刷・PDFで保存</button>
            <button type="button" className="cm-btn"><Icon name="sparkle" />見本を入れる</button>
            <button type="button" className="cm-btn cm-btn--ghost">やめる</button>
          </div>
          <div className="cm-actions">
            <button type="button" className="cm-btn cm-btn--sm"><Icon name="plus" />追加</button>
            <button type="button" className="cm-btn cm-btn--sm cm-btn--danger">削除</button>
            <span className="cm-badge cm-badge--accent"><Icon name="lock" />入力は端末の中だけ</span>
            <span className="cm-badge cm-badge--sun"><Icon name="sparkle" />新しく公開</span>
            <span className="cm-badge">準備中</span>
          </div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>入力</h2>
        <p>入力欄は高さ52px・文字17px。スマートフォンでも押しやすく、拡大されない大きさです。選んでいる欄は、森の緑の柔らかい輪で示します。</p>
        <div className="cm-ds-panel">
          <div className="cm-grid">
            <label className="cm-field">
              <span className="cm-field__label">毎月の手取り</span>
              <span className="cm-input-wrap"><input className="cm-input cm-input--num" inputMode="numeric" defaultValue="300,000" /><span className="cm-input-wrap__unit">円</span></span>
              <span className="cm-field__note">家族の分を合わせた、口座に入る金額</span>
            </label>
            <label className="cm-field">
              <span className="cm-field__label">相手の名前</span>
              <input className="cm-input" placeholder="例 日野原商店" />
              <span className="cm-field__note" />
            </label>
            <label className="cm-field">
              <span className="cm-field__label">税率</span>
              <select className="cm-select" defaultValue="10"><option value="10">10%</option><option value="8">8%（軽減）</option></select>
              <span className="cm-field__note" />
            </label>
            <label className="cm-field">
              <span className="cm-field__label">登録番号</span>
              <input className="cm-input" aria-invalid defaultValue="T123" />
              <span className="cm-field__note cm-field__note--warn">T と数字13桁の形になっていません</span>
            </label>
          </div>
          <div style={{ marginTop: 24 }}><ChoiceDemo /></div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>結果の見せ方</h2>
        <p>まず結論をひとことで。次に大事な数字、最後に内訳。良い・注意・危険は色だけでなく言葉でも伝えます。</p>
        <div className="cm-ds-panel" style={{ display: "grid", gap: 24 }}>
          <div className="cm-verdict cm-verdict--good">
            <div className="cm-verdict__eyebrow">今の家計</div>
            <div className="cm-verdict__title">毎月お金がたまる家計です</div>
            <p className="cm-verdict__desc">このまま続けましょう。</p>
            <div className="cm-stats">
              <div className="cm-stat"><span className="cm-stat__label">毎月の残り</span><span className="cm-stat__value">32,000円</span><span className="cm-stat__sub">手取り − 支出 − 先取り貯蓄</span></div>
              <div className="cm-stat cm-stat--accent"><span className="cm-stat__label">1年でたまるお金</span><span className="cm-stat__value">134万4,000円</span><span className="cm-stat__sub">先取り貯蓄と残りとボーナス</span></div>
            </div>
          </div>
          <div className="cm-callout cm-callout--accent"><div className="cm-callout__title">見直しの効果</div>支出が毎月 <b>15,000円</b> 減ります。1年で <b>18万円</b>、10年で <b>180万円</b> です。</div>
          <div className="cm-callout cm-callout--warn"><div className="cm-callout__title"><Icon name="info" />目安より多め</div>通信費が手取りの5%を超えています。</div>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>文章</h2>
        <p>画面に書く文章は、次の点をそろえます。</p>
        <div className="cm-ds-panel">
          <ul style={{ margin: 0, paddingLeft: "1.2em", display: "grid", gap: 8 }}>
            {TEXT_RULES.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>
      </section>

      <section className="cm-ds-block">
        <h2>アイコン</h2>
        <p>24pxの格子、線の太さ1.75、角と端は丸。絵文字は使わず、意味はすべてこのアイコンで表します。足りないものは、同じきまりで描き足します。</p>
        <div className="cm-ds-panel">
          <div className="cm-icons">
            {ICON_NAMES.map((n) => (
              <div key={n}><Icon name={n} />{n}</div>
            ))}
          </div>
          <div className="cm-actions" style={{ marginTop: 20 }}>
            {(["money", "work", "life", "safe"] as const).map((t, i) => (
              <span key={t} className={`cm-icon-tile cm-tone-${t}`}><Icon name={(["wallet", "invoice", "growth", "shield"] as const)[i]} /></span>
            ))}
            <span className="cm-note">ツールの種類ごとの台の色（お金・しごと・くらし・そなえ）</span>
          </div>
        </div>
      </section>
    </main>
  );
}
