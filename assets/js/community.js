const communityFilters = [...document.querySelectorAll('[data-community-filter]')];
const communityCards = [...document.querySelectorAll('.community-card[data-community-category]')];
const detailDialog = document.querySelector('.community-detail');
const detailBody = detailDialog.querySelector('.community-detail__body');

detailDialog.addEventListener('click', (event) => {
	if (event.target !== detailDialog) return;

	const bounds = detailDialog.getBoundingClientRect();
	const isOutside = event.clientX < bounds.left || event.clientX >= bounds.right
		|| event.clientY < bounds.top || event.clientY >= bounds.bottom;
	if (isOutside) detailDialog.close();
});

for (const card of communityCards) {
	const button = card.querySelector('.community-card__open');
	button.addEventListener('click', () => {
		const detailTitle = document.createElement('h2');
		detailTitle.id = 'community-detail-title';
		detailTitle.textContent = button.textContent.trim();
		const photo = button.querySelector('img').cloneNode();
		photo.className = 'community-detail__photo';
		const description = document.createElement('div');
		description.append(detailTitle, card.querySelector('template').content.cloneNode(true));
		detailBody.replaceChildren(photo, description);
		detailDialog.showModal();
	});
}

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
