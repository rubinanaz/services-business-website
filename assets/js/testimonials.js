/* Auto-sliding testimonial carousel */
const items = Array.from(document.querySelectorAll('.js-testimonial'));
if(items.length){
  let i = 0;
  function show(n){
    items.forEach((el, idx) => el.classList.toggle('active', idx === n));
  }
  show(0);
  const timer = window.setInterval(() => {
    i = (i + 1) % items.length;
    show(i);
  }, 5200);
  // pause on hover for better UX
  items[0].closest('.testimonial-wrap')?.addEventListener('mouseenter', () => window.clearInterval(timer), {once:true});
}

