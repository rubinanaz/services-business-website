/* Shared UI behaviors: navigation, hero slider, counters, back-to-top, smooth scroll, form validation */

function $(sel, root = document){ return root.querySelector(sel); }
function $all(sel, root = document){ return Array.from(root.querySelectorAll(sel)); }

// Preloader
window.addEventListener('load', () => {
  const pre = $('.preloader');
  if(!pre) return;
  pre.style.transition = 'opacity 260ms ease';
  pre.style.opacity = '0';
  setTimeout(() => pre.remove(), 260);
});

// Mobile drawer
const mobileBtn = $('#mobile-menu-btn');
const mobileDrawer = $('#mobile-drawer');
const mobileClose = $('#mobile-close');

if(mobileBtn && mobileDrawer){
  mobileBtn.addEventListener('click', () => mobileDrawer.classList.add('open'));
}
if(mobileClose && mobileDrawer){
  mobileClose.addEventListener('click', () => mobileDrawer.classList.remove('open'));
}
if(mobileDrawer){
  mobileDrawer.addEventListener('click', (e) => {
    if(e.target === mobileDrawer) mobileDrawer.classList.remove('open');
  });
}

// Hero slider
const heroSlides = $all('.js-hero-slide');
let heroIndex = 0;
function showHero(i){
  heroSlides.forEach((el, idx) => el.classList.toggle('active', idx === i));
}
if(heroSlides.length){
  showHero(0);
  setInterval(() => {
    heroIndex = (heroIndex + 1) % heroSlides.length;
    showHero(heroIndex);
  }, 5200);
}

// Active menu highlighting (by pathname)
function setActiveNav(){
  const path = window.location.pathname.split('/').pop() || 'index.html';
  $all('[data-navlink]').forEach(a => {
    const href = (a.getAttribute('href') || '').split('?')[0].split('/').pop();
    a.classList.toggle('active', href === path);
  });
}
setActiveNav();

// Back to top
const toTop = $('#to-top');
if(toTop){
  const onScroll = () => {
    if(window.scrollY > 600) toTop.classList.add('show');
    else toTop.classList.remove('show');
  };
  window.addEventListener('scroll', onScroll, {passive:true});
  toTop.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));
  onScroll();
}

// Smooth scroll for internal anchors
$all('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if(!id || id === '#') return;
    const target = document.querySelector(id);
    if(!target) return;
    e.preventDefault();
    target.scrollIntoView({behavior:'smooth', block:'start'});
  });
});

// Counters (IntersectionObserver)
function animateNumber(el, target){
  const duration = 1200;
  const start = performance.now();
  const from = 0;

  function step(now){
    const t = Math.min(1, (now - start) / duration);
    const val = Math.round(from + (target - from) * (t * (2 - t))); // easeOutQuad
    el.textContent = val.toString();
    if(t < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterEls = $all('[data-count]');
if(counterEls.length && 'IntersectionObserver' in window){
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.getAttribute('data-count') || '0');
      const once = el.getAttribute('data-count-animated');
      if(once) return;
      el.setAttribute('data-count-animated', '1');
      animateNumber(el, target);
    });
  }, {threshold: .35});
  counterEls.forEach(el => obs.observe(el));
}

// Hero: optional quick escape for reduced motion
const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if(reduceMotion && heroSlides.length){
  // show first slide only
  showHero(0);
}

// Front-end form validation (generic)
function attachSuccessOnSubmit(formSelector, successSelector){
  const form = $(formSelector);
  const success = $(successSelector);
  if(!form || !success) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // Trigger native constraint validation UI first
    if(!form.checkValidity()){
      form.reportValidity();
      return;
    }
    success.classList.add('show');
    success.scrollIntoView({behavior:'smooth', block:'nearest'});
    // Mock submit: reset after a moment
    setTimeout(() => form.reset(), 600);
  });
}

attachSuccessOnSubmit('#contact-form', '#contact-success');
attachSuccessOnSubmit('#quote-form', '#quote-success');
attachSuccessOnSubmit('#subscribe-form', '#subscribe-success');

