const communityFilters = [...document.querySelectorAll('[data-community-filter]')];
const communityCards = [...document.querySelectorAll('.community-card[data-community-category]')];
for (const filter of communityFilters) {
	filter.addEventListener('click', () => {
		const category = filter.dataset.communityFilter;

		for (const option of communityFilters) {
			const selected = option === filter;
			option.classList.toggle('is-active', selected);
			option.setAttribute('aria-pressed', String(selected));
		}

		for (const card of communityCards) {
			card.hidden = category !== 'all' && card.dataset.communityCategory !== category;
		}
	});
}
