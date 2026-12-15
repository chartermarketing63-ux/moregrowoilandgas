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
