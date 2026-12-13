import type { Metadata } from "next";
import Link from "next/link";
import Icon, { type IconName } from "@/components/commons/Icon";
import { COMMONS, TOOLS, UPCOMING, type CommonsTool } from "@/lib/commons";
import { ADVISOR } from "@/lib/advisor";

export const metadata: Metadata = {
  title: { absolute: `${COMMONS.name}｜${COMMONS.tagline}` },
  alternates: { canonical: "/commons" },
};

const promises: { icon: IconName; tone: string; title: string; body: string }[] = [
  { icon: "tag", tone: "life", title: "無料で使える", body: "広告も、有料プランへの誘いもありません。だれでも無料で使えます。" },
  { icon: "bolt", tone: "work", title: "登録なしで、すぐ", body: "名前もメールアドレスも聞きません。ページを開いたら、そのまま使えます。" },
  { icon: "lock", tone: "money", title: "入力は端末の中だけ", body: "入れた内容は市に送られず、あなたの端末のブラウザの中にだけ保存されます。" },
  { icon: "hall", tone: "safe", title: "安心して使えるように", body: "日野原市がつくり、公開の前に確かめています。使いやすくなるよう、少しずつ直していきます。" },
];

const ideas = [
  { title: "ソフトウェアは、安くなった。", body: "AIの進歩で、便利なソフトウェアはだれでもつくれる時代になりました。でも、自分でつくる人はまだ多くありません。多くの人は、安くて信頼できる「既製品」を使い続けます。" },
  { title: "だから、公共がつくる。", body: "図書館が本を、公共のジムが運動の場をみんなに開いてきたように、暮らしに必要な道具も、市がていねいにつくって、だれにでも開きます。" },
  { title: "古くならない道具を。", body: "家計、書類づくり、お金の見通し。流行を追わなくても、ずっと役に立つ道具だけを選んで、ていねいに育てていきます。" },
];

const steps: { icon: IconName; title: string; body: string }[] = [
  { icon: "layers", title: "型でつくる", body: "すべてのツールを同じデザインシステムでつくります。見た目と操作がそろっているので、ひとつ使えば、ほかも迷わず使えます。" },
  { icon: "gauge", title: "自動で確かめる", body: "計算のきまりはテストで確かめ、スマートフォンでの表示や印刷も、公開の前に毎回チェックします。" },
  { icon: "eye", title: "人が見て、公開する", body: `最後は人の目で確かめます。公共SaaS推進顧問の ${ADVISOR.name} が監修し、市が公開を判断します。` },
];

function ToolCard({ t, i }: { t: CommonsTool; i: number }) {
  const external = t.maker === "advisor";
  return (
    <Link href={`/commons/${t.slug}`} className="cm-toolcard" data-reveal style={{ "--i": i } as React.CSSProperties}>
      <div className="cm-toolcard__top">
        <span className={`cm-icon-tile cm-tone-${t.tone}`}><Icon name={t.icon} /></span>
        {t.isNew && <span className="cm-badge cm-badge--sun"><Icon name="sparkle" />NEW</span>}
        {external && <span className="cm-badge">顧問のツール</span>}
      </div>
      <div>
        <div className="cm-toolcard__title">{t.title}</div>
        <p className="cm-toolcard__catch">{t.catch}</p>
      </div>
      <p className="cm-toolcard__desc">{t.desc}</p>
      <div className="cm-toolcard__foot">
        <span>{t.who}</span>
        <span className="cm-toolcard__go">使う<Icon name="arrow" /></span>
      </div>
    </Link>
  );
}

export default function CommonsHome() {
  return (
    <main>
      <section className="cm-hero">
        <div className="cm-hero__glow" aria-hidden="true" />
        <div className="cm-container cm-hero__grid">
          <div>
            <span className="cm-eyebrow" data-enter style={{ "--i": 0 } as React.CSSProperties}>日野原市の公共SaaS</span>
            <h1 className="cm-display" data-enter style={{ "--i": 1 } as React.CSSProperties}>
              暮らしの道具を、<br />みんなのものに。
            </h1>
            <p className="cm-lead" data-enter style={{ "--i": 2 } as React.CSSProperties}>
              ひのはらコモンズは、日野原市がつくって公開している無料のウェブツール集です。図書館の本のように、だれでも、登録なしで、安心して使えます。
            </p>
            <div className="cm-actions" data-enter style={{ "--i": 3 } as React.CSSProperties}>
              <a className="cm-btn cm-btn--primary cm-btn--lg" href="#tools">ツールを見る<Icon name="arrow" className="cm-btn__arrow" /></a>
              <a className="cm-btn cm-btn--lg cm-btn--ghost" href="#about">考え方</a>
            </div>
          </div>
          <div className="cm-stage" aria-hidden="true">
            <div className="cm-stage__scene">
              <svg viewBox="0 0 400 360" preserveAspectRatio="xMidYMax slice">
                <defs>
                  <radialGradient id="cm-hero-sun" cx="50%" cy="38%" r="60%">
                    <stop offset="0" stopColor="#ffd98c" />
                    <stop offset="1" stopColor="#f4a62a" />
                  </radialGradient>
                  <linearGradient id="cm-hero-h1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#23917a" /><stop offset="1" stopColor="#167060" /></linearGradient>
                  <linearGradient id="cm-hero-h2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#167060" /><stop offset="1" stopColor="#0d4436" /></linearGradient>
                  <linearGradient id="cm-hero-h3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#a6d8c7" /><stop offset="1" stopColor="#7fc0ab" /></linearGradient>
                </defs>
                <circle className="cm-stage__ring" cx="200" cy="168" r="86" fill="none" stroke="#f4a62a" strokeWidth="1.5" />
                <circle className="cm-stage__sun" cx="200" cy="168" r="60" fill="url(#cm-hero-sun)" />
                <path d="M0 236 C70 206 130 200 196 222 S330 246 400 208 V360 H0Z" fill="url(#cm-hero-h1)" />
                <path d="M0 280 C84 248 160 246 236 268 S352 286 400 262 V360 H0Z" fill="url(#cm-hero-h2)" />
                <path d="M0 318 C92 296 176 300 256 314 S360 322 400 306 V360 H0Z" fill="url(#cm-hero-h3)" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1.5" />
              </svg>
            </div>
            <div className="cm-float" style={{ left: "0%", top: "12%", "--d": "0s" } as React.CSSProperties}>
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-money"><Icon name="wallet" /></span>
              <span>家計の見直しシート<small>毎月の残り +15,000円</small></span>
            </div>
            <div className="cm-float" style={{ right: "0%", top: "42%", "--d": "-2s" } as React.CSSProperties}>
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-work"><Icon name="invoice" /></span>
              <span>請求書・見積書メーカー<small>インボイス対応</small></span>
            </div>
            <div className="cm-float" style={{ left: "4%", bottom: "6%", "--d": "-4s" } as React.CSSProperties}>
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-life"><Icon name="growth" /></span>
              <span>ライフプラン試算<small>95歳までの見通し</small></span>
            </div>
          </div>
        </div>
      </section>

      <div className="cm-container">
        <section className="cm-promises" aria-label="ひのはらコモンズの特長" data-reveal>
          {promises.map((p) => (
            <div className="cm-promise" key={p.title}>
              <span className={`cm-icon-tile cm-icon-tile--sm cm-tone-${p.tone}`}><Icon name={p.icon} /></span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </div>
          ))}
        </section>

        <section className="cm-section" id="tools" style={{ scrollMarginTop: 64 }}>
          <div className="cm-section__head" data-reveal>
            <span className="cm-eyebrow">TOOLS</span>
            <h2 className="cm-h2">いま使えるツール</h2>
            <p className="cm-lead">日野原市民の暮らしと仕事のためにつくりました。市外の方も、どなたでも無料でお使いいただけます。</p>
          </div>
          <div className="cm-tools">
            {TOOLS.map((t, i) => <ToolCard key={t.slug} t={t} i={i} />)}
          </div>
          <div className="cm-soon-title" data-reveal>これからつくるもの</div>
          <div className="cm-soon" data-reveal>
            {UPCOMING.map((u) => (
              <div key={u.title}>
                <span className={`cm-icon-tile cm-icon-tile--sm cm-tone-${u.tone}`}><Icon name={u.icon} /></span>
                <div><b>{u.title}</b><p>{u.desc}</p></div>
              </div>
            ))}
          </div>
        </section>

        <section className="cm-section" id="about" style={{ scrollMarginTop: 64 }}>
          <div className="cm-band" data-reveal>
            <span className="cm-eyebrow">WHY</span>
            <h2 className="cm-h2" style={{ marginTop: 12, maxWidth: "18em" }}>なぜ、市がソフトウェアをつくるのか。</h2>
            <div className="cm-band__cols">
              {ideas.map((d, i) => (
                <div key={d.title}>
                  <div className="cm-band__num">{String(i + 1).padStart(2, "0")}</div>
                  <h3 style={{ marginTop: 8 }}>{d.title}</h3>
                  <p>{d.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="cm-section">
          <div className="cm-section__head" data-reveal>
            <span className="cm-eyebrow">QUALITY</span>
            <h2 className="cm-h2">信頼できる道具の、つくり方。</h2>
            <p className="cm-lead">公開するすべてのツールは、同じ3つの段階を通ります。</p>
          </div>
          <div className="cm-steps">
            {steps.map((s, i) => (
              <div className="cm-step" key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className="cm-icon-tile cm-icon-tile--sm"><Icon name={s.icon} /></span>
                  <span className="cm-band__num" style={{ color: "var(--cm-ink-3)" }}>STEP {i + 1}</span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
          <p className="cm-note" style={{ marginTop: 24 }} data-reveal>
            運営：日野原市 {COMMONS.department}　監修：<a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a>（{ADVISOR.title}）
          </p>
        </section>
      </div>
    </main>
  );
}
