// 行事のデータは、ここ1か所だけに置く。トップの「イベント情報」と /kanko/event の一覧が、
// どちらもこの配列を読む。日付は「年-月-日」で書く（曜日は日付から計算するので書かない）。
// 開催日（end があれば最終日）を過ぎた行事は、自動で「開催済み」に移る。
// 行事が決まったら、ここに1行足す（足すのは広報広聴係。決まった日のうちに。足したら /news にもお知らせを出す）。

export type CityEvent = {
  date: string; // 開催日 YYYY-MM-DD
  end?: string; // 複数日にまたがるときの最終日 YYYY-MM-DD
  title: string;
  place: string;
  time?: string;
  fee?: string;
  desc?: string;
  href?: string;
};

export const events: CityEvent[] = [
  { date: "2026-06-07", title: "ひのはら市民農業まつり", place: "農業公園（下原地区）", time: "9:00〜15:00", fee: "入場無料", desc: "地元農家による新鮮野菜・加工品の直売、農業体験コーナー、ステージイベントなど。" },
  { date: "2026-06-13", title: "第19回 日野原やまびこ祭り（1日目）", place: "中央公園特設会場", time: "12:00〜21:00", fee: "入場無料", desc: "市内最大の夏祭り。地元グルメ屋台・ステージ・盆踊り・花火大会（1日目）。", href: "/kanko/yamabiko" },
  { date: "2026-06-14", title: "日野原びわまつり2026", place: "農業公園（下原地区）・中央公園", time: "10:00〜16:00", fee: "入場無料・びわ販売あり", desc: "収穫最盛期を迎えた房州びわを味わう市の一大イベント。びわ販売・試食、びわ狩り体験送迎バス、加工品販売コーナーなど盛りだくさん。" },
  { date: "2026-06-14", title: "第19回 日野原やまびこ祭り（2日目）", place: "中央公園特設会場", time: "10:00〜20:00", fee: "入場無料", desc: "2日目は子ども向けイベントを多数開催。大抽選会、フィナーレパレードあり。", href: "/kanko/yamabiko" },
  { date: "2026-06-21", title: "白嶺自然観察ウォーク2026", place: "白嶺ビジターセンター集合", time: "8:30〜15:00（雨天中止）", fee: "参加費500円", desc: "ネイチャーガイドとともに照葉樹林を歩く自然観察会。定員30名・要事前申込。" },
  { date: "2026-06-28", title: "子ども図書館まつり（読み聞かせ・工作）", place: "市立中央図書館", time: "10:00〜12:00", fee: "参加費無料", desc: "絵本の読み聞かせ、簡単な工作体験。対象：3歳〜小学3年生。定員20名（先着順）。" },
  { date: "2026-07-05", end: "2026-07-13", title: "令和8年度 ひのはら写真コンテスト 入賞作品展", place: "市民文化センター 展示室", time: "10:00〜17:00（最終日15:00まで）", fee: "入場無料", desc: "市内の風景・人・食を題材にした写真作品を展示。7月5日〜13日の9日間。" },
  { date: "2026-07-12", title: "夏の星空観察会", place: "白嶺高原 天文台", time: "19:30〜21:30（雨天中止）", fee: "参加費300円", desc: "高原の澄んだ空気の下、天体望遠鏡で夏の星座を観察します。定員50名・要申込。" },
  { date: "2026-07-19", title: "ひのはら鮎釣り大会", place: "原野川 中流域（下原橋〜宮川橋）", time: "6:00〜12:00", fee: "参加費1,000円", desc: "原野川のアユを対象とした釣り大会。優勝者には地元特産品を贈呈。定員60名。" },
  { date: "2026-08-02", title: "盆踊り・ふるさと夏まつり（原野地区）", place: "原野地区中央広場", time: "18:00〜21:00", fee: "入場無料", desc: "原野地区の伝統盆踊り。屋台・出店多数。地元自治会主催。" },
  { date: "2026-08-15", title: "ひのはら農産物品評会・即売会", place: "農業公園（下原地区）", time: "9:00〜14:00", fee: "入場無料", desc: "市内農家が丹精込めた旬の農産物を品評・即売。夏野菜・果物が勢ぞろい。" },
  { date: "2026-09-06", title: "日野原市民体育祭（第29回）", place: "市総合体育館・市民グラウンド", time: "8:30〜16:00", fee: "参加費無料", desc: "小学生から高齢者まで参加できる市民スポーツの祭典。種目申込は8月1日から。" },
  { date: "2026-10-03", title: "落花生フェスタ2026", place: "農業公園（下原地区）", time: "10:00〜15:00", fee: "入場無料・試食・販売あり", desc: "今秋収穫の新鮮落花生を販売。ゆで落花生・煎り落花生の振る舞いコーナー、落花生掘り体験も開設。" },  { date: "2026-12-03", title: "令和8年第4回 市議会定例会 開会", place: "市役所4階 議場", href: "/news/r8-gikai-4kai-teireikai" },
  { date: "2026-12-07", title: "令和8年度 献血実施（市役所前広場）", place: "市役所 正面玄関前", href: "/kenko" },
];

const WEEKDAYS = ["日", "月", "火", "水", "木", "金", "土"];

/** "2026-12-07" → { year: 2026, month: 12, day: 7, weekday: "月" }（曜日は暦から計算する） */
export function parseEventDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const w = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  return { year: y, month: m, day: d, weekday: WEEKDAYS[w] };
}

/** 開催日（複数日なら最終日）の当日いっぱいは「これから」に入れる。today は日本時間の YYYY-MM-DD。 */
export function splitEvents(today: string, list: CityEvent[] = events) {
  const sorted = [...list].sort((a, b) => a.date.localeCompare(b.date));
  const upcoming = sorted.filter((e) => (e.end ?? e.date) >= today);
  const past = sorted.filter((e) => (e.end ?? e.date) < today).reverse(); // 新しい順
  return { upcoming, past };
}
