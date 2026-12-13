import type { Metadata } from "next";
import Icon, { type IconName } from "@/components/commons/Icon";
import { ToolHead, Credit } from "@/components/commons/ToolParts";
import { commonsTool } from "@/lib/commons";
import { ADVISOR, advisorTool } from "@/lib/advisor";
import Talk from "@/components/commons/Talk";

const tool = commonsTool("lifeplan");
const src = advisorTool("lifeplan");

export const metadata: Metadata = {
  title: "ライフプラン試算（無料・登録不要）",
  description:
    "収入・住まい・子育て・老後までのお金の見通しを、無料・登録不要で試算できるシミュレーターのご案内です。日野原市 公共SaaS推進顧問の HINOHARAHIRO が公開しているシミュレーターを、市の無料ウェブツールとしてご案内しています。",
  alternates: { canonical: "/commons/lifeplan" },
};

const features = [
  { title: "ひとことで結論", body: "「95歳までお金は足りそう」のように、最初に結論を出します。金額は「1億3,000万円」のように億・万で表示します。" },
  { title: "少しの入力から", body: "まずは数項目だけで試算できます。詳しく入れたい所だけ「くわしく設定」で広げられます。" },
  { title: "年ごとの資産の推移", body: "年齢ごとの収入・支出・貯金と投資の残高を、グラフと年表で確かめられます。" },
  { title: "住宅ローン・教育費", body: "変動金利・固定金利の比較や、公立・私立の進路ごとの教育費の目安を入れられます。" },
  { title: "プランをくらべる", body: "「車を手放したら」「住み替えたら」など、複数のプランを重ねてくらべられます。" },
  { title: "Excelに書き出し", body: "結果は Excel ファイルで保存でき、ご家族やファイナンシャルプランナーへの相談にも使えます。" },
];

const FEATURE_ICONS: IconName[] = ["chat", "bolt", "growth", "book", "layers", "print"];

export default function LifeplanPage() {
  const host = src.url.replace(/^https:\/\//, "").replace(/\/$/, "");
  return (
    <main className="cm-container">
      <ToolHead
        tool={tool}
        lead={<>これからの収入・住まい・子育て・老後までのお金の流れを、年ごとの資産の推移で確かめられます。名前もメールアドレスも聞かず、入力も結果もお使いの端末の中にだけ残ります。</>}
      />
      <div className="cm-actions" data-reveal>
        <a className="cm-btn cm-btn--primary cm-btn--lg" href={src.url} target="_blank" rel="noopener noreferrer">
          ライフプラン試算を始める<Icon name="external" />
        </a>
        <span className="cm-note">HINOHARAHIRO のサイトが新しいタブで開きます（登録は要りません）</span>
      </div>

      <Talk id="lifeplan" />

      <section className="cm-section" style={{ paddingTop: 72 }}>
        <div className="cm-section__head" data-reveal>
          <span className="cm-eyebrow">主な機能</span>
          <h2 className="cm-h2">できること</h2>
        </div>
        <div className="cm-cards">
          {features.map((f, i) => (
            <div key={f.title} data-reveal style={{ "--i": i } as React.CSSProperties}>
              <span className="cm-icon-tile cm-icon-tile--sm cm-tone-life"><Icon name={FEATURE_ICONS[i]} /></span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cm-section" style={{ paddingTop: 72 }}>
        <div className="cm-card" data-reveal>
          <div className="cm-card__head"><h2 className="cm-card__title">このツールについて</h2></div>
          <div className="cm-card__body">
            <p className="cm-muted" style={{ fontSize: 15.5 }}>
              市の無料ウェブツールのひとつとして、{ADVISOR.title}の <a href={ADVISOR.url} target="_blank" rel="noopener noreferrer">{ADVISOR.name}</a> が公開しているシミュレーターをご案内しています。市では複製を作らず、HINOHARAHIRO のサイトで公開されているものをそのままご案内しています。
            </p>
            <dl className="cm-kv">
              <dt>公開している人</dt><dd>{ADVISOR.name}（{ADVISOR.title}）</dd>
              <dt>開く場所</dt><dd><a href={src.url} target="_blank" rel="noopener noreferrer">{host}</a></dd>
              <dt>料金・登録</dt><dd>無料・登録不要</dd>
              <dt>入力した内容</dt><dd>お使いの端末のブラウザの中だけに保存され、市にも HINOHARAHIRO にも送られません。送られるのは、使った人数を数えるための「1人ふえた」という合図だけです。</dd>
            </dl>
            <p className="cm-note" style={{ marginTop: 16 }}>
              試算の結果は一般的な目安にもとづく概算で、将来を保証するものではありません。保険や投資の判断に迷うときは、専門家にご相談ください。
            </p>
          </div>
        </div>
        <Credit tool={tool} updated={ADVISOR.appointedJa} />
      </section>
    </main>
  );
}
