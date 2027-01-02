// Moving pictures only Maths needs. They join the ones in learn/visuals.js and are used the same way: see: { kind, ... }
//   primes    - two numbers as prime circles: what they share is the HCF. a, b: where the sliders start
//   parabola  - change a, b and c and see where the curve meets the x-axis. a, b, c; roots: true adds b² − 4ac
//   lines     - pairs of straight lines. cases: [[name, [a, b, c], [a, b, c]], ...], each line being ax + by = c
//   points    - the distance between two points. from: [x, y], to: [x, y]
//   section   - a point that cuts a line in a ratio. from, to
//   stairs    - an AP as steps. a, d; sum: true shows how two copies make a rectangle
//   thales    - a line across a triangle, and the ratios it makes
//   similar   - a triangle that grows without changing shape. sides: [3, 4, 5]
//   ratios    - sin, cos and tan as an angle opens; squares: true shows sin² + cos² = 1
//   tower     - heights from angles. angle, far
//   tangent   - a point moving away from a circle, and its tangents
//   sector    - a slice of a circle, or the segment left when its triangle is cut off
//   solid     - joined shapes that pull apart. shapes: any of 'toy', 'capsule', 'tent', 'scoop'
//   histogram - mean, mode and median of grouped data. from, width, counts, of: 'marks'
//   chance    - roll or toss many times. what: 'die', 'coin' or 'dice' (two of them, added)
//   curves    - graphs you can switch between. cases: [[name, [5, 0, −1] (that is 5x² − 1), [its zeroes], what to notice], ...]
//   figure    - a labelled figure. at: { A: [x, y], ... } on a 420 by 230 board, lines: 'AB BC', dashed: 'AD', circles: [['O', 60]],
//               arcs: [['BAC', '60°', how far out]], rights: 'ADB', texts: [['AB', '6 cm'] or [x, y, 'words']], put: { A: [dx, dy] } moves a name.
//               steps: [[name, 'AB ABC *CD', what to notice], ...] lights up lines and shapes (* in orange)
//   slip      - a sum someone got wrong: tap the first wrong line, then fix it. items and kinds come from slips.js
(function () {
    'use strict';

    const { escape, rich, captionHtml, say, replay, pick, modes, onPick, celebrate } = window.LearnVisuals.kit;

    const minus = text => String(text).replace(/-/g, '−');
    const tidy = (n, places = 2) => minus(Math.round(n * 10 ** places) / 10 ** places);
    const near = (a, b) => Math.abs(a - b) < 1e-9;
    const rad = degrees => degrees * Math.PI / 180;
    const line = (x1, y1, x2, y2, c = '') => `<path class="${c}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"></path>`;
    const words = (x, y, text, c = '') => `<text class="${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" dy="0.35em">${escape(text)}</text>`;
    const board = (w, h, label) => `<svg class="lm" viewBox="0 0 ${w} ${h}" role="img" aria-label="${escape(label)}"></svg>`;

    // list: [[id, name, from, to, start, step], ...]. show(values) runs now and after every move
    const slidersHtml = list => `<div class="lv-sliders">${list.map(([id, , from, to, start, step = 1]) =>
        `<label><span></span><input type="range" data-of="${id}" min="${from}" max="${to}" step="${step}" value="${start}"></label>`).join('')}</div>`;
    function useSliders(el, list, show) {
        const inputs = [...el.querySelectorAll('[data-of]')];
        const read = () => {
            const values = Object.fromEntries(inputs.map(i => [i.dataset.of, Number(i.value)]));
            inputs.forEach((input, n) => {
                const name = list[n][1], text = typeof name === 'function' ? name(values[list[n][0]]) : `${name} = ${minus(values[list[n][0]])}`;
                input.previousElementSibling.textContent = text;
            });
            show(values);
        };
        inputs.forEach(i => i.addEventListener('input', read));
        read();
        return read;
    }

    // ---------- Primes ----------
    const factorise = n => { const out = []; for (let p = 2; n > 1; p++) while (n % p === 0) { out.push(p); n /= p; } return out; };
    const PRIME_COLOURS = { 2: '#9CC4FF', 3: '#A5E887', 5: '#FFE07A', 7: '#FF9A9A' };

    function primes(el, spec) {
        const list = [['a', 'First number', 2, 60, spec.a || 24], ['b', 'Second number', 2, 60, spec.b || 36]];
        el.innerHTML = `${board(420, 190, 'Prime factors of two numbers in two overlapping circles')}${slidersHtml(list)}${captionHtml('')}`;
        useSliders(el, list, ({ a, b }) => {
            const left = factorise(a), right = factorise(b), both = [];
            [...left].forEach(p => { const i = right.indexOf(p); if (i >= 0) { both.push(p); right.splice(i, 1); left.splice(left.indexOf(p), 1); } });
            const place = (group, x, columns) => group.map((p, i) => {
                const rows = Math.ceil(group.length / columns), row = Math.floor(i / columns), inRow = Math.min(columns, group.length - row * columns);
                const cx = x + ((i % columns) - (inRow - 1) / 2) * 34, cy = 98 + (row - (rows - 1) / 2) * 32;
                return `<g class="lm-prime" style="animation-delay:${i * 60}ms"><circle cx="${cx}" cy="${cy}" r="14" style="fill:${PRIME_COLOURS[p] || '#CDB4FF'}"></circle>${words(cx, cy, p, 'dark')}</g>`;
            }).join('');
            el.querySelector('svg').innerHTML = `<circle class="lm-ring one" cx="160" cy="98" r="88"></circle><circle class="lm-ring two" cx="260" cy="98" r="88"></circle>
                ${words(52, 24, a, 'big')}${words(368, 24, b, 'big')}${place(left, 118, 2)}${place(both, 210, 1)}${place(right, 302, 2)}`;
            const times = g => g.join(' × '), hcf = both.reduce((x, y) => x * y, 1);
            say(el, `${a} = ${times(factorise(a))} and ${b} = ${times(factorise(b))}. ${both.length
                ? `They share ${times(both)}, so the HCF is ${hcf}.` : 'They share no primes, so the HCF is 1.'} Multiply every circle once for the LCM: ${a * b / hcf}.`);
        });
    }

    // ---------- Graphs ----------
    // The board goes from -8 to 8 across and -6 to 6 up, 25 to a square
    const X = x => 200 + x * 25, Y = y => 150 - y * 25;
    const grid = () => `<path class="lm-grid" d="${Array.from({ length: 15 }, (_, i) => `M${X(i - 7)} 0 V300`).join(' ')} ${Array.from({ length: 11 }, (_, i) => `M0 ${Y(i - 5)} H400`).join(' ')}"></path>
        <path class="lm-axis" d="M0 150 H400 M200 0 V300"></path>${[-6, -4, -2, 2, 4, 6].map(n => words(X(n), 163, minus(n), 'tiny')).join('')}${[-4, -2, 2, 4].map(n => words(188, Y(n), minus(n), 'tiny')).join('')}
        ${words(392, 138, 'x', 'small')}${words(212, 10, 'y', 'small')}`;
    const dot = (x, y, name = '', c = '') => `<circle class="lm-dot ${c}" cx="${X(x).toFixed(1)}" cy="${Y(y).toFixed(1)}" r="6"></circle>${name ? words(X(x), Y(y) - 16, name, 'small') : ''}`;

    // [1, -2, -3] -> "x² − 2x − 3"
    function poly(numbers) {
        const names = ['x²', 'x', ''].slice(3 - numbers.length);
        const parts = numbers.map((n, i) => [n, names[i]]).filter(([n]) => n);
        return parts.map(([n, x], i) => `${n < 0 ? (i ? ' − ' : '−') : i ? ' + ' : ''}${Math.abs(n) === 1 && x ? '' : Math.abs(n)}${x}`).join('') || '0';
    }

    function parabola(el, spec) {
        const list = [['a', 'a', -2, 2, spec.a ?? 1], ['b', 'b', -6, 6, spec.b ?? -2], ['c', 'c', -6, 6, spec.c ?? -3]];
        el.innerHTML = `<p class="lm-formula"></p>${board(400, 300, 'Graph of a quadratic')}${slidersHtml(list)}${captionHtml('')}`;
        useSliders(el, list, ({ a, b, c }) => {
            const f = x => a * x * x + b * x + c, d = b * b - 4 * a * c;
            const path = Array.from({ length: 161 }, (_, i) => { const x = i / 10 - 8; return `${i ? 'L' : 'M'}${X(x).toFixed(1)} ${Math.max(-60, Math.min(360, Y(f(x)))).toFixed(1)}`; }).join(' ');
            const zeroes = !a ? (b ? [-c / b] : []) : d < 0 ? [] : near(d, 0) ? [-b / (2 * a)] : [(-b - Math.sqrt(d)) / (2 * a), (-b + Math.sqrt(d)) / (2 * a)].sort((x, y) => x - y);
            el.querySelector('.lm-formula').textContent = `y = ${poly([a, b, c])}`;
            el.querySelector('svg').innerHTML = `${grid()}<path class="lm-curve" d="${path}"></path>${zeroes.map(z => dot(z, 0, '', 'ping')).join('')}`;
            const whole = zeroes.every(z => near(z, Math.round(z * 100) / 100)), at = zeroes.map(z => tidy(z)).join(' and ');
            const disc = spec.roots && a ? `b² − 4ac = ${minus(b * b)} − 4 × ${a < 0 ? `(${minus(a)})` : a} × ${c < 0 ? `(${minus(c)})` : c} = ${minus(d)}. ` : '';
            say(el, !a ? 'With a = 0 there is no x², so this is only a straight line. A quadratic needs an x².'
                : disc + (d < 0 ? `The curve never meets the x-axis, so there are no real ${spec.roots ? 'roots' : 'zeroes'}.`
                    : near(d, 0) ? `The curve just touches the x-axis at ${at}, so the two ${spec.roots ? 'roots' : 'zeroes'} are equal.`
                        : spec.roots ? `The curve cuts the x-axis twice, at ${whole ? '' : 'about '}${at}: two different roots.`
                            : `Zeroes: ${whole ? '' : 'about '}${at}. Their sum is ${tidy(-b / a)}, which is −b ÷ a. Their product is ${tidy(c / a)}, which is c ÷ a.`));
        });
    }

    function curves(el, spec) {
        el.innerHTML = `<p class="lm-formula"></p>${board(400, 300, 'Graph of a polynomial')}${modes(spec.cases.map(([name], i) => [i, name]), 'Pick a graph')}${captionHtml('')}`;
        const show = i => {
            const [, k, zeroes, text] = spec.cases[i], f = x => k.reduce((sum, n) => sum * x + n, 0);
            const path = Array.from({ length: 321 }, (_, j) => { const x = j / 20 - 8; return `${j ? 'L' : 'M'}${X(x).toFixed(1)} ${Math.max(-60, Math.min(360, Y(f(x)))).toFixed(1)}`; }).join(' ');
            const names = k.map((_, j) => k.length - 1 - j).map(p => (p > 1 ? `x${[...`${p}`].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('')}` : p ? 'x' : ''));
            el.querySelector('.lm-formula').textContent = `y = ${k.map((n, j) => [n, names[j]]).filter(([n]) => n).map(([n, x], j) => `${n < 0 ? (j ? ' − ' : '−') : j ? ' + ' : ''}${Math.abs(n) === 1 && x ? '' : Math.abs(n)}${x}`).join('')}`;
            el.querySelector('svg').innerHTML = `${grid()}<path class="lm-curve" d="${path}"></path>${zeroes.map(z => dot(z, 0, '', 'ping')).join('')}`;
            say(el, text);
        };
        onPick(el, show);
        pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick]'));
        show(0);
    }

    // [2, -3, 6] -> "2x − 3y = 6"
    const equation = ([a, b, c]) => {
        const one = (n, x, first) => !n ? '' : `${n < 0 ? (first ? '−' : ' − ') : first ? '' : ' + '}${Math.abs(n) === 1 ? '' : Math.abs(n)}${x}`;
        return `${one(a, 'x', true)}${one(b, 'y', !a)} = ${minus(c)}`;
    };
    const ends = ([a, b, c]) => (b ? [[-9, (c + 9 * a) / b], [9, (c - 9 * a) / b]] : [[c / a, -7], [c / a, 7]]);

    function lines(el, spec) {
        el.innerHTML = `<p class="lm-formula"></p>${board(400, 300, 'Two straight lines')}${modes(spec.cases.map(([name], i) => [i, name]), 'Pick a pair')}${captionHtml('')}`;
        const show = i => {
            const [, p, q] = spec.cases[i], [a1, b1, c1] = p, [a2, b2, c2] = q, d = a1 * b2 - a2 * b1;
            const draw = (l, c) => { const [m, n] = ends(l); return line(X(m[0]), Y(m[1]), X(n[0]), Y(n[1]), `lm-line ${c}`); };
            el.querySelector('.lm-formula').innerHTML = `<b class="one">${equation(p)}</b> and <b class="two">${equation(q)}</b>`;
            const same = near(a1 * c2, a2 * c1) && near(b1 * c2, b2 * c1), x = (c1 * b2 - c2 * b1) / d, y = (a1 * c2 - a2 * c1) / d;
            el.querySelector('svg').innerHTML = `${grid()}${draw(p, 'one')}${draw(q, `two${same && !d ? ' over' : ''}`)}${d ? dot(x, y, `(${tidy(x)}, ${tidy(y)})`, 'ping late') : ''}`;
            const f = (m, n) => `{${minus(m)}|${minus(n)}}`;
            say(el, d ? `${f(a1, a2)} is not equal to ${f(b1, b2)}. The lines cross once, at (${tidy(x)}, ${tidy(y)}), so there is exactly one solution.`
                : same ? `${f(a1, a2)} = ${f(b1, b2)} = ${f(c1, c2)}. It is the same line twice, so every point on it works: infinitely many solutions.`
                    : `${f(a1, a2)} = ${f(b1, b2)}, but ${f(c1, c2)} is different. The lines are parallel and never meet, so there is no solution.`);
        };
        onPick(el, show);
        pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick]'));
        show(0);
    }

    const pointName = (n, x, y) => `${n}(${minus(x)}, ${minus(y)})`;
    const bracket = n => (n < 0 ? `(${minus(n)})` : `${n}`);

    function points(el, spec) {
        const [x1, y1] = spec.from || [-3, -2], [sx, sy] = spec.to || [1, 1];
        const list = [['x', 'x of B', -7, 7, sx], ['y', 'y of B', -5, 5, sy]];
        el.innerHTML = `${board(400, 300, 'Two points and the triangle between them')}${slidersHtml(list)}${captionHtml('')}`;
        useSliders(el, list, ({ x, y }) => {
            const dx = Math.abs(x - x1), dy = Math.abs(y - y1), sum = dx * dx + dy * dy, root = Math.sqrt(sum);
            el.querySelector('svg').innerHTML = `${grid()}${line(X(x1), Y(y1), X(x), Y(y1), 'lm-leg one')}${line(X(x), Y(y1), X(x), Y(y), 'lm-leg two')}${line(X(x1), Y(y1), X(x), Y(y), 'lm-line')}
                ${dx ? words((X(x1) + X(x)) / 2, Y(y1) + (y < y1 ? -12 : 13), dx, 'one') : ''}${dy ? words(X(x) + (x < x1 ? -14 : 14), (Y(y1) + Y(y)) / 2, dy, 'two') : ''}
                ${dot(x1, y1)}${dot(x, y, '', 'ping')}${words(X(x1), Y(y1) + (y < y1 ? -18 : 28), pointName('A', x1, y1), 'small')}${words(X(x), Y(y) + (y < y1 ? 18 : -18), pointName('B', x, y), 'small')}`;
            say(el, !sum ? 'B is on top of A, so the distance is 0.'
                : !dx || !dy ? `The line is ${dx ? 'flat' : 'straight up'}, so just count: AB = ${dx || dy}.`
                    : `Go ${dx} across and ${dy} up or down. That makes a right angle, so AB = √(${dx}² + ${dy}²) = √(${sum})${near(root, Math.round(root)) ? ` = ${root}` : `, about ${tidy(root)}`}.`);
        });
    }

    function section(el, spec) {
        const [x1, y1] = spec.from || [-6, -3], [x2, y2] = spec.to || [6, 3];
        const list = [['m', 'Parts from A (m)', 1, 5, spec.m || 1], ['n', 'Parts to B (n)', 1, 5, spec.n || 2]];
        el.innerHTML = `${board(400, 300, 'A point dividing a line')}${slidersHtml(list)}${captionHtml('')}`;
        useSliders(el, list, ({ m, n }) => {
            const all = m + n, x = (m * x2 + n * x1) / all, y = (m * y2 + n * y1) / all;
            const ticks = Array.from({ length: all - 1 }, (_, i) => { const t = (i + 1) / all; return `<circle class="lm-tick" cx="${X(x1 + (x2 - x1) * t)}" cy="${Y(y1 + (y2 - y1) * t)}" r="3"></circle>`; }).join('');
            el.querySelector('svg').innerHTML = `${grid()}${line(X(x1), Y(y1), X(x), Y(y), 'lm-line one')}${line(X(x), Y(y), X(x2), Y(y2), 'lm-line two')}${ticks}${dot(x1, y1)}${dot(x2, y2)}${dot(x, y, 'P', 'ping')}
                ${words(X(x1), Y(y1) + 20, pointName('A', x1, y1), 'small')}${words(X(x2), Y(y2) - 18, pointName('B', x2, y2), 'small')}`;
            const work = (b, a) => `{${m} × ${bracket(b)} + ${n} × ${bracket(a)}|${all}}`;
            say(el, `${m === n ? 'Equal parts, so P is the midpoint. ' : `P is ${m} of the ${all} parts along. `}x = ${work(x2, x1)} = ${tidy(x)} and y = ${work(y2, y1)} = ${tidy(y)}. P is (${tidy(x)}, ${tidy(y)}).`);
        });
    }

    // ---------- Arithmetic progressions ----------
    function stairs(el, spec) {
        const n = spec.sum ? 6 : 8, w = 372 / n;
        const list = spec.sum ? [['a', 'First term a', 1, 8, spec.a ?? 2], ['d', 'Difference d', 0, 5, spec.d ?? 2]] : [['a', 'First term a', -5, 12, spec.a ?? 3], ['d', 'Difference d', -4, 5, spec.d ?? 2]];
        el.innerHTML = `${board(420, 210, 'The terms of an AP as bars')}${spec.sum ? '<div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge">Put an upside-down copy on top</button></div>' : ''}${slidersHtml(list)}${captionHtml('')}`;
        const button = el.querySelector('button');
        let copy = false;
        const redraw = useSliders(el, list, ({ a, d }) => {
            const terms = Array.from({ length: n }, (_, i) => a + i * d), last = terms[n - 1], svg = el.querySelector('svg');
            if (spec.sum) {
                const k = 165 / (a + last);
                svg.innerHTML = terms.map((t, i) => {
                    const x = 24 + i * w, h = t * k, other = (a + last - t) * k;
                    return `<rect class="lm-bar" x="${x + 3}" y="${190 - h}" width="${w - 6}" height="${h}" rx="4" style="animation-delay:${i * 50}ms"></rect>${words(x + w / 2, 190 - h / 2, t, 'dark')}
                        ${copy ? `<g class="lm-drop" style="animation-delay:${i * 90}ms"><rect class="lm-bar two" x="${x + 3}" y="${190 - h - other}" width="${w - 6}" height="${other}" rx="4"></rect>${words(x + w / 2, 190 - h - other / 2, a + last - t, 'dark')}</g>` : ''}`;
                }).join('') + '<path class="lm-axis" d="M20 191 H400"></path>';
                say(el, copy ? `Every column is now ${a} + ${last} = ${a + last} tall, and there are ${n}. That is ${n} × ${a + last} = ${n * (a + last)}, for two copies. So one copy is ${n * (a + last) / 2}.`
                    : `${terms.join(' + ')}. You could add them one by one, but there is a quicker way.`);
                return;
            }
            const top = Math.max(...terms, 0), low = Math.min(...terms, 0), k = 160 / Math.max(1, top - low), zero = 25 + top * k;
            svg.innerHTML = `<path class="lm-axis" d="M20 ${zero} H400"></path>${terms.map((t, i) => {
                const x = 24 + i * w, h = Math.max(2, Math.abs(t) * k);
                return `<rect class="lm-bar${t < 0 ? ' two' : ''}" x="${x + 3}" y="${t < 0 ? zero : zero - h}" width="${w - 6}" height="${h}" rx="4" style="animation-delay:${i * 50}ms"></rect>${words(x + w / 2, t < 0 ? zero + h + 11 : zero - h - 11, minus(t), 'small')}`;
            }).join('')}`;
            say(el, d ? `Each step ${d > 0 ? `adds ${d}` : `takes away ${-d}`}. To reach the 8th term you take 7 steps: ${minus(a)} ${d < 0 ? '−' : '+'} 7 × ${Math.abs(d)} = ${minus(last)}.` : `The difference is 0, so every term is ${minus(a)}. It is still an AP.`);
        });
        button?.addEventListener('click', () => {
            button.classList.remove('lv-nudge');
            copy = !copy;
            button.textContent = copy ? 'Take the copy away' : 'Put an upside-down copy on top';
            redraw();
        });
    }

    // ---------- Triangles ----------
    function thales(el) {
        const A = [190, 16], B = [60, 200], C = [360, 200], list = [['t', v => `D is ${v}% of the way down`, 20, 80, 40, 5]];
        const along = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t];
        el.innerHTML = `${board(420, 220, 'A triangle with a line across it')}${slidersHtml(list)}${modes([['flat', 'DE parallel to BC'], ['tilt', 'Tilt DE']], 'The line DE')}${captionHtml('')}`;
        let tilt = false;
        const redraw = useSliders(el, list, ({ t }) => {
            const s = t / 100, r = tilt ? Math.min(0.95, s + 0.16) : s, D = along(A, B, s), E = along(A, C, r);
            el.querySelector('svg').innerHTML = `<path class="lm-shape" d="M${A} L${B} L${C} Z"></path>${line(...A, ...D, 'lm-line one')}${line(...D, ...B, 'lm-line two')}${line(...A, ...E, 'lm-line one')}${line(...E, ...C, 'lm-line two')}${line(...D, ...E, 'lm-line')}
                ${words(A[0] + 14, A[1], 'A')}${words(B[0] - 14, B[1], 'B')}${words(C[0] + 14, C[1], 'C')}${words(D[0] - 14, D[1], 'D')}${words(E[0] + 14, E[1], 'E')}`;
            const ad = 10 * s, db = 10 - ad, ae = 12 * r, ec = 12 - ae;
            say(el, `{AD|DB} = {${tidy(ad)}|${tidy(db)}} = ${tidy(ad / db)} and {AE|EC} = {${tidy(ae)}|${tidy(ec)}} = ${tidy(ae / ec)}. ${tilt ? 'DE isn\'t parallel to BC, so the ratios don\'t match.' : 'They match, wherever you put the line.'}`);
        });
        onPick(el, how => { tilt = how === 'tilt'; redraw(); });
        pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick="flat"]'));
    }

    function similar(el, spec) {
        const [a, b, c] = spec.sides || [3, 4, 5], list = [['k', v => `Scale: ${v} times`, 0.5, 2, 1, 0.25]];
        el.innerHTML = `${board(420, 210, 'Two triangles of the same shape')}${slidersHtml(list)}${captionHtml('')}`;
        // Side a is up, b is across, c is the slope, with the right angle between a and b
        const draw = (x, u, name) => `<path class="lm-shape ${name}" d="M${x} 190 h${b * u} v${-a * u} Z"></path>
            ${words(x + b * u / 2, 202, tidy(b * u / 20), 'small')}${words(x + b * u + 12, 190 - a * u / 2, tidy(a * u / 20), 'small')}${words(x + b * u / 2 - 12, 190 - a * u / 2 - 10, tidy(c * u / 20), 'small')}
            <path class="lm-arc one" d="M${x + 22} 190 A22 22 0 0 0 ${x + 22 * b / c} ${190 - 22 * a / c}"></path><path class="lm-arc" d="M${x + b * u - 9} 190 v-9 h9"></path>`;
        useSliders(el, list, ({ k }) => {
            el.querySelector('svg').innerHTML = draw(20, 20, '') + draw(190, 20 * k, 'two');
            say(el, k === 1 ? 'Scale 1: the two are exactly the same, so they are congruent. Congruent triangles are similar too.'
                : `{${tidy(a * k)}|${a}} = {${tidy(b * k)}|${b}} = {${tidy(c * k)}|${c}} = ${k}. Every side changed by the same scale, and no angle changed.`);
        });
    }

    // ---------- A labelled figure ----------
    function figure(el, spec) {
        const { at, steps, lines: sides = '', dashed = '', circles = [], arcs = [], rights = '', texts = [], put = {} } = spec;
        const list = text => text.split(' ').filter(Boolean), spots = Object.values(at), mid = [0, 1].map(i => spots.reduce((sum, p) => sum + p[i], 0) / spots.length);
        const away = ([x, y], far) => { const dx = x - mid[0], dy = y - mid[1], long = Math.hypot(dx, dy) || 1; return [x + dx / long * far, y + dy / long * far]; };
        const turn = (from, to) => Math.atan2(to[1] - from[1], to[0] - from[0]);
        const seg = (name, c) => line(...at[name[0]], ...at[name[1]], c);
        const corner = ([a, v, b], r) => { // a small arc inside the angle
            const s = turn(at[v], at[a]), e = turn(at[v], at[b]), P = t => [at[v][0] + r * Math.cos(t), at[v][1] + r * Math.sin(t)], by = Math.atan2(Math.sin(e - s), Math.cos(e - s));
            return { path: `M${P(s).map(n => n.toFixed(1))} A${r} ${r} 0 0 ${by > 0 ? 1 : 0} ${P(e).map(n => n.toFixed(1))}`, middle: s + by / 2 };
        };
        el.innerHTML = `${board(420, 230, spec.label || 'A labelled figure')}${steps.length > 1 ? modes(steps.map(([name], i) => [i, name]), 'What to look at') : ''}${captionHtml('')}`;
        const show = i => {
            const [, bright = '', text] = steps[i], lit = list(bright).map(n => (n[0] === '*' ? [n.slice(1), 'two'] : [n, 'one'])), on = n => lit.find(([l]) => l === n || l === n[1] + n[0]);
            const svg = el.querySelector('svg');
            svg.innerHTML = circles.map(([c, r]) => `<circle class="lm-round" cx="${at[c][0]}" cy="${at[c][1]}" r="${r}"></circle>`).join('')
                + lit.filter(([n]) => n.length > 2).map(([n, c]) => `<path class="lm-slice ${c}" d="M${[...n].map(p => at[p]).join(' L')} Z"></path>`).join('')
                + list(sides).filter(n => !on(n)).map(n => seg(n, 'lm-side')).join('') + list(dashed).filter(n => !on(n)).map(n => seg(n, 'lm-side dash')).join('')
                + lit.filter(([n]) => n.length === 2).map(([n, c]) => seg(n, `lm-line ${c}`)).join('')
                + list(rights).map(([a, v, b]) => { const u1 = turn(at[v], at[a]), u2 = turn(at[v], at[b]), p = (t, r) => [at[v][0] + r * Math.cos(t), at[v][1] + r * Math.sin(t)], A = p(u1, 11), B = p(u2, 11); return `<path class="lm-arc" d="M${A} L${A[0] + B[0] - at[v][0]} ${A[1] + B[1] - at[v][1]} L${B}"></path>`; }).join('')
                + arcs.map(([name, label, far = 40], k) => { const { path, middle } = corner(name, 20 + k % 2 * 5), v = at[name[1]]; return `<path class="lm-arc one" d="${path}"></path>${label ? words(v[0] + far * Math.cos(middle), v[1] + far * Math.sin(middle), label, 'small') : ''}`; }).join('')
                + texts.map(t => { if (typeof t[0] === 'number') return words(t[0], t[1], t[2], 'small'); const [p, q] = t[0], [x, y] = away([(at[p][0] + at[q][0]) / 2, (at[p][1] + at[q][1]) / 2], t[2] ?? 16); return words(x, y, t[1], 'small'); }).join('')
                + Object.entries(at).map(([n, p]) => { const [x, y] = put[n] ? [p[0] + put[n][0], p[1] + put[n][1]] : away(p, 15); return `<circle class="lm-tick" cx="${p[0]}" cy="${p[1]}" r="3"></circle>${words(x, y, n)}`; }).join('');
            say(el, text);
        };
        onPick(el, show);
        if (steps.length > 1) pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick]'));
        show(0);
    }

    // ---------- Trigonometry ----------
    const EXACT = { 30: ['{1|2}', '{√3|2}', '{1|√3}'], 45: ['{1|√2}', '{1|√2}', '1'], 60: ['{√3|2}', '{1|2}', '√3'] };

    function ratios(el, spec) {
        const list = [['t', v => `Angle θ = ${v}°`, 5, 85, spec.start || 30, 5]];
        el.innerHTML = `${board(420, 220, 'A right triangle with a changing angle')}${slidersHtml(list)}${captionHtml('')}`;
        useSliders(el, list, ({ t }) => {
            const L = spec.squares ? 160 : 190, x = spec.squares ? 30 : 40, y = 200, half = rad(t / 2), w = L * Math.cos(rad(t)), h = L * Math.sin(rad(t)), s = Math.sin(rad(t)), c = Math.cos(rad(t)), far = Math.min(Math.max(46, 9 / Math.sin(half)), 0.6 * w / Math.cos(half));   // Keeps θ off the sides
            const above = w > 150 && !spec.squares, bars = spec.squares
                ? `<rect class="lm-bar two still" x="272" y="30" width="50" height="${160 * s * s}"></rect><rect class="lm-bar still" x="272" y="${30 + 160 * s * s}" width="50" height="${160 * c * c}"></rect>${words(368, 30 + 80 * s * s, `sin² = ${tidy(s * s)}`, 'two')}${words(368, 30 + 160 * s * s + 80 * c * c, `cos² = ${tidy(c * c)}`, 'one')}`
                : [['sin θ', s, 'two'], ['cos θ', c, 'one'], ['tan θ', s / c, '']].map(([name, v, k], i) => `${words(268, 50 + i * 55, name, 'start')}<rect class="lm-track" x="310" y="${42 + i * 55}" width="80" height="16" rx="8"></rect><rect class="lm-fill ${k}" x="310" y="${42 + i * 55}" width="${Math.min(80, v * 80)}" height="16" rx="8"></rect>${words(350, 70 + i * 55, tidy(v), 'small')}`).join('');
            el.querySelector('svg').innerHTML = `<path class="lm-shape" d="M${x} ${y} H${x + w} V${y - h} Z"></path>${line(x, y, x + w, y, 'lm-line one')}${line(x + w, y, x + w, y - h, 'lm-line two')}${line(x, y, x + w, y - h, 'lm-line')}
                <path class="lm-arc one" d="M${x + 30} ${y} A30 30 0 0 0 ${x + 30 * c} ${y - 30 * s}"></path>${words(x + far * Math.cos(half), y - far * Math.sin(half), 'θ', 'small')}${w > 40 && h > 24 ? `<path class="lm-arc" d="M${x + w - 10} ${y} v-10 h10"></path>` : ''}
                ${words(Math.max(50, x + w / 2), y + 12, 'next to θ', 'one small')}${words(x + w + (above ? -4 : 38), above ? y - h - 12 : y - h / 2, 'opposite', 'two small')}${bars}`;
            say(el, spec.squares ? `sin² ${t}° + cos² ${t}° = ${tidy(s * s)} + ${tidy(c * c)} = 1. The two parts change, but together they always fill the bar.`
                : EXACT[t] ? `A special angle: sin ${t}° = ${EXACT[t][0]}, cos ${t}° = ${EXACT[t][1]} and tan ${t}° = ${EXACT[t][2]}. Learn these.`
                    : t < 45 ? 'A small angle has a short opposite side, so sin and tan are small and cos is nearly 1.' : 'A big angle has a long opposite side, so sin is nearly 1, cos is small and tan shoots up.');
        });
    }

    function tower(el, spec) {
        const list = [['t', v => `Angle = ${v}°`, 10, 70, spec.angle || 30, 5], ['d', v => `Distance = ${v} m`, 10, 60, spec.far || 30, 5]];
        el.innerHTML = `${board(420, 220, 'A tower and a line of sight')}${modes([['up', 'Look up (elevation)'], ['down', 'Look down (depression)']], 'Where you stand')}${slidersHtml(list)}${captionHtml('')}`;
        let down = false;
        const redraw = useSliders(el, list, ({ t, d }) => {
            const h = d * Math.tan(rad(t)), k = Math.min(300 / d, 165 / h), foot = 372, x = foot - d * k, top = 195 - h * k;
            const eye = down ? [foot, top] : [x, 195], c = Math.cos(rad(t)), s = Math.sin(rad(t));
            el.querySelector('svg').innerHTML = `<path class="lm-axis" d="M0 196 H420"></path><rect class="lm-tower" x="${foot}" y="${top}" width="26" height="${h * k}"></rect>
                ${line(x, 195, foot, top, 'lm-line lm-look')}${down ? `<path class="lm-leg" d="M${foot} ${top} H${Math.max(10, foot - 170)}"></path>` : ''}
                <path class="lm-arc one" d="${down ? `M${eye[0] - 40} ${eye[1]} A40 40 0 0 0 ${eye[0] - 40 * c} ${eye[1] + 40 * s}` : `M${x + 40} 195 A40 40 0 0 0 ${x + 40 * c} ${195 - 40 * s}`}"></path>
                ${down ? words(eye[0] - 58 * Math.cos(rad(t / 2)), eye[1] + 58 * Math.sin(rad(t / 2)), `${t}°`, 'small') : words(x + 58 * Math.cos(rad(t / 2)), 195 - 58 * Math.sin(rad(t / 2)), `${t}°`, 'small')}
                <circle class="lm-dot ping" cx="${eye[0]}" cy="${eye[1]}" r="6"></circle>${words((x + foot) / 2, 210, `${d} m`, 'one small')}${words(foot + 19, top - 14, `${tidy(h, 1)} m`, 'two small')}`;
            const exact = EXACT[t] ? ` = ${d} × ${EXACT[t][2]}` : '';
            say(el, `${down ? 'The angle looking down equals the angle looking up from the ground. ' : ''}tan ${t}° = {height|distance}, so height = ${d} × tan ${t}°${exact}, about ${tidy(h, 1)} m.`);
        });
        onPick(el, how => { down = how === 'down'; redraw(); });
        pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick="up"]'));
    }

    // ---------- Circles ----------
    function tangent(el) {
        const r = 5, k = 16, O = [105, 110], list = [['d', v => `P is ${v} cm from the centre`, 3, 13, 13]];
        el.innerHTML = `${board(420, 220, 'A circle and a point P')}${slidersHtml(list)}${captionHtml('Radius 5 cm.')}`;
        useSliders(el, list, ({ d }) => {
            const P = [O[0] + d * k, O[1]], f = d > r ? Math.acos(r / d) : 0, at = s => [O[0] + r * k * Math.cos(f), O[1] + s * r * k * Math.sin(f)], [A, B] = [at(-1), at(1)];
            const long = Math.sqrt(Math.max(0, d * d - r * r)), outside = 2 * Math.asin(Math.min(1, r / d)) * 180 / Math.PI;
            const beyond = T => [T[0] + (T[0] - P[0]) * 0.25, T[1] + (T[1] - P[1]) * 0.25];
            el.querySelector('svg').innerHTML = `<circle class="lm-shape" cx="${O[0]}" cy="${O[1]}" r="${r * k}"></circle><circle class="lm-tick" cx="${O[0]}" cy="${O[1]}" r="3"></circle>${words(O[0] - 12, O[1], 'O')}
                ${d > r ? `${line(...P, ...beyond(A), 'lm-line one')}${line(...P, ...beyond(B), 'lm-line one')}${line(...O, ...A, 'lm-line two')}${line(...O, ...B, 'lm-line two')}${line(...O, ...P, 'lm-leg')}${words(A[0] + 4, A[1] - 16, 'A')}${words(B[0] + 4, B[1] + 16, 'B')}${words((A[0] + P[0]) / 2 + 14, (A[1] + P[1]) / 2 - 12, `${tidy(long)}`, 'one small')}`
                    : d === r ? `${line(P[0], 20, P[0], 200, 'lm-line one')}${line(...O, ...P, 'lm-line two')}` : ''}
                <circle class="lm-dot ping" cx="${P[0]}" cy="${P[1]}" r="6"></circle>${words(P[0] + 16, P[1], 'P')}`;
            say(el, d < r ? 'P is inside the circle. Any line through it cuts the circle twice, so there is no tangent.'
                : d === r ? 'P is on the circle: exactly one tangent, and it makes 90° with the radius.'
                    : `Two tangents, both √(${d}² − 5²) = ${near(long, Math.round(long)) ? long : `about ${tidy(long)}`} cm. Angle APB is ${tidy(outside, 0)}° and angle AOB is ${tidy(180 - outside, 0)}°, and they add up to 180°.`);
        });
    }

    function sector(el, spec) {
        const R = 7, k = 13, O = [210, 105], list = [['t', v => `Angle θ = ${v}°`, 10, spec.segment ? 180 : 350, spec.start || 90, 10]];
        el.innerHTML = `${board(420, 210, 'A circle of radius 7 cm with a slice marked')}${slidersHtml(list)}${captionHtml('')}`;
        useSliders(el, list, ({ t }) => {
            const at = a => [O[0] + R * k * Math.sin(rad(a)), O[1] - R * k * Math.cos(rad(a))], [p, q] = [at(-t / 2), at(t / 2)], arc = `A${R * k} ${R * k} 0 ${t > 180 ? 1 : 0} 1 ${q[0].toFixed(1)} ${q[1].toFixed(1)}`;
            const area = t / 360 * 154, tri = 0.5 * 49 * Math.sin(rad(t));
            el.querySelector('svg').innerHTML = `<circle class="lm-shape" cx="${O[0]}" cy="${O[1]}" r="${R * k}"></circle>
                ${spec.segment ? `<path class="lm-slice two" d="M${p} L${O} L${q} Z"></path><path class="lm-slice" d="M${p} ${arc} Z"></path>` : `<path class="lm-slice" d="M${O} L${p} ${arc} Z"></path>`}
                <path class="lm-line two" d="M${p} ${arc}"></path><circle class="lm-tick" cx="${O[0]}" cy="${O[1]}" r="3"></circle>${words(O[0], O[1] + 16, `${t}°`, 'small')}`;
            say(el, spec.segment ? `Slice: ${tidy(area)} cm². Triangle: ${tidy(tri)} cm². Take the triangle away and the segment is ${tidy(area - tri)} cm².`
                : `The slice is {${t}|360} of the circle. Area = {${t}|360} × 154 = ${tidy(area)} cm². Arc = {${t}|360} × 44 = ${tidy(t / 360 * 44)} cm.`);
        });
    }

    // ---------- Solids ----------
    // Each part moves by [x, y] when they are pulled apart
    const SOLIDS = {
        toy: {
            name: 'Toy: cone on a hemisphere', parts: [
                ['<path d="M150 112 A60 60 0 0 0 270 112 Z"></path><ellipse cx="210" cy="112" rx="60" ry="11"></ellipse>', 0, 18, 'two'],
                ['<path d="M150 112 L210 22 L270 112 A60 11 0 0 1 150 112 Z"></path>', 0, -14, '']],
            together: 'What can you touch? The curved side of the cone and the curved bowl underneath. Surface = πrl + 2πr².',
            apart: 'The two flat circles were hidden inside, so they don\'t count. For volume, just add: {1|3}πr²h + {2|3}πr³.'
        },
        capsule: {
            name: 'Capsule: cylinder and two hemispheres', parts: [
                ['<path d="M150 60 A45 45 0 0 0 150 150 Z"></path>', -26, 0, 'two'], ['<path d="M150 60 H270 A12 45 0 0 1 270 150 H150 A12 45 0 0 1 150 60 Z"></path>', 0, 0, ''],
                ['<path d="M270 60 A45 45 0 0 1 270 150 Z"></path>', 26, 0, 'two']],
            together: 'You can touch the curved side and two rounded ends. Surface = 2πrh + 2 × 2πr².',
            apart: 'Two hemispheres make a whole sphere. Volume = πr²h + {4|3}πr³. The flat ends were hidden.'
        },
        tent: {
            name: 'Tent: cone on a cylinder', parts: [
                ['<path d="M140 105 V170 A70 12 0 0 0 280 170 V105 A70 12 0 0 1 140 105 Z"></path><ellipse cx="210" cy="105" rx="70" ry="12"></ellipse>', 0, 12, 'two'],
                ['<path d="M140 105 L210 28 L280 105 A70 12 0 0 1 140 105 Z"></path>', 0, -14, '']],
            together: 'The canvas covers the curved wall and the sloping roof. Canvas = 2πrh + πrl. There is no canvas on the floor.',
            apart: 'The circle where they meet is open air, so it needs no canvas either.'
        },
        scoop: {
            name: 'Cylinder with a cone scooped out', parts: [
                ['<path d="M140 60 V165 A70 13 0 0 0 280 165 V60 A70 13 0 0 1 140 60 Z"></path><ellipse cx="210" cy="60" rx="70" ry="13"></ellipse>', 0, 12, ''],
                ['<path d="M140 60 L210 150 L280 60 A70 13 0 0 1 140 60 Z"></path><ellipse cx="210" cy="60" rx="70" ry="13"></ellipse>', 0, -46, 'two']],
            together: 'A cone has been drilled out of the top. You can touch the outside wall, the bottom, and the inside of the hole.',
            apart: 'Volume goes down: πr²h − {1|3}πr²h. But the surface gains the inside of the cone: 2πrh + πr² + πrl.'
        }
    };

    function solid(el, spec) {
        const names = spec.shapes || Object.keys(SOLIDS);
        el.innerHTML = `${board(420, 210, 'A solid made of simple shapes')}<div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge" data-pull>Pull it apart</button></div>
            ${names.length > 1 ? modes(names.map(n => [n, SOLIDS[n].name]), 'Pick a solid') : ''}${captionHtml('')}`;
        const button = el.querySelector('[data-pull]');
        let name = names[0], apart = false;
        const place = () => {
            el.querySelectorAll('.lm-part').forEach((g, i) => { const [, x, y] = SOLIDS[name].parts[i]; g.style.transform = apart ? `translate(${x}px,${y}px)` : ''; });
            button.textContent = apart ? 'Join it again' : 'Pull it apart';
            say(el, SOLIDS[name][apart ? 'apart' : 'together']);
        };
        const show = n => {
            name = n;
            apart = false;
            el.querySelector('svg').innerHTML = SOLIDS[n].parts.map(([svg, , , c]) => `<g class="lm-part ${c}">${svg}</g>`).join('');
            place();
        };
        button.addEventListener('click', () => {
            button.classList.remove('lv-nudge');
            apart = !apart;
            place();
        });
        onPick(el, show);
        if (names.length > 1) pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick]'));
        show(name);
    }

    // ---------- Grouped data ----------
    function histogram(el, spec) {
        const { from = 0, width = 10, counts, of = 'marks' } = spec, n = counts.reduce((a, b) => a + b, 0), high = Math.max(...counts);
        const w = 360 / counts.length, xAt = v => 34 + (v - from) / width * w, name = i => `${from + i * width}–${from + (i + 1) * width}`;
        const mids = counts.map((_, i) => from + (i + 0.5) * width), mean = counts.reduce((s, f, i) => s + f * mids[i], 0) / n;
        const m = counts.indexOf(high), f0 = counts[m - 1] || 0, f2 = counts[m + 1] || 0, mode = from + m * width + (high - f0) / (2 * high - f0 - f2) * width;
        let before = 0, c = 0;
        while (before + counts[c] < n / 2) before += counts[c++];
        const median = from + c * width + (n / 2 - before) / counts[c] * width;
        const WAYS = {
            mean: ['Mean', mean, () => 1, `Balance the bars on one point: that is the mean. Add up (middle of the class × number of people) and divide by ${n}. It is ${tidy(mean)}.`],
            mode: ['Mode', mode, i => i === m, `The tallest bar is the modal class, ${name(m)}. The mode leans towards its taller neighbour: ${tidy(mode)}.`],
            median: ['Median', median, i => i <= c, `Line up all ${n} people and stop at the middle. ${before} come before ${name(c)}, so the ${tidy(n / 2)}th is inside it. The median is ${tidy(median)}.`]
        };
        el.innerHTML = `${board(420, 220, `Bars showing ${of}`)}${modes(Object.entries(WAYS).map(([id, [label]]) => [id, label]), 'Pick an average')}${captionHtml('')}`;
        el.querySelector('svg').innerHTML = `${counts.map((f, i) => `<rect class="lm-bar" data-bar="${i}" x="${34 + i * w + 2}" y="${180 - f / high * 140}" width="${w - 4}" height="${f / high * 140}" rx="3" style="animation-delay:${i * 60}ms"></rect>`).join('')}
            <path class="lm-axis" d="M28 181 H400"></path>${Array.from({ length: counts.length + 1 }, (_, i) => words(34 + i * w, 194, from + i * width, 'tiny')).join('')}${words(214, 212, of, 'small')}
            <g class="lm-pointer"><path d="M0 28 V181"></path><path class="tip" d="M0 182 l-9 15 h18 Z"></path></g>${counts.map((f, i) => words(34 + (i + 0.5) * w, 170 - f / high * 140, f, 'small')).join('')}`;
        const show = id => {
            const [, value, on, text] = WAYS[id];
            el.querySelector('.lm-pointer').style.transform = `translateX(${xAt(value)}px)`;
            el.querySelectorAll('[data-bar]').forEach((b, i) => b.classList.toggle('dim', !on(i)));
            say(el, text);
        };
        onPick(el, show);
        pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick]'));
        show('mean');
    }

    // ---------- Chance ----------
    const dieFace = (x, y, n, s = 40) => `<rect class="lm-die" x="${x}" y="${y}" width="${s}" height="${s}" rx="9"></rect>${[[1, 1, n % 2], [0, 0, n > 1], [2, 2, n > 1], [2, 0, n > 3], [0, 2, n > 3], [0, 1, n > 5], [2, 1, n > 5]].filter(p => p[2]).map(([a, b]) => `<circle class="lm-pip" cx="${x + s * (0.25 + a * 0.25)}" cy="${y + s * (0.25 + b * 0.25)}" r="${s * 0.09}"></circle>`).join('')}`;
    const roll = () => 1 + Math.floor(Math.random() * 6);
    const GAMES = {
        die: { watch: 'The number 1', names: [1, 2, 3, 4, 5, 6], fair: () => 1 / 6, fairText: () => '{1|6}', act: 'Roll', noun: 'rolls', go: () => { const n = roll(); return [n - 1, dieFace(190, 4, n)]; } },
        coin: { watch: 'Heads', names: ['Heads', 'Tails'], fair: () => 1 / 2, fairText: () => '{1|2}', act: 'Toss', noun: 'tosses', go: () => { const n = Math.random() < 0.5 ? 0 : 1; return [n, `<circle class="lm-coin" cx="210" cy="24" r="21"></circle>${words(210, 24, 'HT'[n], 'dark')}`]; } },
        dice: { watch: 'A total of 7', names: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], fair: i => (6 - Math.abs(i - 5)) / 36, fairText: i => `{${6 - Math.abs(i - 5)}|36}`, act: 'Roll', noun: 'rolls', go: () => { const a = roll(), b = roll(); return [a + b - 2, dieFace(165, 4, a) + dieFace(215, 4, b)]; } }
    };

    function chance(el, spec) {
        const game = GAMES[spec.what || 'die'], w = 380 / game.names.length, watch = spec.what === 'dice' ? 5 : 0;
        el.innerHTML = `${board(420, 230, 'How often each result came up')}
            <div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge" data-times="1">${game.act} once</button><button type="button" class="btn secondary-btn btn-sm" data-times="100">${game.act} 100 times</button><button type="button" class="btn ghost-btn btn-sm" data-times="0">Start again</button></div>
            ${captionHtml('')}`;
        let tally = [], total = 0;
        const show = face => {
            // The bars show the share of the rolls, next to a dashed line for what's fair
            const biggest = Math.max(...game.names.map((_, i) => Math.max(game.fair(i), total ? tally[i] / total : 0))), k = 120 / biggest;
            el.querySelector('svg').innerHTML = `<g class="${face ? 'lm-toss' : ''}">${face}</g>${game.names.map((name, i) => {
                const share = total ? tally[i] / total : 0, x = 20 + i * w;
                return `<rect class="lm-bar still" x="${x + 4}" y="${195 - share * k}" width="${w - 8}" height="${share * k}" rx="3"></rect>${line(x + 2, 195 - game.fair(i) * k, x + w - 2, 195 - game.fair(i) * k, 'lm-fair')}${words(x + w / 2, 208, name, 'small')}`;
            }).join('')}${total ? tally.map((count, i) => words(20 + (i + 0.5) * w, 188 - count / total * k, count, 'tiny')).join('') : ''}<path class="lm-axis" d="M14 196 H406"></path>`;
            say(el, !total ? 'The dashed lines show the fair share. Will the bars match them?'
                : `${total} ${total === 1 ? game.noun.replace(/(es|s)$/, '') : game.noun}. ${game.watch} came up ${tally[watch] === 1 ? 'once' : `${tally[watch]} times`}, a share of ${tidy(tally[watch] / total, 3)}. The fair share is ${game.fairText(watch)}, about ${tidy(game.fair(watch), 3)}.${total >= 300 ? ' With more tries, the bars settle near the lines.' : total < 20 ? ' Too few tries to tell anything yet.' : ''}`);
        };
        const reset = () => { tally = game.names.map(() => 0); total = 0; show(''); };
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-times]');
            if (!b) return;
            el.querySelector('.lv-nudge')?.classList.remove('lv-nudge');
            if (b.dataset.times === '0') return reset();
            let face;
            for (let i = 0; i < Number(b.dataset.times); i++) { const [n, svg] = game.go(); tally[n]++; total++; face = svg; }
            show(face);
        });
        reset();
    }

    // ---------- Find the slip, then fix it ----------
    function slip(el, { items, kinds }) {
        const bold = text => rich(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
        let at = 0;

        function show() {
            const item = items[at], [name, tip] = kinds[item.kind];
            let tries = 0, found = false;
            el.innerHTML = `
                ${items.length > 1 ? `<p class="learn-muted">${at + 1} of ${items.length}</p>` : ''}
                <p class="lv-task">${rich(item.q)}</p>
                <ol class="lm-page">${item.lines.map((l, i) => `<li><button type="button" class="lm-line" data-line="${i}"><span>${rich(l)}</span></button></li>`).join('')}</ol>
                ${captionHtml('Which line is the first wrong one? Tap it.')}
                <div class="lv-controls"></div>`;
            const page = el.querySelector('.lm-page'), caption = el.querySelector('.lv-caption'), controls = el.querySelector('.lv-controls');
            const tell = html => { caption.innerHTML = html; replay(caption, 'fresh'); };
            const button = (label, go) => {
                controls.innerHTML = `<button type="button" class="btn primary-btn btn-sm">${label}</button>`;
                controls.firstChild.addEventListener('click', go);
            };
            const fix = () => {
                page.insertAdjacentHTML('beforeend', item.fixed.map((l, i) => `<li class="fixed" style="--i:${i}"><div class="lm-line"><span>${rich(l)}</span></div></li>`).join(''));
                tell(`<b>${escape(name)}.</b> Next time: ${escape(tip)}`);
                celebrate(el);
                controls.innerHTML = '';
                if (items.length > 1) button(at < items.length - 1 ? 'Next one' : 'Start again', () => {
                    at = (at + 1) % items.length;
                    show();
                    el.querySelector('[data-line]').focus({ preventScroll: true });
                });
            };
            page.addEventListener('click', e => {
                const b = e.target.closest('[data-line]'), i = Number(b?.dataset.line);
                if (!b || found) return;
                if (i === item.wrong) {
                    found = true;
                    page.querySelectorAll('[data-line]').forEach((line, n) => {
                        line.disabled = true;
                        line.parentNode.className = n < i ? 'fine' : n === i ? 'slipped' : 'after';
                    });
                    tell(`<b>That's the one.</b> ${bold(item.why)}`);
                    button('I fixed it on my paper. Check', fix);
                    return;
                }
                tries++;
                b.parentNode.classList.add(i < item.wrong ? 'fine' : 'after');
                tell((i < item.wrong ? 'That line is right. The slip is further down.' : 'That one is wrong too, but only because of a line above it. Look higher.')
                    + (tries > 1 ? ` <b>Hint:</b> ${escape(name.toLowerCase())}.` : ''));
            });
        }
        show();
    }

    Object.entries({ slip, primes, parabola, curves, figure, lines, points, section, stairs, thales, similar, ratios, tower, tangent, sector, solid, histogram, chance })
        .forEach(([name, draw]) => window.LearnVisuals.add(name, draw));
})();
