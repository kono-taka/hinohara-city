import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "お知らせ・新着情報", description: "日野原市からの最新のお知らせ、行政情報、イベント情報、緊急・重要情報を掲載しています。" };

const allNews = [
  { date: "2027.01.01", tag: "info", label: "お知らせ", text: "令和9年4月入所分 保育所・認定こども園の二次申込のご案内（1月6日〜1月31日）", dept: "子育て支援課", href: "/news/r9-hoikusho-2ji" },
  { date: "2026.12.29", tag: "info", label: "お知らせ", text: "冬の火災予防のお願い（暖房器具・住宅用火災警報器、年末年始は火の元にご注意ください）", dept: "総務課", href: "/news/r8-kasai-yobo" },
  { date: "2026.12.25", tag: "info", label: "お知らせ", text: "歌の思い出を書き残すウェブサイト「歌バナ」が公開されました", dept: "生涯学習課", href: "/kyoiku/utabana" },
  { date: "2026.12.25", tag: "info", label: "お知らせ", text: "令和9年 市民税・県民税の申告と確定申告の受付について（2月16日〜3月15日・準備のお願い）", dept: "税務課", href: "/news/r9-shinkoku-junbi" },
  { date: "2026.12.22", tag: "event", label: "イベント", text: "令和9年 日野原市 二十歳を祝う会のご案内（1月10日開催・参加無料）", dept: "生涯学習課", href: "/news/r9-hatachi-iwaukai" },
  { date: "2026.12.18", tag: "info", label: "お知らせ", text: "年末年始の公共施設の休館日について（図書館・文化センターなど、再開は1月3日〜5日）", dept: "施設管理課", href: "/news/r8-nenmatsu-shisetsu" },
  { date: "2026.12.15", tag: "info", label: "お知らせ", text: "令和8年度 高齢者肺炎球菌ワクチン定期接種のご案内（65歳以上の方へ、令和9年3月31日まで）", dept: "健康推進課", href: "/news/r8-haienkyukin-yobo" },
  { date: "2026.12.14", tag: "event", label: "イベント", text: "令和9年1月〜3月の行事予定を掲載しました（二十歳を祝う会、梅まつりなど）", dept: "産業振興課", href: "/kanko/event" },
  { date: "2026.12.13", tag: "info", label: "お知らせ", text: "Web学習教材「まなびのはらっぱ」（試作版）を公開しました", dept: "教育総務課", href: "/manabi" },
  { date: "2026.12.13", tag: "info", label: "お知らせ", text: "市の無料ツールの特設サイト「ひのはらコモンズ」を開設し、家計の見直しシートを公開しました", dept: "企画政策課", href: "/commons" },
  { date: "2026.12.13", tag: "info", label: "お知らせ", text: "公共SaaS推進顧問に HINOHARAHIRO を招きました", dept: "企画政策課", href: "/news/r8-suishin-komon" },
  { date: "2026.12.11", tag: "info", label: "お知らせ", text: "年末年始の救急・在宅当番医のご案内（令和8〜9年）", dept: "健康推進課", href: "/news/r8-nenmatsu-iryo" },
  { date: "2026.12.08", tag: "info", label: "お知らせ", text: "年末年始の市役所窓口業務のお知らせ（令和8年度）", dept: "市民課・総務課", href: "/news/r8-nenmatsu-shiyakusho" },
  { date: "2026.12.08", tag: "info", label: "お知らせ", text: "冬季の水道管凍結・破裂防止対策について（令和8年度）", dept: "上下水道課", href: "/news/r8-suido-toketsu" },
  { date: "2026.12.04", tag: "important", label: "重要", text: "冬期間の路面凍結・積雪に関する注意喚起（令和8年度）", dept: "建設課", href: "/news/r8-romen-toketsu" },
  { date: "2026.12.04", tag: "info", label: "お知らせ", text: "年末年始のごみ収集スケジュールについて（令和8年度）", dept: "環境対策課", href: "/news/r8-gomi-nenmatsu" },
  { date: "2026.11.13", tag: "info", label: "お知らせ", text: "令和8年第4回 市議会定例会（12月定例会）の開催について（12月3日開会）", dept: "議会事務局", href: "/news/r8-gikai-4kai-teireikai" },
  { date: "2026.11.13", tag: "info", label: "お知らせ", text: "令和8年度 市民税・県民税（普通徴収）第3期 納期限のご案内（11月30日）", dept: "税務課", href: "/news/r8-shiminzei-3ki" },
  { date: "2026.11.06", tag: "info", label: "お知らせ", text: "令和8年度 市内里芋直売所が開設されました", dept: "農林課", href: "/news/r8-satoimo-chokubai" },
  { date: "2026.10.30", tag: "info", label: "お知らせ", text: "令和8年第3回 市議会定例会（9月定例会）会議録の公開について", dept: "議会事務局", href: "/news/r8-gikai-3kai-kaigiroku" },
  { date: "2026.10.23", tag: "info", label: "お知らせ", text: "令和8年度 落花生・里芋 秋の農産物直売所のご案内", dept: "農林課", href: "/news/r8-rakkasei-chokubai" },
  { date: "2026.10.13", tag: "info", label: "お知らせ", text: "令和8年度 固定資産税・都市計画税（第3期）納期限のご案内", dept: "税務課", href: "/news/r8-kotei-3ki" },
  { date: "2026.10.09", tag: "info", label: "お知らせ", text: "令和8年度 集団インフルエンザ予防接種（市民文化センター）のご案内", dept: "健康推進課", href: "/news/r8-influenza-shudan" },
  { date: "2026.09.11", tag: "info", label: "お知らせ", text: "令和8年度 インフルエンザ予防接種費用助成のご案内（10月1日接種開始）", dept: "健康推進課", href: "/news/r8-influenza-yobo" },
  { date: "2026.08.21", tag: "info", label: "お知らせ", text: "令和8年度 秋の全国交通安全運動 実施のお知らせ（9月21日〜30日）", dept: "総務課", href: "/news/r8-kotsuu-anzen-aki" },
  { date: "2026.08.21", tag: "info", label: "お知らせ", text: "令和8年度 市民税・県民税（普通徴収）第2期 納期限のご案内（9月30日）", dept: "税務課", href: "/news/r8-shiminzei-2ki" },
  { date: "2026.08.04", tag: "info", label: "お知らせ", text: "お盆期間中の市役所窓口・業務取扱について（令和8年度）", dept: "市民課・総務課", href: "/news/r8-obon-shiyakusho" },
  { date: "2026.07.31", tag: "important", label: "重要", text: "原野地区 配水管布設替え工事に伴う断水のお知らせ（8月5日）", dept: "上下水道課", href: "/news/r8-suido-haranochi-0805" },
  { date: "2026.07.28", tag: "info", label: "お知らせ", text: "山の日・お盆期間中のごみ収集について（8月11日振替・環境センター休業のお知らせ）", dept: "環境対策課", href: "/news/r8-gomi-obon" },
  { date: "2026.07.24", tag: "event", label: "イベント", text: "市民夏まつり2026 開催に伴う交通規制・臨時駐車場のご案内（8月3日）", dept: "産業振興課", href: "/news/r8-natsumatsuri-0803" },
  { date: "2026.07.21", tag: "info", label: "お知らせ", text: "令和8年度 特定健康診査・特定保健指導のご案内（受診票の有効期間は10月31日まで）", dept: "健康推進課", href: "/news/r8-tokutei-kenshin" },
  { date: "2026.07.17", tag: "info", label: "お知らせ", text: "令和8年度 帯状疱疹ワクチンの定期接種のご案内", dept: "健康推進課", href: "/news/r8-taijo-yobo" },
  { date: "2026.07.17", tag: "info", label: "お知らせ", text: "令和8年度 市内びわ直売所の閉所について", dept: "農林課", href: "/news/r8-biwa-shuryo" },
  { date: "2026.07.14", tag: "info", label: "お知らせ", text: "市道 北部幹線（新田地内）舗装打換工事のお知らせ（7月22日〜8月1日）", dept: "建設課", href: "/news/r8-doro-hokubu-0722" },
  { date: "2026.07.10", tag: "info", label: "お知らせ", text: "令和8年度 市民税・県民税（普通徴収）第1期 納期限のご案内（7月31日）", dept: "税務課", href: "/news/r8-shiminzei-1ki" },
  { date: "2026.06.23", tag: "info", label: "お知らせ", text: "令和8年度 各種がん検診の受診申込受付について（6月23日〜7月31日）", dept: "健康推進課", href: "/news/r8-gankenshin" },
  { date: "2026.06.19", tag: "info", label: "お知らせ", text: "令和8年第2回 市議会定例会（6月定例会）の開催について", dept: "議会事務局", href: "/news/r8-gikai-2kai-teireikai" },
  { date: "2026.06.16", tag: "important", label: "重要", text: "白嶺地区 配水管布設替え工事に伴う断水のお知らせ（6月23日・24日）", dept: "上下水道課", href: "/news/r8-dansu-hakuho" },
  { date: "2026.06.12", tag: "info", label: "お知らせ", text: "第19回 日野原やまびこ祭り 開催に伴う交通規制・臨時駐車場のご案内", dept: "産業振興課", href: "/news/r8-yamabiko-koutsuu" },
  { date: "2026.06.09", tag: "important", label: "重要", text: "夏の水難事故防止について（令和8年度）", dept: "消防本部 予防課", href: "/news/r8-suinan-yobo" },
  { date: "2026.06.05", tag: "important", label: "重要", text: "熱中症予防について（令和8年度）", dept: "健康推進課", href: "/news/r8-nessho-yobo" },
  { date: "2026.06.03", tag: "info", label: "お知らせ", text: "令和8年度 市内びわ直売所が開設されました", dept: "農林課", href: "/news/r8-biwa-chokubai" },
  { date: "2026.05.30", tag: "important", label: "重要", text: "令和8年度 市民税・固定資産税 納税通知書を発送しました", dept: "税務課", href: "/news/r8-nozei" },
  { date: "2026.05.28", tag: "info", label: "お知らせ", text: "日野原市ハザードマップ（改訂版）の全戸配布について", dept: "総務課", href: "/news/bousai-map" },
  { date: "2026.05.27", tag: "event", label: "イベント", text: "第19回 日野原やまびこ祭り 開催のお知らせ（6月13日・14日）", dept: "産業振興課", href: "/news/yamabiko2026" },
  { date: "2026.05.26", tag: "info", label: "お知らせ", text: "市道 中央幹線（下三区地内）の路面補修工事について（5月29日〜6月6日）", dept: "建設課", href: "/news/doro-r8-031" },
  { date: "2026.05.23", tag: "info", label: "お知らせ", text: "令和8年度 介護保険負担割合証の送付について", dept: "介護保険課", href: "/news/kaigo-futanwariai" },
  { date: "2026.05.22", tag: "bid", label: "入札・契約", text: "日野原市立南部小学校 給食棟改修工事 一般競争入札のお知らせ", dept: "財政課", href: "/news/r8-018" },
  { date: "2026.05.21", tag: "event", label: "イベント", text: "市民文化センター主催「初夏の声楽コンサート」参加者募集（定員50名）", dept: "生涯学習課", href: "/news/concert0614" },
  { date: "2026.05.20", tag: "info", label: "お知らせ", text: "白嶺地区 農業用水路 清掃作業への地域住民参加のお願い", dept: "農林課", href: "/news/seisosakugyou" },
  { date: "2026.05.19", tag: "important", label: "重要", text: "個人番号（マイナンバー）の利用拡大に伴う各種手続きの変更について", dept: "市民課", href: "/news/mynumber-r8" },
  { date: "2026.05.16", tag: "info", label: "お知らせ", text: "令和8年度 市立保育所・認定こども園の一時預かり保育について", dept: "子育て支援課", href: "/news/kosodate-ichiji" },
  { date: "2026.05.14", tag: "event", label: "イベント", text: "ひのはら市民農業まつり 参加農家・出店者募集（6月7日開催）", dept: "農林課" },
  { date: "2026.05.13", tag: "info", label: "お知らせ", text: "令和8年度 狂犬病予防注射実施日程について", dept: "環境対策課" },
  { date: "2026.05.12", tag: "bid", label: "入札・契約", text: "白嶺高原ビジターセンター 展示更新業務 プロポーザル実施のお知らせ", dept: "財政課" },
  { date: "2026.05.09", tag: "info", label: "お知らせ", text: "水道料金の改定について（令和8年10月〜）", dept: "上下水道課" },
  { date: "2026.05.08", tag: "important", label: "重要", text: "イノシシの目撃情報について（原野川沿い 下原地区）", dept: "環境対策課" },
  { date: "2026.05.07", tag: "event", label: "イベント", text: "令和8年度 第1回 市民大学 受講者募集（6月10日開講）", dept: "生涯学習課" },
  { date: "2026.05.02", tag: "info", label: "お知らせ", text: "市内幹線道路 一時通行止めのお知らせ（5月7日 終日）", dept: "建設課" },
  { date: "2026.04.30", tag: "info", label: "お知らせ", text: "令和8年度 固定資産税路線価図・評価証明の交付について", dept: "税務課" },
  { date: "2026.04.28", tag: "event", label: "イベント", text: "白嶺自然観察ウォーク2026 参加者募集（6月21日開催）", dept: "環境対策課" },
  { date: "2026.04.25", tag: "info", label: "お知らせ", text: "令和8年度 粗大ごみ収集（申込受付）について", dept: "環境対策課" },
  { date: "2026.04.22", tag: "bid", label: "入札・契約", text: "市道 原野橋 補修工事 一般競争入札のお知らせ", dept: "財政課" },
  { date: "2026.04.21", tag: "info", label: "お知らせ", text: "令和8年度 国民健康保険税の算定について", dept: "市民課" },
  { date: "2026.04.18", tag: "event", label: "イベント", text: "「ひのはら子ども読書週間」開催（5月3日〜17日）", dept: "図書館" },
  { date: "2026.04.15", tag: "important", label: "重要", text: "令和8年度 新型インフルエンザ等対策行動計画の策定について", dept: "健康推進課" },
  { date: "2026.04.10", tag: "info", label: "お知らせ", text: "令和8年度 部活動地域移行の実施状況について", dept: "教育総務課" },
];

export default function NewsPage() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span><span>お知らせ・新着情報</span>
          </div>
          <h1 className="page-title">お知らせ・新着情報</h1>

          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            {["すべて", "重要", "お知らせ", "イベント", "入札・契約"].map((label) => (
              <span key={label} style={{ padding: "3px 12px", fontSize: 12, border: "1px solid var(--border-light)", background: label === "すべて" ? "var(--city-blue)" : "#fff", color: label === "すべて" ? "#fff" : "#555", borderRadius: 2, cursor: "pointer" }}>
                {label}
              </span>
            ))}
          </div>

          <div className="news-list news-list--dept" style={{ marginBottom: 16 }}>
            {allNews.map((item, i) => (
              <div key={i} className="news-item">
                <span className="news-date">{item.date}</span>
                <span className={`news-tag ${item.tag}`}>{item.label}</span>
                <span style={{ fontSize: 11, color: "#888", whiteSpace: "nowrap", minWidth: 80 }}>[{item.dept}]</span>
                {"href" in item
                  ? <a href={(item as { href: string }).href} className="news-link">{item.text}</a>
                  : <span className="news-link">{item.text}</span>
                }
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center", padding: "12px 0", borderTop: "1px solid var(--border-light)", fontSize: 13, color: "#888" }}>
            過去のお知らせはこちらから検索できます。　<a href="/news">過去のお知らせ（年別）</a>
          </div>
          <PageInfo department="秘書広報課" division="広報係" updated="令和8年6月1日" />
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
