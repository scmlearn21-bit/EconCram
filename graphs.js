/* Shared graph engine: draws econ graphs as SVG on graph paper.
   plot(el, opts) returns coordinate helpers so the quiz can let you draw on top. */
(function () {
  const C = { ink: 'var(--ink)', em: 'var(--emd)', pk: 'var(--pkd)', gr: 'var(--gr)' };
  const W = 340, H = 255, L = 40, R = 318, T = 18, B = 222;

  function plot(el, o) {
    if (typeof el === 'string') el = document.getElementById(el);
    if (!el) return null;
    const id = el.id || ('g' + Math.random().toString(36).slice(2, 8));
    const xm = o.xmax || 10, y0 = o.ymin || 0, y1 = o.ymax || 10;
    const X = x => L + (x / xm) * (R - L), Y = y => B - ((y - y0) / (y1 - y0)) * (B - T);
    const ax = Y(Math.max(0, y0));
    let s = `<defs><clipPath id="c_${id}"><rect x="${L}" y="${T - 6}" width="${R - L + 4}" height="${B - T + 6}"/></clipPath><pattern id="h_${id}" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--pkd)" stroke-width="2"/></pattern></defs>`;
    for (let i = 1; i <= 10; i++) {
      const gx = L + i * (R - L) / 10, gy = B - i * (B - T) / 10;
      s += `<line x1="${gx}" y1="${T}" x2="${gx}" y2="${B}" stroke="var(--grid)"/><line x1="${L}" y1="${gy}" x2="${R}" y2="${gy}" stroke="var(--grid)"/>`;
    }
    let g = '';
    for (const it of (o.items || [])) {
      if (it.poly) {
        g += `<polygon points="${it.poly.map(p => X(p[0]) + ',' + Y(p[1])).join(' ')}" fill="${it.hatch ? `url(#h_${id})` : it.fill}" opacity="${it.op || 0.35}"/>`;
        if (it.t) g += `<text x="${X(it.t[0])}" y="${Y(it.t[1])}" font-size="11" font-weight="800" text-anchor="middle" fill="var(--ink)">${it.t[2]}</text>`;
      } else if (it.f) {
        const a = it.from, b = it.to, n = 90; let d = '';
        for (let i = 0; i <= n; i++) { const x = a + (b - a) * i / n, y = it.f(x); d += (i ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1); }
        g += `<path d="${d}" fill="none" stroke="${it.c || C.ink}" stroke-width="${it.w || 2.2}" ${it.dash ? 'stroke-dasharray="5 4"' : ''} stroke-linecap="round"/>`;
        if (it.lab) { const lx = it.at ?? b, ly = it.f(lx); g += `<text x="${X(lx) + (it.dx ?? 5)}" y="${Y(ly) + (it.dy ?? -5)}" font-size="12" font-weight="800" fill="${it.c || C.ink}" text-anchor="${it.anc || 'start'}">${it.lab}</text>`; }
      } else if (it.h !== undefined) {
        g += `<line x1="${X(it.x0 ?? 0)}" y1="${Y(it.h)}" x2="${X(it.x1 ?? xm)}" y2="${Y(it.h)}" stroke="${it.c || C.gr}" stroke-width="${it.w || 1.3}" ${it.solid ? '' : 'stroke-dasharray="4 4"'}/>`;
        if (it.lab) g += `<text x="${X(it.x1 ?? xm) - 2}" y="${Y(it.h) - 5}" font-size="12" font-weight="800" text-anchor="end" fill="${it.c || C.ink}">${it.lab}</text>`;
      } else if (it.v !== undefined) {
        g += `<line x1="${X(it.v)}" y1="${Y(it.y0 ?? Math.max(0, y0))}" x2="${X(it.v)}" y2="${Y(it.y1)}" stroke="${it.c || C.gr}" stroke-width="1.3" stroke-dasharray="4 4"/>`;
      } else if (it.dot) {
        g += `<circle cx="${X(it.dot[0])}" cy="${Y(it.dot[1])}" r="${it.r || 3.8}" fill="${it.c || C.ink}"/>`;
      } else if (it.txt) {
        g += `<text x="${X(it.txt[0])}" y="${Y(it.txt[1])}" font-size="${it.fs || 11}" font-weight="${it.b ? 800 : 600}" text-anchor="${it.anc || 'middle'}" fill="${it.c || 'var(--mute)'}">${it.txt[2]}</text>`;
      }
    }
    s += `<g clip-path="url(#c_${id})">${g}</g>`;
    s += `<line x1="${L}" y1="${T - 6}" x2="${L}" y2="${B}" stroke="var(--ink)" stroke-width="1.6"/><line x1="${L}" y1="${ax}" x2="${R + 4}" y2="${ax}" stroke="var(--ink)" stroke-width="1.6"/>`;
    for (const [x, t] of (o.xt || [])) s += `<text x="${X(x)}" y="${B + 15}" font-size="12" font-weight="800" text-anchor="middle" fill="var(--ink)">${t}</text>`;
    for (const [y, t] of (o.yt || [])) s += `<text x="${L - 5}" y="${Y(y) + 4}" font-size="12" font-weight="800" text-anchor="end" fill="var(--ink)">${t}</text>`;
    s += `<text x="${L + 5}" y="${T - 5}" font-size="11" fill="var(--mute)">${o.yl || 'Price ($)'}</text><text x="${R}" y="${B + 32}" font-size="11" fill="var(--mute)" text-anchor="end">${o.xl || 'Quantity'}</text>`;
    if (o.title) s += `<text x="${(L + R) / 2}" y="${T + 10}" font-size="12" font-weight="800" text-anchor="middle" fill="var(--ink)">${o.title}</text>`;
    el.setAttribute('viewBox', `0 0 ${W} ${H}`);
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', o.title || o.aria || 'Economics graph');
    el.innerHTML = s;
    return {
      X, Y, xm, y0, y1, L, R, T, B,
      ix: px => (px - L) / (R - L) * xm,
      iy: py => y0 + (B - py) / (B - T) * (y1 - y0),
      inside: (px, py) => px >= L - 4 && px <= R + 4 && py >= T - 6 && py <= B + 4
    };
  }

  const bis = (f, a, b) => { for (let i = 0; i < 60; i++) { const m = (a + b) / 2; (f(a) * f(m) <= 0) ? b = m : a = m; } return (a + b) / 2; };
  const argmin = (f, a, b) => { let bx = a, by = f(a); for (let x = a; x <= b; x += 0.005) { const y = f(x); if (y < by) { by = y; bx = x; } } return bx; };

  /* the sample economy every graph uses */
  const TP = l => 1.5 * l * l - 0.125 * l ** 3, MP = l => 3 * l - 0.375 * l * l, AP = l => 1.5 * l - 0.125 * l * l;
  const AVC = q => .06 * q * q - .7 * q + 4, MC = q => .18 * q * q - 1.4 * q + 4, AFC = q => 6 / q, ATC = q => AVC(q) + AFC(q);
  const qATC = argmin(ATC, 2, 10), mATC = ATC(qATC), qAVC = argmin(AVC, 2, 10), mAVC = AVC(qAVC);
  const qAt = P => bis(q => MC(q) - P, 3.9, 12);
  const Dm = x => 10 - x, MRm = x => 10 - 2 * x;
  const qm = bis(q => MRm(q) - MC(q), 0.5, 5), pm = Dm(qm), am = ATC(qm);
  const LR = x => 2 + (x < 3 ? 0.32 * (3 - x) ** 2 : x > 6.5 ? 0.32 * (x - 6.5) ** 2 : 0);
  const M = { TP, MP, AP, AVC, MC, AFC, ATC, qATC, mATC, qAVC, mAVC, qAt, Dm, MRm, qm, pm, am, LR };

  function drawAll() {
    /* production */
    plot('gTP', { ymax: 35, yl: 'Total product', xl: 'Units of labor', items: [
      { v: 4, y1: TP(4) }, { v: 8, y1: TP(8) },
      { f: TP, from: 0, to: 9.6, c: C.em, w: 2.6, lab: 'TP', at: 9.6, dx: -4, dy: -8, anc: 'end' },
      { txt: [2, 30, 'Increasing'] }, { txt: [6, 30, 'Diminishing'] }, { txt: [9, 30, 'Negative'] }], xt: [[4, 'L₁'], [8, 'L₂']] });
    plot('gMP', { ymin: -6, ymax: 7, yl: 'MP, AP', xl: 'Units of labor', items: [
      { v: 4, y0: -6, y1: MP(4) }, { v: 6, y0: -6, y1: AP(6) }, { v: 8, y0: -6, y1: 6.5 },
      { f: AP, from: 0.05, to: 9.6, c: C.pk, w: 2.4, lab: 'AP', at: 9.6, dx: -2, dy: -6, anc: 'end' },
      { f: MP, from: 0, to: 9.6, c: C.ink, w: 2.4, lab: 'MP', at: 9.3, dx: -6, dy: 4, anc: 'end' },
      { dot: [6, AP(6)], c: C.pk }, { txt: [6, 6.2, 'MP = AP at max AP'], fs: 10, c: 'var(--ink)' }, { txt: [8, -1.3, 'MP = 0'], fs: 10, anc: 'start' }], xt: [[4, 'L₁'], [8, 'L₂']] });

    /* short-run costs */
    plot('gCost', { ymax: 10, items: [
      { f: AFC, from: 0.62, to: 9.8, c: C.gr, w: 2, lab: 'AFC', at: 9.8, dx: -2, dy: -5, anc: 'end' },
      { f: AVC, from: 0.2, to: 9.8, c: C.pk, w: 2.4, lab: 'AVC', at: 9.8, dx: 2, dy: 12, anc: 'end' },
      { f: ATC, from: 0.75, to: 9.8, c: C.em, w: 2.4, lab: 'ATC', at: 9.8, dx: -2, dy: -6, anc: 'end' },
      { f: MC, from: 0.3, to: 10, c: C.ink, w: 2.4, lab: 'MC', at: 9.3, dx: -8, dy: 2, anc: 'end' },
      { dot: [qAVC, mAVC], c: C.pk }, { dot: [qATC, mATC], c: C.em },
      { txt: [qATC + 0.2, mATC + 0.9, 'min ATC'], fs: 10, anc: 'start' }, { txt: [qAVC - 0.3, mAVC - 0.8, 'min AVC'], fs: 10, anc: 'end' }] });

    /* long run */
    plot('gLR', { ymax: 6, yl: 'Cost per unit ($)', items: [
      { v: 3, y1: LR(3) }, { v: 6.5, y1: LR(6.5) },
      { f: LR, from: 0, to: 10, c: C.em, w: 2.8, lab: 'LRATC', at: 9.4, dx: -6, dy: -2, anc: 'end' },
      { txt: [1.5, 1.2, 'Economies'], fs: 10, c: 'var(--ink)' }, { txt: [1.5, 0.7, 'LRATC ↓'], fs: 10 },
      { txt: [4.75, 1.2, 'Constant'], fs: 10, c: 'var(--ink)' }, { txt: [4.75, 0.7, 'LRATC flat'], fs: 10 },
      { txt: [8.3, 1.2, 'Diseconomies'], fs: 10, c: 'var(--ink)' }, { txt: [8.3, 0.7, 'LRATC ↑'], fs: 10 }, { dot: [3, 2], c: C.pk }], xt: [[3, 'MES']] });

    /* MR = MC */
    plot('gMR', { items: [{ v: 5, y1: 5 }, { h: 5, solid: 1, c: C.em, w: 2.4, lab: 'MR' }, { f: q => 0.8 * q + 1, from: 0, to: 10, c: C.ink, lab: 'MC', at: 10, dx: -4, dy: 0, anc: 'end' }, { dot: [5, 5] },
      { txt: [2.4, 7.2, 'MR > MC'], c: 'var(--ink)', b: 1 }, { txt: [2.4, 6.4, 'make more →'], fs: 10 }, { txt: [7.8, 3.2, 'MR < MC'], c: 'var(--ink)', b: 1 }, { txt: [7.8, 2.4, '← make less'], fs: 10 }], xt: [[5, 'Q*']] });

    /* perfect competition */
    const mkt = (id, P, t) => plot(id, { ymax: 8, xl: 'Quantity (Q)', title: t, items: [{ h: P, x1: 10 }, { v: 5, y1: P }, { f: x => P + (5 - x) * 0.9, from: 0.5, to: 9.5, c: C.pk, lab: 'D', at: 9.3, dx: 2, dy: -2 }, { f: x => P + (x - 5) * 0.9, from: 0.5, to: 9.2, c: C.ink, lab: 'S₁', at: 8.6, dx: -6, dy: -4, anc: 'end' }], xt: [[5, 'Q₁']], yt: [[P, 'P₁']] });
    mkt('gPCm', 5, 'Market');
    (() => { const P = 6, q = qAt(P), a = ATC(q);
      plot('gPCp', { xmax: 11, ymax: 8, title: 'Firm: profit', xl: 'Quantity (q)', items: [{ poly: [[0, a], [q, a], [q, P], [0, P]], fill: 'var(--emd)', t: [q / 2, (a + P) / 2 + .15, 'PROFIT'] }, { v: q, y1: P }, { h: a, x1: q }, { f: ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: 14, anc: 'end' }, { f: MC, from: 0.3, to: 10.6, c: C.ink, lab: 'MC', at: 10.4, dx: -8, dy: 2, anc: 'end' }, { h: P, solid: 1, c: C.pk, w: 2.2, lab: 'd = MR = P' }, { dot: [q, P] }], xt: [[q, 'q₁']], yt: [[P, 'P'], [a, 'ATC']] }); })();
    (() => { const P = 2.45, q = qAt(P), a = ATC(q);
      plot('gPCl', { xmax: 11, ymax: 8, title: 'Firm: loss', xl: 'Quantity (q)', items: [{ poly: [[0, P], [q, P], [q, a], [0, a]], hatch: 1, op: .6, t: [q / 2, a + 0.55, 'LOSS'] }, { v: q, y1: a }, { h: a, x1: q }, { f: ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: -6, anc: 'end' }, { f: AVC, from: 0.3, to: 10.8, c: C.gr, w: 1.8, lab: 'AVC', at: 10.4, dx: -2, dy: 14, anc: 'end' }, { f: MC, from: 0.3, to: 10.6, c: C.ink, lab: 'MC', at: 10.2, dx: -8, dy: 2, anc: 'end' }, { h: P, solid: 1, c: C.pk, w: 2.2 }, { dot: [q, P] }, { txt: [2, P - 0.55, 'd = MR = P'], c: 'var(--pkd)', b: 1 }], xt: [[q, 'q₁']], yt: [[P, 'P'], [a, 'ATC']] }); })();
    plot('gPCs', { xmax: 11, ymax: 8, title: 'Firm: supply', xl: 'Quantity (q)', items: [{ f: AVC, from: 0.3, to: 10.8, c: C.gr, w: 1.8, lab: 'AVC', at: 10.4, dx: -2, dy: 14, anc: 'end' }, { f: MC, from: 0.3, to: qAVC, c: C.ink, w: 1.6, dash: 1 }, { f: MC, from: qAVC, to: 10.6, c: C.em, w: 4, lab: 'S = MC', at: 10.3, dx: -8, dy: 2, anc: 'end' }, { dot: [qAVC, mAVC], c: C.pk }, { h: mAVC, x1: qAVC }, { txt: [qAVC + 0.3, mAVC - 0.75, 'shutdown point'], fs: 10, anc: 'start', c: 'var(--pkd)', b: 1 }, { h: 5, x1: qAt(5) }, { v: qAt(5), y1: 5 }, { dot: [qAt(5), 5] }, { txt: [2.2, 5.3, 'As P↑, q↑'], fs: 10 }], yt: [[mAVC, 'min AVC'], [5, 'P₂']] });

    const LRpair = (mid, fid, P1, dir) => {
      const D = x => P1 + (5 - x) * 0.9, k = (P1 - mATC) / 0.45, x2 = 5 + k / 2;
      plot(mid, { ymax: 8, xl: 'Quantity (Q)', title: 'Market', items: [{ h: P1, x1: 10 }, { h: mATC, x1: 10 }, { v: 5, y1: P1 }, { v: x2, y1: mATC }, { f: D, from: 0.3, to: 9.7, c: C.pk, lab: 'D', at: 0.6, dx: 6, dy: 0 }, { f: x => P1 + (x - 5) * 0.9, from: 0.5, to: 9.6, c: C.ink, lab: 'S₁', at: 9.4, dx: -4, dy: 2, anc: 'end' }, { f: x => P1 + (x - 5 - k) * 0.9, from: 0.3, to: 9.8, c: C.em, lab: 'S₂', at: dir > 0 ? 9.6 : 7.2, dx: -4, dy: dir > 0 ? 14 : -4, anc: 'end' }, { txt: [dir > 0 ? 7.2 : 3.6, 7.4, dir > 0 ? 'S shifts right →' : '← S shifts left'], c: 'var(--ink)', b: 1 }], xt: [[5, 'Q₁'], [x2, 'Q₂']], yt: [[P1, 'P₁'], [mATC, 'P₂']] });
      const q1 = qAt(P1);
      plot(fid, { xmax: 11, ymax: 8, title: 'Firm', xl: 'Quantity (q)', items: [{ f: ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: dir > 0 ? 16 : -8, anc: 'end' }, { f: MC, from: 0.3, to: 10.6, c: C.ink, lab: 'MC', at: 10.2, dx: -8, dy: 2, anc: 'end' }, { h: P1, solid: 1, c: C.gr, w: 1.8, lab: 'd₁ = MR₁' }, { h: mATC, solid: 1, c: C.pk, w: 2.4, x1: 6.2 }, { txt: [1.6, mATC - 0.5, 'd₂ = MR₂'], c: 'var(--pkd)', b: 1 }, { v: q1, y1: P1 }, { v: qATC, y1: mATC }, { dot: [qATC, mATC], c: C.pk }, { dot: [q1, P1] }], xt: [[q1, 'q₁'], [qATC, 'q₂']], yt: [[P1, 'P₁'], [mATC, 'P₂']] });
    };
    LRpair('gLRpm', 'gLRpf', 6, 1);
    LRpair('gLRlm', 'gLRlf', 2.35, -1);
    plot('gLReq', { xmax: 11, ymax: 8, xl: 'Quantity (q)', items: [{ f: ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: 16, anc: 'end' }, { f: MC, from: 0.3, to: 10.6, c: C.ink, lab: 'MC', at: 10.2, dx: -8, dy: 2, anc: 'end' }, { h: mATC, solid: 1, c: C.pk, w: 2.4, lab: 'd = MR = P' }, { v: qATC, y1: mATC }, { dot: [qATC, mATC], c: C.pk }, { txt: [qATC, mATC + 1.3, 'P = MC = min ATC'], c: 'var(--ink)', b: 1 }], xt: [[qATC, 'q*']], yt: [[mATC, 'P*']] });

    /* monopoly */
    plot('gMon', { items: [{ poly: [[0, am], [qm, am], [qm, pm], [0, pm]], fill: 'var(--emd)', t: [qm / 2, (am + pm) / 2 + .15, 'PROFIT'] }, { v: qm, y1: pm }, { h: pm, x1: qm }, { h: am, x1: qm },
      { f: Dm, from: 0, to: 9.8, c: C.pk, lab: 'D', at: 9.2, dx: 2, dy: -4 }, { f: MRm, from: 0, to: 5, c: C.pk, w: 1.8, dash: 1, lab: 'MR', at: 4.9, dx: 4, dy: 0 }, { f: ATC, from: 0.8, to: 9.8, c: C.em, lab: 'ATC', at: 9.8, dx: -2, dy: 14, anc: 'end' }, { f: MC, from: 0.3, to: 10, c: C.ink, lab: 'MC', at: 9.4, dx: -8, dy: 2, anc: 'end' }, { dot: [qm, MC(qm)] }, { dot: [qATC, mATC], c: C.em }, { txt: [qATC, mATC - 0.75, 'min ATC'], fs: 10 }], xt: [[qm, 'Q*']], yt: [[pm, 'P*'], [am, 'ATC']] });
    const ATC2 = q => AVC(q) + 18 / q, a2 = ATC2(qm);
    plot('gMonL', { items: [{ poly: [[0, pm], [qm, pm], [qm, a2], [0, a2]], hatch: 1, op: .6, t: [qm / 2, a2 + 0.6, 'LOSS'] }, { v: qm, y1: a2 }, { h: pm, x1: qm }, { h: a2, x1: qm },
      { f: Dm, from: 0, to: 9.8, c: C.pk, lab: 'D', at: 9.2, dx: 2, dy: -4 }, { f: MRm, from: 0, to: 5, c: C.pk, w: 1.8, dash: 1, lab: 'MR', at: 4.9, dx: 4, dy: 0 }, { f: ATC2, from: 1.8, to: 9.8, c: C.em, lab: 'ATC', at: 9.8, dx: -2, dy: -6, anc: 'end' }, { f: AVC, from: 0.3, to: 9.8, c: C.gr, w: 1.8, lab: 'AVC', at: 9.8, dx: -2, dy: 14, anc: 'end' }, { f: MC, from: 0.3, to: 10, c: C.ink, lab: 'MC', at: 9.4, dx: -8, dy: 2, anc: 'end' }], xt: [[qm, 'Q*']], yt: [[a2, 'ATC'], [pm, 'P*']] });
    plot('gDWL', { items: [{ poly: [[3, 7], [6, 4], [3, 4]], hatch: 1, op: .7, t: [4.1, 4.6, 'DWL'] }, { poly: [[0, 4], [3, 4], [3, 7], [0, 7]], fill: 'var(--emd)', op: .25, t: [1.5, 5.6, 'profit'] }, { poly: [[0, 10], [0, 7], [3, 7]], fill: 'var(--gr)', op: .25, t: [0.9, 7.6, 'CS'] },
      { v: 3, y1: 7 }, { v: 6, y1: 4 }, { h: 7, x1: 3 }, { f: Dm, from: 0, to: 9.8, c: C.pk, lab: 'D', at: 9.2, dx: 2, dy: -4 }, { f: MRm, from: 0, to: 5, c: C.pk, w: 1.8, dash: 1, lab: 'MR', at: 4.9, dx: 4, dy: 0 }, { h: 4, solid: 1, c: C.ink, w: 2.2, lab: 'MC = ATC' }, { dot: [3, 7] }, { dot: [6, 4] }], xt: [[3, 'Qm'], [6, 'Qc']], yt: [[7, 'Pm'], [4, 'Pc']] });
    plot('gPPD', { items: [{ poly: [[0, 10], [0, 4], [6, 4]], fill: 'var(--emd)', op: .35, t: [1.8, 5.3, 'PROFIT'] }, { v: 3, y1: 7 }, { v: 6, y1: 4 }, { f: Dm, from: 0, to: 9.8, c: C.pk, lab: 'D = MR', at: 7.4, dx: 4, dy: -4 }, { f: MRm, from: 0, to: 5, c: C.gr, w: 1.6, dash: 1, lab: 'old MR', at: 4.6, dx: 5, dy: 2 }, { h: 4, solid: 1, c: C.ink, w: 2.2, lab: 'MC = ATC' }, { dot: [6, 4] }, { txt: [7.6, 8.6, 'No CS, no DWL'], c: 'var(--ink)', b: 1 }], xt: [[3, 'Q₁'], [6, 'Q₂']], yt: [[4, 'MC']] });

    /* home page thumbnails */
    plot('tU3', { xmax: 11, ymax: 8, aria: 'Cost curves', items: [{ f: ATC, from: 0.9, to: 10.8, c: C.em, w: 2.6 }, { f: AVC, from: 0.3, to: 10.8, c: C.pk, w: 2.2 }, { f: MC, from: 0.3, to: 10.6, c: C.ink, w: 2.6 }, { h: mATC, solid: 1, c: C.gr }] });
    plot('tU4', { aria: 'Monopoly', items: [{ poly: [[3, 7], [6, 4], [3, 4]], hatch: 1, op: .7 }, { f: Dm, from: 0, to: 9.8, c: C.pk, w: 2.6 }, { f: MRm, from: 0, to: 5, c: C.pk, dash: 1 }, { h: 4, solid: 1, c: C.ink, w: 2.4 }] });
    plot('tQ', { aria: 'Draw a curve', items: [{ f: Dm, from: 0, to: 9.8, c: C.pk, w: 2.6 }, { f: x => 10 - 2 * x + Math.sin(x * 3) * 0.25, from: 0.2, to: 4.8, c: C.em, w: 3.4 }, { txt: [6.5, 8.2, 'draw it ✎'], c: 'var(--ink)', b: 1, fs: 14 }] });
  }

  window.EG = { plot, bis, argmin, C, M, drawAll };
  drawAll();
})();
