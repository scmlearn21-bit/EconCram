/* Micro Unit 3 test: Production, Cost & Perfect Competition.
   MCQ: write the correct answer FIRST in `o` (the page shuffles options).
   FRQ rubric: num(value) for a number answer, has(/regex/, ...) for key words (answers are lowercased). */
(function () {
  const { run, crit, gd, num, has, C, M } = window.QK;

  run({
    label: 'Micro · Unit 3',
    title: 'Unit 3 test: Production, cost & perfect competition',
    sub: 'Three parts, like the AP exam: multiple choice, graphs you draw yourself, and free response. Each part is graded when you submit it.',

    mcq: [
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
      { q: 'When the marginal product of labor is greater than the average product of labor, the average product of labor is',
        o: ['rising', 'falling', 'at its maximum', 'negative'],
        why: 'Marginal drives average: an above-average addition pulls the average up. AP is at its maximum only where MP = AP.' },
      { q: 'Ana\'s food truck earns $200,000 in revenue and pays $150,000 in explicit costs. To run it, she gave up a $60,000 salary. Her accounting profit and economic profit are',
        o: ['$50,000 and −$10,000', '$50,000 and $110,000', '−$10,000 and $50,000', '$200,000 and $140,000'],
        why: 'Accounting profit = 200,000 − 150,000 = $50,000. Economic profit also subtracts the $60,000 implicit cost: 50,000 − 60,000 = −$10,000.' },
      { q: 'A firm\'s total fixed cost is $200. When it produces 40 units, its ATC is $12. What is its AVC at 40 units?',
        o: ['$7', '$5', '$12', '$17'],
        why: 'AFC = 200 / 40 = $5. AVC = ATC − AFC = 12 − 5 = $7.' },
      { q: 'A firm doubles all of its inputs and its output triples. The firm is experiencing',
        o: ['increasing returns to scale, so LRATC is falling', 'diseconomies of scale, so LRATC is rising', 'constant returns to scale', 'diminishing marginal returns'],
        why: 'Output grows by more than inputs, which is increasing returns to scale (economies of scale). Diminishing marginal returns is a short-run idea about adding one variable input to a fixed one.' },
      { q: 'In an industry where economies of scale continue over a very large range of output, we would expect',
        o: ['a few large firms to dominate the industry', 'many small firms to compete', 'LRATC to be constant at every output', 'firms to operate in the range of diseconomies of scale'],
        why: 'A firm must get very large to reach minimum efficient scale, so only a few big firms can survive.' },
      { q: 'For a perfectly competitive firm, marginal revenue',
        o: ['equals the market price', 'is less than the market price', 'falls as the firm sells more', 'equals average total cost'],
        why: 'A price taker can sell every unit at the market price, so each extra unit adds exactly P to revenue: P = MR = AR = d.' },
      { q: 'Which of the following is true of a perfectly competitive firm in long-run equilibrium?',
        o: ['P = MC = minimum ATC, and economic profit is zero', 'P > MC, and economic profit is positive', 'P = AVC, and the firm is indifferent about shutting down', 'MR > MC, so the firm should expand'],
        why: 'Entry and exit push price to the bottom of ATC. P = MC means allocative efficiency; P = min ATC means productive efficiency; profit is normal (zero economic).' },
      { q: 'Firms in a perfectly competitive industry are earning positive economic profits. Which will happen in the long run?',
        o: ['Firms enter, market supply increases, and price falls until economic profit is zero', 'Firms exit, market supply decreases, and price rises', 'Market demand increases until profit disappears', 'Each firm\'s ATC curve falls permanently'],
        why: 'Profit attracts entry. Market supply shifts right, price falls, and each firm\'s horizontal d = MR shifts down until it touches min ATC.' }
    ],

    draw: [
      { prompt: 'These are a firm\'s AVC and ATC curves. Draw the <b>marginal cost (MC)</b> curve.', pts: 4, mode: 'line', opts: { ymax: 10 },
        given: () => [{ f: M.AVC, from: 0.2, to: 9.8, c: C.pk, w: 2.4, lab: 'AVC', at: 9.8, dx: 2, dy: 12, anc: 'end' }, { f: M.ATC, from: 0.75, to: 9.8, c: C.gr, w: 2.4, lab: 'ATC', at: 9.8, dx: -2, dy: -6, anc: 'end' }],
        answer: () => [{ f: M.MC, from: 0.3, to: 10, c: C.ink, dash: 1, lab: 'MC', at: 9.3, dx: -8, dy: 2, anc: 'end' }],
        grade: S => [
          crit(S.dist(M.qAVC, M.mAVC) < 0.7, 'Passes through the minimum point of AVC'),
          crit(S.dist(M.qATC, M.mATC) < 0.7, 'Passes through the minimum point of ATC'),
          crit((S.yAt(9) ?? -1) > M.ATC(9) + 0.8, 'Rises steeply above ATC at high output (diminishing returns)'),
          crit(S.lo[0] < M.qAVC - 0.5 && S.lo[1] < M.mAVC, 'Bottoms out to the left of and below AVC\'s minimum')] },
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
        } }
    ],

    frq: [
      { title: 'Peachy Pies (perfect competition)', intro: '<p>Peachy Pies is a profit-maximizing firm in a perfectly competitive market. In the short run, it is earning a positive economic profit.</p>',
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
      { title: 'Crumb &amp; Co. (production and costs)', intro: `<p>Crumb &amp; Co. is a bakery with a fixed kitchen. The table shows its total product (loaves per hour) as it hires workers.</p>
        <table style="max-width:420px"><thead><tr><th class="n">Workers</th><th class="n">0</th><th class="n">1</th><th class="n">2</th><th class="n">3</th><th class="n">4</th><th class="n">5</th></tr></thead>
        <tbody><tr><th class="n">TP</th><td class="n">0</td><td class="n">8</td><td class="n">20</td><td class="n">30</td><td class="n">36</td><td class="n">38</td></tr></tbody></table>`,
        parts: [
          { label: '(a) Calculate the marginal product of the third worker.', rub: [{ d: 'MP = 30 − 20 = 10', t: num(10) }], model: 'MP = ΔTP / ΔL = 30 − 20 = 10 loaves.' },
          { label: '(b) With which worker do diminishing marginal returns begin? Explain.',
            rub: [{ d: 'The third worker', t: has(/(third|3rd|\b3\b)/) }, { d: 'Because that\'s where MP first falls (12 → 10)', t: has(/(fall|falls|decrease|drop|declin|less|lower|smaller)/) }],
            model: 'The third worker. MP is 8, 12, 10, 6, 2, so MP first falls (from 12 to 10) when the third worker is hired.' },
          { label: '(c) Calculate the average product of labor with 4 workers.', rub: [{ d: 'AP = 36 / 4 = 9', t: num(9) }], model: 'AP = TP / L = 36 / 4 = 9 loaves per worker.' },
          { label: '(d) The bakery\'s total fixed cost is $100. At an output of 20 loaves, its ATC is $15. Calculate its AVC at that output.',
            rub: [{ d: 'AFC = $5, so AVC = 15 − 5 = $10', t: num(10) }], model: 'AFC = 100 / 20 = $5. AVC = ATC − AFC = 15 − 5 = $10.' },
          { label: '(e) Explain why the MC curve crosses the ATC curve at ATC\'s minimum.',
            rub: [{ d: 'When MC is below ATC, it pulls ATC down', t: has(/(below|less than|under|lower than|smaller than)/, /(fall|decreas|down|drop|pull)/) },
                  { d: 'When MC is above ATC, it pulls ATC up', t: has(/(above|greater than|more than|over|higher than|bigger than)/, /(rise|rising|increas|\bup\b|pull)/) }],
            model: 'When MC is below ATC, each extra unit costs less than the average, pulling ATC down. When MC is above ATC, it pulls ATC up. So ATC stops falling and starts rising exactly where MC crosses it: at ATC\'s minimum.' }
        ] }
    ]
  });
})();
