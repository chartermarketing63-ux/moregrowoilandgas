/* Technical page: tabs, temperature chart, BX tables */
(function () {
  'use strict';
  const { temps, bx, bxMaterials } = window.MG;
  const $ = (s) => document.querySelector(s);

  /* Tabs (with arrow-key support and deep links) */
  const tabs = Array.from(document.querySelectorAll('.ttabs .tab'));
  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
    history.replaceState(null, '', '#' + tab.getAttribute('aria-controls').slice(2));
    const chart = $('#tchart');
    if (tab.id === 'tab-temp' && chart) { chart.classList.remove('in'); requestAnimationFrame(() => requestAnimationFrame(() => chart.classList.add('in'))); }
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
  });
  const initial = tabs.find((t) => t.getAttribute('aria-controls') === 't-' + location.hash.slice(1));
  if (initial) select(initial);

  /* Temperature chart */
  const MIN = -200, MAX = 1300, span = MAX - MIN;
  const pos = (v) => ((v - MIN) / span) * 100;
  const ticks = [-200, 0, 200, 400, 600, 800, 1000, 1200];
  const chart = $('#tchart');
  chart.innerHTML =
    `<div class="tchart__axis"><span>Material</span><div class="tchart__ticks">${ticks.map((t) => `<span style="left:${pos(t)}%">${t}°</span>`).join('')}</div></div>` +
    temps
      .map((t, i) => {
        const typical = t.src === 'typical' || t.src === 'catalogue-min';
        const label = t.src === 'catalogue' ? 'Catalogue' : t.src === 'catalogue-min' ? 'Catalogue (min) · typical (max)' : 'Typical';
        return `<div class="trow"><div class="trow__name">${t.name}<small>${label}</small></div>
          <div class="trow__track"><span class="trow__zero" style="left:${pos(0)}%"></span>
          <span class="trow__bar${typical ? ' dash' : ''}" style="--i:${i};left:${pos(t.min)}%;width:${pos(t.max) - pos(t.min)}%" title="${t.min} °C to ${t.max}${t.plus ? '+' : ''} °C"><span>${t.plus ? 'up to' : t.min + '°'}</span><span>${t.max}${t.plus ? '+' : ''}°C</span></span></div></div>`;
      })
      .join('');
  window.MG_reveal && window.MG_reveal([chart]);

  /* BX table */
  const P = ['2000', '3000', '5000', '10000', '15000', '20000'];
  const f3 = (n) => String(n);
  $('#bxTable').innerHTML =
    `<thead><tr class="sup"><th></th><th colspan="6">Nominal size by API pressure rating (PSI)</th><th colspan="10">Ring &amp; groove dimensions (in)</th></tr>
     <tr><th>Ring No.</th>${P.map((p) => `<th>${p}</th>`).join('')}<th>OD</th><th>H</th><th>A</th><th>ODT</th><th>C</th><th>D</th><th>E</th><th>G</th><th>N</th><th>Wt (lb)</th></tr></thead><tbody>` +
    bx
      .map(([ring, sizes, ...d]) => {
        const w = d.pop();
        return `<tr><td><b>${ring}</b></td>${sizes.map((s) => (s ? `<td>${s}"</td>` : '<td class="e">—</td>')).join('')}${d.map((v) => `<td>${f3(v)}</td>`).join('')}<td${w ? '' : ' class="e"'}>${w || '—'}</td></tr>`;
      })
      .join('') +
    '</tbody>';

  $('#matTable').innerHTML =
    '<thead><tr><th>Material</th><th>Identification</th><th>UNS</th><th>Max. hardness (Brinell)</th><th>Max. hardness (Rockwell B)</th></tr></thead><tbody>' +
    bxMaterials.map(([m, id, uns, hb, hrb]) => `<tr><td><b>${m}</b></td><td>${id}</td><td>${uns}</td><td>${hb} HB</td><td>${hrb} HRB</td></tr>`).join('') +
    '</tbody>';
})();
