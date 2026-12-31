// Moving pictures only Science needs. They join the ones in learn/visuals.js and are used the same way: see: { kind, ... }
//   rays    - a mirror or lens; slide the object and watch the rays and the image. shape: 'concave mirror', 'convex mirror',
//             'convex lens' or 'concave lens', f: focal length in cm, start: where the object begins
//   bend    - mode 'reflect' (a flat mirror) or 'refract' (into water, glass or diamond)
//   circuit - mode 'ohm' (change voltage and resistance) or 'join' (two resistors in series or in parallel)
//   field   - mode 'magnet', 'wire', 'coil' or 'force': magnetic fields, and the push on a wire
//   genes   - pick two parents and see what their children can be. trait: { big, small, colours }
//   eye     - near and far objects, and how glasses fix each defect
//   prism   - white light splitting, and joining again
(function () {
    'use strict';

    const { escape, captionHtml, say, pick, calm } = window.LearnVisuals.kit;
    const line = (x1, y1, x2, y2, c = '') => `<path class="${c}" d="M${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${y2.toFixed(1)}"></path>`;
    const arrow = (x, y1, y2, c) => {
        const tip = y2 < y1 ? 7 : -7;
        return `<path class="${c}" d="M${x} ${y1} V${y2} M${x - 5} ${y2 + tip} L${x} ${y2} L${x + 5} ${y2 + tip}"></path>`;
    };
    const modes = (list, name) => `<div class="lv-controls" role="group" aria-label="${escape(name)}">${list.map(([id, label]) =>
        `<button type="button" class="learn-mode" aria-pressed="false" data-pick="${id}">${escape(label)}</button>`).join('')}</div>`;
    const onPick = (el, show) => el.addEventListener('click', e => {
        const b = e.target.closest('[data-pick]');
        if (!b) return;
        pick(el.querySelectorAll('[data-pick]'), b);
        show(b.dataset.pick);
    });

    // ---------- Mirrors and lenses ----------
    // Signs follow the book: distances to the left of the mirror or lens are negative
    function rays(el, spec) {
        const f = spec.f || 10, mirror = spec.shape.includes('mirror'), concave = spec.shape.startsWith('concave');
        const focal = concave ? -f : f; // both concave ones are negative, both convex ones positive
        const W = 480, H = 200, Y = 100, X = mirror ? 370 : 240, k = (mirror ? 330 : 215) / (f * 3.2), high = 34;
        const mark = (cm, name) => `<circle cx="${X + cm * k}" cy="${Y}" r="3.5"></circle><text x="${X + cm * k}" y="${Y + 18}">${name}</text>`;
        const bend = concave ? 1 : -1;
        const shape = mirror
            ? `<path class="lv-glass" d="M${X - 14 * bend} 18 Q${X + 14 * bend} ${Y} ${X - 14 * bend} 182"></path>`
            : concave
                ? `<path class="lv-lens" d="M${X - 13} 22 H${X + 13} Q${X + 1} ${Y} ${X + 13} 178 H${X - 13} Q${X - 1} ${Y} ${X - 13} 22 Z"></path>`
                : `<path class="lv-lens" d="M${X} 18 Q${X + 24} ${Y} ${X} 182 Q${X - 24} ${Y} ${X} 18 Z"></path>`;
        el.innerHTML = `
            <svg class="lv-rays" viewBox="0 0 ${W} ${H}" role="img" aria-label="Rays through a ${escape(spec.shape)}">
                <path class="lv-axis" d="M0 ${Y} H${W}"></path>
                <g class="lv-marks">${mirror
                ? (concave ? mark(-f, 'F') + mark(-2 * f, 'C') : mark(f * 0.98, 'F'))
                : mark(-f, 'F') + mark(f, 'F') + mark(-2 * f, '2F') + mark(2 * f, '2F')}</g>
                ${shape}<g class="lv-beams"></g></svg>
            <label class="lv-days"><span></span><input type="range" min="${Math.round(f * 0.3)}" max="${f * 3}" step="1" value="${spec.start || Math.round(f * 2.5)}"></label>
            ${captionHtml('')}`;
        const slider = el.querySelector('input'), beams = el.querySelector('.lv-beams');
        const show = () => {
            const d = Number(slider.value), u = -d;
            const inverse = mirror ? 1 / focal - 1 / u : 1 / focal + 1 / u;
            const far = Math.abs(inverse) < 1e-9;
            const v = far ? null : 1 / inverse, m = far ? 0 : mirror ? -v / u : v / u;
            const ox = X + u * k, top = Y - high;
            const real = !far && (mirror ? v < 0 : v > 0);
            const ix = far ? 0 : X + v * k, iy = far ? 0 : Y - m * high;
            // Two rays from the top of the object: one parallel to the axis, one aimed at the centre. Both head for the image
            let out = arrow(ox, Y, top, 'lv-object');
            [top, Y].forEach(hit => {
                out += line(ox, top, X, hit, 'lv-beam-in');
                const away = mirror ? -1 : 1;
                let dx, dy;
                if (far) { dx = away; dy = mirror ? (hit === top ? high / f / k : (Y - top) / (X - ox)) : (hit === top ? high / f / k : (Y - top) / (X - ox)); }
                else { dx = (ix - X) * (real ? 1 : -1); dy = (iy - hit) * (real ? 1 : -1); const s = Math.abs(dx) || 1; dy /= s; dx = Math.sign(dx) || away; }
                const reach = away > 0 ? W - X : X;
                out += line(X, hit, X + dx * reach, hit + dy * reach, 'lv-beam-out');
                if (!far && !real) out += line(X, hit, ix, iy, 'lv-beam-back');
            });
            if (!far) out += arrow(ix, Y, iy, real ? 'lv-image' : 'lv-image back');
            beams.innerHTML = out;
            const size = Math.abs(m), how = size > 1.04 ? 'bigger than the object' : size < 0.96 ? 'smaller than the object' : 'the same size';
            const at = !far && Math.round(Math.abs(v) * 10) / 10;
            el.querySelector('.lv-days span').textContent = `Object ${d} cm away`;
            slider.setAttribute('aria-valuetext', `${d} centimetres`);
            const spot = !concave && mirror || concave && !mirror ? '' : d === f ? 'Object at F. ' : d === 2 * f ? `Object at ${mirror ? 'C' : '2F'}. ` : d < f ? 'Object closer than F. ' : d < 2 * f ? `Object between F and ${mirror ? 'C' : '2F'}. ` : `Object beyond ${mirror ? 'C' : '2F'}. `;
            say(el, far ? `${spot}The rays leave parallel, so the image is very far away (at infinity).`
                : `${spot}Image ${at} cm ${mirror ? (real ? 'in front of' : 'behind') + ' the mirror' : real ? 'on the other side' : 'on the same side'}: ${real ? 'real, upside down' : 'virtual, upright'}, ${how}.`);
        };
        slider.addEventListener('input', show);
        show();
    }

    // ---------- Circuits ----------
    const electrons = (path, n, amps) => amps ? Array.from({ length: n }, (_, i) =>
        `<circle class="lv-charge" r="4.5" style="offset-path:path('${path}');animation-duration:${Math.max(0.9, 9 / amps).toFixed(2)}s;animation-delay:-${(i / n * Math.max(0.9, 9 / amps)).toFixed(2)}s"></circle>`).join('') : '';
    const resistor = (x, y, name) => `<rect class="lv-resistor" x="${x - 34}" y="${y - 11}" width="68" height="22" rx="5"></rect><text x="${x}" y="${y}" dy="0.35em">${name}</text>`;
    // The long line is +, on the right, so the electrons leave from the left and go round clockwise
    const battery = (x, y, name) => `<rect class="lv-gap" x="${x - 9}" y="${y - 20}" width="18" height="40"></rect><path class="lv-wire" d="M${x - 7} ${y - 9} V${y + 9} M${x + 7} ${y - 18} V${y + 18}"></path><text x="${x}" y="${y + 34}">${name}</text>`;
    const tidy = n => String(Math.round(n * 100) / 100);

    function circuit(el, spec) {
        if (spec.mode === 'join') {
            const [a, b, volts] = [spec.a || 6, spec.b || 3, spec.volts || 6];
            el.innerHTML = `<svg class="lv-circuit" viewBox="0 0 420 200" role="img" aria-label="Two resistors and a battery"></svg>
                ${modes([['series', 'In series'], ['parallel', 'In parallel']], 'How they are joined')}${captionHtml('')}`;
            const show = how => {
                const svg = el.querySelector('svg');
                if (how === 'series') {
                    const amps = volts / (a + b), path = 'M50 40 H370 V160 H50 Z';
                    svg.innerHTML = `<path class="lv-wire" d="${path}"></path>${electrons(path, 14, amps * 2)}${resistor(140, 40, `${a} Ω`)}${resistor(280, 40, `${b} Ω`)}${battery(210, 160, `${volts} V`)}`;
                    say(el, `One path, so the resistances add: ${a} + ${b} = ${a + b} Ω. The same ${tidy(amps)} A flows through both.`);
                } else {
                    const r = 1 / (1 / a + 1 / b), one = 'M50 30 H370 V165 H50 Z', two = 'M50 90 H370 V165 H50 Z';
                    svg.innerHTML = `<path class="lv-wire" d="${one} M50 90 H370"></path>${electrons(one, 9, volts / a * 2)}${electrons(two, 11, volts / b * 2)}${resistor(210, 30, `${a} Ω`)}${resistor(210, 90, `${b} Ω`)}${battery(210, 165, '')}<text x="250" y="184">${volts} V</text>`;
                    say(el, `Two paths, so it is easier to get through: only ${tidy(r)} Ω in all, less than either one. ${tidy(volts / a)} A and ${tidy(volts / b)} A flow, ${tidy(volts / r)} A altogether.`);
                }
            };
            onPick(el, show);
            pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick="series"]'));
            show('series');
            return;
        }
        const path = 'M50 40 H370 V160 H50 Z';
        el.innerHTML = `
            <svg class="lv-circuit" viewBox="0 0 420 200" role="img" aria-label="A battery, a bulb and a resistor">
                <path class="lv-wire" d="${path}"></path><g class="lv-charges"></g>
                <g class="lv-battery"></g><g class="lv-res"></g>
                <circle class="lv-glow2" cx="370" cy="100" r="34"></circle><circle class="lv-bulb2" cx="370" cy="100" r="18"></circle><path class="lv-wire" d="M358 88 L382 112 M382 88 L358 112"></path>
            </svg>
            <div class="lv-ph"><strong></strong></div>
            <div class="lv-sliders"><label><span></span><input type="range" min="0" max="12" step="1" value="6" data-of="v"></label><label><span></span><input type="range" min="1" max="12" step="1" value="3" data-of="r"></label></div>
            ${captionHtml('')}`;
        const [volts, ohms] = el.querySelectorAll('input'), names = el.querySelectorAll('.lv-sliders span');
        let before = null;
        const show = () => {
            const v = Number(volts.value), r = Number(ohms.value), i = v / r;
            names[0].textContent = `Voltage ${v} V`;
            names[1].textContent = `Resistance ${r} Ω`;
            el.querySelector('.lv-ph strong').textContent = `I = V ÷ R = ${tidy(i)} A`;
            el.querySelector('.lv-charges').innerHTML = electrons(path, 14, i);
            el.querySelector('.lv-battery').innerHTML = battery(210, 160, `${v} V`);
            el.querySelector('.lv-res').innerHTML = resistor(210, 40, `${r} Ω`);
            el.querySelector('.lv-glow2').style.opacity = Math.min(0.85, i * i * r / 40);
            say(el, !v ? 'No voltage, no push, so nothing flows.'
                : !before ? 'Slide them. The dots are electrons, and faster dots mean more current.'
                    : v !== before.v ? (v > before.v ? 'More voltage pushes harder, so the current goes up.' : 'Less voltage, so the current goes down.')
                        : r !== before.r ? (r > before.r ? 'More resistance is harder to get through, so the current goes down.' : 'Less resistance, so the current goes up.')
                            : el.querySelector('.lv-caption').textContent);
            before = { v, r };
        };
        el.addEventListener('input', show);
        show();
    }

    // ---------- Magnetic fields ----------
    const FIELDS = {
        magnet: {
            options: [['far', 'Whole field'], ['near', 'Near a pole'], ['two', 'Can lines cross?']],
            draw: how => {
                const loops = [26, 50, 78].map((h, i) => ['-', ''].map(s => `<path class="lv-fieldline" style="animation-duration:${1 + i * 0.5}s" d="M265 100 C${330 + i * 22} ${100 + (s ? -h : h) * 1.25} ${90 - i * 22} ${100 + (s ? -h : h) * 1.25} 155 100"></path>`).join('')).join('');
                return `${loops}<path class="lv-fieldline" d="M285 100 H410"></path><path class="lv-fieldline" d="M10 100 H135"></path>
                    <rect x="140" y="82" width="70" height="36" fill="#3B82D6"></rect><rect x="210" y="82" width="70" height="36" fill="#E5484D"></rect><text class="on" x="175" y="106">S</text><text class="on" x="245" y="106">N</text>
                    ${how === 'near' ? '<circle class="lv-ringed" cx="280" cy="100" r="30"></circle>' : ''}
                    ${how === 'two' ? '<g transform="translate(340 50)"><path class="lv-no" d="M-22 -22 L22 22 M22 -22 L-22 22"></path><text x="0" y="42">never</text></g>' : ''}`;
            },
            say: { far: 'Outside the magnet, field lines run from north to south. Inside, they run back from south to north, so every line is a closed loop.', near: 'The lines are packed closest at the poles. Closer lines mean a stronger field.', two: 'They never cross. If they did, a compass placed there would have to point two ways at once.' }
        },
        wire: {
            options: [['up', 'Current up'], ['down', 'Current down'], ['more', 'More current']],
            draw: how => {
                const n = how === 'more' ? 5 : 3;
                return `${Array.from({ length: n }, (_, i) => `<ellipse class="lv-fieldline ${how === 'down' ? '' : 'other'}" cx="210" cy="105" rx="${36 + i * (n === 5 ? 25 : 40)}" ry="${11 + i * (n === 5 ? 8 : 12)}"></ellipse>`).join('')}
                    <path class="lv-rod" d="M210 10 V190"></path><path class="lv-flowing ${how === 'down' ? 'other' : ''}" d="M210 190 V10"></path>
                    <text x="245" y="26">${how === 'down' ? 'I ↓' : 'I ↑'}</text>`;
            },
            say: { up: 'The field goes round the wire in circles. Point your right thumb along the current, and your fingers curl the way the field goes: anticlockwise seen from above.', down: 'Turn your thumb down and your fingers curl the other way. Reverse the current and the field reverses too.', more: 'More current makes a stronger field. It gets weaker as you move away from the wire.' }
        },
        coil: {
            options: [['off', 'Current off'], ['on', 'Current on'], ['core', 'Add a soft iron core']],
            draw: how => {
                const on = how !== 'off', n = how === 'core' ? 3 : 2;
                return `${on ? Array.from({ length: n }, (_, i) => [1, -1].map(s => `<path class="lv-fieldline" d="M320 100 C${390 + i * 14} ${100 + s * (70 + i * 22)} ${30 - i * 14} ${100 + s * (70 + i * 22)} 100 100"></path>`).join('')).join('') + [88, 100, 112].slice(0, n).map(y => `<path class="lv-fieldline" d="M100 ${y} H320"></path>`).join('') : ''}
                    ${how === 'core' ? '<rect x="105" y="82" width="210" height="36" rx="5" fill="#9AA5B4"></rect>' : ''}
                    ${Array.from({ length: 8 }, (_, i) => `<ellipse class="lv-turn" cx="${122 + i * 25}" cy="100" rx="9" ry="34"></ellipse>`).join('')}
                    ${on ? '<text x="84" y="104">S</text><text x="338" y="104">N</text>' : ''}`;
            },
            say: { off: 'A solenoid: a wire wound into a long coil. No current, no field.', on: 'The field looks just like a bar magnet\'s, with a north and a south end. Inside, the lines are straight and parallel, so the field is the same everywhere.', core: 'The soft iron becomes a strong magnet, but only while the current flows. This is an electromagnet.' }
        },
        force: {
            options: [['one', 'Current one way'], ['two', 'Reverse the current'], ['flip', 'Reverse the magnet'], ['off', 'No current']],
            draw: how => {
                const move = { one: 34, two: -34, flip: -34, off: 0 }[how], top = how === 'flip' ? 'S' : 'N';
                return `<rect x="120" y="8" width="180" height="34" rx="4" fill="${top === 'N' ? '#E5484D' : '#3B82D6'}"></rect><text class="on" x="210" y="31">${top}</text>
                    <rect x="120" y="158" width="180" height="34" rx="4" fill="${top === 'N' ? '#3B82D6' : '#E5484D'}"></rect><text class="on" x="210" y="181">${top === 'N' ? 'S' : 'N'}</text>
                    ${[150, 180, 240, 270].map(x => `<path class="lv-fieldline ${top === 'N' ? '' : 'other'}" d="M${x} 46 V154"></path>`).join('')}
                    <g class="lv-pushed" style="--push:${move * 2.2}px"><circle cx="210" cy="100" r="15"></circle><text class="dark" x="210" y="106">${how === 'off' ? '' : how === 'two' ? '⊗' : '⊙'}</text></g>
                    ${move ? `<path class="lv-pusharrow" d="M${210 + Math.sign(move) * 108} 100 h${Math.sign(move) * 40} m${-Math.sign(move) * 9} -7 l${Math.sign(move) * 9} 7 l${-Math.sign(move) * 9} 7"></path><text x="${210 + Math.sign(move) * 130}" y="126">force</text>` : ''}`;
            },
            say: { one: 'You are looking at the end of a wire between two poles. ⊙ means the current comes towards you. The wire is pushed sideways.', two: '⊗ means the current goes away from you. Now the push is the other way.', flip: 'Turning the magnet round reverses the push as well.', off: 'No current, no push. The magnet alone does nothing to the wire.' }
        }
    };

    function field(el, spec) {
        const f = FIELDS[spec.mode];
        el.innerHTML = `<svg class="lv-field" viewBox="0 0 420 200" role="img" aria-label="Magnetic field"></svg>${modes(f.options, 'Pick one')}${captionHtml('')}`;
        const show = how => {
            el.querySelector('svg').innerHTML = f.draw(how);
            say(el, f.say[how]);
        };
        onPick(el, show);
        const first = f.options[0][0];
        pick(el.querySelectorAll('[data-pick]'), el.querySelector(`[data-pick="${first}"]`));
        show(first);
    }

    // ---------- Genes ----------
    function genes(el, spec) {
        const { big, small, letter = 'T', colours = ['#8CCB5E', '#F2D479'] } = spec;
        const B = letter, s = letter.toLowerCase(), kinds = [B + B, B + s, s + s];
        const parents = [spec.first || B + B, spec.second || s + s];
        const looks = g => (g.includes(B) ? big : small);
        const chooser = (n, name) => `<div class="lv-parent" role="group" aria-label="${name}"><span>${name}</span>${kinds.map(g => `<button type="button" class="learn-mode" data-parent="${n}" data-gene="${g}">${g}</button>`).join('')}</div>`;
        el.innerHTML = `${chooser(0, 'Parent 1')}${chooser(1, 'Parent 2')}<div class="lv-square"></div>${captionHtml('')}`;
        const show = () => {
            el.querySelectorAll('[data-gene]').forEach(b => {
                const on = parents[b.dataset.parent] === b.dataset.gene;
                b.classList.toggle('active', on);
                b.setAttribute('aria-pressed', on);
            });
            const [p, q] = parents;
            const kids = [...q].map(b => [...p].map(a => [a, b].sort((x, y) => (x === B ? 0 : 1) - (y === B ? 0 : 1)).join('')));
            el.querySelector('.lv-square').innerHTML = `<i></i>${[...p].map(a => `<b>${a}</b>`).join('')}${[...q].map((b, r) => `<b>${b}</b>${kids[r].map((g, c) => `<span style="background:${colours[g.includes(B) ? 0 : 1]};animation-delay:${(r * 2 + c) * 120}ms"><strong>${g}</strong>${escape(looks(g))}</span>`).join('')}`).join('')}`;
            const all = kids.flat(), bigs = all.filter(g => g.includes(B)).length;
            say(el, bigs === 4 ? `All the children are ${big}${all.every(g => g === B + B) ? '' : `, but they ${all.every(g => g === B + s) ? 'all' : 'may'} carry a hidden ${s}`}.`
                : bigs === 0 ? `All the children are ${small}, because there is no ${B} to hide the ${s}.`
                    : bigs === 3 ? `3 ${big} to 1 ${small}. The hidden ${s} came back when two of them met.` : `Half are ${big} and half are ${small}.`);
        };
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-gene]');
            if (!b) return;
            parents[b.dataset.parent] = b.dataset.gene;
            show();
        });
        show();
    }

    // ---------- The eye ----------
    // Where the rays meet: 0 = on the retina, less = in front of it, more = behind it
    const EYES = {
        far: { label: 'Look far away', lens: 9, meet: 0, spread: 0, text: 'Far things: the ciliary muscles relax and the lens gets thin. The image falls on the retina.' },
        near: { label: 'Look at a book', lens: 17, meet: 0, spread: 1, text: 'Near things: the ciliary muscles tighten and the lens gets thicker. That is accommodation.' },
        myopia: { label: 'Short sight', lens: 14, meet: -42, spread: 0, text: 'Myopia: far things blur, because the rays meet in front of the retina.' },
        myopiaFixed: { label: 'Add a concave lens', lens: 14, meet: 0, spread: 0, glass: 'concave', text: 'A concave lens spreads the rays a little first, so they now meet on the retina.' },
        hyper: { label: 'Long sight', lens: 9, meet: 46, spread: 1, text: 'Hypermetropia: near things blur, because the rays would meet behind the retina.' },
        hyperFixed: { label: 'Add a convex lens', lens: 9, meet: 0, spread: 1, glass: 'convex', text: 'A convex lens starts bending the rays in early, so they now meet on the retina.' }
    };

    function eye(el, spec) {
        const names = spec.show || ['far', 'near'];
        const R = 383, L = 252; // retina and lens, left to right
        el.innerHTML = `<svg class="lv-eye" viewBox="0 0 450 200" role="img" aria-label="Rays going into an eye"></svg>${modes(names.map(n => [n, EYES[n].label]), 'Pick one')}${captionHtml('')}`;
        const show = name => {
            const o = EYES[name], meet = R + o.meet;
            const ray = side => {
                const y0 = 100 + side * (o.spread ? 4 : 30), start = o.spread ? 40 : 0, atGlass = 100 + side * (o.spread ? 24 : 30), g = 170, atLens = 100 + side * (o.glass === 'concave' ? 36 : 30);
                const end = o.meet < 0 ? R : meet, yEnd = o.meet < 0 ? 100 - side * 30 * (R - meet) / (meet - L) : 100;
                return `<path class="lv-beam-in" d="M${start} ${y0} L${g} ${atGlass} L${L} ${atLens} L${Math.min(end, R)} ${(o.meet > 0 ? 100 + side * 30 * o.meet / (meet - L) : yEnd).toFixed(1)}"></path>${o.meet > 0 ? line(R, 100 + side * 30 * o.meet / (meet - L), meet, 100, 'lv-beam-back') : ''}`;
            };
            el.querySelector('svg').innerHTML = `
                <path class="lv-ball" d="M248 56 A76 76 0 1 1 248 144 Q226 100 248 56 Z"></path>
                <path class="lv-retina" d="M367 50 A76 76 0 0 1 367 150"></path><text x="412" y="50">retina</text>
                <ellipse class="lv-lens" cx="${L}" cy="100" rx="${o.lens}" ry="36"></ellipse><text x="262" y="186">lens</text>
                ${o.glass === 'concave' ? '<path class="lv-lens" d="M160 54 H180 Q168 100 180 146 H160 Q172 100 160 54 Z"></path>' : o.glass ? '<path class="lv-lens" d="M170 52 Q188 100 170 148 Q152 100 170 52 Z"></path>' : ''}
                ${o.spread ? '<circle cx="36" cy="100" r="6" class="lv-spot"></circle>' : ''}${ray(-1)}${ray(1)}
                <circle class="lv-spot${o.meet ? ' blur' : ''}" cx="${o.meet ? R : meet}" cy="100" r="${o.meet ? 13 : 5}"></circle>`;
            say(el, o.text);
        };
        onPick(el, show);
        pick(el.querySelectorAll('[data-pick]'), el.querySelector(`[data-pick="${names[0]}"]`));
        show(names[0]);
    }

    // ---------- Splitting white light ----------
    const RAINBOW = ['#E5484D', '#F58A2E', '#FFD84D', '#4FB83A', '#3FA7E0', '#4B63CF', '#8A4BD0'];

    function prism(el) {
        el.innerHTML = `<svg class="lv-prism" viewBox="0 0 480 200" role="img" aria-label="Light going through a prism"></svg>${modes([['one', 'One prism'], ['two', 'Add a second, upside down']], 'Pick one')}${captionHtml('')}`;
        const show = how => {
            const two = how === 'two', lean = 64 / 116; // how far each face leans, sideways per step down
            const fan = RAINBOW.map((c, i) => {
                const t = i / 6, y1 = 98 + t * 8, x1 = 140 + (y1 - 40) * lean, fall = two ? 0.12 + t * 0.14 : 0.09 + t * 0.24;
                const x2 = two ? (220 + (y1 - fall * x1 - 48) * lean) / (1 - fall * lean) : 400; // where it meets the next prism
                return `<path class="lv-colour" style="stroke:${c};animation-delay:${i * 90}ms" d="M103 99 L${x1.toFixed(1)} ${y1.toFixed(1)} L${x2.toFixed(1)} ${(y1 + fall * (x2 - x1)).toFixed(1)}${two ? ' L313 112' : ''}"></path>`;
            }).join('');
            el.querySelector('svg').innerHTML = `
                <path class="lv-lens" d="M140 40 L204 156 H76 Z"></path>${two ? '<path class="lv-lens" d="M284 164 L220 48 H348 Z"></path>' : ''}
                <path class="lv-white" d="M0 132 L103 99"></path>${fan}${two ? '<path class="lv-white" d="M313 112 L460 65"></path>' : '<text x="424" y="122">red</text><text x="432" y="187">violet</text>'}`;
            say(el, two ? 'The upside-down prism bends every colour back, and they join into white light again. Newton did this to show that white light holds all the colours.'
                : 'Each colour bends by a different amount. Red bends least and violet bends most, so white light spreads out. This is dispersion.');
        };
        onPick(el, show);
        pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick="one"]'));
        show('one');
    }

    // ---------- Light meeting a surface ----------
    // mode 'reflect': a flat mirror. mode 'refract': air, water, glass and diamond
    function bend(el, spec) {
        const media = [['Air to water', 1, 1.33], ['Air to glass', 1, 1.52], ['Air to diamond', 1, 2.42], ['Glass to air', 1.52, 1]];
        const mirror = spec.mode === 'reflect';
        let now = media[1];
        el.innerHTML = `<svg class="lv-rays" viewBox="0 0 420 200" role="img" aria-label="A ray meeting a surface"></svg>
            <label class="lv-days"><span></span><input type="range" min="0" max="${mirror ? 80 : 75}" step="1" value="40"></label>
            ${mirror ? '' : modes(media.map(([name], i) => [i, name]), 'What it goes through')}${captionHtml('')}`;
        const slider = el.querySelector('input'), rad = d => d * Math.PI / 180;
        const show = () => {
            const [, n1, n2] = now, i = Math.min(Number(slider.value), mirror ? 80 : n1 > n2 ? 40 : 75);
            slider.value = i;
            const r = mirror ? i : Math.round(Math.asin(Math.sin(rad(i)) * n1 / n2) / Math.PI * 180), L = 78, x = 210, y = mirror ? 150 : 100, long = mirror ? 112 : L;
            const from = [x - Math.sin(rad(i)) * long, y - Math.cos(rad(i)) * long], to = [x + Math.sin(rad(r)) * long, mirror ? y - Math.cos(rad(r)) * long : y + Math.cos(rad(r)) * long];
            // The angle between a ray and the normal: a small arc, and its size written past the end of the ray
            const corner = (deg, side, down) => {
                const at = far => [x + side * Math.sin(rad(deg)) * far, y + down * Math.cos(rad(deg)) * far], [ax, ay] = at(30), [tx, ty] = at(long + 13);
                return `<path class="lv-arc" d="M${x} ${y + down * 30} A30 30 0 0 ${side === down ? 0 : 1} ${ax.toFixed(1)} ${ay.toFixed(1)}"></path><text x="${(tx + side * 10).toFixed(1)}" y="${(ty + 4).toFixed(1)}">${deg}°</text>`;
            };
            el.querySelector('svg').innerHTML = `
                ${mirror ? `<path class="lv-glass" d="M60 ${y} H360"></path><path class="lv-axis" d="M70 ${y} l-10 12 M110 ${y} l-10 12 M150 ${y} l-10 12 M190 ${y} l-10 12 M230 ${y} l-10 12 M270 ${y} l-10 12 M310 ${y} l-10 12 M350 ${y} l-10 12"></path>`
                    : `<rect x="0" y="${n1 > n2 ? 0 : 100}" width="420" height="100" class="lv-medium"></rect><path class="lv-axis" d="M0 100 H420"></path>`}
                <path class="lv-normal" d="M${x} 8 V${mirror ? y : 192}"></path><text x="${mirror ? x : x + 26}" y="${mirror ? 182 : 18}">normal</text>
                ${line(...from, x, y, 'lv-beam-in')}${line(x, y, ...to, 'lv-beam-out')}
                ${mirror ? '' : line(x, y, x + Math.sin(rad(i)) * L, y + Math.cos(rad(i)) * L, 'lv-beam-back')}
                ${i ? corner(i, -1, -1) + corner(r, 1, mirror ? -1 : 1) : ''}`;
            el.querySelector('.lv-days span').textContent = `Angle of incidence ${i}°`;
            say(el, i === 0 ? (mirror ? 'Straight at the mirror, so it comes straight back.' : 'Straight along the normal: it slows down or speeds up, but doesn\'t bend.')
                : mirror ? `It leaves at ${r}°, exactly the same angle, on the other side of the normal.`
                    : r < i ? `It slows down and bends towards the normal: ${i}° becomes ${r}°. The dotted line is where it would have gone.` : `It speeds up and bends away from the normal: ${i}° becomes ${r}°.`);
        };
        slider.addEventListener('input', show);
        if (!mirror) {
            onPick(el, n => { now = media[n]; show(); });
            pick(el.querySelectorAll('[data-pick]'), el.querySelector('[data-pick="1"]'));
        }
        show();
    }

    Object.entries({ rays, bend, circuit, field, genes, eye, prism }).forEach(([name, draw]) => window.LearnVisuals.add(name, draw));
})();
