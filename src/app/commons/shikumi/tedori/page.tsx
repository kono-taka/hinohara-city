import type { Metadata } from "next";
import { GuideFoot, GuideHead, GuideSection, GuideTable, ToolCta } from "@/components/commons/Guide";
import { Flow } from "@/components/commons/Basics";
import { FlowDown, Timeline, Waterfall } from "@/components/commons/Zukai";
import { commonsGuide, guidePath, man } from "@/lib/commons-guides";
import { computeTax } from "@/lib/tax";

const guide = commonsGuide("tedori");

export const metadata: Metadata = {
  title: "手取りとは？給料から引かれるお金のしくみ（令和8年・年収別の早見表つき）",
  description: guide.desc,
  keywords: guide.keywords,
  alternates: { canonical: guidePath(guide.slug) },
  openGraph: { title: `${guide.title}｜ひのはらコモンズ`, description: guide.desc, url: guidePath(guide.slug), type: "article" },
};

const sections = [
  { id: "gaku", title: "額面と手取り" },
  { id: "hoken", title: "社会保険料" },
  { id: "shotoku", title: "所得税" },
  { id: "jumin", title: "住民税" },
  { id: "hyou", title: "年収ごとの手取りの目安" },
  { id: "kabe", title: "所得税がかかりはじめる年収（178万円）" },
  { id: "jiei", title: "自営業・フリーランスの場合" },
];

const rows = [150, 200, 300, 400, 500, 600, 700, 800, 1000].map((m) => {
  const t = computeTax(m * 10_000);
  return [`${m}万円`, man(t.takeHome), `${Math.round((t.takeHome / t.income) * 100)}%`, man(t.social), man(t.incomeTax), man(t.residentTax)];
});

const ex = computeTax(4_000_000);
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const afterSd = ex.income - ex.salaryDeduction;

const faqs = [
  { q: "手取りは年収の何割くらいですか？", a: "会社員で独身の場合、年収300万円で約8割、500万円で約8割弱、1,000万円で約7割強が目安です。年収が上がるほど所得税の税率が上がるので、手取りの割合は下がります。" },
  { q: "1年目と2年目で手取りが変わるのはなぜですか？", a: "住民税は前の年の所得をもとに、翌年の6月から払います。働きはじめた年は前の年の所得がないので住民税がかからず、2年目の6月から住民税が引かれはじめます。" },
  { q: "40歳になると手取りが減るのはなぜですか？", a: "40歳から64歳までの人は、健康保険料に介護保険料が加わるためです。年収の1%弱が目安です。" },
  { q: "令和8年から何が変わりましたか？", a: "所得税の基礎控除と給与所得控除が引き上げられました。会社員で独身の場合、所得税がかかりはじめる年収は、令和6年までの103万円から、令和8年は178万円になっています（基礎控除が最大の額になる人の場合）。" },
  { q: "所得税の税率は何%ですか？", a: "課税される所得に応じて5%から45%の7段階です。所得が多いほど、多い部分に高い税率がかかります（累進課税）。さらに、所得税の2.1%の復興特別所得税が加わります。" },
  { q: "年収400万円の住民税177,900円は、どう計算していますか？", a: "給与所得控除を引いた残りから、社会保険料と住民税の基礎控除（43万円。所得税の基礎控除とは額が違います）を引き、その10%から調整控除という少しの額（この例では2,500円）を差し引きます。これに、均等割など1人あたり定額の6,000円を足しています。" },
  { q: "住民税の10%の内訳は？", a: "市区町村民税6%と都道府県民税4%です。これに、所得にかかわらずかかる均等割など（年6,000円程度）が加わります。" },
  { q: "ボーナスからも引かれますか？", a: "はい。ボーナスからも社会保険料と所得税が引かれます。住民税は毎月の給料からまとめて引かれる（特別徴収）ため、ボーナスからは引かれません。" },
  { q: "自営業の手取りはどう考えればよいですか？", a: "売上から経費を引いた「もうけ」から、国民健康保険料・国民年金保険料・所得税・住民税（事業によっては個人事業税）を引いた残りが、手元に残るお金です。会社員と違って自分で確定申告をして納めます。青色申告をしている方は最大65万円の控除があり、国民年金保険料は月17,920円（令和8年度）です。もうけが多い場合は個人事業税もかかります。" },
];

export default function Page() {
  return (
    <main className="cm-container cm-guide">
      <GuideHead
        guide={guide}
        sections={sections}
        lead={<>給料の明細を見ると、支給額からいろいろなお金が引かれています。何が、なぜ、どれくらい引かれるのかを、1つずつ説明します。会社員の方を中心に、最後に自営業の方の場合も説明します。</>}
      />

      <GuideSection id="gaku" title="額面と手取り">
        <p>会社が払う給料の合計を「額面（がくめん）」といいます。求人の「年収400万円」や、源泉徴収票の「支払金額」は、この額面です。</p>
        <p>額面から、社会保険料と税金を引いたあとに、実際に口座に振り込まれるお金を「手取り」といいます。</p>
        <Flow items={[{ label: "額面" }, { label: "引かれるお金" }, { label: "手取り", strong: true }]} />
        <p>引かれるお金は、大きく分けて3つです。ここから順に見ていきます。</p>
      </GuideSection>

      <GuideSection id="hoken" title="社会保険料">
        <p>いちばん大きく引かれるのが、社会保険料です。病気やけが、老後にそなえて、会社と働く人が半分ずつ出しあう保険料です。</p>
        <ul>
          <li><b>健康保険料</b>：病院で払うお金が3割で済むのは、この保険のおかげです。額面の約5%（加入する健康保険で違います）。</li>
          <li><b>厚生年金保険料</b>：老後や障害を負ったときの年金のための保険料です。額面の9.15%。</li>
          <li><b>雇用保険料</b>：仕事を失ったときの手当などのための保険料です。額面の0.5%（令和8年度、一般の事業）。</li>
        </ul>
        <p>合わせると、額面のおよそ15%です。40歳から64歳までの人は、これに介護保険料（額面の1%弱）が加わります。</p>
      </GuideSection>

      <GuideSection id="shotoku" title="所得税">
        <p>所得税は国の税金です。額面のすべてにかかるのではなく、決まった額を差し引いた残りにかかります。この差し引く額を「控除（こうじょ）」といいます。</p>
        <p>会社員の場合、まず、仕事にかかる費用のかわりとして、額面に応じた額が差し引かれます。これを「給与所得控除」といい、令和8年分は最低74万円です。</p>
        <p>額面から給与所得控除を引いた残りを「所得」といいます。税金は、この所得をもとに計算します。</p>
        <p>つぎに、払った社会保険料と、だれにでもある「基礎控除」が差し引かれます。基礎控除は、令和8年分は所得に応じて最大104万円です。扶養する家族がいれば、その分も差し引かれます。</p>
        <p>残った額に税率をかけます。額が大きいほど、税率は高くなります。</p>
        <FlowDown
          caption="年収400万円の会社員（独身）の所得税の出し方"
          items={[
            { label: "額面", value: yen(ex.income) },
            { label: "給与所得控除", value: yen(ex.salaryDeduction), op: "minus" },
            { label: "残り", value: yen(afterSd) },
            { label: "社会保険料と基礎控除", value: yen(afterSd - ex.taxableIT), op: "minus", note: <>社会保険料 {yen(ex.social)}、基礎控除 {yen(afterSd - ex.taxableIT - ex.social)}</> },
            { label: "税がかかる額", value: yen(ex.taxableIT) },
            { label: `税率 ${Math.round(ex.rate * 100)}%`, op: "times", note: "東日本大震災の復興のための税（税額の2.1%）も合わせ、100円未満は切り捨てます" },
            { label: "所得税（1年分）", value: yen(ex.incomeTax), strong: true },
          ]}
        />
        <p>所得税は、毎月の給料から少しずつ引かれます。これを「源泉徴収」といいます。</p>
        <p>毎月引かれた額は見込みの額なので、12月に1年分の正しい額に合わせます。これを「年末調整」といいます。</p>
      </GuideSection>

      <GuideSection id="jumin" title="住民税">
        <p>住民税は、住んでいる都道府県と市区町村の税金です。控除を差し引いた残りに、一律で10%がかかります。</p>
        <p>住民税の大きな特徴は、<b>前の年の所得</b>をもとに決まり、6月から翌年5月まで12回に分けて給料から引かれることです。そのため、働きはじめた年は住民税が引かれず、2年目の6月から手取りが減ったように感じます。</p>
        <Timeline
          caption="令和8年に働いた分の住民税が引かれるまで"
          items={[
            { when: "令和8年1〜12月", label: "働いて、1年分の給料が決まる" },
            { when: "令和9年1月", label: "会社が、給料の額を住んでいる市区町村に届ける" },
            { when: "令和9年5月", label: "市区町村が住民税の額を決め、会社に知らせる" },
            { when: "令和9年6月から", label: "令和10年5月まで、12回に分けて給料から引かれる", strong: true },
          ]}
        />
      </GuideSection>

      <GuideSection id="hyou" title="年収ごとの手取りの目安">
        <p>はじめに、年収400万円の場合を図で見てみます。額面から、社会保険料・所得税・住民税の3つが引かれて、残りが手取りです。</p>
        <Waterfall
          caption="年収400万円の会社員（独身・40歳未満）の場合"
          total={ex.income}
          parts={[
            { label: "額面", value: ex.income, start: 0, color: "var(--cm-ink-3)" },
            { label: "社会保険料", value: ex.social, start: ex.income - ex.social, color: "var(--cm-c-2)" },
            { label: "所得税", value: ex.incomeTax, start: ex.income - ex.social - ex.incomeTax, color: "var(--cm-c-3)" },
            { label: "住民税", value: ex.residentTax, start: ex.takeHome, color: "var(--cm-c-4)" },
            { label: "手取り", value: ex.takeHome, start: 0, color: "var(--cm-c-1)", strong: true },
          ]}
        />
        <p className="cm-guide-note">住民税は、この年の給料をもとに、翌年6月から引かれる額を並べています。</p>
        <p>同じ決まりで計算した、年収ごとの手取りの目安です。会社員で独身、40歳未満の場合です。</p>
        <GuideTable
          caption="年収ごとの手取りの目安（令和8年分・会社員・独身・40歳未満）"
          head={["年収（額面）", "手取り", "手取りの割合", "社会保険料", "所得税", "住民税"]}
          rows={rows}
          note={<>健康保険料は5.0%で計算しています。加入する健康保険、扶養する家族、生命保険料控除などのほかの控除で変わります。住民税は、この年収の翌年度に払う額です。</>}
        />
        <ToolCta slug="tedori" text="ご自身の年収・家族・年齢で計算できます。自営業の方も使えます。" />
      </GuideSection>

      <GuideSection id="kabe" title="所得税がかかりはじめる年収（178万円）">
        <p>給与所得控除（最低74万円）と基礎控除（最大104万円）を足すと178万円です。会社員の場合、年収がこれ以下なら、所得税はかかりません。令和6年までは103万円でしたが、令和7年・令和8年の改正で引き上げられました。</p>
        <p>ただし、これは所得税の話です。住民税は、所得税よりも低い年収からかかります。また、家族の健康保険の扶養に入れるかどうか（年収130万円など）は、税金とは別の決まりです。パートで働く方は、勤め先や加入している健康保険にも確かめてください。</p>
      </GuideSection>

      <GuideSection id="jiei" title="自営業・フリーランスの場合">
        <p>自営業やフリーランスの方は、会社員と次の3つが違います。</p>
        <ul>
          <li><b>所得の出し方</b>：額面のかわりに「売上から経費を引いたもうけ」がもとになります。給与所得控除はありません。</li>
          <li><b>社会保険</b>：国民健康保険と国民年金に入ります。保険料は全額自分で払います。</li>
          <li><b>納め方</b>：給料から引かれるのではなく、翌年3月15日までに確定申告をして、自分で納めます。</li>
        </ul>
        <ToolCta slug="tedori" text="「働き方」で自営業を選ぶと、売上と経費から手元に残るお金の目安を計算できます。" />
      </GuideSection>

      <GuideFoot
        guide={guide}
        faqs={faqs}
        sources={[
          { label: "国税庁「令和7年度税制改正による所得税の基礎控除の見直し等について」", url: "https://www.nta.go.jp/users/gensen/2025kiso/index.htm" },
          { label: "国税庁 タックスアンサー No.1410 給与所得控除", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1410.htm" },
          { label: "日本年金機構「国民年金保険料」", url: "https://www.nenkin.go.jp/service/kokunen/hokenryo/hokenryo.html" },
          { label: "厚生労働省 山梨労働局「令和8年度 雇用保険料率のご案内」", url: "https://jsite.mhlw.go.jp/yamanashi-roudoukyoku/koyouhoken_R8.html" },
          { label: "財務省「令和8年度税制改正」", url: "https://www.mof.go.jp/tax_policy/publication/brochure/zeisei0807_pdf/3.pdf" },
        ]}
      />
    </main>
  );
}
