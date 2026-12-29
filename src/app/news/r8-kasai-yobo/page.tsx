import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Sidebar from "@/components/Sidebar";
import PageInfo from "@/components/PageInfo";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "冬の火災予防のお願い（暖房器具・住宅用火災警報器）",
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <div className="main-container">
        <main className="main-content">
          <div className="breadcrumb">
            <Link href="/">トップ</Link><span>›</span>
            <a href="/news">お知らせ・新着情報</a><span>›</span>
            <span>冬の火災予防のお願い</span>
          </div>

          <div style={{ background: "#f8f8f8", border: "1px solid var(--border-light)", padding: "8px 12px", marginBottom: 12, fontSize: 12, color: "#555", display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
            <span>発信日：2026年12月29日</span>
            <span>担当課：総務課</span>
            <span className="news-tag info" style={{ fontSize: 11 }}>お知らせ</span>
          </div>

          <h1 className="page-title">冬の火災予防のお願い（暖房器具・住宅用火災警報器）</h1>

          <div className="content-box" style={{ fontSize: 13, lineHeight: 1.9 }}>
            <p>
              空気が乾燥し、ストーブやこたつなどの暖房器具を使う機会が増えるこの時期は、火災が起こりやすくなります。年末年始は来客や外出で火の元から離れる時間も長くなります。次の4点を、ご家庭で今日から確かめてください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>ご家庭で確かめていただきたい4点</h3>
            <ol style={{ paddingLeft: 22, marginBottom: 12 }}>
              <li><strong>外出するとき・寝る前に、暖房器具の火を消す。</strong>石油ストーブ・ファンヒーター・電気ストーブ・こたつは、短時間でも、つけたままにしないでください。</li>
              <li><strong>暖房器具のそばに、燃えやすいものを置かない。</strong>洗濯物・カーテン・布団・スプレー缶は、器具から離してください。給油は必ず火を消し、器具が冷めてから行います。</li>
              <li><strong>住宅用火災警報器を点検する。</strong>すべての住宅の寝室と階段に、設置が義務づけられています。本体のひもを引くかボタンを押して、音が鳴ることを確かめてください。設置から10年を過ぎたものは、本体ごとの交換が目安です。</li>
              <li><strong>電気コードとコンセントを点検する。</strong>コードが束ねられていたり、家具の下敷きになっていたりしないか、プラグにほこりがたまっていないか確かめてください。</li>
            </ol>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>ひとり暮らしの高齢の方がいるご家庭へ</h3>
            <p>
              寝具や衣類に火が移る火災では、逃げ遅れが起こりやすくなります。火災警報器の点検に加えて、近くにお住まいのご家族・ご近所の方からも、声をかけてください。
              見守りの仕組みは、<Link href="/kenko/kaigo/mimamori">高齢者見守りのご案内</Link>をご覧ください。
            </p>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>火災が起きたときは</h3>
            <ul style={{ paddingLeft: 20, marginBottom: 12 }}>
              <li>火災・救急は<strong>119番</strong>（24時間・年末年始も変わりません）。</li>
              <li>火が天井に届いたら、消火をあきらめてすぐに避難してください。</li>
              <li>年末年始の当番医の案内は、<Link href="/news/r8-nenmatsu-iryo">年末年始の救急・在宅当番医のご案内</Link>をご覧ください。</li>
            </ul>

            <h3 style={{ fontSize: 13, marginTop: 20, marginBottom: 8 }}>火災予防についてのご相談</h3>
            <p>
              住宅用火災警報器の取り付け位置や交換、暖房器具の使い方のご相談は、日野原市消防本部（0100-88-1190、平日 8:30〜17:15）で受け付けています。市役所の窓口は、12月29日（火）から1月3日（日）まで休業です。ご相談は1月4日（月）から承ります。
            </p>
          </div>

          <PageInfo department="総務課" updated="令和8年12月29日" />
          <div style={{ marginTop: 24, paddingTop: 16, borderTop: "1px solid var(--border-light)" }}>
            <a href="/news" style={{ fontSize: 13, color: "var(--link-color)" }}>← お知らせ・新着情報 一覧に戻る</a>
          </div>
        </main>
        <Sidebar />
      </div>
      <SiteFooter />
    </>
  );
}
