/* =============================================
   APEX FITNESS — Programs Page JS
   ============================================= */

// ---- PROGRAM FILTER ----
const filterBtns = document.querySelectorAll('.filter-btn');
const progCards = document.querySelectorAll('.prog-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Update active button
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;

    progCards.forEach(card => {
      const category = card.dataset.category;
      const show = filter === 'all' || category === filter;

      if (show) {
        card.classList.remove('hidden');
        // Re-trigger reveal animation
        card.classList.remove('visible');
        setTimeout(() => card.classList.add('visible'), 50);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Trigger initial reveal for visible cards
setTimeout(() => {
  progCards.forEach((card, i) => {
    setTimeout(() => card.classList.add('visible'), i * 80);
  });
}, 100);
