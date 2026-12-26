export const siteUrl = 'https://yatsuhigata.com/';

export const pages = new Map([
	['index.html', null],
	['about/conservation.html', 'about'],
	['about/history.html', 'about'],
	['about/index.html', 'about'],
	['about/master.html', 'about'],
	['access/index.html', 'access'],
	['contact/index.php', 'contact'],
	['guide/index.html', 'guide'],
	['guide/rose-garden.html', 'guide'],
	['guide/first-visit.html', 'guide'],
	['guide/tides.html', 'guide'],
	['guide/living.html', 'guide'],
	['news/2026/0922.html', 'news'],
	['news/2026/0923.html', 'news'],
	['news/2026/0923-02.html', 'news'],
	['news/2026/0924.html', 'news'],
	['news/2026/0927.html', 'news'],
	['news/2026/0927-02.html', 'news'],
	['news/2026/1003.html', 'news'],
	['news/2026/1003-02.html', 'news'],
	['news/2026/1011.html', 'news'],
	['news/2026/1011-02.html', 'news'],
	['news/2026/1023.html', 'news'],
	['news/2026/1027.html', 'news'],
	['news/2026/1027-02.html', 'news'],
	['news/2026/1029.html', 'news'],
	['news/2026/1101.html', 'news'],
	['news/2026/1101-02.html', 'news'],
	['news/2026/1101-03.html', 'news'],
	['news/2026/1101-04.html', 'news'],
	['news/2026/1101-05.html', 'news'],
	['news/2026/1101-06.html', 'news'],
	['news/2026/1101-07.html', 'news'],
	['news/2026/1101-08.html', 'news'],
	['news/2026/1101-09.html', 'news'],
	['news/2026/1101-10.html', 'news'],
	['news/2026/1101-11.html', 'news'],
	['news/2026/1101-12.html', 'news'],
	['news/2026/1103.html', 'news'],
	['news/2026/1112.html', 'news'],
	['news/2026/1122.html', 'news'],
	['news/2026/1124.html', 'news'],
	['news/2026/1126-02.html', 'news'],
	['news/2026/1128.html', 'news'],
	['news/2026/1129.html', 'news'],
	['news/2026/1204.html', 'news'],
	['news/2026/1205.html', 'news'],
	['news/2026/1216.html', 'news'],
	['news/2026/1220.html', 'news'],
	['news/2026/1223.html', 'news'],
	['news/2026/1223-02.html', 'news'],
	['news/2026/1226.html', 'news'],
	['news/index.html', 'news'],
	['news/page2.html', 'news'],
	['partner/index.html', null],
	['trivia/index.html', null],
	['trivia/inland-tidal-flat.html', null],
	['trivia/tide-time-shift.html', null],
	['web-support/index.html', null],
	['privacy/index.html', null]
]);

export function getPublicUrl(relativePath) {
	let publicPath = `/${relativePath}`;

	if (relativePath === 'index.html') {
		publicPath = '/';
	} else {
		publicPath = publicPath.replace(/\/index\.(?:html|php)$/, '/');
	}

	return new URL(publicPath, siteUrl).href;
}
