/* EconCram test engine. A test file in tests/ calls QK.run({...}) with its questions.
   Everything is graded in the browser: MCQs by answer key, drawings by shape checks,
   free responses by rubric keywords and numbers. */
(function () {
  const { plot, C, M } = window.EG;
  const $ = s => document.querySelector(s);

  /* ---------- helpers test files can use ---------- */
  const gd = (G, x1, y1, x2, y2) => Math.hypot((x1 - x2) / G.xm * 10, (y1 - y2) / (G.y1 - G.y0) * 10); // distance in grid squares
  const crit = (ok, msg, pts = 1) => ({ ok: !!ok, msg, pts });
  const lastNum = s => { const m = s.replace(/[$,]/g, '').match(/-?\d+(\.\d+)?/g); return m ? +m[m.length - 1] : null; };
  const num = (v, tol = 0.01) => s => { const n = lastNum(s); return n !== null && Math.abs(n - v) <= tol; };
  const has = (...res) => s => res.every(r => r.test(s));
  const matrix = (rowName, colName, opts, pay, note) => `<table class="mx" style="margin:4px 0 10px"><thead><tr><th></th>${opts.map(o => `<th>${colName}: ${o}</th>`).join('')}</tr></thead><tbody>
    ${opts.map((o, i) => `<tr><th>${rowName}: ${o}</th>${pay[i].map(p => `<td>${p}</td>`).join('')}</tr>`).join('')}</tbody></table>${note ? `<p class="foot" style="margin:0 0 8px">${note}</p>` : ''}`;

  /* turns a drawn stroke into something easy to grade */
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

  function run(T) {
    const MCQ = T.mcq || [], DRAW = T.draw || [], FRQ = T.frq || [];
    const state = { A: null, B: {}, C: {} };
    document.title = `${T.title} · ${window.SITE ? SITE.name : 'EconCram'}`;
    $('#tTitle').textContent = T.title;
    $('#tSub').textContent = T.sub || '';
    $('#tUnit').textContent = T.label || '';
    if (!MCQ.length) $('#mcq').hidden = true;
    if (!DRAW.length) $('#draw').hidden = true;
    if (!FRQ.length) $('#frq').hidden = true;
    $('#mcqIntro').textContent = `${MCQ.length} questions. Pick one answer each, then submit to see what you got right and why.`;

    /* ----- Part A: multiple choice (correct answer is always written first; options get shuffled) ----- */
    const rng = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    MCQ.forEach((m, i) => { const r = rng(i * 97 + 13), idx = m.o.map((_, j) => j); for (let j = idx.length - 1; j > 0; j--) { const k = Math.floor(r() * (j + 1)); [idx[j], idx[k]] = [idx[k], idx[j]]; } m.order = idx; });
    const L4 = ['A', 'B', 'C', 'D', 'E'];
    function renderMCQ() {
      $('#mcqList').innerHTML = MCQ.map((m, i) => `<div class="q" id="mq${i}"><h4><span class="num">${i + 1}.</span>${m.q}</h4>${m.extra || ''}
        ${m.order.map((oi, j) => `<label class="opt"><input type="radio" name="m${i}" value="${oi}"><span><b>${L4[j]}.</b> ${m.o[oi]}</span></label>`).join('')}
        <div class="why" hidden></div></div>`).join('');
      $('#mcqScore').textContent = ''; $('#mcqSubmit').disabled = false;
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
        w.innerHTML = (right ? '<b>Correct.</b> ' : `<b>${v < 0 ? 'No answer.' : 'Not quite.'} The answer is ${L4[m.order.indexOf(0)]}.</b> `) + m.why;
      });
      state.A = sc; $('#mcqScore').textContent = `${sc} / ${MCQ.length}`; $('#mcqSubmit').disabled = true; update();
    });
    $('#mcqReset').addEventListener('click', () => { state.A = null; renderMCQ(); update(); });

    /* ----- Part B: draw the graph ----- */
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
    function renderTask(t, show) { t.G = plot(t.svg, Object.assign({ aria: 'Drawing area' }, t.opts, { items: t.given().concat(show ? t.answer() : []) })); drawUser(t); }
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
      t.svg = $('#dv' + i); t.stroke = []; t.point = null; renderTask(t, false);
      let drawing = false;
      t.svg.addEventListener('pointerdown', e => {
        const d = toData(t, e); if (!d) return; e.preventDefault();
        if (t.mode === 'point') { t.point = d; drawUser(t); return; }
        t.stroke = [d]; drawing = true; try { t.svg.setPointerCapture(e.pointerId); } catch (_) {} drawUser(t);
      });
      t.svg.addEventListener('pointermove', e => { if (!drawing) return; const d = toData(t, e); if (d) { t.stroke.push(d); drawUser(t); } });
      const end = () => { drawing = false; };
      t.svg.addEventListener('pointerup', end); t.svg.addEventListener('pointercancel', end);
      box.querySelector('[data-clear]').addEventListener('click', () => {
        t.stroke = []; t.point = null; delete state.B[i];
        box.querySelector('.fb').innerHTML = ''; box.querySelector('.score').textContent = ''; renderTask(t, false); update();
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

    /* ----- Part C: free response ----- */
    FRQ.forEach(f => { f.max = f.parts.reduce((a, p) => a + p.rub.length, 0); });
    const maxC = FRQ.reduce((a, f) => a + f.max, 0);
    $('#frqList').innerHTML = FRQ.map((f, i) => `<div class="q" id="fq${i}"><h4><span class="num">C${i + 1}.</span><b>${f.title}</b> <span class="foot">(${f.max} pts)</span></h4>${f.intro}
      ${f.parts.map((p, j) => `<div class="part"><label for="fa${i}_${j}">${p.label}</label><textarea id="fa${i}_${j}" rows="3"></textarea><div id="fr${i}_${j}"></div></div>`).join('')}
      <div class="row"><button class="btn" type="button" data-grade="${i}">Grade FRQ ${i + 1}</button><span class="score" id="fs${i}"></span></div></div>`).join('');
    document.querySelectorAll('[data-grade]').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.grade, f = FRQ[i]; let tot = 0;
      f.parts.forEach((p, j) => {
        const txt = $(`#fa${i}_${j}`).value.toLowerCase().replace(/\s+/g, ' ').trim();
        const got = p.rub.map(r => !!txt && r.t(txt)); tot += got.filter(Boolean).length;
        $(`#fr${i}_${j}`).innerHTML = `<ul class="fb">${p.rub.map((r, k) => `<li class="${got[k] ? 'y' : 'n'}">${got[k] ? '✓' : '✗'} ${r.d}</li>`).join('')}</ul><div class="model"><b>Model answer:</b> ${p.model}</div>`;
      });
      state.C[i] = tot; $('#fs' + i).textContent = `${tot} / ${f.max}`; update();
    }));

    /* ----- results ----- */
    function update() {
      const bDone = Object.keys(state.B).length, cDone = Object.keys(state.C).length;
      const b = Object.values(state.B).reduce((a, v) => a + v, 0), c = Object.values(state.C).reduce((a, v) => a + v, 0);
      $('#rA').textContent = state.A === null ? '–' : `${state.A}/${MCQ.length}`;
      $('#rB').textContent = bDone ? `${b}/${maxB}` : '–';
      $('#rC').textContent = cDone ? `${c}/${maxC}` : '–';
      const all = (state.A !== null || !MCQ.length) && bDone === DRAW.length && cDone === FRQ.length;
      if (all) {
        /* weighted like the exam: MCQ about 2/3, free response (graphs + FRQs) about 1/3 */
        const mc = MCQ.length ? state.A / MCQ.length : 0, fr = (maxB + maxC) ? (b + c) / (maxB + maxC) : 0;
        const pct = MCQ.length && (maxB + maxC) ? mc * 0.66 + fr * 0.34 : (MCQ.length ? mc : fr);
        const ap = pct >= 0.75 ? 5 : pct >= 0.6 ? 4 : pct >= 0.45 ? 3 : pct >= 0.3 ? 2 : 1;
        $('#rAP').textContent = ap;
        $('#resNote').textContent = `You earned about ${Math.round(pct * 100)}% overall. ${ap >= 4 ? 'You\'re in good shape.' : ap === 3 ? 'Solid. Reread the explanations for the ones you missed.' : 'Go back over the unit for the questions you missed, then try again.'}`;
      } else {
        $('#rAP').textContent = '–';
        const left = [state.A === null && MCQ.length ? 'Part A' : '', bDone < DRAW.length ? `${DRAW.length - bDone} graph${DRAW.length - bDone > 1 ? 's' : ''}` : '', cDone < FRQ.length ? `${FRQ.length - cDone} FRQ${FRQ.length - cDone > 1 ? 's' : ''}` : ''].filter(Boolean).join(', ');
        $('#resNote').textContent = `Still to grade: ${left}. Your AP score appears once everything is graded.`;
      }
    }
    $('#resetAll').addEventListener('click', () => { location.reload(); });

    /* links back to the unit and on to the next test */
    const body = document.body, f = window.SITE && SITE.find(body.dataset.course, +body.dataset.unit);
    if (f && f.unit) $('#after').innerHTML = `<a class="btn ghost" href="${f.unit.page}">Review Unit ${f.unit.n}</a>${f.next ? `<a class="btn ghost" href="${f.next.test}">Next: Unit ${f.next.n} test →</a>` : ''}`;

    renderMCQ(); update();
  }

  window.QK = { run, crit, gd, num, has, matrix, C, M };
})();
