// The pictures you can play with in Learn it lessons (learn-lessons.js says which one goes where).
// LearnVisuals.mount(element, { kind, ... }) draws one. Kinds:
//   scene   - atoms that move to new partners when you press a button
//   tube    - a test tube; pick what goes in and see what happens
//   balance - change the numbers until both sides of an equation have the same atoms
//   ph      - slide along the pH scale
//   rust    - slide through the days and watch two nails
//   flow    - a map of chemicals made from one another; tap one to read about it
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

    const escape = text => String(text).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const captionHtml = text => `<p class="lv-caption" role="status">${escape(text)}</p>`;

    // ---------- Atoms changing partners ----------
    // atoms: [symbol, x, y, new x, new y, new symbol (if it changes)], on a 600 x 220 board
    function scene(el, spec) {
        el.innerHTML = `
            <svg viewBox="60 20 480 180" role="img" aria-label="${escape(spec.label)}">${spec.atoms.map(([symbol, x, y]) => `
                <g class="lv-atom" style="transform:translate(${x}px,${y}px)">
                    <circle r="${RADIUS[bare(symbol)] || 24}" fill="${colourOf(symbol)}"></circle>
                    <text dy="0.35em">${escape(symbol)}</text>
                </g>`).join('')}</svg>
            <div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm">${escape(spec.button)}</button></div>
            ${captionHtml(spec.before)}`;
        const atoms = [...el.querySelectorAll('.lv-atom')];
        const button = el.querySelector('button');
        const caption = el.querySelector('.lv-caption');
        let after = false;
        button.addEventListener('click', () => {
            after = !after;
            atoms.forEach((g, i) => {
                const [symbol, x, y, x2, y2, symbol2] = spec.atoms[i];
                g.style.transform = `translate(${after ? x2 : x}px,${after ? y2 : y}px)`;
                g.querySelector('text').textContent = after ? symbol2 || symbol : symbol;
            });
            button.textContent = after ? 'Start again' : spec.button;
            caption.textContent = after ? spec.after : spec.before;
        });
    }

    // ---------- A test tube ----------
    // options: { label, colour, caption, bubbles, solid (colour), temp: 'up' | 'down', splash, bulb: true | false, nail (colour) }
    function tube(el, spec) {
        const hasTemp = spec.options.some(o => o.temp), hasBulb = spec.options.some(o => 'bulb' in o);
        const drops = [[92, 34], [108, 14], [124, 26], [142, 10], [158, 32]];
        el.innerHTML = `
            <svg class="lv-tube" viewBox="20 0 240 210" role="img" aria-label="${escape(spec.label)}">
                <g class="lv-splash">${drops.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"></circle>`).join('')}</g>
                <clipPath id="lv-tube-shape"><path d="M95 40 V165 a30 30 0 0 0 60 0 V40 Z"></path></clipPath>
                <g clip-path="url(#lv-tube-shape)">
                    <rect class="lv-liquid" x="90" y="85" width="70" height="115"></rect>
                    <rect class="lv-solid" x="90" y="168" width="70" height="30"></rect>
                    ${[[108, 0], [122, 0.5], [138, 0.25], [115, 0.9], [132, 1.2]].map(([x, wait]) => `<circle class="lv-bubble" cx="${x}" cy="180" r="4.5" style="animation-delay:${wait}s"></circle>`).join('')}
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
        el.querySelector('.lv-controls').addEventListener('click', e => {
            const picked = e.target.closest('[data-pick]');
            if (!picked) return;
            el.querySelectorAll('[data-pick]').forEach(b => {
                b.classList.toggle('active', b === picked);
                b.setAttribute('aria-pressed', b === picked);
            });
            const o = spec.options[picked.dataset.pick];
            show(o);
            el.querySelector('.lv-caption').textContent = o.caption;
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
        el.innerHTML = `
            <div class="lv-equation">
                <div class="lv-side">${spec.left.map(item).join(plus)}</div>
                <span class="lv-sign">→</span>
                <div class="lv-side">${spec.right.map((f, i) => item(f, i + spec.left.length)).join(plus)}</div>
            </div>
            <div class="lv-counts"></div>
            ${captionHtml('')}`;

        function show() {
            all.forEach((f, i) => {
                el.querySelector(`[data-number="${i}"]`).textContent = numbers[i] === 1 ? '' : numbers[i];
                const dots = parse(f).map(([s, n]) => `<i style="background:${colourOf(s)}">${s}</i>`.repeat(n)).join('');
                el.querySelector(`[data-molecules="${i}"]`).innerHTML = `<span>${dots}</span>`.repeat(numbers[i]);
            });
            let equal = true;
            el.querySelector('.lv-counts').innerHTML = elements.map(s => {
                const a = total(s, 0, spec.left.length), b = total(s, spec.left.length);
                if (a !== b) equal = false;
                return `<span class="${a === b ? 'ok' : ''}"><b>${s}</b> ${a} left, ${b} right ${a === b ? '✓' : ''}</span>`;
            }).join('');
            const smallest = equal && numbers.every((n, i) => n === spec.answer[i]);
            el.querySelector('.lv-caption').textContent = smallest ? spec.done
                : equal ? 'Balanced! But all these numbers can be divided to make a smaller set. Try it.'
                    : 'Tap + and − until every atom has the same number on both sides.';
            el.classList.toggle('solved', smallest);
        }
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-step]');
            if (!b) return;
            numbers[b.dataset.i] = Math.min(8, Math.max(1, numbers[b.dataset.i] + Number(b.dataset.step)));
            show();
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
            <div class="lv-ions" aria-hidden="true">${Array.from({ length: 14 }, () => '<i></i>').join('')}</div>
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
            el.querySelector('.lv-caption').textContent = n === 7 ? 'Neutral: H⁺ and OH⁻ are equal.'
                : n < 7 ? `Acidic: more H⁺ than OH⁻. ${n < 3 ? 'Strongly acidic.' : 'Weakly acidic.'}`
                    : `Basic: more OH⁻ than H⁺. ${n > 11 ? 'Strongly basic.' : 'Weakly basic.'}`;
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
            <svg viewBox="0 15 480 100" role="img" aria-label="A bare nail and a painted nail left in damp air">${nail(60, false)}${nail(290, true)}</svg>
            <label class="lv-days"><span></span><input type="range" min="0" max="10" step="1" value="0"></label>
            ${captionHtml('')}`;
        const slider = el.querySelector('input');
        const show = () => {
            const day = Number(slider.value);
            el.querySelector('.lv-days span').textContent = `Day ${day}`;
            el.querySelectorAll('.lv-rust').forEach(s => { s.style.opacity = day >= Number(s.dataset.day) ? 0.9 : 0; });
            el.querySelector('.lv-caption').textContent = day === 0 ? 'Both nails are in damp air. Slide to let the days pass.'
                : day < 6 ? 'Air and water reach the bare iron, and rust starts to form.'
                    : 'The bare nail is covered in rust. Paint kept air and water off the other one.';
        };
        slider.addEventListener('input', show);
        show();
    }

    // ---------- A map of chemicals ----------
    // rows: { arrow: 'what you do to the row above', or start: 'a new branch', items: [{ name, formula, about }] }
    function flow(el, spec) {
        const items = spec.rows.flatMap(r => r.items);
        let i = 0;
        el.innerHTML = `
            <div class="lv-flow">${spec.rows.map(r => `
                ${r.arrow ? `<p class="lv-arrow">↓ ${escape(r.arrow)}</p>` : r.start ? `<p class="lv-arrow lv-branch">${escape(r.start)} ↓</p>` : ''}
                <div class="lv-row">${r.items.map(o => `<button type="button" class="lv-box" aria-pressed="false" data-box="${i++}"><strong>${escape(o.name)}</strong><span>${escape(o.formula)}</span></button>`).join('')}</div>`).join('')}</div>
            ${captionHtml('Tap a box to see what it is used for.')}`;
        el.addEventListener('click', e => {
            const box = e.target.closest('[data-box]');
            if (!box) return;
            el.querySelectorAll('[data-box]').forEach(b => {
                b.classList.toggle('active', b === box);
                b.setAttribute('aria-pressed', b === box);
            });
            const o = items[box.dataset.box];
            el.querySelector('.lv-caption').textContent = `${o.name}: ${o.about}`;
        });
    }

    const KINDS = { scene, tube, balance, ph, rust, flow };
    window.LearnVisuals = {
        mount(el, spec) {
            const box = document.createElement('div'); // a new box each time, so old listeners go with the old one
            box.className = `lv lv-${spec.kind}`;
            el.replaceChildren(box);
            KINDS[spec.kind](box, spec);
        }
    };
})();
