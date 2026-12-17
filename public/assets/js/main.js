/* More Grow Oil & Gas — site interactions (kept deliberately small) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  // Header shadow on scroll
  const header = $('#header');
  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const burger = $('.burger');
  if (burger) {
    const setOpen = (open) => {
      if (open) document.documentElement.style.setProperty('--mnav-top', header.getBoundingClientRect().bottom + 'px');
      document.body.classList.toggle('is-menu', open);
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    };
    burger.addEventListener('click', () => setOpen(!document.body.classList.contains('is-menu')));
    $$('#mnav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
    window.addEventListener('resize', () => { if (window.innerWidth > 1020) setOpen(false); });
  }

  // Products dropdown: click/tap support (hover handled in CSS)
  $$('.drop > button').forEach((btn) => {
    const drop = btn.parentElement;
    btn.addEventListener('click', () => {
      const open = !drop.classList.contains('is-open');
      drop.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!drop.contains(e.target)) { drop.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
    });
  });


  // Home slider: auto-advance, dots, arrows, swipe, pause on hover
  const slider = $('.slider');
  if (slider) {
    const slides = $$('.slide', slider), dots = $$('.slider__dots button', slider);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0, timer = null;
    const go = (n) => {
      i = (n + slides.length) % slides.length;
      slides.forEach((s, k) => {
        const on = k === i;
        s.classList.toggle('is-active', on);
        s.setAttribute('aria-hidden', String(!on));
        $$('a', s).forEach((a) => (on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
      });
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
    };
    const start = () => { if (!reduce) { clearInterval(timer); timer = setInterval(() => go(i + 1), 5000); } };
    const stop = () => clearInterval(timer);
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); start(); }));
    $('.slider__arrow--prev', slider).addEventListener('click', () => { go(i - 1); start(); });
    $('.slider__arrow--next', slider).addEventListener('click', () => { go(i + 1); start(); });
    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    slider.addEventListener('focusin', stop);
    let x0 = null;
    slider.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; stop(); }, { passive: true });
    slider.addEventListener('touchend', (e) => {
      if (x0 !== null) { const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) go(i + (dx < 0 ? 1 : -1)); }
      x0 = null; start();
    });
    document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
    start();
  }

  // Gentle fade-in
  const items = $$('.fade');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach((el) => io.observe(el));
  } else items.forEach((el) => el.classList.add('in'));

  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
