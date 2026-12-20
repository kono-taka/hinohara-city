import Link from "next/link";
import Image from "next/image";
import { bun } from "./bun";
import { MICHI_GROUPS, MONO, type MichiItem } from "@/lib/manabi/sitemap";
import { michiPhotos } from "@/lib/manabi/sitemap-data";
import "./ooui.css";

/*
 * みちカード・ものカード(デザインシステムの「もの」の 一覧での 見え方。設計書 6.1)。
 * トップと 学年の ページで 同じ 部品を つかう(同じ ものは どこでも 同じ 見え方)。
 * 形: 写真3まい + 題(学ぶ もの の 名前) + 題の 下の 1行(学年の はんい・数)。
 */

/** みちの 一覧(まとまりごと)。grade を わたすと、その 学年が ある みちだけ、その 学年の ところから */
export function MichiList({ grade, kara, avoid }: { grade?: number; /** みちの key → ?kara= の 教科(学年の ページ) */ kara?: Record<string, string>; /** 同じ 画面に もう 出て いる 写真 */ avoid?: string[] }) {
  const groups = MICHI_GROUPS.map((g) => ({ ...g, items: g.items.filter((x) => !grade || x.grades.includes(grade)) })).filter((g) => g.items.length);
  const th = michiPhotos(groups.flatMap((g) => g.items), avoid);
  const href = (x: MichiItem) => (kara?.[x.key] ? `${x.href}?kara=${kara[x.key]}` : x.href);
  return (
    <>
      {groups.map((g) => (
        <section key={g.key} className="ob-group" aria-label={g.name.replace(/\{[^}]*\}/g, "")}>
          <h3 className="ob-group-h mx-reveal">{bun(g.name)}</h3>
          <ul className="ob-mono">
            {g.items.map((m) => (
              <li key={m.key} className={`mx-reveal mx-s-${m.subj}`}>
                <Link href={href(m)}>
                  <span className="th" aria-hidden="true">
                    {(th[m.key] ?? []).map((t) => (
                      <Image key={t} src={t} alt="" width={160} height={160} sizes="(max-width: 720px) 14vw, 80px" quality={75} />
                    ))}
                  </span>
                  <b>{bun(m.name)}</b>
                  <small>{bun(m.span)}</small>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}

const MONO_TH: Record<string, string[]> = {
  kanji: ["山", "川", "日"],
  kotoba: ["あ", "い", "う"],
  zukan: ["hotokenoza", "minminzemi", "nazuna"].map((x) => `/manabi/zukan/zukan-${x}.webp`),
  chizucho: [1, 13, 47].map((x) => `/manabi/photo/chizucho-${x}.webp`),
};

/** はらっぱに ある もの(漢字・ひらがな・草花と虫・地図) */
export function MonoList() {
  return (
    <ul className="ob-mono">
      {MONO.map((m) => (
        <li key={m.key} className="mx-reveal">
          <Link href={m.href}>
            <span className="th" aria-hidden="true">
              {(MONO_TH[m.key] ?? []).map((t) => (t.startsWith("/") ? <Image key={t} src={t} alt="" width={160} height={160} sizes="(max-width: 720px) 14vw, 80px" quality={75} /> : <span key={t}>{t}</span>))}
            </span>
            <b>{bun(m.name)}</b>
            <small>{bun(m.sub)}</small>
          </Link>
        </li>
      ))}
    </ul>
  );
}
