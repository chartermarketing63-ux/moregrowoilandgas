/* More Grow Oil & Gas — site interactions */
(function () {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- Enquiry (RFQ) list, persisted locally ---------- */
  const KEY = 'mg_rfq_v1';
  const RFQ = {
    read() {
      try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v : []; } catch (e) { return []; }
    },
    write(list) {
      try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage unavailable */ }
      RFQ.emit();
    },
    has(id) { return RFQ.read().some((x) => x.id === id); },
    add(id) { if (!RFQ.has(id)) RFQ.write([...RFQ.read(), { id, note: '' }]); },
    remove(id) { RFQ.write(RFQ.read().filter((x) => x.id !== id)); },
    toggle(id) { RFQ.has(id) ? RFQ.remove(id) : RFQ.add(id); return RFQ.has(id); },
    setNote(id, note) { RFQ.write(RFQ.read().map((x) => (x.id === id ? { ...x, note } : x))); },
    clear() { RFQ.write([]); },
    subs: [],
    on(fn) { RFQ.subs.push(fn); },
    emit() { RFQ.subs.forEach((f) => f(RFQ.read())); },
  };
  window.MG_RFQ = RFQ;

  function renderBadges(list) {
    const n = list.length;
    $$('[data-rfq-count]').forEach((b) => { b.textContent = n ? String(n) : ''; b.dataset.count = String(n); });
    const fab = $('.fab__rfq');
    if (fab) {
      const had = fab.classList.contains('has-items');
      fab.classList.toggle('has-items', n > 0);
      if (had && n > 0) { fab.classList.remove('bump'); void fab.offsetWidth; fab.classList.add('bump'); }
    }
  }
  RFQ.on(renderBadges);
  window.addEventListener('storage', (e) => { if (e.key === KEY) RFQ.emit(); });

  /* ---------- Toast ---------- */
  let toastT;
  window.MG_toast = function (msg) {
    const t = $('.toast');
    if (!t) return;
    $('span', t).textContent = msg;
    t.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove('show'), 2600);
  };

  /* ---------- Header ---------- */
  const header = $('#header');
  let lastY = window.scrollY;
  function onScroll() {
    const y = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', y > 24);
      const menuOpen = document.body.classList.contains('is-menu');
      const megaOpen = !!$('.nav__drop.is-open');
      header.classList.toggle('is-hidden', y > 600 && y > lastY + 4 && !menuOpen && !megaOpen);
      if (y < lastY - 4) header.classList.remove('is-hidden');
    }
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mega menu */
  $$('.nav__drop').forEach((drop) => {
    const btn = $('button', drop);
    let t;
    const open = (v) => { drop.classList.toggle('is-open', v); btn.setAttribute('aria-expanded', String(v)); };
    btn.addEventListener('click', () => open(!drop.classList.contains('is-open')));
    if (finePointer) {
      drop.addEventListener('mouseenter', () => { clearTimeout(t); open(true); });
      drop.addEventListener('mouseleave', () => { t = setTimeout(() => open(false), 180); });
    }
    document.addEventListener('click', (e) => { if (!drop.contains(e.target)) open(false); });
    drop.addEventListener('keydown', (e) => { if (e.key === 'Escape') { open(false); btn.focus(); } });
    drop.addEventListener('focusout', (e) => { if (!drop.contains(e.relatedTarget)) open(false); });
  });

  /* Mobile menu */
  const burger = $('.burger');
  const mmenu = $('#mmenu');
  function setMenu(v) {
    document.body.classList.toggle('is-menu', v);
    document.body.classList.toggle('is-locked', v);
    burger && burger.setAttribute('aria-expanded', String(v));
    burger && burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    mmenu && mmenu.setAttribute('aria-hidden', String(!v));
    if (header) header.classList.toggle('is-solid', v || header.dataset.solid === '1');
  }
  if (header && header.classList.contains('is-solid')) header.dataset.solid = '1';
  burger && burger.addEventListener('click', () => setMenu(!document.body.classList.contains('is-menu')));
  mmenu && $$('a', mmenu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('is-menu')) setMenu(false); });
  window.addEventListener('resize', () => { if (window.innerWidth > 980 && document.body.classList.contains('is-menu')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }),
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
  );
  window.MG_reveal = (els) => els.forEach((el) => io.observe(el));
  MG_reveal($$('[data-reveal], .clip-reveal, .tchart'));

  /* ---------- Counters ---------- */
  const cio = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target, end = +el.dataset.count;
      cio.unobserve(el);
      if (reduce) return;
      const dur = 1800, t0 = performance.now();
      const tick = (t) => {
        const p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 4);
        el.textContent = Math.round(end * e).toLocaleString('en-IN');
        if (p < 1) requestAnimationFrame(tick);
      };
      el.textContent = '0';
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));

  /* ---------- Statement words light up as you scroll ---------- */
  $$('[data-words]').forEach((p) => {
    const words = p.textContent.trim().split(/\s+/);
    p.innerHTML = words.map((w) => `<span class="w">${w}</span>`).join(' ');
    const spans = $$('.w', p);
    if (reduce) { spans.forEach((s) => s.classList.add('on')); return; }
    const update = () => {
      const r = p.getBoundingClientRect(), vh = window.innerHeight;
      const prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const n = Math.round(prog * spans.length);
      spans.forEach((s, i) => s.classList.toggle('on', i < n));
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  });

  /* ---------- Process steps swap the sticky image ---------- */
  const steps = $$('.step');
  if (steps.length) {
    const imgs = $$('.process__media img');
    const num = $('[data-step-num]'), lab = $('[data-step-label]');
    const sio = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const i = +en.target.dataset.step;
        steps.forEach((s, k) => s.classList.toggle('on', k === i));
        imgs.forEach((im, k) => im.classList.toggle('on', k === i));
        if (num) num.textContent = String(i + 1).padStart(2, '0');
        if (lab) lab.innerHTML = en.target.dataset.label;
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => sio.observe(s));
  }

  /* ---------- Parallax ---------- */
  const px = $$('[data-parallax]');
  if (px.length && !reduce) {
    let ticking = false;
    const run = () => {
      px.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        el.style.transform = `translate3d(0, ${(-r.top * +el.dataset.parallax).toFixed(1)}px, 0)`;
      });
      ticking = false;
    };
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(run); } }, { passive: true });
    run();
  }

  /* ---------- Pointer effects (desktop only) ---------- */
  if (finePointer && !reduce) {
    // cursor-following glow
    document.addEventListener('pointermove', (e) => {
      const el = e.target.closest && e.target.closest('[data-glow], .pcard');
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }, { passive: true });

    // magnetic buttons
    $$('[data-magnetic]').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
      });
      b.addEventListener('pointerleave', () => { b.style.transform = ''; });
    });

    // 3D tilt on hero spiral
    const tilt = $('[data-tilt]');
    if (tilt) {
      const inner = $('.spiral__tilt', tilt);
      const hero = tilt.closest('section') || document;
      hero.addEventListener('pointermove', (e) => {
        const x = e.clientX / window.innerWidth - 0.5, y = e.clientY / window.innerHeight - 0.5;
        inner.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
      });
      hero.addEventListener('pointerleave', () => { inner.style.transform = ''; });
    }
    $$('[data-tilt-soft]').forEach((c) => {
      c.addEventListener('pointermove', (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
      });
      c.addEventListener('pointerleave', () => { c.style.transform = ''; });
    });
  }

  /* Spiral draw-in: measure path lengths */
  $$('.spiral__draw path, .spiral__draw circle').forEach((p) => {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength())); } catch (e) { /* ignore */ }
  });

  /* ---------- Smooth accordions ---------- */
  $$('.acc details').forEach((d) => {
    const sum = $('summary', d), body = $('.acc__body', d);
    if (!body || reduce) return;
    sum.addEventListener('click', (e) => {
      e.preventDefault();
      if (d.open) {
        const h = body.scrollHeight;
        body.animate([{ height: h + 'px' }, { height: '0px' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }).onfinish = () => { d.open = false; };
      } else {
        d.open = true;
        const h = body.scrollHeight;
        body.animate([{ height: '0px' }, { height: h + 'px' }], { duration: 480, easing: 'cubic-bezier(.22,1,.36,1)' });
      }
    });
  });

  /* Year */
  $$('[data-year]').forEach((y) => { y.textContent = new Date().getFullYear(); });

  /* Ready */
  const ready = () => requestAnimationFrame(() => document.documentElement.classList.add('is-ready'));
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(() => document.documentElement.classList.add('is-ready'), 1200); // safety net

  renderBadges(RFQ.read());
})();
