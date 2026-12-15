/* Contact page: enquiry form. Sends via WhatsApp or email (no server needed). */
(function () {
  'use strict';
  const form = document.getElementById('enquiryForm');
  if (!form) return;
  const WA = form.dataset.wa, EMAIL = form.dataset.email;
  const f = form.elements;

  // Prefill product from ?product=
  const product = new URLSearchParams(location.search).get('product');
  if (product) {
    f.product.value = product.slice(0, 120);
    if (!f.message.value) f.message.value = `I would like a quotation for ${product.slice(0, 120)}.\nSize / grade / quantity: `;
  }

  const rules = {
    name: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name.'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'),
    message: (v) => (v.trim().length >= 5 ? '' : 'Please tell us your requirement.'),
  };
  function validate() {
    let first = null;
    Object.keys(rules).forEach((k) => {
      const el = f[k], box = el.closest('.field'), m = rules[k](el.value);
      box.classList.toggle('err', !!m);
      box.querySelector('.msg').textContent = m;
      el.setAttribute('aria-invalid', String(!!m));
      if (m && !first) first = el;
    });
    if (first) first.focus();
    return !first;
  }
  form.addEventListener('input', (e) => {
    const box = e.target.closest('.field');
    if (box && box.classList.contains('err')) { box.classList.remove('err'); box.querySelector('.msg').textContent = ''; }
  });

  function compose() {
    const v = (k) => f[k].value.trim();
    return [
      'Hello More Grow Oil & Gas, I would like a quotation.',
      '',
      `Name: ${v('name')}`,
      v('company') ? `Company: ${v('company')}` : null,
      `Email: ${v('email')}`,
      v('phone') ? `Phone: ${v('phone')}` : null,
      v('product') ? `Product: ${v('product')}` : null,
      '',
      v('message'),
    ].filter((l) => l !== null).join('\n');
  }

  let via = 'whatsapp';
  form.querySelectorAll('[data-via]').forEach((b) => b.addEventListener('click', () => { via = b.dataset.via; }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate()) return;
    const text = compose();
    if (via === 'email') {
      const subj = `Enquiry from ${f.company.value.trim() || f.name.value.trim()}`;
      window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subj)}&body=${encodeURIComponent(text)}`;
    } else {
      window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    }
    form.querySelector('.form__ok').classList.add('show');
  });
})();
