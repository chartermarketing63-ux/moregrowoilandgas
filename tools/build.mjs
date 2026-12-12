// Static site builder: composes src/pages/*.html with shared layout into public/.
// Usage: node tools/build.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://www.moregrowoilandgas.com';
const V = Date.now().toString(36); // cache-bust

// Load catalogue data for the mega menu
const ctx = { window: {} };
new Function('window', readFileSync(join(root, 'public/assets/js/data.js'), 'utf8'))(ctx.window);
const { categories, products, contact } = ctx.window.MG;

export const icons = {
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


// Code-drawn spiral wound gasket (hero visual)
function spiralSVG() {
  const C = 300;
  const arch = (r0, r1, turns, phase = 0, steps = 900) => {
    let d = '';
    for (let i = 0; i <= steps; i++) {
      const t = i / steps, a = phase + t * turns * Math.PI * 2, r = r0 + (r1 - r0) * t;
      d += (i ? 'L' : 'M') + (C + r * Math.cos(a)).toFixed(1) + " " + (C + r * Math.sin(a)).toFixed(1);
    }
    return d;
  };
  const ticks = Array.from({ length: 120 }, (_, i) => {
    const a = (i / 120) * Math.PI * 2, r1 = 286, r2 = i % 10 === 0 ? 274 : 280;
    return `M${(C + r1 * Math.cos(a)).toFixed(1)} ${(C + r1 * Math.sin(a)).toFixed(1)}L${(C + r2 * Math.cos(a)).toFixed(1)} ${(C + r2 * Math.sin(a)).toFixed(1)}`;
  }).join('');
  const label = 'MORE GROW OIL & GAS · SPIRAL WOUND · ASME B16.20 · SS316 / GRAPHITE · EN 10204 3.1 · ';
  return `<div class="spiral" data-tilt aria-hidden="true"><div class="spiral__tilt">
<svg viewBox="0 0 600 600">
  <defs>
    <linearGradient id="gGold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e7b8"/><stop offset=".4" stop-color="#d4b06a"/><stop offset=".65" stop-color="#8a6a34"/><stop offset="1" stop-color="#ecd9a2"/></linearGradient>
    <linearGradient id="gSteel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9d0de"/><stop offset=".5" stop-color="#5d6880"/><stop offset="1" stop-color="#aeb7c9"/></linearGradient>
    <radialGradient id="gCore" cx=".5" cy=".5" r=".5"><stop offset=".55" stop-color="#0b5fd6" stop-opacity=".0"/><stop offset=".75" stop-color="#0b5fd6" stop-opacity=".22"/><stop offset="1" stop-color="#0b5fd6" stop-opacity="0"/></radialGradient>
    <filter id="sh" x="-10%" y="-10%" width="120%" height="120%"><feDropShadow dx="0" dy="18" stdDeviation="18" flood-color="#050a1a" flood-opacity=".22"/></filter>
    <path id="tp" d="M300 300m-262 0a262 262 0 1 1 524 0a262 262 0 1 1-524 0"/>
  </defs>
  <circle cx="300" cy="300" r="300" fill="url(#gCore)"/>
  <g class="spiral__rot spiral__rot--rev">
    <circle cx="300" cy="300" r="291" fill="none" stroke="rgba(12,18,38,.12)" stroke-width="1"/>
    <path d="${ticks}" stroke="rgba(0,74,173,.45)" stroke-width="1.2"/>
    <circle cx="300" cy="300" r="250" fill="#ffffff" stroke="url(#gGold)" stroke-width="1.5" filter="url(#sh)"/>
    <text font-family="IBM Plex Mono, monospace" font-size="11.5" letter-spacing="3.2" fill="#004aad"><textPath href="#tp">${label}${label}</textPath></text>
  </g>
  <g class="spiral__rot spiral__draw">
    <path d="${arch(150, 236, 15, 0)}" fill="none" stroke="#1c2752" stroke-width="3.2"/>
    <path d="${arch(152.5, 238.5, 15, 0)}" fill="none" stroke="url(#gGold)" stroke-width="1.6"/>
    <circle cx="300" cy="300" r="243" fill="none" stroke="url(#gSteel)" stroke-width="5"/>
    <circle cx="300" cy="300" r="140" fill="none" stroke="url(#gSteel)" stroke-width="10"/>
    <circle cx="300" cy="300" r="133" fill="none" stroke="rgba(12,18,38,.25)" stroke-width="1"/>
  </g>
  <circle cx="300" cy="300" r="128" fill="#0a1330"/>
  <image href="/assets/img/mg-mark.png" x="252" y="246" width="96" height="108" opacity=".95"/>
</svg></div>
<div class="spec spec--a">Standard<b>ASME B16.20</b></div>
<div class="spec spec--b">Sizes<b>½" – 24" NB</b></div>
<div class="spec spec--c">Certified<b>EN 10204 3.1 / 3.2</b></div>
</div>`;
}

const NAV = [
  ['index', '/', 'Home'],
  ['products', '/products', 'Products'],
  ['technical', '/technical', 'Technical'],
  ['about', '/about', 'About'],
  ['contact', '/contact', 'Contact'],
];

const count = (id) => products.filter((p) => p.cat === id).length;

function header(page, solid) {
  const mega = categories
    .map(
      (c) => `<a href="/products#${c.id}"><img src="/assets/img/${c.image}.webp" alt="" width="56" height="56" loading="lazy"><span><b>${c.name}</b><small>${c.short}</small></span></a>`
    )
    .join('');
  const links = NAV.slice(1)
    .map(([id, href, label]) => {
      const cur = id === page ? ' aria-current="page"' : '';
      if (id === 'products')
        return `<div class="nav__drop"><button type="button" aria-expanded="false" aria-haspopup="true"${page === 'products' ? ' aria-current="page"' : ''}>Products ${icons.chev}</button><div class="mega" role="menu">${mega}<a class="mega__all" href="/products"><span>View full catalogue · ${products.length} products</span><span>→</span></a></div></div>`;
      return `<a href="${href}"${cur}>${label}</a>`;
    })
    .join('');
  return `<a class="skip" href="#main">Skip to content</a>
<header class="header${solid ? ' is-solid' : ''}" id="header">
  <div class="wrap header__in">
    <a class="brand" href="/" aria-label="More Grow Oil &amp; Gas — home">
      <img src="/assets/img/mg-mark.png" alt="" width="34" height="38">
      <span class="brand__txt"><b>MORE GROW</b><small>OIL &amp; GAS</small></span>
    </a>
    <nav class="nav" aria-label="Primary">${links}</nav>
    <div class="header__cta">
      <a class="header__phone" href="tel:${contact.phone}">${icons.phone}${contact.phoneDisplay}</a>
      <a class="btn btn--gold btn--sm" href="/contact#quote">Get a Quote <span class="badge" data-rfq-count></span></a>
      <button class="burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mmenu"><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mmenu" id="mmenu" aria-hidden="true">
  <nav aria-label="Mobile">${NAV.map(([id, href, label], i) => `<a href="${href}"${id === page ? ' aria-current="page"' : ''}>${label}<small>0${i + 1}</small></a>`).join('')}</nav>
  <div class="mmenu__foot">
    <a class="btn btn--gold btn--block" href="/contact#quote">Request a Quote ${icons.arrow}</a>
    <a class="btn btn--glass btn--block" href="https://wa.me/${contact.whatsapp}" target="_blank" rel="noopener">${icons.wa} WhatsApp us</a>
    <a class="mono" href="tel:${contact.phone}">${contact.phoneDisplay}</a>
    <a class="mono" href="mailto:${contact.email}">${contact.email}</a>
  </div>
</div>`;
}

function footer() {
  return `<footer class="footer">
  <div class="wrap">
    <div class="footer__top">
      <div class="footer__about">
        <a class="brand" href="/" aria-label="More Grow Oil &amp; Gas — home"><img src="/assets/img/mg-mark.png" alt="" width="34" height="38"><span class="brand__txt"><b>MORE GROW</b><small>OIL &amp; GAS</small></span></a>
        <p>Manufacturer, supplier and exporter of gaskets, O-rings, seal rings, gland packing, flanges and pipes — trusted by 647+ clients across 44 countries.</p>
        <div class="social">
          <a href="https://www.linkedin.com/in/more-grow-oil-and-gas-b95431293" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.li}</a>
          <a href="https://www.instagram.com/moregrow_oilandgas" target="_blank" rel="noopener" aria-label="Instagram">${icons.ig}</a>
          <a href="https://www.facebook.com/profile.php?id=100087414143360" target="_blank" rel="noopener" aria-label="Facebook">${icons.fb}</a>
          <a href="https://wa.me/${contact.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${icons.wa}</a>
        </div>
      </div>
      <div>
        <h4>Products</h4>
        <ul>${categories.map((c) => `<li><a href="/products#${c.id}">${c.name}</a></li>`).join('')}</ul>
      </div>
      <div>
        <h4>Company</h4>
        <ul>
          <li><a href="/about">About us</a></li>
          <li><a href="/about#facility">Facility &amp; process</a></li>
          <li><a href="/about#quality">Quality policy</a></li>
          <li><a href="/technical">Technical data</a></li>
          <li><a href="/contact">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4>Get in touch</h4>
        <ul>
          <li><a href="tel:${contact.phone}">${contact.phoneDisplay}</a></li>
          <li><a href="tel:${contact.phone2}">${contact.phone2Display}</a></li>
          <li><a href="mailto:${contact.email}">${contact.email}</a></li>
          <li><address>Office No. 8, Avadhut Ramnagar Bldg,<br>Alkapuri Road, Nalasopara East,<br>Maharashtra 401209, India</address></li>
        </ul>
      </div>
    </div>
    <div class="footer__word" aria-hidden="true">MORE GROW</div>
    <div class="footer__bot">
      <span>© <span data-year>2026</span> More Grow Oil &amp; Gas. All rights reserved.</span>
      <span>Open 7 days a week · Mumbai, India</span>
    </div>
  </div>
</footer>
<div class="fab">
  <a class="fab__btn fab__rfq" href="/contact#quote" aria-label="View enquiry list">${icons.list}<span class="badge" data-rfq-count>0</span></a>
  <a class="fab__btn fab__wa" href="https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hello! I'm interested in your products.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${icons.wa}</a>
</div>
<div class="toast" role="status" aria-live="polite">${icons.check}<span></span></div>`;
}

function head({ title, desc, path, image = '/assets/img/og.jpg' }) {
  const url = SITE + path;
  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'More Grow Oil & Gas',
    url: SITE,
    logo: SITE + '/assets/img/icon-512.png',
    email: contact.email,
    telephone: contact.phoneDisplay,
    address: { '@type': 'PostalAddress', streetAddress: 'Office No. 8, Avadhut Ramnagar Building, Alkapuri Road, Nalasopara East', addressLocality: 'Palghar', addressRegion: 'Maharashtra', postalCode: '401209', addressCountry: 'IN' },
    sameAs: ['https://www.linkedin.com/in/more-grow-oil-and-gas-b95431293', 'https://www.instagram.com/moregrow_oilandgas', 'https://www.facebook.com/profile.php?id=100087414143360'],
  };
  return `<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#050a1a">
<meta property="og:type" content="website">
<meta property="og:site_name" content="More Grow Oil &amp; Gas">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${image}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/assets/img/icon-32.png" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/icon-180.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,300..900&family=IBM+Plex+Mono:wght@400;500;600&display=swap">
<link rel="stylesheet" href="/assets/css/style.css?v=${V}">
<script type="application/ld+json">${JSON.stringify(org)}</script>`;
}

const scripts = (extra = []) =>
  ['/assets/js/data.js', '/assets/js/main.js', ...extra].map((s) => `<script src="${s}?v=${V}" defer></script>`).join('\n');

// Build
const srcDir = join(root, 'src/pages');
for (const f of readdirSync(srcDir).filter((f) => f.endsWith('.html'))) {
  let raw = readFileSync(join(srcDir, f), 'utf8');
  const m = raw.match(/^<!--(\{[\s\S]*?\})-->\s*/);
  if (!m) throw new Error('Missing front matter in ' + f);
  const meta = JSON.parse(m[1]);
  raw = raw.slice(m[0].length).replace('{{spiral}}', spiralSVG).replace(/\{\{icon:(\w+)\}\}/g, (_, k) => {
    if (!icons[k]) throw new Error('Unknown icon ' + k + ' in ' + f);
    return icons[k];
  });
  const name = f.replace('.html', '');
  const path = name === 'index' ? '/' : '/' + name;
  const bare = meta.bare; // 404 page: no header/footer
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
${head({ ...meta, path })}
</head>
<body data-page="${name}">
${bare ? '' : header(name, meta.solid)}
<main id="main">
${raw.trim()}
</main>
${bare ? '' : footer()}
${scripts(meta.scripts || [])}
</body>
</html>
`;
  writeFileSync(join(root, 'public', f), html);
  console.log('built', f, (html.length / 1024).toFixed(1) + 'KB');
}

// sitemap + robots
const pages = readdirSync(srcDir).filter((f) => f.endsWith('.html') && f !== '404.html');
writeFileSync(
  join(root, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((f) => `  <url><loc>${SITE}${f === 'index.html' ? '/' : '/' + f.replace('.html', '')}</loc></url>`)
    .join('\n')}\n</urlset>\n`
);
writeFileSync(join(root, 'public/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
