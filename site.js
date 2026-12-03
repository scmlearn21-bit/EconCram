/* ==========================================================================
   SITE CONFIG: the only place you list courses and units.
   To add a unit: add an entry to its course's `units`, then create the
   unit page, its test page, and its test file in tests/ (see README).
   ========================================================================== */
window.SITE = {
  name: 'EconCram',
  courses: [
    { id: 'micro', name: 'Micro', full: 'AP Microeconomics', units: [
      { n: 3, title: 'Production, Cost & Perfect Competition', page: 'micro-unit3.html', test: 'micro-unit3-test.html', thumb: 'tU3',
        blurb: 'Economic profit, TP/MP/AP, cost curves, economies of scale, MR = MC, shutdown, long-run equilibrium.' },
      { n: 4, title: 'Imperfect Competition', page: 'micro-unit4.html', test: 'micro-unit4-test.html', thumb: 'tU4',
        blurb: 'Monopoly, deadweight loss, price discrimination, oligopoly, cartels, game theory and Nash equilibrium.' }
    ] },
    { id: 'macro', name: 'Macro', full: 'AP Macroeconomics', units: [] }
  ]
};

/* ---------- builds the top bar, dropdowns, home cards and test buttons ---------- */
(function () {
  const S = window.SITE, body = document.body;
  const here = { course: body.dataset.course, unit: body.dataset.unit ? +body.dataset.unit : null, kind: body.dataset.kind || 'home' };
  S.find = (c, n) => { const co = S.courses.find(x => x.id === c); return co ? { course: co, unit: co.units.find(u => u.n === n), next: co.units[co.units.findIndex(u => u.n === n) + 1] } : null; };

  const soon = '<span class="soon">Units coming soon</span>';
  const unitLinks = (co, key) => co.units.length ? co.units.map(u => {
    const cur = here.course === co.id && here.unit === u.n && here.kind === (key === 'page' ? 'unit' : 'test');
    return `<a href="${u[key]}"${cur ? ' aria-current="page"' : ''}><b>Unit ${u.n}</b> ${u.title}</a>`;
  }).join('') : soon;

  const menus = S.courses.map(co => ({ label: co.name, active: here.kind === 'unit' && here.course === co.id, html: `<div class="h">${co.full}</div>${unitLinks(co, 'page')}` }));
  menus.push({ label: 'Tests', active: here.kind === 'test', html: S.courses.map(co => `<div class="h">${co.full}</div>${co.units.length ? co.units.map(u => {
    const cur = here.kind === 'test' && here.course === co.id && here.unit === u.n;
    return `<a href="${u.test}"${cur ? ' aria-current="page"' : ''}><b>Unit ${u.n} test</b> ${u.title}</a>`;
  }).join('') : '<span class="soon">Tests coming soon</span>'}`).join('') });

  const bar = document.getElementById('topbar');
  if (bar) {
    bar.innerHTML = `<a class="brand" href="index.html">${S.name}</a><nav aria-label="Main">
      <a href="index.html"${here.kind === 'home' ? ' aria-current="page"' : ''}>Home</a>
      ${menus.map((m, i) => `<div class="dd"><button type="button" class="ddb${m.active ? ' on' : ''}" aria-expanded="false" aria-controls="ddm${i}">${m.label} <span aria-hidden="true">▾</span></button><div class="ddm" id="ddm${i}" hidden>${m.html}</div></div>`).join('')}
    </nav>`;
    const btns = [...bar.querySelectorAll('.ddb')];
    const closeAll = except => btns.forEach(b => { if (b !== except) { b.setAttribute('aria-expanded', 'false'); document.getElementById(b.getAttribute('aria-controls')).hidden = true; } });
    btns.forEach(b => b.addEventListener('click', e => {
      e.stopPropagation(); const open = b.getAttribute('aria-expanded') === 'true'; closeAll(b);
      b.setAttribute('aria-expanded', String(!open)); document.getElementById(b.getAttribute('aria-controls')).hidden = open;
    }));
    document.addEventListener('click', e => { if (!bar.contains(e.target)) closeAll(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') { const o = btns.find(b => b.getAttribute('aria-expanded') === 'true'); closeAll(); o && o.focus(); } });
  }

  /* home page: one section per course, one card per unit */
  const home = document.querySelector('[data-home]');
  if (home) home.innerHTML = S.courses.map(co => `<section class="band"><div class="wrap"><h2>${co.full}</h2>
    ${co.units.length ? `<div class="doors" style="margin-top:18px">${co.units.map(u => `<div class="door">${u.thumb ? `<svg id="${u.thumb}"></svg>` : ''}<b>Unit ${u.n}: ${u.title}</b><span>${u.blurb || ''}</span>
      <div class="row"><a class="btn" href="${u.page}">Study</a><a class="btn ghost" href="${u.test}">Take the test</a></div></div>`).join('')}</div>`
      : `<p class="foot">Coming soon.</p>`}</div></section>`).join('');

  /* bottom of each unit page: the test button */
  const cta = document.querySelector('[data-cta]');
  if (cta && here.kind === 'unit') {
    const f = S.find(here.course, here.unit);
    if (f && f.unit) cta.innerHTML = `<div class="wrap"><h2>Ready? Take the Unit ${f.unit.n} test</h2>
      <p>Multiple choice, draw-the-graph problems, and free response, graded instantly with a rough AP score.</p>
      <div class="row"><a class="btn" href="${f.unit.test}">Start the Unit ${f.unit.n} test →</a>${f.next ? `<a class="btn ghost" href="${f.next.page}">Next: Unit ${f.next.n}</a>` : ''}</div></div>`;
  }
})();
