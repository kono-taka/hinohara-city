import type { Metadata } from "next";
import { GuideFoot, GuideHead, GuideSection, GuideTable, ToolCta } from "@/components/commons/Guide";
import { commonsGuide, guidePath, man } from "@/lib/commons-guides";
import { computeSouzoku } from "@/lib/souzoku";

const guide = commonsGuide("souzoku");

export const metadata: Metadata = {
  title: "相続税のしくみ（基礎控除・法定相続人・計算の流れ・遺産額別の早見表）",
  description: guide.desc,
  keywords: guide.keywords,
  alternates: { canonical: guidePath(guide.slug) },
  openGraph: { title: `${guide.title}｜ひのはらコモンズ`, description: guide.desc, url: guidePath(guide.slug), type: "article" },
};

const sections = [
  { id: "nani", title: "相続税とは" },
  { id: "sozokunin", title: "だれが相続人になるか" },
  { id: "kiso", title: "かかるかどうかの分かれ目（基礎控除）" },
  { id: "keisan", title: "税額の出し方" },
  { id: "haigusha", title: "配偶者の特例" },
  { id: "hyou", title: "遺産額ごとの税額の目安" },
  { id: "kigen", title: "申告と納める期限" },
];

const kisoRows = [1, 2, 3, 4, 5].map((n) => [`${n}人`, man(30_000_000 + 6_000_000 * n, 0)]);

const heirs = [
  { spouse: true, children: 1, parents: 0, siblings: 0 },
  { spouse: true, children: 2, parents: 0, siblings: 0 },
  { spouse: false, children: 1, parents: 0, siblings: 0 },
  { spouse: false, children: 2, parents: 0, siblings: 0 },
];
const taxRows = [5_000, 8_000, 10_000, 20_000, 30_000].map((m) => [
  m >= 10_000 ? `${m / 10_000}億円` : `${m.toLocaleString("ja-JP")}万円`,
  ...heirs.map((h) => man(computeSouzoku(m * 10_000, 0, 0, h).payable)),
]);

const rateRows: (string | number)[][] = [
  ["1,000万円以下", "10%", "―"],
  ["3,000万円以下", "15%", "50万円"],
  ["5,000万円以下", "20%", "200万円"],
  ["1億円以下", "30%", "700万円"],
  ["2億円以下", "40%", "1,700万円"],
  ["3億円以下", "45%", "2,700万円"],
  ["6億円以下", "50%", "4,200万円"],
  ["6億円超", "55%", "7,200万円"],
];

const faqs = [
  { q: "相続税がかかるかどうかは、どう確かめればよいですか？", a: "亡くなった方の財産の合計（借金や葬式費用を引いたあと）が、基礎控除（3,000万円＋600万円×法定相続人の数）以下なら、相続税はかからず、申告も要りません。" },
  { q: "生命保険金にも相続税がかかりますか？", a: "亡くなった方が保険料を払っていた生命保険金は、相続税の対象になります。ただし「500万円×法定相続人の数」までは非課税です。" },
  { q: "自宅の土地はどう計算しますか？", a: "亡くなった方が住んでいた土地を配偶者や同居の家族が受け継ぐ場合、330平方メートルまでは評価額を80%減らせる特例（小規模宅地等の特例）があります。使うには申告が要ります。" },
  { q: "配偶者がすべて相続すれば、相続税はかかりませんか？", a: "配偶者の特例により、1億6,000万円までか、法定相続分までなら、配偶者に相続税はかかりません。ただし、配偶者が亡くなったときの相続（二次相続）では、この特例がなく、子の税金が重くなることがあります。" },
  { q: "相続税の申告はいつまでですか？", a: "亡くなったことを知った日の翌日から10か月以内に、亡くなった方の住所地の税務署に申告し、納めます。特例を使って税額が0円になる場合も、申告は必要です。" },
  { q: "兄弟姉妹が相続すると税金が高くなるのはなぜですか？", a: "配偶者・子・親以外の人（兄弟姉妹や、孫を養子にした場合など）が相続すると、税額が2割増しになる決まりがあるためです。" },
];

export default function Page() {
  return (
    <main className="cm-container cm-guide">
      <GuideHead
        guide={guide}
        sections={sections}
        lead={<>家族が亡くなったとき、相続税がかかるのかを気にされる方は多くいます。実際には、かからない家庭のほうが多い税金です。かかるかどうかの分かれ目と、かかる場合の計算の流れを、1つずつ説明します。</>}
      />

      <GuideSection id="nani" title="相続税とは">
        <p>相続税は、亡くなった方の財産を受け継いだときにかかる国の税金です。財産には、預貯金・土地・建物・株式などのほか、亡くなった方が保険料を払っていた生命保険金も含まれます。</p>
        <p>借金やお葬式の費用は、財産から差し引けます。</p>
      </GuideSection>

      <GuideSection id="sozokunin" title="だれが相続人になるか">
        <p>法律で決まっている相続人を「法定相続人」といいます。配偶者は、いつも相続人になります。配偶者のほかは、次の順番で、先の順番の人がいれば後の順番の人は相続人になりません。</p>
        <ol>
          <li><b>子</b>（子が先に亡くなっていれば孫）</li>
          <li><b>親</b>（子も孫もいないとき）</li>
          <li><b>兄弟姉妹</b>（子も親もいないとき）</li>
        </ol>
        <p>それぞれがどれだけ受け継ぐかの目安も、法律で決まっています（法定相続分）。配偶者と子なら半分ずつ、配偶者と親なら3分の2と3分の1、配偶者と兄弟姉妹なら4分の3と4分の1です。同じ順番の人が何人かいれば、その分を人数で分けます。</p>
      </GuideSection>

      <GuideSection id="kiso" title="かかるかどうかの分かれ目（基礎控除）">
        <p>財産の合計から、次の額を差し引けます。これを「基礎控除」といいます。財産の合計がこの額以下なら、相続税はかからず、申告も要りません。</p>
        <p className="cm-formula">3,000万円 ＋ 600万円 × 法定相続人の数</p>
        <GuideTable caption="法定相続人の数ごとの基礎控除" head={["法定相続人", "基礎控除"]} rows={kisoRows} />
      </GuideSection>

      <GuideSection id="keisan" title="税額の出し方">
        <p>財産の合計が基礎控除をこえたときは、こえた分に税金がかかります。計算は次の順番です。</p>
        <ol>
          <li>こえた分を、法定相続分どおりに分けたと仮にして、1人ずつの額を出します。</li>
          <li>1人ずつの額に、額に応じた税率（10%〜55%）をかけます。</li>
          <li>全員の分を足したものが、家族全体の相続税の総額です。</li>
          <li>総額を、実際に受け継いだ割合で分けて、1人ずつの税額にします。</li>
        </ol>
        <details className="cm-guide-more">
          <summary>くわしい税率の表を見る</summary>
          <GuideTable caption="相続税の速算表（1人ずつの額 × 税率 − 差し引く額）" head={["1人ずつの額", "税率", "差し引く額"]} rows={rateRows} />
        </details>
      </GuideSection>

      <GuideSection id="haigusha" title="配偶者の特例">
        <p>配偶者が受け継いだ財産は、<b>1億6,000万円まで</b>か、<b>法定相続分まで</b>のどちらか多い額までは、相続税がかかりません（配偶者の税額軽減）。この特例を使うには、税額が0円になる場合も申告が要ります。</p>
      </GuideSection>

      <GuideSection id="hyou" title="遺産額ごとの税額の目安">
        <p>法定相続分どおりに分け、配偶者の特例を使った場合の、家族全体で納める相続税の目安です。</p>
        <GuideTable
          caption="遺産額ごとの相続税の目安（家族全体で納める額）"
          head={["遺産額", "配偶者と子1人", "配偶者と子2人", "子1人", "子2人"]}
          rows={taxRows}
          note={<>遺産額は、借金や葬式費用を引き、生命保険金の非課税分を引いたあとの額です。土地の特例（小規模宅地等の特例）などは入っていません。</>}
        />
        <ToolCta slug="souzoku" text="財産の合計と家族を入れて、相続税の目安と、だれがどれだけ受け継ぐかを確かめられます。" />
      </GuideSection>

      <GuideSection id="kigen" title="申告と納める期限">
        <p>相続税がかかる場合は、亡くなったことを知った日の翌日から<b>10か月以内</b>に、亡くなった方の住所地の税務署に申告し、納めます。</p>
        <p>財産の調べや分け方の話し合いには時間がかかります。かかりそうだとわかったら、早めに税務署や税理士にご相談ください。</p>
      </GuideSection>

      <GuideFoot
        guide={guide}
        faqs={faqs}
        consult="税務署や、税理士などの専門家"
        sources={[
          { label: "国税庁 タックスアンサー No.4102 相続税がかかる場合", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4102.htm" },
          { label: "国税庁 タックスアンサー No.4152 相続税の計算", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4152.htm" },
          { label: "国税庁 タックスアンサー No.4155 相続税の税率", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/sozoku/4155.htm" },
        ]}
      />
    </main>
  );
}
