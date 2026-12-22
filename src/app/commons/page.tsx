import type { Metadata } from "next";
import Link from "next/link";
import Icon, { type IconName } from "@/components/commons/Icon";
import Talk from "@/components/commons/Talk";
import ToolCard from "@/components/commons/ToolCard";
import { GUIDES, guidePath } from "@/lib/commons-guides";
import { COMMONS, UPCOMING, categoryPath, toolsIn, visibleCategories } from "@/lib/commons";
import { ADVISOR } from "@/lib/advisor";

export const metadata: Metadata = {
  title: { absolute: `${COMMONS.name}｜${COMMONS.tagline}` },
  description: `${COMMONS.name}（${COMMONS.nameKanji}）は、${COMMONS.description}`,
  alternates: { canonical: "/commons" },
};

// 名前で探したときに、このページが「ひのはらコモンズ」そのものだと Google に伝える（別名に漢字の書き方と英語名）
const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${COMMONS.origin}${COMMONS.base}#page`,
  url: `${COMMONS.origin}${COMMONS.base}`,
  name: COMMONS.name,
  alternateName: [COMMONS.nameKanji, COMMONS.nameEn],
  description: COMMONS.description,
  inLanguage: "ja",
  isPartOf: { "@type": "WebSite", name: "日野原市", url: COMMONS.origin },
  publisher: { "@type": "GovernmentOrganization", name: "日野原市", url: COMMONS.origin },
};

const promises: { icon: IconName; tone: string; title: string; body: string }[] = [
  { icon: "tag", tone: "life", title: "無料です", body: "使うのにお金はかかりません。広告や、商品・サービスのご案内も載せていません。" },
  { icon: "bolt", tone: "work", title: "登録は要りません", body: "お名前やメールアドレスの入力は要りません。ページを開けば、そのまま使えます。" },
  { icon: "lock", tone: "money", title: "入力した内容は市に届きません", body: "入力した金額などは、お使いの端末の中にだけ保存されます。市が内容を見ることはありません。" },
  { icon: "hall", tone: "safe", title: "くわしいことは窓口へ", body: "計算の結果は目安です。ご自身の場合にどうなるかは、市役所や税務署などの窓口でご相談ください。" },
];

const ideas = [
  { title: "自分の年収や家族の場合を知りたいときに", body: "計算のしかたを読んでも、自分の場合の額は出しにくいものです。年収や家族の人数を入れると、ご自身の場合の目安がわかります。" },
  { title: "窓口に行く前の準備に", body: "税務署や市役所に相談に行く前に、おおよその額をつかんでおくと、聞きたいことがはっきりします。家計の見直しシートなどは、印刷して窓口に持っていけます。" },
  { title: "年末調整や確定申告の前に", body: "年末調整、ふるさと納税、確定申告の前など、毎年の手続きの前にお使いください。計算は、その年の税制にもとづいています（年度はツールごとに書いています）。" },
];

const steps: { icon: IconName; title: string; body: string }[] = [
  { icon: "layers", title: "同じ形でつくる", body: "どのツールも、入力欄やボタンの形をそろえています。ひとつ使えば、ほかのツールも同じように使えます。" },
  { icon: "gauge", title: "計算を確かめる", body: "国税庁などが公表している計算のきまりに沿って、計算の結果を確かめています。スマートフォンでの表示や印刷も、公開の前に確認しています。" },
  { icon: "eye", title: "監修を受けて公開する", body: `${ADVISOR.title}の ${ADVISOR.name} の監修を受け、市が内容を確認してから公開しています。` },
];

export default function CommonsHome() {
  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <section className="cm-hero">
        <div className="cm-hero__glow" aria-hidden="true" />
        <div className="cm-container cm-hero__grid">
          <div>
            <span className="cm-eyebrow" data-enter style={{ "--i": 0 } as React.CSSProperties}>日野原市の無料ウェブツール</span>
            <h1 className="cm-display" data-enter style={{ "--i": 1 } as React.CSSProperties}>
              お金の計算を、<br />市がお手伝いします。
            </h1>
            <p className="cm-lead" data-enter style={{ "--i": 2 } as React.CSSProperties}>
              手取りはいくらになるか、ふるさと納税はいくらまでできるか、相続税はかかるのか。ご自宅で目安を確かめられるよう、日野原市がウェブのツールを用意しました。申請に出す写真やPDFをととのえるツールもあります。市外の方もお使いいただけます。
            </p>
            <div className="cm-actions" data-enter style={{ "--i": 3 } as React.CSSProperties}>
              <a className="cm-btn cm-btn--primary cm-btn--lg" href="#tools">ツールを選ぶ<Icon name="arrow" className="cm-btn__arrow" /></a>
              <a className="cm-btn cm-btn--lg cm-btn--ghost" href="#about">このページについて</a>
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
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-life"><Icon name="growth" /></span>
              <span>ファイナンシャルプラン試算<small>95歳までの見通し</small></span>
            </div>
            <div className="cm-float" style={{ right: "0%", top: "42%", "--d": "-2s" } as React.CSSProperties}>
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-money"><Icon name="coin" /></span>
              <span>手取り計算<small>年収500万円 → 手取り 約393万円</small></span>
            </div>
            <div className="cm-float" style={{ left: "4%", bottom: "6%", "--d": "-4s" } as React.CSSProperties}>
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-money"><Icon name="gift" /></span>
              <span>ふるさと納税の上限<small>実質2,000円で済む額</small></span>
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

        <Talk id="home" title="はじめての方へ" />

        <section className="cm-section" id="tools" style={{ scrollMarginTop: 64 }}>
          <div className="cm-section__head" data-reveal>
            <span className="cm-eyebrow">ツール一覧</span>
            <h2 className="cm-h2">いま使えるツール</h2>
            <p className="cm-lead">市民のみなさんの暮らしと仕事に役立つよう、市が用意しています。結果は目安としてお使いください。</p>
          </div>
          {visibleCategories().map((c) => {
            const soon = UPCOMING.filter((u) => u.category === c.slug).length;
            return (
              <div className="cm-toolgroup" key={c.slug} id={`cat-${c.slug}`}>
                <div className="cm-toolgroup__head" data-reveal>
                  <span className={`cm-icon-tile cm-icon-tile--sm cm-tone-${c.tone}`}><Icon name={c.icon} /></span>
                  <h3>{c.title}</h3>
                  {soon > 0 && <Link href={categoryPath(c.slug)} className="cm-toolgroup__more">準備中のツールを見る<Icon name="arrow" /></Link>}
                </div>
                <div className="cm-tools">
                  {toolsIn(c.slug).map((t, i) => <ToolCard key={t.slug} t={t} i={i} />)}
                </div>
              </div>
            );
          })}
        </section>

        <section className="cm-section" id="shikumi" style={{ scrollMarginTop: 64 }}>
          <div className="cm-section__head" data-reveal>
            <span className="cm-eyebrow">制度を知る</span>
            <h2 className="cm-h2">制度のしくみ</h2>
            <p className="cm-lead">計算の前に、そもそもどういう決まりなのかを知りたい方へ。ことばを1つずつ説明しながら、順を追ってまとめています。</p>
          </div>
          <ul className="cm-guide-list" data-reveal>
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <Link href={guidePath(g.slug)}>
                  <span className={`cm-icon-tile cm-tone-${g.tone}`}><Icon name={g.icon} /></span>
                  <span className="cm-guide-list__text"><b>{g.title}</b><small>{g.desc}</small></span>
                  <Icon name="arrow" className="cm-related__go" />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="cm-section" id="about" style={{ scrollMarginTop: 64 }}>
          <div className="cm-band" data-reveal>
            <span className="cm-eyebrow">このページについて</span>
            <h2 className="cm-h2" style={{ marginTop: 12, maxWidth: "18em" }}>こんなときにお使いください</h2>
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
            <span className="cm-eyebrow">公開までの手順</span>
            <h2 className="cm-h2">公開する前に確かめていること</h2>
            <p className="cm-lead">どのツールも、次の3つの手順を経てから公開しています。</p>
          </div>
          <div className="cm-steps">
            {steps.map((s, i) => (
              <div className="cm-step" key={s.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span className="cm-icon-tile cm-icon-tile--sm"><Icon name={s.icon} /></span>
                  <span className="cm-band__num" style={{ color: "var(--cm-ink-3)" }}>手順{i + 1}</span>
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
