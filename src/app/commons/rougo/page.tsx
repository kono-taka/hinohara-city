import type { Metadata } from "next";
import Link from "next/link";
import ToolPage from "@/components/commons/ToolPage";
import { StackBar } from "@/components/commons/Basics";
import { commonsTool } from "@/lib/commons";
import { NENKIN_REI, ROUGO_SEIKATSUHI, rougo } from "@/lib/kurashi-money";
import Rougo from "./Rougo";

const tool = commonsTool("rougo");

const desc = "年金の見込みを入れると、65歳からの生活費のうち年金で足りない分の合計と、今から毎月いくら備えればよいかの目安がわかる無料ツール。令和8年度の年金額と、総務省「家計調査」の生活費で計算します。登録不要。日野原市の「ひのはらコモンズ」。";

export const metadata: Metadata = {
  title: "老後資金の目安（年金で足りない分・毎月いくら備える・無料）",
  description: desc,
  keywords: tool.keywords,
  alternates: { canonical: "/commons/rougo" },
  openGraph: { title: "老後資金の目安（年金で足りない分・毎月いくら備える・無料）｜ひのはらコモンズ", description: desc, url: "/commons/rougo" },
};

// 図: 夫婦の例（年金は厚生労働省の令和8年度の例、生活費は家計調査2025年）
const ex = rougo({ pension: NENKIN_REI.fuufu, living: ROUGO_SEIKATSUHI.fuufu, age: 65, until: 95, savings: 0 });
const k = (n: number) => `約${(Math.round(n / 1000) / 10).toLocaleString("ja-JP")}万円`;

const faqs = [
  { q: "無料ですか？入力した内容はどこかに送られますか？", a: "無料で、登録も要りません。入力した内容はお使いの端末のブラウザの中だけに保存され、市のサーバーには送られません。" },
  { q: "年金の見込みは、どこでわかりますか？", a: "毎年の誕生月に日本年金機構から届く「ねんきん定期便」に書いてあります。日本年金機構の「ねんきんネット」でも見られます。50歳未満の方の定期便は、これまでに納めた分で計算した額です。これからも年金に入って働くと、受け取る額は増えます。" },
  { q: "会社員と自営業で、年金はどう違いますか？", a: "会社員や公務員は、国民年金に厚生年金が上乗せされます。自営業やフリーランスの方は国民年金だけで、40年納めても1か月70,608円（令和8年度）です。そのため、自営業の方は足りない分が大きくなりやすく、付加年金・国民年金基金・iDeCoなどで、自分で上乗せを用意する方もいます。" },
  { q: "「老後に2,000万円必要」と聞きました。本当ですか？", a: "令和元年の金融庁の審議会の報告書で、高齢の夫婦の世帯で毎月約5万円の不足が30年続くと約2,000万円になる、と紹介された例です。必要な額は、年金と生活費によって世帯ごとに違います。このツールに、ご自身の年金の見込みと生活費を入れて確かめてください。" },
  { q: "年金を受け取りはじめる年齢は変えられますか？", a: "変えられます。66歳から75歳の間に遅らせると、遅らせた1か月ごとに0.7%増えます。60歳から64歳の間に早めると、早めた1か月ごとに0.4%減ります（昭和37年4月2日以降に生まれた方）。増えた額・減った額は一生続きます。このツールは、65歳から受け取る場合で計算しています。" },
  { q: "何%で計算すればよいですか？", a: "将来の増え方は、だれにもわかりません。預金なら0%に近く、株式などの投資信託は年によって大きく上下します。このツールでは、0%・3%・5%の3つを並べています。" },
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      lead={<>65歳から受け取る年金の見込みを入れると、老後の生活費のうち、年金で足りない分の目安がわかります。今から毎月いくら備えればよいかも計算します。会社員の方も、自営業の方も使えます。</>}
      faqs={faqs}
      updated="令和8年12月14日"
      about={<>年金額は令和8年度の額（厚生労働省）、生活費の平均は総務省「家計調査（家計収支編）」2025年の、65歳以上の無職の世帯の額です。物価や年金額は、これから変わります。結果は将来の見込みではなく、考えはじめるための目安です。年金の見込みや手続きは、お近くの年金事務所や、市役所の市民課（<Link href="/kurashi/nenkin">国民年金のページ</Link>）で確かめられます。家計や資産の分け方は、銀行などの窓口や、ファイナンシャルプランナーに相談できます。</>}
      basics={{
        title: "老後のお金の考え方",
        lead: <>老後の暮らしは、多くの場合、年金を中心にまかないます。生活費と年金の差を出し、その差が何年続くかを考えると、備える額の目安になります。</>,
        figure: (
          <StackBar
            caption="65歳以上の夫婦の、1か月の生活費（例）"
            total={k(ROUGO_SEIKATSUHI.fuufu)}
            parts={[
              { label: "年金の手取りでまかなう分", value: k(ex.net), ratio: ex.net / ROUGO_SEIKATSUHI.fuufu, color: "var(--cm-c-1)" },
              { label: "足りない分", value: k(ex.gapMonthly), ratio: ex.gapMonthly / ROUGO_SEIKATSUHI.fuufu, color: "var(--cm-c-4)" },
            ]}
          />
        ),
        steps: [
          { icon: "shield", title: "年金は、一生受け取れる", body: "国の年金は、原則65歳から、亡くなるまで受け取れます。会社員だった方は、国民年金に厚生年金が上乗せされます。" },
          { icon: "wallet", title: "生活費との差を出す", body: "1か月の生活費から、年金の手取りを引きます。年金からも、介護保険料や住民税などが引かれます。この差が、毎月の不足です。" },
          { icon: "growth", title: "差が続く年数をかける", body: "毎月の不足に、12か月と、続く年数をかけた額が、老後に備える額の目安です。いまの貯えや退職金で足りない分は、働いているうちに少しずつ積み立てます。" },
        ],
        note: <>図の例は、厚生労働省が示している令和8年度の夫婦の年金（{k(NENKIN_REI.fuufu)}）から1割を引いた額と、総務省「家計調査」2025年の65歳以上の夫婦の生活費の平均です。</>,
      }}
    >
      <Rougo />
    </ToolPage>
  );
}
