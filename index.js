function filterCards(category, btn = null) {
  const cardsContainer = document.querySelector('.cards');
  const cards = document.querySelectorAll('#cards-grid .card');

  // نبينو الكروت
  cardsContainer.style.display = 'grid';

  cards.forEach(card => {
    if (category === 'all' || card.dataset.cat === category) {
      card.style.display = 'block';
    } else {
      card.style.display = 'none';
    }
  });

  // highlight button
  if (btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
}

window.onload = () => filterCards('urgent');

function goToServices() {
  const section = document.getElementById('cards-grid');
  section.scrollIntoView({ behavior: 'smooth' });
}