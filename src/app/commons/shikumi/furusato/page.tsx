import type { Metadata } from "next";
import { GuideFoot, GuideHead, GuideSection, GuideTable, ToolCta } from "@/components/commons/Guide";
import { StackBar } from "@/components/commons/Basics";
import { FlowDown } from "@/components/commons/Zukai";
import { commonsGuide, guidePath } from "@/lib/commons-guides";
import { NO_FAMILY, computeTax, furusatoLimit } from "@/lib/tax";

const guide = commonsGuide("furusato");

export const metadata: Metadata = {
  title: "ふるさと納税のしくみ（上限の決まり方・ワンストップ特例・年収別の早見表）",
  description: guide.desc,
  keywords: guide.keywords,
  alternates: { canonical: guidePath(guide.slug) },
  openGraph: { title: `${guide.title}｜ひのはらコモンズ`, description: guide.desc, url: guidePath(guide.slug), type: "article" },
};

const sections = [
  { id: "nani", title: "ふるさと納税とは" },
  { id: "hikareru", title: "税金が差し引かれるしくみ" },
  { id: "jougen", title: "上限の決まり方" },
  { id: "hyou", title: "年収ごとの上限の目安" },
  { id: "tetsuzuki", title: "手続き（ワンストップ特例と確定申告）" },
  { id: "chuui", title: "気をつけること" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const rows = [300, 400, 500, 600, 700, 800, 1000].map((m) => {
  const inc = m * 10_000;
  return [
    `${m}万円`,
    yen(furusatoLimit(computeTax(inc))),
    yen(furusatoLimit(computeTax(inc, { ...NO_FAMILY, spouse: true }))),
    yen(furusatoLimit(computeTax(inc, { ...NO_FAMILY, spouse: true, general: 1 }))),
  ];
});

// 年収400万円の会社員（独身）が3万円寄付した場合の、28,000円の分かれ方（総務省の計算式）
const ex = computeTax(4_000_000);
const exIT = Math.round(28_000 * ex.rate * 1.021);
const exRT = 28_000 - exIT;

const faqs = [
  { q: "ふるさと納税はいつまでにすればよいですか？", a: "1月1日から12月31日までに寄付した分が、その年の分になります。年末はサイトや決済が混みあうので、早めに済ませると安心です。" },
  { q: "ワンストップ特例の申請書はいつまでに出しますか？", a: "寄付した翌年の1月10日までに、寄付先の市区町村に届くように出します。オンラインで申請できる市区町村もあります。" },
  { q: "ワンストップ特例を出したあとに確定申告をすることになりました。どうなりますか？", a: "確定申告をすると、ワンストップ特例の申請はなかったことになります。医療費控除などで確定申告をする場合は、ふるさと納税の寄付もあわせて申告してください。" },
  { q: "上限をこえて寄付するとどうなりますか？", a: "上限をこえた分は税金から差し引かれず、そのまま自己負担になります。寄付そのものは有効です。" },
  { q: "住んでいる市区町村に寄付できますか？", a: "できます。税金も同じように差し引かれますが、多くの市区町村では、住んでいる方へのお礼の品は送っていません（日野原市も送っていません）。" },
  { q: "年の途中で引っ越した場合はどうなりますか？", a: "ワンストップ特例を出したあとに住所が変わった場合は、翌年1月10日までに、寄付先に変更の届出を出します。" },
];

export default function Page() {
  return (
    <main className="cm-container cm-guide">
      <GuideHead
        guide={guide}
        sections={sections}
        lead={<>ふるさと納税は、名前に「納税」とありますが、手続きとしては市区町村への寄付です。寄付するとなぜ税金が安くなるのか、いくらまでなら自己負担が2,000円で済むのか、何の手続きが要るのかを、1つずつ説明します。</>}
      />

      <GuideSection id="nani" title="ふるさと納税とは">
        <p>ふるさと納税は、応援したい市区町村を選んで寄付をする制度です。生まれた所でなくても、どこでも選べます。</p>
        <p>多くの市区町村は、寄付のお礼として特産品などを送っています。お礼の品は寄付額の3割以下、寄付を集めるための経費は5割以下と、国が決めています。</p>
      </GuideSection>

      <GuideSection id="hikareru" title="税金が差し引かれるしくみ">
        <p>寄付をすると、寄付した額から2,000円を引いた残りが、その年の所得税と、翌年度の住民税から差し引かれます。2,000円は、寄付した方が負担する分です。</p>
        <StackBar
          caption="3万円を寄付した場合（上限の範囲内のとき）"
          total="30,000円"
          parts={[
            { label: "自己負担", value: "2,000円", ratio: 2 / 30, color: "var(--cm-c-4)" },
            { label: "所得税と住民税から差し引かれる", value: "28,000円", ratio: 28 / 30, color: "var(--cm-c-1)" },
          ]}
        />
        <p>差し引かれる28,000円は、所得税・住民税の2つに分かれます。確定申告をした場合、寄付した年の所得税が、翌年の確定申告のあとに戻ります。住民税の分は、翌年6月からの住民税が少なくなる形で返ってきます。</p>
        <StackBar
          caption="28,000円の分かれ方（年収400万円の会社員・独身、確定申告をした場合）"
          total="28,000円"
          parts={[
            { label: "所得税から", value: `約${(Math.round(exIT / 100) * 100).toLocaleString("ja-JP")}円`, ratio: exIT / 28_000, color: "var(--cm-c-3)" },
            { label: "翌年度の住民税から", value: `約${(Math.round(exRT / 100) * 100).toLocaleString("ja-JP")}円`, ratio: exRT / 28_000, color: "var(--cm-c-2)" },
          ]}
        />
        <p>多くの方は、ほとんどが住民税から差し引かれます。あとで説明するワンストップ特例を使うと、全額が住民税から差し引かれます。</p>
      </GuideSection>

      <GuideSection id="jougen" title="上限の決まり方">
        <p>差し引かれる額には上限があります。上限は、<b>住民税の所得割（所得に応じてかかる部分）の約2割</b>をもとに決まります。</p>
        <p>そのため、住民税を多く払っている人ほど上限が高くなります。年収が高い人、扶養する家族が少ない人ほど、上限は高めです。反対に、住宅ローン控除や医療費控除で税金が少なくなっている人は、上限が下がることがあります。</p>
        <p>上限をこえて寄付した分は、税金から差し引かれず、そのまま自己負担になります。</p>
      </GuideSection>

      <GuideSection id="hyou" title="年収ごとの上限の目安">
        <p>会社員（給与だけ）の場合の、自己負担2,000円で済む寄付額の目安です。</p>
        <GuideTable
          caption="年収ごとのふるさと納税の上限の目安（令和8年分・会社員・40歳未満）"
          head={["年収", "独身・共働き", "夫婦（配偶者控除あり）", "夫婦と高校生の子1人"]}
          rows={rows}
          note={<>千円未満を切り捨て、少し控えめに出しています。「共働き」は、配偶者控除を受けていない場合です。中学生以下の子は、上限にほとんど影響しません。住宅ローン控除・医療費控除・iDeCoなどを使う方は、上限が変わります。</>}
        />
        <ToolCta slug="furusato" text="年収と家族を入れて、ご自身の上限の目安を計算できます。自営業の方も使えます。" />
      </GuideSection>

      <GuideSection id="tetsuzuki" title="手続き（ワンストップ特例と確定申告）">
        <p>税金を差し引いてもらうには、寄付のあとに手続きが要ります。方法は2つあります。</p>
        <p><b>ワンストップ特例</b>：確定申告をしなくてよい会社員などが使えます。1年の寄付先が5つまでなら、寄付先に申請書を出すだけで済みます。この場合、所得税の分も含めて、翌年度の住民税からまとめて差し引かれます。</p>
        <p><b>確定申告</b>：自営業の方、医療費控除などで確定申告をする方、寄付先が6つ以上の方は、確定申告で寄付を申告します。寄付先から届く「寄附金受領証明書」を使います。</p>
        <div className="cm-zpair">
          <FlowDown
            caption="ワンストップ特例の流れ"
            items={[
              { label: "寄付をする", note: "12月31日まで・寄付先は5つまで" },
              { label: "寄付先に申請書を出す", note: "翌年1月10日までに届くように" },
              { label: "翌年6月からの住民税が少なくなる", strong: true },
            ]}
          />
          <FlowDown
            caption="確定申告の流れ"
            items={[
              { label: "寄付をする", note: "12月31日まで" },
              { label: "寄附金受領証明書が届く", note: "寄付先から送られてきます" },
              { label: "確定申告をする", note: "翌年3月15日まで" },
              { label: "所得税が戻り、翌年6月からの住民税が少なくなる", strong: true },
            ]}
          />
        </div>
      </GuideSection>

      <GuideSection id="chuui" title="気をつけること">
        <ul>
          <li>寄付の期限は12月31日です。翌年に回すと、翌年の分になります。</li>
          <li>ワンストップ特例の申請書は、翌年1月10日までに届くように出します。</li>
          <li>寄付する人と、税金を払っている人の名前を同じにします。共働きの夫婦は、それぞれの名前で寄付します。</li>
          <li>令和7年10月から、仲介サイトが寄付に対してポイントを付けることは禁止されています。</li>
        </ul>
      </GuideSection>

      <GuideFoot
        guide={guide}
        faqs={faqs}
        consult="税務署・市役所の窓口や、税理士などの専門家"
        sources={[
          { label: "総務省「ふるさと納税ポータルサイト」", url: "https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/about.html" },
          { label: "総務省「ふるさと納税のしくみ（税金の控除について）」", url: "https://www.soumu.go.jp/main_sosiki/jichi_zeisei/czaisei/czaisei_seido/furusato/mechanism/deduction.html" },
          { label: "国税庁 タックスアンサー No.1155 ふるさと納税（寄附金控除）", url: "https://www.nta.go.jp/taxes/shiraberu/taxanswer/shotoku/1155.htm" },
        ]}
      />
    </main>
  );
}
