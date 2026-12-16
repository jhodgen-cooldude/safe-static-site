const searchInput = document.querySelector('#game-search');
const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.game-card')];
const resultCount = document.querySelector('#result-count');
const emptyState = document.querySelector('#empty-state');
let activeCategory = 'all';

function updateCatalog() {
  const query = searchInput.value.trim().toLocaleLowerCase();
  let visibleCount = 0;

  for (const card of cards) {
    const matchesCategory = activeCategory === 'all' || card.dataset.category === activeCategory;
    const matchesSearch = card.textContent.toLocaleLowerCase().includes(query);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  }

  resultCount.textContent = `${visibleCount} ${visibleCount === 1 ? 'game' : 'games'}`;
  emptyState.hidden = visibleCount !== 0;
}

searchInput.addEventListener('input', updateCatalog);
for (const filter of filters) {
  filter.addEventListener('click', () => {
    activeCategory = filter.dataset.category;
    for (const button of filters) {
      const selected = button === filter;
      button.classList.toggle('active', selected);
      button.setAttribute('aria-pressed', String(selected));
    }
    updateCatalog();
  });
}
updateCatalog();
