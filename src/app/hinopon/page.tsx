import { Fragment } from "react";
import Character, { CharacterAnim, CharacterIcon } from "@/components/hinopon/Character";
import { ANIMS, ANIM_IDS } from "@/lib/hinopon/anim";
import { CHARACTER_IDS, EYE, FACES, LINE, MARKS, PALETTE, markSvg, type CharacterId, type Face } from "@/lib/hinopon/art";
import { CHARACTERS, DIALOGUES, DONTS, FACE_INFO, MARK_INFO, MOTIONS, PLACES, SHAPE_RULES, WORD_RULES, byId } from "@/lib/hinopon/characters";
import type { Motion } from "@/components/hinopon/Character";
import MotionDemo from "./HopDemo";

const motionDemo: Record<string, { id: CharacterId; face: Face; motion: Motion }> = {
  idle: { id: "hinopon", face: "normal", motion: "idle" },
  blink: { id: "noppy", face: "normal", motion: "none" },
  hop: { id: "hinopon", face: "happy", motion: "hop" },
  tilt: { id: "hinopon", face: "think", motion: "tilt" },
  sway: { id: "kurumisensei", face: "normal", motion: "none" },
};

const d = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function HinoponPage() {
  return (
    <main>
      {/* はじめに */}
      <section className="hpx-hero">
        <div className="hpx-wrap">
          <p className="hpx-eyebrow">HINOPON &amp; FRIENDS</p>
          <h1>ひのぽんと なかまたち</h1>
          <p className="hpx-lead">
            日野原市の公式マスコット ひのぽんと、学びの場やくらしの道具で いっしょに出てくる なかまたちです。
            どのサイトに出ても同じ姿・同じ性格でいられるように、設定と描き方のきまりを ここにまとめています。
          </p>
          <div className="hpx-lineup">
            {CHARACTER_IDS.map((id, i) => (
              <a href={`#${id}`} key={id} className="hpx-lineup__item" style={d(i)}>
                <Character id={id} size={132} face={i === 0 ? "happy" : "normal"} label="" className="hpx-delay" />
                <span>{byId(id).name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* なかまたち */}
      <section id="members" className="hpx-section">
        <div className="hpx-wrap">
          <h2><small>01</small>なかまたち</h2>
          <p className="hpx-sub">会話の中での役わりは、どのサイトでも同じです。ひのぽんが「たずねる」、先生が「ヒントを出す・説明する」、のっぴーが「べつの見方を出す」。</p>
          <div className="hpx-cards">
            {CHARACTERS.map((c) => (
              <article id={c.id} key={c.id} className="hpx-card" style={{ "--hp-accent": c.colors[0][1] } as React.CSSProperties}>
                <div className="hpx-card__figure">
                  <Character id={c.id} size={168} label={c.name} />
                </div>
                <div className="hpx-card__body">
                  <h3>{c.name}</h3>
                  <p className="hpx-card__catch">{c.catch}</p>
                  <dl className="hpx-dl">
                    <dt>名前の由来</dt><dd>{c.origin}</dd>
                    <dt>すがた</dt><dd>{c.kind}</dd>
                    <dt>性格</dt><dd><ul>{c.personality.map((p) => <li key={p}>{p}</li>)}</ul></dd>
                    <dt>すきなもの</dt><dd>{c.likes}</dd>
                    <dt>会話での役わり</dt><dd><b>{c.role}</b></dd>
                    <dt>話し方</dt><dd><ul>{c.speech.map((p) => <li key={p}>{p}</li>)}</ul></dd>
                    <dt>せりふの例</dt><dd className="hpx-lines">{c.lines.map((l) => <span key={l}>「{l}」</span>)}</dd>
                    <dt>出る場所</dt>
                    <dd><ul>{c.appears.map((a) => <li key={a.place}><a href={PLACES[a.place].href}>{PLACES[a.place].name}</a>: {a.as}</li>)}</ul></dd>
                  </dl>
                  <div className="hpx-chips">
                    {c.colors.map(([n, v]) => (
                      <span key={n} className="hpx-chip"><i style={{ background: v }} />{n}<code>{v}</code></span>
                    ))}
                  </div>
                  {c.note && <p className="hpx-note">{c.note}</p>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 会話の型 */}
      <section className="hpx-section hpx-section--tint">
        <div className="hpx-wrap">
          <h2><small>02</small>出かたと会話の型</h2>
          <p className="hpx-sub">1つの画面に出るのは、ふつう2人(主役と案内役)、多くても3人まで。ひのぽんが最初にたずね、最後は読む人が自分で決められる形で終わります。</p>
          <div className="hpx-dialogues">
            {DIALOGUES.map((dl) => (
              <div key={dl.title} className="hpx-dialogue">
                <h3>{dl.title}</h3>
                {dl.steps.map((s, i) => (
                  <div key={i} className={`hpx-say ${s.who === "hinopon" ? "" : "hpx-say--r"}`}>
                    <Character id={s.who} face={s.face} size={56} motion={s.who === "hinopon" && s.face === "think" ? "tilt" : "idle"} label={byId(s.who).name} />
                    <p><b>{byId(s.who).name}</b>{s.text}</p>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* デザイン */}
      <section id="design" className="hpx-section">
        <div className="hpx-wrap">
          <h2><small>03</small>表情</h2>
          <p className="hpx-sub">喜怒哀楽を中心に、場面でよく使う12の表情を全員そろえています。気持ちが伝わりにくい表情には、左上に漫符(まんぷ)がつきます。かなしい・ぷんぷんは、すぐに立ち直る場面とセットで使い、本気で落ちこんだり怒ったりはさせません。</p>
          <div className="hpx-facekey">
            {FACES.map((f) => (
              <div key={f}><b>{FACE_INFO[f].name}</b><span>{FACE_INFO[f].group}</span><small>{FACE_INFO[f].use}</small></div>
            ))}
          </div>
          {CHARACTER_IDS.map((id) => (
            <div key={id} className="hpx-facerow">
              <h3>{byId(id).name}</h3>
              <div className="hpx-facegrid">
                {FACES.map((f) => (
                  <figure key={f}>
                    <Character id={id} face={f} size={88} motion="none" label={`${byId(id).name} ${FACE_INFO[f].name}`} />
                    <figcaption>{FACE_INFO[f].name}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          ))}
          <h3 className="hpx-h3">顔アップの会話アイコン</h3>
          <p className="hpx-sub">RPGの会話ウインドウのように、せりふの横に顔だけを大きく出すための枠です。ふきだしで話すときは、全身よりこちらを使います。</p>
          <div className="hpx-icons">
            {CHARACTER_IDS.map((id) => (
              <div key={id} className="hpx-icons__row">
                {FACES.map((f) => (
                  <CharacterIcon key={f} id={id} face={f} size={64} label={`${byId(id).name} ${FACE_INFO[f].name}`} />
                ))}
              </div>
            ))}
          </div>
          <div className="hpx-dialogue hpx-rpg">
            <div className="hpx-rpg__line"><CharacterIcon id="hinopon" face="worried" size={72} /><p><b>ひのぽん</b>うわーん、ぜんぜん わからないぽん…</p></div>
            <div className="hpx-rpg__line"><CharacterIcon id="harasensei" face="wink" size={72} /><p><b>はら先生</b>だいじょうぶ。まず、わかっていることを ならべてみよう。</p></div>
            <div className="hpx-rpg__line"><CharacterIcon id="hinopon" face="laugh" size={72} /><p><b>ひのぽん</b>できたぽん! やったー!</p></div>
          </div>

          <h3 className="hpx-h3">漫符(まんぷ)</h3>
          <div className="hpx-marks">
            {MARKS.map((m) => (
              <figure key={m}>
                <svg viewBox="0 0 14 13" width={44} height={41} aria-hidden="true" dangerouslySetInnerHTML={{ __html: markSvg(m) }} />
                <figcaption>{MARK_INFO[m]}</figcaption>
              </figure>
            ))}
          </div>

          <h2 style={{ marginTop: 72 }}><small>04</small>うごき</h2>
          <p className="hpx-sub">動きは小さく、意味のあるときだけ。端末で「動きを減らす」を選んでいる人には、すべて止めて見せます。絵を押すと、もう一度うごきます。</p>
          <div className="hpx-motions">
            {MOTIONS.map((m) => (
              <div key={m.cls} className="hpx-motions__item">
                <MotionDemo {...motionDemo[m.cls]} label={m.name} />
                <h3>{m.name}</h3>
                <p><b>{m.when}</b><br />{m.spec}</p>
              </div>
            ))}
          </div>

          <h3 className="hpx-h3" style={{ marginTop: 40 }}>アニメーション部品</h3>
          <p className="hpx-sub">表情と体の動きをひとまとめにした部品です。顔だけでなく、体のはね・かたむき・うでの動きまでセットで使います。ひとつずつ ふやしていきます。</p>
          {ANIM_IDS.map((a) => (
            <div key={a} className="hpx-anim">
              <div className="hpx-anim__row">
                {CHARACTER_IDS.map((id) => (
                  <CharacterAnim key={id} id={id} anim={a} size={120} label={`${byId(id).name}が${ANIMS[a].name}`} />
                ))}
              </div>
              <p><b>{ANIMS[a].name}</b>(<code>{a}</code>, {ANIMS[a].duration}秒でくりかえし)<br />{ANIMS[a].use}</p>
            </div>
          ))}

          <h2 style={{ marginTop: 72 }}><small>05</small>かたち と いろ</h2>
          <div className="hpx-shape">
            <div className="hpx-grid-demo" aria-hidden="true">
              <Character id="hinopon" size={240} motion="none" label="" />
            </div>
            <dl className="hpx-dl hpx-dl--wide">
              {SHAPE_RULES.map(([k, v]) => (<Fragment key={k}><dt>{k}</dt><dd>{v}</dd></Fragment>))}
            </dl>
          </div>
          <div className="hpx-ink">
            <p className="hpx-sub" style={{ margin: 0 }}>輪郭の線は黒にしません。それぞれの体の色を深くした色で描き、目と口だけ やわらかい こげ茶でしめます。どのサイトに出ても同じ色です。</p>
            <div className="hpx-ink__row">
              {CHARACTER_IDS.map((id) => (
                <div key={id} className="hpx-ink__item" style={{ background: "#fff" }}>
                  <Character id={id} size={72} motion="none" label="" />
                  <span>{byId(id).name} の線<code>{LINE[id]}</code></span>
                </div>
              ))}
            </div>
            <div className="hpx-chips" style={{ marginTop: 16 }}>
              <span className="hpx-chip"><i style={{ background: PALETTE.common.cheek, opacity: 0.55 }} />ほっぺ(全員)<code>{PALETTE.common.cheek} 55%</code></span>
              <span className="hpx-chip"><i style={{ background: PALETTE.common.mouth }} />くち(全員)<code>{PALETTE.common.mouth}</code></span>
              <span className="hpx-chip"><i style={{ background: EYE }} />目と口の線(全員)<code>{EYE}</code></span>
            </div>
          </div>

          <h3 className="hpx-h3">してはいけないこと</h3>
          <ul className="hpx-donts">{DONTS.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      {/* ことば */}
      <section id="words" className="hpx-section hpx-section--tint">
        <div className="hpx-wrap">
          <h2><small>06</small>ことばのきまり</h2>
          <p className="hpx-sub">キャラクターは市の顔として話します。やさしく、でも約束しすぎないように。</p>
          <ul className="hpx-rules">
            {WORD_RULES.map((r) => (
              <li key={r.text} className={r.ok ? "is-ok" : "is-ng"}><span>{r.ok ? "する" : "しない"}</span>{r.text}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 素材 */}
      <section id="download" className="hpx-section">
        <div className="hpx-wrap">
          <h2><small>07</small>素材(SVG・PNG)</h2>
          <p className="hpx-sub">
            12の表情すべてを、全身(SVG)と顔アップのアイコン(public/hinopon/icons/)で用意しています。ふつう の顔は PNG(512px)もあります。
            サイトの中では、部品 <code>Character</code>（<code>src/components/hinopon/Character.tsx</code>）を使ってください。絵の原本は src/lib/hinopon/art.ts の1か所だけです。
            ひのぽんの画像の利用条件は <a href="/shisei/mascot">公式プロフィール</a> のガイドラインに従います。
          </p>
          <div className="hpx-downloads">
            {CHARACTER_IDS.map((id) => (
              <div key={id} className="hpx-downloads__item">
                <Character id={id} size={72} motion="none" label="" />
                <b>{byId(id).name}</b>
                <span>
                  {FACES.map((f) => (
                    <a key={f} href={`/hinopon/${id}-${f}.svg`} download>{FACE_INFO[f].name}</a>
                  ))}
                  <a href={`/hinopon/${id}-normal.png`} download>PNG</a>
                  <a href={`/hinopon/icons/${id}-normal.svg`} download>顔アップ</a>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
