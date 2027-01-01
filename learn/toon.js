// Drawn cartoons for the videos (video.js): people and animals with faces, places, weather and speech bubbles.
//   const stage = LearnToon.stage(element, cast)
//   stage.show({ at: 'field', sky: 'rain', lencho: '30 sad pray', things: [['letter', 60, 300, 1]] })
//   stage.say('lencho', 'words')   a speech bubble, and their mouth moves     stage.quiet()
//   LearnToon.direct(text, before)  picks a place and people for a line by itself (Social Science)
//   LearnToon.still(shot, cast)     one drawing that doesn't move, for a chapter's cover
// A person's words: a number (how far across, 0 to 100), a mood, a pose, left or right, small or big, in-left or in-right
// (walks in from that side), off (leaves), y=-100 (higher up), size=1.4
(function () {
    'use strict';

    const kit = window.LearnVisuals.kit;
    const { escape, rich } = kit;
    const INK = '#2A2730';

    // ---------- Colours ----------
    // The drawings are written in plain bright colours and calmed down here, so every place, thing and person matches
    const full = c => (/^#[0-9a-f]{3}$/i.test(c) ? `#${[...c.slice(1)].map(x => x + x).join('')}` : c);
    const rgb = c => [1, 3, 5].map(i => parseInt(full(c).slice(i, i + 2), 16));
    const hex = a => `#${a.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('')}`;
    const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
    const light = c => { const [r, g, b] = rgb(c); return (r * 0.3 + g * 0.59 + b * 0.11) / 255; };
    const dim = (c, t = 0.25) => mix(c, '#1A1420', t);
    const calm = (c, keep = 0.6) => { // less colour, a little warmer and darker
        const g = light(c) * 255, soft = rgb(c).map(v => g + (v - g) * keep);
        return mix(hex(soft), '#6B5D50', light(c) > 0.9 ? 0.05 : 0.13);
    };
    const calmed = new Map();
    const toned = s => s.replace(/#(?:[0-9a-f]{6}|fff)(?![0-9a-z])/gi, c => { if (!calmed.has(c)) calmed.set(c, calm(c)); return calmed.get(c); });

    // ---------- Places ----------
    // On an 800 x 450 board. People stand at y = 412
    const box = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}></rect>`;
    const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}></circle>`;
    const oval = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}></ellipse>`;
    const path = (d, fill = 'none', more = '') => `<path d="${d}" fill="${fill}" ${more}></path>`;
    const line = (d, colour, width = 4, more = '') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}></path>`;
    const put = (x, y, s, inside, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${inside}</g></g>`;
    const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
    // Light and shadow. stops: [[how far, colour, how strong], ...]
    let washes = 0;
    const fade = (kind, where, stops, draw) => { const id = `tn-wash-${++washes}`; return `<${kind} id="${id}" ${where}>${stops.map(([at, c, o]) => `<stop offset="${at}" stop-color="${c}" stop-opacity="${o}"></stop>`).join('')}</${kind}>${draw(`url(#${id})`)}`; };
    const wash = (x, y, w, h, stops, across) => fade('linearGradient', across ? 'x1="0" y1="0" x2="1" y2="0"' : 'x1="0" y1="0" x2="0" y2="1"', stops, f => box(x, y, w, h, f));
    const glow = (x, y, r, c, strong = 0.6) => fade('radialGradient', '', [[0, c, strong], [0.35, c, strong * 0.45], [1, c, 0]], f => dot(x, y, r, f));

    const air = (a = '#9BDCFF', b = '#D9F3FF') => box(-400, -400, 1600, 900, b) + wash(-400, -60, 1600, 400, [[0, a, 1], [0.55, a, 0.55], [1, b, 0]]) + box(-400, -400, 1600, 341, a);
    const sun = (x = 690, y = 70) => `<g class="tn-sun">${glow(x, y, 230, '#FFE9B0', 0.85)}</g>${dot(x, y, 25, '#FFF4D2')}`;
    const cloud = (x, y, s = 1, c = '#fff') => put(x, y, s, path('M-92 12 C-84 2 -66 4 -56 -4 C-46 -18 -24 -16 -16 -8 C-6 -24 24 -24 32 -8 C46 -14 62 -8 66 0 C78 0 90 4 96 12 C60 17 -56 17 -92 12Z', c, 'opacity=".82"') + path('M-92 12 C-50 6 50 7 96 12 C60 18 -56 18 -92 12Z', '#7D8796', 'opacity=".22"'), 'tn-cloud');
    const hills = (c1, c2, y = 300) => path(`M-400 ${y + 20} C-260 ${y - 30} -120 ${y - 6} 10 ${y - 30} S230 ${y + 6} 370 ${y - 20} S640 ${y - 58} 800 ${y - 22} S1080 ${y + 4} 1200 ${y - 10} V900 H-400Z`, c1, 'opacity=".72"')
        + path(`M-400 ${y + 40} C-220 ${y + 4} -60 ${y + 30} 90 ${y + 10} S360 ${y + 34} 520 ${y + 12} S780 ${y - 6} 920 ${y + 16} S1120 ${y + 30} 1200 ${y + 20} V900 H-400Z`, c2)
        + (rgb(c2)[1] <= rgb(c2)[0] ? '' : line(many(46, i => `M${-30 + i * 19} ${y + 27 + Math.sin(i * 0.45) * 7} v-${4 + (i * 7) % 8}`), '#4E6B45', 9, 'opacity=".55"'));
    const ground = (c, y = 340, d = '') => box(-400, y, 1600, 600, c) + (d ? box(-400, y, 1600, 7, d) : '') + wash(-400, y, 1600, 130, [[0, '#FFF2D8', 0.16], [0.3, '#000000', 0], [1, '#000000', 0.34]]);
    const LEAVES = 'M-46 -76 C-62 -92 -50 -116 -32 -116 C-30 -140 2 -150 16 -132 C38 -138 56 -114 44 -98 C58 -84 42 -62 24 -68 C12 -54 -10 -56 -18 -66 C-32 -56 -48 -62 -46 -76Z';
    const tree = (x, y, s = 1, c = '#4FAE5B') => put(x, y, s, path('M-7 2 C-4 -24 -5 -44 -9 -70 H9 C5 -44 5 -24 9 2Z', '#7A5A45') + line('M0 -48 L-18 -74 M1 -56 L18 -80', '#7A5A45', 5) + `<g class="tn-sway">${path(LEAVES, c)}${path('M-46 -76 C-34 -70 -22 -76 -14 -70 C2 -62 22 -74 44 -84 C52 -72 40 -62 24 -68 C12 -54 -10 -56 -18 -66 C-32 -56 -48 -62 -46 -76Z', '#000000', 'opacity=".2"')}${path('M-26 -112 C-22 -132 2 -140 12 -126 C4 -124 -8 -120 -12 -108 C-18 -112 -22 -112 -26 -112Z M20 -122 C34 -124 46 -110 38 -100 C34 -108 28 -114 20 -122Z', '#fff', 'opacity=".16"')}</g>`);
    const pine = (x, y, s = 1, c = '#2F7D5B') => put(x, y, s, box(-4, -22, 8, 24, '#6E4E3C') + path('M0 -152 C4 -136 12 -126 20 -116 L10 -118 C16 -102 26 -92 34 -82 L18 -86 C26 -66 36 -54 46 -44 L26 -50 C32 -34 40 -24 50 -14 H-50 C-40 -24 -32 -34 -26 -50 L-46 -44 C-36 -54 -26 -66 -18 -86 L-34 -82 C-26 -92 -16 -102 -10 -118 L-20 -116 C-12 -126 -4 -136 0 -152Z', c) + path('M0 -152 C-4 -136 -12 -126 -20 -116 L-10 -118 C-16 -102 -26 -92 -34 -82 L-18 -86 C-26 -66 -36 -54 -46 -44 L-26 -50 C-32 -34 -40 -24 -50 -14 H0Z', '#000000', 'opacity=".16"'));
    const palm = (x, y, s = 1) => put(x, y, s, path('M-5 2 Q6 -60 0 -122 L8 -122 Q18 -60 7 2Z', '#8A6A4C') + `<g class="tn-sway">${['M4 -120 Q-34 -150 -72 -104 Q-36 -128 4 -112Z', 'M4 -120 Q46 -152 80 -106 Q44 -130 4 -112Z', 'M4 -120 Q-24 -172 -66 -162 Q-28 -152 2 -114Z', 'M4 -120 Q34 -174 72 -162 Q38 -152 6 -114Z', 'M4 -120 Q0 -96 -32 -76 Q-14 -106 4 -116Z', 'M4 -120 Q16 -96 44 -78 Q24 -106 6 -116Z'].map((d, i) => path(d, i % 2 ? '#3F8A55' : '#347548')).join('')}</g>`);
    const windowOf = (x, y, w = 24, h = 26, c = '#BDE7FF') => box(x - 2, y - 2, w + 4, h + 4, '#FFF8EA', 1, 'opacity=".55"') + box(x, y, w, h, c, 1) + path(`M${x} ${y + h} L${x} ${y} H${x + w}Z`, '#000000', 'opacity=".14"') + line(`M${x + w / 2} ${y} v${h}`, '#FFF8EA', 1.5);
    const house = (x, y, s = 1, wall = '#FFE3B8', roof = '#D9694B') => put(x, y, s, box(-60, -80, 120, 80, wall) + box(18, -80, 42, 80, '#000000', 0, 'opacity=".12"') + path('M-74 -76 L-22 -128 H42 L74 -76Z', roof) + path('M-74 -76 H74 L71 -82 H-68Z', '#000000', 'opacity=".28"') + line('M-52 -92 H60 M-40 -104 H52 M-28 -116 H46', '#000000', 1.5, 'opacity=".16"') + box(30, -140, 12, 26, roof) + box(-13, -46, 24, 46, '#6E4A36') + windowOf(-48, -58, 22, 24) + windowOf(28, -58, 22, 24));
    const hut = (x, y, s = 1) => put(x, y, s, box(-52, -62, 104, 62, '#D0A070') + box(16, -62, 36, 62, '#000000', 0, 'opacity=".13"') + path('M-76 -52 C-54 -84 -30 -122 0 -128 C30 -122 54 -84 76 -52 C40 -60 -40 -60 -76 -52Z', '#B08A4C') + line('M-56 -62 L-20 -112 M-34 -62 L-10 -118 M-10 -62 L-2 -122 M14 -62 L6 -122 M36 -62 L14 -116 M58 -60 L24 -108', '#7E5F30', 2, 'opacity=".55"') + box(-14, -44, 26, 44, '#4E3426') + windowOf(24, -42, 16, 14, '#5B4A3C'));
    const block = (x, y, w, h, c) => box(x, y - h, w, h, c) + box(x + w * 0.72, y - h, w * 0.28, h, '#000000', 0, 'opacity=".1"') + box(x - 4, y - h - 5, w + 8, 9, c) + box(x - 4, y - h + 3, w + 8, 3, '#000000', 0, 'opacity=".22"') + many(Math.floor(h / 38), r => many(Math.floor(w / 28), i => box(x + 9 + i * 28, y - h + 15 + r * 36, 12, 19, (r * 3 + i) % 4 ? '#5F7386' : '#F3DFA8') + box(x + 8 + i * 28, y - h + 34 + r * 36, 14, 2.5, '#FFF8EA', 0, 'opacity=".5"')));
    const crops = (y, c = '#F2C14E', stem = '#8BA63A') => many(5, r => { // one drawing for each row, so it's light to move
        const at = many(64, i => { const x = -60 + i * 15 + (r * 7) % 15, h = 30 + (i * 13 + r * 5) % 12; return `M${x} ${y + r * 21} q3 -${h / 2} ${(i % 3) - 1} -${h} `; });
        const ears = many(64, i => { const x = -60 + i * 15 + (r * 7) % 15, h = 30 + (i * 13 + r * 5) % 12; return `M${x + (i % 3) - 1} ${y + r * 21 - h} l${(i % 3) - 1} -11 `; });
        return `<g class="tn-blow" style="animation-delay:-${r * 0.7}s">${line(at, stem, 2.4)}${line(ears, c, 5)}</g>`;
    });
    const flag = (x, y, c = '#E5484D', s = 1) => put(x, y, s, line('M0 0 V-120', '#7A5A44', 4) + `<g class="tn-flag">${path('M2 -118 q22 -10 42 0 t42 0 v44 q-20 10 -42 0 t-42 0z', c)}${path('M2 -118 q22 -10 42 0 v44 q-20 -10 -42 0z', '#000000', 'opacity=".1"')}</g>`);
    const dome = (x, y, s, c) => put(x, y, s, box(-150, -84, 300, 84, c) + many(9, i => box(-138 + i * 32, -74, 12, 74, '#FFF8EA', 0, 'opacity=".8"') + box(-130 + i * 32, -74, 4, 74, '#000000', 0, 'opacity=".16"')) + box(-164, -98, 328, 16, '#FFF8EA') + box(-164, -84, 328, 4, '#000000', 0, 'opacity=".2"') + path('M-62 -98 Q-62 -176 0 -182 Q62 -176 62 -98Z', c) + path('M12 -181 Q62 -172 62 -98 H24 Q34 -150 12 -181Z', '#000000', 'opacity=".14"') + box(-4, -206, 8, 28, '#FFF8EA') + box(-170, -8, 340, 12, '#EADFC8'));
    const wave = (y, c, slow = '') => `<g class="tn-wave ${slow}">${path(`M-500 ${y} ${'q 30 -12 60 0 t 60 0 '.repeat(15)} V900 H-500Z`, c)}${line(`M-500 ${y + 1} ${'q 30 -12 60 0 t 60 0 '.repeat(15)}`, '#EAF6FF', 2, 'opacity=".4"')}</g>`;
    const ship = (x, y, s = 1) => put(x, y, s, path('M-110 -28 C-60 -18 60 -18 116 -34 L88 26 H-78Z', '#6E4331') + line('M-98 -14 C-50 -6 50 -6 106 -18 M-90 2 C-50 8 50 8 98 0', '#4A2C20', 2) + line('M-30 -24 V-172 M46 -24 V-142 M-66 -140 H6 M14 -116 H80', '#5A3C2A', 5) + path('M-64 -138 H4 Q16 -100 2 -52 H-62 Q-46 -100 -64 -138Z', '#F4EAD2') + path('M16 -114 H78 Q88 -84 76 -46 H16 Q28 -82 16 -114Z', '#E9DCBE') + path('M-34 -138 H4 Q16 -100 2 -52 H-34 Q-20 -96 -34 -138Z', '#000000', 'opacity=".08"') + path('M-30 -188 l28 8 l-28 8z', '#C4443C'), 'tn-bob');
    const smoke = (x, y, c = '#8C93A3') => many(4, i => dot(x, y, 15, c, `class="tn-smoke" style="animation-delay:-${i * 0.9}s"`));
    const gear = (x, y, r, c) => `<g transform="translate(${x} ${y})"><g class="tn-spin">${many(12, i => box(-r * 0.12, -r * 1.16, r * 0.24, r * 0.4, c, 1, `transform="rotate(${i * 30})"`))}${dot(0, 0, r, c)}${dot(0, 0, r * 0.78, 'none', 'stroke="#000000" stroke-width="2" opacity=".25"')}${dot(0, 0, r * 0.3, '#2A2730')}</g></g>`;
    const inside = (wall, floor, trim = '#fff') => box(-400, -400, 1600, 900, wall) + wash(-400, -400, 1600, 726, [[0, '#FFF2D8', 0.2], [0.45, '#FFF2D8', 0.06], [1, '#000000', 0.26]], true) + wash(-400, -230, 1600, 380, [[0, '#000000', 0.34], [1, '#000000', 0]])
        + box(-400, 326, 1600, 600, floor) + line(many(13, i => `M${400 + (i - 6) * 84} 330 L${400 + (i - 6) * 190} 470 `), '#000000', 1.6, 'opacity=".14"') + wash(-400, 326, 1600, 130, [[0, '#000000', 0.2], [0.25, '#000000', 0.02], [1, '#000000', 0.3]]) + box(-400, 312, 1600, 15, trim, 0, 'opacity=".4"') + box(-400, 326, 1600, 2, '#000000', 0, 'opacity=".3"');
    const frame = (x, y, w, h, c = '#BDE7FF', inner = '') => box(x - 5, y - 2, w + 14, h + 12, '#000000', 1, 'opacity=".18"') + box(x - 7, y - 7, w + 14, h + 14, '#7A5440', 1) + box(x, y, w, h, c) + inner;
    let late = false; // windows show the night when the scene's sky is 'dark' or 'late' ('late' leaves the lights on)
    const pane = (x, y) => frame(x, y, 110, 100, late ? '#2B3566' : '#C4E2F2', (late ? dot(x + 84, y + 24, 10, '#FFF2C2') + dot(x + 20, y + 20, 1.5, '#fff') + dot(x + 38, y + 34, 1.5, '#fff') + dot(x + 66, y + 14, 1.5, '#fff') : '')
        + path(`M${x} ${y + 100} V${y + 74} C${x + 24} ${y + 62} ${x + 44} ${y + 78} ${x + 66} ${y + 68} S${x + 98} ${y + 66} ${x + 110} ${y + 72} V${y + 100}Z`, late ? '#34465A' : '#8FB08A') + box(x + 53, y, 4, 100, '#7A5440') + box(x, y + 48, 110, 4, '#7A5440') + box(x - 11, y + 104, 132, 7, '#8E6650'))
        + path(`M${x} ${y} H${x + 110} L${x + 330} 450 H${x + 130}Z`, late ? '#8FA5D8' : '#FFEFC4', `opacity="${late ? 0.06 : 0.13}"`);
    const table = (x, y, w, c = '#A9734F') => box(x - w / 2, y, w, 10, c, 1) + box(x - w / 2, y + 9, w, 4, '#000000', 0, 'opacity=".3"') + box(x - w / 2 + 12, y + 13, 9, 68, '#6E4836') + box(x + w / 2 - 21, y + 13, 9, 68, '#6E4836');
    const shelf = (x, y, w, rows = 3) => box(x, y, w, rows * 54 + 8, '#7E5440', 1) + many(rows, r => box(x + 7, y + 7 + r * 54, w - 14, 46, '#4A3026') + many(Math.floor((w - 20) / 11), i => box(x + 11 + i * 11, y + 14 + r * 54 + (i * 7 + r * 5) % 13, 9, 39 - (i * 7 + r * 5) % 13, ['#A4483F', '#4E6E96', '#C4A05A', '#5B8570', '#7A6490', '#8E7A62'][(i * 5 + r * 2) % 6])) + box(x + 7, y + 53 + r * 54, w - 14, 3, '#000000', 0, 'opacity=".3"'));
    const lamp = (x, y = 0) => line(`M${x} -400 V${y + 46}`, INK, 2) + path(`M${x - 24} ${y + 68} C${x - 20} ${y + 50} ${x - 8} ${y + 44} ${x} ${y + 44} S${x + 20} ${y + 50} ${x + 24} ${y + 68}Z`, '#4A5058') + oval(x, y + 68, 20, 3, '#FFF1C4') + glow(x, y + 78, 190, '#FFE6B0', 0.36);
    const bars = many(15, i => box(-10 + i * 58, -400, 6, 760, '#454B57') + box(-9 + i * 58, -400, 1.5, 760, '#fff', 0, 'opacity=".25"'));
    const engine = put(520, 372, 1.05, box(-300, -92, 130, 76, '#5B7A6C', 2) + box(-160, -92, 130, 76, '#A98A5B', 2) + many(6, i => windowOf(-288 + i * 40 + (i > 2 ? 20 : 0), -78, 26, 26)) + box(-300, -24, 270, 6, '#000000', 0, 'opacity=".22"') + box(-20, -74, 128, 56, '#3E3A42', 3) + box(-20, -62, 128, 4, '#A4483F') + box(-20, -120, 50, 96, '#4E4650', 2) + box(-26, -126, 64, 8, '#2F2B33', 2) + windowOf(-8, -108, 26, 26) + box(78, -106, 16, 34, INK, 1) + box(74, -110, 24, 6, INK) + oval(52, -76, 12, 9, '#8A7448') + path('M108 -40 l26 26 h-26z', INK) + many(8, i => dot(-282 + i * 55, -10, 15, INK) + dot(-282 + i * 55, -10, 11, '#6B6F78') + dot(-282 + i * 55, -10, 4, INK)) + smoke(86, -118), 'tn-chug');

    const PLACES = {
        field: () => air() + sun() + cloud(150, 80) + cloud(430, 56, 0.8) + hills('#A8DB8F', '#8FCF7C') + house(610, 336, 0.7) + tree(700, 340, 0.8) + ground('#A8763E', 336) + crops(366),
        green: () => air() + sun(120, 74) + cloud(380, 70) + cloud(610, 104, 0.8) + hills('#A8DB8F', '#8FCF7C') + tree(90, 344, 1) + tree(720, 346, 1.15) + ground('#8BCB6B', 336, '#A5DB87'),
        village: () => air() + sun() + cloud(260, 70) + hills('#B5DE97', '#9BD184') + hut(130, 344, 1.05) + hut(330, 332, 0.75) + tree(450, 340, 0.95) + hut(660, 346, 1.15) + ground('#D9B77A', 338, '#E6C88F'),
        town: () => air('#A5DBFF') + cloud(170, 60) + cloud(560, 44, 0.8) + block(20, 344, 110, 200, '#F0A38B') + block(150, 344, 96, 260, '#8FB8F0') + block(270, 344, 130, 170, '#FFD48A') + block(424, 344, 100, 232, '#A9D9B0') + block(546, 344, 124, 186, '#D3B4EE') + block(690, 344, 110, 250, '#F5B7C5') + ground('#8D94A3', 342) + box(-400, 342, 1600, 16, '#C9CEDA') + many(8, i => box(20 + i * 104, 424, 56, 6, '#fff', 3)),
        market: () => air('#A5DBFF') + block(300, 330, 100, 170, '#F2D2A9') + block(420, 330, 120, 140, '#E9BFA0') + ground('#D9B77A', 336) + [[110, '#E5484D'], [660, '#3D8BE5']].map(([x, c]) => box(x - 90, 190, 8, 170, '#8A5A3C') + box(x + 82, 190, 8, 170, '#8A5A3C') + many(6, i => path(`M${x - 102 + i * 34} 168 h34 v34 a17 14 0 0 1 -34 0z`, i % 2 ? '#fff' : c)) + box(x - 94, 296, 188, 66, '#B9774A', 5) + many(9, i => dot(x - 76 + i * 19, 290 - (i % 2) * 8, 12, ['#FF7A59', '#FFD23F', '#6CC36A'][i % 3]))).join(''),
        factory: () => air('#C6D3E0', '#E7EDF3') + box(80, 172, 640, 172, '#B96A52', 3) + many(5, i => path(`M${80 + i * 128} 174 v-54 l128 54z`, '#8F4E3B')) + many(9, i => windowOf(106 + i * 68, 214, 38, 42, '#FFE58A')) + box(150, 50, 40, 124, '#7E4535', 3) + box(560, 36, 40, 138, '#7E4535', 3) + smoke(170, 40) + smoke(580, 26) + box(360, 266, 86, 78, '#5E3327', 4) + ground('#9AA1AE', 342, '#B4BAC6'),
        works: () => inside('#D5DCE6', '#A9B0BD') + gear(150, 140, 60, '#F0A03C') + gear(254, 206, 40, '#5B8DEF') + gear(660, 130, 54, '#3DB88B') + box(330, 90, 190, 110, '#9BC8E8', 6) + line('M425 90 V200 M330 145 H520', '#fff', 7) + box(-20, 306, 840, 24, '#59616F', 6) + `<g class="tn-belt">${many(9, i => box(-90 + i * 110, 266, 46, 40, ['#E9B872', '#D99A55'][i % 2], 4))}</g>`,
        mine: () => air('#F6D7A8', '#FBE9CB') + path('M-400 350 L90 150 L230 240 L400 96 L590 250 L700 180 L1200 350Z', '#A98467') + path('M312 344 V262 a88 78 0 0 1 176 0 V344Z', '#2F2A33') + line('M312 344 V262 a88 78 0 0 1 176 0 V344', '#7A5236', 14) + ground('#8C6E58', 342) + line('M-20 424 H820 M-20 440 H820', '#5B5F69', 5) + put(640, 424, 1, path('M-58 -58 H58 L44 -10 H-44Z', '#6B7280') + many(6, i => dot(-42 + i * 17, -62 - (i % 2) * 9, 14, '#34323C')) + dot(-28, -4, 11, INK) + dot(28, -4, 11, INK)),
        forest: () => air('#BFEBD0', '#E1F7E6') + many(9, i => tree(i * 100 - 4, 330 + (i % 2) * 8, 1.25 + (i % 3) * 0.18, ['#3F9E5A', '#57B56B', '#2F8A55'][i % 3])) + ground('#6DB35C', 336, '#83C671') + many(6, i => oval(60 + i * 140, 436, 34, 15, '#4E9A4A')),
        pines: () => air('#CBE7F7', '#EEF8FD') + path('M-400 340 L130 120 L300 270 L480 90 L700 280 L820 170 L1200 340Z', '#A9BFD4') + path('M480 90 l44 38 -24 14 -20 -14 -24 16 -22 -10z M130 120 l40 36 -24 8 -20 -12 -30 10z', '#fff') + many(8, i => pine(20 + i * 112, 346, 0.9 + (i % 3) * 0.15)) + ground('#8BC48A', 340),
        snow: () => air('#BFD9EE', '#E5F0F9') + path('M-400 340 L130 120 L300 270 L480 90 L700 280 L820 170 L1200 340Z', '#DCE8F3') + many(7, i => pine(40 + i * 124, 346, 0.9 + (i % 3) * 0.15, '#4C8A78')) + ground('#F7FBFF', 338, '#fff'),
        mountain: () => air() + sun() + path('M-400 340 L130 90 L300 260 L480 50 L700 260 L820 140 L1200 340Z', '#8FA3BD') + path('M480 50 l50 46 -28 16 -22 -16 -26 18 -22 -10z M130 90 l46 42 -26 12 -22 -14 -34 14z', '#fff') + hills('#8FCF7C', '#7BC06C', 320) + ground('#7CC576', 350),
        river: () => air() + sun(130, 70) + cloud(480, 70) + hills('#A8DB8F', '#8FCF7C') + tree(80, 330, 0.9) + tree(730, 332, 1) + ground('#8BCB6B', 326) + path('M330 326 Q300 370 40 460 H620 Q470 380 420 326Z', '#5BB5EE') + line('M340 356 q30 -8 60 0 M280 396 q40 -9 80 0 M390 420 q40 -9 80 0', '#BDE7FF', 5),
        dam: () => air() + sun() + path('M-400 330 L60 90 L220 250 V340Z', '#8FB07C') + path('M1200 330 L760 80 L580 250 V340Z', '#7FA36D') + box(190, 130, 420, 40, '#5BB5EE') + path('M184 128 H616 L596 340 H204Z', '#C6CCD8') + many(4, i => path(`M${250 + i * 84} 200 h44 v140 h-52z`, '#DFF4FF', 'class="tn-pour"')) + box(176, 116, 448, 18, '#8D94A3', 3) + box(-400, 338, 1600, 200, '#5BB5EE') + ground('#8BCB6B', 384, '#A5DB87'),
        sea: () => air() + sun() + cloud(200, 74) + cloud(480, 50, 0.8) + wave(250, '#5BB5EE', 'slow') + ship(400, 292, 1.25) + wave(312, '#3E9BDC') + wave(366, '#2F86C8', 'slow'),
        shore: () => air() + sun(120, 74) + cloud(420, 66) + wave(250, '#5BB5EE', 'slow') + wave(282, '#3E9BDC') + ship(560, 262, 0.55) + ground('#F6DDA2', 330, '#FBEBC4') + palm(700, 366, 1.25) + dot(200, 420, 7, '#F2A07B') + dot(520, 436, 6, '#fff'),
        harbour: () => air('#BEE3F7') + cloud(140, 60) + block(20, 300, 120, 110, '#E0A17A') + block(150, 300, 100, 150, '#C98E6B') + wave(270, '#5BB5EE', 'slow') + ship(560, 300, 1.2) + wave(330, '#3E9BDC') + box(-400, 356, 1600, 200, '#A9774D') + many(20, i => line(`M${-20 + i * 44} 360 v90`, '#8C5F3B', 3)) + [[70, 372], [112, 372], [90, 336]].map(([x, y]) => box(x, y, 40, 36, '#D9A066', 3, 'stroke="#8C5F3B" stroke-width="3"')).join(''),
        desert: () => air('#FFE2A8', '#FFF1D0') + sun() + hills('#F0C27B', '#E8B565', 290) + ground('#E3AB5A', 346) + put(120, 350, 1, box(-11, -98, 22, 100, '#5DA45B', 11) + line('M-9 -44 h-24 v-26 M9 -58 h24 v-22', '#5DA45B', 14)) + line('M420 420 l30 -12 24 16 34 -14 M560 390 l22 12 26 -10', '#C48E41', 4),
        palace: () => inside('#B4496A', '#8C3048', '#FFD23F') + many(5, i => box(50 + i * 166, 40, 34, 286, '#F6E3B4', 4) + box(42 + i * 166, 30, 50, 16, '#FFD23F', 3)) + path('M330 326 V130 Q400 60 470 130 V326Z', '#7A2440') + box(344, 200, 112, 126, '#FFD23F', 10) + box(358, 214, 84, 74, '#D9483B', 8) + path('M240 460 L330 328 H470 L560 460Z', '#D9483B'),
        parliament: () => air() + sun(120, 66) + cloud(600, 60) + dome(400, 344, 1.28, '#E9CFA0') + flag(150, 344, '#FF9A3C', 1.1) + flag(630, 344, '#3DB88B', 1.1) + ground('#A9D98C', 342, '#BFE6A6') + path('M340 344 H460 L560 460 H240Z', '#EADFC8'),
        meeting: () => inside('#4F6D9C', '#3C4F78', '#FFD23F') + many(7, i => flag(70 + i * 112, 236, ['#E5484D', '#5B8DEF', '#FFD23F', '#3DB88B', '#B07BE0', '#FF9A3C', '#fff'][i], 0.95)) + oval(400, 440, 400, 74, '#8E5633') + oval(400, 428, 400, 70, '#B9774A'),
        court: () => inside('#E8D3B0', '#A36B45') + box(240, 200, 320, 130, '#8E5633', 6) + box(224, 188, 352, 20, '#6E4529', 4) + put(400, 128, 1, line('M0 -72 V26 M-60 -52 H60 M-28 28 H28', '#C99A2E', 7) + path('M-88 -4 a28 18 0 0 0 56 0z M32 -4 a28 18 0 0 0 56 0z', '#FFD23F') + line('M-60 -52 L-86 -4 M-60 -52 L-34 -4 M60 -52 L34 -4 M60 -52 L86 -4', '#C99A2E', 3)) + pane(70, 90) + pane(620, 90),
        prison: () => inside('#8B93A2', '#6B7280') + many(10, r => many(10, i => box(i * 84 - (r % 2) * 42, r * 50 - 180, 80, 46, '#969EAD', 3))) + bars + box(-20, 100, 840, 9, '#59616F'),
        room: () => inside('#FFE1C2', '#C98E5E') + pane(110, 90) + frame(560, 86, 96, 74, '#FFF6E3', path('M566 156 l28 -40 20 24 14 -16 22 32z', '#7CC576')) + lamp(400) + box(596, 246, 130, 84, '#6F9BE8', 14) + box(580, 280, 162, 56, '#5B8DEF', 14) + oval(400, 412, 220, 26, '#E99A8B'),
        poor: () => inside('#C9B79C', '#9A7B58') + pane(120, 100) + line('M330 60 l24 30 -14 24 20 26 M620 210 l-18 26 16 20', '#A08B6C', 5) + table(600, 300, 170, '#A9774D') + box(560, 288, 26, 14, '#E8D3B0', 3) + line('M690 20 q-40 40 -90 0', '#8C7A5E', 3),
        bedroom: () => inside('#B9C8F0', '#A98BC4') + pane(90, 80) + lamp(380) + box(470, 220, 24, 130, '#8E5633', 6) + box(480, 290, 270, 62, '#F7F3FF', 10) + box(560, 284, 196, 72, '#7F9CF0', 12) + box(494, 268, 74, 34, '#fff', 14) + box(740, 262, 20, 100, '#8E5633', 6),
        class: () => inside('#FCE7B2', '#D09B66') + box(190, 62, 420, 180, '#8E5633', 6) + box(202, 74, 396, 156, '#2F6B57', 3) + line('M236 118 h150 M236 150 h210 M236 182 h110', '#CFE9DD', 5) + dot(530, 140, 32, 'none', 'stroke="#CFE9DD" stroke-width="5"') + pane(40, 90) + pane(660, 90),
        office: () => inside('#CFE0EE', '#9C7A5B') + shelf(60, 70, 190) + pane(340, 80) + shelf(560, 70, 190) + table(400, 330, 260),
        bank: () => inside('#DCEBDD', '#B8A07C') + box(120, 40, 560, 60, '#2F7D5B', 8) + `<text x="400" y="82" class="tn-sign">BANK</text>` + many(3, i => box(150 + i * 176, 126, 148, 130, '#BDE7FF', 6, 'stroke="#8E5633" stroke-width="8"')) + box(80, 256, 640, 78, '#B9774A', 5),
        post: () => inside('#F6D9C0', '#B98B63') + box(200, 40, 400, 58, '#D9483B', 8) + `<text x="400" y="80" class="tn-sign">POST OFFICE</text>` + many(2, r => many(9, i => box(100 + i * 68, 118 + r * 52, 58, 42, '#A36B45', 3) + ((i + r) % 3 ? box(110 + i * 68, 132 + r * 52, 38, 22, '#FFF6E3', 2) : ''))) + box(80, 236, 640, 98, '#B9774A', 5),
        shop: () => inside('#E9DDFB', '#B49A7A') + shelf(40, 60, 220, 4) + shelf(540, 60, 220, 4) + box(300, 50, 200, 52, '#B07BE0', 8) + `<text x="400" y="86" class="tn-sign">SHOP</text>` + box(270, 262, 260, 74, '#8E5633', 6),
        press: () => inside('#E8D9BE', '#A5815B') + line('M20 60 Q400 96 780 60', '#8E5633', 4) + many(8, i => `<g class="tn-sway">${box(60 + i * 90, 72 + (i > 1 && i < 6 ? 10 : 0), 52, 66, '#FFFBEF', 2)}${line(`M${70 + i * 90} 96 h32 M${70 + i * 90} 108 h32 M${70 + i * 90} 120 h22`, '#B8B0A0', 3)}</g>`) + put(400, 336, 1.15, box(-90, -30, 180, 30, '#6E4529', 4) + box(-84, -160, 18, 134, '#8E5633', 3) + box(66, -160, 18, 134, '#8E5633', 3) + box(-94, -172, 188, 20, '#6E4529', 4) + `<g class="tn-press">${box(-7, -156, 14, 72, '#9AA1AE')}${box(-56, -92, 112, 18, '#59616F', 3)}</g>` + box(-60, -44, 120, 14, '#FFFBEF', 2)),
        rail: () => air() + cloud(180, 60) + hills('#A8DB8F', '#8FCF7C') + ground('#B9A07A', 346) + engine + line('M-20 384 H820', '#59616F', 7) + many(14, i => box(-10 + i * 62, 388, 34, 9, '#8A5A3C', 2)),
        road: () => air() + sun(120, 66) + cloud(420, 60) + hills('#A8DB8F', '#8FCF7C') + tree(60, 340, 0.8) + tree(740, 340, 0.9) + ground('#8D94A3', 342) + `<g class="tn-road">${many(12, i => box(-100 + i * 104, 424, 56, 6, '#fff', 3))}</g>` + put(520, 400, 1.05, box(-190, -120, 170, 96, '#F0A03C', 6) + path('M-14 -94 H38 L62 -56 V-24 H-14Z', '#D9483B') + path('M-2 -84 H32 L46 -56 H-2Z', '#BDE7FF') + many(3, i => dot([-150, -70, 32][i], -20, 20, INK) + dot([-150, -70, 32][i], -20, 8, '#C8CEDA')), 'tn-chug'),
        battle: () => air('#F2B48C', '#F9D9B8') + smoke(140, 230, '#B79C93') + smoke(640, 220, '#B79C93') + hills('#B99A6C', '#A5875B') + ground('#9A7B52', 340) + flag(90, 350, '#3D6FE5', 1.2) + flag(640, 350, '#D9483B', 1.2) + put(330, 390, 0.9, box(-20, -50, 110, 26, '#4A4F5B', 12, 'transform="rotate(-14)"') + dot(0, -14, 26, '#7A4E34') + dot(0, -14, 9, '#C8CEDA')),
        polling: () => inside('#FFE9C7', '#CDA274') + box(120, 40, 560, 54, '#5B8DEF', 8) + `<text x="400" y="78" class="tn-sign">VOTE HERE</text>` + many(2, i => box(110 + i * 440, 126, 140, 206, '#8FB8F0', 5) + box(120 + i * 440, 138, 120, 90, '#6E97DA', 4)) + table(400, 316, 200) + box(352, 236, 96, 82, '#EDF2FA', 5, 'stroke="#8D94A3" stroke-width="5"') + box(380, 230, 40, 8, INK, 3) + `<g class="tn-vote">${box(386, 196, 28, 38, '#FFFBEF', 2, 'stroke="#8D94A3" stroke-width="2"')}</g>`,
        globe: () => box(-400, -400, 1600, 900, '#33407A') + many(44, i => dot((i * 137) % 820, (i * 71) % 590 - 180, 1.5 + i % 3, '#fff', 'class="tn-twinkle"')) + dot(400, 215, 156, '#5BB5EE') + `<g>${path('M300 120 q40 -44 90 -24 q18 26 -20 42 q-6 40 -46 34 q-34 -14 -24 -52z M430 150 q50 -34 88 6 q14 50 -28 62 q-10 54 -40 40 q-6 -40 -26 -52 q-14 -30 6 -56z M320 250 q36 -10 46 26 q0 46 -26 56 q-30 -36 -20 -82z', '#6CC36A')}</g>` + dot(346, 160, 60, '#fff', 'opacity=".12"') + ground('#5C6AAE', 390),
        hospital: () => inside('#DDF3F0', '#B7CFD4') + box(336, 44, 128, 86, '#fff', 8) + box(388, 56, 24, 62, '#E5484D', 3) + box(369, 75, 62, 24, '#E5484D', 3) + pane(100, 90) + pane(590, 90) + box(500, 286, 240, 40, '#fff', 10) + box(490, 240, 14, 110, '#9AA1AE', 4) + box(736, 260, 14, 90, '#9AA1AE', 4) + box(560, 280, 180, 48, '#8FD1C6', 10),
        temple: () => air('#FFD9A8', '#FFEFD6') + sun() + put(210, 344, 1.1, box(-90, -90, 180, 90, '#F0B27A', 4) + path('M-74 -90 Q-40 -200 0 -222 Q40 -200 74 -90Z', '#E59A5C') + dot(0, -230, 10, '#FFD23F') + path('M-22 0 V-46 a22 22 0 0 1 44 0 V0Z', '#8E5633')) + put(590, 344, 1.1, box(-80, -84, 160, 84, '#EAF3EC', 4) + path('M-52 -84 Q-60 -150 0 -168 Q60 -150 52 -84Z', '#8FD1C6') + box(-98, -140, 16, 140, '#EAF3EC', 4) + box(82, -140, 16, 140, '#EAF3EC', 4) + path('M-20 0 V-42 a20 20 0 0 1 40 0 V0Z', '#5B9A8D')) + ground('#D9B77A', 342, '#E6C88F'),
        night: () => box(-400, -400, 1600, 900, '#25305E') + many(44, i => dot((i * 137) % 820, (i * 53) % 440 - 180, 1.4 + i % 3, '#fff', 'class="tn-twinkle"')) + dot(660, 80, 40, '#FFF2C2') + dot(644, 70, 36, '#25305E') + block(20, 344, 110, 180, '#3B4678') + block(160, 344, 120, 230, '#435089') + block(520, 344, 100, 170, '#3B4678') + block(650, 344, 130, 240, '#435089') + ground('#39406B', 342),
        clouds: () => air('#8FD2FF', '#CDEEFF') + sun() + cloud(110, 110, 1.2) + cloud(420, 70) + cloud(660, 210, 1.3) + cloud(200, 300, 1.5) + cloud(520, 370, 1.8) + cloud(60, 430, 1.8),
        storm: () => air('#4C5673', '#66718F') + cloud(120, 90, 1.8, '#39415A') + cloud(400, 70, 2.1, '#2F364D') + cloud(680, 110, 1.8, '#39415A') + `<g class="tn-flash">${path('M420 110 l-34 80 h30 l-24 82 70 -104 h-34 l30 -58z', '#FFE58A')}</g>`,
        cockpit: () => air('#8FD2FF', '#CDEEFF') + cloud(200, 120, 1.2) + cloud(560, 90, 1.4) + path('M-400 -400 H1200 V900 H-400Z M70 40 Q400 -10 730 40 L770 250 H30Z', '#4A5570', 'fill-rule="evenodd"') + box(-400, 250, 1600, 400, '#39425A') + many(7, i => dot(110 + i * 98, 306, 30, '#1F2536') + dot(110 + i * 98, 306, 30, 'none', 'stroke="#8D94A3" stroke-width="5"') + line(`M${110 + i * 98} 306 l${i % 2 ? 14 : -10} -14`, '#FF7A59', 4)),
        bus: () => box(-400, -400, 1600, 900, '#F3C24B') + many(4, i => box(30 + i * 192, 60, 168, 150, '#AEE3FF', 14) + `<g class="tn-pass">${oval(60 + i * 220, 206, 60, 40, '#7CC576')}</g>` + box(30 + i * 192, 60, 168, 150, 'none', 14, 'stroke="#A8742E" stroke-width="9"')) + box(-400, 34, 1600, 12, '#A8742E') + box(-400, 330, 1600, 400, '#A8742E') + many(4, i => box(40 + i * 192, 236, 120, 116, '#3D8BE5', 16) + box(40 + i * 192, 320, 120, 40, '#2F6DBB', 10)),
        lab: () => inside('#DCE6F7', '#A7B0C4') + shelf(50, 60, 180, 3) + box(280, 60, 230, 120, '#fff', 6) + line('M310 150 l40 -50 36 30 50 -54', '#5B8DEF', 6) + table(560, 300, 340, '#8D9CB8') + put(500, 300, 1, path('M-10 -62 h20 v24 l24 38 h-68 l24 -38z', '#BDE7FF') + path('M-20 -18 h40 l14 18 h-68z', '#6CC36A')) + put(610, 300, 1, box(-10, -58, 20, 58, '#FF9A9A', 9)),
        garden: () => air() + sun() + cloud(260, 76) + hills('#A8DB8F', '#8FCF7C') + tree(700, 340, 1.15) + ground('#7FC766', 334, '#98D880') + many(13, i => line(`M${20 + i * 62} 352 v-34`, '#fff', 11)) + line('M-10 330 H820', '#fff', 7) + many(16, i => put(30 + i * 52, 432 - (i % 3) * 13, 1, line('M0 0 v-18', '#4E9A4A', 4) + many(5, k => dot(Math.cos(k * 1.257) * 7, -22 + Math.sin(k * 1.257) * 7, 5, ['#FF7AA2', '#FFD23F', '#B07BE0', '#fff'][i % 4])) + dot(0, -22, 4, '#F0A03C'))),
        cliff: () => air() + sun(120, 74) + cloud(330, 74) + wave(330, '#5BB5EE', 'slow') + wave(376, '#3E9BDC') + path('M330 460 L352 340 Q360 326 380 326 H1200 V460Z', '#9A7B58') + box(368, 318, 800, 20, '#7CC576', 9),
        space: () => box(-400, -400, 1600, 900, '#1E1B4B') + many(60, i => dot((i * 137) % 820, (i * 61) % 600 - 180, 1.3 + i % 3, '#fff', 'class="tn-twinkle"')) + dot(660, 100, 58, '#E2724F') + dot(640, 84, 11, '#C95C3C') + dot(680, 122, 15, '#C95C3C') + ground('#5D4B8C', 356, '#7461A8') + box(80, 190, 200, 166, '#8D94A3', 14) + many(9, i => dot(110 + (i % 3) * 34, 220 + Math.floor(i / 3) * 34, 9, ['#FF7A59', '#FFD23F', '#6CC36A'][i % 3], 'class="tn-twinkle"')),
        zoo: () => inside('#A9BBA7', '#C2B08D') + tree(130, 330, 0.9) + bars,
        ruins: () => air('#F2B48C', '#F9D9B8') + many(5, i => box(70 + i * 150, 190 + (i % 2) * 60, 40, 160 - (i % 2) * 60, '#D8C3A0', 4)) + box(60, 176, 210, 20, '#C6AE87', 4) + ground('#C6A06A', 344),
        board: () => box(-400, -400, 1600, 900, '#5667C9') + oval(400, 150, 560, 300, '#6B7CE0') + ground('#4756B0', 372, '#5667C9'),
        bath: () => inside('#CFEDF2', '#9CC6CF') + many(8, r => many(11, i => box(i * 76 - 16, r * 62 - 176, 70, 56, '#DDF5F8', 4))) + line('M610 250 V200 q0 -20 24 -20 h20 v16', '#8D94A3', 9) + box(330, 262, 330, 100, '#fff', 40) + oval(495, 270, 152, 13, '#8FD2FF') + box(360, 354, 24, 18, '#8D94A3', 6) + box(606, 354, 24, 18, '#8D94A3', 6),
        cabin: () => box(-400, -400, 1600, 900, '#E6ECF5') + many(6, i => box(30 + i * 134, 80, 72, 100, late ? '#2B3566' : '#9BDCFF', 34, 'stroke="#B4BECB" stroke-width="8"') + (late ? '' : oval(66 + i * 134, 162, 26, 10, '#fff'))) + box(-400, 24, 1600, 22, '#C2CCDA') + box(-400, 340, 1600, 400, '#7C88A3') + many(6, i => box(6 + i * 140, 232, 104, 124, '#3D6FE5', 16) + box(20 + i * 140, 232, 76, 30, '#fff', 10)),
        teagarden: () => air() + sun() + cloud(240, 70) + path('M-400 300 L120 140 L330 260 L560 120 L800 250 L1200 300Z', '#8FB98A') + ground('#5FA45A', 280) + many(5, r => many(10, i => oval(i * 96 - 20 + (r % 2) * 46, 306 + r * 34, 44, 20, ['#3F8A4B', '#4B9A55'][r % 2]) + oval(i * 96 - 26 + (r % 2) * 46, 299 + r * 34, 24, 8, '#7CC576'))) + tree(120, 310, 0.8) + tree(660, 306, 0.9),
        kitchen: () => inside('#FFF0C9', '#D09B66') + box(40, 50, 210, 100, '#E99A8B', 6) + box(48, 58, 94, 84, '#D9796A', 5) + box(148, 58, 94, 84, '#D9796A', 5) + pane(340, 70) + box(480, 250, 280, 84, '#C98E5E', 5) + box(470, 238, 300, 16, '#EADFC8', 4) + put(570, 238, 1, box(-34, -40, 68, 40, '#8D94A3', 6) + smoke(0, -50, '#E8EDF3'))
    };
    const WEATHER = {
        rain: () => `<g class="tn-rain">${many(44, i => line(`M${(i * 83) % 860} ${(i * 57) % 460 - 40} l-7 26`, '#D5F0FF', 3))}</g>`,
        hail: () => `<g class="tn-rain hail">${many(46, i => dot((i * 83) % 820, (i * 57) % 460 - 40, 6, '#fff'))}</g>`,
        snow: () => `<g class="tn-rain slow">${many(46, i => dot((i * 83) % 820, (i * 57) % 460 - 40, 4, '#fff'))}</g>`,
        dark: () => box(-400, -400, 1600, 900, '#141B45', 0, 'opacity=".5"'),
        late: () => '',
        fog: () => many(4, i => oval(100 + i * 210, 250 + (i % 2) * 80, 260, 50, '#fff', `opacity=".5" class="tn-cloud" style="animation-delay:-${i * 4}s"`)),
        fire: () => many(9, i => put(20 + i * 96, 440, 1.3 + (i % 3) * 0.3, path('M-24 0 Q-34 -40 -8 -74 Q-6 -44 8 -56 Q30 -30 22 0Z', '#FF7A3C') + path('M-12 0 Q-14 -24 0 -40 Q14 -20 11 0Z', '#FFD23F'), 'tn-fire')),
        party: () => many(40, i => `<rect class="tn-paper" x="${(i * 83) % 820}" y="-20" width="9" height="15" fill="${['#FF7A59', '#FFD23F', '#6CC36A', '#5B8DEF', '#FF7AA2'][i % 5]}" style="animation-delay:-${(i * 0.37) % 4}s"></rect>`)
    };

    // ---------- Things ----------
    // Drawn about 90 wide, standing on (0, 0)
    const THINGS = {
        placard: () => line('M0 0 V-110', '#8A5A3C', 7) + box(-46, -156, 92, 58, '#FFFBEF', 5, `stroke="${INK}" stroke-width="4"`) + line('M-28 -138 h56 M-28 -124 h40', '#D9483B', 6),
        letter: () => box(-44, -58, 88, 58, '#FFFBEF', 4, `stroke="${INK}" stroke-width="4"`) + line('M-42 -56 L0 -24 L42 -56', INK, 4) + dot(26, -14, 8, '#E5484D'),
        scroll: () => box(-38, -104, 76, 96, '#FFF1CE', 3, `stroke="#B9774A" stroke-width="4"`) + box(-46, -112, 92, 14, '#E3C48E', 7) + box(-46, -14, 92, 14, '#E3C48E', 7) + line('M-24 -82 h48 M-24 -66 h48 M-24 -50 h30', '#8E7350', 4) + dot(18, -30, 9, '#D9483B'),
        book: () => path('M0 -62 Q-34 -80 -62 -66 V-8 Q-34 -20 0 -4 Q34 -20 62 -8 V-66 Q34 -80 0 -62Z', '#FFFBEF', `stroke="${INK}" stroke-width="4"`) + line('M0 -62 V-4 M-48 -50 q18 -6 34 0 M-48 -36 q18 -6 34 0 M14 -50 q18 -6 34 0 M14 -36 q18 -6 34 0', '#8D94A3', 3),
        news: () => box(-44, -104, 88, 104, '#F7F4EA', 3, `stroke="${INK}" stroke-width="4"`) + box(-34, -94, 68, 14, INK, 2) + box(-34, -72, 32, 28, '#9AA1AE', 2) + line('M6 -68 h26 M6 -56 h26 M-32 -32 h64 M-32 -20 h64', '#8D94A3', 4),
        money: () => path('M-14 -78 h28 Q48 -44 40 -10 Q34 0 0 0 Q-34 0 -40 -10 Q-48 -44 -14 -78Z', '#D9A84E') + path('M-20 -92 q20 12 40 0 l-8 16 h-24z', '#C08A3E') + dot(0, -34, 19, '#FFD23F') + line('M-8 -43 h16 M-8 -35 h16 M-4 -43 q12 4 0 14 l8 8', '#8E5633', 3.5) + dot(52, -9, 11, '#FFD23F') + dot(66, -9, 11, '#F0B93A'),
        coins: () => many(3, c => many(3 + c, i => oval(-38 + c * 38, -7 - i * 11, 18, 8, i % 2 ? '#FFD23F' : '#F0B93A', 'stroke="#C99A2E" stroke-width="2"'))),
        up: () => many(4, i => box(-60 + i * 30, -24 - i * 22, 22, 24 + i * 22, ['#9BD184', '#7CC576', '#5BB563', '#3D9E52'][i], 3)) + line('M-58 -52 L46 -122 M22 -122 H48 V-98', '#2F7D5B', 7),
        down: () => many(4, i => box(-60 + i * 30, -90 + i * 22, 22, 90 - i * 22, ['#F5B7A5', '#F0917A', '#E5694D', '#D9483B'][i], 3)) + line('M-52 -122 L56 -46 M58 -72 V-44 H30', '#B8372B', 7),
        no: () => dot(0, -54, 48, '#fff') + dot(0, -54, 48, 'none', 'stroke="#E5484D" stroke-width="13"') + line('M-32 -86 L32 -22', '#E5484D', 13),
        bulb: () => `<g class="tn-glow">${dot(0, -70, 56, '#FFE58A', 'opacity=".4"')}</g>` + path('M-18 -26 Q-40 -50 -34 -76 A35 35 0 0 1 34 -76 Q40 -50 18 -26Z', '#FFD23F') + box(-16, -28, 32, 22, '#8D94A3', 5) + line('M-10 -40 L-14 -66 L0 -54 L14 -66 L10 -40', '#B8741E', 4),
        bolt: () => path('M14 -124 L-34 -52 H-4 L-16 0 L38 -76 H8 L30 -124Z', '#FFD23F', 'stroke="#E09A1E" stroke-width="4" stroke-linejoin="round"'),
        heart: () => path('M0 -8 C-70 -52 -44 -112 0 -78 C44 -112 70 -52 0 -8Z', '#FF5D7A'),
        chain: () => many(4, i => `<rect x="${-66 + i * 32}" y="-54" width="42" height="24" rx="12" fill="none" stroke="${i % 2 ? '#6B7280' : '#8D94A3'}" stroke-width="8"></rect>`),
        sword: () => put(0, -50, 1, path('M-5 -66 L0 -80 L5 -66 V24 H-5Z', '#D5DBE5') + box(-22, 22, 44, 8, '#C99A2E', 3) + box(-5, 28, 10, 22, '#8E5633', 3) + '', 'tn-tilt'),
        gear: () => gear(0, -52, 36, '#8D94A3') + gear(52, -26, 21, '#F0A03C'),
        plant: () => path('M-26 0 Q0 -16 26 0Z', '#8A5A3C') + `<g class="tn-sway">${line('M0 -6 V-74', '#3F9E5A', 7)}${path('M0 -46 Q-46 -56 -44 -88 Q-6 -84 0 -46Z M0 -62 Q44 -70 44 -106 Q4 -102 0 -62Z', '#57B56B')}</g>`,
        drop: () => path('M0 -108 Q44 -54 36 -26 A37 37 0 0 1 -36 -26 Q-44 -54 0 -108Z', '#4AAAF0') + path('M-18 -30 a18 18 0 0 0 14 18', 'none', 'stroke="#D5F0FF" stroke-width="6" stroke-linecap="round"'),
        sack: () => path('M-36 0 Q-50 -50 -24 -80 H24 Q50 -50 36 0Z', '#D9A066') + path('M-28 -92 Q0 -74 28 -92 L22 -78 H-22Z', '#C08A3E') + oval(0, -36, 9, 18, '#F2C14E') + oval(-14, -30, 7, 14, '#F2C14E') + oval(14, -30, 7, 14, '#F2C14E'),
        cloth: () => path('M-64 -78 Q-32 -92 0 -78 T64 -78 V-14 Q32 -28 0 -14 T-64 -14Z', '#E5484D') + many(4, i => line(`M${-48 + i * 32} -82 v64`, '#FFD23F', 5)),
        wheel: () => put(0, -56, 1, dot(0, 0, 52, 'none', 'stroke="#8E5633" stroke-width="8"') + many(6, i => box(-2.5, -50, 5, 100, '#B9774A', 2, `transform="rotate(${i * 30})"`)) + dot(0, 0, 9, '#6E4529'), 'tn-spin') + line('M-30 0 L0 -56 L30 0 M0 -4 H92', '#6E4529', 7),
        phone: () => box(-30, -112, 60, 112, INK, 10) + box(-24, -102, 48, 86, '#8FD2FF', 4) + dot(0, -8, 4, '#fff'),
        screen: () => box(-60, -96, 120, 78, INK, 7) + box(-53, -89, 106, 64, '#8FD2FF', 3) + line('M-40 -72 h50 M-40 -58 h70 M-40 -44 h34', '#fff', 5) + box(-10, -20, 20, 16, '#8D94A3') + box(-32, -6, 64, 6, '#8D94A3', 3),
        dead: () => path('M-34 0 V-62 a34 34 0 0 1 68 0 V0Z', '#A9B0BD') + line('M0 -76 V-34 M-16 -60 H16', '#6B7280', 7),
        car: () => path('M-78 -14 V-40 Q-76 -48 -60 -50 L-38 -82 H26 L52 -50 Q78 -48 78 -34 V-14Z', '#E5484D') + path('M-44 -52 L-30 -74 H-8 V-52Z M0 -74 H22 L38 -52 H0Z', '#BDE7FF') + dot(-44, -14, 15, INK) + dot(44, -14, 15, INK) + dot(-44, -14, 6, '#C8CEDA') + dot(44, -14, 6, '#C8CEDA'),
        cycle: () => dot(-38, -26, 25, 'none', `stroke="${INK}" stroke-width="5"`) + dot(38, -26, 25, 'none', `stroke="${INK}" stroke-width="5"`) + line('M-38 -26 L-14 -62 H24 L38 -26 M-14 -62 L4 -26 H-38 M4 -26 L24 -62 L20 -78 H34 M-22 -68 H-6', '#E5484D', 5),
        plane: () => put(0, -50, 1, oval(0, 0, 88, 20, '#F3F6FB') + path('M-10 -4 L-46 52 H-22 L30 -2Z', '#5B8DEF') + path('M-70 -6 L-94 -46 H-72 L-44 -10Z', '#E5484D') + many(5, i => dot(-30 + i * 18, -5, 5, '#8FD2FF')) + path('M62 -14 Q80 -10 86 0 L62 -2Z', '#8FD2FF'), 'tn-bob'),
        ball: () => dot(0, -26, 26, '#E5484D') + path('M-25 -32 Q0 -14 25 -32 M-23 -14 Q0 4 23 -14', 'none', 'stroke="#fff" stroke-width="5"'),
        necklace: () => path('M-44 -92 Q-40 -26 0 -18 Q40 -26 44 -92', 'none', 'stroke="#C8CEDA" stroke-width="5" stroke-dasharray="2 8" stroke-linecap="round"') + path('M0 -22 l14 14 -14 18 -14 -18z', '#7FD9FF') + dot(-26, -40, 6, '#7FD9FF') + dot(26, -40, 6, '#7FD9FF'),
        food: () => oval(0, -10, 58, 13, '#fff', 'stroke="#8D94A3" stroke-width="3"') + path('M-36 -14 Q0 -56 36 -14Z', '#E9B872') + dot(-12, -30, 6, '#E5484D') + dot(10, -32, 6, '#6CC36A'),
        cake: () => box(-44, -44, 88, 44, '#FFD9E3', 6) + path('M-44 -40 q11 16 22 0 t22 0 t22 0 t22 0 v-8 h-88z', '#FF7AA2') + box(-3, -68, 6, 22, '#5B8DEF') + oval(0, -74, 5, 8, '#FFD23F'),
        tea: () => path('M-32 -46 H32 V-20 Q30 0 0 0 Q-30 0 -32 -20Z', '#fff', 'stroke="#8D94A3" stroke-width="3"') + oval(0, -46, 32, 7, '#A8623A') + path('M32 -38 q22 2 0 24', 'none', 'stroke="#fff" stroke-width="7"') + smoke(0, -60, '#fff'),
        key: () => put(0, -36, 1, dot(-34, 0, 20, 'none', 'stroke="#FFD23F" stroke-width="10"') + line('M-14 0 H50 M50 0 V18 M34 0 V14', '#FFD23F', 10)),
        gun: () => put(0, -40, 1, path('M-44 -18 H46 V-2 H-12 L-18 28 H-42 L-34 -2 H-44Z', '#4A4F5B')),
        safe: () => box(-54, -100, 108, 100, '#59616F', 8) + box(-42, -88, 84, 76, '#7B8494', 5) + dot(6, -50, 18, '#C8CEDA') + line('M6 -66 V-34 M-10 -50 H22', '#59616F', 5),
        medicine: () => box(-22, -72, 44, 72, '#FF9A9A', 9) + box(-15, -90, 30, 20, '#fff', 4) + box(-16, -54, 32, 32, '#fff', 3) + line('M0 -48 V-28 M-10 -38 H10', '#E5484D', 6),
        crown: () => path('M-46 -8 L-54 -66 L-24 -38 L0 -78 L24 -38 L54 -66 L46 -8Z', '#FFD23F', 'stroke="#C99A2E" stroke-width="4"') + dot(0, -24, 7, '#E5484D') + dot(-26, -22, 5, '#5B8DEF') + dot(26, -22, 5, '#5B8DEF'),
        clock: () => dot(0, -52, 50, '#fff', `stroke="${INK}" stroke-width="6"`) + `<g transform="translate(0 -52)"><g class="tn-tick">${line('M0 0 V-36', '#E5484D', 5)}</g>${line('M0 0 H22', INK, 6)}</g>` + dot(0, -52, 5, INK),
        hands: () => path('M-74 -58 L-12 -46 Q6 -40 0 -26 L-74 -20Z', '#C68642') + path('M74 -58 L6 -50 Q-20 -40 -8 -24 L74 -20Z', '#F2C9A0') + line('M-6 -38 h24 M-4 -30 h20', '#D9A97E', 4),
        split: () => path('M-60 -100 H-8 L-22 -70 L4 -46 L-16 -20 L-6 0 H-60Z', '#8FB8F0') + path('M60 -100 H12 L0 -70 L24 -46 L4 -20 L14 0 H60Z', '#F0A38B'),
        axe: () => line('M-20 0 L18 -100', '#8A5A3C', 9) + path('M6 -110 Q46 -112 54 -72 Q28 -80 14 -76Z', '#C8CEDA'),
        flagpole: () => flag(-30, 0, '#FF9A3C', 1),
        skull: () => dot(0, -48, 34, '#F3F6FB') + box(-18, -24, 36, 22, '#F3F6FB', 5) + dot(-13, -48, 9, INK) + dot(13, -48, 9, INK) + line('M-7 -16 v12 M7 -16 v12', INK, 3),
        ice: () => path('M-40 0 L-52 -58 L-10 -92 L42 -70 L48 0Z', '#C9EEFF') + path('M-30 -8 L-36 -50 L-8 -74 L-4 -10Z', '#fff', 'opacity=".6"'),
        butterfly: () => put(0, -60, 1, path('M0 0 Q-30 -54 -58 -34 Q-62 -4 0 6Z M0 0 Q30 -54 58 -34 Q62 -4 0 6Z M0 6 Q-40 8 -36 34 Q-14 44 0 10Z M0 6 Q40 8 36 34 Q14 44 0 10Z', '#F08A2C', ` stroke="${INK}" stroke-width="5"`) + dot(-46, -26, 3.5, '#fff') + dot(46, -26, 3.5, '#fff') + dot(-28, 28, 3, '#fff') + dot(28, 28, 3, '#fff') + line('M0 -12 V26', INK, 6) + line('M0 -12 q-6 -14 -14 -16 M0 -12 q6 -14 14 -16', INK, 2.5), 'tn-bob'),
        feet: () => [[-60, 0], [-22, -14], [18, 0], [58, -14]].map(([x, y]) => oval(x, y, 13, 7, '#6E4529') + many(4, i => dot(x + 16 + (i % 2) * 2, y - 7 + i * 4.6, 2.6, '#6E4529'))).join(''),
        bread: () => path('M-50 0 Q-62 -40 -24 -44 Q0 -58 26 -44 Q62 -40 50 0Z', '#E0A050', 'stroke="#A8742E" stroke-width="4"') + line('M-24 -34 l10 18 M-2 -40 l10 20 M20 -36 l10 18', '#A8742E', 5),
        mirror: () => oval(0, -84, 30, 38, '#FFD23F') + oval(0, -84, 23, 31, '#CDEEFF') + line('M-10 -96 l12 -12 M-10 -78 l22 -22', '#fff', 4) + box(-5, -48, 10, 46, '#C99A2E', 4),
        chair: () => box(-32, -110, 10, 110, '#8E5633', 3) + box(24, -56, 10, 56, '#8E5633', 3) + box(-34, -62, 70, 12, '#B9774A', 4) + box(-32, -108, 10, 50, '#B9774A', 3) + box(-34, -100, 12, 8, '#6E4529'),
        fire: () => line('M-40 -6 L40 -2 M-40 -2 L40 -8', '#6E4529', 11) + put(0, -8, 1.3, path('M-24 0 Q-34 -40 -8 -74 Q-6 -44 8 -56 Q30 -30 22 0Z', '#FF7A3C') + path('M-12 0 Q-14 -24 0 -40 Q14 -20 11 0Z', '#FFD23F'), 'tn-fire'),
        garland: () => many(15, i => dot(Math.cos(i * 0.419) * 38, -46 + Math.sin(i * 0.419) * 42, 9, i % 2 ? '#FF9A3C' : '#FFD23F')),
        pupa: () => line('M0 -112 V-96', '#8A5A3C', 6) + path('M-24 -84 Q0 -106 24 -84 Q32 -40 0 -4 Q-32 -40 -24 -84Z', '#7CC98A', 'stroke="#3F9E5A" stroke-width="4"') + many(6, i => dot(-20 + i * 8, -78, 3.4, '#FFD23F')) + many(4, i => dot(-9 + i * 6, -24 + (i % 2) * 5, 3, '#FFD23F')),
        telephone: () => path('M-36 0 L-26 -40 H26 L36 0Z', INK) + dot(0, -20, 13, '#F3F6FB') + dot(0, -20, 5, INK) + path('M-48 -52 Q0 -76 48 -52 L44 -38 H24 L20 -50 H-20 L-24 -38 H-44Z', INK),
        moon: () => dot(0, -50, 46, '#FFF2C2') + dot(-12, -62, 8, '#EADDA0') + dot(14, -38, 11, '#EADDA0') + dot(16, -68, 5, '#EADDA0'),
        snake: () => line('M-60 -8 q16 -26 32 0 t32 0 t32 -8', '#5DA45B', 13) + dot(42, -22, 11, '#5DA45B') + dot(45, -25, 2.5, INK) + line('M52 -20 h12', '#E5484D', 3)
    };

    // ---------- People ----------
    // About six heads tall, turned a little to the right. Feet at (0, 0), hips at -100, shoulders at -153, the head's middle at -184.
    // Heads are drawn around (0, 0): the top at -20, the chin at 19, and the face looks right
    const SKULL = 'M-14 -4 C-15 -17 -7 -21 1 -20.5 C11 -20 15.4 -12 15 -3 C15 2 14.6 6 13.2 10 C11.4 15.6 7.6 19 4 19 C-2 19 -9 14 -12 7 C-13.5 3 -14 0 -14 -4Z';
    const FRONT = 'M-14.6 5 C-18 -12 -11 -25.5 2 -25 C13 -24.6 17.8 -16 15.8 -4.5 C14.8 -10 11 -14.6 5 -16 C-1 -12.6 -8 -9 -10 -1 C-10.6 2.6 -11.4 5.6 -12.4 8Z'; // parted hair, for women
    const shine = c => path('M-8 -17 C-3 -22 6 -22 11 -17 C5 -19.6 -2 -19.6 -8 -17Z', '#FFFFFF', `opacity="${light(c) > 0.5 ? 0.3 : 0.13}"`);
    const HAIR = {
        short: c => path('M-14.4 3 C-18 -13 -10 -25 3 -24.4 C14 -24 18 -15.4 15.8 -6.6 C14.4 -11 12 -13.8 7.4 -13.6 C1 -12.8 -4.6 -13.4 -8 -9.6 C-10 -6 -9.4 -1 -11.4 3.4Z', c) + shine(c),
        bald: () => '', side: c => path('M-13.6 5 C-17 -4 -15.4 -13 -10.6 -16 C-10.8 -9 -9.4 -3 -11 4.6Z', c) + path('M15 -3 C16.6 -7 16 -11 14 -14 C13.8 -10 14.2 -6 15 -3Z', c),
        long: c => path(FRONT, c) + shine(c), bun: c => path(FRONT, c) + shine(c), plait: c => path(FRONT, c) + shine(c),
        curly: c => [[-13, -2, 5], [-15, -9, 6], [-11.6, -16, 6.6], [-5, -21, 7], [3, -22.6, 7], [10.6, -19, 6.6], [15, -12.6, 5], [-4, -14, 6], [4, -15.4, 5]].map(([x, y, r]) => dot(x, y, r, c)).join(''),
        messy: c => path('M-14.4 3 C-19 -9 -14.6 -19 -9 -21 L-11 -25 L-3 -23.4 L1 -28 L5 -24 L12 -26 L12 -21 C17 -18 18.4 -12 16 -6 C14.4 -8 13.4 -11 11 -12 L8 -8.6 L4.6 -13 L0 -9 L-3.4 -12.6 L-8 -8 C-9.6 -5 -9.6 -1 -11.4 3.4Z', c)
    };
    const BACK = { // hair behind the head and shoulders
        long: c => path('M-13 -14 C-20 -2 -19 20 -20 37 C-12 43 0 41 9 35 C14 20 15 2 13 -12Z', c) + path('M-13 -14 C-20 -2 -19 20 -20 37 C-15 41 -10 41 -6 41 C-10 20 -10 0 -6 -14Z', '#000000', 'opacity=".18"'),
        bun: c => dot(-15.4, -1, 7.4, c) + line('M-20 -3 Q-16 -7 -11 -5', '#000000', 1.2, 'opacity=".25"'),
        plait: c => line('M-11 6 Q-19 16 -18 34 T-17 56', c, 6.4) + line('M-20 20 l5 3 M-21 29 l6 3 M-20 38 l5 3 M-20 46 l5 3', '#000000', 1.3, 'opacity=".3"') + box(-20, 55, 6, 4, '#A4483F')
    };
    const HATS = {
        crown: () => path('M-14.6 -11 L-16.6 -27 L-8 -19 L-1 -31 L6 -19 L15 -27 L16 -10.6 C6 -15 -6 -15 -14.6 -11Z', '#D9AE48') + path('M-14.6 -11 C-6 -15 6 -15 16 -10.6 L15.8 -14 C6 -18.6 -6 -18.6 -15 -14Z', '#9C7726') + dot(0, -17.4, 2, '#A4303A') + dot(-9, -16.2, 1.4, '#35578F') + dot(9, -16.2, 1.4, '#35578F'),
        straw: () => path('M-30 -11 C-20 -19 20 -20 31 -12 C22 -6 -18 -5 -30 -11Z', '#CDAA62') + path('M-14 -13 C-15 -27 -8 -32 1 -32 C10 -32 16 -27 15.6 -14 C6 -11 -6 -11 -14 -13Z', '#DDBD7A') + path('M-14 -13 C-14.2 -16 -14 -17 -14 -18 C-5 -15.6 8 -15.6 15.6 -18.6 L15.6 -14 C6 -11 -6 -11 -14 -13Z', '#7E4A3A'),
        cap: () => path('M-15 -8 C-17 -23 -6 -28 3 -27 C13 -26 17 -19 16 -11 C6 -15 -6 -14 -15 -8Z', '#3E567E') + path('M6 -14 C14 -15.4 24 -12 27 -7.6 C20 -9.4 12 -9.6 5 -9.6Z', '#2A3C5C'),
        helmet: () => path('M-17 -3 C-20 -22 -8 -30 2 -29.6 C14 -29 20 -20 18 -6 C12 -9 -8 -10 -17 -3Z', '#5C6648') + path('M-17 -3 C-8 -10 12 -9 18 -6 L18.4 -9 C10 -13 -8 -13 -17.6 -6.6Z', '#3D4630') + line('M-12.6 -2 Q-10 14 2 20', '#3A3228', 1.5),
        hard: () => path('M-16 -7 C-18 -24 -7 -29 2 -28.6 C13 -28 18 -20 17 -9 C6 -13 -7 -12 -16 -7Z', '#D9A93E') + path('M-3 -28 C0 -30 5 -30 8 -28 L9 -12 H-2Z', '#E6BC5A') + path('M-16 -7 C-7 -12 10 -13 21 -7.4 C22 -5.6 20 -5 18 -5.6 C8 -9 -6 -8 -16 -4Z', '#B58A2C'),
        turban: () => path('M-16 -4 C-22 -20 -12 -32 2 -31.6 C17 -31 22 -19 16.6 -6 C8 -13 -6 -14 -16 -4Z', '#C4703C') + line('M-15 -9 C-6 -20 10 -24 17 -20 M-16.4 -15 C-8 -26 6 -29 12 -28 M-10 -9.6 C0 -15 12 -16 18 -13', '#8E4A22', 1.5, 'opacity=".7"') + path('M-14.6 -5 C-18 2 -19 12 -17 19 L-12 17 C-13 10 -12 2 -11 -4Z', '#A85C2E'),
        tophat: () => path('M-13 -14 L-14.6 -44 H16 L15 -14Z', '#26232B') + path('M8 -44 H16 L15 -14 H8Z', '#000000', 'opacity=".25"') + path('M-13.4 -20 H15.2 L15 -14 H-13Z', '#7A2F32') + path('M-23 -12 C-14 -17 16 -18 25 -12.6 C16 -9 -14 -8 -23 -12Z', '#26232B'),
        bicorne: () => path('M-28 -9 C-20 -32 -4 -36 3 -35.6 C12 -35 24 -27 30 -11 C16 -17 -12 -17 -28 -9Z', '#232A45') + line('M-27 -10 C-12 -17.4 16 -17.4 29 -11.6', '#C9A24A', 1.6) + dot(4, -25, 3, '#A4303A') + dot(4, -25, 1.3, '#E9E2D0'),
        police: () => path('M-17 -14 C-22 -25 -8 -30 3 -29.4 C16 -29 22 -23 17.6 -14 C6 -18 -6 -18 -17 -14Z', '#33466A') + path('M-15.4 -8 L-17 -14 C-6 -18 6 -18 17.6 -14 L16.6 -8.6 C6 -12 -6 -12 -15.4 -8Z', '#1E2740') + path('M4 -10.4 C12 -10.6 20 -8 22 -4.6 C15 -6.6 9 -6.6 3 -6.6Z', '#15151C') + dot(5, -20, 2.4, '#D0B060'),
        topi: () => path('M-15.6 -8 L-12 -25 C-2 -29 8 -28.6 14 -25.6 L17 -10 C6 -14 -6 -13.6 -15.6 -8Z', '#F1ECE0') + line('M-14 -15 C-4 -20 8 -20 15.6 -17', '#B9B2A2', 1.2),
        scarf: o => { const c = o.robe ? '#E6DCC8' : calm(o.top || '#B5563F', 0.7); return path('M-14 8 C-22 -14 -10 -28 2 -27 C15 -26 19 -16 16.6 -5 C14 -12 9 -16 3 -16.4 C-4 -15 -9 -8 -9 0 C-9 9 -6 15 0 20 C-6 26 -18 30 -24 26 C-20 20 -15 14 -14 8Z', dim(c, 0.06)) + path('M-14 8 C-22 -14 -10 -28 2 -27 C-8 -22 -13 -10 -11 4 C-10 14 -12 22 -24 26 C-20 20 -15 14 -14 8Z', '#000000', 'opacity=".16"'); },
        bonnet: () => path('M-15 9 C-23 -12 -12 -28 2 -27.4 C15 -27 20 -16 17.4 -4 C14 -12 9 -16 4 -16 C-4 -15 -9 -8 -9.4 0 C-9.6 5 -10 8 -11 11Z', '#D8C9C4') + line('M16.6 -5 C14 -12 9 -16 4 -16.4 C-4 -15 -9 -8 -9.4 0', '#F4ECE4', 2.6) + line('M-10 9 Q-4 18 2 20', '#A98F94', 1.8),
        pilot: () => path('M-14 10 C-20 -10 -12 -26 2 -25.4 C14 -25 18.6 -16 16.4 -5 C14 -10 10 -13 5 -13.4 C-3 -13 -8 -8 -8.4 0 C-8.6 5 -8 8 -10 12Z', '#6A4632') + dot(-1, -17, 5.4, '#9DB8C4', 'stroke="#3A332E" stroke-width="2"') + dot(10.6, -17, 4.6, '#9DB8C4', 'stroke="#3A332E" stroke-width="2"'),
        space: () => dot(1, -2, 27, '#BFD8E4', 'opacity=".3"') + dot(1, -2, 27, 'none', 'stroke="#AEB6C2" stroke-width="2.4"') + line('M-14 -18 Q-8 -26 2 -26', '#FFFFFF', 2.4, 'opacity=".7"') + line('M1 -29 V-42', '#AEB6C2', 2.4) + dot(1, -43, 3, '#C4603C')
    };
    const MOUTHS = { happy: 'M.6 10 Q4.8 13.4 9 9.8', plain: 'M1.2 11 Q5 11.4 8.6 10.8', sad: 'M1.4 12.4 Q5 9.8 8.6 12', angry: 'M1 11.8 Q4.8 10 8.8 11.4', scared: 'M1.6 11.8 Q5 9.6 8.4 11.6 Q5 13 1.6 11.8Z', shock: 'M2.6 11.6 a2.5 3.1 0 1 0 5 0 a2.5 3.1 0 1 0 -5 0Z', cry: 'M1 12.8 Q5 9 9 12.4', love: 'M.4 9.8 Q4.8 15 9.4 9.4 Q5 11 .4 9.8Z', sleep: 'M2 11.4 H7.6', sly: 'M1.4 11.2 Q5.6 12.4 9.4 8.8' };
    const MOODS = Object.keys(MOUTHS);
    const POSES = ['stand', 'up', 'wave', 'point', 'pray', 'think', 'sit', 'lie', 'write', 'hug', 'run', 'hips', 'work', 'fall', 'sleepy', 'dance', 'hold'];

    function faceOf(skin, hair, o) {
        const deep = dim(skin, 0.42), her = o.kind === 'woman', brow = light(hair) > 0.6 ? dim(hair, 0.35) : hair, lip = mix(skin, '#8C2F39', her ? 0.5 : 0.34);
        const eye = (x, s) => `<g transform="translate(${x} -2.4) scale(${s} 1)">${path('M-3.5 .3 C-2 -2.5 2 -2.6 3.5 -.1 C2 1.9 -2 2 -3.5 .3Z', '#F6F1EA')}${dot(0.6, -0.3, 1.75, '#2E1F1A')}${dot(1.2, -0.9, 0.5, '#FFFFFF')}${line('M-3.7 .3 C-2 -2.7 2 -2.8 3.7 -.2', her ? '#1F1718' : deep, her ? 1.3 : 1)}</g>`;
        return `<g class="tn-face">${path('M6.4 -4 C8 0 9.6 3 9 5 C8 6.8 6 6.6 4.6 5.8', 'none', `stroke="${deep}" stroke-width="1.15" stroke-linecap="round" opacity=".75"`)}
            <g class="tn-eyes">${eye(-1.6, 1)}${eye(10.2, 0.78)}</g><g class="tn-shut">${line('M-5 -2 Q-1.6 .4 1.8 -2 M7.6 -2 Q10.2 .2 12.6 -2', dim(skin, 0.6), 1.2)}</g>
            <path class="tn-brow l" d="M-6 -7.6 Q-2.4 -9.8 1.6 -7.8" fill="none" stroke="${brow}" stroke-width="${her ? 1.2 : 1.9}" stroke-linecap="round"></path><path class="tn-brow r" d="M7.6 -8 Q10.4 -9.6 13 -7.6" fill="none" stroke="${brow}" stroke-width="${her ? 1.1 : 1.7}" stroke-linecap="round"></path>
            ${light(hair) > 0.52 && !o.small && /^(bald|side|short|bun|messy|undefined)$/.test(String(o.style)) ? line('M-5.6 2.6 q2.4 1.4 4.6 .6 M-1.8 7.4 q-1.6 2.4 -1.2 5 M-3 -13 q5 -1.4 11 0', deep, 0.8, 'opacity=".55"') : ''}
            <path class="tn-mouth" fill="none" stroke="${o.beard ? mix(lip, '#FFFFFF', 0.15) : lip}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"></path><g class="tn-open">${oval(5, 11.4, 3.4, 2.9, '#4A1E22')}${path('M2.3 10 Q5 9 7.7 10 L7.4 11 H2.6Z', '#F1EAE0')}</g>
            <g class="tn-tears">${oval(-2.4, 2, 1, 2, '#BFE0F2')}${oval(10.6, 2, 1, 2, '#BFE0F2')}</g></g>`;
    }

    // far: part of the crowd, so paler
    function person(o, far) {
        const air = c => (far ? mix(c, '#A9ACB0', 0.24) : c), cloth = (c, or) => air(calm(c || or, 0.66));
        const skin = air(mix(o.skin || '#B9805A', '#8A6552', 0.1)), hair = air(calm(o.hair || '#2B2430', 0.75));
        const top = cloth(o.top, '#5B8DEF'), low = cloth(o.low, '#4A5570'), gown = (o.dress || o.robe) && cloth(o.dress || o.robe), sash = o.sash && cloth(o.sash);
        const her = o.kind === 'woman', kid = !!o.small, w = her ? 18 : kid ? 19 : 23, sari = her && !kid && sash && o.bindi;
        const suit = !!o.tie, tunic = !gown && /turban|topi/.test(o.hat || ''), bare = kid || (her && (sari || o.hat === 'scarf')) || /straw/.test(o.hat || '');
        const shoe = air(calm(o.shoes || '#3A2E2A')), trouser = gown ? dim(gown, 0.28) : low, shin = gown && !o.robe ? dim(skin, 0.06) : low;
        // A leg in two parts, with a knee. The far one is darker
        const leg = (x, side) => { const t = side === 'l' ? 0.22 : 0.06; return `<g transform="translate(${x} -100)"><g class="tn-leg ${side}">${path('M-9.6 -5 H9.6 C9.4 18 8 34 7.4 50 A7.3 7.3 0 0 1 -7.2 50 C-8 34 -9.6 18 -9.6 -5Z', dim(trouser, t))}<g transform="translate(0 49)"><g class="tn-shin ${side}">${path('M-7.3 0 A7.3 7.3 0 0 1 7.3 0 C7.2 18 6 30 5.6 43 H-5.6 C-6.2 30 -7.4 18 -7.3 0Z', dim(kid && !gown ? skin : shin, t))}${path('M-6.4 41 H5.6 C8 44.6 13 45 16 47 C18 48.6 18 51 17 51.6 H-6.6 C-7.4 48 -7 44 -6.4 41Z', dim(shoe, t / 2))}</g></g></g></g>`; };
        // An arm in two parts, with an elbow and a hand
        const arm = side => { const near = side === 'r', c = dim(top, near ? 0.03 : 0.24), s = dim(skin, near ? 0 : 0.18), g = her || kid ? 0.84 : 1;
            return `<g transform="translate(${near ? w - 4 : 4 - w} -152)"><g class="tn-arm ${side}"><g transform="scale(${g} 1)">${path('M-7 -3 A7 7 0 0 1 7 -3 C7.4 10 6 22 5.6 33 A5.5 5.5 0 0 1 -5.5 33 C-6.4 22 -7.6 10 -7 -3Z', bare ? s : c)}${bare ? path('M-7.6 -3 A7.6 7.6 0 0 1 7.6 -3 C7.8 6 7.4 11 7 16 H-7 C-7.6 11 -8 6 -7.6 -3Z', sari ? dim(top, near ? 0.3 : 0.42) : c) : ''}</g>
            <g transform="translate(0 33)"><g class="tn-fore ${side}"><g transform="scale(${g} 1)">${path('M-4 26 C-5.4 31 -4.6 37 -2.6 40 C-.6 42.6 2.6 41.6 4 38 C5 34.6 4.8 30 4 26Z', s)}${path('M3.4 28 C6.6 29.4 7.4 32.6 6 35.4 C4.6 35.6 3.6 33.6 3 32Z', s)}${path('M-5.5 0 A5.5 5.5 0 0 1 5.5 0 C5.6 10 4.8 20 4.3 28 H-4.3 C-5 20 -5.8 10 -5.5 0Z', bare ? s : c)}${suit && !bare ? box(-4.6, 26, 9.2, 2.6, '#EEE8DC') : ''}${her && bare ? line('M-4 24 Q0 26 4 24', '#D0A84E', 1.8) : ''}</g>${near && o.hold ? put(2, 46, 0.42, toned(THINGS[o.hold]())) : ''}</g></g></g></g>`; };
        const hem = suit ? -82 : tunic ? -62 : her ? -92 : -94, torso = her
            ? 'M-5 -166 C-13 -164 -18 -160 -18.6 -152 C-19 -140 -14 -132 -13 -121 H13 C14 -132 19 -140 18.6 -152 C18 -160 13 -164 5 -166Z'
            : `M-6 -167 C-16 -164 -${w} -162 -${w + 1} -152 C-${w + 1.6} -136 -${w - 3} -118 -${w - 4} ${hem} H${w - 4} C${w - 3} -118 ${w + 1.6} -136 ${w + 1} -152 C${w} -162 16 -164 6 -167Z`;
        const skirt = o.robe ? `M-${w - 1} -140 C-${w} -100 -${w + 1} -50 -${w + 4} -7 C-10 -2 10 -2 ${w + 4} -7 C${w + 1} -50 ${w} -100 ${w - 1} -140Z` : kid ? 'M-13 -123 H13 C20 -96 25 -74 27 -54 C10 -49 -10 -49 -27 -54 C-25 -74 -20 -96 -13 -123Z' : 'M-13 -123 H13 C22 -96 24 -50 27 -8 C10 -3 -10 -3 -27 -8 C-24 -50 -22 -96 -13 -123Z';
        const folds = o.robe || !kid ? 'M-8 -108 C-10 -70 -13 -40 -14 -9 M3 -104 C4 -70 5 -40 5 -6 M12 -100 C15 -70 17 -40 18 -9' : 'M-7 -110 C-10 -90 -12 -70 -13 -54 M8 -110 C11 -90 13 -70 14 -54';
        const style = HAIR[o.style] ? o.style : 'short', s = (o.big || 1) * (kid ? 1.2 : 1);
        const body = `${path(torso, sari ? dim(top, 0.34) : top)}${gown ? `<g class="tn-skirt">${path(skirt, gown)}${line(folds, '#000000', 1.3, 'opacity=".2"')}${sari ? line('M-26.6 -12 C-10 -7 10 -7 26.6 -12', sash, 4) : ''}</g>` : ''}
            ${path(`M-6 -167 C-16 -164 -${w} -162 -${w + 1} -152 C-${w + 1.6} -136 -${w - 3} -118 -${w - 4} ${her ? -121 : hem} H-${w - 13} C-${w - 10} -130 -${w - 11} -152 -4 -167Z`, '#000000', 'opacity=".15"')}
            ${!gown && !tunic ? box(5 - w, suit ? -96 : -97, w * 2 - 10, suit ? 0 : 3.6, '#2A221E') : ''}
            ${suit ? path('M-6.4 -167 L1 -124 L8 -167Z', '#EEE8DC') + path('M-1.6 -163 H3.8 L3.2 -159 L5 -134 L1.2 -127 L-2.4 -134 L-1 -159Z', cloth(o.tie)) + line('M-7 -167 L-11 -150 L1 -122 M8.6 -167 L13 -150 L1 -122 V-84', '#000000', 1.5, 'opacity=".35"') : gown && !o.robe ? path('M-5.4 -167 Q1 -152 7 -167Z', skin) : path('M-4.6 -167.6 L1.4 -154 L7 -167.6Z', skin) + line(`M-5 -167 L1.4 -153.6 L7.4 -167 M1.4 -153.6 V${tunic || o.robe ? -124 : hem + 4}`, '#000000', 1.3, 'opacity=".28"')}
            ${sari ? path('M13.6 -124 L-16.6 -159 C-14 -163 -9 -165.6 -4 -166 L18 -138 C18 -132 15 -128 13.6 -124Z', sash) + line('M13.6 -124 L-16.6 -159', dim(sash, 0.3), 1.6) : sash && her ? box(-13.6, -126, 27.2, 6, sash) : sash ? path(`M-${w - 2} -158 L-${w - 10} -165 L${w - 2} -108 L${w - 4} -96Z`, sash) + line(`M-${w - 2} -158 L${w - 4} -96`, '#000000', 1.2, 'opacity=".25"') : ''}
            ${o.apron ? path('M-10 -146 H10 L11 -122 C18 -96 19 -70 20 -44 C8 -40 -8 -40 -20 -44 C-19 -70 -18 -96 -11 -122Z', air(calm(o.apron))) + line('M-12 -122 H12', '#000000', 1.4, 'opacity=".25"') : ''}`;
        const head = o.headless ? '' : `${path('M-5.6 -176 H7 L8.4 -162 C3 -156 -2 -156 -6.6 -162Z', dim(skin, 0.2))}<g class="tn-head"><g transform="translate(0 -184) translate(0 18) scale(${s}) translate(0 -18)">${(BACK[style] || (() => ''))(hair)}
            ${path(SKULL, skin)}${path('M-14 -4 C-15 -17 -7 -21 1 -20.5 C-5 -15 -7.6 -7 -7 1 C-6.4 10 -3 16 4 19 C-2 19 -9 14 -12 7 C-13.5 3 -14 0 -14 -4Z', '#000000', 'opacity=".09"')}
            ${o.beard ? path('M-12 2 C-12 14 -7 23 4 24.6 C12 23.6 15 14 14.4 5 C12 9 9.6 8 5 8 C1 8 -1 10.6 -4.6 9.6 C-8 8.6 -9.6 5 -10 1Z', air(calm(o.beard, 0.75))) : ''}${oval(-12, 1.4, 3.1, 4.8, skin)}${line('M-12.8 -.8 Q-10.8 1 -12 3.6', dim(skin, 0.4), 0.9)}
            ${faceOf(skin, hair, o)}${o.tache ? path('M-1.6 9.8 C.6 6.6 3.4 6.4 5 7.6 C6.8 6.4 9.6 6.6 11.4 9.4 C8.6 9.4 7 9 5 8.8 C3 9.2 1 9.8 -1.6 9.8Z', air(calm(o.tache, 0.75))) : ''}
            ${HAIR[style](hair)}${o.bindi ? dot(4.8, -9.6, 1.2, '#8E2630') : ''}${o.glasses ? `<g fill="none" stroke="#2A2730" stroke-width="1.05">${dot(-1.6, -2.2, 4.9, 'none')}${oval(10.2, -2.2, 4, 4.9, 'none')}${line('M3.3 -2.8 Q4.8 -3.8 6.2 -2.8 M-6.4 -2.8 L-12 -1.6', '#2A2730', 1.05)}</g>` : ''}${o.hat ? toned(HATS[o.hat](o)) : ''}</g></g>`;
        return `<g class="tn-seat">${box(-20, -47, 38, 7, '#7A5440', 1)}${box(-16, -40, 5, 40, '#5A3C2E')}${box(9, -40, 5, 40, '#5A3C2E')}</g><g class="tn-man"><g class="tn-legs">${leg(-7, 'l')}${leg(7, 'r')}</g><g class="tn-body">${arm('l')}${body}${head}${arm('r')}</g></g>`;
    }

    // ---------- Animals ----------
    // From the side, facing right. ears: 'floppy', 'point', 'round' or 'none', snout: 'short' (cats, bears) or 'long' (crocodiles), plus stripes, spots, mane, trunk, wings, spikes, fat, collar, horns, tail: 'long', 'curl' or 'thick'
    const beastEyes = (x, y) => `<g class="tn-face"><g class="tn-eyes">${oval(x, y, 3, 2.5, '#2A1C16')}${dot(x + 1, y - 0.9, 0.8, '#FFFFFF')}</g><g class="tn-shut">${line(`M${x - 3} ${y} q3 2.4 6 0`, '#2A1C16', 1.5)}</g><path class="tn-brow r" d="M${x - 5} ${y - 6} q5 -2 9 1" fill="none" stroke="#2A1C16" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"></path><g class="tn-tears">${oval(x, y + 6, 1.4, 2.8, '#BFE0F2')}</g></g>`;
    function beast(o) {
        const c = calm(o.top || '#C98E5E', 0.72), dark = calm(o.low || '#A06C42', 0.7), fat = o.fat || 1, cat = o.snout === 'short', croc = o.snout === 'long';
        const leg = (x, cls, far) => `<g transform="translate(${x} -50)"><g class="tn-leg ${cls}">${path('M-9 -8 C-4 -12 6 -12 9 -6 C8 10 5 22 4.6 42 H-4.4 C-4.6 24 -8 10 -9 -8Z', dim(c, far ? 0.34 : 0.08))}${path('M-5 40 H5.4 C9 42 11 46 10 50 H-5.4Z', dim(dark, far ? 0.34 : 0.1))}</g></g>`;
        const belly = 50 - 16 * (fat - 1) * 1.6, back = 88 + 10 * (fat - 1);
        const headPath = cat ? 'M40 -116 C39 -132 54 -140 67 -133 C76 -129 82 -122 85 -114 C87 -106 82 -100 74 -99 C62 -95 50 -95 44 -103 C41 -107 40 -112 40 -116Z' : croc ? 'M38 -110 C40 -122 54 -126 64 -120 C84 -116 108 -112 122 -107 C124 -102 120 -100 114 -100 C92 -98 66 -94 50 -96 C42 -98 38 -104 38 -110Z' : 'M40 -118 C41 -132 56 -138 68 -130 C76 -126 90 -118 97 -111 C100 -104 94 -99 86 -99 C74 -96 58 -94 50 -99 C43 -103 40 -110 40 -118Z';
        const nose = cat ? [84, -114] : croc ? [119, -107] : [96, -110], ear = {
            floppy: path('M50 -131 C38 -130 32 -112 38 -98 C47 -99 55 -112 58 -126Z', dark), point: path('M44 -126 L44 -150 L57 -134Z', dim(c, 0.2)) + path('M54 -133 L62 -152 L68 -131Z', c) + path('M58 -135 L62 -146 L65 -133Z', '#C99A8C', 'opacity=".7"'), round: dot(47, -131, 6.6, dim(c, 0.18)) + dot(62, -135, 7, c) + dot(62, -134, 3.6, '#B98A7C', 'opacity=".7"') }[o.ears || 'floppy'] || '';
        const tail = { long: line('M-52 -74 C-76 -74 -82 -50 -80 -30', dim(c, 0.12), 6) + line('M-80 -36 L-80 -24', dark, 8), curl: path('M-50 -80 C-66 -86 -74 -100 -64 -112 C-62 -100 -54 -92 -44 -86Z', dim(c, 0.08)), thick: path('M-44 -82 C-84 -78 -112 -46 -132 -14 C-100 -30 -74 -46 -44 -54Z', dim(c, 0.08)) }[o.tail || 'long'];
        return `<g class="tn-legs">${leg(-30, 'r', 1)}${leg(36, 'l', 1)}</g><g class="tn-body"><g class="tn-tail">${tail}</g>
            ${o.wings ? `<g transform="translate(-6 -84)"><g class="tn-wing">${path('M0 0 C-20 -40 -56 -64 -92 -60 C-80 -50 -78 -40 -80 -30 C-66 -34 -58 -28 -56 -18 C-44 -22 -30 -16 -24 -4Z', dim(dark, 0.1))}</g></g>` : ''}
            ${path(`M-54 -78 C-34 -${back + 2} 16 -${back + 2} 36 -${back - 4} C52 -82 56 -66 48 -52 C30 -${belly - 8} -30 -${belly - 12} -48 -46 C-62 -54 -64 -70 -54 -78Z`, c)}${path(`M-56 -58 C-30 -46 20 -46 50 -60 C50 -56 49 -54 48 -52 C30 -${belly - 8} -30 -${belly - 12} -48 -46 C-52 -49 -55 -53 -56 -58Z`, '#000000', 'opacity=".16"')}
            ${o.stripes ? line('M-38 -84 q5 14 1 26 M-22 -87 q5 15 1 28 M-5 -88 q5 15 1 28 M12 -88 q5 14 1 26', dark, 4.6) : ''}${o.spots ? [[-40, -72], [-28, -80], [-24, -64], [-12, -76], [-4, -62], [6, -80], [14, -66], [26, -78], [30, -62]].map(([x, y]) => dot(x, y, 4, 'none', `stroke="${dark}" stroke-width="2.6"`)).join('') : ''}${o.spikes ? path('M-54 -78 l6 -12 8 8 6 -13 9 10 6 -13 9 11 6 -13 9 11 7 -12 8 12 7 -10 5 12Z', dark) : ''}</g>
            <g class="tn-legs">${leg(-40, 'l')}${leg(26, 'r')}</g><g class="tn-body"><g class="tn-head"><g transform="translate(${o.mane || o.trunk ? 0 : cat ? -6 : -3} ${o.mane || o.trunk ? 0 : cat ? 15 : 8})">${path('M12 -86 C22 -104 32 -118 46 -126 L66 -98 C58 -84 54 -70 48 -56 C34 -56 18 -68 12 -86Z', c)}${o.mane ? path('M30 -142 C44 -156 66 -152 72 -138 C64 -134 62 -126 64 -114 C66 -100 60 -84 50 -70 C36 -62 16 -70 10 -86 C8 -108 16 -130 30 -142Z', dark) : ''}${/floppy/.test(o.ears || 'floppy') ? '' : ear}
            ${path(headPath, c)}${o.trunk ? path('M84 -122 C104 -118 108 -92 104 -66 C102 -50 108 -40 116 -42 C118 -36 110 -32 102 -34 C92 -38 92 -54 93 -68 C94 -84 90 -98 78 -100Z', c) + path('M78 -100 Q92 -92 104 -98 Q92 -86 76 -94Z', '#F1EAE0') : ''}${o.stripes ? line('M52 -136 l3 9 M60 -138 l1 9 M44 -116 l8 2 M44 -108 l8 0', dark, 2.8) : ''}${croc || o.trunk ? '' : path(cat ? 'M70 -108 C76 -114 84 -112 85 -108 C84 -102 78 -100 72 -100 C68 -102 68 -105 70 -108Z' : 'M80 -112 C88 -114 98 -110 97 -106 C95 -100 86 -99 78 -99 C74 -104 76 -109 80 -112Z', '#F1E8DA', 'opacity=".55"')}
            ${o.trunk ? '' : oval(nose[0], nose[1], croc ? 2 : 4, croc ? 1.6 : 3, '#2A1C16') + `<g class="tn-jaw">${line(cat ? 'M84 -110 Q80 -103 72 -105' : croc ? 'M120 -102 Q96 -100 72 -105' : 'M95 -106 Q86 -101 76 -105', '#2A1C16', 1.7)}</g><g class="tn-open">${path(cat ? 'M72 -105 Q80 -103 84 -108 Q82 -95 74 -97Z' : croc ? 'M72 -105 Q96 -100 118 -102 Q96 -86 74 -95Z' : 'M76 -105 Q86 -101 94 -105 Q88 -91 78 -96Z', '#5E2428')}</g>`}
            ${/floppy/.test(o.ears || 'floppy') ? (o.trunk ? path('M54 -130 C30 -136 14 -116 20 -90 C32 -80 50 -92 58 -112Z', dim(c, 0.14)) : ear) : ''}${beastEyes(cat ? 69 : croc ? 62 : 71, croc ? -116 : -119)}${o.horns ? line('M52 -133 C44 -140 44 -150 52 -156 M62 -134 C66 -142 74 -146 78 -154', '#D8CBB0', 4.4) : ''}${o.collar ? line('M26 -96 Q40 -80 58 -84', calm(o.collar, 0.75), 5.4) : ''}${o.hat ? put(56, -116, 1, toned(HATS[o.hat](o))) : ''}</g></g></g>`;
    }
    function bird(o) {
        const c = calm(o.top || '#F6F8FC', 0.75), dark = calm(o.low || '#A9B4C4', 0.75);
        return `<g class="tn-legs">${line('M-4 -22 V-1 M5 -22 V-1 M-4 -1 h7 M5 -1 h7', '#B98A4A', 2.6)}</g><g class="tn-body">${path('M-34 -38 L-66 -32 L-62 -24 L-30 -28Z', dark)}${path('M-44 -34 C-32 -54 -8 -62 12 -60 C18 -72 26 -78 36 -76 C46 -73 48 -62 42 -55 C34 -48 32 -36 20 -26 C4 -14 -28 -18 -44 -34Z', c)}${path('M-44 -34 C-24 -28 8 -28 30 -42 C27 -35 25 -30 20 -26 C4 -14 -28 -18 -44 -34Z', '#000000', 'opacity=".12"')}
            <g transform="translate(4 -54)"><g class="tn-wing">${path('M0 0 C-18 -8 -42 -2 -66 18 C-44 24 -16 24 2 12 C8 8 6 2 0 0Z', dark)}${line('M-54 15 C-36 12 -18 10 -4 6 M-44 19 C-30 18 -16 16 -4 11', '#000000', 1.3, 'opacity=".25"')}</g></g>
            <g class="tn-head">${path('M44 -70 L66 -65 L45 -62Z', '#C9964A')}<g class="tn-jaw">${path('M45 -63 L62 -63 L44 -58Z', '#A87A36')}</g><g class="tn-open">${path('M45 -63 L60 -57 L44 -57Z', '#A87A36')}</g>${beastEyes(37, -67)}</g></g>`;
    }

    // People that turn up often
    const CAST = {
        man: { top: '#5B8DEF' }, woman: { kind: 'woman', top: '#E5694D', dress: '#E5694D', style: 'bun', sash: '#FFD23F', bindi: 1 }, boy: { small: 1, top: '#FFB84D', low: '#3D6FE5', style: 'messy' }, girl: { kind: 'woman', small: 1, top: '#FF7AA2', dress: '#FF7AA2', style: 'plait' },
        farmer: { top: '#FFF6E3', low: '#D9A066', hat: 'turban', tache: '#2B2430' }, farmerw: { kind: 'woman', top: '#3DB88B', dress: '#3DB88B', hat: 'scarf', style: 'bun' }, worker: { top: '#3D8BE5', low: '#2F56B8', hat: 'hard' }, workerw: { kind: 'woman', top: '#F0803C', dress: '#F0803C', hat: 'hard', style: 'bun' },
        leader: { top: '#fff', low: '#EADFC8', robe: '#fff', hat: 'topi', glasses: 1 }, gandhi: { top: '#fff', low: '#B98A62', skin: '#B98A62', dress: '#fff', sash: '#F3EFE4', style: 'bald', glasses: 1, tache: '#9AA1AE' },
        king: { skin: '#F2C9A0', top: '#B4496A', robe: '#B4496A', sash: '#FFF6E3', hat: 'crown', beard: '#8E5633' }, queen: { kind: 'woman', skin: '#F2C9A0', top: '#8C5BD0', dress: '#8C5BD0', hat: 'crown', style: 'long', hair: '#8E5633' }, soldier: { skin: '#E9B98C', top: '#6B7A4C', low: '#56633B', hat: 'helmet' }, officer: { skin: '#F2C9A0', top: '#D9483B', low: '#fff', hat: 'bicorne', tache: '#8E5633', sash: '#fff' },
        euro: { skin: '#F2C9A0', top: '#3DB88B', low: '#6E4529', hair: '#8E5633' }, eurow: { kind: 'woman', skin: '#F2C9A0', top: '#5B8DEF', dress: '#5B8DEF', hair: '#C98E3E', style: 'long', apron: '#fff' }, trader: { top: '#B07BE0', low: '#4A5570', hat: 'turban', beard: '#2B2430', hold: 'coins' }, rich: { skin: '#E9B98C', top: '#2B2A3A', low: '#2B2A3A', hat: 'tophat', tie: '#D9483B', tache: '#2B2430' }, boss: { top: '#39425A', low: '#39425A', tie: '#E5484D', hair: '#59616F' },
        judge: { top: '#2B2A3A', robe: '#2B2A3A', style: 'curly', hair: '#EDF2FA', tie: '#fff', glasses: 1 }, police: { top: '#C9A46A', low: '#A8854E', hat: 'police', tache: '#2B2430' }, teacher: { kind: 'woman', top: '#3DB88B', dress: '#3DB88B', sash: '#FFD23F', style: 'bun', glasses: 1, bindi: 1 }, doctor: { top: '#fff', low: '#5B8DEF', robe: '#fff', glasses: 1 }, priest: { top: '#F0803C', robe: '#F0803C', style: 'bald', beard: '#EDF2FA' }, scientist: { top: '#fff', robe: '#fff', style: 'messy', hair: '#C8CEDA', glasses: 1 }, old: { top: '#8D94A3', low: '#59616F', style: 'side', hair: '#EDF2FA', glasses: 1 }, tiger: { kind: 'beast', top: '#F0A03C', low: '#7A4A1E', stripes: 1, ears: 'round', size: 1.15 }, weaver: { top: '#D9A066', low: '#8E5633', style: 'short', tache: '#59616F' }
    };
    const specOf = (id, cast) => ({ ...(CAST[cast?.[id]?.like || id] || {}), ...(cast?.[id] || {}) });
    const placeOf = name => toned((PLACES[name] || PLACES.board)());
    const thingOf = name => (THINGS[name] ? toned(THINGS[name]()) : '');
    const skyOf = sky => (sky ? sky.split(' ').map(s => toned(WEATHER[s]?.() || '')).join('') : '');
    const LENS = fade('radialGradient', 'cx=".5" cy=".46" r=".74"', [[0.5, '#0E0B14', 0], [1, '#0E0B14', 0.46]], f => box(0, 0, 800, 450, f)); // darker corners, like a film
    const SMALL = 0.82; // things next to people
    const drawOf = o => (o.kind === 'beast' ? beast(o) : o.kind === 'bird' ? bird(o) : person(o));

    // ---------- The stage ----------
    // A blackboard with words on it, for grammar. Each line can have **yellow** words, and start with "yes: " or "no: "
    const NOT_PEOPLE = ['at', 'sky', 'crowd', 'things', 'title', 'write'];
    const wide = s => [...s].reduce((n, c) => n + (c >= '\u0B80' && c <= '\u0BFF' ? 0.76 : 0.54), 0); // Tamil letters are wider
    const writing = lines => {
        const h = 200 / Math.max(3, lines.length), size = Math.min(h * 0.58, 34, ...lines.map(l => (/^(yes|no): /.test(l) ? 430 : 490) / wide(l.replace(/^(yes|no): |\*\*/g, ''))));
        return box(128, 14, 544, 224, '#8E5633', 8) + box(140, 26, 520, 200, '#2F6B57', 4) + lines.map((line, i) => {
            const [, mark, words] = line.match(/^(?:(yes|no): )?([\s\S]*)$/), plain = words.replace(/\*\*/g, ''), y = 126 + (i - (lines.length - 1) / 2) * h;
            const half = wide(plain) * size * 0.52, x = mark ? 418 : 400;
            return (mark === 'yes' ? `<path d="M${x - half - 44} ${y - 2} l9 10 l17 -21" fill="none" stroke="#8CE0A0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : mark ? `<path d="M${x - half - 42} ${y - 10} l20 20 m0 -20 l-20 20" fill="none" stroke="#FF9C8F" stroke-width="6" stroke-linecap="round"/>` : '')
                + `<text x="${x}" y="${y + size * 0.34}" text-anchor="middle" font-size="${size.toFixed(1)}" font-weight="600" fill="#F3FBF6">${words.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<tspan fill="#FFD86B">$1</tspan>')}</text>`;
        }).join('');
    };

    function stage(root, cast = {}) {
        root.innerHTML = `<div class="tn"><svg class="tn-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="tn-place"></g><g class="tn-write"></g><g class="tn-crowd"></g><g class="tn-things"></g><g class="tn-people"></g><g class="tn-weather"></g><g class="tn-lens">${LENS}</g></svg><div class="tn-bubble" hidden></div></div>`;
        const box = root.firstElementChild, $ = s => box.querySelector(s), bubble = $('.tn-bubble');
        // On a tall screen (phones) the picture grows upwards, so there's sky for the bubbles and nobody is cut off at the sides
        let height = 450;
        const fit = () => {
            const now = box.offsetWidth ? Math.round(Math.max(450, Math.min(630, 800 * box.offsetHeight / box.offsetWidth))) : 450;
            if (now === height) return;
            height = now;
            $('.tn-svg').setAttribute('viewBox', `0 ${450 - height} 800 ${height}`);
            $('.tn-lens').setAttribute('transform', `translate(0 ${450 - height}) scale(1 ${height / 450})`);
        };
        fit();
        new ResizeObserver(fit).observe(box);
        const people = {};
        let place = '', sky = '', things = '', crowd = '';

        function act(id, text) {
            const words = String(text).split(/\s+/).filter(Boolean), spec = specOf(id, cast);
            let p = people[id];
            if (words.includes('off')) {
                if (p) { p.el.classList.add('gone'); delete people[id]; setTimeout(() => p.el.remove(), 700); }
                return;
            }
            const fresh = !p;
            if (fresh) {
                const el = document.createElementNS('http://www.w3.org/2000/svg', 'g');
                el.setAttribute('class', 'tn-who');
                el.innerHTML = `<g class="tn-turn"><g class="tn-act">${oval(4, 1, spec.kind === 'beast' ? 62 : 40, 7, '#000', 'opacity=".26" class="tn-shade"')}<g class="tn-pose">${drawOf(spec)}</g></g></g>`;
                $('.tn-people').append(el);
                p = people[id] = { el, x: 50, y: 0, size: spec.small ? 0.78 : 1, mood: 'happy', left: false, spec };
                if (spec.size) p.size = spec.size;
            }
            const from = p.x, mood = words.filter(w => MOODS.includes(w)).pop(), poses = words.filter(w => POSES.includes(w));
            words.forEach(w => {
                if (/^-?\d+(\.\d+)?$/.test(w)) p.x = Number(w);
                else if (/^y=/.test(w)) p.y = Number(w.slice(2));
                else if (/^size=/.test(w)) p.size = Number(w.slice(5));
                else if (w === 'left') p.left = true;
                else if (w === 'right') p.left = false;
            });
            if (mood) p.mood = mood;
            const place = x => { p.el.style.transform = `translate(${x * 8}px, ${412 + p.y}px) scale(${p.size * 1.12})`; };
            const enter = words.includes('in-left') ? -14 : words.includes('in-right') ? 114 : null;
            const start = fresh ? enter ?? p.x : from, far = Math.abs(start - p.x);
            if (fresh) {
                p.el.style.transition = 'none';
                place(start);
                void p.el.getBoundingClientRect();
                if (enter === null) p.el.classList.add('pop');
            }
            const seconds = far ? Math.min(2.4, Math.max(0.7, far / 26)) : 0.6;
            p.el.style.transition = `transform ${seconds}s ${far ? 'linear' : 'ease'}`;
            if (far && !words.includes('left') && !words.includes('right')) p.left = p.x < start;
            p.el.setAttribute('class', `tn-who m-${p.mood} ${(poses.length ? poses : ['stand']).map(x => `p-${x}`).join(' ')} ${p.left ? 'left' : ''} ${far ? 'walk' : ''} ${fresh && enter === null ? 'pop' : ''} ${p.y < -20 || (far && p.spec.kind === 'bird') ? 'fly' : ''} ${p.spec.kind || 'person'}`);
            p.el.querySelector('.tn-mouth')?.setAttribute('d', MOUTHS[p.mood]);
            place(p.x);
            clearTimeout(p.timer);
            if (far) p.timer = setTimeout(() => p.el.classList.remove('walk'), seconds * 1000);
        }

        function show(shot) {
            quiet();
            $('.tn-write').innerHTML = shot.write ? `<g class="tn-new">${writing(shot.write)}</g>` : '';
            if (shot.at && shot.at !== place) {
                place = shot.at;
                late = /dark|late/.test(shot.sky || '');
                $('.tn-place').innerHTML = `<g class="tn-new">${placeOf(place)}</g>`;
                Object.keys(people).forEach(id => { if (!(id in shot)) { people[id].el.remove(); delete people[id]; } });
                if (!shot.things) shot = { ...shot, things: [] };
                shot = { sky: '', crowd: '', ...shot };
            }
            if ('sky' in shot && shot.sky !== sky) { sky = shot.sky; $('.tn-weather').innerHTML = skyOf(sky); }
            if ('crowd' in shot && shot.crowd !== crowd) {
                crowd = shot.crowd;
                const looks = ['man', 'woman', 'farmer', 'worker', 'girl', 'leader', 'workerw', 'boy', 'old'], abroad = ['euro', 'eurow', 'worker', 'euro', 'old', 'eurow', 'boy', 'euro', 'girl'];
                $('.tn-crowd').innerHTML = !crowd ? '' : many(9, i => {
                    const o = CAST[(/abroad/.test(crowd) ? abroad : looks)[i]], mood = /angry/.test(crowd) ? 'angry' : /sad/.test(crowd) ? 'sad' : 'happy';
                    return `<g transform="translate(${40 + i * 90} ${372 + (i % 2) * 14}) scale(${o.small ? 0.62 : 0.76})"><g class="tn-who m-${mood} ${/up|angry/.test(crowd) ? `p-up ${i % 3 ? 'one' : ''}` : 'p-stand'} ${i > 4 ? 'left' : ''} crowd ${o.kind || 'person'}" style="--d:${(i * 0.37) % 1.3}s"><g class="tn-turn"><g class="tn-act"><g class="tn-pose">${person(o, true).replace('class="tn-mouth"', `class="tn-mouth" d="${MOUTHS[mood]}"`)}</g></g></g></g></g>`;
                });
            }
            if (shot.things && JSON.stringify(shot.things) !== things) {
                things = JSON.stringify(shot.things);
                $('.tn-things').innerHTML = shot.things.map(([name, x = 70, y = 0, s = 1, how = '']) => `<g transform="translate(${x * 8} ${412 + y}) scale(${s * SMALL})">${y > -14 ? oval(0, 1, 46, 5, '#000', 'opacity=".2"') : ''}<g class="tn-thing ${how}">${thingOf(name)}</g></g>`).join('');
            }
            Object.entries(shot).forEach(([k, v]) => { if (!NOT_PEOPLE.includes(k)) act(k, v); });
        }

        function quiet() {
            bubble.hidden = true;
            box.querySelectorAll('.talk').forEach(x => x.classList.remove('talk'));
        }
        function say(id, text) {
            quiet();
            const p = people[id];
            bubble.innerHTML = rich(text);
            bubble.hidden = false;
            kit.replay(bubble, 'fresh');
            if (!p) { bubble.style.cssText = 'left:50%;top:14%;transform:translateX(-50%)'; bubble.classList.add('none'); return; }
            p.el.classList.add('talk');
            // Where the heads will be, even if they're still walking there
            const svg = $('.tn-svg').getBoundingClientRect(), a = box.getBoundingClientRect(), scale = a.width / box.offsetWidth || 1, k = Math.max(svg.width / 800, svg.height / height) / scale;
            const middle = o => (svg.left - a.left + svg.width / 2) / scale + (o.x * 8 - 400) * k;
            const tallOf = o => (o.spec.kind === 'bird' ? 84 : o.spec.kind === 'beast' ? 146 : o.el.classList.contains('p-lie') ? 66 : (o.spec.hat === 'tophat' ? 236 : o.spec.hat ? 222 : 212) - (o.el.classList.contains('p-sit') ? 47 : 0)) * o.size * 1.12;
            const topOf = o => (svg.bottom - a.top) / scale - (38 - o.y + tallOf(o)) * k;
            const w = bubble.offsetWidth, h = bubble.offsetHeight, W = box.offsetWidth, x = middle(p), top = topOf(p) - h - 12;
            const others = Object.values(people).filter(o => o !== p && !o.el.classList.contains('gone')), side = l => Math.max(8, Math.min(W - w - 8, l));
            const clear = (l, t) => others.every(o => { const r = 24 * o.size * k, c = middle(o) + ({ bird: 37, beast: 60 }[o.spec.kind] || 0) * (o.left ? -1 : 1) * o.size * k, y = topOf(o); return l > c + r || l + w < c - r || t + h < y + 2 || t > y + 50 * o.size * k; });
            // Straight above them if that hides nobody's face, or else a bit to the side, or higher up
            const high = Math.min(...others.map(topOf), topOf(p)) - h - 12, tries = [[side(x - w / 2), top]];
            for (let n = 1; n < 10; n++) tries.push([side(x - w / 2 - n * w / 20), top], [side(x - w / 2 + n * w / 20), top]);
            if (high >= 6) tries.push([side(x - w / 2), high]);
            const [left, at] = tries.find(([l, t]) => clear(l, Math.max(6, t))) || tries[0];
            bubble.classList.remove('none');
            bubble.style.cssText = `left:${left}px;top:${Math.max(6, at)}px;--tail:${Math.max(18, Math.min(w - 18, x - left))}px`;
        }
        return { show, say, quiet, el: box };
    }

    const still = (shot, cast) => {
        late = /dark|late/.test(shot.sky || '');
        const people = Object.entries(shot).filter(([k]) => !NOT_PEOPLE.includes(k)).map(([id, text]) => {
            const o = specOf(id, cast), mood = text.split(' ').filter(w => MOODS.includes(w)).pop() || 'happy', pose = text.split(' ').find(w => POSES.includes(w)) || 'stand', x = Number(text.match(/(?:^|\s)(-?\d+)/)?.[1] ?? 50), y = Number(text.match(/y=(-?\d+)/)?.[1] || 0);
            return `<g transform="translate(${x * 8} ${412 + y}) scale(${(o.size || (o.small ? 0.78 : 1)) * 1.24})"><g class="tn-who m-${mood} p-${pose} ${/left/.test(text) ? 'left' : ''} ${o.kind || 'person'}"><g class="tn-turn"><g class="tn-act"><g class="tn-pose">${drawOf(o).replace('class="tn-mouth"', `class="tn-mouth" d="${MOUTHS[mood]}"`)}</g></g></g></g></g>`;
        }).join('');
        return `<svg class="tn-svg tn-still" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${placeOf(shot.at)}${shot.write ? writing(shot.write) : ''}${(shot.things || []).map(([n, x = 70, y = 0, s = 1]) => put(x * 8, 412 + y, s * SMALL, thingOf(n))).join('')}${people}${skyOf(shot.sky)}${LENS}</svg>`;
    };

    // ---------- Choosing a scene for a line by itself ----------
    // The first match wins, so the most telling words come first. [words, place, who's there]
    const W = s => new RegExp(`(?<!\\w)(?:${s})(?!\\w)`, 'i');
    const SCENES = [
        ['salt|dandi', 'shore', 'gandhi woman farmer'], ['jallianwala|martial law|police|arrest\\w*|jail\\w*|prison\\w*|imprison\\w*|censor\\w*', 'prison', 'police leader'],
        ['spinning|khadi|charkha|weav\\w*|handloom\\w*|yarn', 'village', 'weaver woman'], ['print\\w*|press|gutenberg|newspapers?|pamphlets?|magazines?|journals?|almanac\\w*|novels?', 'press', 'euro eurow'],
        ['guillotine|napoleon\\w*|bismarck|garibaldi|army|armies|soldiers?|troops|battles?|wars?|fought|defeat\\w*|conquer\\w*|invad\\w*|unification', 'battle', 'soldier'],
        ['kings?|monarch\\w*|emperors?|queens?|throne|kaiser|aristocra\\w*|dynast\\w*|nobles?', 'palace', 'king queen'], ['congress of vienna|treat(?:y|ies)|conference|bretton woods|imf|world bank|wto|coalition\\w*|agreement|negotiat\\w*', 'meeting', 'boss rich leader'],
        ['vot\\w*|elections?|ballot\\w*|polling|electoral', 'polling', 'woman man'], ['courts?|judges?|judiciary|supreme|high court|consumer commission\\w*|redress\\w*', 'court', 'judge woman'],
        ['parliament|assembl\\w*|constitution\\w*|governments?|ministers?|federal\\w*|federation|legislat\\w*|union list|state list|concurrent|panchayat\\w*|decentrali\\w*|part(?:y|ies)|power.sharing|democra\\w*|secular\\w*', 'parliament', 'leader woman'],
        ['temples?|mosques?|church\\w*|religio\\w*|hindus?|muslims?|christians?|catholic|pope|communal\\w*|priests?|god|tamils?|sinhala|buddh\\w*', 'temple', 'priest man woman'],
        ['dams?|reservoirs?|hydro\\w*|multi-?purpose', 'dam', 'worker farmer'], ['mines?|mining|minerals?|coal|ores?|mica|bauxite|manganese|limestone|petroleum|crude', 'mine', 'worker'],
        ['ships?|sail\\w*|voyages?|columbus|slaves?|silk routes?|colon\\w*|east india company|merchants?', 'sea', ''], ['ports?|harbours?|exports?|imports?|dock\\w*|containers?', 'harbour', 'worker trader'],
        ['railways?|trains?|metro', 'rail', 'man woman'], ['roads?|highways?|trucks?|transport\\w*|corridor|quadrilateral', 'road', 'worker'], ['airways|air travel|aeroplanes?|airlines?', 'clouds', ''],
        ['machines?|spinning jenny|steam engine|assembly line|automobile\\w*|ford\\w*|electronics?|computers?|software', 'works', 'worker workerw'],
        ['factor(?:y|ies)|industr\\w*|mills?|manufactur\\w*|smoke|pollut\\w*|chimneys?|steel|cement', 'factory', 'worker workerw'],
        ['wells?|groundwater|water|rainwater|irrigat\\w*|rivers?|canals?|tanks?|johads?', 'river', 'farmer farmerw'], ['forests?|trees?|chipko|wildlife|species|tigers?|biodiversity|animals?|sacred grove\\w*|deforest\\w*', 'forest', 'woman girl'],
        ['desert|arid|dry|drought\\w*|rajasthan', 'desert', 'farmer'], ['mountains?|hills?|himalaya\\w*|terrace\\w*|slopes?|landslide\\w*', 'mountain', 'farmer'],
        ['farm\\w*|peasants?|crops?|rice|wheat|agricultur\\w*|soils?|harvest\\w*|land|cultivat\\w*|landlords?|rabi|kharif|zaid|millets?|sugarcane|cotton|tea|jute|plantation\\w*|rubber|corn|corn laws?|potato\\w*|cattle|rinderpest|primary sector', 'field', 'farmer farmerw'],
        ['loans?|banks?|credit|deposits?|cheques?|rbi|collateral|interest|self.help', 'bank', 'boss farmerw'], ['shops?|shopkeepers?|consumers?|hallmark|isi|agmark|mrp|adulterat\\w*|bill|warranty', 'shop', 'trader woman'],
        ['markets?|sellers?|buyers?|traders?|trade|sell\\w*|sold|buy\\w*|money|coins?|barter|goods|prices?', 'market', 'trader woman'], ['hospitals?|doctors?|health\\w*|infant|mortality|disease\\w*|plague|medicine\\w*', 'hospital', 'doctor woman'],
        ['schools?|literacy|teachers?|students?|education|class', 'class', 'teacher boy girl'], ['offices?|services?|tertiary|jobs?|employ\\w*|company|companies|mncs?|multinational\\w*|call centres?', 'office', 'boss woman'],
        ['caste\\w*|women|girls?|gender|patriarch\\w*|feminis\\w*|housework|famil\\w*|homes?|household\\w*|children|mothers?', 'room', 'woman man girl'], ['poor|poverty|hung\\w*|famine|unemploy\\w*|slums?|debt', 'poor', 'farmer girl'],
        ['world|global\\w*|countr(?:y|ies)|continents?|earth|planet|nations?|europe\\w*|america\\w*|migrat\\w*', 'globe', 'euro woman'], ['gandhi\\w*|satyagraha|boycott\\w*|swaraj|khilafat|congress|protest\\w*|movements?|strikes?|march\\w*|rall(?:y|ies)|demonstrat\\w*|revolution\\w*|revolt\\w*|uprising\\w*|rebel\\w*', 'town', 'gandhi leader'],
        ['cit(?:y|ies)|towns?|streets?|urban|crowd\\w*|people|citizens?', 'town', 'man woman'], ['villages?|villagers?|rural|community|communities', 'village', 'farmer woman']
    ].map(([w, at, who]) => [W(w), at, who.split(' ').filter(Boolean)]);
    const PEOPLE = [['gandhi', 'gandhi\\w*'], ['king', 'kings?|emperors?|monarch\\w*|kaiser'], ['queen', 'queens?'], ['officer', 'napoleon\\w*|garibaldi|bismarck|cavour|generals?|british'], ['soldier', 'soldiers?|army|armies|troops'], ['judge', 'judges?|courts?'], ['police', 'police'], ['farmer', 'farmers?|peasants?|cultivators?'], ['worker', 'workers?|labour\\w*|miners?'],
        ['weaver', 'weavers?'], ['trader', 'traders?|sellers?|shopkeepers?|merchants?|moneylenders?'], ['rich', 'rich|landlords?|aristocra\\w*|industrialists?|capitalists?|owners?'], ['teacher', 'teachers?'], ['doctor', 'doctors?'], ['priest', 'priests?|pope|monks?'], ['scientist', 'scientists?|thinkers?|scholars?'], ['leader', 'leaders?|ministers?|nehru|ambedkar|politicians?|president'], ['woman', 'wom[ae]n|mothers?|wife|wives|girls?'], ['girl', 'child\\w*|girls?|daughters?'], ['boy', 'boys?|sons?|students?'], ['old', 'old people|elders?|grandfather']].map(([id, w]) => [id, W(w)]);
    const OBJECTS = [['wheel', 'spinning|khadi|charkha|yarn'], ['no', 'ban|banned|boycott\\w*|refus\\w*|not allowed|stopp?ed|never|forbid\\w*|censor\\w*'], ['placard', 'protest\\w*|demand\\w*|strikes?|movements?|rights?|satyagraha|march\\w*'], ['chain', 'slaves?|slavery|unfree|bonded|serf\\w*'], ['split', 'divid\\w*|split\\w*|separat\\w*|partition\\w*|conflict\\w*'], ['hands', 'together|share\\w*|sharing|unit(?:e|ed|y|ing)|join\\w*|agree\\w*|cooperat\\w*|alliance\\w*'], ['news', 'newspapers?|press|pamphlets?|news'], ['book', 'books?|read\\w*|literacy|novels?|bible|learn\\w*'], ['scroll', 'laws?|act|treat(?:y|ies)|constitution\\w*|rules?|agreement|code|rights'], ['bolt', 'electric\\w*|energy|power stations?|thermal'], ['drop', 'water|rain\\w*|irrigat\\w*'], ['sack', 'grains?|rice|wheat|food|crops?|harvest\\w*'], ['cloth', 'cloth\\w*|textiles?|cotton|silk|garments?'],
        ['down', 'fell|falls?|falling|declin\\w*|crash\\w*|collapse\\w*|less|lost|depression|cheaper'], ['up', 'rose|rises?|rising|grow\\w*|grew|increas\\w*|more|higher|boom\\w*|expand\\w*'], ['money', 'money|wages?|incomes?|loans?|tax\\w*|pay|paid|pric\\w*|rupees?|earn\\w*|rich|profits?|debts?'], ['phone', 'phones?|telephones?|communicat\\w*'], ['screen', 'computers?|internet|software|technolog\\w*'], ['plant', 'plants?|seeds?|soils?|conserv\\w*|sustain\\w*|trees?'], ['axe', 'cut|cutting|clear\\w*|logging|deforest\\w*'], ['gear', 'machines?|industr\\w*|engines?|production'], ['dead', 'killed|died|die|dead|deaths?|extinct\\w*'], ['bulb', 'ideas?|think\\w*|why|remember|question|means|imagine|how'], ['clock', 'years?|century|hours?|time|later|days?'], ['flagpole', 'flags?|nations?|national\\w*|independen\\w*'], ['heart', 'health\\w*|care|love\\w*|respect\\w*|equal\\w*'], ['sword', 'sword|blood and iron|fought|fights?|wars?'], ['crown', 'crown\\w*|throne']].map(([id, w]) => [id, W(w)]);
    const FOREIGN = /europe|france|french|german|ital|brit|england|english|belg|dutch|austria|prussia|paris|london|america|vienna|napoleon|luther|gutenberg/i;

    function direct(text, before) {
        const t = String(text).replace(/\*\*/g, ''), scene = SCENES.find(([w]) => w.test(t)), named = PEOPLE.filter(([, w]) => w.test(t)).map(([id]) => id);
        const thing = OBJECTS.find(([id, w]) => w.test(t) && !(id === 'sword' && scene?.[1] === 'battle'))?.[0];
        if (!scene && before && !named.length && !thing) return null; // nothing new to show, so stay with the scene that's there
        const at = scene?.[1] || before?.at || 'class';
        const angry = /angry|anger|protest|revolt|rebel|revolution|strike|march|demand|boycott|fought|conflict|riot|against/i.test(t), sad = /poor|hung|famine|sad|lost|killed|died|suffer|unemploy|debt|crisis|depression|crash|ruin|slave|not allowed|excluded|discriminat|unfair/i.test(t), scared = /fear|afraid|danger|threat|attack/i.test(t);
        const mood = scared ? 'scared' : sad ? 'sad' : angry ? 'angry' : 'happy', indian = /india|gandhi|congress|nehru|swaraj|satyagraha|khadi|rupee|bengal|bombay|madras|delhi|punjab|dalit|adivasi/i.test(t), abroad = !indian && (FOREIGN.test(t) || !!before?.abroad);
        let who = [...new Set([...named, ...(at === 'sea' || at === 'clouds' ? [] : scene?.[2] || (at === 'class' ? ['teacher', 'boy'] : named.length ? [] : before?.who || []))])].slice(0, thing ? 2 : 3);
        if (abroad) who = [...new Set(who.map(id => ({ woman: 'eurow', farmerw: 'eurow', farmer: 'euro', man: 'euro', weaver: 'euro', leader: 'boss', trader: 'rich', gandhi: 'euro' }[id] || id)))];
        const spots = thing ? [[34], [22, 78]][who.length - 1] || [50] : [[50], [32, 68], [22, 50, 78]][who.length - 1] || [];
        const shot = { at, crowd: '', sky: /monsoon|rain(?!water)|flood/i.test(t) ? 'rain' : /night|dark/i.test(t) ? 'dark' : '', things: thing ? [[thing, who.length === 1 ? 64 : 50, at === 'sea' || at === 'clouds' ? -20 : who.length ? -6 : 0, 1.45, 'pop']] : [] };
        const crowded = /protest|revolution|movement|crowd|people|citizens|march|rall|mass|thousands|millions|population|nation/i.test(t);
        if (crowded && ['town', 'parliament', 'village', 'globe', 'battle', 'shore', 'field', 'polling', 'factory'].includes(at)) shot.crowd = `${angry ? 'angry up' : sad ? 'sad' : 'up'}${abroad ? ' abroad' : ''}`;
        who.forEach((id, i) => {
            const pose = angry ? 'up' : mood === 'sad' ? 'stand' : ['point', 'wave', 'think', 'hips'][(t.length + i) % 4], x = spots[i] ?? 50;
            shot[id] = `${x} ${mood} ${pose} ${x > 50 ? 'left' : 'right'}${!before || before.at === at ? '' : i === 0 ? ' in-left' : i === who.length - 1 ? ' in-right' : ''}`;
        });
        if (before?.at === at) before.who?.forEach(id => { if (!who.includes(id)) shot[id] = 'off'; });
        return { shot, at, who, abroad };
    }

    window.LearnToon = { stage, still, direct, cast: CAST, places: Object.keys(PLACES), things: Object.keys(THINGS), moods: MOODS, poses: POSES, weather: Object.keys(WEATHER) };

    // ---------- As a picture in the step by step lessons ----------
    // shots: [[words, shot], ...]. Words that start with someone's name ("lencho: ...") are said by them
    const lineOf = (text, cast) => { const m = String(text).match(/^(\w+): ([\s\S]+)$/); return m && (cast?.[m[1]] || CAST[m[1]]) ? { who: m[1], text: m[2] } : { text }; };
    window.LearnToon.lineOf = lineOf;
    window.LearnVisuals.add('toon', (el, spec) => {
        el.innerHTML = `<div class="tn-box"></div><div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm" data-back>Back</button><button type="button" class="btn secondary-btn btn-sm lv-nudge" data-next>Next</button></div>${kit.captionHtml('')}`;
        const s = stage(el.querySelector('.tn-box'), spec.cast), back = el.querySelector('[data-back]'), next = el.querySelector('[data-next]');
        let at = 0;
        const go = i => {
            // Going back replays from the start so everyone is where they should be
            const from = i > at || !i ? i : 0;
            for (let n = from; n <= i; n++) s.show(spec.shots[n][1] || {});
            at = i;
            const { who, text } = lineOf(spec.shots[i][0], spec.cast);
            if (who) s.say(who, text);
            kit.say(el, who ? '' : text);
            back.disabled = !at;
            next.textContent = at === spec.shots.length - 1 ? 'Start again' : 'Next';
        };
        next.addEventListener('click', () => { next.classList.remove('lv-nudge'); go((at + 1) % spec.shots.length); });
        back.addEventListener('click', () => go(at - 1));
        go(0);
    });
})();
