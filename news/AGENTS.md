# 最新情報の記事追加・更新

ユーザーがURLを渡したら、これまでどおり元ページを確認して記事を作成する。イベントはカレンダーも同時に更新する。

- イベント記事の `article.content` に `data-event-start="YYYY-MM-DD"` と `data-event-end="YYYY-MM-DD"` を付ける。単日開催は同じ日付。
- 期間開催の休館日・非開催日は `data-event-exclude="YYYY-MM-DD,YYYY-MM-DD"` で明示する。申し込み開始日や記事の公開日を開催日に使わない。非連続日程は開始・終了と除外日で実際の実施日のみにする。
- 開催日未定の催しは、日付を推測して登録しない。日程を確認してからイベントとして一覧へ掲載する。
- 一覧のイベントラベル、終了日、記事の開催日を揃える。
- 一覧・記事を編集後 `node scripts/build-events.mjs` で `assets/data/events.json` を更新し、生成ファイルもデプロイ対象に含める。
- `node scripts/verify-site.mjs` と `git diff --check` で検証する。記事末尾の戻るボタンには `subpage__next--back` を付ける。

- 期間開催・応募受付は日付の件数には含めず、カレンダー下部の別枠に表示される。複数日にまたがるが特定日開催として日付に載せる場合は `data-event-calendar="dates"` を明示する（例：2日間の観察会）。

## URLからお知らせ記事を作る手順（2026-12-16 更新）

詳細なテンプレートとルールは `.agents/skills/url-to-news/SKILL.md`（および `references/article-guide.md`）を正とする。ユーザーがURLを渡してお知らせ・イベント記事の作成を依頼したら、次を行う。公開（デプロイ・Git commit / push）はしない。

1. 元ページを確認し、タイトル・開催日時／期間・時間・会場・定員・料金／材料費・持ち物・申込方法・主催・公式リンクを事実として拾う。元ページにないことは推測で書かない。不明な項目は記事に入れず、完了報告で「未確認」として伝える。
2. 本文は元の文章をコピーせず、谷津干潟ナビの文体で要約して書き直す。
3. 重複チェック：`news/index.html`（必要なら `news/page2.html`）と照合し、同じイベント／お知らせが掲載済みなら新規作成せず、その旨を報告する。掲載済みの内容に変更（延長・中止・休館など）がある場合だけ、変更点を確認してから更新する。
4. カテゴリを決める：イベント=`event`、地域情報=`region`、お知らせ=`notice`。判断基準（2026-12-17決定）：イベント＝日時があり参加・申込できるもの。お知らせ＝施設・サイトからの告知（休館、発行物の公開、ルール変更など）。地域情報＝店・人・場所そのものの話題（開店・閉店、スタッフ募集、紹介、インタビュー、干潟の変化など、日付で終わらないもの）。記事側のサブナビの active と、一覧側の `news__cat--event` / `news__cat--region` / `news__cat--notice`、戻るボタン（`subpage__next--back`）のリンク先・文言を合わせる。
5. 記事ファイルを作る：
   - 置き場所と名前は `news/<公開年>/<MMDD>.html`（公開日＝作成日）。同日に既存ファイルがある場合は `<MMDD>-02.html`、`-03.html` と連番にする。
   - 直近の記事ファイルを雛形にし、head（description / og / twitter / canonical / title）、公開日、本文、詳細リスト（`dl.news__details`）、公式案内へのリンク、戻るボタンを差し替える。相対パスは `../../` の深さを維持する。
   - イベント記事は上記の `data-event-*` ルールに従う。
6. 一覧へ追加する：`news/index.html` の `ul.news__list` の先頭に、記事と同じ公開日・タイトル・カテゴリで `li.news__item` を追加する。イベント（および終了日付きの地域情報）は `data-event-end`（開催終了日）を付け、タイトル内に終了表示用の `span.news__status` を入れる。なお、トップページ `index.html` のピックアップ（3件）はサムネイル画像（`assets/images/pickup/*.webp`）が必要な構成のため自動では更新せず、完了報告で掲載候補として提案する。
7. `scripts/site-config.mjs` の `pages` に新しい記事パス（`'news'`）を追加し、`node scripts/sync-layout.mjs` と `node scripts/generate-sitemap.mjs` で共通レイアウト・`sitemap.xml` を更新する。
8. イベントの場合は `node scripts/build-events.mjs` で `assets/data/events.json` も更新し、デプロイ対象に含める。
9. 完了報告：作成した記事ファイル・変更したファイルの一覧・記事タイトルと公開URL（予定）・未確認事項・ピックアップ掲載提案・コミットメッセージ案をユーザーに伝える。デプロイと Git commit / push はユーザーが行う（従来の手動運用どおり）。
