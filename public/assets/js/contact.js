/* Contact page: enquiry list + RFQ form (sends via WhatsApp or email) */
(function () {
  'use strict';
  const { products, contact } = window.MG;
  const RFQ = window.MG_RFQ;
  const $ = (s, c = document) => c.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const listEl = $('#rfqList');
  const form = $('#rfqForm');

  function renderList() {
    const items = RFQ.read().map((x) => ({ ...x, p: products.find((p) => p.id === x.id) })).filter((x) => x.p);
    if (!items.length) {
      listEl.innerHTML = `<div class="rfq-empty">Your list is empty. <a href="/products" style="color:var(--blue);font-weight:600">Browse the catalogue</a> and tap <b>Enquire</b> to add products, or just describe your requirement below.</div>`;
      return;
    }
    listEl.innerHTML = items
      .map(
        (x) => `<div class="rfq-item" data-id="${x.id}">
          <img src="/assets/img/${x.p.image}.webp" alt="" width="56" height="56">
          <div><b>${esc(x.p.name)}</b><input type="text" value="${esc(x.note || '')}" placeholder="Size, grade, qty…" aria-label="Details for ${esc(x.p.name)}" data-note></div>
          <button type="button" aria-label="Remove ${esc(x.p.name)}" data-remove><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg></button>
        </div>`
      )
      .join('');
  }
  listEl.addEventListener('click', (e) => {
    const r = e.target.closest('[data-remove]');
    if (r) RFQ.remove(r.closest('.rfq-item').dataset.id);
  });
  listEl.addEventListener('change', (e) => {
    if (e.target.matches('[data-note]')) {
      // write without re-render to keep focus
      const id = e.target.closest('.rfq-item').dataset.id;
      const list = RFQ.read().map((x) => (x.id === id ? { ...x, note: e.target.value } : x));
      try { localStorage.setItem('mg_rfq_v1', JSON.stringify(list)); } catch (err) { /* ignore */ }
    }
  });
  RFQ.on(renderList);
  renderList();

  // Validation
  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email.'),
    message: (v, hasItems) => (v.trim().length >= 5 || hasItems ? '' : 'Please describe your requirement.'),
  };
  function validate() {
    const hasItems = RFQ.read().length > 0;
    let firstBad = null;
    Object.keys(rules).forEach((k) => {
      const el = form.elements[k], f = el.closest('.field'), m = rules[k](el.value, hasItems);
      f.classList.toggle('err', !!m);
      $('.msg', f).textContent = m;
      el.setAttribute('aria-invalid', String(!!m));
      if (m && !firstBad) firstBad = el;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }
  form.addEventListener('input', (e) => {
    const f = e.target.closest('.field');
    if (f && f.classList.contains('err')) { f.classList.remove('err'); $('.msg', f).textContent = ''; }
  });

  function compose() {
    const v = (k) => form.elements[k].value.trim();
    // read notes straight from inputs so unsaved edits are included
    const notes = {};
    listEl.querySelectorAll('.rfq-item').forEach((row) => { notes[row.dataset.id] = $('[data-note]', row).value.trim(); });
    const items = RFQ.read().map((x) => {
      const p = products.find((pp) => pp.id === x.id);
      const n = notes[x.id] != null ? notes[x.id] : x.note;
      return p ? `• ${p.name}${n ? ' (' + n + ')' : ''}` : null;
    }).filter(Boolean);
    const lines = [
      'Hello More Grow Oil & Gas, I would like a quotation.',
      '',
      `Name: ${v('name')}`,
      v('company') ? `Company: ${v('company')}` : null,
      `Email: ${v('email')}`,
      v('phone') ? `Phone: ${v('phone')}` : null,
      v('country') ? `Country: ${v('country')}` : null,
      `Role: ${v('type')}`,
      items.length ? '' : null,
      items.length ? 'Products:' : null,
      ...items,
      v('message') ? '' : null,
      v('message') ? `Requirement: ${v('message')}` : null,
    ].filter((l) => l !== null && l !== false && l !== undefined);
    return lines.join('\n');
  }

  let via = 'whatsapp';
  form.querySelectorAll('[data-via]').forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    const text = compose();
    if (via === 'email') {
      const subj = `Quotation request — ${form.elements.company.value.trim() || form.elements.name.value.trim()}`;
      window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    window.MG_toast('Enquiry ready. Just press send in your app.');
  });
})();
