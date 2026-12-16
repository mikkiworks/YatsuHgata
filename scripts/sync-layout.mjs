import { readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from './site-config.mjs';

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDirectory, '..');

const navigationItems = [
	{ key: 'news', href: 'news/', english: 'NEWS', label: '最新情報' },
	{ key: 'about', href: 'about/', english: 'ABOUT', label: '谷津干潟とは' },
	{ key: 'guide', href: 'guide/', english: 'GUIDE', label: '散策ガイド' },
	{ key: 'community', href: 'community/', english: 'COMMUNITY', label: '地域のつながり' },
	{ key: 'access', href: 'access/', english: 'ACCESS', label: 'アクセス' },
	{ key: 'contact', href: 'contact/', english: 'CONTACT', label: 'お問い合わせ' }
];

let updateCount = 0;

for (const [relativePath, activeSection] of pages) {
	if (relativePath === 'index.html') {
		continue;
	}
	const filePath = resolve(projectRoot, relativePath);
	const source = await readFile(filePath, 'utf8');
	const pathPrefix = '../'.repeat(relativePath.split('/').length - 1);
	const newline = source.includes('\r\n') ? '\r\n' : '\n';
	let updated = replaceBlock(source, 'header', 'sidebar', renderHeader(activeSection, pathPrefix), newline);
	updated = replaceBlock(updated, 'footer', 'footer', renderFooter(pathPrefix, relativePath), newline);

	if (updated !== source) {
		await writeFile(filePath, updated, 'utf8');
		updateCount += 1;
	}
}

console.log(`${updateCount}ページの共通レイアウトを更新しました`);

function renderHeader(activeSection, pathPrefix) {
	const navigation = navigationItems.map((item) => {
		const isActive = item.key === activeSection;
		const activeClass = isActive ? ' active' : '';
		const currentAttribute = isActive ? ' aria-current="page"' : '';

		return [
			item.key === 'contact' ? '\t\t\t<li class="gnavi__contact-item">' : '\t\t\t<li>',
			`\t\t\t\t<a href="${pathPrefix}${item.href}" class="gnavi__item${item.key === 'contact' ? ' gnavi__item--contact' : ''}${activeClass}"${currentAttribute}>`,
			`\t\t\t\t\t<span class="gnavi__engtxt" lang="en">${item.english}</span>`,
			`\t\t\t\t\t${item.label}`,
			'\t\t\t\t</a>',
			'\t\t\t</li>'
		].join('\n');
	}).join('\n');

	return [
		'<header class="sidebar">',
		'',
		'\t<!-- SP用ハンバーガーボタン -->',
		'\t<button type="button" class="sidebar__toggle" id="js-toggle" aria-label="メニューを開く" aria-expanded="false" aria-controls="gnavi">',
		'\t\t<span></span>',
		'\t\t<span></span>',
		'\t\t<span></span>',
		'\t</button>',
		'',
		'\t<!-- ロゴ -->',
	`\t<a href="${pathPrefix}" class="sidebar__logo" aria-label="谷津干潟ナビ トップへ">`,
	`\t\t<img class="logo__badge" src="${pathPrefix}assets/images/logo-badge.png" alt="">`,
	'\t\t<span class="logo__txt">',
	'\t\t\t<span class="logo__en">YATSU-HIGATA NAVI</span>',
	'\t\t\t<span class="logo__ja">谷津干潟ナビ</span>',
	'\t\t</span>',
	'\t</a>',
		'',
		'\t<!-- グローバルナビ -->',
		'\t<nav class="gnavi" id="gnavi" aria-label="メインナビゲーション">',
		'',
		'\t\t<!-- SP用満干時間 -->',
		'\t\t<div class="tidearea sp" aria-live="polite">',
		'\t\t\t<strong class="tidearea__title" data-tide-date>今日の満干時間</strong>',
		'\t\t\t<span class="tidearea__time" data-tide-high>満潮　読み込み中</span>',
		'\t\t\t<span class="tidearea__time" data-tide-low>干潮　読み込み中</span>',
		'\t\t</div>',
		'',
		'\t\t<ul>',
		navigation,
		'\t\t</ul>',
		`\t\t<a href="${pathPrefix}contact/" class="sidebar__contact" aria-label="お問い合わせ"${activeSection === 'contact' ? ' aria-current="page"' : ''}>`,
		'\t\t\t<svg width="24" height="20" viewBox="0 0 26 22" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="1" y="1" width="24" height="20" rx="3.5"/><path d="M2.03 2.03 13 11.7 23.97 2.03"/></svg>',
		'\t\t</a>',
		'\t\t<a href="https://www.instagram.com/yatsuhigatanavi/" class="sidebar__instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram（新しいタブで開く）">',
		`\t\t\t<img src="${pathPrefix}assets/images/instagram.png" alt="Instagram" width="28" height="28">`,
		'\t\t</a>',
		'\t</nav>',
		'</header>'
	].join('\n');
}

function renderFooter(pathPrefix, relativePath) {
	const currentAttribute = (pagePath) => relativePath === pagePath ? ' aria-current="page"' : '';

	return [
		'<footer class="footer">',
	`\t<a href="${pathPrefix}" class="footer__logo">`,
	`\t\t<img class="logo__badge" src="${pathPrefix}assets/images/logo-badge.png" alt="">`,
	'\t\t<span class="logo__txt">',
	'\t\t\t<span class="logo__en">YATSU-HIGATA NAVI</span>',
	'\t\t\t<span class="logo__ja">谷津干潟ナビ</span>',
	'\t\t</span>',
	'\t</a>',
		'\t<nav aria-label="フッターナビゲーション">',
		'\t<ul class="footer__list">',
		`\t\t<li class="footer__item"><a href="${pathPrefix}about/master.html"${currentAttribute('about/master.html')}>管理人について</a></li>`,
		`\t\t<li class="footer__item"><a href="${pathPrefix}partner/"${currentAttribute('partner/index.html')}>協力パートナー募集</a></li>`,
		`\t\t<li class="footer__item"><a href="${pathPrefix}web-support/"${currentAttribute('web-support/index.html')}>Web制作・更新のご相談</a></li>`,
		`\t\t<li class="footer__item"><a href="${pathPrefix}privacy/"${currentAttribute('privacy/index.html')}>プライバシーポリシー</a></li>`,
		'\t</ul>',
		'\t</nav>',
		'\t<small class="footer__source">出典：<a href="https://www.data.jma.go.jp/kaiyou/db/tide/suisan/suisan.php?stn=QL" target="_blank" rel="noopener noreferrer">気象庁「千葉」潮位表</a>（加工）</small>',
		'\t<small class="footer__copy">Copyright &copy; YATSUHIGATA NAVI. All rights reserved.</small>',
		'</footer>'
	].join('\n');
}

function replaceBlock(source, tagName, className, replacement, newline) {
	const pattern = new RegExp(`^([\\t ]*)<${tagName} class="${className}">[\\s\\S]*?^[\\t ]*</${tagName}>`, 'm');

	if (!pattern.test(source)) {
		throw new Error(`${tagName}.${className}が見つかりません`);
	}

	return source.replace(pattern, (_match, indent) => (
		replacement
			.split('\n')
			.map((line) => line ? `${indent}${line}` : '')
			.join(newline)
	));
}
