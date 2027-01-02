// The moving pictures in Learn it lessons. A lesson step says which one it wants: see: { kind, ... }
// LearnVisuals.mount(element, spec) draws one. Other files can add kinds with LearnVisuals.add(name, draw).
// Kinds here:
//   scene   - atoms (or other round things) that move to new places when you press a button
//   tube    - a test tube; pick what goes in and see what happens
//   balance - change the numbers until both sides of an equation have the same atoms
//   ph      - slide along the pH scale
//   rust    - slide through the days and watch two nails
//   flow    - a map of things made from one another; tap one to read about it
//   heat    - how heat travels into food (conduction, convection, radiation, induction)
//   sort    - put each card in the right basket
//   layers  - build something up, part by part
//   scale   - slide along a line of values or years and see what happens at each point
//   cycle   - steps that go round in a ring
//   dots    - electron dot structures: atoms that share electrons
//   worked  - a sum worked out one line at a time, with the reason for each line
// The movement itself is CSS (visuals.css), and it stops for people who ask their device for less motion.
(function () {
    'use strict';

    // All light enough for dark letters on top, so they work in every theme
    const COLOURS = {
        H: '#F1F5F9', O: '#FF9A9A', C: '#B8C0CC', Cl: '#A5E887', Na: '#CDB4FF', Fe: '#E3B18E', Cu: '#F0A868', S: '#FFE07A',
        Mg: '#B5E3B8', Zn: '#B7C9DB', Ca: '#D8E8A0', Ba: '#9FE0D0', N: '#9CC4FF', 'SO₄': '#FFE07A', OH: '#FFB3C1'
    };
    const RADIUS = { H: 17, 'SO₄': 28, OH: 28 };
    const bare = symbol => symbol.replace(/[⁺⁻²]/g, '');
    const colourOf = symbol => COLOURS[bare(symbol)] || '#D5DBE5';
    const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const rich = text => window.LearnText(text); // like escape, with fractions and roots (learn.js)
    const captionHtml = text => `<p class="lv-caption" role="status">${rich(text)}</p>`;

    // New words slide in, so you notice they changed
    function say(el, text) {
        const caption = el.querySelector('.lv-caption');
        if (caption.said === text || caption.textContent === text) return;
        caption.said = text;
        caption.innerHTML = rich(text);
        replay(caption, 'fresh');
    }

    // Starts a CSS animation again from the beginning
    function replay(el, name) {
        el.classList.remove(name);
        void el.getBoundingClientRect();
        el.classList.add(name);
    }

    function pick(buttons, chosen) {
        buttons.forEach(b => {
            b.classList.toggle('active', b === chosen);
            b.setAttribute('aria-pressed', b === chosen);
        });
    }

    // A small burst of confetti from the middle of an element
    function celebrate(el, amount = 22) {
        if (!el || calm()) return;
        if (lightMotion.matches) amount = Math.min(amount, 10);
        const box = document.createElement('div');
        box.className = 'lv-confetti';
        box.setAttribute('aria-hidden', 'true');
        const colours = ['#8B97FF', '#3DD6A0', '#FFD84D', '#FF9A9A', '#7FD1C7'];
        box.innerHTML = Array.from({ length: amount }, (_, i) => {
            const angle = (i / amount) * 2 * Math.PI, far = 70 + Math.random() * 90;
            return `<i style="--x:${Math.round(Math.cos(angle) * far * 1.6)}px;--y:${Math.round(Math.sin(angle) * far - 40)}px;--r:${Math.round(Math.random() * 720 - 360)}deg;background:${colours[i % colours.length]}"></i>`;
        }).join('');
        el.appendChild(box);
        setTimeout(() => box.remove(), 1500);
    }

    // ---------- Things that move to new places ----------
    // atoms: [symbol, x, y, new x, new y, new symbol (if it changes)] on a 600 x 220 board, or an object with
    // { s, x, y, x2, y2, s2, r (size), k2 (new size, 2 = double), c, c2 (colours) }
    // energy: 'out' | 'in' shows heat leaving or arriving
    const sizeOf = a => a.r || RADIUS[bare(a.s)] || 24;
    // Letters as big as fit in the circle
    const letters = a => Math.round(Math.max(8, Math.min(16, sizeOf(a) * 2.9 / Math.max(2, a.s.length, (a.s2 || '').length))));
    function scene(el, spec) {
        const atoms = spec.atoms.map(a => (Array.isArray(a) ? { s: a[0], x: a[1], y: a[2], x2: a[3], y2: a[4], s2: a[5] } : a));
        el.innerHTML = `
            <svg viewBox="60 20 480 180" role="img" aria-label="${escape(spec.label)}">
                <g class="lv-rings ${spec.energy || ''}">${[0, 1, 2].map(i => `<circle cx="300" cy="110" r="90" style="animation-delay:${i * 0.45}s"></circle>`).join('')}</g>
                <circle class="lv-flash" cx="300" cy="110" r="30"></circle>
                ${atoms.map((a, i) => `
                <g class="lv-atom"><g class="lv-jiggle" style="animation-delay:-${(i * 0.37) % 2}s">
                    <circle r="${sizeOf(a)}"></circle>
                    <text dy="0.35em" style="font-size:${letters(a)}px">${escape(a.s)}</text>
                </g></g>`).join('')}
            </svg>
            <div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge">${escape(spec.button)}</button></div>
            ${captionHtml(spec.before)}`;
        const svg = el.querySelector('svg'), button = el.querySelector('button');
        const groups = [...el.querySelectorAll('.lv-atom')];
        const place = after => {
            groups.forEach((g, i) => {
                const a = atoms[i];
                g.style.transform = `translate(${after ? a.x2 : a.x}px,${after ? a.y2 : a.y}px) scale(${after ? a.k2 || 1 : 1})`;
                g.querySelector('circle').style.fill = (after && a.c2) || a.c || colourOf(a.s);
                g.querySelector('text').textContent = after ? a.s2 ?? a.s : a.s;
            });
            svg.classList.toggle('done', after);
            say(el, after ? spec.after : spec.before);
        };
        let after = false, timer = null;
        const react = () => {
            after = true;
            replay(svg, 'flash');
            place(true);
            button.textContent = 'Play again';
        };
        button.addEventListener('click', () => {
            clearTimeout(timer);
            button.classList.remove('lv-nudge');
            if (!after) return react();
            after = false;
            place(false);
            timer = setTimeout(react, calm() ? 0 : 1700);
        });
        place(false);
    }

    // ---------- Electron dot structures ----------
    // Each atom is its outer shell with its outer electrons on it. Shells that overlap share the electrons in the overlap.
    // atoms: [symbol, x, y, new x, new y, 'cross' (to tell two of the same element apart)]
    // bonds: [[atom, atom, pairs], ...] after the button. from: the bonds before it, if some atoms start out joined
    // shell: { C: 42 } changes how big the shells are
    // molecules: [{ name, label, atoms, bonds, after }, ...] gives a button for each one, and begin: the first caption
    const OUTER = { H: 1, C: 4, N: 5, O: 6, Cl: 7 };
    const SHELL = { H: 26, C: 46, N: 50, O: 50, Cl: 42 };
    const MARK = { H: 'cross', Cl: 'ring' };
    const ELEMENT = { H: 'Hydrogen', C: 'Carbon', N: 'Nitrogen', O: 'Oxygen', Cl: 'Chlorine' };
    const MARKS = { dot: '<circle r="4.2"></circle>', ring: '<circle r="3.6"></circle>', cross: '<path d="M-3.6 -3.6 L3.6 3.6 M3.6 -3.6 L-3.6 3.6"></path>' };

    function dots(el, spec) {
        const many = spec.molecules;
        const list = (many || [spec]).map(m => {
            const shell = { ...SHELL, ...m.shell };
            const atoms = m.atoms.map(([s, x, y, x2, y2, mark]) => ({ s, r: shell[s], mark: mark || MARK[s] || 'dot', at: [[x, y], [x2, y2]] }));
            return { ...m, atoms, joins: [m.from || m.bonds, m.bonds] };
        });
        // Where every atom's electrons are (measured from the atom), before (0) or after (1)
        const electrons = (m, after) => {
            const out = m.atoms.map(() => []), toward = m.atoms.map(() => 0);
            m.lean[after] = toward;
            m.joins[after].forEach(([i, j, pairs = 1]) => {
                const a = m.atoms[i], b = m.atoms[j], [ax, ay] = a.at[after], [bx, by] = b.at[after];
                const far = Math.hypot(bx - ax, by - ay), cos = (bx - ax) / far, sin = (by - ay) / far;
                const shared = far < a.r + b.r, middle = (a.r + far - b.r) / 2;
                toward[i] = Math.atan2(sin, cos);
                toward[j] = toward[i] + Math.PI;
                for (let k = 0; k < pairs; k++) {
                    const row = (k - (pairs - 1) / 2) * 12.5;
                    [[i, a, -1], [j, b, 1]].forEach(([n, atom, side]) => {
                        // One pair sits across the overlap. Two or three pairs sit in rows.
                        const across = shared && pairs === 1 ? side * 5.8 : row;
                        const along = shared ? middle + (pairs === 1 ? 0 : side * 6) : n === i ? a.r : far - b.r;
                        const x = ax + cos * along - sin * across, y = ay + sin * along + cos * across;
                        out[n].push([x - atom.at[after][0], y - atom.at[after][1]]);
                    });
                }
            });
            // The ones that aren't shared sit in pairs round the rest of the shell
            m.atoms.forEach((a, i) => {
                const lone = (OUTER[a.s] - out[i].length) / 2, gap = 6.5 / a.r;
                for (let k = 1; k <= lone; k++) {
                    const angle = toward[i] + (k / (lone + 1)) * 2 * Math.PI;
                    [angle - gap, angle + gap].forEach(at => out[i].push([Math.cos(at) * a.r, Math.sin(at) * a.r]));
                }
            });
            return out;
        };
        list.forEach(m => {
            m.lean = [];
            const before = electrons(m, 0), after = electrons(m, 1);
            // An atom's electrons are all alike, so each one goes to the nearest free place
            m.dots = m.atoms.flatMap((a, i) => {
                const free = after[i].slice();
                return before[i].map(from => {
                    const near = free.reduce((best, to, k) => (Math.hypot(to[0] - from[0], to[1] - from[1]) < Math.hypot(free[best][0] - from[0], free[best][1] - from[1]) ? k : best), 0);
                    const to = free.splice(near, 1)[0];
                    return { mark: a.mark, at: [from, to].map(([x, y], n) => [a.at[n][0] + x, a.at[n][1] + y]) };
                });
            });
        });
        // The overlap of two shells
        const overlap = (m, [i, j], after) => {
            const a = m.atoms[i], b = m.atoms[j], [ax, ay] = a.at[after], [bx, by] = b.at[after], far = Math.hypot(bx - ax, by - ay);
            if (far >= a.r + b.r) return '';
            const along = (far * far + a.r * a.r - b.r * b.r) / (2 * far), half = Math.sqrt(a.r * a.r - along * along);
            return `<path transform="translate(${ax} ${ay}) rotate(${Math.atan2(by - ay, bx - ax) * 180 / Math.PI})" d="M${along} ${-half} A${a.r} ${a.r} 0 0 1 ${along} ${half} A${b.r} ${b.r} 0 0 1 ${along} ${-half} Z"></path>`;
        };
        const key = m => {
            const kinds = [...new Map(m.atoms.map(a => [a.s + a.mark, a])).values()];
            return kinds.map((a, i) => {
                const twins = kinds.filter(k => k.s === a.s).length > 1;
                return `<span><svg viewBox="-6 -6 12 12" aria-hidden="true"><g class="lv-electron ${a.mark}">${MARKS[a.mark]}</g></svg>${twins ? (i ? 'The other one' : `One ${ELEMENT[a.s].toLowerCase()} atom`) : ELEMENT[a.s]}'s electrons</span>`;
            }).join('');
        };
        // One size for every molecule, so nothing jumps when you pick another
        const edges = list.flatMap(m => m.atoms.flatMap(a => a.at.map(([x, y]) => [x - a.r, y - a.r, x + a.r, y + a.r])));
        const [left, top] = [0, 1].map(n => Math.min(...edges.map(e => e[n])) - 8), [right, bottom] = [2, 3].map(n => Math.max(...edges.map(e => e[n])) + 8);
        el.innerHTML = `
            <svg class="lv-dots-board" viewBox="${left} ${top} ${right - left} ${bottom - top}" style="max-width:${Math.min(560, Math.round((right - left) * 1.5))}px" role="img"></svg>
            <p class="lv-key"></p>
            ${many ? modes(list.map((m, i) => [i, m.name]), spec.label) : `<div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge">${escape(spec.button)}</button></div>`}
            ${captionHtml(many ? spec.begin : spec.before)}`;
        const svg = el.querySelector('svg');
        let m, timer = null;
        const place = after => {
            const move = (things, name) => svg.querySelectorAll(name).forEach((g, i) => { g.style.transform = `translate(${things[i].at[after][0]}px,${things[i].at[after][1]}px)`; });
            move(m.atoms, '.lv-shell');
            // In a small atom the letter steps back from the shared pair
            move(m.atoms.map((a, i) => ({ at: a.at.map(([x, y], n) => (a.r < 20 ? [x - Math.cos(m.lean[n][i]) * 4, y - Math.sin(m.lean[n][i]) * 4] : [x, y])) })), '.lv-symbol');
            move(m.dots, '.lv-electron');
            svg.classList.toggle('done', !!after);
        };
        const draw = molecule => {
            m = molecule;
            svg.setAttribute('aria-label', m.label || m.name);
            svg.innerHTML = `
                ${m.atoms.map(a => `<g class="lv-shell"><circle r="${a.r}" style="fill:${colourOf(a.s)}"></circle></g>`).join('')}
                <g class="lv-shared was">${m.joins[0].map(j => overlap(m, j, 0)).join('')}</g>
                <g class="lv-shared">${m.joins[1].map(j => overlap(m, j, 1)).join('')}</g>
                ${m.atoms.map(a => `<g class="lv-symbol"><text dy="0.35em" style="font-size:${a.r < 20 ? 13 : a.r < 30 ? 16 : 20}px">${a.s}</text></g>`).join('')}
                ${m.dots.map(d => `<g class="lv-electron ${d.mark}">${MARKS[d.mark]}</g>`).join('')}`;
            el.querySelector('.lv-key').innerHTML = key(m);
            place(0);
        };
        draw(list[0]);
        if (many) {
            onPick(el, i => {
                clearTimeout(timer);
                draw(list[i]);
                say(el, list[i].before);
                timer = setTimeout(() => { place(1); say(el, list[i].after); }, calm() ? 0 : 1100);
            });
            return;
        }
        const button = el.querySelector('button');
        button.addEventListener('click', () => {
            button.classList.remove('lv-nudge');
            const after = !svg.classList.contains('done');
            place(after ? 1 : 0);
            button.textContent = after ? 'Pull them apart' : spec.button;
            if (after && spec.back) button.textContent = spec.back;
            say(el, after ? spec.after : spec.before);
        });
    }

    // ---------- A test tube ----------
    // options: { label, colour, caption, bubbles, solid (colour), temp: 'up' | 'down', splash, bulb: true | false, nail (colour), drop: false (nothing falls in) }
    function tube(el, spec) {
        const hasTemp = spec.options.some(o => o.temp), hasBulb = spec.options.some(o => 'bulb' in o);
        const drops = [[92, 34], [108, 14], [124, 26], [142, 10], [158, 32]];
        const wave = `M50 88 ${'q 10 -7 20 0 t 20 0 '.repeat(4)} V210 H50 Z`;
        const id = `lv-tube-${Math.random().toString(36).slice(2, 8)}`;
        el.innerHTML = `
            <svg class="lv-tube" viewBox="20 0 240 210" role="img" aria-label="${escape(spec.label)}">
                <g class="lv-splash">${drops.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" style="animation-delay:${i * 0.13}s"></circle>`).join('')}</g>
                <clipPath id="${id}"><path d="M95 40 V165 a30 30 0 0 0 60 0 V40 Z"></path></clipPath>
                <circle class="lv-drop" cx="125" cy="40" r="7"></circle>
                <g clip-path="url(#${id})">
                    <path class="lv-liquid" d="${wave}"></path>
                    <rect class="lv-solid" x="90" y="168" width="70" height="30"></rect>
                    ${[[108, 0], [122, 0.5], [138, 0.25], [115, 0.9], [132, 1.2], [145, 0.75], [104, 1.35]].map(([x, wait], i) => `<circle class="lv-bubble" cx="${x}" cy="180" r="${3 + (i % 3)}" style="animation-delay:${wait}s"></circle>`).join('')}
                    <rect class="lv-nail" x="121" y="100" width="8" height="76" rx="3"></rect>
                </g>
                <path class="lv-glass" d="M88 40 H162 M95 40 V165 a30 30 0 0 0 60 0 V40"></path>
                ${hasTemp ? `<g transform="translate(212 0)">
                    <rect class="lv-glass" x="-7" y="45" width="14" height="110" rx="7"></rect>
                    <circle cy="166" r="13" fill="#E5484D"></circle>
                    <rect class="lv-mercury" x="-3.5" y="52" width="7" height="108"></rect>
                </g>` : ''}
                ${hasBulb ? `<g>
                    <path class="lv-glass" d="M138 150 V26 H205 V52 M112 150 V12 H219 V52"></path>
                    <path class="lv-current" d="M138 150 V26 H205 V52 M112 150 V12 H219 V52"></path>
                    <rect x="152" y="4" width="30" height="16" rx="3" fill="#E5484D"></rect><rect x="182" y="8" width="4" height="8" fill="#E5484D"></rect>
                    <circle class="lv-glow" cx="212" cy="84" r="34"></circle><circle class="lv-glass lv-bulb" cx="212" cy="84" r="19"></circle>
                    <path class="lv-glass" d="M205 66 V52 H219 V66"></path>
                </g>` : ''}
            </svg>
            <div class="lv-controls" role="group" aria-label="${escape(spec.label)}">${spec.options.map((o, i) =>
                `<button type="button" class="learn-mode" aria-pressed="false" data-pick="${i}">${escape(o.label)}</button>`).join('')}</div>
            ${captionHtml(spec.start || 'Tap one to see what happens.')}`;
        const svg = el.querySelector('svg');
        const part = name => svg.querySelector(name);
        const show = o => {
            part('.lv-liquid').style.fill = o.colour || '#BFE3FF';
            part('.lv-solid').style.fill = o.solid || '#fff';
            part('.lv-solid').style.opacity = o.solid ? 1 : 0;
            part('.lv-nail').style.fill = o.nail || '#9AA5B4';
            part('.lv-nail').style.opacity = o.nail ? 1 : 0;
            svg.classList.toggle('bubbling', !!o.bubbles);
            svg.classList.toggle('splashing', !!o.splash);
            svg.classList.toggle('lit', !!o.bulb);
            if (hasTemp) part('.lv-mercury').style.transform = `scaleY(${o.temp === 'up' ? 0.95 : o.temp === 'down' ? 0.2 : 0.5})`;
        };
        show({ colour: spec.colour, nail: spec.nail });
        let timer = null;
        el.querySelector('.lv-controls').addEventListener('click', e => {
            const picked = e.target.closest('[data-pick]');
            if (!picked) return;
            pick(el.querySelectorAll('[data-pick]'), picked);
            const o = spec.options[picked.dataset.pick];
            const falls = o.drop !== false && !hasBulb && o.colour !== 'transparent' && !calm();
            clearTimeout(timer);
            if (falls) {
                part('.lv-drop').style.fill = o.solid || o.colour;
                replay(svg, 'dropping');
            }
            timer = setTimeout(() => show(o), falls ? 380 : 0); // the change starts when the drop lands
            say(el, o.caption);
        });
    }

    // ---------- Balancing ----------
    // 'Fe₃O₄' -> [['Fe', 3], ['O', 4]] (no brackets needed for the equations used here)
    const parse = formula => [...formula.matchAll(/([A-Z][a-z]?)([₀-₉]*)/g)]
        .map(([, symbol, n]) => [symbol, n ? Number([...n].map(c => c.charCodeAt(0) - 0x2080).join('')) : 1]);

    function balance(el, spec) {
        const all = [...spec.left, ...spec.right];
        const numbers = all.map(() => 1);
        const elements = [...new Set(all.flatMap(f => parse(f).map(([symbol]) => symbol)))];
        const total = (symbol, from, to) => all.slice(from, to).reduce((sum, f, i) =>
            sum + numbers[from + i] * parse(f).filter(([s]) => s === symbol).reduce((n, [, k]) => n + k, 0), 0);
        const item = (formula, i) => `
            <div class="lv-term">
                <div class="lv-stepper">
                    <button type="button" data-step="-1" data-i="${i}" aria-label="Fewer ${formula}">−</button>
                    <strong><span data-number="${i}"></span>${formula}</strong>
                    <button type="button" data-step="1" data-i="${i}" aria-label="More ${formula}">+</button>
                </div>
                <div class="lv-molecules" data-molecules="${i}" aria-hidden="true"></div>
            </div>`;
        const plus = '<span class="lv-sign">+</span>';
        const pan = x => `<path class="lv-glass" d="M${x} 24 L${x - 24} 60 H${x + 24} Z"></path><path d="M${x - 30} 60 h60 a30 14 0 0 1 -60 0 Z"></path>`;
        el.innerHTML = `
            <svg class="lv-beam" viewBox="0 0 300 100" aria-hidden="true">
                <path class="lv-glass" d="M150 24 V92 M120 92 H180"></path>
                <g class="lv-tilt"><path class="lv-glass" d="M50 24 H250"></path>${pan(50)}${pan(250)}</g>
                <circle cx="150" cy="24" r="6"></circle>
            </svg>
            <div class="lv-equation">
                <div class="lv-side">${spec.left.map(item).join(plus)}</div>
                <span class="lv-sign">→</span>
                <div class="lv-side">${spec.right.map((f, i) => item(f, i + spec.left.length)).join(plus)}</div>
            </div>
            <div class="lv-counts"></div>
            ${captionHtml('')}`;

        function show(changed) {
            all.forEach((f, i) => {
                el.querySelector(`[data-number="${i}"]`).textContent = numbers[i] === 1 ? '' : numbers[i];
                if (changed !== undefined && changed !== i) return; // only what you changed pops in again
                const dots = parse(f).map(([s, n]) => `<i style="background:${colourOf(s)}">${s}</i>`.repeat(n)).join('');
                el.querySelector(`[data-molecules="${i}"]`).innerHTML = `<span>${dots}</span>`.repeat(numbers[i]);
            });
            let equal = true, left = 0, right = 0;
            el.querySelector('.lv-counts').innerHTML = elements.map(s => {
                const a = total(s, 0, spec.left.length), b = total(s, spec.left.length);
                left += a;
                right += b;
                if (a !== b) equal = false;
                return `<span class="${a === b ? 'ok' : ''}"><b>${s}</b> ${a} left, ${b} right ${a === b ? '✓' : ''}</span>`;
            }).join('');
            // Even with equal totals, one element too many keeps it from sitting level
            const tilt = equal ? 0 : Math.max(-12, Math.min(12, (right - left) * 3)) || 3;
            el.querySelector('.lv-tilt').style.transform = `rotate(${tilt}deg)`;
            const smallest = equal && numbers.every((n, i) => n === spec.answer[i]);
            say(el, smallest ? spec.done
                : equal ? 'Balanced! But all these numbers can be divided to make a smaller set. Try it.'
                    : 'Tap + and − until every atom has the same number on both sides.');
            if (smallest && !el.classList.contains('solved')) celebrate(el);
            el.classList.toggle('solved', smallest);
        }
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-step]');
            if (!b) return;
            const i = Number(b.dataset.i);
            numbers[i] = Math.min(8, Math.max(1, numbers[i] + Number(b.dataset.step)));
            show(i);
        });
        show();
    }

    // ---------- The pH scale ----------
    const PH = ['Strong hydrochloric acid', 'Stomach acid', 'Lemon juice', 'Vinegar', 'Tomato juice', 'Black coffee', 'Milk', 'Pure water',
        'Sea water', 'Baking soda solution', 'Milk of magnesia', 'Ammonia solution', 'Lime water', 'Oven cleaner', 'Sodium hydroxide solution'];
    const PH_COLOURS = ['#D7263D', '#E5484D', '#F0623A', '#F58A2E', '#F9B233', '#FFD84D', '#C9DE55', '#5DBB63', '#3FB08F', '#2F9FB5', '#3B82D6', '#4B63CF', '#5A4BC4', '#6A3DB5', '#6B2FA0'];

    function ph(el) {
        el.innerHTML = `
            <div class="lv-ph"><strong></strong><span></span></div>
            <input type="range" min="0" max="14" step="1" value="7" aria-label="pH" style="background:linear-gradient(90deg, ${PH_COLOURS.join(',')})">
            <div class="lv-ends" aria-hidden="true"><span>0 acidic</span><span>7 neutral</span><span>14 basic</span></div>
            <div class="lv-ions" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="animation-delay:-${(i * 0.43) % 2}s"></i>`).join('')}</div>
            ${captionHtml('')}`;
        const slider = el.querySelector('input');
        const show = () => {
            const n = Number(slider.value);
            el.querySelector('.lv-ph strong').textContent = `pH ${n}`;
            el.querySelector('.lv-ph span').textContent = `${PH[n]} (about)`;
            slider.setAttribute('aria-valuetext', `pH ${n}, ${PH[n]}`);
            el.querySelectorAll('.lv-ions i').forEach((dot, i) => {
                const acid = i < 14 - n;
                dot.textContent = acid ? 'H⁺' : 'OH⁻';
                dot.className = acid ? 'acid' : '';
            });
            say(el, n === 7 ? 'Neutral: H⁺ and OH⁻ are equal.'
                : n < 7 ? `Acidic: more H⁺ than OH⁻. ${n < 3 ? 'Strongly acidic.' : 'Weakly acidic.'}`
                    : `Basic: more OH⁻ than H⁺. ${n > 11 ? 'Strongly basic.' : 'Weakly basic.'}`);
        };
        slider.addEventListener('input', show);
        show();
    }

    // ---------- Rusting ----------
    function rust(el) {
        const spots = [[0, 0], [38, 3], [70, -3], [105, 2], [20, -2], [88, 4], [54, -4], [120, -1], [10, 4], [98, -4]];
        const nail = (x, painted) => `
            <g transform="translate(${x} 0)">
                <rect x="-6" y="32" width="12" height="46" rx="3" fill="${painted ? '#5B8DEF' : '#B8C2CF'}"></rect>
                <rect x="4" y="47" width="140" height="16" rx="4" fill="${painted ? '#5B8DEF' : '#B8C2CF'}"></rect>
                ${painted ? '' : spots.map(([sx, sy], i) => `<ellipse class="lv-rust" data-day="${i + 1}" cx="${14 + sx}" cy="${55 + sy}" rx="13" ry="7"></ellipse>`).join('')}
                <text x="70" y="102">${painted ? 'Painted nail' : 'Bare nail'}</text>
            </g>`;
        el.innerHTML = `
            <svg viewBox="0 0 480 115" role="img" aria-label="A bare nail and a painted nail left in damp air">
                <g class="lv-rain">${Array.from({ length: 16 }, (_, i) => `<path d="M${50 + i * 26} 2 v9" style="animation-delay:-${(i * 0.31) % 1.4}s"></path>`).join('')}</g>
                ${nail(60, false)}${nail(290, true)}</svg>
            <label class="lv-days"><span></span><input type="range" min="0" max="10" step="1" value="0"></label>
            ${captionHtml('')}`;
        const slider = el.querySelector('input');
        const show = () => {
            const day = Number(slider.value);
            el.querySelector('.lv-days span').textContent = `Day ${day}`;
            el.querySelectorAll('ellipse').forEach(s => { s.style.opacity = day >= Number(s.dataset.day) ? 0.9 : 0; });
            say(el, day === 0 ? 'Both nails are in damp air. Slide to let the days pass.'
                : day < 6 ? 'Air and water reach the bare iron, and rust starts to form.'
                    : 'The bare nail is covered in rust. Paint kept air and water off the other one.');
        };
        slider.addEventListener('input', show);
        show();
    }

    // ---------- A map of things ----------
    // rows: { arrow: 'what you do to the row above', or start: 'a new branch', items: [{ name, formula, about }] }
    function flow(el, spec) {
        const items = spec.rows.flatMap(r => r.items);
        let i = 0;
        el.innerHTML = `
            <div class="lv-flow">${spec.rows.map((r, n) => `
                ${r.arrow !== undefined ? `<p class="lv-arrow"><i>↓</i> ${escape(r.arrow)}</p>` : r.start ? `<p class="lv-arrow lv-branch">${escape(r.start)} <i>↓</i></p>` : ''}
                <div class="lv-row" style="--n:${n}">${r.items.map(o => `<button type="button" class="lv-box" aria-pressed="false" data-box="${i++}"><strong>${rich(o.name)}</strong>${o.formula ? `<span>${rich(o.formula)}</span>` : ''}</button>`).join('')}</div>`).join('')}</div>
            ${captionHtml(spec.begin || 'Tap a box to see what it is used for.')}`;
        el.addEventListener('click', e => {
            const box = e.target.closest('[data-box]');
            if (!box) return;
            pick(el.querySelectorAll('[data-box]'), box);
            const o = items[box.dataset.box];
            say(el, `${o.name}: ${o.about}`);
        });
    }

    // ---------- How heat travels ----------
    const flame = (x, y) => `<g class="lv-flame" transform="translate(${x} ${y})">${[-34, 0, 34].map((dx, i) =>
        `<path style="animation-delay:-${i * 0.23}s" d="M${dx - 11} 0 Q${dx - 14} -18 ${dx} -32 Q${dx + 14} -18 ${dx + 11} 0 Z"></path>`).join('')}</g>`;
    const HEATS = {
        conduction: {
            label: 'Conduction', caption: 'The flame heats the metal. Hot particles shake and bump the next ones, so heat passes along the pan into the food.',
            svg: () => `${flame(150, 172)}<rect x="70" y="100" width="160" height="34" rx="6" fill="#8892A6"></rect><rect x="230" y="106" width="50" height="9" rx="4" fill="#5B6475"></rect>
                ${[126, 113].map((y, row) => Array.from({ length: 9 }, (_, i) => `<circle class="lv-shake" cx="${84 + i * 16.5}" cy="${y}" r="5.5" style="animation-delay:${row * 0.5 + (i % 3) * 0.06}s"></circle>`).join('')).join('')}
                <ellipse cx="150" cy="94" rx="42" ry="9" fill="#FFF6E0"></ellipse><circle cx="150" cy="89" r="11" fill="#FFC53D"></circle>`
        },
        convection: {
            label: 'Convection', caption: 'Water at the bottom gets hot and rises. Cooler water sinks to take its place, gets hot, and rises too. Round and round it goes.',
            svg: () => `${flame(150, 172)}<rect x="75" y="42" width="150" height="92" fill="#7FB8F0" opacity="0.45"></rect>
                ${[0, 1, 2, 3, 4].map(i => `<circle class="lv-loop" r="6" style="offset-path:path('M144 122 C144 40 90 40 90 88 C90 130 120 128 144 122');animation-delay:-${i * 0.8}s"></circle>
                <circle class="lv-loop" r="6" style="offset-path:path('M156 122 C156 40 210 40 210 88 C210 130 180 128 156 122');animation-delay:-${i * 0.8 + 0.4}s"></circle>`).join('')}
                <path class="lv-glass" d="M75 30 V134 H225 V30"></path>`
        },
        radiation: {
            label: 'Radiation', caption: 'Heat rays go straight from the glowing bars to the food. Nothing has to touch it.',
            svg: () => `<rect class="lv-hot" x="60" y="22" width="180" height="12" rx="6"></rect>
                ${[85, 115, 150, 185, 215].map((x, i) => `<path class="lv-ray" style="animation-delay:-${i * 0.2}s" d="M${x} 42 q8 9 0 18 t0 18 t0 18"></path>`).join('')}
                <rect x="95" y="112" width="110" height="24" rx="12" fill="#C98B5E"></rect><path class="lv-glass" d="M60 142 H240"></path>`
        },
        induction: {
            label: 'Induction', caption: 'No flame at all. Electromagnetic waves from the coil make the pan itself hot, and the cooker top stays much cooler.',
            svg: () => `<rect x="50" y="142" width="200" height="16" rx="5" fill="#2B3447"></rect><path d="M95 150 h110" stroke="#F0A868" stroke-width="5" stroke-dasharray="7 5"></path>
                ${[0, 1, 2].map(i => `<path class="lv-pulse" style="animation-delay:${i * 0.4}s" d="M110 140 Q150 112 190 140"></path>`).join('')}
                <rect x="75" y="98" width="150" height="16" rx="5" class="lv-hot"></rect><rect x="75" y="66" width="150" height="36" fill="none" class="lv-glass"></rect>
                <rect x="78" y="78" width="144" height="22" fill="#FFC98A" opacity="0.8"></rect>`
        }
    };

    function heat(el, spec) {
        const names = spec.modes || Object.keys(HEATS);
        el.innerHTML = `
            <svg class="lv-heat" viewBox="30 10 260 170" role="img" aria-label="How heat travels"></svg>
            <div class="lv-controls" role="group" aria-label="Pick a way">${names.map(n => `<button type="button" class="learn-mode" aria-pressed="false" data-pick="${n}">${HEATS[n].label}</button>`).join('')}</div>
            ${captionHtml('')}`;
        const show = name => {
            el.querySelector('svg').innerHTML = `<g class="lv-arrive">${HEATS[name].svg()}</g>`;
            pick(el.querySelectorAll('[data-pick]'), el.querySelector(`[data-pick="${name}"]`));
            say(el, HEATS[name].caption);
        };
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-pick]');
            if (b) show(b.dataset.pick);
        });
        show(names[0]);
    }

    // ---------- Sorting cards into baskets ----------
    // groups: ['Dry heat', 'Moist heat'], items: [['Baking', 0, 'why'], ...], done: 'what you just saw'
    function sort(el, spec) {
        let left = spec.items.map((_, i) => i).sort(() => Math.random() - 0.5);
        el.innerHTML = `
            <div class="lv-card-space"><div class="lv-card"></div></div>
            <div class="lv-baskets" role="group" aria-label="Put it in">${spec.groups.map((g, i) =>
                `<button type="button" class="lv-basket" data-group="${i}"><strong>${rich(g)}</strong><span></span></button>`).join('')}</div>
            ${captionHtml(spec.begin || 'Where does this one go? Tap a basket.')}`;
        const card = el.querySelector('.lv-card');
        let busy = false;
        const deal = () => {
            busy = false;
            card.style.transform = '';
            card.style.opacity = '';
            if (!left.length) {
                el.querySelector('.lv-card-space').classList.add('empty');
                say(el, spec.done);
                el.classList.add('solved');
                celebrate(el);
                return;
            }
            card.innerHTML = `<span>${rich(spec.items[left[0]][0])}</span>`;
            replay(card, 'dealt');
        };
        el.addEventListener('click', e => {
            const basket = e.target.closest('[data-group]');
            if (!basket || busy || !left.length) return;
            const [name, group, why] = spec.items[left[0]];
            if (Number(basket.dataset.group) !== group) {
                replay(card, 'shake');
                say(el, `Not there. ${why || 'Try another basket.'}`);
                return;
            }
            busy = true;
            card.classList.remove('dealt', 'shake');
            const a = card.getBoundingClientRect(), b = basket.getBoundingClientRect();
            const size = el.getBoundingClientRect().width / el.offsetWidth || 1; // the video shows pictures bigger or smaller
            card.style.transform = `translate(${(b.left + b.width / 2 - a.left - a.width / 2) / size}px, ${(b.top + b.height / 2 - a.top - a.height / 2) / size}px) scale(0.35)`;
            card.style.opacity = '0';
            say(el, `Yes. ${why || ''}`);
            setTimeout(() => {
                basket.querySelector('span').insertAdjacentHTML('beforeend', `<i>${rich(name)}</i>`);
                replay(basket, 'bump');
                left = left.slice(1);
                deal();
            }, calm() ? 0 : 480);
        });
        deal();
    }

    // ---------- Building up in layers ----------
    // items from the bottom up: { name, colour, h (height, 20 is normal), w (width, 180 is normal), caption }
    function layers(el, spec) {
        const total = spec.items.reduce((sum, o) => sum + (o.h || 24) + 3, 0);
        let y = total + 12;
        const shapes = spec.items.map(o => {
            const h = o.h || 24, w = o.w || 190;
            y -= h + 3;
            return `<g class="lv-layer"><rect x="${150 - w / 2}" y="${y}" width="${w}" height="${h}" rx="${Math.min(10, h / 2)}" fill="${o.colour}"></rect>
                <text x="150" y="${y + h / 2}" dy="0.35em">${escape(o.name)}</text></g>`;
        }).join('');
        el.innerHTML = `
            <svg class="lv-layers" viewBox="30 0 240 ${total + 22}" role="img" aria-label="${escape(spec.label)}">
                <ellipse class="lv-plate" cx="150" cy="${total + 12}" rx="115" ry="7"></ellipse>${shapes}</svg>
            <div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge"></button></div>
            ${captionHtml(spec.start)}`;
        const parts = [...el.querySelectorAll('.lv-layer')], button = el.querySelector('button');
        let shown = 0;
        const name = () => { button.textContent = shown === parts.length ? 'Start again' : `Add the ${spec.items[shown].name.replace(/^./, c => c.toLowerCase())}`; };
        button.addEventListener('click', () => {
            button.classList.remove('lv-nudge');
            if (shown === parts.length) {
                shown = 0;
                parts.forEach(p => p.classList.remove('on'));
                say(el, spec.start);
            } else {
                parts[shown].classList.add('on');
                say(el, spec.items[shown].caption);
                shown++;
                if (shown === parts.length) celebrate(el);
            }
            name();
        });
        name();
    }

    // ---------- Sliding along a line ----------
    // stops: [[value, name, what happens, colour], ...] in order. unit: '°C'. from and to: the ends of the line
    function scale(el, spec) {
        const from = spec.from ?? spec.stops[0][0], to = spec.to ?? spec.stops[spec.stops.length - 1][0];
        const at = v => ((v - from) / (to - from)) * 100;
        el.innerHTML = `
            <div class="lv-ph"><strong></strong><span></span></div>
            <input type="range" min="${from}" max="${to}" step="${spec.step || 1}" value="${from}" aria-label="${escape(spec.label)}"
                style="background:linear-gradient(90deg, ${spec.stops.map(([v, , , c]) => `${c} ${at(v)}%`).join(',')})">
            <div class="lv-controls lv-stops">${spec.stops.map(([v, name], i) => `<button type="button" class="learn-mode" aria-pressed="false" data-stop="${i}">${escape(spec.years ? `${v}` : name)}</button>`).join('')}</div>
            ${captionHtml('')}`;
        const slider = el.querySelector('input'), buttons = el.querySelectorAll('[data-stop]');
        let frame = null;
        const show = () => {
            const v = Number(slider.value);
            const i = Math.max(0, spec.stops.findLastIndex(([s]) => s <= v));
            const [, name, about, colour] = spec.stops[i];
            el.querySelector('.lv-ph strong').textContent = `${v}${spec.unit || ''}`;
            el.querySelector('.lv-ph span').textContent = name;
            slider.setAttribute('aria-valuetext', `${v}${spec.unit || ''}, ${name}`);
            el.style.setProperty('--now', colour);
            pick(buttons, buttons[i]);
            say(el, about);
        };
        // Tapping a stop glides there
        const glide = target => {
            cancelAnimationFrame(frame);
            const start = Number(slider.value), began = performance.now();
            if (calm()) {
                slider.value = target;
                show();
                return;
            }
            const move = now => {
                const t = Math.min(1, (now - began) / 700);
                slider.value = start + (target - start) * (1 - (1 - t) ** 3);
                if (t === 1) slider.value = target;
                show();
                if (t < 1 && el.isConnected) frame = requestAnimationFrame(move);
            };
            frame = requestAnimationFrame(move);
        };
        slider.addEventListener('input', () => { cancelAnimationFrame(frame); show(); });
        el.querySelector('.lv-stops').addEventListener('click', e => {
            const b = e.target.closest('[data-stop]');
            if (b) glide(spec.stops[b.dataset.stop][0]);
        });
        show();
    }

    // ---------- Going round in a ring ----------
    // items: [{ name, about }], centre: 'words in the middle', once: true when it stops at the end instead of going round
    function cycle(el, spec) {
        const n = spec.items.length;
        const spot = i => {
            const angle = (i / n) * 2 * Math.PI - Math.PI / 2;
            return [50 + Math.cos(angle) * 37, 50 + Math.sin(angle) * 40];
        };
        el.innerHTML = `
            <div class="lv-ring">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><ellipse cx="50" cy="50" rx="37" ry="40"></ellipse></svg>
                <i class="lv-token"></i>
                ${spec.items.map((o, i) => { const [x, y] = spot(i); return `<button type="button" class="lv-node" aria-pressed="false" data-node="${i}" style="left:${x}%;top:${y}%">${escape(o.name)}</button>`; }).join('')}
                <span class="lv-centre">${escape(spec.centre || '')}</span>
            </div>
            <div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge" data-go>${escape(spec.button || 'Send it round')}</button></div>
            ${captionHtml(spec.start || 'Press the button, or tap a step.')}`;
        const token = el.querySelector('.lv-token'), go = el.querySelector('[data-go]'), nodes = el.querySelectorAll('[data-node]');
        let timer = null;
        const show = i => {
            const [x, y] = spot(i);
            token.style.left = `${x}%`;
            token.style.top = `${y}%`;
            token.classList.add('on');
            pick(nodes, nodes[i]);
            say(el, `${spec.items[i].name}: ${spec.items[i].about}`);
        };
        const stop = () => {
            clearTimeout(timer);
            timer = null;
            go.textContent = spec.button || 'Send it round';
        };
        const run = i => {
            if (!el.isConnected || (spec.once && i === n) || i > n) return stop();
            show(i % n);
            timer = setTimeout(run, 2600, i + 1);
        };
        el.addEventListener('click', e => {
            const node = e.target.closest('[data-node]');
            if (node) {
                stop();
                show(Number(node.dataset.node));
            } else if (e.target.closest('[data-go]')) {
                go.classList.remove('lv-nudge');
                if (timer) return stop();
                go.textContent = 'Stop';
                run(0);
            }
        });
    }

    // ---------- Working, one line at a time ----------
    // q: the question, lines: [[what you write, why], ...]. hands: you write each line yourself before you check it
    function worked(el, spec) {
        const start = spec.start || (spec.hands ? 'Write the first line on your paper, then check it here.' : 'What would you write first? Think, then check.');
        el.innerHTML = `
            <p class="lv-task">${rich(spec.q)}</p>
            <ol class="lv-working" aria-live="polite">${spec.lines.map(([line]) => `<li hidden>${rich(line)}</li>`).join('')}</ol>
            <div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge"></button></div>
            ${captionHtml(start)}`;
        const lines = [...el.querySelectorAll('.lv-working li')], button = el.querySelector('button');
        let shown = 0;
        const name = () => { button.textContent = shown === lines.length ? 'Start again' : spec.hands ? (shown ? 'Check the next line' : 'Check the first line') : shown ? 'Next line' : 'Show the first line'; };
        button.addEventListener('click', () => {
            button.classList.remove('lv-nudge');
            if (shown === lines.length) {
                shown = 0;
                lines.forEach(l => { l.hidden = true; });
                say(el, start);
            } else {
                lines[shown].hidden = false;
                say(el, spec.lines[shown][1]);
                shown++;
                if (shown === lines.length) celebrate(el);
            }
            name();
        });
        name();
    }

    // ---------- Shared with the other picture files ----------
    // Buttons to pick one of: [[id, name], ...]
    const modes = (list, name) => `<div class="lv-controls" role="group" aria-label="${escape(name)}">${list.map(([id, label]) =>
        `<button type="button" class="learn-mode" aria-pressed="false" data-pick="${id}">${escape(label)}</button>`).join('')}</div>`;
    const onPick = (el, show) => el.addEventListener('click', e => {
        const b = e.target.closest('[data-pick]');
        if (!b) return;
        pick(el.querySelectorAll('[data-pick]'), b);
        show(b.dataset.pick);
    });

    const KINDS = { scene, tube, balance, ph, rust, flow, heat, sort, layers, scale, cycle, worked, dots };
    window.LearnVisuals = {
        mount(el, spec) {
            const box = document.createElement('div'); // a new box each time, so old listeners go with the old one
            box.className = `lv lv-${spec.kind}`;
            el.replaceChildren(box);
            KINDS[spec.kind]?.(box, spec);
            // A drawing above it, for the kinds that are mostly words (science/real.js)
            if (spec.art && spec.kind !== 'real' && window.LearnVisuals.art) {
                const still = document.createElement('div');
                still.className = 'lv-still';
                window.LearnVisuals.art.still(still, spec.art);
                el.prepend(still);
            }
        },
        add(name, draw) { KINDS[name] = draw; },
        has: name => !!KINDS[name],
        celebrate,
        kit: { escape, rich, captionHtml, say, replay, pick, modes, onPick, calm, celebrate }
    };
})();
