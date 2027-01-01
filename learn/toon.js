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
    const INK = '#2B2A3A';

    // ---------- Places ----------
    // On an 800 x 450 board. People stand at y = 412
    const box = (x, y, w, h, fill, r = 0, more = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${more}></rect>`;
    const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}></circle>`;
    const oval = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}></ellipse>`;
    const path = (d, fill = 'none', more = '') => `<path d="${d}" fill="${fill}" ${more}></path>`;
    const line = (d, colour, width = 4) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"></path>`;
    const put = (x, y, s, inside, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="${cls}">${inside}</g></g>`;
    const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

    const air = (a = '#9BDCFF', b = '#D9F3FF') => box(-400, -400, 1600, 900, a) + oval(400, 330, 760, 190, b);
    const sun = (x = 690, y = 70) => `<g class="tn-sun">${dot(x, y, 58, '#FFE58A', 'opacity=".45"')}${dot(x, y, 38, '#FFD23F')}</g>`;
    const cloud = (x, y, s = 1, c = '#fff') => put(x, y, s, oval(0, 0, 50, 21, c) + dot(-20, -13, 21, c) + dot(12, -20, 26, c), 'tn-cloud');
    const hills = (c1, c2, y = 300) => oval(170, y + 90, 330, 130, c1) + oval(610, y + 100, 380, 150, c2);
    const ground = (c, y = 340, d = '') => box(-400, y, 1600, 600, c) + (d ? oval(400, y + 2, 640, 9, d) : '');
    const tree = (x, y, s = 1, c = '#4FAE5B') => put(x, y, s, box(-8, -64, 16, 66, '#8A5A3C', 5) + `<g class="tn-sway">${dot(-24, -84, 32, c)}${dot(24, -84, 32, c)}${dot(0, -112, 38, c)}${dot(-10, -118, 14, '#fff', 'opacity=".14"')}</g>`);
    const pine = (x, y, s = 1, c = '#2F7D5B') => put(x, y, s, box(-6, -22, 12, 24, '#7A4E34') + path('M0 -140 L34 -76 H-34Z M0 -108 L42 -44 H-42Z M0 -76 L50 -14 H-50Z', c));
    const palm = (x, y, s = 1) => put(x, y, s, line('M0 0 Q14 -60 4 -120', '#9A6B43', 12) + `<g class="tn-sway">${['M4 -120 Q-40 -150 -70 -110', 'M4 -120 Q50 -152 78 -112', 'M4 -120 Q-28 -170 -62 -160', 'M4 -120 Q36 -172 68 -160'].map(d => line(d, '#3F9E5A', 13)).join('')}</g>`);
    const windowOf = (x, y, w = 24, h = 26, c = '#BDE7FF') => box(x, y, w, h, c, 3, `stroke="${INK}" stroke-opacity=".25" stroke-width="3"`);
    const house = (x, y, s = 1, wall = '#FFE3B8', roof = '#D9694B') => put(x, y, s, box(-60, -80, 120, 80, wall, 3) + path('M-76 -76 L0 -132 L76 -76Z', roof) + box(-13, -46, 26, 46, '#8A5A3C', 3) + windowOf(-48, -58) + windowOf(24, -58));
    const hut = (x, y, s = 1) => put(x, y, s, box(-52, -62, 104, 62, '#D9A066', 4) + path('M-78 -56 Q0 -150 78 -56Z', '#C08A3E') + line('M-50 -74 L-60 -58 M-22 -96 L-28 -58 M8 -100 L6 -58 M36 -84 L42 -58', '#A8742E', 4) + box(-14, -44, 28, 44, '#6E4529', 3));
    const block = (x, y, w, h, c) => box(x, y - h, w, h, c, 4) + many(Math.floor(h / 38), r => many(Math.floor(w / 30), i => windowOf(x + 9 + i * 30, y - h + 12 + r * 36, 14, 18, (r + i) % 3 ? '#FFF1B0' : '#BDE7FF')));
    const crops = (y, c = '#F2C14E', stem = '#8BA63A') => many(4, r => many(17, i => `<g class="tn-sway" style="animation-delay:-${(i * 7 + r * 5) % 13 / 4}s">${line(`M${-20 + i * 52 + r * 18} ${y + r * 21} v-28`, stem, 4)}${oval(-20 + i * 52 + r * 18, y - 32 + r * 21, 6, 13, c)}</g>`));
    const flag = (x, y, c = '#E5484D', s = 1) => put(x, y, s, line('M0 0 V-120', '#7A5A44', 6) + `<g class="tn-flag">${path('M2 -118 q22 -12 42 0 t42 0 v44 q-20 12 -42 0 t-42 0z', c)}</g>`);
    const dome = (x, y, s, c) => put(x, y, s, box(-150, -84, 300, 84, c, 3) + many(9, i => box(-138 + i * 32, -74, 12, 74, '#fff', 3, 'opacity=".75"')) + box(-164, -98, 328, 18, '#fff', 4) + path('M-62 -98 Q-62 -176 0 -182 Q62 -176 62 -98Z', c) + box(-5, -212, 10, 34, '#fff') + box(-170, -8, 340, 12, '#EADFC8', 3));
    const wave = (y, c, slow = '') => `<g class="tn-wave ${slow}">${path(`M-500 ${y} ${'q 30 -16 60 0 t 60 0 '.repeat(15)} V900 H-500Z`, c)}</g>`;
    const ship = (x, y, s = 1) => put(x, y, s, path('M-110 -28 H112 L84 26 H-80Z', '#8A4F34') + box(-110, -36, 222, 10, '#B9714B', 4) + line('M-30 -34 V-168 M46 -34 V-138', '#6E4529', 7) + path('M-26 -160 Q34 -124 -26 -60Z M50 -132 Q94 -104 50 -54Z', '#FFF6E3') + path('M-34 -150 Q-84 -112 -34 -60Z', '#F3E2BF') + path('M-30 -186 l28 9 l-28 9z', '#E5484D'), 'tn-bob');
    const smoke = (x, y, c = '#8C93A3') => many(4, i => dot(x, y, 15, c, `class="tn-smoke" style="animation-delay:-${i * 0.9}s"`));
    const gear = (x, y, r, c) => `<g transform="translate(${x} ${y})"><g class="tn-spin">${many(8, i => box(-r * 0.17, -r * 1.22, r * 0.34, r * 0.5, c, 3, `transform="rotate(${i * 45})"`))}${dot(0, 0, r, c)}${dot(0, 0, r * 0.42, '#fff', 'opacity=".55"')}</g></g>`;
    const inside = (wall, floor, trim = '#fff') => box(-400, -400, 1600, 900, wall) + box(-400, 326, 1600, 600, floor) + box(-400, 318, 1600, 11, trim, 0, 'opacity=".55"');
    const frame = (x, y, w, h, c = '#BDE7FF', inner = '') => box(x - 7, y - 7, w + 14, h + 14, '#A36B45', 5) + box(x, y, w, h, c, 2) + inner;
    let late = false; // windows show the night when the scene's sky is 'dark' or 'late' ('late' leaves the lights on)
    const pane = (x, y) => frame(x, y, 110, 100, late ? '#2B3566' : '#AEE3FF', dot(x + 84, y + 24, 13, late ? '#FFF2C2' : '#FFD23F') + (late ? dot(x + 20, y + 20, 2, '#fff') + dot(x + 38, y + 34, 2, '#fff') + dot(x + 66, y + 14, 2, '#fff') : '') + oval(x + 40, y + 98, 40, 26, late ? '#3E5B5E' : '#7CC576') + box(x + 52, y, 6, 100, '#A36B45') + box(x, y + 47, 110, 6, '#A36B45'));
    const table = (x, y, w, c = '#B9774A') => box(x - w / 2, y, w, 15, c, 5) + box(x - w / 2 + 12, y + 14, 12, 66, '#8E5633') + box(x + w / 2 - 24, y + 14, 12, 66, '#8E5633');
    const shelf = (x, y, w, rows = 3) => box(x, y, w, rows * 54 + 8, '#9C6440', 5) + many(rows, r => box(x + 7, y + 7 + r * 54, w - 14, 46, '#6E4529', 2) + many(Math.floor((w - 20) / 15), i => box(x + 11 + i * 15, y + 14 + r * 54 + (i * 7 + r * 5) % 11, 11, 39 - (i * 7 + r * 5) % 11, ['#E5484D', '#5B8DEF', '#FFD23F', '#3DB88B', '#B07BE0'][(i + r * 2) % 5], 1)));
    const lamp = (x, y = 0) => line(`M${x} -20 V${y + 46}`, INK, 3) + path(`M${x - 28} ${y + 70} Q${x} ${y + 22} ${x + 28} ${y + 70}Z`, '#FFB84D') + oval(x, y + 72, 20, 6, '#FFF6CF');
    const bars = many(15, i => box(-10 + i * 58, -20, 9, 380, '#59616F', 3));
    const engine = put(520, 372, 1.05, box(-300, -92, 130, 76, '#3DB88B', 6) + box(-160, -92, 130, 76, '#FFB84D', 6) + many(6, i => windowOf(-288 + i * 40 + (i > 2 ? 20 : 0), -78, 26, 30)) + box(-20, -78, 128, 62, '#D9483B', 8) + box(-20, -124, 54, 100, '#B8372B', 6) + windowOf(-8, -112, 30, 28) + box(74, -112, 20, 40, INK, 4) + path('M108 -40 l26 26 h-26z', INK) + many(8, i => dot(-282 + i * 55, -10, 16, INK) + dot(-282 + i * 55, -10, 6, '#C8CEDA')) + smoke(84, -124), 'tn-chug');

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
        prison: () => inside('#8B93A2', '#6B7280') + many(6, r => many(10, i => box(i * 84 - (r % 2) * 42, 20 + r * 50, 80, 46, '#969EAD', 3))) + bars + box(-20, 100, 840, 9, '#59616F'),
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
        globe: () => box(-400, -400, 1600, 900, '#33407A') + many(34, i => dot((i * 137) % 820, (i * 71) % 420, 1.5 + i % 3, '#fff', 'class="tn-twinkle"')) + dot(400, 215, 156, '#5BB5EE') + `<g>${path('M300 120 q40 -44 90 -24 q18 26 -20 42 q-6 40 -46 34 q-34 -14 -24 -52z M430 150 q50 -34 88 6 q14 50 -28 62 q-10 54 -40 40 q-6 -40 -26 -52 q-14 -30 6 -56z M320 250 q36 -10 46 26 q0 46 -26 56 q-30 -36 -20 -82z', '#6CC36A')}</g>` + dot(346, 160, 60, '#fff', 'opacity=".12"') + ground('#5C6AAE', 390),
        hospital: () => inside('#DDF3F0', '#B7CFD4') + box(336, 44, 128, 86, '#fff', 8) + box(388, 56, 24, 62, '#E5484D', 3) + box(369, 75, 62, 24, '#E5484D', 3) + pane(100, 90) + pane(590, 90) + box(500, 286, 240, 40, '#fff', 10) + box(490, 240, 14, 110, '#9AA1AE', 4) + box(736, 260, 14, 90, '#9AA1AE', 4) + box(560, 280, 180, 48, '#8FD1C6', 10),
        temple: () => air('#FFD9A8', '#FFEFD6') + sun() + put(210, 344, 1.1, box(-90, -90, 180, 90, '#F0B27A', 4) + path('M-74 -90 Q-40 -200 0 -222 Q40 -200 74 -90Z', '#E59A5C') + dot(0, -230, 10, '#FFD23F') + path('M-22 0 V-46 a22 22 0 0 1 44 0 V0Z', '#8E5633')) + put(590, 344, 1.1, box(-80, -84, 160, 84, '#EAF3EC', 4) + path('M-52 -84 Q-60 -150 0 -168 Q60 -150 52 -84Z', '#8FD1C6') + box(-98, -140, 16, 140, '#EAF3EC', 4) + box(82, -140, 16, 140, '#EAF3EC', 4) + path('M-20 0 V-42 a20 20 0 0 1 40 0 V0Z', '#5B9A8D')) + ground('#D9B77A', 342, '#E6C88F'),
        night: () => box(-400, -400, 1600, 900, '#25305E') + many(30, i => dot((i * 137) % 820, (i * 53) % 270, 1.4 + i % 3, '#fff', 'class="tn-twinkle"')) + dot(660, 80, 40, '#FFF2C2') + dot(644, 70, 36, '#25305E') + block(20, 344, 110, 180, '#3B4678') + block(160, 344, 120, 230, '#435089') + block(520, 344, 100, 170, '#3B4678') + block(650, 344, 130, 240, '#435089') + ground('#39406B', 342),
        clouds: () => air('#8FD2FF', '#CDEEFF') + sun() + cloud(110, 110, 1.2) + cloud(420, 70) + cloud(660, 210, 1.3) + cloud(200, 300, 1.5) + cloud(520, 370, 1.8) + cloud(60, 430, 1.8),
        storm: () => air('#4C5673', '#66718F') + cloud(120, 90, 1.8, '#39415A') + cloud(400, 70, 2.1, '#2F364D') + cloud(680, 110, 1.8, '#39415A') + `<g class="tn-flash">${path('M420 110 l-34 80 h30 l-24 82 70 -104 h-34 l30 -58z', '#FFE58A')}</g>`,
        cockpit: () => air('#8FD2FF', '#CDEEFF') + cloud(200, 120, 1.2) + cloud(560, 90, 1.4) + path('M-400 -400 H1200 V900 H-400Z M70 40 Q400 -10 730 40 L770 250 H30Z', '#4A5570', 'fill-rule="evenodd"') + box(-400, 250, 1600, 400, '#39425A') + many(7, i => dot(110 + i * 98, 306, 30, '#1F2536') + dot(110 + i * 98, 306, 30, 'none', 'stroke="#8D94A3" stroke-width="5"') + line(`M${110 + i * 98} 306 l${i % 2 ? 14 : -10} -14`, '#FF7A59', 4)),
        bus: () => box(-400, -400, 1600, 900, '#F3C24B') + many(4, i => box(30 + i * 192, 60, 168, 150, '#AEE3FF', 14) + `<g class="tn-pass">${oval(60 + i * 220, 206, 60, 40, '#7CC576')}</g>` + box(30 + i * 192, 60, 168, 150, 'none', 14, 'stroke="#A8742E" stroke-width="9"')) + box(-400, 34, 1600, 12, '#A8742E') + box(-400, 330, 1600, 400, '#A8742E') + many(4, i => box(40 + i * 192, 236, 120, 116, '#3D8BE5', 16) + box(40 + i * 192, 320, 120, 40, '#2F6DBB', 10)),
        lab: () => inside('#DCE6F7', '#A7B0C4') + shelf(50, 60, 180, 3) + box(280, 60, 230, 120, '#fff', 6) + line('M310 150 l40 -50 36 30 50 -54', '#5B8DEF', 6) + table(560, 300, 340, '#8D9CB8') + put(500, 300, 1, path('M-10 -62 h20 v24 l24 38 h-68 l24 -38z', '#BDE7FF') + path('M-20 -18 h40 l14 18 h-68z', '#6CC36A')) + put(610, 300, 1, box(-10, -58, 20, 58, '#FF9A9A', 9)),
        garden: () => air() + sun() + cloud(260, 76) + hills('#A8DB8F', '#8FCF7C') + tree(700, 340, 1.15) + ground('#7FC766', 334, '#98D880') + many(13, i => line(`M${20 + i * 62} 352 v-34`, '#fff', 11)) + line('M-10 330 H820', '#fff', 7) + many(16, i => put(30 + i * 52, 432 - (i % 3) * 13, 1, line('M0 0 v-18', '#4E9A4A', 4) + many(5, k => dot(Math.cos(k * 1.257) * 7, -22 + Math.sin(k * 1.257) * 7, 5, ['#FF7AA2', '#FFD23F', '#B07BE0', '#fff'][i % 4])) + dot(0, -22, 4, '#F0A03C'))),
        cliff: () => air() + sun(120, 74) + cloud(330, 74) + wave(330, '#5BB5EE', 'slow') + wave(376, '#3E9BDC') + path('M330 460 L352 340 Q360 326 380 326 H1200 V460Z', '#9A7B58') + box(368, 318, 800, 20, '#7CC576', 9),
        space: () => box(-400, -400, 1600, 900, '#1E1B4B') + many(46, i => dot((i * 137) % 820, (i * 61) % 430, 1.3 + i % 3, '#fff', 'class="tn-twinkle"')) + dot(660, 100, 58, '#E2724F') + dot(640, 84, 11, '#C95C3C') + dot(680, 122, 15, '#C95C3C') + ground('#5D4B8C', 356, '#7461A8') + box(80, 190, 200, 166, '#8D94A3', 14) + many(9, i => dot(110 + (i % 3) * 34, 220 + Math.floor(i / 3) * 34, 9, ['#FF7A59', '#FFD23F', '#6CC36A'][i % 3], 'class="tn-twinkle"')),
        zoo: () => inside('#A9BBA7', '#C2B08D') + tree(130, 330, 0.9) + bars,
        ruins: () => air('#F2B48C', '#F9D9B8') + many(5, i => box(70 + i * 150, 190 + (i % 2) * 60, 40, 160 - (i % 2) * 60, '#D8C3A0', 4)) + box(60, 176, 210, 20, '#C6AE87', 4) + ground('#C6A06A', 344),
        board: () => box(-400, -400, 1600, 900, '#5667C9') + oval(400, 150, 560, 300, '#6B7CE0') + ground('#4756B0', 372, '#5667C9'),
        bath: () => inside('#CFEDF2', '#9CC6CF') + many(5, r => many(11, i => box(i * 76 - 16, 10 + r * 62, 70, 56, '#DDF5F8', 4))) + line('M610 250 V200 q0 -20 24 -20 h20 v16', '#8D94A3', 9) + box(330, 262, 330, 100, '#fff', 40) + oval(495, 270, 152, 13, '#8FD2FF') + box(360, 354, 24, 18, '#8D94A3', 6) + box(606, 354, 24, 18, '#8D94A3', 6),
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
    const TOP = 'M-31 -138 A31 32 0 0 1 31 -138 Q22 -156 2 -153 Q-20 -157 -31 -138Z';
    const HAIR = {
        short: c => path(TOP, c), bald: () => '', side: c => oval(-29, -134, 6, 12, c) + oval(29, -134, 6, 12, c),
        long: c => path(TOP, c), bun: c => path(TOP, c) + dot(0, -174, 13, c), plait: c => path(TOP, c), curly: c => [[-27, -148], [-15, -162], [2, -168], [19, -161], [28, -147]].map(([x, y]) => dot(x, y, 13, c)).join(''),
        messy: c => path('M-33 -134 L-40 -154 L-25 -154 L-25 -174 L-9 -163 L2 -180 L11 -163 L27 -172 L26 -154 L40 -152 L32 -134 Q20 -156 0 -152 Q-20 -156 -33 -134Z', c)
    };
    const BACK = { long: c => box(-35, -156, 70, 70, c, 28), plait: c => line('M-25 -130 Q-40 -108 -33 -78', c, 13) + dot(-33, -74, 6, '#E5484D') };
    const HATS = {
        crown: () => put(0, -160, 0.55, THINGS.crown()), straw: () => oval(0, -154, 52, 10, '#E8C36A') + path('M-26 -156 Q-24 -186 0 -186 Q24 -186 26 -156Z', '#F2D488') + box(-26, -163, 52, 7, '#D9483B'),
        cap: () => path('M-32 -148 A32 28 0 0 1 32 -148Z', '#3D6FE5') + box(4, -153, 42, 8, '#2F56B8', 4), helmet: () => path('M-35 -146 A35 34 0 0 1 35 -146Z', '#6B7A4C') + box(-39, -150, 78, 8, '#56633B', 4),
        hard: () => path('M-33 -148 A33 32 0 0 1 33 -148Z', '#FFC21F') + box(-39, -152, 78, 8, '#F0A81E', 4) + box(-5, -180, 10, 30, '#F0A81E', 4), turban: () => oval(0, -158, 37, 19, '#F0803C') + line('M-31 -154 Q0 -182 31 -160 M-26 -148 Q6 -168 34 -152', '#D9651E', 4),
        tophat: () => oval(0, -154, 42, 7, INK) + box(-26, -206, 52, 52, INK, 4) + box(-26, -168, 52, 9, '#D9483B'), bicorne: () => path('M-54 -150 Q0 -210 54 -150 Q0 -168 -54 -150Z', '#27305A') + dot(0, -172, 7, '#E5484D'),
        police: () => path('M-34 -150 Q-38 -176 0 -178 Q38 -176 34 -150Z', '#2F56B8') + box(-36, -154, 72, 8, INK, 4) + dot(0, -164, 6, '#FFD23F'), topi: () => path('M-33 -148 L-26 -176 L28 -178 L33 -150Z', '#fff', 'stroke="#D5DBE5" stroke-width="3"'),
        scarf: () => path('M-36 -128 Q-40 -174 0 -174 Q40 -174 36 -128 Q24 -156 0 -156 Q-24 -156 -36 -128Z', '#E5694D'), bonnet: () => path('M-36 -128 Q-42 -176 0 -176 Q42 -176 36 -128 Q24 -154 0 -154 Q-24 -154 -36 -128Z', '#F5D7E3'),
        pilot: () => path('M-34 -134 Q-38 -174 0 -174 Q38 -174 34 -134 Q24 -154 0 -154 Q-24 -154 -34 -134Z', '#8E5633') + dot(-12, -160, 10, '#BDE7FF', 'stroke="#59616F" stroke-width="4"') + dot(12, -160, 10, '#BDE7FF', 'stroke="#59616F" stroke-width="4"'),
        space: () => dot(0, -140, 44, '#BDE7FF', 'opacity=".45" stroke="#C8CEDA" stroke-width="6"') + line('M0 -184 V-204', '#C8CEDA', 5) + dot(0, -206, 6, '#FF7A59')
    };
    const MOUTHS = { happy: 'M-11 -124 Q0 -111 11 -124', plain: 'M-8 -121 H8', sad: 'M-10 -117 Q0 -127 10 -117', angry: 'M-10 -118 Q0 -126 10 -118', scared: 'M-10 -118 q5 -6 10 0 t10 0', shock: 'M-6 -119 a6 8 0 1 0 12 0 a6 8 0 1 0 -12 0Z', cry: 'M-10 -116 Q0 -128 10 -116', love: 'M-12 -125 Q0 -109 12 -125Z', sleep: 'M-5 -120 h10', sly: 'M-10 -121 Q4 -112 12 -126' };
    const MOODS = Object.keys(MOUTHS);
    const POSES = ['stand', 'up', 'wave', 'point', 'pray', 'think', 'sit', 'lie', 'write', 'hug', 'run', 'hips', 'work', 'fall', 'sleepy', 'dance', 'hold'];

    const FACE = `<g class="tn-face"><g class="tn-eyes">${dot(-11, -139, 4.2, INK)}${dot(11, -139, 4.2, INK)}${dot(-9.6, -140.6, 1.4, '#fff')}${dot(12.4, -140.6, 1.4, '#fff')}</g>
        <g class="tn-shut">${line('M-15 -138 q4 4 8 0 M7 -138 q4 4 8 0', INK, 2.6)}</g>
        ${oval(-19, -128, 5.5, 3.6, '#FF7A7A', 'opacity=".38"')}${oval(19, -128, 5.5, 3.6, '#FF7A7A', 'opacity=".38"')}
        <path class="tn-brow l" d="M-17 -149 h11" stroke="${INK}" stroke-width="3" stroke-linecap="round"></path><path class="tn-brow r" d="M6 -149 h11" stroke="${INK}" stroke-width="3" stroke-linecap="round"></path>
        <path class="tn-mouth" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"></path><ellipse class="tn-open" cx="0" cy="-119" rx="7" ry="7" fill="#8C2F39"></ellipse>
        <g class="tn-tears">${oval(-13, -126, 3, 5, '#5BB5EE')}${oval(13, -126, 3, 5, '#5BB5EE')}</g></g>`;

    function person(o) {
        const skin = o.skin || '#C98A5B', top = o.top || '#5B8DEF', low = o.low || '#4A5570', hair = o.hair || '#2B2430', long = o.dress || o.robe;
        const leg = x => `<g transform="translate(${x} -52)"><g class="tn-leg ${x < 0 ? 'l' : 'r'}">${line('M0 0 V44', low, 15)}${oval(3, 49, 12, 6.5, o.shoes || '#3A3340')}</g></g>`;
        const arm = x => `<g transform="translate(${x} -96)"><g class="tn-arm ${x < 0 ? 'l' : 'r'}">${line('M0 0 V28', top, 14)}${line('M0 27 V38', skin, 11)}${dot(0, 43, 8, skin)}${x > 0 && o.hold ? put(0, 48, 0.5, THINGS[o.hold]()) : ''}</g></g>`;
        const style = HAIR[o.style] ? o.style : 'short';
        return `<g class="tn-legs">${leg(-10)}${leg(10)}</g><g class="tn-body">${(BACK[style] || (() => ''))(hair)}
            ${box(-23, -108, 46, 62, top, 15)}${long ? path(`M-23 -84 H23 L36 ${o.robe ? -8 : -26} Q0 ${o.robe ? 0 : -16} -36 ${o.robe ? -8 : -26}Z`, o.dress || o.robe) : box(-22, -58, 44, 14, low, 6)}
            ${o.sash ? path('M-22 -102 L4 -108 L24 -56 L6 -48Z', o.sash) : ''}${o.tie ? path('M-5 -106 H5 L7 -78 L0 -70 L-7 -78Z', o.tie) : ''}${o.apron ? box(-16, -88, 32, 46, o.apron, 5) : ''}
            ${arm(-23)}${arm(23)}
            ${o.headless ? '</g>' : `<g class="tn-head"><g transform="translate(0 -108) scale(${o.big || 1}) translate(0 108)">${box(-7, -114, 14, 12, skin)}${dot(-31, -134, 6, skin)}${dot(31, -134, 6, skin)}${dot(0, -138, 31, skin)}
            ${o.beard ? path('M-29 -134 Q-28 -98 0 -96 Q28 -98 29 -134 Q18 -122 0 -127 Q-18 -122 -29 -134Z', o.beard) : ''}${FACE}${o.tache ? path('M-15 -124 Q-6 -133 0 -127 Q6 -133 15 -124 Q5 -121 0 -124 Q-5 -121 -15 -124Z', o.tache) : ''}
            ${HAIR[style](hair)}${o.bindi ? dot(0, -151, 2.6, '#D9483B') : ''}${o.glasses ? `<g fill="none" stroke="${INK}" stroke-width="2.6">${dot(-11, -139, 9, 'none')}${dot(11, -139, 9, 'none')}${line('M-2 -139 H2', INK, 2.6)}</g>` : ''}${o.hat ? HATS[o.hat]() : ''}</g></g></g>`}`;
    }

    // ---------- Animals ----------
    // Facing right. ears: 'floppy', 'point' or 'round', plus stripes, wings, spikes, fat, collar, horns, tail: 'long', 'curl' or 'thick'
    function beast(o) {
        const c = o.top || '#C98E5E', dark = o.low || '#A06C42', fat = o.fat || 1;
        const leg = (x, cls) => `<g transform="translate(${x} -34)"><g class="tn-leg ${cls}">${line('M0 0 V28', dark, 13)}${oval(3, 31, 9, 5, dark)}</g></g>`;
        const ears = { floppy: path('M18 -114 Q2 -112 6 -84 Q18 -84 24 -104Z', dark) + path('M60 -114 Q78 -112 72 -86 Q60 -86 56 -104Z', dark), point: path('M16 -104 L18 -134 L38 -114Z M62 -104 L62 -134 L42 -114Z', c) + path('M21 -112 L22 -124 L31 -116Z', '#FFB8B8'), round: dot(18, -112, 11, c) + dot(60, -112, 11, c) + dot(18, -112, 5, '#FFB8B8') + dot(60, -112, 5, '#FFB8B8') }[o.ears || 'floppy'] || '';
        const tail = { long: line('M-46 -60 Q-84 -60 -78 -100', c, 9), curl: line('M-46 -62 Q-76 -66 -70 -86 Q-60 -96 -58 -82', c, 9), thick: path('M-40 -66 Q-96 -56 -112 -18 Q-78 -26 -40 -40Z', c) }[o.tail || 'long'];
        return `<g class="tn-legs">${leg(-32, 'l')}${leg(-16, 'r')}${leg(16, 'r')}${leg(32, 'l')}</g><g class="tn-body"><g class="tn-tail">${tail}</g>
            ${o.wings ? `<g class="tn-wing">${path('M-10 -76 Q-60 -150 -84 -96 Q-62 -100 -54 -82 Q-40 -90 -30 -72Z', dark)}</g>` : ''}
            ${oval(0, -54, 52, 27 * fat, c)}${oval(4, -44, 36, 14 * fat, '#fff', 'opacity=".28"')}${o.stripes ? line('M-32 -76 v24 M-14 -80 v28 M6 -80 v26', dark, 7) : ''}${o.spikes ? path('M-44 -72 l8 -18 10 14 8 -18 10 14 8 -17 10 16', '#F0803C') : ''}
            <g class="tn-head">${ears}${dot(39, -90, 29, c)}${o.stripes ? line('M39 -118 v12 M28 -115 l3 11 M50 -115 l-3 11', dark, 4) : ''}${oval(44, -80, 17, 12, '#fff', 'opacity=".75"')}
            <g transform="translate(40 45) ">${FACE}</g>${oval(44, -86, 5, 3.6, INK)}${o.horns ? line('M26 -114 q-10 -8 -6 -22 M54 -114 q10 -8 6 -22', '#EADFC8', 6) : ''}${o.collar ? line('M18 -72 Q30 -60 48 -62', o.collar, 7) : ''}${o.hat ? put(39, 47, 0.95, HATS[o.hat]()) : ''}</g></g>`;
    }
    function bird(o) {
        const c = o.top || '#F6F8FC', dark = o.low || '#A9B4C4';
        return `<g class="tn-legs">${line('M-5 -20 V0 M7 -20 V0', '#F0A03C', 4)}</g><g class="tn-body">${path('M-26 -40 L-58 -50 L-54 -30Z', dark)}${oval(0, -42, 34, 24, c)}
            <g transform="translate(-4 -50)"><g class="tn-wing">${path('M0 0 Q-30 -46 -56 -34 Q-34 -6 0 8Z', dark)}</g></g>
            <g class="tn-head">${dot(26, -66, 18, c)}${path('M41 -70 L62 -62 L41 -58Z', '#F0A03C')}<g transform="translate(28 14) scale(.58)"><g transform="translate(0 0)">${FACE}</g></g></g></g>`;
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
        root.innerHTML = `<div class="tn"><svg class="tn-svg" viewBox="0 0 800 450" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="tn-place"></g><g class="tn-write"></g><g class="tn-crowd"></g><g class="tn-things"></g><g class="tn-people"></g><g class="tn-weather"></g></svg><div class="tn-bubble" hidden></div></div>`;
        const box = root.firstElementChild, $ = s => box.querySelector(s), bubble = $('.tn-bubble');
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
                el.innerHTML = `<g class="tn-turn"><g class="tn-act">${oval(0, 0, 34, 7, '#000', 'opacity=".16" class="tn-shade"')}<g class="tn-pose">${drawOf(spec)}</g></g></g>`;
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
            p.el.setAttribute('class', `tn-who m-${p.mood} ${(poses.length ? poses : ['stand']).map(x => `p-${x}`).join(' ')} ${p.left ? 'left' : ''} ${far ? 'walk' : ''} ${fresh && enter === null ? 'pop' : ''} ${p.spec.kind || 'person'}`);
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
                $('.tn-place').innerHTML = `<g class="tn-new">${(PLACES[place] || PLACES.board)()}</g>`;
                Object.keys(people).forEach(id => { if (!(id in shot)) { people[id].el.remove(); delete people[id]; } });
                if (!shot.things) shot = { ...shot, things: [] };
                shot = { sky: '', crowd: '', ...shot };
            }
            if ('sky' in shot && shot.sky !== sky) { sky = shot.sky; $('.tn-weather').innerHTML = sky ? sky.split(' ').map(s => WEATHER[s]?.() || '').join('') : ''; }
            if ('crowd' in shot && shot.crowd !== crowd) {
                crowd = shot.crowd;
                const looks = ['man', 'woman', 'farmer', 'worker', 'girl', 'leader', 'workerw', 'boy', 'old'], abroad = ['euro', 'eurow', 'worker', 'euro', 'old', 'eurow', 'boy', 'euro', 'girl'];
                $('.tn-crowd').innerHTML = !crowd ? '' : many(9, i => {
                    const o = CAST[(/abroad/.test(crowd) ? abroad : looks)[i]], mood = /angry/.test(crowd) ? 'angry' : /sad/.test(crowd) ? 'sad' : 'happy';
                    return `<g transform="translate(${40 + i * 90} ${372 + (i % 2) * 14}) scale(${o.small ? 0.62 : 0.76})"><g class="tn-who m-${mood} ${/up|angry/.test(crowd) ? 'p-up' : 'p-stand'} crowd ${o.kind || 'person'}" style="--d:${(i * 0.37) % 1.3}s"><g class="tn-act"><g class="tn-pose">${person(o).replace('class="tn-mouth"', `class="tn-mouth" d="${MOUTHS[mood]}"`)}</g></g></g></g>`;
                });
            }
            if (shot.things && JSON.stringify(shot.things) !== things) {
                things = JSON.stringify(shot.things);
                $('.tn-things').innerHTML = shot.things.map(([name, x = 70, y = 0, s = 1, how = '']) => `<g transform="translate(${x * 8} ${412 + y}) scale(${s})"><g class="tn-thing ${how}">${THINGS[name] ? THINGS[name]() : ''}</g></g>`).join('');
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
            // Where their head will be, even if they're still walking there
            const svg = $('.tn-svg').getBoundingClientRect(), a = box.getBoundingClientRect(), k = Math.max(svg.width / 800, svg.height / 450), scale = a.width / box.offsetWidth || 1;
            const x = (svg.left - a.left + svg.width / 2 + (p.x * 8 - 400) * k) / scale, tall = p.spec.kind === 'bird' ? 92 : p.spec.kind === 'beast' ? 130 : p.el.classList.contains('p-lie') ? 70 : p.spec.hat === 'tophat' ? 214 : 184;
            const top = (svg.bottom - a.top - (450 - 412 - p.y + tall * p.size * 1.12) * k) / scale;
            const w = bubble.offsetWidth, h = bubble.offsetHeight, W = box.offsetWidth, left = Math.max(8, Math.min(W - w - 8, x - w / 2));
            bubble.classList.remove('none');
            bubble.style.cssText = `left:${left}px;top:${Math.max(6, top - h - 12)}px;--tail:${Math.max(18, Math.min(w - 18, x - left))}px`;
        }
        return { show, say, quiet, el: box };
    }

    const still = (shot, cast) => {
        late = /dark|late/.test(shot.sky || '');
        const people = Object.entries(shot).filter(([k]) => !NOT_PEOPLE.includes(k)).map(([id, text]) => {
            const o = specOf(id, cast), mood = text.split(' ').filter(w => MOODS.includes(w)).pop() || 'happy', pose = text.split(' ').find(w => POSES.includes(w)) || 'stand', x = Number(text.match(/(?:^|\s)(-?\d+)/)?.[1] ?? 50), y = Number(text.match(/y=(-?\d+)/)?.[1] || 0);
            return `<g transform="translate(${x * 8} ${412 + y}) scale(${(o.size || (o.small ? 0.78 : 1)) * 1.3})"><g class="tn-who m-${mood} p-${pose} ${/left/.test(text) ? 'left' : ''} ${o.kind || 'person'}"><g class="tn-turn"><g class="tn-act"><g class="tn-pose">${drawOf(o).replace('class="tn-mouth"', `class="tn-mouth" d="${MOUTHS[mood]}"`)}</g></g></g></g></g>`;
        }).join('');
        return `<svg class="tn-svg tn-still" viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(PLACES[shot.at] || PLACES.board)()}${shot.write ? writing(shot.write) : ''}${(shot.things || []).map(([n, x = 70, y = 0, s = 1]) => put(x * 8, 412 + y, s, THINGS[n]?.() || '')).join('')}${people}${shot.sky ? shot.sky.split(' ').map(s => WEATHER[s]?.() || '').join('') : ''}</svg>`;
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
