// Drawings of the real thing for Science: an alveolus, a neuron, a nephron, a flower... (the lab and physics ones are in lab.js)
// see: { kind: 'real', art: 'alveoli', ... } uses one of them in two ways:
//   before, button, after         - one button, and the picture changes (things with class lv-move move, when and show appear)
//   items: [{ name, about }, ...] - tap a part and it lights up. button: also plays them one after another. once: stops at the end
// Any other kind of picture can have art too: it's then shown above it, standing still: { kind: 'sort', art: 'brain', ... }
(function () {
    'use strict';

    const { escape, captionHtml, say, pick, calm } = window.LearnVisuals.kit;

    // ---------- Bits to draw with ----------
    const path = (d, fill = 'none', more = '') => `<path d="${d}" fill="${fill}" ${more}></path>`;
    const line = (d, colour, width = 3, more = '') => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${more}></path>`;
    const dot = (x, y, r, fill, more = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}></circle>`;
    const oval = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}></ellipse>`;
    const label = (x, y, text, side = 'middle', lead = '') => `${lead ? `<path class="lv-lead" d="${lead}"></path>` : ''}<text class="lv-lab" x="${x}" y="${y}" text-anchor="${side}">${text}</text>`;
    // part(2, ...) lights up with the third item. from(2, ...) is there from the third item on. only('1 2', ...) just for those
    const part = (n, inside) => `<g class="lv-part" data-part="${n}">${inside}</g>`;
    const from = (n, inside) => `<g data-from="${n}">${inside}</g>`;
    const only = (n, inside) => `<g data-only="${n}">${inside}</g>`;
    // A ball with letters that moves from one place to another
    const BALLS = { 'O₂': '#FF8A8A', 'CO₂': '#B9C4D2', 'H₂O': '#7FC4FF', G: '#FFC53D', W: '#7FC4FF', U: '#C7A3E8', H: '#F1F5F9' };
    const ball = (text, x, y, x2 = x, y2 = y, { r = 12, c = BALLS[text], wait = 0 } = {}) =>
        `<g class="lv-move lv-ball2" style="--a:translate(${x}px,${y}px);--b:translate(${x2}px,${y2}px);transition-delay:${wait}s"><circle r="${r}" fill="${c}"></circle><text dy="0.35em" style="font-size:${text.length > 2 ? 9 : 11}px">${text}</text></g>`;
    // Things that keep moving along a line. when: only after the button
    const stream = (d, n, seconds, inside, more = '') => Array.from({ length: n }, (_, i) =>
        `<g class="lv-go ${more}" style="offset-path:path('${d}');offset-distance:${Math.round(i / n * 100)}%;animation-duration:${seconds}s;animation-delay:-${(i / n * seconds).toFixed(2)}s">${inside}</g>`).join('');
    const redCell = '<ellipse rx="7" ry="5" fill="#C22F35"></ellipse><ellipse rx="3.5" ry="2" fill="#E0696D"></ellipse>';
    const SKIN = '#F0C6A4', GREEN = '#7CBF5A', DARKGREEN = '#4E8F3C', SOIL = '#A97B52', BLOOD = '#E5484D', BLUE = '#4F7FD9';
    const sun = (x, y, r = 20) => `${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return line(`M${(x + Math.cos(a) * (r + 5)).toFixed(1)} ${(y + Math.sin(a) * (r + 5)).toFixed(1)} L${(x + Math.cos(a) * (r + 12)).toFixed(1)} ${(y + Math.sin(a) * (r + 12)).toFixed(1)}`, '#F5B52E', 3); }).join('')}${dot(x, y, r, '#FFD84D')}`;
    const person = x => `<g class="lv-body">${dot(x, 38, 25, SKIN)}${path(`M${x - 13} 58 V70 C${x - 48} 74 ${x - 64} 86 ${x - 66} 112 L${x - 78} 205 H${x - 60} L${x - 46} 128 L${x - 44} 205 Q${x - 46} 240 ${x - 46} 268 H${x + 46} Q${x + 46} 240 ${x + 44} 205 L${x + 46} 128 L${x + 60} 205 H${x + 78} L${x + 66} 112 C${x + 64} 86 ${x + 48} 74 ${x + 13} 70 V58 Z`, SKIN)}</g>`;
    const lungs = (x, y, k = 1, side = 0) => `<g transform="translate(${x} ${y}) scale(${k})">${side ? '' : line('M0 -34 V-10 M0 -10 L-14 6 M0 -10 L14 6', '#D98A8A', 6)}${side > 0 ? '' : path('M-6 -14 C-26 -26 -40 2 -38 34 C-37 46 -14 42 -8 32 Z', '#F3A6A6', 'stroke="#C96F6F" stroke-width="1.5"')}${side < 0 ? '' : path('M6 -14 C26 -26 40 2 38 34 C37 46 14 42 8 32 Z', '#F3A6A6', 'stroke="#C96F6F" stroke-width="1.5"')}</g>`;
    const sperm = (colour = '#9CC4FF', text = '') => `${line('M-14 0 q-8 -8 -16 0 t-16 0 t-14 0', colour, 3)}<ellipse rx="15" ry="11" fill="${colour}" stroke="rgba(15,23,42,0.45)" stroke-width="1.5"></ellipse>${text ? `<text class="lv-dark" dy="0.35em">${text}</text>` : ''}`;
    const pot = (x, y) => path(`M${x - 34} ${y} H${x + 34} L${x + 26} ${y + 38} H${x - 26} Z`, '#C9724A') + path(`M${x - 38} ${y - 8} H${x + 38} V${y + 2} H${x - 38} Z`, '#DB8459');
    const leaf = (x, y, turn, size = 1, colour = GREEN) => `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${size})">${path('M0 0 C12 -16 36 -14 48 0 C36 14 12 16 0 0 Z', colour)}${line('M2 0 H42', DARKGREEN, 1.5)}</g>`;

    const ART = {};

    // ---------- Life processes ----------
    ART.body = {
        h: 275,
        svg: `${person(150)}
            ${part(2, `${line('M150 110 V75 M150 110 C110 105 95 140 92 190 M150 110 C190 105 205 140 208 190 M140 130 V262 M160 130 V262', BLOOD, 2.5)}${path('M150 128 C136 112 138 100 147 103 C150 104 151 106 152 108 C156 100 168 104 164 114 C162 120 156 124 150 128 Z', BLOOD)}`)}
            ${part(0, `${line('M150 62 V140', '#E0A36B', 5)}${path('M150 138 C176 132 180 158 164 168 C156 173 148 168 150 160 Z', '#E58C6A')}${line('M130 186 H168 Q176 186 176 193 T168 200 H134 Q126 200 126 207 T134 214 H168 Q176 214 176 221 T168 228 H150 V246', '#E8A07E', 8)}`)}
            ${part(3, `${path('M128 158 C116 156 114 180 127 180 C132 176 128 166 128 158 Z', '#9B4B4B')}${path('M180 158 C192 156 194 180 181 180 C176 176 180 166 180 158 Z', '#9B4B4B')}${line('M127 178 C124 210 138 236 145 244 M181 178 C186 210 166 236 156 244', '#E6C860', 2.5)}${oval(150, 250, 12, 9, '#F0D46E')}`)}
            ${part(1, `<path class="lv-lead" d="M206 150 L262 130"></path>${dot(318, 130, 56, '#FFE3CF', 'stroke="#D99A6C" stroke-width="2.5"')}${dot(304, 148, 15, '#B98BD6')}
                ${oval(338, 112, 21, 11, '#F08A5D', 'transform="rotate(-20 338 112)"')}${line('M324 117 l6 -9 5 8 6 -11 5 7 6 -9', '#FFD0B5', 2.5)}${path('M296 96 l-9 17 h8 l-5 15 17 -20 h-9 l6 -12 Z', '#FFC53D')}${label(318, 204, 'one body cell')}`)}
            ${label(8, 152, 'stomach', 'start', 'M62 148 L150 150')}${label(8, 212, 'intestines', 'start', 'M70 208 L126 208')}${label(8, 182, 'kidney', 'start', 'M52 176 L116 170')}${label(8, 112, 'heart', 'start', 'M44 108 L142 113')}`
    };

    ART.leafcell = {
        h: 254,
        svg: `${sun(34, 34, 18)}${path('M0 212 H150 V250 H0 Z', SOIL)}${line('M70 214 V120', DARKGREEN, 6)}${line('M70 214 q-16 10 -24 26 M70 214 q2 14 0 30 M70 214 q16 10 24 26', '#E6D2B0', 3)}
            ${leaf(70, 158, -150, 1)}${leaf(70, 140, -28, 1.15)}${leaf(70, 122, -95, 0.9)}<path class="lv-lead" d="M112 118 L196 62 M112 128 L196 200"></path>
            ${oval(282, 128, 112, 84, '#CBE8A8', 'stroke="#4E8F3C" stroke-width="3"')}
            ${part(0, [[222, 106], [222, 150], [266, 166]].map(([x, y]) => [0, 1, 2, 3].map(i => `<rect x="${x - 17}" y="${y - 15 + i * 8}" width="34" height="6.5" rx="3.2" fill="#3F9142"></rect>`).join('')).join(''))}
            ${label(282, 228, 'inside a chloroplast')}
            ${only(0, `${[0, 1, 2].map(i => line(`M${186 + i * 22} ${4 + i * 4} L${206 + i * 20} ${82 + i * 4}`, '#F5B52E', 3.5, 'class="lv-beam"')).join('')}${label(262, 22, 'sunlight', 'start')}`)}
            ${only(1, `${ball('H₂O', 220, 128, 262, 128)}${ball('H₂O', 250, 190, 282, 150)}${label(160, 247, 'water from the roots', 'start')}`)}
            ${from(1, `<g class="lv-pop">${ball('H', 292, 106, 292, 106, { r: 9 })}${ball('H', 292, 128, 292, 128, { r: 9 })}${ball('H', 292, 150, 292, 150, { r: 9 })}</g>`)}
            ${only(1, `${stream('M300 90 Q330 50 392 20', 2, 3.2, `<circle r="12" fill="${BALLS['O₂']}"></circle><text class="lv-dark" dy="0.35em" style="font-size:11px">O₂</text>`)}${label(300, 32, 'oxygen out', 'end')}`)}
            ${only(2, `${stream('M396 180 Q350 176 318 150', 2, 2.8, `<circle r="12" fill="${BALLS['CO₂']}"></circle><text class="lv-dark" dy="0.35em" style="font-size:9px">CO₂</text>`)}<g class="lv-pop">${path('M338 84 l16 9 v18 l-16 9 l-16 -9 v-18 Z', '#FFC53D', 'stroke="#B98312" stroke-width="2"')}<text class="lv-dark" x="338" y="138">glucose</text></g>`)}`
    };

    // The same two cells, limp and then swollen
    const guard = open => [1, -1].map(s => {
        const x = v => 200 + s * v;
        return `${path(open ? `M${x(4)} 34 C${x(74)} 26 ${x(96)} 76 ${x(96)} 116 C${x(96)} 158 ${x(74)} 206 ${x(4)} 198 C${x(40)} 170 ${x(40)} 62 ${x(4)} 34 Z` : `M${x(2)} 30 C${x(44)} 30 ${x(54)} 80 ${x(54)} 116 C${x(54)} 152 ${x(44)} 202 ${x(2)} 202 C${x(6)} 160 ${x(6)} 72 ${x(2)} 30 Z`, open ? '#8FD06C' : '#B5D79C', 'stroke="#4E8F3C" stroke-width="3"')}
            ${[66, 92, 118, 144, 168].map((y, i) => oval(x(open ? 58 + [2, 12, 15, 12, 2][i] : 32), y, 8, 5.5, '#3F9142')).join('')}${oval(x(open ? 52 : 20), 116, 6, 10, '#6E8F5A')}`;
    }).join('');
    ART.stoma = {
        h: 232,
        svg: `<rect x="0" y="0" width="400" height="232" fill="#C6DDB0"></rect><g opacity="0.75">${['M0 0 H130 Q118 50 138 80 L90 110 L0 96 Z', 'M400 0 H270 Q282 50 262 80 L310 110 L400 96 Z', 'M0 96 L90 110 L138 150 Q118 190 130 232 H0 Z', 'M400 96 L310 110 L262 150 Q282 190 270 232 H400 Z', 'M130 0 H270 Q262 24 200 26 Q138 24 130 0 Z', 'M130 232 H270 Q262 208 200 206 Q138 208 130 232 Z'].map(d => path(d, '#DDEFCB', 'stroke="#9DBF86" stroke-width="2"')).join('')}</g>
            <g class="hide">${guard(false)}</g><g class="show">${path('M200 38 C236 66 236 166 200 194 C164 166 164 66 200 38 Z', '#2F4A2A')}${guard(true)}</g>
            ${stream('M60 20 Q130 60 200 116', 2, 4, `<circle r="13" fill="${BALLS['CO₂']}"></circle><text class="lv-dark" dy="0.35em" style="font-size:10px">CO₂</text>`, 'when')}
            ${[[120, 60], [110, 116], [122, 172], [280, 60], [290, 116], [278, 172]].map(([x, y], i) => `<g class="when lv-pulsein" style="--x:${x < 200 ? 18 : -18}px;animation-delay:${i * 0.15}s">${path(`M${x} ${y - 10} q9 12 0 17 q-9 -5 0 -17 Z`, '#4FA8F0')}</g>`).join('')}
            ${label(44, 222, 'guard cell', 'start', 'M112 216 L160 176').replace('lv-lab', 'lv-dark')}${label(376, 222, 'pore', 'end', 'M358 216 L204 128').replace('lv-lab', 'lv-dark')}`
    };

    ART.gut = {
        h: 312,
        route: ['M168 46', 'Q196 52 200 74 V104', 'V120 Q206 130 226 130 Q262 132 256 156 Q248 176 218 170', 'Q176 166 172 188 H228 Q240 188 240 198 T228 208 H176 Q164 208 164 218 T176 228 H224', 'Q236 236 226 244 H150 Q138 244 138 232 V196 Q138 180 156 180 H250 Q270 180 270 198 V250 Q270 266 246 266 Q206 264 204 298'],
        svg: `<g class="lv-body">${path('M150 6 C196 -4 222 22 216 58 C214 74 222 82 236 88 C300 98 318 140 318 200 V312 H88 V200 C88 140 108 98 176 88 C184 84 182 76 178 72 L160 72 C150 72 152 62 152 56 L142 50 L150 36 C148 22 144 12 150 6 Z', SKIN)}</g>
            ${part(0, path('M150 40 Q176 36 190 50 Q176 58 152 54 Z', '#C9504F') + line('M160 42 h16 M160 53 h14', '#fff', 3))}
            ${part(1, line('M190 52 Q200 58 200 80 V118', '#D98A6A', 13) + line('M190 52 Q200 58 200 80 V118', '#F0B295', 6))}
            ${part(2, path('M193 116 H207 Q214 122 232 120 C276 122 274 166 246 180 C232 186 214 182 210 176 Q214 168 224 166 C240 160 236 140 216 142 C200 142 193 130 193 116 Z', '#E58C6A', 'stroke="#B8603F" stroke-width="2"'))}
            ${path('M190 120 C160 108 126 120 122 152 C140 168 180 160 194 138 Z', '#9B4B3F', 'opacity="0.85"')}${path('M206 184 q24 -8 44 0 q-20 10 -44 0 Z', '#F0C46E')}
            ${part(4, line('M150 252 Q138 250 138 232 V204 Q138 190 156 190 H252 Q270 190 270 206 V250 Q270 268 246 268 Q206 266 204 300', '#C98A76', 20) + line('M150 252 Q138 250 138 232 V204 Q138 190 156 190 H252 Q270 190 270 206 V250 Q270 268 246 268 Q206 266 204 300', '#E3AE9C', 13, 'stroke-dasharray="9 5"'))}
            ${part(3, line('M214 180 Q176 176 172 204 H234 Q244 204 244 212 T234 220 H176 Q166 220 166 228 T176 236 H236 Q246 238 236 250 H160', '#F2A58E', 10) + line('M172 204 H234 Q244 204 244 212 T234 220 H176 Q166 220 166 228 T176 236 H236 Q246 238 236 250 H160', '#FBD3C6', 3))}
            ${label(6, 40, 'mouth', 'start', 'M48 38 L150 46')}${label(394, 96, 'food pipe', 'end', 'M336 92 L206 92')}${label(394, 150, 'stomach', 'end', 'M340 146 L262 148')}${label(6, 134, 'liver', 'start', 'M36 132 L126 140')}${label(394, 214, 'small', 'end')}${label(394, 230, 'intestine', 'end', 'M338 214 L246 214')}${label(6, 214, 'large', 'start')}${label(6, 230, 'intestine', 'start', 'M44 210 L128 214')}${label(394, 186, 'pancreas', 'end', 'M336 182 L246 186')}`,
        token: '<circle r="7.5" fill="#E8B45A" stroke="#8A5A1C" stroke-width="2"></circle>'
    };

    ART.energy = {
        h: 236,
        svg: `${path('M200 6 l17 10 v20 l-17 10 l-17 -10 v-20 Z', '#FFC53D', 'stroke="#B98312" stroke-width="2"')}${label(226, 30, 'glucose', 'start')}${line('M200 52 V72', 'var(--text-2)', 2.5)}
            ${[186, 214].map(x => path(`M${x - 10} 78 h20 l5 9 l-5 9 h-20 l-5 -9 Z`, '#F2A53D', 'stroke="#A8690F" stroke-width="2"')).join('')}${label(236, 92, 'pyruvate', 'start')}
            ${line('M184 102 L76 128 M200 102 V128 M216 102 L324 128', 'var(--text-2)', 2.5)}
            ${part(0, `${oval(70, 172, 60, 34, '#F08A5D', 'stroke="#B4532A" stroke-width="3"')}${line('M22 176 q8 -26 16 0 t16 0 t16 0 t16 0 t16 0 t12 -4', '#FFD3BB', 4)}${label(70, 224, 'mitochondrion')}${only(0, `<g class="lv-pop">${[[36, 148], [66, 142], [98, 150], [50, 196], [90, 196]].map(([x, y]) => path(`M${x + 4} ${y - 10} l-9 12 h7 l-4 10 12 -14 h-7 l5 -8 Z`, '#FFD84D', 'stroke="#A8690F" stroke-width="1"')).join('')}</g>`)}`)}
            ${part(1, `${path('M142 172 C160 142 240 142 258 172 C240 202 160 202 142 172 Z', '#D9534F', 'stroke="#9C2F2C" stroke-width="3"')}${[0, 1, 2, 3].map(i => line(`M158 ${163 + i * 6} Q200 ${150 + i * 14} 242 ${163 + i * 6}`, '#F2A09D', 2)).join('')}${label(200, 224, 'muscle')}${only(1, path('M204 142 l-7 10 h6 l-3 8 9 -11 h-6 l4 -7 Z', '#FFD84D'))}`)}
            ${part(2, `${oval(312, 174, 27, 24, '#F1E2B4', 'stroke="#A98F4A" stroke-width="3"')}${oval(346, 156, 17, 15, '#F1E2B4', 'stroke="#A98F4A" stroke-width="3"')}${dot(308, 176, 8, '#B9A15B')}${label(326, 224, 'yeast')}${only(2, [[306, 138], [330, 128], [362, 134]].map(([x, y], i) => `<circle class="lv-bob" cx="${x}" cy="${y}" r="${5 + i}" fill="none" stroke="var(--text-2)" stroke-width="2" style="animation-delay:${i * 0.4}s"></circle>`).join(''))}`)}`
    };

    const CAPILLARY = 'M150 34 Q178 42 187 68 A96 96 0 1 0 353 68 Q362 42 394 34';
    ART.alveoli = {
        h: 250,
        defs: '<linearGradient id="lv-oxy" gradientUnits="userSpaceOnUse" x1="180" y1="0" x2="360" y2="0"><stop offset="0.1" stop-color="#4F7FD9"></stop><stop offset="0.75" stop-color="#E5484D"></stop></linearGradient>',
        svg: `${lungs(64, 92, 1.25)}${[[78, 126], [88, 122], [85, 133], [94, 131]].map(([x, y]) => dot(x, y, 6, '#FFD9D9', 'stroke="#C96F6F" stroke-width="1.5"')).join('')}<path class="lv-lead" d="M92 118 L196 62 M94 138 L204 186"></path>${label(64, 172, 'lungs')}
            ${line(CAPILLARY, BLUE, 30)}<g class="show">${line(CAPILLARY, 'url(#lv-oxy)', 30)}</g>${stream(CAPILLARY, 9, 9, redCell)}
            ${path('M252 4 V40 A78 78 0 1 0 288 40 V4 Z', '#FFF1EE')}${line('M252 4 V40 A78 78 0 1 0 288 40 V4', '#EFA3A3', 7, 'stroke-dasharray="17 2" style="stroke-linecap:butt"')}
            ${[[236, 92, 253, 211], [304, 84, 295, 209], [306, 128, 332, 190], [262, 150, 357, 157], [290, 164, 366, 116]].map(([x, y, a, b], i) => ball('O₂', x, y, a, b, { wait: i * 0.15 })).join('')}
            ${[[175, 99, 270, 70], [178, 142, 270, 40], [197, 179, 270, 12], [230, 204, 248, 158]].map(([x, y, a, b], i) => ball('CO₂', x, y, a, b, { wait: 0.3 + i * 0.15 })).join('')}
            <text class="lv-dark" x="270" y="118" style="font-size:12px">alveolus</text>${label(150, 13, 'blood in')}${label(398, 13, 'blood out', 'end')}${label(8, 222, 'wall: one cell', 'start')}${label(8, 238, 'thick', 'start', 'M92 218 L210 168')}`
    };

    ART.heart = {
        h: 306,
        loop: true,
        colours: [BLUE, BLUE, BLUE, BLOOD, BLOOD, BLOOD],
        route: ['M160 134', 'L172 196', 'C192 226 206 160 192 118 C186 92 168 80 134 58', 'Q200 10 266 58 C262 92 252 108 240 134', 'L230 198', 'C214 224 202 150 216 112 C226 72 330 66 352 116 V250 Q352 282 318 282 H200'],
        close: 'H84 Q48 282 48 250 V150 Q48 112 104 112 Q146 112 160 134',
        svg: `${part(2, line('M200 2 V20 M200 20 L150 40 M200 20 L250 40', '#D98A8A', 7) + lungs(152, 48, 1.3, -1) + lungs(248, 48, 1.3, 1))}
            ${line('M200 282 H84 Q48 282 48 250 V150 Q48 112 104 112 Q146 112 160 134', BLUE, 15)}${line('M178 206 C196 200 204 160 192 118 C186 92 168 80 134 58', BLUE, 13)}
            ${line('M266 58 C262 92 252 108 240 134', BLOOD, 13)}${line('M226 206 C208 190 206 150 216 112 C226 72 330 66 352 116 V250 Q352 282 318 282 H200', BLOOD, 15)}
            ${part(5, `<rect x="150" y="266" width="100" height="34" rx="12" fill="${SKIN}" stroke="#B9805A" stroke-width="2"></rect>${[168, 190, 212, 234].map(x => dot(x, 283, 7, '#F7DCC6', 'stroke="#B9805A" stroke-width="1.5"') + dot(x, 283, 2.5, '#B98BD6')).join('')}`)}
            <g class="lv-beat">${path('M200 130 C176 98 116 108 124 164 C130 206 168 232 204 252 C240 232 276 204 280 164 C284 108 226 98 200 130 Z', '#B3363B')}
            ${part(0, path('M194 138 C176 114 136 120 136 152 H194 Z', '#7FA3E8', 'stroke="#2D4F96" stroke-width="2"'))}${part(1, path('M138 160 H194 V232 C164 216 140 196 138 160 Z', '#6A92E0', 'stroke="#2D4F96" stroke-width="2"'))}
            ${part(3, path('M210 138 C226 114 266 120 266 152 H210 Z', '#F58A8D', 'stroke="#8F2226" stroke-width="2"'))}${part(4, path('M212 160 H258 C256 190 238 210 212 226 Z', '#F0666A', 'stroke="#8F2226" stroke-width="2"'))}
            ${line('M140 156 L158 160 M192 156 L174 160 M214 156 L230 160 M256 156 L242 160', '#fff', 3)}</g>
            ${label(6, 180, 'right', 'start')}${label(6, 196, 'side', 'start')}${label(394, 180, 'left', 'end')}${label(394, 196, 'side', 'end')}${label(320, 34, 'lungs', 'start')}${label(262, 302, 'body', 'start')}`,
        token: redCell.replace('rx="7" ry="5"', 'rx="10" ry="8" class="lv-tint"').replace(/<ellipse rx="3.5".*/, '')
    };

    ART.vessels = {
        h: 158,
        svg: `${dot(70, 68, 52, '#E0696D')}${dot(70, 68, 40, '#F2A09D')}${dot(70, 68, 24, '#8F1D22')}${oval(64, 66, 7, 5, '#E5484D')}${oval(77, 73, 7, 5, '#E5484D')}
            ${path('M152 66 C150 26 188 14 214 22 C252 26 258 70 246 96 C232 124 176 124 160 100 Z', '#7FA3E8')}${path('M160 66 C158 34 190 22 212 30 C244 34 250 70 240 92 C226 116 180 116 166 96 Z', '#27407A')}${line('M164 62 Q190 60 202 76 M242 62 Q218 60 204 76', '#C9DAFB', 4)}${oval(190, 94, 7, 5, '#C22F35')}${oval(214, 46, 7, 5, '#C22F35')}
            ${[0, 1, 2, 3].map(i => `<path d="M330 50 A18 18 0 0 1 348 68 L342 68 A12 12 0 0 0 330 56 Z" fill="#F2A09D" stroke="#B4532A" stroke-width="1" transform="rotate(${i * 90} 330 68)"></path>`).join('')}${oval(330, 68, 8, 5, '#C22F35')}
            ${label(70, 148, 'artery')}${label(203, 148, 'vein')}${label(330, 148, 'capillary')}${label(330, 112, '(very tiny)')}`
    };

    ART.tree = {
        h: 250,
        svg: `${path('M0 196 H400 V250 H0 Z', SOIL)}${sun(358, 36, 18)}${[[120, 62, 46], [170, 52, 44], [90, 92, 34], [204, 78, 40], [146, 84, 46]].map(([x, y, r]) => dot(x, y, r, GREEN)).join('')}
            ${path('M126 200 C134 160 132 130 128 104 H172 C168 130 166 160 174 200 Z', '#9A6B43')}${line('M134 198 Q100 210 76 240 M146 200 Q144 220 132 244 M156 200 Q160 222 172 244 M168 198 Q200 210 226 240', '#9A6B43', 9)}
            ${line('M141 240 V70', '#BFE0FF', 7)}${line('M160 240 V70', '#FFE0A8', 7)}
            ${stream('M141 244 V66', 6, 4, '<circle r="3.6" fill="#2F7FD9"></circle>')}${stream('M158 70 V240', 3, 5, '<circle r="3.6" fill="#D9821C"></circle>')}${stream('M162 130 V72', 2, 4, '<circle r="3.6" fill="#D9821C"></circle>')}
            ${[[84, 50], [180, 30], [226, 52]].map(([x, y], i) => `<g class="lv-bob" style="animation-delay:${i * 0.5}s">${line(`M${x} ${y} q5 -6 0 -12 q-5 -6 0 -12`, '#7FC4FF', 2.5)}</g>`).join('')}
            <g class="lv-body">${dot(312, 148, 46, 'var(--surface, #fff)', 'stroke="#9A6B43" stroke-width="3"')}</g>${[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return oval(312 + Math.cos(a) * 30, 148 + Math.sin(a) * 30, 8, 8, '#F0B04A') + oval(312 + Math.cos(a) * 14, 148 + Math.sin(a) * 14, 7, 7, '#4FA0E8'); }).join('')}<path class="lv-lead" d="M176 150 H264"></path>
            ${label(312, 212, 'inside the stem')}${label(266, 92, 'xylem', 'start', 'M284 96 L304 134')}${label(396, 92, 'phloem', 'end', 'M366 96 L338 128')}`
    };

    const TUBULE = 'M112 78 C150 96 136 48 164 56 S172 104 196 84 V186 Q196 214 218 214 Q240 214 240 186 V90 C256 50 276 106 300 78 H340 V246';
    ART.nephron = {
        h: 254,
        svg: `${line('M6 30 Q40 26 64 46', BLOOD, 11)}${line('M88 42 C130 6 218 2 218 40 V176 Q218 190 262 190 Q282 190 282 210 V250', '#D9686C', 11)}
            ${line(TUBULE, '#C79A52', 24)}${line(TUBULE, '#FBE8C4', 18)}${path('M66 34 C26 44 26 108 72 112 C96 114 108 100 116 88 L112 68 C100 62 102 46 92 36 Z', '#FBE8C4', 'stroke="#C79A52" stroke-width="3"')}
            ${line('M62 46 C40 54 44 78 58 74 C76 68 66 50 78 52 C94 58 86 76 74 82 C58 92 66 104 78 96 C92 86 98 72 86 60 C80 50 84 44 90 42', BLOOD, 6)}
            ${[['G', 134, 76, 218, 62], ['W', 196, 120, 218, 92], ['G', 196, 152, 218, 122], ['W', 212, 212, 218, 152], ['W', 240, 168, 236, 190], ['U', 166, 62, 340, 150], ['U', 196, 184, 340, 206], ['W', 240, 126, 340, 232], ['U', 292, 82, 340, 178]].map(([s, x, y, a, b], i) => ball(s, x, y, a, b, { r: 9.5, wait: i * 0.12 })).join('')}
            ${label(8, 140, 'filter', 'start', 'M28 128 L52 100')}${label(6, 20, 'blood in', 'start')}${label(270, 250, 'clean blood', 'end')}${label(396, 130, 'urine', 'end')}${label(110, 186, 'tubule', 'start', 'M152 182 L186 176')}
            ${label(6, 196, 'G glucose', 'start')}${label(6, 214, 'W water', 'start')}${label(6, 232, 'U urea', 'start')}`
    };

    // ---------- Control and coordination ----------
    ART.neuron = {
        h: 262,
        route: ['M34 62', 'Q56 86 84 96', 'H186', 'H276 Q292 92 300 78', 'L326 78 Q346 84 372 96'],
        svg: `${part(0, line('M84 96 Q56 84 34 62 M58 82 Q40 88 18 84 M84 96 Q60 112 30 122 M56 110 Q42 126 40 140 M84 96 Q78 60 62 44 M72 64 Q76 50 90 42', '#8E6FD6', 7))}
            ${part(1, path('M84 64 C106 62 122 78 124 96 C122 116 104 130 84 128 C64 126 54 112 56 96 C56 78 66 66 84 64 Z', '#A98BEA', 'stroke="#6B4FB3" stroke-width="2.5"') + dot(86, 97, 12, '#5B3FA0'))}
            ${part(2, line('M120 96 H276', '#8E6FD6', 7) + [132, 166, 200, 234].map(x => `<rect x="${x}" y="85" width="28" height="22" rx="10" fill="#FFE2A0" stroke="#C99A3A" stroke-width="2"></rect>`).join(''))}
            ${part(3, line('M274 96 Q290 94 300 78 M274 96 Q292 98 300 114', '#8E6FD6', 7) + dot(301, 78, 9, '#A98BEA', 'stroke="#6B4FB3" stroke-width="2.5"') + dot(301, 114, 9, '#A98BEA', 'stroke="#6B4FB3" stroke-width="2.5"'))}
            ${part(4, line('M372 96 Q346 86 322 78 M372 96 Q346 106 322 114', '#5FB59A', 7) + path('M378 66 C396 68 404 80 404 96 C404 114 396 126 378 126 C362 124 354 112 354 96 C354 80 362 68 378 66 Z', '#8ED6BF', 'stroke="#3B8C73" stroke-width="2.5"') + dot(380, 96, 10, '#2F6F5B'))}
            <path class="lv-lead" d="M300 90 L246 160 M318 90 L382 160"></path>
            <rect class="lv-body" x="178" y="158" width="216" height="98" rx="14" fill="var(--surface, #fff)" stroke="var(--text-2)" stroke-width="1.5"></rect>
            ${path('M180 196 H226 C236 164 282 168 282 206 C282 246 236 250 226 218 H180 Z', '#A98BEA', 'stroke="#6B4FB3" stroke-width="2.5"')}${[[240, 190], [256, 200], [240, 212], [258, 220], [262, 184]].map(([x, y]) => dot(x, y, 5.5, '#FFD84D', 'stroke="#A8690F" stroke-width="1"')).join('')}
            ${path('M392 176 C330 168 318 190 318 206 C318 224 330 244 392 236 Z', '#8ED6BF', 'stroke="#3B8C73" stroke-width="2.5"')}
            ${from(4, `${[186, 200, 214, 228].map((y, i) => stream(`M284 ${204 + (y - 207) * 0.4} L318 ${y}`, 2, 1.3, '<circle r="4" fill="#FFC53D"></circle>')).join('')}`)}
            ${label(300, 174, 'gap')}${label(6, 24, 'dendrites', 'start', 'M40 28 L58 46')}${label(88, 150, 'cell body', 'middle')}${label(196, 72, 'axon')}${label(292, 52, 'nerve ending')}${label(396, 52, 'next one', 'end')}${label(170, 196, 'the synapse,', 'end')}${label(170, 212, 'close up', 'end')}`,
        token: '<circle r="13" fill="#FFD84D" opacity="0.45"></circle><path d="M3 -12 l-10 14 h8 l-4 11 13 -16 h-8 l5 -9 Z" fill="#FFC20E" stroke="#8A5A1C" stroke-width="1.5"></path>'
    };

    ART.reflex = {
        h: 272,
        route: ['M84 190', 'Q150 178 196 190 Q244 176 262 96', 'Q276 62 318 62', 'Q340 70 330 90', 'Q300 104 284 140 Q274 158 246 156'],
        svg: `${path('M20 222 H112 V236 Q112 248 100 248 H32 Q20 248 20 236 Z', '#5B6475')}<rect x="112" y="226" width="52" height="8" rx="4" fill="#3B4252"></rect>${[38, 66, 94].map(x => path(`M${x - 9} 268 Q${x - 12} 258 ${x} 250 Q${x + 12} 258 ${x + 9} 268 Z`, '#F58A2E', 'class="lv-flick"')).join('')}
            <g class="lv-body">${path('M196 212 C188 186 216 160 232 98 C240 70 290 70 288 104 C284 160 256 214 236 230 C218 240 202 230 196 212 Z', SKIN)}</g>
            <g class="lv-forearm">${path('M216 192 C176 182 130 180 96 182 C76 184 60 196 56 212 C56 222 66 222 72 214 L82 206 L80 216 C80 224 90 224 92 216 L98 206 C140 220 184 234 218 232 C240 228 238 198 216 192 Z', SKIN)}</g>
            ${part(4, path('M226 176 C234 150 246 126 262 104 C276 120 268 158 244 184 Z', '#D9534F', 'stroke="#9C2F2C" stroke-width="2"') + line('M238 170 Q248 140 260 118', '#F2A09D', 2))}
            ${part(1, line('M84 190 Q150 178 196 190 Q244 176 262 96 Q276 62 318 62', '#3B82D6', 4))}${part(0, dot(84, 192, 9, '#FFC53D', 'stroke="#8A5A1C" stroke-width="2"'))}
            ${part(3, line('M330 90 Q300 104 284 140 Q274 158 246 156', '#12A877', 4))}
            ${part(2, `${oval(336, 74, 50, 38, '#F7E6B8', 'stroke="#B99A4A" stroke-width="2.5"')}${path('M336 66 C326 46 306 46 308 60 C310 70 322 72 322 76 C320 84 306 88 310 98 C318 106 332 94 336 84 C340 94 354 106 362 98 C366 88 352 84 350 76 C350 72 362 70 364 60 C366 46 346 46 336 66 Z', '#C9A0A0')}${line('M318 62 Q336 72 330 90', '#8A4BD0', 4)}`)}
            ${label(336, 26, 'spinal cord')}${label(172, 154, 'sensory neuron', 'end', 'M150 160 L160 180')}${label(396, 158, 'motor neuron', 'end', 'M312 154 L286 142')}${label(396, 196, 'muscle', 'end', 'M350 192 L256 160')}${label(8, 176, 'skin sensor', 'start', 'M50 180 L74 190')}`,
        token: '<circle r="12" fill="#FFD84D" opacity="0.5"></circle><circle r="6" fill="#FFC20E" stroke="#8A5A1C" stroke-width="1.5"></circle>'
    };

    ART.brain = {
        h: 226,
        svg: `<g class="lv-body">${path('M128 218 C132 196 126 188 108 188 C88 188 84 180 88 164 L70 152 L90 122 C86 50 140 4 212 6 C290 8 330 62 322 122 C318 160 290 172 290 218 Z', SKIN, 'opacity="0.55"')}</g>
            ${path('M112 104 C98 62 130 24 188 22 C256 16 306 52 302 100 C300 124 276 132 250 126 C224 140 196 130 176 134 C148 142 120 130 112 104 Z', '#F2A7B5', 'stroke="#B4677A" stroke-width="2.5"')}
            ${line('M134 92 Q150 70 140 50 M160 122 Q176 104 164 84 Q156 64 178 44 M196 126 Q188 104 206 92 Q220 76 204 54 M232 124 Q224 102 244 92 Q258 74 240 44 M270 118 Q258 100 276 84 Q284 70 270 54', '#C97E90', 3)}
            ${path('M240 134 C262 126 300 126 298 146 C294 170 250 172 236 156 Z', '#D98AD0', 'stroke="#96508E" stroke-width="2.5"')}${line('M246 142 Q270 136 292 140 M244 149 Q270 144 294 148 M246 156 Q268 154 288 156', '#96508E', 1.8)}
            ${path('M206 134 C204 154 214 168 216 216 H240 C240 184 236 162 236 136 Z', '#F0C46E', 'stroke="#A8862F" stroke-width="2.5"')}
            ${label(8, 54, 'cerebrum', 'start', 'M70 52 L126 66')}${label(394, 176, 'cerebellum', 'end', 'M346 162 L298 150')}${label(8, 212, 'medulla', 'start', 'M60 208 L214 190')}`
    };

    const leaflets = Array.from({ length: 7 }, (_, i) => [1, -1].map(s => `<g class="lv-move" style="--a:translate(${150 + i * 30}px,112px) rotate(${s * 82}deg);--b:translate(${150 + i * 30}px,112px) rotate(${s * 14}deg);transition-delay:${i * 0.09}s">${path('M0 0 C8 -12 38 -12 48 0 C38 12 8 12 0 0 Z', '#6DBB58', 'stroke="#3F8A35" stroke-width="1.5"')}</g>`).join('')).join('');
    ART.mimosa = {
        h: 244,
        svg: `${line('M120 112 H362', '#7A9A4A', 5)}${leaflets}${dot(122, 112, 8, '#9CC46A', 'stroke="#55752E" stroke-width="2"')}
            <g class="lv-move" style="--a:translate(350px,40px);--b:translate(338px,76px)">${path('M-8 30 C-10 18 -6 8 2 -28 L22 -24 C18 4 14 20 8 32 C2 38 -6 38 -8 30 Z', SKIN, 'stroke="#B9805A" stroke-width="1.5"')}${path('M-5 30 q5 7 10 0 q-4 -9 -10 0 Z', '#FBE3D6')}</g>
            <path class="lv-lead" d="M116 118 L40 148 M128 118 L172 148"></path>
            <rect x="14" y="146" width="208" height="90" rx="14" fill="#EAF6DC" stroke="#7A9A4A" stroke-width="2"></rect>
            ${[62, 118, 174].map((x, i) => `<g class="lv-move" style="--a:translate(${x}px,191px);--b:translate(${x}px,191px) scale(0.66);transition-delay:${i * 0.1}s"><rect x="-25" y="-32" width="50" height="64" rx="11" fill="#8CD07A" stroke="#3F8A35" stroke-width="2.5"></rect><rect x="-17" y="-23" width="34" height="46" rx="9" fill="#7FC4FF"></rect></g>`).join('')}
            ${[[62, 180, 60, 128], [70, 200, 34, 226], [118, 176, 92, 158], [118, 204, 146, 228], [174, 182, 208, 158], [170, 204, 206, 226]].map(([x, y, a, b], i) => `<g class="lv-move show" style="--a:translate(${x}px,${y}px);--b:translate(${a}px,${b}px);transition-delay:${i * 0.08}s">${path('M0 -8 q8 11 0 15 q-8 -4 0 -15 Z', '#2F8FE0')}</g>`).join('')}
            ${label(234, 184, 'cells at the base', 'start')}${label(234, 201, 'of the leaf', 'start')}`
    };

    ART.shoot = {
        h: 258,
        svg: `<g class="show">${sun(360, 40, 22)}${[0, 1, 2].map(i => line(`M322 ${58 + i * 16} L256 ${78 + i * 20}`, '#F5B52E', 3, 'stroke-dasharray="9 7"')).join('')}</g>
            <g class="hide">${line('M110 206 V74', GREEN, 26)}${path('M97 76 Q110 46 123 76 Z', DARKGREEN)}</g>
            <g class="show">${line('M110 206 V140 Q112 92 160 74', GREEN, 26)}${path('M152 62 Q188 58 170 86 Z', DARKGREEN)}</g>${pot(110, 206)}
            <path class="lv-lead" d="M126 96 L196 128 M126 150 L196 214"></path>
            <g>${[0, 1, 2].map(i => `<g class="lv-move" style="--a:translate(224px,${142 + i * 32}px);--b:translate(220px,${138 + i * 38}px) scale(1,1.28)"><rect x="-22" y="-15" width="44" height="30" rx="5" fill="#BFE3A4" stroke="#4E8F3C" stroke-width="2"></rect></g>`).join('')}${[0, 1, 2].map(i => `<g class="lv-move" style="--a:translate(276px,${142 + i * 32}px);--b:translate(276px,${142 + i * 32}px)"><rect x="-22" y="-15" width="44" height="30" rx="5" fill="#DCEFC9" stroke="#4E8F3C" stroke-width="2"></rect></g>`).join('')}</g>
            ${[[214, 142, 210, 132], [234, 174, 230, 170], [216, 206, 212, 208], [268, 142, 228, 146], [284, 174, 212, 184], [268, 206, 228, 222]].map(([x, y, a, b], i) => `<g class="lv-move" style="--a:translate(${x}px,${y}px);--b:translate(${a}px,${b}px);transition-delay:${i * 0.08}s"><circle r="7" fill="#FF6F91" stroke="#A8264A" stroke-width="1.5"></circle></g>`).join('')}
            ${label(306, 150, 'sunny side', 'start')}${label(306, 168, 'cells', 'start')}${label(306, 200, 'pink: auxin', 'start')}${label(222, 251, 'shady side')}`
    };

    ART.tropism = {
        h: 236,
        svg: `${path('M0 124 H400 V236 H0 Z', '#C79A6E')}${path('M300 124 H400 V236 H270 Q276 180 300 124 Z', '#8A7FB0', 'opacity="0.6"')}${sun(344, 34, 20)}${line('M312 46 L238 62 M314 62 L244 80', '#F5B52E', 3, 'stroke-dasharray="9 7"')}
            ${line('M150 126 Q148 88 196 52', DARKGREEN, 7)}${leaf(152, 96, -160, 0.9)}${leaf(166, 78, -6, 0.8)}${leaf(194, 54, -40, 0.9)}${oval(150, 130, 13, 9, '#8A5A33')}
            ${line('M150 136 V218 M150 158 Q120 168 98 196 M150 166 Q206 172 274 196', '#F4E6CB', 6)}${[[300, 176], [330, 200], [360, 168], [330, 158], [372, 212]].map(([x, y]) => path(`M${x} ${y - 9} q9 12 0 17 q-9 -5 0 -17 Z`, '#4FA8F0')).join('')}
            ${line('M40 142 V210 M32 200 L40 212 L48 200', 'var(--text)', 3.5)}${label(54, 182, 'gravity', 'start')}${label(392, 72, 'light', 'end')}${label(392, 232, 'water', 'end')}${label(100, 62, 'shoot', 'end', 'M104 60 L146 84')}${label(100, 226, 'roots', 'end', 'M104 222 L142 206')}`
    };

    ART.planthormones = {
        h: 276,
        svg: `${pot(200, 232)}${part(1, line('M200 226 V70', GREEN, 11) + [104, 140, 176].map(y => line(`M194 ${y} h12`, DARKGREEN, 2)).join(''))}
            ${leaf(200, 168, 28, 1.5)}${leaf(200, 128, -150, 1.5)}
            ${part(0, leaf(200, 74, -60, 0.9, '#9BD770') + leaf(200, 74, -120, 0.9, '#9BD770') + leaf(200, 72, -90, 0.8, '#B7E58F'))}
            ${part(2, line('M200 112 Q236 104 250 116', DARKGREEN, 4) + dot(258, 134, 20, '#E5484D') + path('M250 116 q8 -10 16 0 Z', DARKGREEN) + [[252, 132], [263, 130], [258, 142]].map(([x, y]) => oval(x, y, 2.5, 4, '#FFE3A0')).join(''))}
            ${part(3, line('M200 192 Q164 188 150 200', '#8A8A4A', 4) + path('M152 198 C132 200 118 218 122 246 C140 240 154 222 152 198 Z', '#C2A85A', 'stroke="#8A7436" stroke-width="2"') + line('M150 202 Q134 220 126 240', '#8A7436', 1.5))}
            ${label(394, 40, 'growing tip', 'end', 'M322 38 L214 44')}${label(394, 90, 'stem', 'end', 'M360 86 L208 92')}${label(394, 140, 'fruit, seeds', 'end', 'M314 136 L280 136')}${label(8, 176, 'wilting leaf', 'start', 'M66 182 L122 218')}`
    };

    ART.glands = {
        h: 275,
        svg: `${person(200)}${dot(200, 30, 18, '#F2A7B5', 'opacity="0.75"')}
            ${[[176, 168], [224, 168]].map(([x, y]) => oval(x, y, 9, 14, '#9B4B4B')).join('')}
            ${part(0, path('M166 156 q10 -14 20 0 Z', '#FFC53D', 'stroke="#8A5A1C" stroke-width="1.5"') + path('M214 156 q10 -14 20 0 Z', '#FFC53D', 'stroke="#8A5A1C" stroke-width="1.5"'))}
            ${part(1, path('M199 66 C186 58 182 76 190 82 C196 84 199 76 200 74 C201 76 204 84 210 82 C218 76 214 58 201 66 Z', '#D9534F', 'stroke="#8F2226" stroke-width="1.5"'))}
            ${part(2, dot(198, 42, 6.5, '#8A4BD0', 'stroke="#4B2A80" stroke-width="1.5"'))}
            ${part(3, path('M178 190 C196 178 222 182 236 176 C240 186 220 200 200 200 C188 202 176 200 178 190 Z', '#F0A24E', 'stroke="#A8620F" stroke-width="1.5"'))}
            ${part(4, oval(182, 244, 8, 6, '#5FB59A', 'stroke="#2F6F5B" stroke-width="1.5"') + oval(218, 244, 8, 6, '#5FB59A', 'stroke="#2F6F5B" stroke-width="1.5"'))}
            ${label(6, 40, 'pituitary', 'start', 'M64 38 L190 42')}${label(394, 74, 'thyroid', 'end', 'M344 70 L216 74')}${label(394, 146, 'adrenal', 'end', 'M344 142 L236 152')}${label(6, 192, 'pancreas', 'start', 'M66 188 L178 192')}${label(394, 240, 'testes or', 'end')}${label(394, 256, 'ovaries', 'end', 'M334 242 L228 244')}`
    };

    const sugarCube = (x, y) => path(`M${x} ${y - 9} l8 4.5 v9 l-8 4.5 l-8 -4.5 v-9 Z`, '#FFC53D', 'stroke="#B98312" stroke-width="1.5"');
    ART.sugar = {
        h: 240,
        svg: `<rect x="0" y="34" width="400" height="74" fill="#F6B9BB"></rect>${line('M0 34 H400 M0 108 H400', '#C9504F', 6)}${stream('M-10 56 H410', 4, 9, redCell)}${stream('M-10 92 H410', 4, 11, redCell)}${label(200, 22, 'blood')}
            ${only('0 1', [[40, 70], [84, 52], [122, 88], [158, 66], [206, 84], [244, 54], [282, 86], [324, 62], [364, 84]].map(([x, y]) => sugarCube(x, y)).join(''))}${only(2, [[40, 70], [122, 88], [206, 60], [364, 84]].map(([x, y]) => sugarCube(x, y)).join(''))}${only(3, [[90, 72], [214, 66], [340, 76]].map(([x, y]) => sugarCube(x, y)).join(''))}
            ${part(1, path('M22 190 C50 158 96 174 138 158 C156 156 156 176 142 186 C112 206 64 200 44 212 C26 216 14 206 22 190 Z', '#F0A24E', 'stroke="#A8620F" stroke-width="2.5"') + line('M44 192 Q90 178 136 170', '#C97E2A', 2.5) + label(84, 232, 'pancreas'))}
            ${only('1 2', stream('M96 170 Q100 130 160 92', 4, 2.4, '<path d="M-5 -5 h10 v10 h-10 Z" fill="#3B82D6" stroke="#1F4E8C" stroke-width="1"></path>') + label(112, 138, 'insulin', 'end'))}
            ${part(2, `<rect x="232" y="146" width="136" height="68" rx="20" fill="#CDE9F7" stroke="#3B7FA8" stroke-width="2.5"></rect>${dot(338, 184, 12, '#7F9CC9')}<path d="M276 146 h30" stroke="var(--inset)" stroke-width="5"></path>${label(300, 232, 'body cell')}`)}
            ${only(2, stream('M290 92 V178', 3, 2, sugarCube(0, 0)))}${only('2 3', sugarCube(262, 178) + sugarCube(284, 196) + sugarCube(308, 172))}
            ${label(394, 132, 'yellow: sugar', 'end')}`
    };

    // ---------- Reproduction ----------
    const rod = (colour, edge) => `${line('M22 0 q7 -7 13 0 t13 0', edge, 2)}<rect x="-22" y="-10" width="44" height="20" rx="10" fill="${colour}" stroke="${edge}" stroke-width="2"></rect>${line('M-10 -2 q5 -5 10 0 t10 0', edge, 1.8)}`;
    ART.bacteria = {
        h: 240,
        svg: `<ellipse cx="200" cy="112" rx="192" ry="102" fill="#CFE9FA" stroke="#7FB4D6" stroke-width="3"></ellipse><g class="show"><ellipse cx="200" cy="112" rx="190" ry="100" fill="#FFB59A" opacity="0.65"></ellipse></g>
            ${[[92, 66, 20], [160, 48, -14], [250, 52, 30], [316, 82, -24], [74, 124, -30], [150, 168, 12], [262, 170, -18], [332, 138, 24]].map(([x, y, a], i) => `<g class="lv-move hide" style="--a:translate(${x}px,${y}px) rotate(${a}deg);--b:translate(${x}px,${y}px) rotate(${a + 40}deg) scale(0.3);transition-delay:${i * 0.06}s">${rod('#8CD07A', '#3F8A35')}</g>`).join('')}
            ${[[172, 110, 10, 130, 110], [238, 116, -20, 262, 100]].map(([x, y, a, b, c]) => `<g class="lv-move" style="--a:translate(${x}px,${y}px) rotate(${a}deg);--b:translate(${b}px,${c}px) rotate(${a}deg) scale(1.15)">${rod('#F6A04D', '#A8620F')}</g>`).join('')}
            <g class="show late">${[[188, 62, 24], [196, 158, -12], [318, 134, 16]].map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})">${rod('#F6A04D', '#A8620F')}</g>`).join('')}</g>${label(200, 234, 'bacteria in water, seen through a microscope')}`
    };

    const blob = '#A7D8E8';
    const amoeba = d => path(d, blob, 'stroke="#4B8CA6" stroke-width="3"');
    const grains = (x, y) => [[-30, 14], [24, -20], [30, 18], [-18, -24]].map(([a, b]) => dot(x + a, y + b, 4, '#6FAFC6')).join('');
    ART.amoeba = {
        h: 210,
        svg: `<g class="hide">${amoeba('M106 96 C90 60 130 50 148 62 C158 24 196 30 206 50 C236 28 274 42 268 70 C306 66 320 100 292 116 C308 146 270 168 246 154 C232 184 190 182 184 160 C156 180 118 168 126 140 C96 140 92 112 106 96 Z')}${grains(200, 106)}<ellipse cx="182" cy="106" rx="19" ry="14" fill="#5B7FA8"></ellipse><ellipse cx="218" cy="106" rx="19" ry="14" fill="#5B7FA8"></ellipse></g>
            <g class="lv-move show" style="--a:translate(70px,0px);--b:translate(0px,0px)">${amoeba('M48 92 C38 66 66 52 82 62 C92 34 126 40 128 62 C156 58 166 88 148 104 C166 126 142 152 120 142 C112 168 78 166 76 144 C46 148 30 116 48 92 Z')}${grains(100, 104)}<ellipse cx="98" cy="104" rx="18" ry="14" fill="#5B7FA8"></ellipse></g>
            <g class="lv-move show" style="--a:translate(-70px,0px);--b:translate(0px,0px)">${amoeba('M252 104 C236 86 252 60 274 66 C280 38 312 40 320 60 C346 50 368 78 352 98 C374 116 356 146 334 138 C326 164 292 164 288 142 C262 150 240 126 252 104 Z')}${grains(304, 104)}<ellipse cx="302" cy="104" rx="18" ry="14" fill="#5B7FA8"></ellipse></g>
            ${label(200, 202, 'the dark part is the nucleus')}`
    };

    ART.budding = {
        h: 156,
        svg: `${line('M52 126 V62', '#E5A35C', 16)}${line('M52 62 Q36 50 34 28 M52 60 Q46 40 50 20 M52 60 Q60 40 68 24 M52 62 Q72 54 78 38', '#E5A35C', 3.5)}${line('M58 96 Q76 94 80 78', '#E5A35C', 9)}${line('M80 76 Q76 68 74 62 M80 76 Q84 68 90 64', '#E5A35C', 2.5)}${label(54, 148, 'Hydra')}
            ${path('M130 20 C146 16 156 26 154 40 L140 44 L128 40 C124 30 124 22 130 20 Z', '#8A7FB0')}${dot(136, 29, 2.5, '#fff')}${dot(145, 29, 2.5, '#fff')}${path('M128 54 L154 54 L156 82 L128 82 Z', '#8A7FB0')}${path('M129 96 H156 C154 112 148 124 142 126 C136 124 130 112 129 96 Z', '#8A7FB0')}${line('M116 48 H168 M116 89 H168', 'var(--text-2)', 2, 'stroke-dasharray="5 5"')}${label(142, 148, 'Planaria, cut')}
            ${path('M206 74 C214 30 276 22 292 70 C286 112 220 122 206 74 Z', '#7CBF5A', 'stroke="#3F8A35" stroke-width="2"')}${line('M210 74 Q250 66 288 70', '#3F8A35', 2)}${[[222, 42], [256, 30], [286, 50], [284, 92], [250, 110], [220, 100]].map(([x, y]) => `<g transform="translate(${x} ${y})">${leaf(0, 0, -50, 0.32, '#B7E58F')}${leaf(0, 0, -130, 0.32, '#B7E58F')}</g>`).join('')}${label(248, 148, 'Bryophyllum leaf')}
            ${line('M330 118 H394 M346 118 V56 M368 118 V44 M388 118 V66 M346 118 l-6 10 M368 118 l6 10', '#9AA5B4', 3)}${[[346, 48], [368, 36], [388, 58]].map(([x, y]) => dot(x, y, 10, '#3B4252') + dot(x - 3, y - 3, 1.8, '#C9D1DC') + dot(x + 3, y + 2, 1.8, '#C9D1DC')).join('')}${label(355, 148, 'bread mould')}`
    };

    const egg = (x, y, r, inside) => `${dot(x, y, r + 9, '#FFE3EA', 'stroke="#E79AB0" stroke-width="2" stroke-dasharray="5 4"')}${dot(x, y, r, '#FFC6D3', 'stroke="#C9607E" stroke-width="2.5"')}${inside}`;
    const chromosomes = (x, y, colour, text) => `${[[-13, -8], [0, -12], [13, -6], [-7, 6], [8, 8]].map(([a, b]) => line(`M${x + a - 3.5} ${y + b - 5} L${x + a + 3.5} ${y + b + 5} M${x + a + 3.5} ${y + b - 5} L${x + a - 3.5} ${y + b + 5}`, colour, 3)).join('')}${text ? `<text class="lv-dark" x="${x}" y="${y + 30}" style="font-size:13px">${text}</text>` : ''}`;
    ART.zygote = {
        h: 220,
        svg: `${egg(276, 106, 62, '<g class="hide">' + chromosomes(276, 100, '#C2335C', '23') + '</g><g class="show late">' + chromosomes(260, 92, '#C2335C') + chromosomes(292, 108, '#2F6FC9') + '<text class="lv-dark" x="276" y="150" style="font-size:15px">46</text></g>')}
            <g class="lv-move" style="--a:translate(96px,106px) scale(1.5);--b:translate(216px,106px) scale(1.1)">${sperm('#9CC4FF')}<g class="hide"><text class="lv-dark" dy="0.35em" style="font-size:11px">23</text></g></g>
            <g class="hide">${label(90, 160, 'sperm')}${label(276, 204, 'egg')}</g><g class="show late">${label(276, 204, 'zygote: the first cell of a baby')}</g>`
    };
    ART.xy = {
        h: 220,
        svg: `${egg(290, 106, 58, '<text class="lv-dark" x="300" y="113" style="font-size:22px">X</text><g class="show late"><text class="lv-dark" x="276" y="113" style="font-size:22px">Y</text></g>')}
            <g class="lv-move" style="--a:translate(90px,62px) scale(1.35);--b:translate(150px,48px) scale(1.35)">${sperm('#FFB3C1', 'X')}</g><g class="lv-move" style="--a:translate(90px,152px) scale(1.35) rotate(0deg);--b:translate(226px,112px) scale(1.2) rotate(-4deg)">${sperm('#9CC4FF', 'Y')}</g>
            ${label(290, 200, 'egg')}${label(90, 206, 'two sperms')}`
    };

    const petals = `${path('M200 176 C130 150 90 90 118 44 C160 54 190 110 200 176 Z', '#F59AB5', 'stroke="#C9607E" stroke-width="2"')}${path('M200 176 C270 150 310 90 282 44 C240 54 210 110 200 176 Z', '#F59AB5', 'stroke="#C9607E" stroke-width="2"')}`;
    const stem = `${line('M200 240 V188', DARKGREEN, 9)}${path('M200 190 C172 190 152 178 146 160 C170 162 192 172 200 190 Z', GREEN)}${path('M200 190 C228 190 248 178 254 160 C230 162 208 172 200 190 Z', GREEN)}`;
    const stamen = s => `${line(`M${200 + s * 8} 176 Q${200 + s * 24} 130 ${200 + s * 40} 88`, '#F1E2B4', 4)}${oval(200 + s * 42, 80, 8, 13, '#F5B52E', `stroke="#A8690F" stroke-width="2" transform="rotate(${s * 18} ${200 + s * 42} 80)"`)}`;
    const pistil = `${path('M194 150 L196 66 H204 L206 150 Z', '#A9D68A')}${oval(200, 62, 14, 7, '#7FB85E', 'stroke="#4E8F3C" stroke-width="2"')}${path('M200 140 C178 146 174 184 200 190 C226 184 222 146 200 140 Z', '#A9D68A', 'stroke="#4E8F3C" stroke-width="2.5"')}`;
    const ovule = oval(200, 168, 9, 11, '#FFF6D9', 'stroke="#A98F4A" stroke-width="2"');
    ART.flower = {
        h: 250,
        svg: `${petals}${stem}${stamen(-1)}${stamen(1)}${pistil}${ovule}
            ${label(8, 62, 'anther', 'start', 'M50 60 L150 78')}${label(8, 130, 'filament', 'start', 'M60 126 L176 124')}${label(392, 36, 'stigma', 'end', 'M346 34 L212 58')}${label(392, 112, 'style', 'end', 'M360 108 L206 108')}${label(392, 168, 'ovary', 'end', 'M352 164 L222 166')}${label(8, 200, 'sepal', 'start', 'M44 194 L156 170')}${label(70, 20, 'petal', 'middle', 'M86 24 L122 54')}`
    };
    ART.pollen = {
        h: 250,
        svg: `<g data-only="none 0 1 2 3">${petals}${stamen(-1)}${stamen(1)}</g>${stem}<g data-only="none 0 1 2 3">${pistil}</g><g data-only="none 0 1 2">${ovule}</g>
            ${only('0', `<g class="lv-hover">${oval(236, 34, 15, 10, '#FFC53D', 'stroke="#3B2E12" stroke-width="2"')}${line('M230 26 V42 M238 25 V43', '#3B2E12', 4)}${oval(232, 20, 11, 6, '#DDEBF7', 'stroke="#8FA3B8" stroke-width="1.5" transform="rotate(-24 232 20)"')}${dot(252, 33, 6, '#3B2E12')}</g>`)}
            ${only('0 1 2', [[192, 54], [202, 52], [210, 55]].map(([x, y]) => dot(x, y, 4.5, '#F5B52E', 'stroke="#A8690F" stroke-width="1.2"')).join(''))}
            ${only('1 2', `<path class="lv-grow" d="M202 56 C200 90 203 120 200 158" fill="none" stroke="#D9821C" stroke-width="4" stroke-linecap="round"></path>`)}
            ${only('2', `<g class="lv-pop">${dot(200, 166, 6, '#E5484D')}${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return line(`M${(200 + Math.cos(a) * 17).toFixed(1)} ${(167 + Math.sin(a) * 17).toFixed(1)} L${(200 + Math.cos(a) * 25).toFixed(1)} ${(167 + Math.sin(a) * 25).toFixed(1)}`, '#F5B52E', 3); }).join('')}</g>`)}
            ${only('3', oval(200, 167, 11, 14, '#9A6B43', 'stroke="#5E3D20" stroke-width="2"') + path('M196 160 q8 6 0 14', 'none', 'stroke="#DDF0C8" stroke-width="3"'))}
            ${only('4', `<g class="lv-pop">${path('M200 96 C140 84 128 190 200 196 C272 190 260 84 200 96 Z', '#E5484D', 'stroke="#9C2F2C" stroke-width="3"')}${path('M200 112 C160 104 152 178 200 184 C248 178 240 104 200 112 Z', '#FFE9C9')}${[[186, 142], [214, 142], [200, 162]].map(([x, y]) => oval(x, y, 7, 10, '#7A4A22')).join('')}${line('M200 98 Q204 82 214 76', DARKGREEN, 4)}</g>${label(280, 150, 'fruit', 'start')}${label(280, 168, 'with seeds', 'start')}`)}
            ${only('0', label(262, 20, 'a bee brings pollen', 'start'))}${only('1', label(308, 114, 'pollen tube', 'start', 'M304 110 L206 110'))}${only('2', label(282, 176, 'gametes join', 'start', 'M278 172 L212 168'))}${only('3', label(282, 176, 'seed', 'start', 'M278 172 L214 168'))}`
    };

    // Plain diagrams of the organs inside, like the ones in the textbook
    ART.male = {
        h: 262,
        svg: `${path('M160 30 C160 8 240 8 240 30 C244 74 226 92 200 92 C174 92 156 74 160 30 Z', '#F7E3A1', 'stroke="#B99A4A" stroke-width="2.5"')}<text class="lv-dark" x="200" y="54" style="font-size:12px">bladder</text>
            ${part(1, [1, -1].map(s => line(`M${200 + s * 62} 196 C${200 + s * 104} 150 ${200 + s * 96} 40 ${200 + s * 52} 44 C${200 + s * 30} 60 ${200 + s * 34} 96 ${200 + s * 8} 116`, '#7FA3E8', 7)).join(''))}
            ${part(2, [1, -1].map(s => path(`M${200 + s * 12} 108 C${200 + s * 26} 78 ${200 + s * 54} 74 ${200 + s * 50} 92 C${200 + s * 46} 108 ${200 + s * 26} 112 ${200 + s * 12} 108 Z`, '#F0A24E', 'stroke="#A8620F" stroke-width="2"')).join(''))}
            ${part(4, line('M200 92 V250', '#E6C860', 9))}${part(3, path('M174 118 C174 102 226 102 226 118 C226 142 174 142 174 118 Z', '#D98AD0', 'stroke="#96508E" stroke-width="2.5"') + line('M200 104 V138', '#E6C860', 6))}
            ${part(0, [1, -1].map(s => oval(200 + s * 58, 216, 22, 27, '#F2A7B5', 'stroke="#B4677A" stroke-width="2.5"')).join(''))}
            ${label(394, 60, 'vas deferens', 'end', 'M312 58 L282 62')}${label(6, 96, 'seminal vesicle', 'start', 'M106 92 L150 90')}${label(6, 128, 'prostate', 'start', 'M62 124 L172 122')}${label(394, 220, 'testis', 'end', 'M352 216 L282 216')}${label(6, 180, 'urethra', 'start', 'M56 176 L194 176')}`
    };
    ART.female = {
        h: 236,
        svg: `${[1, -1].map(s => line(`M${200 + s * 44} 66 C${200 + s * 90} 30 ${200 + s * 140} 44 ${200 + s * 142} 84`, '#F2A7B5', 15) + [-9, 0, 9].map(a => line(`M${200 + s * 142 + a * 0.4} 84 L${200 + s * 138 + a} 102`, '#F2A7B5', 5)).join('')).join('')}
            ${path('M140 52 C160 34 240 34 260 52 C268 90 236 130 224 164 L226 214 H174 L176 164 C164 130 132 90 140 52 Z', '#E58A9C', 'stroke="#A8485E" stroke-width="2.5"')}${path('M158 62 C176 52 224 52 242 62 C244 92 216 126 210 160 V214 H190 V160 C184 126 156 92 158 62 Z', '#FCE4E8')}
            ${[1, -1].map(s => oval(200 + s * 122, 124, 22, 15, '#F7D9A0', 'stroke="#B98A3A" stroke-width="2.5"') + [[-8, 3], [6, -4], [8, 5]].map(([a, b]) => dot(200 + s * 122 + a, 124 + b, 3.2, '#E0A94A')).join('')).join('')}
            ${part(0, '<g data-only="none 0 1 2">' + line('M164 68 C182 60 218 60 236 68 C236 92 210 124 204 152 M164 68 C166 92 190 124 196 152', '#C2335C', 9) + '</g>')}
            ${only('1', stream('M312 116 Q344 104 340 86', 1, 2.2, '<circle r="6.5" fill="#FFF1B8" stroke="#A8690F" stroke-width="2"></circle>'))}
            ${only('2', `<circle class="lv-bob" cx="296" cy="45" r="7" fill="#FFF1B8" stroke="#A8690F" stroke-width="2"></circle>${label(296, 24, 'egg')}`)}
            ${only('3', `${line('M166 72 q10 -6 18 -6 M218 66 q10 0 18 6', '#C2335C', 4)}${stream('M200 90 V226', 5, 2.6, '<circle r="4.5" fill="#C2335C"></circle>')}`)}
            ${label(8, 30, 'fallopian tube', 'start', 'M70 36 L96 46')}${label(8, 160, 'ovary', 'start', 'M34 146 L62 132')}${label(394, 190, 'uterus', 'end', 'M350 184 L232 142')}${only('0', label(394, 214, 'thick lining', 'end'))}`
    };

    ART.placenta = {
        h: 246,
        svg: `<rect x="0" y="0" width="186" height="246" fill="#E8777B"></rect>${stream('M20 -10 V256', 4, 9, redCell)}${stream('M60 256 V-10', 4, 11, redCell)}
            ${path('M400 0 H186 V16 H132 C104 16 104 56 132 56 H186 V94 H122 C94 94 94 136 122 136 H186 V176 H132 C104 176 104 216 132 216 H186 V246 H400 Z', '#FBE0D8', 'stroke="#C98A7A" stroke-width="3"')}
            ${line('M250 36 H138 M250 115 H128 M250 196 H138', '#4F7FD9', 7)}${line('M250 36 V196 M250 115 H300', '#8A5AA8', 9)}
            <g transform="translate(340 128)">${oval(0, 4, 54, 66, '#DCEFFA', 'stroke="#8FB7D1" stroke-width="2.5"')}${dot(8, -22, 20, SKIN)}${path('M8 -6 C32 2 30 44 4 48 C-18 50 -20 36 -6 34 C6 32 4 20 -4 16 C-14 10 -8 -6 8 -6 Z', SKIN)}${line('M-8 20 Q-26 14 -42 -12', '#8A5AA8', 6)}${line('M12 6 Q-4 10 -6 22', '#DDA883', 3)}${line('M1 -24 q4 3 7 0', '#8A5A33', 2)}</g>
            ${[['O₂', 84, 34, 176, 36], ['G', 76, 78, 212, 115], ['O₂', 70, 116, 250, 78], ['G', 84, 160, 176, 196], ['O₂', 88, 222, 250, 160]].map(([s, x, y, a, b], i) => ball(s, x, y, a, b, { wait: i * 0.12 })).join('')}${[['W', 162, 36, 40, 50], ['W', 158, 196, 38, 192]].map(([s, x, y, a, b]) => ball(s, x, y, a, b, { c: '#C7A3E8', wait: 0.4 })).join('')}
            <text class="lv-dark" x="102" y="14" style="font-size:12px;fill:#fff">mother</text><text class="lv-dark" x="340" y="222" style="font-size:12px">embryo</text><text class="lv-dark" x="228" y="236" style="font-size:12px">placenta</text>`
    };

    // ---------- Heredity ----------
    const helix = Array.from({ length: 11 }, (_, i) => { const y = 26 + i * 15, a = Math.sin(i * 0.72) * 22; return `${line(`M${50 - a} ${y} H${50 + a}`, ['#E5484D', '#3B82D6', '#12A877', '#F5B52E'][i % 4], 4)}${dot(50 - a, y, 5, '#8E6FD6')}${dot(50 + a, y, 5, '#5B3FA0')}`; }).join('');
    const pea = (x, top, leaves, size = 0.75) => `${line(`M${x} 196 Q${x - 6} ${(196 + top) / 2} ${x} ${top}`, DARKGREEN, 6)}${leaves.map((y, i) => leaf(x - 2, y, i % 2 ? -152 : -28, size)).join('')}${dot(x, top, 6, '#F59AB5')}`;
    ART.genechain = {
        h: 232,
        svg: `${part(0, `<rect x="24" y="76" width="52" height="50" rx="8" fill="#FFE58A" opacity="0.55"></rect>${helix}${label(50, 222, 'gene on DNA')}`)}${line('M90 106 H114 M106 99 L115 106 L106 113', 'var(--text-2)', 3)}
            ${part(1, `${path('M160 66 C190 62 200 92 190 110 C200 130 172 148 150 138 C128 138 122 112 132 98 C126 80 142 66 160 66 Z', '#F0A24E', 'stroke="#A8620F" stroke-width="2.5"')}${line('M144 88 q10 -9 18 0 t16 4 M142 112 q12 9 22 0 t18 2', '#FFDDB0', 4)}${label(160, 222, 'enzyme')}`)}${line('M204 106 H226 M218 99 L227 106 L218 113', 'var(--text-2)', 3)}
            ${part(2, `${[[252, 78], [276, 92], [250, 108], [274, 124], [256, 138]].map(([x, y], i) => `<g class="lv-bob" style="animation-delay:${i * 0.25}s">${dot(x, y, 9, '#5FB59A', 'stroke="#2F6F5B" stroke-width="2"')}</g>`).join('')}${label(264, 222, 'hormone')}`)}
            ${part(3, `${path('M304 196 H400 V206 H304 Z', SOIL)}${pea(326, 30, [170, 144, 118, 92, 66])}${pea(374, 150, [182, 168], 0.46)}${label(326, 222, 'T')}${label(376, 222, 'only t')}`)}`
    };

    // ---------- Our environment ----------
    ART.foodchain = {
        h: 236,
        loop: true,
        route: ['M52 148', 'Q92 92 122 126', 'Q160 90 200 142', 'Q250 84 304 122', 'Q356 150 330 206'],
        close: 'Q180 236 52 148',
        svg: `${path('M0 168 H400 V236 H0 Z', SOIL)}${path('M0 160 Q100 150 200 160 T400 158 V180 H0 Z', GREEN)}${sun(366, 30, 16)}
            ${part(0, [18, 28, 38, 48, 58, 68, 78].map((x, i) => path(`M${x - 4} 166 Q${x - 2} ${130 - (i % 3) * 8} ${x + (i % 2 ? 9 : -7)} ${112 - (i % 3) * 9} Q${x + 4} 138 ${x + 5} 166 Z`, i % 2 ? '#5DA83F' : '#7CC653')).join(''))}
            ${part(1, `${oval(124, 140, 22, 8, '#9CC43C', 'stroke="#5E7F1C" stroke-width="2"')}${dot(146, 136, 8, '#9CC43C', 'stroke="#5E7F1C" stroke-width="2"')}${dot(149, 134, 2, '#1F2A10')}${line('M114 138 L104 116 L98 160 M130 146 L134 160 M140 145 L146 160', '#5E7F1C', 3)}${line('M150 129 Q160 118 166 120', '#5E7F1C', 2)}`)}
            ${part(2, `${path('M182 166 C176 142 196 128 214 130 C230 126 238 140 234 150 C236 162 222 168 208 168 Z', '#4FAE5A', 'stroke="#2C6E35" stroke-width="2"')}${dot(224, 130, 7, '#4FAE5A', 'stroke="#2C6E35" stroke-width="2"')}${dot(225, 129, 3, '#10240F')}${line('M220 148 Q230 150 234 146', '#2C6E35', 2)}${line('M188 166 Q174 160 180 150 M180 170 h14 M216 170 h14', '#2C6E35', 4)}`)}
            ${part(3, `${line('M268 164 Q282 142 296 160 T326 158 Q342 150 334 132 Q328 116 314 120', '#C98A2E', 11)}${line('M268 164 Q282 142 296 160 T326 158 Q342 150 334 132 Q328 116 314 120', '#F0C46E', 4, 'stroke-dasharray="6 7"')}${oval(308, 120, 11, 7, '#C98A2E')}${dot(305, 118, 2, '#1F1608')}${line('M297 122 h-9 m0 0 l-5 -3 m5 3 l-5 3', BLOOD, 2)}`)}
            ${part(4, `${dot(330, 206, 24, '#E9DDC9', 'stroke="#7A5533" stroke-width="2.5"')}${[[320, 198, 20], [336, 200, -30], [326, 212, -10], [340, 214, 40]].map(([x, y, a]) => `<rect x="${x - 7}" y="${y - 3}" width="14" height="6" rx="3" fill="#8A6FD6" transform="rotate(${a} ${x} ${y})"></rect>`).join('')}`)}
            <text class="lv-lab" x="48" y="98">grass</text>${label(130, 106, 'grasshopper')}${label(212, 114, 'frog')}${label(312, 102, 'snake')}<text class="lv-dark" x="296" y="212" text-anchor="end" style="text-anchor:end;font-size:13px;fill:#fff">bacteria in the soil</text>`,
        token: '<circle r="11" fill="#FFD84D" opacity="0.5"></circle><circle r="6" fill="#FFC20E" stroke="#8A5A1C" stroke-width="1.5"></circle>'
    };

    // ---------- How a drawing is used ----------
    const board = (art, text, still) => `<svg class="lv-drawing${still ? ' on' : ''}" viewBox="0 0 400 ${art.h}" role="img" aria-label="${escape(text)}"><defs>${art.defs || ''}</defs>${art.svg}${art.route && !still ? `<g class="lv-runner">${art.token || '<circle r="7" fill="#FFC53D"></circle>'}</g>` : ''}</svg>`;

    // Lights up part n (-1: none) and shows what belongs to it
    function light(svg, n) {
        const has = value => value.split(' ').includes(n < 0 ? 'none' : String(n));
        svg.classList.toggle('picked', n >= 0);
        svg.dataset.step = n;
        svg.querySelectorAll('[data-part]').forEach(g => g.classList.toggle('lit', has(g.dataset.part)));
        svg.querySelectorAll('[data-only]').forEach(g => g.classList.toggle('there', has(g.dataset.only)));
        svg.querySelectorAll('[data-from]').forEach(g => g.classList.toggle('there', n >= Number(g.dataset.from)));
    }

    function real(el, spec) {
        const art = ART[spec.art];
        if (spec.items) return parts(el, spec, art);
        el.innerHTML = `${board(art, spec.label)}<div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge">${escape(spec.button)}</button></div>${captionHtml(spec.before)}`;
        const svg = el.querySelector('svg'), button = el.querySelector('button');
        light(svg, -1);
        button.addEventListener('click', () => {
            button.classList.remove('lv-nudge');
            const on = svg.classList.toggle('on');
            button.textContent = on ? spec.back || 'Start again' : spec.button;
            say(el, on ? spec.after : spec.before);
        });
    }

    function parts(el, spec, art) {
        const { items } = spec;
        el.innerHTML = `${board(art, spec.label || spec.centre || items.map(o => o.name).join(', '))}
            <div class="lv-controls lv-stops" role="group" aria-label="Parts">${items.map((o, i) => `<button type="button" class="learn-mode" aria-pressed="false" data-stop="${i}">${escape(o.name)}</button>`).join('')}</div>
            ${spec.button ? `<div class="lv-controls"><button type="button" class="btn secondary-btn btn-sm lv-nudge" data-go>${escape(spec.button)}</button></div>` : ''}
            ${captionHtml(spec.begin || spec.start || (spec.button ? 'Press the button, or tap a part.' : 'Tap a part to see what it does.'))}`;
        const svg = el.querySelector('svg'), go = el.querySelector('[data-go]'), buttons = el.querySelectorAll('[data-stop]'), runner = svg.querySelector('.lv-runner');
        let now = -1, timer = null, frame = null, travel = null;
        light(svg, -1);
        if (runner) {
            // How far along the line each stop is
            const measure = d => { const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d); return p; };
            const whole = measure(art.route.join(' ') + (art.close ? ` ${art.close}` : '')), all = whole.getTotalLength();
            const at = art.route.map((_, i) => (i ? measure(art.route.slice(0, i + 1).join(' ')).getTotalLength() : 0));
            const put = far => { const p = whole.getPointAtLength(art.close ? far % all : far); runner.style.transform = `translate(${p.x}px,${p.y}px)`; };
            let far = 0;
            put(0);
            travel = i => {
                cancelAnimationFrame(frame);
                const start = far, end = i === 0 && art.close && now === items.length - 1 ? all : at[i], began = performance.now(), took = 500 + Math.min(1300, Math.abs(end - start) * 5);
                runner.classList.add('on');
                if (art.colours) runner.style.color = art.colours[i];
                const move = time => {
                    const t = calm() ? 1 : Math.min(1, Math.max(0, time - began) / took);
                    far = start + (end - start) * (t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2);
                    put(far);
                    if (t < 1 && el.isConnected) frame = requestAnimationFrame(move);
                    else if (art.close) far = end % all;
                };
                move(began);
            };
        }
        const show = i => {
            travel?.(i);
            now = i;
            light(svg, i);
            pick(buttons, buttons[i]);
            say(el, `${items[i].name}: ${items[i].about}`);
        };
        const stop = () => {
            clearTimeout(timer);
            timer = null;
            if (go) go.textContent = spec.button;
        };
        const run = (i, left) => {
            if (!el.isConnected || !left) return stop();
            show(i % items.length);
            timer = setTimeout(run, 3200, i + 1, left - 1);
        };
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-stop]'), g = e.target.closest('[data-part]');
            const i = b ? Number(b.dataset.stop) : g ? Number(g.dataset.part.split(' ')[0]) : -1;
            if (i >= 0) {
                stop();
                show(i);
            } else if (e.target.closest('[data-go]')) {
                go.classList.remove('lv-nudge');
                if (timer) return stop();
                go.textContent = 'Stop';
                run(0, items.length + (spec.once ? 0 : 1));
            }
        });
    }

    window.LearnVisuals.add('real', real);
    window.LearnVisuals.art = {
        ART,
        draw: { path, line, dot, oval, label, part, from, only, ball, stream, sun, escape },
        // A drawing on its own, above another kind of picture
        still(el, name) {
            el.innerHTML = board(ART[name], `Drawing: ${name}`, true);
            light(el.querySelector('svg'), -1);
        }
    };
})();
