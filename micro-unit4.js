/* Micro Unit 4 test: Imperfect Competition.
   MCQ: write the correct answer FIRST in `o` (the page shuffles options).
   FRQ rubric: num(value) for a number answer, has(/regex/, ...) for key words (answers are lowercased). */
(function () {
  const { run, crit, gd, num, has, matrix, C, M } = window.QK;
  const LK = matrix('Lee', 'Kim', ['High', 'Low'], [['$50, $40', '$30, $45'], ['$40, $35', '$20, $30']], 'Lee\'s payoff is listed first, Kim\'s second.');
  /* a simple monopoly with constant MC = ATC = $4 for the DWL and price-discrimination graphs */
  const simple = () => [{ f: M.Dm, from: 0, to: 9.8, c: C.pk, lab: 'D', at: 9.2, dx: 2, dy: -4 }, { f: M.MRm, from: 0, to: 5, c: C.pk, w: 1.8, dash: 1, lab: 'MR', at: 4.9, dx: 4, dy: 0 }, { h: 4, solid: 1, c: C.ink, w: 2.2, lab: 'MC = ATC' }];

  run({
    label: 'Micro · Unit 4',
    title: 'Unit 4 test: Imperfect competition',
    sub: 'Three parts, like the AP exam: multiple choice, graphs you draw yourself, and free response. Each part is graded when you submit it.',

    mcq: [
      { q: 'A monopolist faces demand P = 20 − Q and has constant MC = ATC = $8. Its profit-maximizing quantity and price are',
        o: ['Q = 6, P = $14', 'Q = 12, P = $8', 'Q = 6, P = $8', 'Q = 12, P = $14'],
        why: 'MR = 20 − 2Q (twice as steep). Set MR = MC: 20 − 2Q = 8, so Q = 6. Price comes from demand: P = 20 − 6 = $14.' },
      { q: 'For the monopolist in the previous question, the deadweight loss is',
        o: ['$18', '$0', '$36', '$72'],
        why: 'The efficient quantity is where P = MC: 20 − Q = 8, so Q = 12. DWL = ½ × (12 − 6) × (14 − 8) = $18. ($36 is the monopolist\'s profit.)' },
      { q: 'A profit-maximizing single-price monopolist will never produce on the part of its demand curve where',
        o: ['demand is price inelastic', 'demand is price elastic', 'marginal revenue is positive', 'price is above marginal cost'],
        why: 'Where demand is inelastic, MR is negative. MC is always positive, so MR = MC can only happen where MR > 0, the elastic range.' },
      { q: 'A monopolist is producing where MR = MC. At that output, P = $15, ATC = $18, and AVC = $12. In the short run, it should',
        o: ['keep producing, because price covers average variable cost', 'shut down, because price is below ATC', 'raise its price above the demand curve', 'produce where P = MC instead'],
        why: 'Same shutdown rule as any firm: P > AVC, so producing loses less than shutting down and paying all fixed costs.' },
      { q: 'Compared with a perfectly competitive industry in long-run equilibrium, a monopoly is',
        o: ['neither allocatively nor productively efficient', 'allocatively efficient but not productively efficient', 'productively efficient but not allocatively efficient', 'both allocatively and productively efficient'],
        why: 'A monopolist charges P > MC (not allocatively efficient) and doesn\'t produce at minimum ATC (not productively efficient).' },
      { q: 'Which of the following is a legal barrier to entry that can create a monopoly?',
        o: ['A patent', 'Economies of scale', 'Control of a key natural resource', 'Heavy advertising by rival firms'],
        why: 'Patents and licenses are legal barriers. Economies of scale and control of resources are barriers too, just not legal ones.' },
      { q: 'Compared with a single-price monopolist with the same costs, a perfectly price-discriminating monopolist will',
        o: ['produce more output, earn more profit, and leave zero consumer surplus', 'produce less output and leave more consumer surplus', 'produce the same output at a higher single price', 'produce more output but create a larger deadweight loss'],
        why: 'Charging each buyer their willingness to pay makes MR = D, so it produces out to where D meets MC (the efficient quantity). There\'s no DWL, and the firm captures all of the surplus.' },
      { q: 'Which of the following is NOT a condition needed for a firm to price discriminate?',
        o: ['Its product must be identical to its competitors\' products', 'It has some market power', 'It can separate customers into groups', 'Customers can\'t easily resell the product'],
        why: 'Price discrimination needs market power, a way to segment buyers, and no resale. An identical product to competitors would actually mean no market power.' },
      { q: '"Mutual interdependence" in an oligopoly means that',
        o: ['each firm\'s profit depends on its own choices and on its rivals\' choices', 'firms always collude to set prices', 'each firm is a price taker', 'all firms must sell identical products'],
        why: 'With only a few firms, one firm\'s pricing or output decision changes its rivals\' profits, so each has to anticipate the others. That\'s why we use game theory.' },
      { q: 'Cartel agreements tend to be unstable mainly because',
        o: ['each member can earn more by secretly cutting its price or raising its output', 'cartels always earn zero economic profit', 'demand facing a cartel is perfectly elastic', 'members have identical costs'],
        why: 'Once everyone else holds the price high, cheating is the most profitable move for each member, so agreements break down. Different costs among members make it worse.' },
      { q: 'Use the payoff matrix. Which outcome is the Nash equilibrium?', extra: LK,
        o: ['Lee High, Kim Low', 'Lee High, Kim High', 'Lee Low, Kim High', 'Lee Low, Kim Low'],
        why: 'Lee always does better with High (50 > 40 and 30 > 20). Given Lee picks High, Kim prefers Low (45 > 40). At (High, Low), neither wants to switch.' },
      { q: 'Use the same payoff matrix. Which statement is correct?', extra: LK,
        o: ['Lee has a dominant strategy to price High; Kim has no dominant strategy', 'Both players have dominant strategies', 'Kim\'s dominant strategy is to price Low', 'Neither player has a dominant strategy'],
        why: 'Lee: High wins either way. Kim: if Lee is High, Kim wants Low (45 > 40); if Lee is Low, Kim wants High (35 > 30). Kim\'s best move depends on Lee, so Kim has no dominant strategy.' }
    ],

    draw: [
      { prompt: 'A single-price monopolist faces this demand curve. Draw its <b>marginal revenue (MR)</b> curve.', pts: 4, mode: 'line', opts: { ymin: -2, ymax: 10 },
        given: () => [{ f: M.Dm, from: 0, to: 9.8, c: C.pk, w: 2.4, lab: 'D', at: 9.2, dx: 2, dy: -4 }],
        answer: () => [{ f: M.MRm, from: 0, to: 6, c: C.ink, dash: 1, lab: 'MR', at: 5.6, dx: 6, dy: 4 }],
        grade: S => {
          const B = S.B; let xi = null;
          for (let i = 1; i < B.length; i++) if (B[i - 1][1] > 0 && B[i][1] <= 0) { xi = B[i - 1][0] + (B[i][0] - B[i - 1][0]) * B[i - 1][1] / (B[i - 1][1] - B[i][1]); break; }
          if (xi === null && B.length) { const near = B.reduce((a, b) => Math.abs(b[1]) < Math.abs(a[1]) ? b : a); if (Math.abs(near[1]) < 0.35) xi = near[0]; }
          const mid = B.filter(p => p[0] >= 0.8 && p[0] <= 4.5), f = S.fit(x => x <= 5.5);
          return [
            crit(S.xmin < 1 && Math.abs(B[0][1] - M.Dm(B[0][0])) < 1.3, 'Starts at the same price intercept as demand'),
            crit(xi !== null && xi > 4.2 && xi < 5.8, 'Hits zero at half of demand\'s quantity intercept (Q = 5)'),
            crit(mid.length >= 3 && mid.every(p => p[1] < M.Dm(p[0]) - 0.3), 'Lies below the demand curve'),
            crit(f.m > -2.6 && f.m < -1.5, 'Twice as steep as demand (slope about −2)')];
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
      { prompt: 'This monopolist charges one price. Tap anywhere inside the <b>deadweight loss</b> area.', pts: 2, mode: 'point', opts: {},
        given: simple,
        answer: () => [{ poly: [[3, 7], [6, 4], [3, 4]], hatch: 1, op: .7, t: [4.1, 4.6, 'DWL'] }, { v: 3, y1: 7, c: C.ink }, { h: 7, x1: 3, c: C.ink }],
        grade: ([x, y]) => {
          if (x >= 2.9 && y >= 3.9 && y <= M.Dm(x) + 0.15) return [crit(1, 'Inside the triangle between D and MC, from Qm (3) to Qc (6)', 2)];
          if (x < 3 && y >= 4 && y <= 7) return [crit(0, 'That\'s the monopolist\'s profit rectangle. DWL is the triangle to the right of Qm, between D and MC.', 2)];
          if (x < 3 && y > 7) return [crit(0, 'That\'s consumer surplus. DWL is the triangle to the right of Qm, between D and MC.', 2)];
          return [crit(0, 'DWL is the triangle between demand and MC, from the monopoly quantity (where MR = MC) out to where D = MC', 2)];
        } },
      { prompt: 'If this monopolist could <b>perfectly price discriminate</b>, tap the point showing the last unit it would sell (its quantity, and the price of that last unit).', pts: 2, mode: 'point', opts: {},
        given: simple,
        answer: () => [{ poly: [[0, 10], [0, 4], [6, 4]], fill: 'var(--emd)', op: .3 }, { dot: [6, 4], c: C.pk, r: 5 }, { v: 6, y1: 4, c: C.ink }],
        grade: (p, G) => {
          if (gd(G, p[0], p[1], 6, 4) < 0.6) return [crit(1, 'Where demand meets MC: it sells every unit someone values above MC', 2)];
          if (gd(G, p[0], p[1], 3, 7) < 0.6) return [crit(0, 'That\'s the single-price monopoly point. With perfect price discrimination, MR = D, so it produces where D meets MC.', 2)];
          if (gd(G, p[0], p[1], 3, 4) < 0.6) return [crit(0, 'That\'s where the old MR meets MC. With perfect price discrimination, MR = D, so it produces where D meets MC.', 2)];
          return [crit(0, 'With perfect price discrimination, MR = D, so the firm produces where demand crosses MC', 2)];
        } }
    ],

    frq: [
      { title: 'Sparkle Water (monopoly)', intro: '<p>Sparkle Water is the only seller of bottled water on an island. Its demand curve is <b>P = 40 − 2Q</b>, and its marginal cost and average total cost are both constant at <b>$8</b>.</p>',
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
      { title: 'Alpha and Beta (game theory)', intro: `<p>Alpha and Beta are the only two airlines on a route. Each chooses a high or low price at the same time. Alpha's profit is listed first.</p>
        ${matrix('Alpha', 'Beta', ['High', 'Low'], [['$60, $50', '$20, $70'], ['$80, $15', '$35, $30']])}`,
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
    ]
  });
})();
