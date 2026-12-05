/* Projects portfolio filter */
const chips = Array.from(document.querySelectorAll('.js-filter-chip'));
const cards = Array.from(document.querySelectorAll('.js-project-card'));
if(!chips.length || !cards.length){
  // No filter UI on this page
} else {

function applyFilter(category){
  cards.forEach(card => {
    const cat = card.getAttribute('data-category') || '';
    const show = category === 'all' || cat === category;
    card.style.display = show ? '' : 'none';
  });
}

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    const category = chip.getAttribute('data-category') || 'all';
    applyFilter(category);
  });
});
}

