---
name: url-to-news
description: >-
  谷津干潟ナビ（YatsuHigata）の最新情報（イベント・地域情報・お知らせ）記事HTMLを、
  指定されたURLの情報をもとに作成し、一覧・サイトマップ・イベントカレンダーまで一括更新するスキル。
  ユーザーがURLを渡してお知らせ記事・イベント記事・最新情報HTMLの作成や更新を依頼したときに使用する。
---

# URLから最新情報（お知らせ）記事HTMLを作成する

ユーザーが渡したURLの元ページを確認し、谷津干潟ナビの既存記事に合わせて記事HTMLを作成・関連ファイルを更新する。
**公開操作（`./deploy.sh`、`git commit`、`git push`）は行わない。**

HTML構造のテンプレートやカテゴリ別の属性・文体ルールは [article-guide.md](./references/article-guide.md) を参照する。

## 手順

### 1. 元ページを確認し、事実を抽出する
- 渡されたURLを `browser` サブエージェントで開いて内容を確認する（JS描画ページやSNS告知も正確に読むため）。
- 拾う事実：タイトル／イベント名、開催日・期間、休館日・非開催日、時間、会場・住所、対象、定員、料金／参加費／材料費、持ち物、申込期間・申込方法、雨天時の扱い、主催・協力、問合せ先、公式リンク。
- **推測禁止**：元ページに記載がない事項は補完・推測して書かない。不明な項目は記事に含めず、完了報告の「未確認事項」にまとめる。
- ページが閲覧できない（ログイン必須・アクセス制限・リンク切れ等）場合は推測で進めないでユーザーに報告する。

### 2. 重複・既存記事をチェックする
- `news/index.html`（必要なら `news/page2.html`）と照合し、同じイベント・お知らせがすでに掲載されていないか確認する。
- 掲載済みの場合は新規作成せず、その旨を報告する。
- 掲載済みの内容に変更（延長・中止・休館・会場変更など）がある場合のみ、変更点を整理してユーザーに確認してから更新する。

### 3. カテゴリ・公開日・ファイル名を決める
- カテゴリを判定する：
  - `event`（イベント）：観察会、講座、ライブ、セール、写真展など開催日・期間のある催し
  - `region`（地域情報）：「谷津干潟だより」公開、施設・店舗・地域の話題など
  - `notice`（お知らせ）：谷津干潟ナビ自体のページ公開・サイト更新など
- 公開日は作成当日（JST）を使う。日付と曜日の整合性を必ず確認する（コマンド等で曜日を検算する）。
- ファイルパス：`news/<公開年YYYY>/<MMDD>.html`。同日のファイルが既にある場合は `<MMDD>-02.html`、`<MMDD>-03.html` と連番にする。

### 4. 記事HTMLを作成する
- 最新の既存記事（`news/<年>/` 内の直近HTML）と [article-guide.md](./references/article-guide.md) を雛形にして作成する。
  - `assets/css/style.css?v=...` や `site-motion.js?v=...` のバージョンは最新記事に合わせる。
  - 相対パスは `../../` の深さを維持する。
- 本文は元ページの文章をそのままコピーせず、谷津干潟ナビの穏やかで丁寧な文体（です・ます調）で要約して書き直す。
- タイトル・`head` メタ情報（`description` / `og:*` / `twitter:*` / `canonical` / `title`）・サブナビの `active`・`article.content` の `data-event-*` 属性・終了通知バナー・`dl.news__details`・公式案内リンク・戻るボタン（`subpage__next--back`）を [article-guide.md](./references/article-guide.md) に従って揃える。
- イベント開催日のルール：
  - `data-event-start="YYYY-MM-DD"` と `data-event-end="YYYY-MM-DD"` を付ける（単日開催は同日）。
  - 申込開始日や記事公開日を開催日に使わない。開催日未定の催しは推測して登録しない。
  - 休館日・非開催日は `data-event-exclude="YYYY-MM-DD,..."` で明示する。
  - 複数日にまたがる非連続・特定日開催をカレンダーの日付マスに載せる場合は `data-event-calendar="dates"` を付け、間の非開催日を `data-event-exclude` に含める。

### 5. 一覧・設定・サイトマップ・カレンダーを更新する
1. `news/index.html` の `ul.news__list` の先頭に `li.news__item` を追加する。
   - 公開日・カテゴリ（`news__cat--event` / `news__cat--region` / `news__cat--notice`）・タイトルを記事HTMLと一致させる。
   - イベント（または終了日付きの地域情報）は `li.news__item` に `data-event-end="YYYY-MM-DD"` を付け、`h2.news__title` 先頭に `<span class="news__status" data-event-ended hidden>終了</span>` を入れる。
2. `scripts/site-config.mjs` の `pages` に新しい記事 `['news/<YYYY>/<ファイル名>', 'news']` を追加する（`news/index.html` の直前、日付順）。
3. 共通レイアウトと生成ファイルを更新する：
   - `node scripts/sync-layout.mjs`（ヘッダー・フッターの共通レイアウト同期）
   - `node scripts/generate-sitemap.mjs`（`sitemap.xml` 更新）
   - イベント記事の場合は `node scripts/build-events.mjs`（`assets/data/events.json` 更新）
4. **トップページ `index.html` のピックアップ（3件）は自動では変更しない**（サムネイル画像 `assets/images/pickup/*.webp` が必要なため）。ユーザーから明示的にピックアップ掲載の指示があった場合のみ更新する。

### 6. 検証する
- `node scripts/build-events.mjs --check` を実行し、イベントカレンダーJSONのエラーがないことを確認する。
- `git diff --check` を実行し、末尾空白やフォーマット崩れがないことを確認する。
- 作成した記事HTMLの以下を目視確認する：
  - `canonical` / `og:url` / `news/index.html` のリンク先 / `sitemap.xml` のURLが一致していること
  - 日付と曜日が正しいこと
  - サブナビの `active`・一覧のカテゴリ・戻るボタンのリンク先と文言が一致していること
  - ※ `scripts/verify-site.mjs` はナビ項目数の変更に未追従のチェックが含まれる場合があるため、実行する場合は新規記事に起因するエラー（リンク切れ・サイトマップ不整合・`events.json` 不整合等）がないか確認する。

### 7. 完了報告を行う
以下の項目を簡潔に報告する：
- 作成した記事ファイルと公開予定URL（`https://yatsuhigata.com/news/...`）
- 変更・更新したファイル一覧（イベントなら `assets/data/events.json` を含む）
- 記事タイトル・カテゴリ・（イベントの場合）カレンダー登録日程
- 未確認事項・元ページから確認できなかった項目（なければ「なし」）
- トップページ `index.html` ピックアップへの掲載提案（必要ならサムネイル画像を用意して反映できる旨）
- コミットメッセージ案
