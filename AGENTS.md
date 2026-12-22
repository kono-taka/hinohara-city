<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 開発の進め方(例外なし)

2026-12-19 たか「これからは必ずこのように開発して」。どの指示でも、この順で進める。1〜4の結果は、作る前にたかに見える形(返信・設計書)で書く。

1. 指示の意図をくみとる(言葉どおりでなく、なぜそれを言ったか)
2. リサーチして、その意図の確かさを確かめる(研究・実際に使われている良い教材やサービス・公式資料。手元の知識だけで書かず出典にあたり、出典を残す。意図と根拠が合わない所は作る前にたかに伝える)
3. 指示の目的と、達成要件(どうなったら できた と言えるか)をはっきりさせる
4. 実装の方法を考える。必要ならここでもリサーチする
5. 実装する(3の達成要件で確かめてから出す)
6. 触って確かめ、ずれていたら1に戻る(小さく早く出して実際に触る。1〜4に時間をかけすぎて止まらない)

- 調べずに手持ちの知識だけで形を決めない(2026-12-18 たか「リサーチしないで開発はありえない。これからは絶対して」)。小さな直し(誤字・表示崩れなど)は1〜4を短くしてよいが省かない。学び方や使い方そのものに関わる変更なら1〜4を回す。

# 文章の書き方

- 市のサイトの文章は `docs/hasshin-tebiki.md` に従う。
- ひのはらコモンズ（`/commons`）の文章は、加えて `docs/commons-kakikata.md` に従い、公開の前に点検表を通す。

- まなびのはらっぱ（`/manabi`）の教材は `docs/manabi-hensan.md`（編纂方針）に従う。学びの流れ（ステップ・れんしゅう・えらぶ・ページの中の練習）を持つ画面を足したら `npm run check:flow` を通す（始めたら最後まで「つぎへ」1つの1本道。`docs/manabi-hensan.md` 4.6）。
- /manabi の単元・ばめんを作る・直したら、たかに見せる前に子ども役レビューを通す: `npm run kodomo -- --only <単元> --shots <dir>` で画面を撮り、`.claude/agents/kodomo-review.md`(子ども役レビュー係)に見せて「止まる」「迷う」を0にする。学年ごとの前提は `docs/manabi-gakunen.md`。たかに「わかりにくい」と言われたら `docs/manabi-shiteki.md`(指摘台帳)に書き、点検かレビュー係の観点を直す。 これまでの指摘の全体は `docs/manabi-kanten.md`(観点の一覧)。作る前に自分の範囲の行を読み、直したら `npm run kanten -- --only <教科学年>` で候補も見る。
- /manabi のふりがな（`bun()` の 漢字{よみ}）は漢字の上に重ねて出す（`src/app/manabi/note.css` DS #furigana）。画面や部品を足したら `npm run check:ruby` で、読みが字・絵・わくにかぶらないか見る。
- 改行はサイト共通の `src/components/PhraseWrap.tsx` に任せる（text-wrap: pretty / balance は使わない）。画面や文を足したら `npm run check:wrap` を通す（`docs/hasshin-tebiki.md` の「改行」）。
- /manabi の写真・絵を作る・入れるときは `docs/manabi-gazou.md`(注文書と `npm run gazou`)に従う。
