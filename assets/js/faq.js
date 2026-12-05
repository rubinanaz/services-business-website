/* FAQ accordion */
document.querySelectorAll('.js-faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    if(!item) return;
    const open = item.classList.contains('open');
    // Close others (optional)
    document.querySelectorAll('.faq-item.open').forEach(x => {
      if(x !== item) x.classList.remove('open');
    });
    item.classList.toggle('open', !open);
  });
});

