const grid = document.getElementById('productGrid');
const showMoreBtn = document.getElementById('showMoreBtn');
const resetBtn = document.getElementById('resetBtn');

const BATCH_SIZE = 4;

// все карточки внутри сетки
const cards = grid.querySelectorAll('.product-card');

// показать первые BATCH_SIZE карточек, остальные скрыть
function showFirstBatch() {
  cards.forEach((card, index) => {
    card.classList.toggle('is-hidden', index >= BATCH_SIZE);
  });
}

showFirstBatch();

showMoreBtn.addEventListener('click', () => {
  const shown = grid.querySelectorAll('.product-card:not(.is-hidden)').length;

  // все 12 уже показаны — этот клик сбрасывает и начинает заново
  if (shown >= cards.length) {
    showFirstBatch();
    return;
  }

  // показываем следующие 4 карточки (или сколько осталось)
  const limit = Math.min(shown + BATCH_SIZE, cards.length);

  for (let i = shown; i < limit; i++) {
    cards[i].classList.remove('is-hidden');
  }
});

resetBtn.addEventListener('click', () => {
  showFirstBatch();
});
