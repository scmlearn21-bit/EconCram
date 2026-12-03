/* MicroCram quiz: multiple choice, draw-the-graph, and free response, all graded in the browser. */
(function () {
  const { plot, C, M } = window.EG;
  const $ = s => document.querySelector(s);
  const state = { A: null, B: {}, C: {} };

  /* ---------------- Part A: multiple choice ---------------- */
  const matrix = `<table class="mx" style="margin:4px 0 10px"><thead><tr><th></th><th>Kim: High</th><th>Kim: Low</th></tr></thead><tbody>
    <tr><th>Lee: High</th><td>$50, $40</td><td>$30, $45</td></tr>
    <tr><th>Lee: Low</th><td>$40, $35</td><td>$20, $30</td></tr></tbody></table><p class="foot" style="margin:0 0 8px">Lee's payoff is listed first, Kim's second.</p>`;
  const MCQ = [
    { q: 'A perfectly competitive firm is producing where P = MC. At that output, P = $8, ATC = $10, and AVC = $7. In the short run, the firm should',
      o: ['keep producing, because its loss is smaller than its total fixed cost', 'shut down, because price is below ATC', 'raise its price to $10 to cover ATC', 'cut output until price equals ATC'],
      why: 'P > AVC, so each unit covers its variable cost plus $1 toward fixed cost. Producing loses $2 per unit; shutting down would lose all fixed cost, $3 per unit (AFC = ATC − AVC). A PC firm can\'t set its own price.' },
    { q: 'The rent on a perfectly competitive firm\'s factory doubles. In the short run, the firm\'s profit-maximizing output will',
      o: ['stay the same, and its profit will fall', 'increase, to spread the rent over more units', 'decrease, because ATC has risen', 'fall to zero, because the firm must shut down'],
      why: 'Rent is a fixed cost. Fixed costs don\'t change MC, so the MR = MC quantity doesn\'t change. ATC shifts up and profit falls.' },
    { q: 'The government places a $2 per-unit tax on each unit a perfectly competitive firm produces. In the short run, the firm\'s MC curve ____ and its output ____.',
      o: ['shifts up; decreases', 'shifts up; stays the same', 'does not shift; decreases', 'shifts down; increases'],
      why: 'A per-unit tax is a variable cost, so it raises MC at every quantity. With P unchanged, P = MC now happens at a smaller quantity.' },
    { q: 'A bakery\'s total product is 0 with no workers, then 10, 25, 35, and 40 with 1, 2, 3, and 4 workers. Diminishing marginal returns begin with the hiring of the',
      o: ['third worker', 'first worker', 'second worker', 'fourth worker'],
      why: 'MP is 10, 15, 10, 5. MP rises through the second worker and first falls with the third.' },
    { q: 'Ana\'s food truck earns $200,000 in revenue and pays $150,000 in explicit costs. To run it, she gave up a $60,000 salary. Her accounting profit and economic profit are',
      o: ['$50,000 and −$10,000', '$50,000 and $110,000', '−$10,000 and $50,000', '$200,000 and $140,000'],
      why: 'Accounting profit = 200,000 − 150,000 = $50,000. Economic profit also subtracts the $60,000 implicit cost: 50,000 − 60,000 = −$10,000.' },
    { q: 'Which of the following is true of a perfectly competitive firm in long-run equilibrium?',
      o: ['P = MC = minimum ATC, and economic profit is zero', 'P > MC, and economic profit is positive', 'P = AVC, and the firm is indifferent about shutting down', 'MR > MC, so the firm should expand'],
      why: 'Entry and exit push price to the bottom of ATC. P = MC means allocative efficiency; P = min ATC means productive efficiency; profit is normal (zero economic).' },
    { q: 'Firms in a perfectly competitive industry are earning positive economic profits. Which will happen in the long run?',
      o: ['Firms enter, market supply increases, and price falls until economic profit is zero', 'Firms exit, market supply decreases, and price rises', 'Market demand increases until profit disappears', 'Each firm\'s ATC curve falls permanently'],
      why: 'Profit attracts entry. Market supply shifts right, price falls, and each firm\'s horizontal d = MR shifts down until it touches min ATC.' },
    { q: 'A firm doubles all of its inputs and its output triples. The firm is experiencing',
      o: ['increasing returns to scale, so LRATC is falling', 'diseconomies of scale, so LRATC is rising', 'constant returns to scale', 'diminishing marginal returns'],
      why: 'Output grows by more than inputs, which is increasing returns to scale (economies of scale). Diminishing marginal returns is a short-run idea about adding one variable input to a fixed one.' },
    { q: 'A firm\'s total fixed cost is $200. When it produces 40 units, its ATC is $12. What is its AVC at 40 units?',
      o: ['$7', '$5', '$12', '$17'],
      why: 'AFC = 200 / 40 = $5. AVC = ATC − AFC = 12 − 5 = $7.' },
    { q: 'A monopolist faces demand P = 20 − Q and has constant MC = ATC = $8. Its profit-maximizing quantity and price are',
      o: ['Q = 6, P = $14', 'Q = 12, P = $8', 'Q = 6, P = $8', 'Q = 12, P = $14'],
      why: 'MR = 20 − 2Q (twice as steep). Set MR = MC: 20 − 2Q = 8, so Q = 6. Price comes from demand: P = 20 − 6 = $14.' },
    { q: 'For the monopolist in the previous question, the deadweight loss is',
      o: ['$18', '$0', '$36', '$72'],
      why: 'The efficient quantity is where P = MC: 20 − Q = 8, so Q = 12. DWL = ½ × (12 − 6) × (14 − 8) = $18. ($36 is the monopolist\'s profit.)' },
    { q: 'A profit-maximizing single-price monopolist will never produce on the part of its demand curve where',
      o: ['demand is price inelastic', 'demand is price elastic', 'marginal revenue is positive', 'price is above marginal cost'],
      why: 'Where demand is inelastic, MR is negative. MC is always positive, so MR = MC can only happen where MR > 0, the elastic range.' },
    { q: 'Compared with a single-price monopolist with the same costs, a perfectly price-discriminating monopolist will',
      o: ['produce more output, earn more profit, and leave zero consumer surplus', 'produce less output and leave more consumer surplus', 'produce the same output at a higher single price', 'produce more output but create a larger deadweight loss'],
      why: 'Charging each buyer their willingness to pay makes MR = D, so it produces out to where D meets MC (the efficient quantity). There\'s no DWL, and the firm captures all of the surplus.' },
    { q: 'Which of the following is NOT a condition needed for a firm to price discriminate?',
      o: ['Its product must be identical to its competitors\' products', 'It has some market power', 'It can separate customers into groups', 'Customers can\'t easily resell the product'],
      why: 'Price discrimination needs market power, a way to segment buyers, and no resale. An identical product to competitors would actually mean no market power.' },
    { q: 'Use the payoff matrix. Which outcome is the Nash equilibrium?', extra: matrix,
      o: ['Lee High, Kim Low', 'Lee High, Kim High', 'Lee Low, Kim High', 'Lee Low, Kim Low'],
      why: 'Lee always does better with High (50 > 40 and 30 > 20). Given Lee picks High, Kim prefers Low (45 > 40). At (High, Low), neither wants to switch.' },
    { q: 'Use the same payoff matrix. Which statement is correct?', extra: matrix,
      o: ['Lee has a dominant strategy to price High; Kim has no dominant strategy', 'Both players have dominant strategies', 'Kim\'s dominant strategy is to price Low', 'Neither player has a dominant strategy'],
      why: 'Lee: High wins either way. Kim: if Lee is High, Kim wants Low (45 > 40); if Lee is Low, Kim wants High (35 > 30). Kim\'s best move depends on Lee, so Kim has no dominant strategy.' }
  ];
  /* shuffle each question's options with a fixed seed so the right answer isn't always first */
  const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
  MCQ.forEach((m, i) => { const r = rng(i * 97 + 13), idx = m.o.map((_, j) => j); for (let j = idx.length - 1; j > 0; j--) { const k = Math.floor(r() * (j + 1)); [idx[j], idx[k]] = [idx[k], idx[j]]; } m.order = idx; });
  const L4 = ['A', 'B', 'C', 'D'];

  function renderMCQ() {
    $('#mcqList').innerHTML = MCQ.map((m, i) => `<div class="q" id="mq${i}"><h4><span class="num">${i + 1}.</span>${m.q}</h4>${m.extra || ''}
      ${m.order.map((oi, j) => `<label class="opt"><input type="radio" name="m${i}" value="${oi}"><span><b>${L4[j]}.</b> ${m.o[oi]}</span></label>`).join('')}
      <div class="why" hidden></div></div>`).join('');
    $('#mcqScore').textContent = '';
    $('#mcqSubmit').disabled = false;
  }
  $('#mcqSubmit').addEventListener('click', () => {
    let sc = 0;
    MCQ.forEach((m, i) => {
      const box = $('#mq' + i), pick = box.querySelector('input:checked'), v = pick ? +pick.value : -1, right = v === 0;
      if (right) sc++;
      box.querySelectorAll('label.opt').forEach(l => {
        const inp = l.querySelector('input'); inp.disabled = true;
        if (+inp.value === 0) l.classList.add('right'); else if (inp.checked) l.classList.add('wrong');
      });
      const w = box.querySelector('.why'); w.hidden = false; w.classList.toggle('miss', !right);
      const letter = L4[m.order.indexOf(0)];
      w.innerHTML = (right ? '<b>Correct.</b> ' : `<b>${v < 0 ? 'No answer.' : 'Not quite.'} The answer is ${letter}.</b> `) + m.why;
    });
    state.A = sc;
    $('#mcqScore').textContent = `${sc} / ${MCQ.length}`;
    $('#mcqSubmit').disabled = true;
    update();
  });
  $('#mcqReset').addEventListener('click', () => { state.A = null; renderMCQ(); update(); });

  /* ---------------- Part B: draw the graph ---------------- */
  const gd = (G, x1, y1, x2, y2) => Math.hypot((x1 - x2) / G.xm * 10, (y1 - y2) / (G.y1 - G.y0) * 10); // distance in grid squares

  function tools(pts, G) {
    const bw = G.xm / 40, bins = new Map();
    for (const [x, y] of pts) { const k = Math.round(x / bw), b = bins.get(k) || [0, 0, 0]; b[0] += x; b[1] += y; b[2]++; bins.set(k, b); }
    const B = [...bins.values()].map(b => [b[0] / b[2], b[1] / b[2]]).sort((a, b) => a[0] - b[0]);
    const yAt = x => {
      if (!B.length || x < B[0][0] || x > B[B.length - 1][0]) return null;
      for (let i = 1; i < B.length; i++) if (B[i][0] >= x) { const [x0, y0] = B[i - 1], [x1, y1] = B[i]; return x1 === x0 ? y1 : y0 + (y1 - y0) * (x - x0) / (x1 - x0); }
      return B[B.length - 1][1];
    };
    const dist = (x, y) => Math.min(...pts.map(p => gd(G, p[0], p[1], x, y)));
    const fit = (sel = () => true) => {
      const P = B.filter(p => sel(p[0])), n = P.length; if (n < 2) return { m: NaN, b: NaN };
      let sx = 0, sy = 0, sxx = 0, sxy = 0; for (const [x, y] of P) { sx += x; sy += y; sxx += x * x; sxy += x * y; }
      const m = (n * sxy - sx * sy) / (n * sxx - sx * sx || 1); return { m, b: (sy - m * sx) / n };
    };
    const lo = B.reduce((a, b) => b[1] < a[1] ? b : a, B[0]);
    return { pts, B, yAt, dist, fit, lo, xmin: B[0][0], xmax: B[B.length - 1][0] };
  }

  const crit = (ok, msg, pts = 1) => ({ ok: !!ok, msg, pts });
  const DRAW = [
    { prompt: 'These are a firm\'s AVC and ATC curves. Draw the <b>marginal cost (MC)</b> curve.', pts: 4, mode: 'line', opts: { ymax: 10 },
      given: () => [{ f: M.AVC, from: 0.2, to: 9.8, c: C.pk, w: 2.4, lab: 'AVC', at: 9.8, dx: 2, dy: 12, anc: 'end' }, { f: M.ATC, from: 0.75, to: 9.8, c: C.gr, w: 2.4, lab: 'ATC', at: 9.8, dx: -2, dy: -6, anc: 'end' }],
      answer: () => [{ f: M.MC, from: 0.3, to: 10, c: C.ink, dash: 1, lab: 'MC', at: 9.3, dx: -8, dy: 2, anc: 'end' }],
      grade: S => [
        crit(S.dist(M.qAVC, M.mAVC) < 0.7, 'Passes through the minimum point of AVC'),
        crit(S.dist(M.qATC, M.mATC) < 0.7, 'Passes through the minimum point of ATC'),
        crit((S.yAt(9) ?? -1) > M.ATC(9) + 0.8, 'Rises steeply above ATC at high output (diminishing returns)'),
        crit(S.lo[0] < M.qAVC - 0.5 && S.lo[1] < M.mAVC, 'Bottoms out to the left of and below AVC\'s minimum')] },
    { prompt: 'A single-price monopolist faces this demand curve. Draw its <b>marginal revenue (MR)</b> curve.', pts: 4, mode: 'line', opts: { ymin: -2, ymax: 10 },
      given: () => [{ f: M.Dm, from: 0, to: 9.8, c: C.pk, w: 2.4, lab: 'D', at: 9.2, dx: 2, dy: -4 }],
      answer: () => [{ f: M.MRm, from: 0, to: 6, c: C.ink, dash: 1, lab: 'MR', at: 5.6, dx: 6, dy: 4 }],
      grade: S => {
        const B = S.B; let xi = null;
        for (let i = 1; i < B.length; i++) if (B[i - 1][1] > 0 && B[i][1] <= 0) { xi = B[i - 1][0] + (B[i][0] - B[i - 1][0]) * B[i - 1][1] / (B[i - 1][1] - B[i][1]); break; }
        if (xi === null && B.length) { const near = B.reduce((a, b) => Math.abs(b[1]) < Math.abs(a[1]) ? b : a); if (Math.abs(near[1]) < 0.35) xi = near[0]; }
        const mid = B.filter(p => p[0] >= 0.8 && p[0] <= 4.5), f = S.fit(x => x <= 5.5);
        return [
          crit(S.xmin < 1 && Math.abs(B[0][1] - M.Dm(B[0][0]) ) < 1.3, 'Starts at the same price intercept as demand'),
          crit(xi !== null && xi > 4.2 && xi < 5.8, 'Hits zero at half of demand\'s quantity intercept (Q = 5)'),
          crit(mid.length >= 3 && mid.every(p => p[1] < M.Dm(p[0]) - 0.3), 'Lies below the demand curve'),
          crit(f.m > -2.6 && f.m < -1.5, 'Twice as steep as demand (slope about −2)')];
      } },
    { prompt: 'A perfectly competitive firm is in <b>long-run equilibrium</b>. Draw the firm\'s demand curve (d = MR = P).', pts: 3, mode: 'line', opts: { xmax: 11, ymax: 8 },
      given: () => [{ f: M.ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: 16, anc: 'end' }, { f: M.MC, from: 0.3, to: 10.6, c: C.ink, lab: 'MC', at: 10.2, dx: -8, dy: 2, anc: 'end' }],
      answer: () => [{ h: M.mATC, c: C.pk, w: 2, lab: 'd = MR = P' }, { dot: [M.qATC, M.mATC], c: C.pk }],
      grade: S => {
        const f = S.fit(), avg = S.B.reduce((a, p) => a + p[1], 0) / S.B.length;
        return [
          crit(Math.abs(f.m) < 0.15, 'Horizontal (perfectly elastic)'),
          crit(Math.abs(avg - M.mATC) < 0.4, 'Drawn at the price equal to minimum ATC'),
          crit(S.xmin < M.qATC - 1 && S.xmax > M.qATC + 1, 'Extends on both sides of the point where it touches ATC')];
      } },
    { prompt: 'Draw a <b>long-run ATC</b> curve that shows economies of scale, then constant returns to scale, then diseconomies of scale.', pts: 3, mode: 'line', opts: { ymax: 8, yl: 'Cost per unit ($)' },
      given: () => [],
      answer: () => [{ f: x => M.LR(x) * 1.3, from: 0, to: 10, c: C.ink, dash: 1, lab: 'LRATC', at: 9.2, dx: -6, dy: -2, anc: 'end' }],
      grade: S => {
        const flat = S.B.filter(p => p[1] <= S.lo[1] + 0.3), span = flat.length ? flat[flat.length - 1][0] - flat[0][0] : 0;
        return [
          crit(S.B[0][1] - S.lo[1] > 1 && S.lo[0] - S.xmin > 1.5, 'Falls at first: economies of scale'),
          crit(span >= 1.5, 'Has a flat bottom: constant returns to scale'),
          crit(S.B[S.B.length - 1][1] - S.lo[1] > 1 && S.xmax - S.lo[0] > 1.5, 'Rises at the end: diseconomies of scale')];
      } },
    { prompt: 'Tap the point that shows this monopolist\'s <b>profit-maximizing price and quantity</b>.', pts: 2, mode: 'point', opts: {},
      given: () => [{ f: M.Dm, from: 0, to: 9.8, c: C.pk, lab: 'D', at: 9.2, dx: 2, dy: -4 }, { f: M.MRm, from: 0, to: 5, c: C.pk, w: 1.8, dash: 1, lab: 'MR', at: 4.9, dx: 4, dy: 0 }, { f: M.ATC, from: 0.8, to: 9.8, c: C.em, lab: 'ATC', at: 9.8, dx: -2, dy: 14, anc: 'end' }, { f: M.MC, from: 0.3, to: 10, c: C.ink, lab: 'MC', at: 9.4, dx: -8, dy: 2, anc: 'end' }],
      answer: () => [{ v: M.qm, y1: M.pm, c: C.ink }, { h: M.pm, x1: M.qm, c: C.ink }, { dot: [M.qm, M.pm], c: C.pk, r: 5 }],
      grade: (p, G) => {
        if (gd(G, p[0], p[1], M.qm, M.pm) < 0.6) return [crit(1, 'Q* where MR = MC, P* read up on the demand curve', 2)];
        if (gd(G, p[0], p[1], M.qm, M.MC(M.qm)) < 0.6) return [crit(0, 'That\'s where MR = MC, which gives the quantity. The price comes from going up to the demand curve.', 2)];
        if (Math.abs(p[0] - M.qm) < 0.4) return [crit(1, 'Right quantity (MR = MC)'), crit(0, 'Wrong price: go straight up from Q* to the demand curve')];
        return [crit(0, 'Find Q* where MR crosses MC, then go up to the demand curve for P*', 2)];
      } },
    { prompt: 'Tap this perfectly competitive firm\'s <b>shutdown point</b>.', pts: 2, mode: 'point', opts: { xmax: 11, ymax: 8 },
      given: () => [{ f: M.ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: -6, anc: 'end' }, { f: M.AVC, from: 0.3, to: 10.8, c: C.gr, w: 1.8, lab: 'AVC', at: 10.4, dx: -2, dy: 14, anc: 'end' }, { f: M.MC, from: 0.3, to: 10.6, c: C.ink, lab: 'MC', at: 10.2, dx: -8, dy: 2, anc: 'end' }],
      answer: () => [{ dot: [M.qAVC, M.mAVC], c: C.pk, r: 5 }, { h: M.mAVC, x1: M.qAVC, c: C.ink }],
      grade: (p, G) => {
        if (gd(G, p[0], p[1], M.qAVC, M.mAVC) < 0.6) return [crit(1, 'Where MC crosses the minimum of AVC', 2)];
        if (gd(G, p[0], p[1], M.qATC, M.mATC) < 0.6) return [crit(0, 'That\'s minimum ATC, the break-even point. Shutdown is at minimum AVC.', 2)];
        return [crit(0, 'The shutdown point is where MC crosses AVC at AVC\'s lowest point', 2)];
      } },
    { prompt: 'Trace this perfectly competitive firm\'s <b>short-run supply curve</b>.', pts: 3, mode: 'line', opts: { xmax: 11, ymax: 8 },
      given: () => [{ f: M.ATC, from: 0.9, to: 10.8, c: C.em, lab: 'ATC', at: 10.6, dx: -2, dy: -6, anc: 'end' }, { f: M.AVC, from: 0.3, to: 10.8, c: C.gr, w: 1.8, lab: 'AVC', at: 10.4, dx: -2, dy: 14, anc: 'end' }, { f: M.MC, from: 0.3, to: 10.6, c: C.gr, w: 1.6, lab: 'MC', at: 10.2, dx: -8, dy: 2, anc: 'end' }],
      answer: () => [{ f: M.MC, from: M.qAVC, to: 10.6, c: C.ink, w: 3, dash: 1 }, { dot: [M.qAVC, M.mAVC], c: C.pk }],
      grade: (S, G) => {
        const on = S.B.filter(p => p[0] >= M.qAVC - 0.3), err = on.length ? on.reduce((a, p) => a + Math.abs(p[1] - M.MC(p[0])), 0) / on.length : 9;
        return [
          crit(gd(G, S.B[0][0], S.B[0][1], M.qAVC, M.mAVC) < 0.8, 'Starts at the shutdown point (minimum AVC)'),
          crit(on.length >= 4 && err < 0.45 && S.xmax > 8.5, 'Follows the MC curve upward'),
          crit(S.xmin > M.qAVC - 0.5, 'Leaves out the part of MC below AVC')];
      } }
  ];
  const maxB = DRAW.reduce((a, t) => a + t.pts, 0);

  function drawUser(t) {
    const svg = t.svg, G = t.G; svg.querySelector('g.user')?.remove();
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.setAttribute('class', 'user');
    if (t.mode === 'line' && t.stroke.length > 1) {
      const p = document.createElementNS(g.namespaceURI, 'path');
      p.setAttribute('d', t.stroke.map((q, i) => (i ? 'L' : 'M') + G.X(q[0]).toFixed(1) + ' ' + G.Y(q[1]).toFixed(1)).join(''));
      p.setAttribute('fill', 'none'); p.setAttribute('stroke', 'var(--em)'); p.setAttribute('stroke-width', '3.4'); p.setAttribute('stroke-linecap', 'round'); p.setAttribute('stroke-linejoin', 'round');
      g.appendChild(p);
    }
    if (t.mode === 'point' && t.point) {
      const c = document.createElementNS(g.namespaceURI, 'circle');
      c.setAttribute('cx', G.X(t.point[0])); c.setAttribute('cy', G.Y(t.point[1])); c.setAttribute('r', '6'); c.setAttribute('fill', 'var(--em)'); c.setAttribute('stroke', 'var(--bg)'); c.setAttribute('stroke-width', '2');
      g.appendChild(c);
    }
    svg.appendChild(g);
  }
  function renderTask(t, show) {
    t.G = plot(t.svg, Object.assign({ aria: 'Drawing area' }, t.opts, { items: t.given().concat(show ? t.answer() : []) }));
    drawUser(t);
  }
  function toData(t, e) {
    const pt = t.svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY;
    const q = pt.matrixTransform(t.svg.getScreenCTM().inverse()), G = t.G;
    if (!G.inside(q.x, q.y)) return null;
    return [Math.max(0, Math.min(G.xm, G.ix(q.x))), Math.max(G.y0, Math.min(G.y1, G.iy(q.y)))];
  }

  $('#drawList').innerHTML = DRAW.map((t, i) => `<div class="q" id="dq${i}"><h4><span class="num">B${i + 1}.</span>${t.prompt} <span class="foot">(${t.pts} pts · ${t.mode === 'line' ? 'drag to draw' : 'tap to place a point'})</span></h4>
    <div class="draw"><svg id="dv${i}"></svg></div>
    <div class="row"><button class="btn" type="button" data-check>Check</button><button class="btn ghost" type="button" data-clear>Clear</button><span class="score"></span></div><ul class="fb"></ul></div>`).join('');

  DRAW.forEach((t, i) => {
    const box = $('#dq' + i);
    t.svg = $('#dv' + i); t.stroke = []; t.point = null;
    renderTask(t, false);
    let drawing = false;
    t.svg.addEventListener('pointerdown', e => {
      const d = toData(t, e); if (!d) return;
      e.preventDefault();
      if (t.mode === 'point') { t.point = d; drawUser(t); return; }
      t.stroke = [d]; drawing = true;
      try { t.svg.setPointerCapture(e.pointerId); } catch (_) {}
      drawUser(t);
    });
    t.svg.addEventListener('pointermove', e => { if (!drawing) return; const d = toData(t, e); if (d) { t.stroke.push(d); drawUser(t); } });
    const end = () => { drawing = false; };
    t.svg.addEventListener('pointerup', end); t.svg.addEventListener('pointercancel', end);

    box.querySelector('[data-clear]').addEventListener('click', () => {
      t.stroke = []; t.point = null; delete state.B[i];
      box.querySelector('.fb').innerHTML = ''; box.querySelector('.score').textContent = '';
      renderTask(t, false); update();
    });
    box.querySelector('[data-check]').addEventListener('click', () => {
      const fb = box.querySelector('.fb');
      if (t.mode === 'line' && t.stroke.length < 6) { fb.innerHTML = '<li class="n">Draw a curve on the graph first.</li>'; return; }
      if (t.mode === 'point' && !t.point) { fb.innerHTML = '<li class="n">Tap a point on the graph first.</li>'; return; }
      const res = t.mode === 'line' ? t.grade(tools(t.stroke, t.G), t.G) : t.grade(t.point, t.G);
      const sc = res.reduce((a, r) => a + (r.ok ? r.pts : 0), 0);
      fb.innerHTML = res.map(r => `<li class="${r.ok ? 'y' : 'n'}">${r.ok ? '✓' : '✗'} ${r.msg}${r.pts > 1 ? ` (${r.pts} pts)` : ''}</li>`).join('') + (sc < t.pts ? '<li>The correct answer is now shown dashed on the graph. Clear and try again if you want.</li>' : '');
      box.querySelector('.score').textContent = `${sc} / ${t.pts}`;
      state.B[i] = sc; renderTask(t, true); update();
    });
  });

  /* ---------------- Part C: free response ---------------- */
  const lastNum = s => { const m = s.replace(/[$,]/g, '').match(/-?\d+(\.\d+)?/g); return m ? +m[m.length - 1] : null; };
  const num = (v, tol = 0.01) => s => { const n = lastNum(s); return n !== null && Math.abs(n - v) <= tol; };
  const has = (...res) => s => res.every(r => r.test(s));
  const FRQ = [
    { title: 'FRQ 1: Peachy Pies (perfect competition)', intro: '<p>Peachy Pies is a profit-maximizing firm in a perfectly competitive market. In the short run, it is earning a positive economic profit.</p>',
      parts: [
        { label: '(a) State the rule Peachy Pies uses to choose its profit-maximizing quantity, in terms of price.',
          rub: [{ d: 'P = MC (or MR = MC, with P = MR)', t: has(/\b(p|price)\s*(=|equals|is equal to|equal to)\s*(mc|marginal cost)|\bmr\s*=\s*mc|marginal revenue\s*(=|equals|is equal to)\s*marginal cost/) }],
          model: 'Produce where P = MC. (For a PC firm P = MR, so this is the MR = MC rule.)' },
        { label: '(b) The market price is $12. Peachy Pies produces 50 pies, and its ATC at that output is $9. Calculate its economic profit. Show your work.',
          rub: [{ d: 'Profit = (12 − 9) × 50 = $150', t: num(150) }], model: 'Profit = (P − ATC) × q = (12 − 9) × 50 = $150.' },
        { label: '(c) The rent on Peachy Pies\' kitchen increases. What happens to its profit-maximizing quantity in the short run? Explain.',
          rub: [{ d: 'Quantity stays the same', t: has(/(no change|not change|n'?t change|stays? the same|remains? the same|same|unchanged|constant)/) },
                { d: 'Explains that rent is a fixed cost, so MC doesn\'t change', t: has(/fixed/, /(\bmc\b|marginal cost)/) }],
          model: 'Quantity stays the same. Rent is a fixed cost, which does not affect marginal cost, so MR = MC still happens at the same quantity. Only profit falls.' },
        { label: '(d) Because firms in this market are earning economic profit, what will happen in the long run to (i) the number of firms and (ii) the market price?',
          rub: [{ d: 'Number of firms increases (entry)', t: has(/(enter|entry|more firms|firms? (will )?increase|increase in (the )?(number of )?firms)/) },
                { d: 'Market price falls', t: has(/(price|\bp\b)[^.]*\b(fall|falls|decrease|decreases|drop|drops|lower|goes down|declines?)|(fall|falls|decrease|decreases|drop|drops|lower|declines?)[^.]*\bprice/) }],
          model: '(i) New firms enter, so the number of firms increases. (ii) Market supply shifts right and the price falls until economic profit is zero (P = min ATC).' },
        { label: '(e) In long-run equilibrium, is Peachy Pies productively efficient? Explain.',
          rub: [{ d: 'Yes', t: has(/\byes\b|\bis productively efficient/) },
                { d: 'Because it produces at the minimum of ATC', t: has(/(min(imum)?|lowest|bottom)[^.]*(atc|average total cost)|(atc|average total cost)[^.]*(min(imum)?|lowest|bottom)/) }],
          model: 'Yes. In long-run equilibrium, P = min ATC, so the firm produces at the lowest possible average total cost.' }
      ] },
    { title: 'FRQ 2: Sparkle Water (monopoly)', intro: '<p>Sparkle Water is the only seller of bottled water on an island. Its demand curve is <b>P = 40 − 2Q</b>, and its marginal cost and average total cost are both constant at <b>$8</b>.</p>',
      parts: [
        { label: '(a) For any quantity above zero, is Sparkle Water\'s marginal revenue greater than, less than, or equal to price? Explain.',
          rub: [{ d: 'MR is less than price', t: has(/less|lower|below|smaller/) },
                { d: 'To sell another unit it must lower the price on all units', t: has(/(lower|cut|reduce|drop|decrease)[^.]*(all|every|each|previous|other|earlier)|(all|every|each|previous|other)[^.]*(lower|cut|reduce|drop|decrease)/) }],
          model: 'MR is less than price, because a single-price monopolist must lower the price on all units, not just the extra one, to sell one more.' },
        { label: '(b) Calculate the profit-maximizing quantity. Show your work.', rub: [{ d: 'Q = 8 (MR = 40 − 4Q = 8)', t: num(8) }], model: 'MR = 40 − 4Q. Set MR = MC: 40 − 4Q = 8, so Q = 8.' },
        { label: '(c) Calculate the profit-maximizing price.', rub: [{ d: 'P = $24', t: num(24) }], model: 'P = 40 − 2(8) = $24 (read from demand, not MR).' },
        { label: '(d) Calculate Sparkle Water\'s economic profit.', rub: [{ d: 'Profit = (24 − 8) × 8 = $128', t: num(128) }], model: 'Profit = (P − ATC) × Q = (24 − 8) × 8 = $128.' },
        { label: '(e) Calculate the allocatively efficient quantity.', rub: [{ d: 'Q = 16 (where P = MC)', t: num(16) }], model: 'Set P = MC: 40 − 2Q = 8, so Q = 16.' },
        { label: '(f) Calculate the deadweight loss from monopoly.', rub: [{ d: 'DWL = ½ × (16 − 8) × (24 − 8) = $64', t: num(64) }], model: 'DWL = ½ × (16 − 8) × (24 − 8) = $64.' },
        { label: '(g) If Sparkle Water could perfectly price discriminate, what quantity would it produce, and how much consumer surplus would there be?',
          rub: [{ d: 'Quantity is 16', t: has(/\b16\b/) }, { d: 'Consumer surplus is zero', t: has(/(zero|\b0\b|\$0|none|no consumer surplus|no cs)/) }],
          model: 'It produces 16 units (where D = MC), and consumer surplus is zero because each buyer pays exactly their willingness to pay.' }
      ] },
    { title: 'FRQ 3: Alpha and Beta (game theory)', intro: `<p>Alpha and Beta are the only two airlines on a route. Each chooses a high or low price at the same time. Alpha's profit is listed first.</p>
      <table class="mx"><thead><tr><th></th><th>Beta: High</th><th>Beta: Low</th></tr></thead><tbody><tr><th>Alpha: High</th><td>$60, $50</td><td>$20, $70</td></tr><tr><th>Alpha: Low</th><td>$80, $15</td><td>$35, $30</td></tr></tbody></table>`,
      parts: [
        { label: '(a) Does Alpha have a dominant strategy? If so, what is it? Explain using numbers from the matrix.',
          rub: [{ d: 'Yes, Low', t: has(/\blow\b/) }, { d: 'Compares the right numbers (80 > 60 and 35 > 20)', t: has(/80/, /35/) }],
          model: 'Yes, Low. If Beta picks High, Alpha earns 80 with Low vs. 60 with High. If Beta picks Low, Alpha earns 35 with Low vs. 20 with High.' },
        { label: '(b) Does Beta have a dominant strategy? If so, what is it? Explain using numbers from the matrix.',
          rub: [{ d: 'Yes, Low', t: has(/\blow\b/) }, { d: 'Compares the right numbers (70 > 50 and 30 > 15)', t: has(/70/, /30/) }],
          model: 'Yes, Low. If Alpha picks High, Beta earns 70 with Low vs. 50 with High. If Alpha picks Low, Beta earns 30 with Low vs. 15 with High.' },
        { label: '(c) Identify the Nash equilibrium.',
          rub: [{ d: 'Both price Low (Alpha Low, Beta Low)', t: has(/low[^.]*low|both[^.]*low|\(\s*low\s*,\s*low\s*\)/) }],
          model: 'Alpha Low, Beta Low, earning $35 and $30.' },
        { label: '(d) Suppose the airlines secretly agree to both price High. Does Alpha have an incentive to cheat? Explain using numbers.',
          rub: [{ d: 'Yes', t: has(/\byes\b|incentive to cheat|would cheat|will cheat/) }, { d: 'Alpha would earn $80 instead of $60 by switching to Low', t: has(/80/) }],
          model: 'Yes. If Beta keeps its promise and prices High, Alpha earns $80 by switching to Low instead of $60 by sticking to High. That\'s why collusion is unstable.' }
      ] }
  ];
  FRQ.forEach(f => { f.max = f.parts.reduce((a, p) => a + p.rub.length, 0); });
  const maxC = FRQ.reduce((a, f) => a + f.max, 0);

  $('#frqList').innerHTML = FRQ.map((f, i) => `<div class="q" id="fq${i}"><h4><span class="num">C${i + 1}.</span><b>${f.title}</b> <span class="foot">(${f.max} pts)</span></h4>${f.intro}
    ${f.parts.map((p, j) => `<div class="part"><label for="fa${i}_${j}">${p.label}</label><textarea id="fa${i}_${j}" rows="3"></textarea><div id="fr${i}_${j}"></div></div>`).join('')}
    <div class="row"><button class="btn" type="button" data-grade="${i}">Grade ${f.title.split(':')[0]}</button><span class="score" id="fs${i}"></span></div></div>`).join('');

  document.querySelectorAll('[data-grade]').forEach(b => b.addEventListener('click', () => {
    const i = +b.dataset.grade, f = FRQ[i]; let tot = 0;
    f.parts.forEach((p, j) => {
      const txt = $(`#fa${i}_${j}`).value.toLowerCase().replace(/\s+/g, ' ').trim();
      const got = p.rub.map(r => !!txt && r.t(txt)), s = got.filter(Boolean).length; tot += s;
      const out = $(`#fr${i}_${j}`);
      out.innerHTML = `<ul class="fb">${p.rub.map((r, k) => `<li class="${got[k] ? 'y' : 'n'}">${got[k] ? '✓' : '✗'} ${r.d}</li>`).join('')}</ul><div class="model"><b>Model answer:</b> ${p.model}</div>`;
    });
    state.C[i] = tot;
    $('#fs' + i).textContent = `${tot} / ${f.max}`;
    update();
  }));

  /* ---------------- results ---------------- */
  function update() {
    const bDone = Object.keys(state.B).length, cDone = Object.keys(state.C).length;
    const b = Object.values(state.B).reduce((a, v) => a + v, 0), c = Object.values(state.C).reduce((a, v) => a + v, 0);
    $('#rA').textContent = state.A === null ? '–' : `${state.A}/${MCQ.length}`;
    $('#rB').textContent = bDone ? `${b}/${maxB}` : '–';
    $('#rC').textContent = cDone ? `${c}/${maxC}` : '–';
    const all = state.A !== null && bDone === DRAW.length && cDone === FRQ.length;
    if (all) {
      /* weight like the exam: MCQ about 2/3, free response (graphs + FRQs) about 1/3 */
      const pct = (state.A / MCQ.length) * 0.66 + ((b + c) / (maxB + maxC)) * 0.34;
      const ap = pct >= 0.75 ? 5 : pct >= 0.6 ? 4 : pct >= 0.45 ? 3 : pct >= 0.3 ? 2 : 1;
      $('#rAP').textContent = ap;
      $('#resNote').textContent = `You earned about ${Math.round(pct * 100)}% overall. ${ap >= 4 ? 'You\'re in good shape for tomorrow.' : ap === 3 ? 'Solid. Reread the explanations for the ones you missed.' : 'Go back over the units for the questions you missed, then try again.'}`;
    } else {
      $('#rAP').textContent = '–';
      const left = [state.A === null ? 'Part A' : '', bDone < DRAW.length ? `${DRAW.length - bDone} graph${DRAW.length - bDone > 1 ? 's' : ''}` : '', cDone < FRQ.length ? `${FRQ.length - cDone} FRQ${FRQ.length - cDone > 1 ? 's' : ''}` : ''].filter(Boolean).join(', ');
      $('#resNote').textContent = `Still to grade: ${left}. Your AP score appears once everything is graded.`;
    }
  }
  $('#resetAll').addEventListener('click', () => { location.href = 'quiz.html'; });

  renderMCQ(); update();
})();
