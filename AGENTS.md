<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# 文章の書き方

- 市のサイトの文章は `docs/hasshin-tebiki.md` に従う。
- ひのはらコモンズ（`/commons`）の文章は、加えて `docs/commons-kakikata.md` に従い、公開の前に点検表を通す。

- まなびのはらっぱ（`/manabi`）の教材は `docs/manabi-hensan.md`（編纂方針）に従う。学びの流れ（ステップ・れんしゅう・えらぶ・ページの中の練習）を持つ画面を足したら `npm run check:flow` を通す（始めたら最後まで「つぎへ」1つの1本道。`docs/manabi-hensan.md` 4.6）。
- /manabi の単元・ばめんを作る・直したら、たかに見せる前に子ども役レビューを通す: `npm run kodomo -- --only <単元> --shots <dir>` で画面を撮り、`.claude/agents/kodomo-review.md`(子ども役レビュー係)に見せて「止まる」「迷う」を0にする。学年ごとの前提は `docs/manabi-gakunen.md`。たかに「わかりにくい」と言われたら `docs/manabi-shiteki.md`(指摘台帳)に書き、点検かレビュー係の観点を直す。
- /manabi のふりがな（`bun()` の 漢字{よみ}）は漢字の上に重ねて出す（`src/app/manabi/note.css` DS #furigana）。画面や部品を足したら `npm run check:ruby` で、読みが字・絵・わくにかぶらないか見る。
- 改行はサイト共通の `src/components/PhraseWrap.tsx` に任せる（text-wrap: pretty / balance は使わない）。画面や文を足したら `npm run check:wrap` を通す（`docs/hasshin-tebiki.md` の「改行」）。
- /manabi の写真・絵を作る・入れるときは `docs/manabi-gazou.md`(注文書と `npm run gazou`)に従う。
