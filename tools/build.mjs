// Static site builder for More Grow Oil & Gas.
// Composes src/pages/*.html with the shared layout, and generates the product
// catalogue pages from public/assets/js/data.js. Output goes to public/.
// Usage: node tools/build.mjs
import { readFileSync, writeFileSync, readdirSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pub = join(root, 'public');
const SITE = 'https://www.moregrowoilandgas.com';
const V = Date.now().toString(36); // cache-bust

const ctx = {};
new Function('window', readFileSync(join(pub, 'assets/js/data.js'), 'utf8'))(ctx);
const { categories, products, bx, bxMaterials, contact } = ctx.MG;

const esc = (s) => String(s).replace(/&(?!amp;|lt;|gt;|quot;|#)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const img = (name) => `/assets/img/${name}.webp`;
const inCat = (id) => products.filter((p) => p.cat === id);
const catUrl = (c) => `/products/${c.id}`;
const prodUrl = (p) => `/products/${p.cat}/${p.id}`;
const waLink = (text) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;

const icons = {
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  arrowUR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3ZM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 2.2 12C2.2 6.6 6.6 2.2 12 2.2c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.4-4.4 9.8-9.8 9.8Zm8.4-18.2A11.8 11.8 0 0 0 12 0C5.5 0 .1 5.3.1 11.9c0 2.1.5 4.1 1.6 5.9L0 24l6.3-1.7c1.7.9 3.7 1.4 5.7 1.4 6.5 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.5-8.4Z"/></svg>',
  li: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5ZM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0Z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1" fill="currentColor"/></svg>',
  fb: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>',
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  headset: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2v2ZM3 15a2 2 0 0 0 2 2h1v-6H5a2 2 0 0 0-2 2v2Z"/><path d="M18 17v1a3 3 0 0 1-3 3h-3"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.1V17h6v-.2c0-.8.4-1.6 1-2.1A7 7 0 0 0 12 2Z"/></svg>',
  truck: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 4h14v12H1zM15 9h4l4 4v3h-8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>',
  tag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8Z"/><circle cx="7" cy="7" r="1.5"/></svg>',
};

const SOCIAL = [
  ['li', 'LinkedIn', 'https://www.linkedin.com/in/more-grow-oil-and-gas-b95431293'],
  ['ig', 'Instagram', 'https://www.instagram.com/moregrow_oilandgas'],
  ['fb', 'Facebook', 'https://www.facebook.com/profile.php?id=100087414143360'],
];

/* ---------------- Layout ---------------- */
function header(section) {
  const cur = (id) => (id === section ? ' aria-current="page"' : '');
  const catLinks = categories.map((c) => `<a href="${catUrl(c)}">${c.name}</a>`).join('');
  return `<a class="skip" href="#main">Skip to content</a>
<div class="topbar">
  <div class="wrap topbar__in">
    <div class="topbar__info">
      <a href="tel:${contact.phone}">${icons.phone}${contact.phoneDisplay}</a>
      <a class="topbar__mail" href="mailto:${contact.email}">${icons.mail}${contact.email}</a>
      <span class="topbar__hours">${icons.clock}Open 7 days a week</span>
    </div>
    <div class="topbar__social">${SOCIAL.map(([k, l, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${l}">${icons[k]}</a>`).join('')}</div>
  </div>
</div>
<header class="header" id="header">
  <div class="wrap header__in">
    <a class="logo" href="/" aria-label="More Grow Oil &amp; Gas, home"><img src="/assets/img/logo.png" alt="More Grow Oil &amp; Gas" width="202" height="44"></a>
    <nav class="nav" aria-label="Main">
      <a href="/"${cur('home')}>Home</a>
      <a href="/about"${cur('about')}>About Us</a>
      <div class="drop${section === 'products' ? ' is-current' : ''}">
        <button type="button" aria-expanded="false" aria-haspopup="true">Products ${icons.chev}</button>
        <div class="drop__menu">${catLinks}<a href="/products"><b>All products</b></a></div>
      </div>
      <a href="/technical"${cur('technical')}>Technical Data</a>
      <a href="/contact"${cur('contact')}>Contact Us</a>
    </nav>
    <a class="btn btn--primary btn--sm" href="/contact">Get a Quote</a>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mnav"><span></span><span></span><span></span></button>
  </div>
</header>
<nav class="mnav" id="mnav" aria-label="Mobile">
  <a href="/">Home</a>
  <a href="/about">About Us</a>
  <a href="/products">Products</a>
  <div class="sub">${catLinks}</div>
  <a href="/technical">Technical Data</a>
  <a href="/contact">Contact Us</a>
  <div class="btns">
    <a class="btn btn--primary" href="/contact">Get a Quote</a>
    <a class="btn btn--wa" href="${waLink("Hello! I'd like to enquire about your products.")}" target="_blank" rel="noopener">${icons.wa} WhatsApp Us</a>
  </div>
</nav>`;
}

function footer() {
  return `<footer class="footer">
  <div class="wrap footer__top">
    <div>
      <a class="footer__brand" href="/"><img src="/assets/img/mg-mark.png" alt="" width="40" height="45"><span>MORE GROW<small>OIL &amp; GAS</small></span></a>
      <p>Manufacturer, supplier and exporter of gaskets, O-rings, seal rings, gland packing, nut bolts, flanges and pipes, serving 647+ clients in 44 countries.</p>
      <div class="social">${SOCIAL.map(([k, l, u]) => `<a href="${u}" target="_blank" rel="noopener" aria-label="${l}">${icons[k]}</a>`).join('')}<a href="https://wa.me/${contact.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${icons.wa}</a></div>
    </div>
    <div>
      <h4>Products</h4>
      <ul>${categories.map((c) => `<li><a href="${catUrl(c)}">${c.name}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h4>Quick Links</h4>
      <ul>
        <li><a href="/about">About Us</a></li>
        <li><a href="/about#quality">Quality Policy</a></li>
        <li><a href="/about#facility">Our Facility</a></li>
        <li><a href="/technical">Technical Data</a></li>
        <li><a href="/contact">Contact Us</a></li>
      </ul>
    </div>
    <div>
      <h4>Contact Us</h4>
      <ul>
        <li><address>${esc(contact.address)}</address></li>
        <li><a href="tel:${contact.phone}">${contact.phoneDisplay}</a></li>
        <li><a href="tel:${contact.phone2}">${contact.phone2Display}</a></li>
        <li><a href="mailto:${contact.email}">${contact.email}</a></li>
      </ul>
    </div>
  </div>
  <div class="wrap footer__bot">
    <span>© <span data-year>2026</span> More Grow Oil &amp; Gas. All rights reserved.</span>
    <span>Mumbai, Maharashtra, India</span>
  </div>
</footer>
<a class="wa-float" href="${waLink("Hello! I'd like to enquire about your products.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icons.wa}</a>`;
}

function head({ title, desc, path, image = '/assets/img/og.jpg' }) {
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'More Grow Oil & Gas',
    url: SITE,
    logo: SITE + '/assets/img/icon-512.png',
    email: contact.email,
    telephone: contact.phoneDisplay,
    address: { '@type': 'PostalAddress', streetAddress: 'Office No. 8, Avadhut Ramnagar Building, Alkapuri Road, Nalasopara East', addressLocality: 'Palghar', addressRegion: 'Maharashtra', postalCode: '401209', addressCountry: 'IN' },
    sameAs: SOCIAL.map((s) => s[2]),
  };
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE + path}">
<meta name="theme-color" content="#004aad">
<meta property="og:type" content="website">
<meta property="og:site_name" content="More Grow Oil &amp; Gas">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${SITE + path}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Montserrat:wght@600;700&display=swap">
<link rel="stylesheet" href="/assets/css/style.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(org)}</script>`;
}

function page({ file, title, desc, path, section, body, scripts = [], bare = false }) {
  const js = ['/assets/js/main.js', ...scripts].map((s) => `<script src="${s}?v=${V}" defer></script>`).join('\n');
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head({ title, desc, path })}
</head>
<body>
${bare ? '' : header(section)}
<main id="main">
${body.trim()}
</main>
${bare ? '' : footer()}
${js}
</body>
</html>
`;
  const out = join(pub, file);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  built.push(path);
}
const built = [];

/* ---------------- Reusable blocks ---------------- */
export const pagebar = (title, crumbs) => `<section class="pagebar"><div class="wrap">
  <h1 class="h1">${title}</h1>
  <nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a>${crumbs.map(([l, u]) => `<span>/</span>${u ? `<a href="${u}">${l}</a>` : `<span>${l}</span>`}`).join('')}</nav>
</div></section>`;

const ctaBand = (title = 'Looking for a reliable supplier?', text = 'Send us your requirement and our team will reply with a detailed quotation.') => `<section class="cta"><div class="wrap cta__in">
  <div><h2>${title}</h2><p>${text}</p></div>
  <div class="btns"><a class="btn btn--white" href="/contact">Request a Quote</a><a class="btn btn--ghost" href="tel:${contact.phone}">${icons.phone} ${contact.phoneDisplay}</a></div>
</div></section>`;

const catCard = (c) => `<a class="card" href="${catUrl(c)}">
  <div class="card__img card__img--cover"><img src="${img(c.image)}" alt="${c.name}" width="400" height="300" loading="lazy"></div>
  <div class="card__body"><h3 class="h3">${c.name}</h3><p>${esc(c.blurb)}</p><span class="more">View products ${icons.arrow}</span></div>
</a>`;

const prodCard = (p) => `<a class="card" href="${prodUrl(p)}">
  <div class="card__img"><img src="${img(p.image)}" alt="${esc(p.name)}" width="300" height="225" loading="lazy"></div>
  <div class="card__body"><h3 class="h3">${esc(p.name)}</h3><span class="more">View details ${icons.arrow}</span></div>
</a>`;

function sidebar(activeCat, activeProd) {
  const cats = categories
    .map((c) => `<a href="${catUrl(c)}"${c.id === activeCat && !activeProd ? ' aria-current="page"' : ''}>${c.name}<small>${inCat(c.id).length}</small></a>`)
    .join('');
  let list = '';
  if (activeCat && activeProd) {
    const c = categories.find((x) => x.id === activeCat);
    list = `<div class="side__box"><h3>${c.name}</h3>${inCat(c.id).map((p) => `<a href="${prodUrl(p)}"${p.id === activeProd ? ' aria-current="page"' : ''}>${esc(p.name)}</a>`).join('')}</div>`;
  }
  return `<aside class="side">
  ${list}
  <div class="side__box"><h3>Product Categories</h3><a href="/products"${!activeCat ? ' aria-current="page"' : ''}>All Products<small>${products.length}</small></a>${cats}</div>
  <div class="side__help"><h3>Need help choosing?</h3><p>Our team will help you select the right material and size.</p><a href="tel:${contact.phone}">${contact.phoneDisplay}</a><a href="mailto:${contact.email}">${contact.email}</a></div>
</aside>`;
}

/* ---------------- Technical tables ---------------- */
const tech = {
  bx: () => `<div class="table-wrap"><table class="table--num">
<thead><tr><th rowspan="2">Ring No.</th><th colspan="6">Nominal size by pressure rating (PSI)</th><th rowspan="2">OD</th><th rowspan="2">H</th><th rowspan="2">A</th><th rowspan="2">ODT</th><th rowspan="2">C</th><th rowspan="2">D</th><th rowspan="2">E</th><th rowspan="2">G</th><th rowspan="2">N</th><th rowspan="2">Wt (kg)</th></tr>
<tr><th>2000</th><th>3000</th><th>5000</th><th>10000</th><th>15000</th><th>20000</th></tr></thead>
<tbody>${bx.map(([r, s, ...d]) => `<tr><td>${r}</td>${s.map((v) => (v ? `<td>${v}</td>` : '<td class="e">–</td>')).join('')}${d.map((v, i) => (v === '' ? '<td class="e">–</td>' : `<td>${i < 9 ? Number(v).toFixed(3) : v}</td>`)).join('')}</tr>`).join('')}</tbody>
</table></div>`,
  bxmat: () => `<div class="table-wrap"><table class="table--num">
<thead><tr><th>Material</th><th>Identification</th><th>UNS No.</th><th>Max. hardness (HB)</th><th>Max. hardness (HRB)</th></tr></thead>
<tbody>${bxMaterials.map((r) => `<tr>${r.map((v) => `<td>${v}</td>`).join('')}</tr>`).join('')}</tbody>
</table></div>`,
};

/* ---------------- Build ---------------- */
for (const f of ['products.html', 'products']) rmSync(join(pub, f), { recursive: true, force: true });

// 1. Hand-written pages
const srcDir = join(root, 'src/pages');
for (const f of readdirSync(srcDir).filter((f) => f.endsWith('.html'))) {
  let raw = readFileSync(join(srcDir, f), 'utf8');
  const m = raw.match(/^<!--(\{[\s\S]*?\})-->\s*/);
  if (!m) throw new Error('Missing front matter in ' + f);
  const meta = JSON.parse(m[1]);
  raw = raw
    .slice(m[0].length)
    .replace(/\{\{icon:(\w+)\}\}/g, (_, k) => {
      if (!icons[k]) throw new Error(`Unknown icon ${k} in ${f}`);
      return icons[k];
    })
    .replace(/\{\{tech:(\w+)\}\}/g, (_, k) => tech[k]())
    .replace('{{categories}}', categories.map(catCard).join(''))
    .replace('{{cta}}', ctaBand())
    .replace(/\{\{pagebar:([^|}]+)\|([^}]+)\}\}/g, (_, t, c) => pagebar(t, [[c]]));
  const name = f.replace('.html', '');
  page({ ...meta, file: f, path: name === 'index' ? '/' : '/' + name, body: raw });
}

// 2. Products overview
page({
  file: 'products.html',
  path: '/products',
  section: 'products',
  title: 'Products | Gaskets, O-Rings, Nut Bolts, Flanges & Pipes | More Grow Oil & Gas',
  desc: 'Browse our full range of gaskets, O-rings, seal rings, gland packing, nut bolts, flanges and pipes, manufactured to ASME, API and ASTM standards.',
  body: `${pagebar('Our Products', [['Products']])}
<section class="sec"><div class="wrap layout">
  ${sidebar()}
  <div>
    ${categories
      .map(
        (c) => `<div class="cat-block">
      <div class="cat-block__head"><div><h2 class="h2" style="font-size:26px">${c.name}</h2><p>${esc(c.blurb)}</p></div><a class="more" href="${catUrl(c)}">View all ${inCat(c.id).length} ${icons.arrow}</a></div>
      <div class="grid grid--3">${inCat(c.id).slice(0, 3).map(prodCard).join('')}</div>
    </div>`
      )
      .join('')}
  </div>
</div></section>
${ctaBand()}`,
});

// 3. Category pages
for (const c of categories) {
  page({
    file: `products/${c.id}.html`,
    path: catUrl(c),
    section: 'products',
    title: `${c.name} Manufacturer & Supplier in India | More Grow Oil & Gas`,
    desc: c.blurb,
    body: `${pagebar(c.name, [['Products', '/products'], [c.name]])}
<section class="sec"><div class="wrap layout">
  ${sidebar(c.id)}
  <div>
    <p class="lead" style="margin-bottom:28px">${esc(c.blurb)}</p>
    <div class="grid grid--3">${inCat(c.id).map(prodCard).join('')}</div>
  </div>
</div></section>
${ctaBand()}`,
  });
}

// 4. Product pages
for (const p of products) {
  const c = categories.find((x) => x.id === p.cat);
  const related = inCat(c.id).filter((x) => x.id !== p.id).slice(0, 3);
  const msg = `Hello! I'd like a quotation for ${p.name}.`;
  page({
    file: `products/${c.id}/${p.id}.html`,
    path: prodUrl(p),
    section: 'products',
    title: `${p.name} | ${c.name} | More Grow Oil & Gas`,
    desc: p.desc.slice(0, 155),
    body: `${pagebar(esc(p.name), [['Products', '/products'], [c.name, catUrl(c)], [esc(p.name)]])}
<section class="sec"><div class="wrap layout">
  ${sidebar(c.id, p.id)}
  <div>
    <div class="pdetail">
      <div class="pdetail__img"><img src="${img(p.image)}" alt="${esc(p.name)}" width="500" height="500"></div>
      <div class="pdetail__info">
        ${p.tag ? `<span class="tag">${esc(p.tag)}</span>` : ''}
        <h2 class="h2" style="font-size:28px">${esc(p.name)}</h2>
        <p class="muted">${esc(p.desc)}</p>
        <div class="btns">
          <a class="btn btn--primary" href="/contact?product=${encodeURIComponent(p.name)}">Send Enquiry</a>
          <a class="btn btn--wa" href="${waLink(msg)}" target="_blank" rel="noopener">${icons.wa} WhatsApp</a>
        </div>
      </div>
    </div>
    ${p.specs && p.specs.length ? `<h3 class="h3" style="margin:40px 0 16px">Specifications</h3>
    <div class="table-wrap"><table class="spec"><tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>` : ''}
    ${related.length ? `<h3 class="h3" style="margin:48px 0 16px">Related Products</h3><div class="grid grid--3">${related.map(prodCard).join('')}</div>` : ''}
  </div>
</div></section>
${ctaBand()}`,
  });
}

// Sanity check: every referenced image exists
for (const n of [...categories.map((c) => c.image), ...products.map((p) => p.image)]) {
  if (!existsSync(join(pub, img(n)))) throw new Error('Missing image ' + n);
}

// sitemap + robots
writeFileSync(
  join(pub, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${built
    .filter((p) => p !== '/404')
    .map((p) => `  <url><loc>${SITE}${p}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(join(pub, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${built.length} pages.`);
