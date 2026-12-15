import type { Metadata } from "next";
import Link from "next/link";
import { StackBar } from "@/components/commons/Basics";
import { FlowDown } from "@/components/commons/Zukai";
import { GuideFoot, GuideHead, GuideSection, GuideTable, ToolCta } from "@/components/commons/Guide";
import { commonsGuide, guidePath } from "@/lib/commons-guides";
import { NENKIN_REI, ROUGO_SEIKATSUHI } from "@/lib/kurashi-money";

const guide = commonsGuide("rougo");

export const metadata: Metadata = {
  title: "老後のお金と年金のしくみ（令和8年度の年金額・老後の生活費・受け取る年齢）",
  description: guide.desc,
  keywords: guide.keywords,
  alternates: { canonical: guidePath(guide.slug) },
  openGraph: { title: `${guide.title}｜ひのはらコモンズ`, description: guide.desc, url: guidePath(guide.slug), type: "article" },
};

const sections = [
  { id: "nenkin", title: "国の年金のしくみ" },
  { id: "gaku", title: "年金の額の例（令和8年度）" },
  { id: "seikatsu", title: "老後の生活費" },
  { id: "nensai", title: "受け取りはじめる年齢" },
  { id: "sonae", title: "備える額の考え方" },
];

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;
const reiRows = [
  ["夫婦（会社員として40年働いた人と、その間ずっと扶養に入っていた配偶者）", yen(NENKIN_REI.fuufu)],
  ["会社員の期間が中心の男性", yen(NENKIN_REI.kaishaOtoko)],
  ["会社員の期間が中心の女性", yen(NENKIN_REI.kaishaOnna)],
  ["自営業など、国民年金だけの期間が中心の男性", yen(NENKIN_REI.jieiOtoko)],
  ["自営業など、国民年金だけの期間が中心の女性", yen(NENKIN_REI.jieiOnna)],
  ["国民年金を40年納めた1人分", yen(NENKIN_REI.kokuminMangaku)],
];

const nensaiRows = [
  ["60歳", "24%減る"], ["63歳", "9.6%減る"], ["65歳", "そのまま"], ["68歳", "25.2%増える"], ["70歳", "42%増える"], ["75歳", "84%増える"],
];

const faqs = [
  { q: "年金は、いつ・どのように受け取りますか？", a: "偶数月（2月・4月・6月・8月・10月・12月）に、前の2か月分が振り込まれます。受け取るには、65歳になる前に日本年金機構から届く請求書で、手続きをします。" },
  { q: "年金からも、税金や保険料が引かれますか？", a: "引かれます。年金の額によって、介護保険料・国民健康保険料（または後期高齢者医療保険料）・所得税・住民税が差し引かれてから振り込まれます。" },
  { q: "国民年金の保険料を払えなかった期間があります。", a: "払えなかった期間は、受け取る年金が少なくなります。免除や猶予を受けた期間は、10年以内なら後から納める（追納する）ことができます。市役所の市民課や年金事務所で相談できます。" },
  { q: "共働きの夫婦の場合は、どう考えればよいですか？", a: "2人それぞれのねんきん定期便の額を足して、世帯の年金として考えます。" },
];

export default function Page() {
  return (
    <main className="cm-container cm-guide">
      <GuideHead
        guide={guide}
        sections={sections}
        lead={<>老後の暮らしは、多くの場合、国の年金を中心にまかないます。年金はどういうしくみで、いくらぐらい受け取れるのか、生活費とどれだけ差があるのかを、1つずつ説明します。</>}
      />

      <GuideSection id="nenkin" title="国の年金のしくみ">
        <p>日本に住む20歳から60歳までの人は、みんな国民年金に入ります。国民年金を40年納めると、65歳から1か月{yen(NENKIN_REI.kokuminMangaku)}（令和8年度）を、一生受け取れます。</p>
        <p>会社員や公務員は、国民年金に加えて<b>厚生年金</b>にも入ります。厚生年金は、働いていた間の給料と年数に応じて、国民年金に上乗せして受け取る年金です。</p>
        <p>自営業やフリーランスの方は、国民年金だけです。そのため、会社員だった方より、受け取る年金は少なくなります。</p>
        <FlowDown
          caption="受け取る年金の組み立て"
          items={[
            { label: "国民年金", note: "20歳から60歳まで、みんなが入る" },
            { label: "厚生年金", note: "会社員・公務員だった期間の分", op: "plus" },
            { label: "65歳から受け取る年金", strong: true },
          ]}
        />
      </GuideSection>

      <GuideSection id="gaku" title="年金の額の例（令和8年度）">
        <p>厚生労働省が示している、令和8年度の年金額の例です。会社員か自営業か、何年働いたかで、受け取る額は大きく違います。</p>
        <GuideTable
          caption="65歳から受け取る年金の例（1か月・令和8年度）"
          head={["例", "1か月"]}
          rows={reiRows}
          note={<>夫婦以外の例は、令和6年度に65歳になった方の平均的な加入期間から厚生労働省が出した概算です。ご自身の見込みは、毎年の誕生月に届く「ねんきん定期便」でわかります。</>}
        />
      </GuideSection>

      <GuideSection id="seikatsu" title="老後の生活費">
        <p>総務省の「家計調査」（2025年）では、65歳以上の夫婦だけの無職の世帯の生活費は、1か月平均{yen(ROUGO_SEIKATSUHI.fuufu)}でした。ひとりの世帯は{yen(ROUGO_SEIKATSUHI.hitori)}です。</p>
        <p>同じ調査で、夫婦の世帯の収入から税金と保険料を引いた額は1か月221,544円で、生活費より42,434円少なくなっていました。この差は、貯えを取り崩してまかなっています。</p>
        <StackBar
          caption="65歳以上の夫婦の無職の世帯（1か月・2025年）"
          total={yen(ROUGO_SEIKATSUHI.fuufu)}
          parts={[
            { label: "収入でまかなう分", value: "221,544円", ratio: 221_544 / ROUGO_SEIKATSUHI.fuufu, color: "var(--cm-c-1)" },
            { label: "貯えを取り崩す分", value: "42,434円", ratio: 42_434 / ROUGO_SEIKATSUHI.fuufu, color: "var(--cm-c-4)" },
          ]}
        />
        <p>この額は全国の平均です。住まいが持ち家か賃貸か、車を持つかなどで、生活費は世帯ごとに大きく違います。いまの1か月の支出をもとに考えると、ご自身の場合に近づきます。</p>
      </GuideSection>

      <GuideSection id="nensai" title="受け取りはじめる年齢">
        <p>年金は65歳から受け取るのが基本ですが、60歳から75歳の間で、受け取りはじめる年齢を選べます。</p>
        <p>66歳より後に遅らせると、遅らせた1か月ごとに0.7%増えます。65歳より前に早めると、早めた1か月ごとに0.4%減ります（昭和37年4月2日以降に生まれた方）。増えた額・減った額は、一生変わりません。</p>
        <GuideTable
          caption="受け取りはじめる年齢と、年金の増え方・減り方"
          head={["受け取りはじめる年齢", "65歳からと比べて"]}
          rows={nensaiRows}
          note={<>遅らせている間は、年金を受け取れません。働く収入や貯えで暮らせるかを考えて選びます。</>}
        />
      </GuideSection>

      <GuideSection id="sonae" title="備える額の考え方">
        <p>老後に備える額は、「1か月の生活費 − 年金の手取り」に、12か月と、続く年数をかけて考えます。たとえば1か月の不足が5万円で、65歳から95歳までの30年続くと、1,800万円です。</p>
        <p>そこから、いまの貯えや退職金の見込みを引いた額を、働いているうちに積み立てます。積み立てには、預金のほか、掛金が所得から差し引かれる<Link href="/commons/ideco">iDeCo</Link>や、増えた分に税金がかからないNISAも使えます。</p>
        <ToolCta slug="rougo" text="年金の見込みを入れて、足りない分と、今から毎月いくら備えればよいかを計算できます。" />
      </GuideSection>

      <GuideFoot
        guide={guide}
        faqs={faqs}
        consult="お近くの年金事務所や、市役所の市民課"
        sources={[
          { label: "厚生労働省「令和8年度の年金額改定について」", url: "https://www.mhlw.go.jp/stf/houdou/0000191631_00020.html" },
          { label: "日本年金機構「令和8年4月分からの年金額等について」", url: "https://www.nenkin.go.jp/oshirase/taisetu/kojin/2026/202604/0401.html" },
          { label: "日本年金機構「年金の繰下げ受給」", url: "https://www.nenkin.go.jp/service/jukyu/roureinenkin/kuriage-kurisage/20140421-02.html" },
          { label: "総務省統計局「家計調査報告（家計収支編）2025年平均結果の概要」", url: "https://www.stat.go.jp/data/kakei/2025np/pdf/summary.pdf" },
        ]}
      />
    </main>
  );
}
