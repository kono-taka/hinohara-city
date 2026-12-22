// コモンズの会話（ひのぽんがきき、くるみ先生が順番に説明する）
// ことばのきまりは src/lib/hinopon/characters.ts と /hinopon に合わせる:
//   ひのぽんの「ぽん」は1つのふきだしに1回まで。くるみ先生は です・ます で「まず〜、つぎに〜」。
//   約束や保証は言わない。個別の判断は窓口や専門家につなぐ。
import type { CharacterId, Face } from "@/lib/hinopon/art";

export type TalkLine = { who: Extract<CharacterId, "hinopon" | "kurumisensei">; face: Face; text: string };

export const TALKS: Record<string, TalkLine[]> = {
  home: [
    { who: "hinopon", face: "think", text: "はじめてで、どれを使えばいいかわからないぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、下の「いま使えるツール」から、いまの困りごとに近いものを選んでみましょう。つぎに、わかるところから、ひとつずつ入れてみてください。" },
    { who: "hinopon", face: "happy", text: "まずは選んでみるぽん!" },
  ],
  lifeplan: [
    { who: "hinopon", face: "think", text: "ファイナンシャルプランって、なにがわかるぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、これからの収入と、住まい・子育て・老後の大きな出費をならべます。つぎに、それを年ごとにつなげると、お金が足りなくなりそうな時期が見えてきます。どう備えるかは、ご家庭ごとにちがいます。" },
    { who: "hinopon", face: "happy", text: "先のことが見えると、考えやすいぽん!" },
  ],
  tedori: [
    { who: "hinopon", face: "think", text: "年収より、口座に入るお金が少ないのはなんでぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、病気や老後にそなえる社会保険料が引かれます。つぎに、所得税と住民税が引かれます。残ったお金が「手取り」です。" },
    { who: "hinopon", face: "happy", text: "引かれる中身がわかると、すっきりするぽん!" },
  ],
  furusato: [
    { who: "hinopon", face: "think", text: "ふるさと納税は、いくらでも寄付していいぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、上限までなら自己負担は2,000円です。つぎに、上限をこえた分はそのまま自己負担になります。上限は目安なので、少し余裕をもった額にしておくと安心です。" },
    { who: "hinopon", face: "happy", text: "9割くらいにしておくぽん!" },
  ],
  souzoku: [
    { who: "hinopon", face: "think", text: "相続税って、みんなが払うものなのぽん?" },
    { who: "kurumisensei", face: "normal", text: "いいえ、多くのご家庭ではかかりません。まず、財産の合計が基礎控除をこえるかを見てみましょう。かかりそうなときや、土地の分け方に迷うときは、税務署や税理士に相談するのが近道です。" },
    { who: "hinopon", face: "happy", text: "まずは合計を出してみるぽん!" },
  ],
  kakei: [
    { who: "hinopon", face: "think", text: "家計の見直しって、なにからやるぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、毎月かならず出ていくお金をならべてみましょう。家賃や通信費などです。どこを減らすかは、ご家庭ごとにちがいます。ならべてから決めれば大丈夫です。" },
    { who: "hinopon", face: "happy", text: "ならべるだけなら、できそうだぽん!" },
  ],
  shashin: [
    { who: "hinopon", face: "think", text: "申請に写真を出したら、大きすぎるって言われたぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、申請先が決めている容量の上限を確かめましょう。つぎに、このツールでその数字を選んでから、写真を入れます。上限に収まるように、大きさと画質を少しずつ下げて書き出します。" },
    { who: "hinopon", face: "happy", text: "撮った場所の情報も消えるなら、安心だぽん!" },
  ],
  keishiki: [
    { who: "hinopon", face: "think", text: "「JPEGで出してください」って書いてあるけど、ぼくの写真はHEICだぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、「JPEG（.jpg）」を選びます。つぎに、写真を入れて「保存」を押します。名前の最後が「.jpg」になっていれば、そのまま出せます。" },
    { who: "hinopon", face: "happy", text: "何枚でもまとめてできるのが助かるぽん!" },
  ],
  haikei: [
    { who: "hinopon", face: "think", text: "直売所のびわの写真、うしろがごちゃごちゃしてるぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、「人や物（写真）」を選んで写真を入れます。つぎに、残ったびわのふちが欠けていないかを確かめてから保存します。背景がすっきりした場所で撮ると、きれいに消えやすくなります。" },
    { who: "hinopon", face: "happy", text: "チラシに貼るのが楽しみだぽん!" },
  ],
  kirinuki: [
    { who: "hinopon", face: "think", text: "写真のはしっこに、となりの人が写っちゃったぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、写真を入れて、残したい範囲に枠を動かします。つぎに、右下の角を引っぱって大きさを合わせ、「この範囲で切り抜く」を押します。人に見せる写真は、ほかの人の顔が写っていないかも確かめましょう。" },
    { who: "hinopon", face: "happy", text: "横向きの写真も、これで直せるぽん!" },
  ],
  scan: [
    { who: "hinopon", face: "think", text: "自治会のA3のカラーのお知らせ、うちのスキャナーには入らないぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、紙を明るい場所に広げて、写真いっぱいに写るように撮ります。つぎに、写真をここに入れて、白い丸が紙の四すみに合っているかを確かめます。最後に「スキャンのように整える」を押して保存します。" },
    { who: "hinopon", face: "happy", text: "影も消えて、色もそのままだぽん!" },
  ],
  "shashin-pdf": [
    { who: "hinopon", face: "think", text: "「PDFで添付」って書いてあるけど、スキャナーがないぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、書類を明るい場所で真上から撮ります。つぎに、写真をここに入れて、ページの順番をそろえます。最後に「PDFにまとめる」を押して保存すれば、そのまま添付できます。" },
    { who: "hinopon", face: "happy", text: "スマートフォンだけでできるんだぽん!" },
  ],
  pdf: [
    { who: "hinopon", face: "think", text: "届いたPDFが30ページもあって、要るのは2ページだけだぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、「必要なページだけ取り出す」を選びます。つぎに、PDFを入れて「2, 5」のようにページを指定します。もとのPDFはそのまま残ります。" },
    { who: "hinopon", face: "happy", text: "添付するのも軽くなるぽん!" },
  ],
  qr: [
    { who: "hinopon", face: "think", text: "直売所のチラシに、お店のページを載せたいぽん。" },
    { who: "kurumisensei", face: "normal", text: "まず、ページのアドレスを入れます。つぎに、できたQRコードを保存してチラシに貼ります。印刷する前に、ご自分のスマートフォンで読み取れるかを確かめておきましょう。" },
    { who: "hinopon", face: "happy", text: "お客さん用のWi-Fiも、これで案内できるぽん!" },
  ],
  invoice: [
    { who: "hinopon", face: "think", text: "請求書って、なにを書けばいいぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、だれに・なにを・いくらで、を書きます。つぎに、インボイスの登録をしている方は、登録番号と税率ごとの消費税も書きます。「見本を入れる」を押すと、全体の形がつかめます。" },
    { who: "hinopon", face: "happy", text: "見本から始めてみるぽん!" },
  ],
  loan: [
    { who: "hinopon", face: "think", text: "金利が少し違うだけで、そんなに変わるぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、毎月の返済額を見てみましょう。つぎに、利息の合計を見てください。返す期間が長いので、金利の小さな違いが、合計では大きな差になります。" },
    { who: "hinopon", face: "happy", text: "金利を変えて比べてみるぽん!" },
  ],
  karireru: [
    { who: "hinopon", face: "think", text: "貸してもらえる額まで借りても大丈夫ぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、金融機関が貸してくれる額と、無理なく返せる額は違うことを知っておきましょう。つぎに、子どもの教育費など、これからの出費も思い浮かべてみてください。迷ったら、金融機関の窓口で相談できます。" },
    { who: "hinopon", face: "happy", text: "ゆとりのある額から考えるぽん!" },
  ],
  tsumitate: [
    { who: "hinopon", face: "think", text: "増えた分にも、また増える分がつくぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、毎月の積立額と年数を入れてみましょう。つぎに、増える割合を0%と3%で比べてみてください。実際の投資では、値下がりする年もあります。" },
    { who: "hinopon", face: "happy", text: "いくつかの割合で比べてみるぽん!" },
  ],
  rougo: [
    { who: "hinopon", face: "think", text: "老後のお金って、みんな同じだけいるぽん?" },
    { who: "kurumisensei", face: "normal", text: "いいえ、年金と生活費で、世帯ごとに違います。まず、ねんきん定期便で年金の見込みを確かめましょう。つぎに、いまの1か月の生活費と比べてみてください。" },
    { who: "hinopon", face: "happy", text: "定期便、引き出しから探してみるぽん!" },
  ],
  kyouikuhi: [
    { who: "hinopon", face: "think", text: "教育費は、いつたくさん要るぽん?" },
    { who: "kurumisensei", face: "normal", text: "まとまったお金が一度に要るのは、多くの場合、大学に入るときです。まず、子どもの年齢を入れて、18歳までの年数を見てみましょう。つぎに、児童手当をためておくと、入学のときの備えになります。" },
    { who: "hinopon", face: "happy", text: "18歳の春に向けて、少しずつだぽん!" },
  ],
  ideco: [
    { who: "hinopon", face: "think", text: "老後のために積み立てると、税金も安くなるぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、iDeCoの掛金は、全額が所得から差し引かれます。つぎに、そのお金は原則60歳まで引き出せません。それまでに使うお金は、別に分けておきましょう。" },
    { who: "hinopon", face: "happy", text: "使う時期で分けて考えるぽん!" },
  ],
  iryouhi: [
    { who: "hinopon", face: "think", text: "病院の領収書、取っておいたほうがいいぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、家族の分も合わせて、1年の医療費を足してみましょう。つぎに、10万円（所得が少ない方は所得の5%）をこえた分が控除になります。所得税を納めている方は、確定申告で戻ります。領収書は5年間、保管します。" },
    { who: "hinopon", face: "happy", text: "家族の分もまとめるぽん!" },
  ],
  zouyo: [
    { who: "hinopon", face: "think", text: "おじいちゃんからお祝いをもらったら、税金がかかるぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、お祝いとして普通の額なら、贈与税はかかりません。つぎに、それ以外にもらったお金は1年で合計し、110万円以下なら贈与税はかかりません。家を買う資金などには別の特例もあり、税務署で相談できます。" },
    { who: "hinopon", face: "happy", text: "1年の合計で考えるぽん!" },
  ],
  kabe: [
    { who: "hinopon", face: "think", text: "パートをもう少し増やすと、損するぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、税金の壁は、こえた分にだけ税金がかかるので、手取りが逆に減ることはありません。つぎに、気をつけたいのは、家族の扶養から外れて保険料を払いはじめる130万円です。勤め先や家族の健康保険に確かめてみましょう。" },
    { who: "hinopon", face: "happy", text: "どの壁が大事か、わかったぽん!" },
  ],
  shohizei: [
    { who: "hinopon", face: "think", text: "インボイスに登録したら、消費税はいくら納めるぽん?" },
    { who: "kurumisensei", face: "normal", text: "まず、売上に含まれる消費税を出します。つぎに、登録をきっかけに消費税を納めるようになった方は、令和8年分はその2割、令和9年分と令和10年分は3割が目安です。どの方法で申告するかは、税務署で相談できます。" },
    { who: "hinopon", face: "happy", text: "売上を入れて確かめるぽん!" },
  ],
};
