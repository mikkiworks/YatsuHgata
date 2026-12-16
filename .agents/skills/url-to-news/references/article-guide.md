# 谷津干潟ナビ 最新情報記事 リファレンスガイド

既存記事（`news/2026/`）の書式・文体・HTML構造を揃えるための参照資料。

---

## 1. カテゴリ別の対応表

| カテゴリ | `data-news-category` | 一覧クラス | ラベル | 戻るボタンのリンク先・文言 |
| :--- | :--- | :--- | :--- | :--- |
| イベント | `event` | `news__cat--event` | イベント | `../?category=event` / `イベント一覧に戻る` |
| 地域情報 | `region` | `news__cat--region` | 地域情報 | `../?category=region` / `地域情報一覧に戻る` |
| お知らせ | `notice` | `news__cat--notice` | お知らせ | `../?category=notice` / `お知らせ一覧に戻る` |

- 記事内の下層ナビ `nav.subnavi.news-subnav` では、該当カテゴリの `<a>` にのみ `active` クラスと `aria-current="true"` を付ける。

---

## 2. タイトルとメタ情報の命名規則

### 記事タイトル（`h1.section__h2` / 一覧の `h2.news__title`）
イベント記事では、冒頭に開催日または期間＋読点（`、`）を置く。
`assets/js/news-calendar.js` がカレンダー表示時に先頭の `^(?:\d{4}年)?\d{1,2}月[^、]*、` を自動で取り除いて見やすく表示するため、この書式を揃える。

- 単日開催（同年）：`12月17日、カフェルンルンでフルートとギターのクリスマスライブ`
- 単日開催（翌年など年またぎ）：`2027年1月17日、ミツバチのひみつ「ハチミツを味わおう」`
- 終了日を見せる期間開催：`2027年1月11日まで、谷津干潟自然観察センターで「多種多様！ハナバチ写真展」`
- 開始〜終了を見せる期間開催：`11月7日〜23日、季節の飾りやめいろを作る「秋・冬の自然工作」`
- 同月内の複数回開催：`12月、谷津公民館で全3回の講座「歴史と伝統文化を学ぶ」`
- 地域情報・お知らせ（日程なし）：`「谷津干潟だより」12・1月号が公開されました`

### `<head>` 内の差し替え箇所
- `<title>` / `og:title` / `twitter:title`：`<記事タイトル>｜最新情報｜谷津干潟ナビ`
- `meta[name="description"]` / `og:description` / `twitter:description`：記事内容を1〜2文（60〜100文字程度）で要約
- `og:url` / `link[rel="canonical"]`：`https://yatsuhigata.com/news/<YYYY>/<ファイル名>`
- `og:image` / `twitter:image`：`https://yatsuhigata.com/assets/images/ogp.png`
- `og:type`：`article`
- CSS / JS のクエリバージョン（例：`style.css?v=...`、`site-motion.js?v=...`）：直近の既存記事からそのまま引き継ぐ

---

## 3. 文体と本文構成のルール

- **文体**：丁寧語（です・ます調）。落ち着いた自然な日本語で、誇張や煽り表現を使わない。
- **リライト**：元ページの文章をそのまま流用せず、読者（谷津干潟へ出かける人・近隣住民）に必要な要点を整理して書き直す。
- **リード文**：`p.section__text` を1〜2段落。どこで・何が開かれるのか・どんな見どころがあるのかを簡潔に伝える。
- **詳細リスト**：`dl.section__text.news__details` で、確認できた事実だけを並べる。
  - よく使う `<dt>` の例：`日時`、`日程`、`期間`、`時間`、`会場`、`場所`、`対象`、`参加費`、`材料費`、`チケット`、`観覧`、`定員`、`持ち物`、`申し込み`、`予約`、`雨天時`、`出店`、`出演`、`主催`、`協力`、`問合せ`、`URL`
  - 日付は `<time datetime="YYYY-MM-DD">YYYY年M月D日（曜）</time>` とし、時刻も明記できる場合は `<time datetime="YYYY-MM-DDTHH:MM:SS+09:00">HH:MM</time>` を使う（例：`10:00〜12:00`）。
  - 電話番号はハイフンなしの `tel:` リンクにする（例：`<a href="tel:0474548416">047-454-8416</a>`）。
  - 外部リンクは必ず `target="_blank" rel="noopener noreferrer"` を付ける。
- **公式案内リンク**：詳細リストの後に、最新情報や申込状況の確認先として公式URLへの案内文（`p.section__text`）を置く。
- **任意要素**：画像（`figure.section__imgarea`）や `div.mikki-memo` は、ユーザーから素材やコメントの提供・指定があった場合のみ追加する。

---

## 4. イベント属性とカレンダー表示のルール

`scripts/build-events.mjs` が `news/index.html` 等の `news__cat--event` 記事を走査し、`article.content` の属性から `assets/data/events.json` を生成する。

| ケース | `article.content` の属性 | カレンダーでの表示場所 |
| :--- | :--- | :--- |
| 単日イベント | `data-event-start="2027-01-17" data-event-end="2027-01-17"` | 日付マス（`dates`） |
| 期間開催イベント | `data-event-start="2026-11-18" data-event-end="2027-01-11"`（休館日があれば `data-event-exclude="..."`） | 期間開催・応募受付枠（`period`） |
| 複数日だが特定日開催（例：全3回講座・2日間の観察会） | `data-event-calendar="dates" data-event-start="..." data-event-end="..." data-event-exclude="..."` | 実施日の日付マスのみ（`dates`） |
| 期間限定の地域情報（イベント外） | `data-event-end="2026-10-31"`（`data-event-start` は付けない） | カレンダー非表示（終了表示のみ有効） |
| 終了日のない地域情報・お知らせ | 属性なし | カレンダー非表示 |

- 終了日がある記事（`event` および期間限定 `region`）は、公開日（`p.news__date`）の直後に次を入れる：
  ```html
  <p class="news__ended-notice" data-event-ended hidden><strong>掲載している開催日程は終了しました。</strong><br>以下は開催前の案内です。</p>
  ```

---

## 5. HTMLスニペット

### 記事本文ブロック（イベントの例）
```html
		<!-- コンテンツ -->
		<article class="content" data-event-start="YYYY-MM-DD" data-event-end="YYYY-MM-DD">
			<h1 class="section__h2">記事タイトル</h1>
			<p class="section__text news__date"><time datetime="YYYY-MM-DD">YYYY年M月D日（曜）</time></p>
			<p class="news__ended-notice" data-event-ended hidden><strong>掲載している開催日程は終了しました。</strong><br>以下は開催前の案内です。</p>
			<p class="section__text">リード文をここに記載します。</p>

			<dl class="section__text news__details">
				<dt>日時</dt>
				<dd><time datetime="YYYY-MM-DD">YYYY年M月D日（曜）</time> 10:00〜12:00</dd>
				<dt>会場</dt>
				<dd>会場名</dd>
			</dl>
			<p class="section__text">申し込み方法や受付状況、最新の開催情報は、<a href="https://example.com/" target="_blank" rel="noopener noreferrer">公式案内</a>をご確認ください。</p>

			<div class="subpage__next subpage__next--back">
				<a href="../?category=event">イベント一覧に戻る</a>
			</div>

		</article>
```

### `news/index.html` の追加項目

イベント（終了日あり）：
```html
				<li class="news__item" data-event-end="YYYY-MM-DD">
					<a class="news__link" href="YYYY/MMDD.html">
						<time datetime="YYYY-MM-DD">YYYY年M月D日（曜）</time>
						<span class="news__cat news__cat--event">イベント</span>
						<h2 class="news__title"><span class="news__status" data-event-ended hidden>終了</span>記事タイトル</h2>
					</a>
				</li>
```

地域情報・お知らせ（終了日なし）：
```html
				<li class="news__item">
					<a class="news__link" href="YYYY/MMDD.html">
						<time datetime="YYYY-MM-DD">YYYY年M月D日（曜）</time>
						<span class="news__cat news__cat--region">地域情報</span>
						<h2 class="news__title">記事タイトル</h2>
					</a>
				</li>
```
