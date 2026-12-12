/* Products page: tabs, search, cards, detail drawer, enquiry list */
(function () {
  'use strict';
  const { categories, products, contact } = window.MG;
  const RFQ = window.MG_RFQ;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const catName = (id) => (categories.find((c) => c.id === id) || {}).name || '';
  const ICON_PLUS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>';
  const ICON_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';
  const ICON_ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  const tabs = $('#tabs'), grid = $('#grid'), q = $('#q');
  let current = 'all';

  // Tabs
  const allTabs = [{ id: 'all', name: 'All' }, ...categories];
  tabs.innerHTML = allTabs
    .map((c) => {
      const n = c.id === 'all' ? products.length : products.filter((p) => p.cat === c.id).length;
      return `<button class="tab" role="tab" type="button" data-cat="${c.id}" aria-selected="false">${esc(c.name)} <small>${n}</small></button>`;
    })
    .join('');
  tabs.addEventListener('click', (e) => {
    const b = e.target.closest('.tab');
    if (!b) return;
    setCat(b.dataset.cat, true);
  });

  function setCat(id, push) {
    if (!allTabs.some((c) => c.id === id)) id = 'all';
    current = id;
    tabs.querySelectorAll('.tab').forEach((t) => {
      const on = t.dataset.cat === id;
      t.setAttribute('aria-selected', String(on));
      if (on && push) t.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
    });
    const c = categories.find((x) => x.id === id);
    $('#catEyebrow').textContent = c ? 'Category' : 'All products';
    $('#catTitle').textContent = c ? c.name : 'Everything we make';
    $('#catBlurb').textContent = c ? c.blurb : 'Sealing and piping components made to ASME, API, ASTM and EN standards, or to your drawing.';
    if (push) history.replaceState(null, '', id === 'all' ? location.pathname : '#' + id);
    render();
  }

  function cardHTML(p, i) {
    const added = RFQ.has(p.id);
    return `<article class="pcard" style="--i:${i}">
      <button class="pcard__img" type="button" data-open="${p.id}" aria-label="View ${esc(p.name)} details">
        <span class="pcard__tag">${esc(p.tag)}</span>
        <img src="/assets/img/${p.image}.webp" alt="${esc(p.name)}" loading="lazy">
      </button>
      <div class="pcard__body">
        <span class="pcard__cat">${esc(catName(p.cat))}</span>
        <h3 class="pcard__name">${esc(p.name)}</h3>
      </div>
      <div class="pcard__foot">
        <button class="link-arrow" type="button" data-open="${p.id}"><span>Specs</span>${ICON_ARROW}</button>
        <button class="add${added ? ' is-added' : ''}" type="button" data-add="${p.id}" aria-pressed="${added}">${added ? ICON_CHECK + ' Added' : ICON_PLUS + ' Enquire'}</button>
      </div>
    </article>`;
  }

  function render() {
    const term = q.value.trim().toLowerCase();
    const list = products.filter((p) => {
      if (current !== 'all' && p.cat !== current) return false;
      if (!term) return true;
      const hay = (p.name + ' ' + p.tag + ' ' + p.desc + ' ' + catName(p.cat) + ' ' + p.specs.map((s) => s.join(' ')).join(' ')).toLowerCase();
      return term.split(/\s+/).every((t) => hay.includes(t));
    });
    grid.innerHTML = list.length
      ? list.map(cardHTML).join('')
      : `<div class="empty"><b>No products match "${esc(q.value)}"</b>We probably still make it. <a href="/contact#quote" style="color:var(--blue);font-weight:600">Send us your requirement →</a></div>`;
    $('#catCount').textContent = `${list.length} product${list.length === 1 ? '' : 's'}`;
  }

  let qt;
  q.addEventListener('input', () => { clearTimeout(qt); qt = setTimeout(render, 120); });

  // Card actions
  grid.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]');
    if (add) {
      const id = add.dataset.add, on = RFQ.toggle(id);
      add.classList.toggle('is-added', on);
      add.setAttribute('aria-pressed', String(on));
      add.innerHTML = on ? ICON_CHECK + ' Added' : ICON_PLUS + ' Enquire';
      const p = products.find((x) => x.id === id);
      window.MG_toast(on ? `${p.name} added to enquiry` : `${p.name} removed`);
      return;
    }
    const open = e.target.closest('[data-open]');
    if (open) openDrawer(open.dataset.open, open);
  });

  // Drawer
  const drawer = $('#drawer'), scrim = $('#scrim'), dAdd = $('#dAdd');
  let active = null, lastFocus = null;
  function syncAdd() {
    const on = RFQ.has(active);
    dAdd.innerHTML = on ? ICON_CHECK + ' In your enquiry' : ICON_PLUS + ' Add to enquiry';
    dAdd.classList.toggle('btn--gold', on);
    dAdd.classList.toggle('btn--blue', !on);
  }
  function openDrawer(id, from) {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    active = id;
    lastFocus = from || document.activeElement;
    $('#dCat').textContent = catName(p.cat) + ' · ' + p.tag;
    $('#dTitle').textContent = p.name;
    $('#dDesc').textContent = p.desc;
    const img = $('#dImg');
    img.src = `/assets/img/${p.image}.webp`;
    img.alt = p.name;
    $('#dSpecs').innerHTML = p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('');
    $('#dWa').href = `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hello! I'd like a quote for: ${p.name}.`)}`;
    syncAdd();
    drawer.classList.add('open');
    scrim.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    $('.drawer__body', drawer).scrollTop = 0;
    history.replaceState(null, '', '#' + (current === 'all' ? 'all' : current) + '/' + id);
    setTimeout(() => $('#dClose').focus(), 50);
  }
  function closeDrawer() {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    scrim.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    history.replaceState(null, '', current === 'all' ? location.pathname : '#' + current);
    active = null;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  $('#dClose').addEventListener('click', closeDrawer);
  scrim.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') closeDrawer();
    if (e.key === 'Tab') {
      const f = Array.from(drawer.querySelectorAll('button, a[href]'));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  dAdd.addEventListener('click', () => {
    const on = RFQ.toggle(active);
    syncAdd();
    const p = products.find((x) => x.id === active);
    window.MG_toast(on ? `${p.name} added to enquiry` : `${p.name} removed`);
  });

  RFQ.on(() => {
    grid.querySelectorAll('[data-add]').forEach((b) => {
      const on = RFQ.has(b.dataset.add);
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', String(on));
      b.innerHTML = on ? ICON_CHECK + ' Added' : ICON_PLUS + ' Enquire';
    });
    if (active) syncAdd();
  });

  // Deep links: #gaskets, #gaskets/spiral-wound-gasket, #all/flange-id
  function fromHash() {
    const [cat, pid] = decodeURIComponent(location.hash.slice(1)).split('/');
    setCat(cat || 'all', false);
    if (pid) openDrawer(pid);
    else closeDrawer();
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();
