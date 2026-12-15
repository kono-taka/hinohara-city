import type { Metadata } from "next";
import Link from "next/link";
import { Timeline } from "@/components/commons/Zukai";
import { GuideFoot, GuideHead, GuideSection, GuideTable, ToolCta } from "@/components/commons/Guide";
import { commonsGuide, guidePath } from "@/lib/commons-guides";
import { DAIGAKU, GAKUSHUHI, daigakuTotal, jidouTeate, type Gakko } from "@/lib/kurashi-money";

const guide = commonsGuide("kyouikuhi");

export const metadata: Metadata = {
  title: "子どもの教育費と支援のしくみ（公立・私立の学習費・大学の学費・児童手当・高校と大学の支援）",
  description: guide.desc,
  keywords: guide.keywords,
  alternates: { canonical: guidePath(guide.slug) },
  openGraph: { title: `${guide.title}｜ひのはらコモンズ`, description: guide.desc, url: guidePath(guide.slug), type: "article" },
};

const sections = [
  { id: "gakushuhi", title: "高校までの学習費" },
  { id: "daigaku", title: "大学の学費" },
  { id: "teate", title: "児童手当" },
  { id: "koukou", title: "高校の授業料の支援" },
  { id: "shugaku", title: "大学の学費の支援" },
  { id: "sonae", title: "備え方" },
];

const m = (n: number) => `約${(Math.round(n / 1000) / 10).toLocaleString("ja-JP")}万円`;
const gakkoRows = (["youchien", "shou", "chuu", "kou"] as Gakko[]).map((g) => {
  const s = GAKUSHUHI[g];
  return [`${s.label}（${s.years}年間）`, m(s.kou), m(s.shi)];
});
const daigakuRows = DAIGAKU.map((d) => [d.label, m(d.nyugaku), m(d.nenkan), m(daigakuTotal(d))]);

const faqs = [
  { q: "学習費の調査は、何年ごとにありますか？", a: "文部科学省の「子供の学習費調査」は、2年ごとに行われています。このページの数字は、令和5年度の調査（令和6年12月に公表）です。" },
  { q: "塾や習いごとの費用は、どのくらいですか？", a: "同じ調査で、学校の外の活動（塾・習いごと・家での学習など）にかかった額は、公立中学校で1年に平均356,061円でした。" },
  { q: "児童手当は、いつ振り込まれますか？", a: "偶数月（2月・4月・6月・8月・10月・12月）に、前の2か月分が振り込まれます。" },
  { q: "大学の支援は、いつ申し込みますか？", a: "日本学生支援機構の返さなくてよい奨学金は、高校3年生の春に、高校を通して予約の申し込みができます。大学に入ってからも申し込めます。授業料の減免は、入学後に大学に申し込みます。" },
];

export default function Page() {
  return (
    <main className="cm-container cm-guide">
      <GuideHead
        guide={guide}
        sections={sections}
        lead={<>子どもひとりの教育費は、通う学校が公立か私立か、大学に進むかで大きく変わります。かかるお金の目安と、国の支援を、公的な統計と令和8年度の制度にそって1つずつ説明します。</>}
      />

      <GuideSection id="gakushuhi" title="高校までの学習費">
        <p>学校に払うお金（教材・修学旅行・通学など）に、給食費と、塾や習いごとの費用を足したものを、<b>学習費</b>といいます。食費や服などの生活費は入りません。</p>
        <p>文部科学省の調査では、学校ごとの学習費は次のとおりです。公立と私立の差は、小学校でいちばん大きくなります。</p>
        <GuideTable
          caption="学校ごとの学習費の合計（子どもひとり・令和5年度）"
          head={["学校", "公立", "私立"]}
          rows={gakkoRows}
          note={<>文部科学省「令和5年度 子供の学習費調査」の、学年ごとの平均を足した額です。幼稚園から高校まで、すべて公立なら約596万円、すべて私立なら約1,976万円です。</>}
        />
      </GuideSection>

      <GuideSection id="daigaku" title="大学の学費">
        <p>大学では、はじめに入学料を納め、そのあと毎年、授業料と施設設備費を納めます。入学料と1年目の授業料を入学の前後にまとめて納めるため、この時期にまとまったお金が要ります。</p>
        <GuideTable
          caption="大学に納めるお金（4年間）"
          head={["大学", "入学料", "1年ごと", "4年間の合計"]}
          rows={daigakuRows}
          note={<>国立大学は国が定める標準額、私立大学は文部科学省の調査による令和7年度に入学した方の平均です。「1年ごと」は、授業料と施設設備費の合計です。家を出て通う場合の家賃や仕送りは入っていません。</>}
        />
      </GuideSection>

      <GuideSection id="teate" title="児童手当">
        <p>児童手当は、子どもを育てている方に、国と市区町村から支給されるお金です。令和6年10月から、高校生の年代まで受け取れるようになり、所得の制限もなくなりました。</p>
        <p>1か月の額は、3歳未満は15,000円、3歳から高校生の年代までは10,000円です。第3子以降は、どの年齢でも30,000円です。生まれてから高校卒業まで受け取ると、第1子・第2子で{m(jidouTeate(0))}になります。</p>
        <Timeline
          caption="児童手当の1か月の額（第1子・第2子）"
          items={[
            { when: "0歳", label: "15,000円" },
            { when: "3歳", label: "10,000円" },
            { when: "18歳", label: "高校卒業の3月まで", strong: true },
          ]}
        />
        <p>日野原市での手続きは、<Link href="/kenko/kosodate/jidoteate">児童手当の申請・届出</Link>のページをご覧ください。</p>
      </GuideSection>

      <GuideSection id="koukou" title="高校の授業料の支援">
        <p>高校の授業料には、国の支援（高等学校等就学支援金）があります。令和8年度から所得の制限がなくなり、どの世帯も受けられるようになりました。</p>
        <p>公立高校は1年118,800円で、授業料と同じ額です。私立高校は1年457,200円まで支給されます。お金は学校が受け取って授業料にあてるので、家庭が納める授業料がその分少なくなります。手続きは、入学したあとに学校から案内があります。</p>
      </GuideSection>

      <GuideSection id="shugaku" title="大学の学費の支援">
        <p>大学・短大・専門学校の学費には、「高等教育の修学支援新制度」があります。世帯の所得が一定より少ない学生は、授業料と入学金の減免と、返さなくてよい奨学金を受けられます。</p>
        <p>令和7年度からは、子どもを3人以上扶養している世帯（多子世帯）の学生は、所得にかかわらず、授業料と入学金が次の額まで減免されます。</p>
        <GuideTable
          caption="授業料・入学金の減免の上限（大学）"
          head={["大学", "授業料（1年）", "入学金"]}
          rows={[["国公立大学", "約54万円", "約28万円"], ["私立大学", "約70万円", "約26万円"]]}
          note={<>多子世帯は、扶養する子どもが3人以上いる間が対象です。所得の基準など、くわしくは文部科学省と日本学生支援機構の案内で確かめてください。</>}
        />
      </GuideSection>

      <GuideSection id="sonae" title="備え方">
        <p>大学の入学は、子どもが18歳の春です。生まれたときから数えると18年あります。児童手当を使わずにためておくと、第1子・第2子で{m(jidouTeate(0))}になり、国立大学の4年間に納めるお金（{m(daigakuTotal(DAIGAKU[0]))}）にほぼ届きます。</p>
        <ToolCta slug="kyouikuhi" text="子どもの年齢を入れて、進路ごとの額と、大学の入学までに毎月ためる額を計算できます。" />
      </GuideSection>

      <GuideFoot
        guide={guide}
        faqs={faqs}
        consult="市役所の子育て支援課、通っている学校、日本学生支援機構"
        sources={[
          { label: "文部科学省「令和5年度 子供の学習費調査の結果について」", url: "https://www.mext.go.jp/content/20241225-mxt_chousa01_000039333_1.pdf" },
          { label: "文部科学省「私立大学等の令和7年度入学者に係る学生納付金等調査結果について」", url: "https://www.mext.go.jp/a_menu/koutou/shinkou/07021403/1412031_00006.htm" },
          { label: "文部科学省「高等教育の修学支援新制度」", url: "https://www.mext.go.jp/a_menu/koutou/hutankeigen/index.htm" },
          { label: "文部科学省「令和8年度からの高校生等への修学支援」", url: "https://www.mext.go.jp/content/20260408-mxt_shuukyo03-100002595_1.pdf" },
          { label: "政府広報オンライン「もっと子育て応援！児童手当」", url: "https://www.gov-online.go.jp/tokusyu/jidoteate/" },
          { label: "日本政策金融公庫「令和3年度 教育費負担の実態調査結果」", url: "https://www.jfc.go.jp/n/release/pdf/topics_211220a.pdf" },
        ]}
      />
    </main>
  );
}
