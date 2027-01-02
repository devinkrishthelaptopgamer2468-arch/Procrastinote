// More drawings of the real thing for Science: chemistry in the lab, and light and electricity. See real.js for how they work
(function () {
    'use strict';

    const { ART, draw } = window.LearnVisuals.art;
    const { path, line, dot, oval, label, part, from, only, stream, sun } = draw;
    const GLASS = 'var(--text-2)';
    const glass = (d, width = 3.5) => line(d, GLASS, width);
    const beaker = (x, y, w, h) => glass(`M${x - 6} ${y} H${x} V${y + h - 10} Q${x} ${y + h} ${x + 10} ${y + h} H${x + w - 10} Q${x + w} ${y + h} ${x + w} ${y + h - 10} V${y} H${x + w + 6}`);
    const liquid = (x, y, w, h, colour, more = '') => path(`M${x + 2} ${y} H${x + w - 2} V${y + h - 11} Q${x + w - 2} ${y + h - 2} ${x + w - 11} ${y + h - 2} H${x + 11} Q${x + 2} ${y + h - 2} ${x + 2} ${y + h - 11} Z`, colour, more);
    const flame = (x, y, more = '') => `<g class="${more}">${path(`M${x - 15} ${y} Q${x - 20} ${y - 26} ${x} ${y - 46} Q${x + 20} ${y - 26} ${x + 15} ${y} Z`, '#F58A2E', 'class="lv-flick"')}${path(`M${x - 8} ${y} Q${x - 10} ${y - 15} ${x} ${y - 26} Q${x + 10} ${y - 15} ${x + 8} ${y} Z`, '#FFD84D', 'class="lv-flick"')}</g>`;
    const burner = (x, y, more) => `${flame(x, y, more)}${path(`M${x - 8} ${y} h16 v34 h-16 Z M${x - 24} ${y + 34} h48 v7 h-48 Z`, '#8892A6')}`;
    const steam = (x, y, n = 3) => Array.from({ length: n }, (_, i) => `<g class="lv-bob" style="animation-delay:${i * 0.4}s">${line(`M${x + i * 22} ${y} q7 -9 0 -18 q-7 -9 0 -18`, '#AEB9C9', 4)}</g>`).join('');
    const bubbles = (spots, more = 'when') => spots.map(([x, y], i) => `<circle class="lv-fizz ${more}" cx="${x}" cy="${y}" r="${3 + i % 3}" style="animation-delay:${(i * 0.27).toFixed(2)}s"></circle>`).join('');
    const tag = (text, colour = '#F1F5F9', r = 13) => `<circle r="${r}" fill="${colour}" stroke="rgba(15,23,42,0.4)" stroke-width="1.5"></circle><text class="lv-dark" dy="0.35em" style="font-size:${text.length > 2 ? 9.5 : 12}px">${text}</text>`;

    // ---------- Chemistry ----------
    ART.lime = {
        h: 236,
        svg: `<g class="show">${liquid(110, 92, 150, 122, '#EEF1EA')}</g>${[[146, 198, 20, 14], [182, 200, 22, 13], [222, 197, 20, 15], [164, 180, 17, 12], [204, 178, 18, 12]].map(([x, y, a, b]) => `<g class="hide">${path(`M${x - a} ${y + b} L${x - a + 6} ${y - b + 4} L${x + 4} ${y - b} L${x + a} ${y} L${x + a - 4} ${y + b} Z`, '#F4F4EC', 'stroke="#9AA29A" stroke-width="2"')}</g>`).join('')}
            ${beaker(110, 60, 150, 156)}${bubbles([[140, 190], [170, 176], [200, 196], [228, 184], [156, 150], [214, 150], [186, 130]])}<g class="show">${steam(150, 52, 4)}</g>
            <g class="lv-move" style="--a:translate(64px,46px) rotate(0deg);--b:translate(84px,30px) rotate(58deg)">${path('M-26 -24 H26 V20 Q26 26 20 26 H-20 Q-26 26 -26 20 Z', '#7FC4FF', `stroke="${'#5B8FB8'}" stroke-width="3"`)}<text class="lv-dark" dy="0.35em" style="font-size:12px">water</text></g>
            <g transform="translate(318 0)">${glass('M-7 52 V166 M7 52 V166 M-7 52 A7 7 0 0 1 7 52', 3)}${dot(0, 180, 15, '#E5484D')}<rect class="lv-hotbar" x="-4" y="60" width="8" height="112" fill="#E5484D"></rect><g class="show">${label(18, 74, 'very hot', 'start')}</g><g class="hide">${label(18, 150, 'cool', 'start')}</g></g>
            <g class="hide">${label(185, 232, 'quick lime, CaO')}</g><g class="show">${label(185, 232, 'slaked lime, Ca(OH)₂')}</g>`
    };

    ART.kiln = {
        h: 236,
        svg: `${path('M58 92 L236 74 Q258 74 258 94 Q258 112 238 114 L62 110 Z', 'var(--inset)')}${path('M180 110 Q196 92 214 96 Q236 92 246 108 L240 113 Z', '#E9E6DA', 'stroke="#9AA29A" stroke-width="2"')}<g class="show">${path('M184 110 Q200 98 214 100 Q232 98 242 108 L238 113 Z', '#FFFFFF', 'stroke="#C2C8D2" stroke-width="2"')}</g>
            ${glass('M58 92 L236 74 Q262 76 258 96 Q256 112 236 114 L62 110')}${burner(216, 184, 'show')}<g class="hide">${path('M208 184 h16 v34 h-16 Z M192 218 h48 v7 h-48 Z', '#8892A6')}</g>
            ${stream('M200 96 L64 101 Q34 96 28 40', 4, 3.6, tag('CO₂', '#B9C4D2'), 'when')}<g class="show">${label(50, 26, 'carbon dioxide', 'start')}</g>
            <g class="hide">${label(300, 92, 'limestone', 'start')}${label(300, 110, 'CaCO₃', 'start')}</g><g class="show">${label(300, 92, 'quick lime', 'start')}${label(300, 110, 'CaO', 'start')}</g>`
    };

    const nail = colour => path('M-5 -76 H5 V52 L0 66 L-5 52 Z M-13 -84 H13 V-76 H-13 Z', colour, 'stroke="rgba(15,23,42,0.4)" stroke-width="1.5"');
    ART.nail = {
        h: 244,
        svg: `${liquid(120, 92, 160, 130, '#3F8CFF', 'opacity="0.8"')}<g class="show slow">${liquid(120, 92, 160, 130, '#9AD3A8')}</g>
            <g class="lv-move" style="--a:translate(70px,110px) rotate(-14deg);--b:translate(200px,142px) rotate(8deg)">${nail('#9AA5B4')}<g class="show slow late">${path('M-7 -44 C-10 -20 -8 10 -8 50 L0 68 L8 50 C9 10 10 -20 7 -44 Z', '#B4602B')}${[[-6, -30], [5, -12], [-5, 8], [6, 28], [-3, 46]].map(([x, y]) => dot(x, y, 4.5, '#D9824A')).join('')}</g></g>
            ${beaker(120, 60, 160, 164)}
            <g class="hide">${label(60, 216, 'iron nail')}${label(296, 120, 'copper', 'start')}${label(296, 137, 'sulphate', 'start')}${label(296, 154, '(blue)', 'start')}</g><g class="show late">${label(296, 120, 'iron', 'start')}${label(296, 137, 'sulphate', 'start')}${label(296, 154, '(pale green)', 'start')}${label(108, 186, 'copper on', 'end')}${label(108, 203, 'the nail', 'end', 'M110 194 L190 186')}</g>`
    };

    ART.precipitate = {
        h: 236,
        svg: `<g class="show">${liquid(126, 120, 148, 96, '#E3EEF8')}</g><g class="show late">${path('M130 196 Q160 184 200 190 T270 192 V204 Q270 213 262 213 H138 Q130 213 130 204 Z', '#FFFFFF', 'stroke="#B9C4D2" stroke-width="1.5"')}</g>${beaker(126, 92, 148, 126)}
            ${Array.from({ length: 9 }, (_, i) => `<circle class="lv-snow when" cx="${146 + i * 13.5}" cy="130" r="3.5" style="animation-delay:${(i * 0.37 % 1.6).toFixed(2)}s"></circle>`).join('')}
            ${[[1, 'Na₂SO₄'], [-1, 'BaCl₂']].map(([s, name]) => `<g class="lv-move" style="--a:translate(${200 - s * 120}px,104px);--b:translate(${200 - s * 92}px,58px) rotate(${s * 74}deg)">${path('M-15 -44 V34 Q-15 50 0 50 Q15 50 15 34 V-44 Z', 'var(--inset)')}<g class="hide">${path('M-14 -14 V34 Q-14 49 0 49 Q14 49 14 34 V-14 Z', '#CFE3F5')}</g>${glass('M-20 -44 H-15 V34 Q-15 50 0 50 Q15 50 15 34 V-44 H20')}</g><g class="hide">${label(200 - s * 120, 178, name)}</g>`).join('')}
            <g class="show late">${label(284, 190, 'BaSO₄, a', 'start')}${label(284, 207, 'white solid', 'start')}${label(116, 150, 'NaCl stays', 'end')}${label(116, 167, 'dissolved', 'end')}</g>`
    };

    ART.cuo = {
        h: 226,
        svg: `${path('M70 66 H326 V104 H70 Z', 'var(--inset)')}${path('M150 103 Q196 74 246 103 Z', '#15181E', 'stroke="#8892A6" stroke-width="2"')}<g class="show slow">${path('M150 103 Q196 74 246 103 Z', '#C9733A', 'stroke="#8A4A1C" stroke-width="1.5"')}</g>${glass('M70 66 H316 Q330 66 330 80 V120 M70 104 H308 V120 M20 78 H70 V66 M20 92 H70 V104')}${burner(198, 172, 'show')}<g class="hide">${path('M190 172 h16 v34 h-16 Z M174 206 h48 v7 h-48 Z', '#8892A6')}</g>
            ${stream('M10 85 H150', 3, 2.6, tag('H₂', '#F1F5F9'), 'when')}${stream('M246 84 H312 Q319 88 319 130 V176', 3, 3, '<path d="M0 -8 q8 11 0 15 q-8 -4 0 -15 Z" fill="#4FA8F0"></path>', 'when')}${glass('M296 168 V200 Q296 212 308 212 H330 Q342 212 342 200 V168')}<g class="show late">${path('M298 192 H340 V200 Q340 210 330 210 H308 Q298 210 298 200 Z', '#7FC4FF')}</g>
            <g class="hide">${label(198, 52, 'black copper oxide, CuO')}</g><g class="show late">${label(198, 52, 'brown copper, Cu')}</g>${label(8, 64, 'hydrogen', 'start')}${label(392, 160, 'water', 'end')}`
    };

    // Shells with electrons on them: [how many on each], and the size of the last one
    const shells = (x, y, counts, colour, name) => `${counts.map((n, i) => `<circle cx="${x}" cy="${y}" r="${26 + i * 20}" fill="none" stroke="${GLASS}" stroke-width="1.5"></circle>${Array.from({ length: n }, (_, k) => { const a = k / n * 2 * Math.PI + i * 0.4; return dot((x + Math.cos(a) * (26 + i * 20)).toFixed(1), (y + Math.sin(a) * (26 + i * 20)).toFixed(1), 4.6, colour); }).join('')}`).join('')}${dot(x, y, 17, colour, 'opacity="0.35"')}<text class="lv-lab" x="${x}" y="${y}" dy="0.35em" text-anchor="middle" style="font-size:15px">${name}</text>`;
    ART.electron = {
        h: 210,
        svg: `<g class="lv-move" style="--a:translate(0px,0px);--b:translate(26px,0px)"><g class="hide">${shells(92, 100, [2, 8], '#8A4BD0', 'Na')}<circle cx="92" cy="100" r="66" fill="none" stroke="${GLASS}" stroke-width="1.5"></circle></g><g class="show">${shells(92, 100, [2, 8], '#8A4BD0', 'Na⁺')}</g></g>
            <g class="lv-move" style="--a:translate(0px,0px);--b:translate(-26px,0px)"><g class="hide">${shells(298, 100, [2, 8], '#12A877', 'Cl')}</g><g class="show">${shells(298, 100, [2, 8], '#12A877', 'Cl⁻')}</g><circle cx="298" cy="100" r="66" fill="none" stroke="${GLASS}" stroke-width="1.5"></circle>${Array.from({ length: 7 }, (_, k) => { const a = Math.PI + (k + 1) * Math.PI / 4; return dot((298 + Math.cos(a) * 66).toFixed(1), (100 + Math.sin(a) * 66).toFixed(1), 4.6, '#12A877'); }).join('')}</g>
            <g class="lv-move" style="--a:translate(158px,100px);--b:translate(206px,100px)"><circle r="10" fill="#FFD84D" opacity="0.5"></circle><circle r="5.5" fill="#FFC20E" stroke="#8A5A1C" stroke-width="1.5"></circle></g>
            <g class="hide">${label(92, 196, '2, 8, 1')}${label(298, 196, '2, 8, 7')}</g><g class="show">${label(118, 196, '2, 8')}${label(272, 196, '2, 8, 8')}</g>`
    };

    ART.copperbath = {
        h: 262,
        svg: `${liquid(70, 92, 260, 152, '#5FA4F5', 'opacity="0.7"')}${beaker(70, 74, 260, 172)}
            ${glass('M118 60 V22 H178 M282 60 V22 H222', 3)}<rect x="178" y="10" width="44" height="24" rx="4" fill="#3B4252"></rect><text class="lv-dark" x="189" y="27" style="fill:#fff;font-size:15px">+</text><text class="lv-dark" x="211" y="27" style="fill:#fff;font-size:15px">−</text>
            <g class="lv-move" style="--a:translate(118px,56px) scale(1,1);--b:translate(118px,56px) scale(0.55,1)"><rect x="-22" y="0" width="44" height="146" rx="4" fill="#B8703A" stroke="#7A4318" stroke-width="2"></rect>${[[-10, 40], [8, 62], [-6, 88], [10, 112], [-12, 130]].map(([x, y]) => dot(x, y, 4, '#2B3447')).join('')}</g>
            <g class="lv-move" style="--a:translate(282px,56px) scale(0.3,1);--b:translate(282px,56px) scale(1,1)"><rect x="-22" y="0" width="44" height="146" rx="4" fill="#F0A868" stroke="#A8622A" stroke-width="2"></rect></g>
            ${[124, 156, 184].map(y => stream(`M142 ${y} H258`, 3, 3.4, tag('Cu²⁺', '#F0A868', 12), 'when')).join('')}${Array.from({ length: 5 }, (_, i) => `<circle class="lv-snow when" cx="${100 + i * 9}" cy="196" r="3.2" style="animation-delay:${i * 0.3}s;fill:#2B3447"></circle>`).join('')}<g class="show late">${path('M84 240 Q116 222 152 240 Z', '#2B3447')}${label(160, 236, 'anode mud', 'start')}</g>
            ${label(64, 120, 'impure', 'end')}${label(64, 137, 'copper', 'end')}${label(338, 120, 'pure', 'start')}${label(338, 137, 'copper', 'start')}${label(200, 258, 'copper sulphate solution')}`
    };

    const soap = '<path d="M9 0 q7 -7 14 0 t14 0 t12 0" fill="none" stroke="#D9962E" stroke-width="3.5" stroke-linecap="round"></path><circle r="9" fill="#4FA0E8" stroke="#1F4E8C" stroke-width="1.5"></circle>';
    const around = Array.from({ length: 14 }, (_, i) => {
        const a = i / 14 * 2 * Math.PI, far = [[30, 30], [84, 18], [140, 26], [262, 22], [330, 34], [372, 80], [364, 136], [378, 190], [312, 216], [250, 226], [150, 226], [84, 214], [26, 176], [24, 104]][i];
        return `<g class="lv-move" style="--a:translate(${far[0]}px,${far[1]}px) rotate(${i * 67 % 360}deg);--b:translate(${(200 + Math.cos(a) * 86).toFixed(1)}px,${(122 + Math.sin(a) * 86).toFixed(1)}px) rotate(${(a * 180 / Math.PI + 180).toFixed(1)}deg);transition-delay:${(i % 5) * 0.08}s">${soap}</g>`;
    }).join('');
    ART.micelle = {
        h: 262,
        svg: `<rect x="0" y="0" width="400" height="240" rx="14" fill="#9CCBF2" opacity="0.28"></rect><g class="hide">${path('M130 122 C120 80 168 58 206 64 C258 56 290 98 276 134 C270 176 214 190 182 180 C148 180 132 156 130 122 Z', '#E8B83A', 'stroke="#A87F14" stroke-width="2"')}</g><g class="show">${dot(200, 122, 56, '#E8B83A', 'stroke="#A87F14" stroke-width="2"')}</g>${around}
            <text class="lv-dark" x="200" y="127" style="font-size:14px">oily dirt</text>${label(6, 257, 'blue head: loves water', 'start')}${label(394, 257, 'gold tail: loves oil', 'end')}`
    };

    // ---------- Light ----------
    ART.eyepath = {
        h: 236,
        route: ['M150 112', 'H172', 'H200', 'H322', 'Q346 124 388 150'],
        svg: `${line('M28 168 V112', '#8A5A33', 7)}${dot(28, 92, 24, '#7CBF5A')}${line('M30 72 L150 96 L200 92 L326 148 M30 168 L150 128 L200 132 L326 76', '#F5B52E', 2, 'opacity="0.75"')}
            ${part(4, line('M330 122 Q356 128 396 154', '#E8C98A', 24) + line('M332 118 Q358 124 398 150 M330 126 Q354 132 394 158', '#B9924A', 2))}
            ${path('M168 40 A94 94 0 1 1 168 184 Q146 112 168 40 Z', '#F4F8FC', 'stroke="#8FA3B8" stroke-width="3"')}${part(3, line('M262 26 A94 94 0 0 1 262 198', '#E5696D', 8))}
            ${line('M48 74 L152 96 L200 90 L322 146 M48 168 L152 128 L200 134 L322 78', '#F5B52E', 2.5)}
            ${part(0, path('M166 46 Q130 112 166 178 Q150 112 166 46 Z', '#9CD2F2', 'stroke="#3B7FA8" stroke-width="2.5"'))}${part(1, line('M180 50 V92 M180 132 V174', '#6B4A2A', 10) + line('M180 97 V127', 'var(--accent)', 2, 'stroke-dasharray="4 4"'))}
            ${part(2, oval(203, 112, 14, 34, '#BFE3F7', 'stroke="#3B7FA8" stroke-width="2.5"') + line('M203 78 L210 50 M203 146 L210 174', '#C98A7A', 4))}
            ${from(3, `<g class="lv-pop">${line('M310 78 V112', '#8A5A33', 5)}${dot(310, 126, 14, '#7CBF5A')}</g>`)}
            ${label(118, 30, 'cornea', 'middle', 'M124 36 L150 84')}${label(118, 214, 'pupil', 'middle', 'M130 202 L178 120')}${label(222, 224, 'lens', 'middle', 'M218 212 L206 148')}${label(366, 58, 'retina', 'middle', 'M352 64 L330 84')}${label(394, 186, 'optic nerve', 'end')}`,
        token: '<circle r="11" fill="#FFD84D" opacity="0.5"></circle><circle r="5.5" fill="#FFC20E" stroke="#8A5A1C" stroke-width="1.5"></circle>'
    };

    const RAINBOW = ['#E5484D', '#F58A2E', '#F2C21C', '#4FB83A', '#3FA7E0', '#4B63CF', '#8A4BD0'];
    const fan = make => RAINBOW.map((c, i) => line(make(i), c, 2.6)).join('');
    const back = i => [318 - i * 2.6, 100 + i * 7], out = i => [190 - i * 5, 204 - i * 3.5];
    ART.raindrop = {
        h: 250,
        svg: `${sun(34, 30, 16)}<circle cx="236" cy="122" r="92" fill="#BFE0F7" opacity="0.6" stroke="#5B9CC9" stroke-width="3"></circle>${path('M184 70 Q196 52 218 46', 'none', 'stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0.8"')}
            <g data-only="none 0 1 2 3">${line('M52 42 L160 70', '#F5B52E', 5)}</g>
            ${only('0', line('M160 70 L240 86', '#F5B52E', 5))}${from(1, fan(i => `M160 70 L${back(i).join(' ')}`))}${from(2, fan(i => `M${back(i).join(' ')} L${out(i).join(' ')}`))}
            ${from(3, fan(i => `M${out(i).join(' ')} L${[62 - i * 2, 244 - i * 11].join(' ')}`))}
            ${only('0', dot(160, 70, 9, 'none', 'stroke="var(--accent)" stroke-width="3"'))}${only('1', label(244, 72, 'colours spread').replace('lv-lab', 'lv-dark'))}${only('2', dot(310, 122, 30, 'none', 'stroke="var(--accent)" stroke-width="3"'))}${only('3', dot(172, 192, 24, 'none', 'stroke="var(--accent)" stroke-width="3"'))}
            ${label(66, 24, 'sunlight', 'start')}${label(236, 242, 'one raindrop')}${from(3, label(8, 156, 'to your eye', 'start'))}`
    };

    const specks = [[120, 52], [168, 92], [214, 44], [250, 104], [300, 60], [344, 98], [150, 130], [226, 138]];
    ART.sky = {
        h: 240,
        svg: `<rect x="0" y="0" width="400" height="196" fill="#1B2A4A" opacity="0.85"></rect><g class="show slow"><rect x="0" y="0" width="400" height="196" fill="#7FC0F5"></rect></g>${path('M0 190 Q200 176 400 190 V240 H0 Z', '#6FAE52')}${sun(36, 74, 20)}
            ${line('M64 76 L112 80', '#fff', 8)}<g class="show">${line('M112 80 L400 104', '#E5484D', 5)}${line('M112 74 L400 94', '#F5B52E', 3)}</g><g class="hide">${line('M112 80 L400 100', '#fff', 8)}</g>
            ${specks.map(([x, y], i) => `<g class="show">${[0, 1, 2].map(k => { const a = (i * 50 + k * 120) * Math.PI / 180; return line(`M${x} ${y} L${(x + Math.cos(a) * 30).toFixed(1)} ${(y + Math.sin(a) * 30).toFixed(1)}`, '#1F5FD0', 2.8, 'class="lv-scatter"'); }).join('')}</g>${dot(x, y, 4.5, '#F1F5F9', 'stroke="#55708F" stroke-width="1.5"')}`).join('')}
            <g transform="translate(300 176)">${dot(0, -18, 9, '#F0C6A4')}${line('M0 -8 V16 M0 0 L-12 8 M0 0 L12 8 M0 16 L-8 32 M0 16 L8 32', '#3B4252', 4)}</g><g class="show">${line('M214 148 L286 158', '#1F5FD0', 3, 'stroke-dasharray="7 5"')}</g>
            <text class="lv-dark" x="120" y="222" style="font-size:12px;fill:#fff">white dots: bits of air (drawn huge)</text>`
    };

    // ---------- Electricity ----------
    const ions = [70, 122, 174, 226, 278, 330].flatMap(x => [[x, 52], [x + 24, 92]]);
    ART.wire = {
        h: 234,
        svg: `<rect x="30" y="28" width="340" height="88" rx="44" fill="#F0A868" opacity="0.4" stroke="#B8703A" stroke-width="3"></rect>${ions.map(([x, y]) => dot(x, y, 11, '#E7B48A', 'stroke="#8A4A1C" stroke-width="1.5"') + `<text class="lv-dark" x="${x}" y="${y + 5}" style="font-size:14px">+</text>`).join('')}
            <g class="hide">${[[50, 74], [96, 44], [110, 104], [148, 70], [200, 40], [206, 100], [252, 70], [306, 44], [310, 102], [352, 70]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><circle class="lv-wander" r="5.5" fill="#2F6FE0" style="animation-delay:-${i * 0.3}s"></circle></g>`).join('')}</g>
            ${[40, 72, 104].map((y, i) => stream(`M36 ${y} H366`, 5, 5 + i * 0.6, '<circle r="5.5" fill="#2F6FE0"></circle>', 'when')).join('')}
            ${line('M30 72 H12 V186 H150 M370 72 H388 V186 H296', '#8892A6', 5)}<g class="hide">${line('M150 186 L176 166', '#8892A6', 5)}</g><g class="show">${line('M150 186 H186', '#8892A6', 5)}</g>${dot(150, 186, 5, '#3B4252')}${dot(186, 186, 5, '#3B4252')}
            <rect x="196" y="168" width="52" height="36" rx="5" fill="#3B4252"></rect><rect x="248" y="178" width="7" height="16" fill="#3B4252"></rect><text class="lv-dark" x="210" y="191" style="fill:#fff;font-size:17px">−</text><text class="lv-dark" x="236" y="191" style="fill:#fff;font-size:17px">+</text>${line('M186 186 H196 M255 186 H296', '#8892A6', 5)}
            <g class="show">${dot(296, 180, 30, '#FFD84D', 'opacity="0.45"')}</g>${dot(296, 180, 17, 'var(--inset)', `stroke="${GLASS}" stroke-width="3"`)}<g class="show">${dot(296, 180, 15, '#FFD84D')}</g>${line('M289 184 l4 -9 4 9 4 -9', '#8A5A1C', 2)}
            ${label(200, 18, 'inside the copper wire')}${label(200, 230, 'blue: electrons. + : copper that stays put')}`
    };

    ART.fuse = {
        h: 240,
        svg: `${line('M20 56 H130 M270 56 H372 V196 H20', '#C9803A', 7)}<g data-only="1 2">${line('M20 56 H130 M270 56 H372 V196 H20', '#FF5A36', 9, 'class="lv-heatup"')}</g>
            ${part(2, `<rect x="130" y="34" width="140" height="44" rx="14" fill="var(--inset)" stroke="${GLASS}" stroke-width="3"></rect><rect x="122" y="30" width="22" height="52" rx="5" fill="#B9C4D2"></rect><rect x="256" y="30" width="22" height="52" rx="5" fill="#B9C4D2"></rect><g data-only="none 0 1">${line('M144 56 Q172 46 200 56 T256 56', '#8892A6', 3.5)}</g><g data-only="2 3">${line('M144 56 Q160 48 176 55 M224 57 Q240 64 256 56', '#8892A6', 3.5)}${dot(178, 56, 5, '#8892A6')}${dot(222, 57, 5, '#8892A6')}</g>${only('2', `<g class="lv-pop">${path('M200 38 l5 11 12 -3 -7 10 9 8 -12 2 -1 12 -8 -9 -10 7 1 -12 -12 -4 11 -6 -5 -11 11 5 Z', '#FFD84D', 'stroke="#F58A2E" stroke-width="2"')}</g>`)}`)}
            ${only('0 1', stream('M20 56 H372 V196 H20', 16, 3, '<circle r="5" fill="#2F6FE0"></circle>'))}<g data-only="none">${stream('M20 56 H372 V196 H20', 6, 8, '<circle r="5" fill="#2F6FE0"></circle>')}</g>
            ${[90, 190, 290].map((x, i) => `<g transform="translate(${x} 160)" ${i === 2 ? 'data-only="0 1 2 3"' : ''}><rect x="-34" y="-26" width="68" height="48" rx="8" fill="#5B6475"></rect>${line('M-24 -12 H24 M-24 -2 H24 M-24 8 H24', '#8892A6', 5)}<g data-only="none 0 1">${line('M-24 -12 H24 M-24 -2 H24 M-24 8 H24', '#FF6B3D', 5)}</g>${line('M-16 22 V36 M16 22 V36', '#3B4252', 4)}</g>`).join('')}
            ${label(200, 20, 'fuse')}${label(190, 228, 'heaters on one socket')}${only('3', `<g class="lv-pop">${label(200, 108, 'no current')}</g>`)}`
    };
})();
