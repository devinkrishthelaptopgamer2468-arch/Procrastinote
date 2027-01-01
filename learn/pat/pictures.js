// Moving pictures only Physical Activity Trainer needs. Used like the ones in learn/visuals.js: see: { kind, ... }
//   move  - a child doing a movement over and over. moves: names from MOVES below, words: { name: what to notice }, start
//   props - a shelf of sports equipment; tap one to read what it's for. items: names from PROPS, start, done
(function () {
    'use strict';

    const { escape, captionHtml, say, pick, calm, celebrate } = window.LearnVisuals.kit;

    // ---------- A child who moves ----------
    // Angles in degrees at five moments of one round (the last is the same as the first). 0 hangs straight down,
    // minus is forwards (to the right), plus is backwards. a = the near side, b = the far side.
    // body: [across, up or down] of the hips, lean: the upper body
    const still = n => [n, n, n, n, n];
    const MOVES = {
        walk: { name: 'Walk', time: 1250, legA: [-24, 0, 24, 2, -24], shinA: [2, 0, 12, 42, 2], legB: [24, 2, -24, 0, 24], shinB: [12, 42, 2, 0, 12], armA: [24, 0, -24, 0, 24], armB: [-24, 0, 24, 0, -24], elbow: still(-12), up: [3, 0, 3, 0, 3], lean: still(0) },
        run: { name: 'Run', time: 680, legA: [-52, 4, 38, -8, -52], shinA: [22, 8, 52, 100, 22], legB: [38, -8, -52, 4, 38], shinB: [52, 100, 22, 8, 52], armA: [50, 0, -50, 0, 50], armB: [-50, 0, 50, 0, -50], elbow: still(-88), up: [-7, 3, -7, 3, -7], lean: still(9) },
        jump: { name: 'Jump', time: 1700, legA: [-50, -4, -14, -50, -50], shinA: [86, 4, 24, 84, 86], legB: [-50, -4, -14, -50, -50], shinB: [86, 4, 24, 84, 86], armA: [45, -130, -150, -30, 45], armB: [45, -130, -150, -30, 45], elbow: still(-15), up: [17, -14, -46, 17, 17], lean: [18, 2, 0, 16, 18] },
        hop: { name: 'Hop', time: 1150, legA: [-34, -2, -8, -34, -34], shinA: [60, 2, 14, 58, 60], legB: still(-26), shinB: still(96), armA: [30, -40, -60, -10, 30], armB: [-30, 20, 40, 0, -30], elbow: still(-60), up: [10, -12, -33, 10, 10], lean: [10, 2, 0, 9, 10] },
        throw: { name: 'Throw', time: 2200, legA: [4, 10, 24, 30, 4], shinA: [2, 8, 10, 18, 2], legB: [-4, -14, -32, -34, -4], shinB: [4, 6, 10, 14, 4], armA: [20, 118, 214, 292, 380], armB: [0, -84, -50, 20, 0], elbow: [-20, -60, -50, -8, -20], up: [0, 1, 5, 7, 0], lean: [0, -12, 6, 20, 0], ball: 'air' },
        kick: { name: 'Kick', time: 2000, legA: [0, 46, -30, -70, 0], shinA: [2, 84, 20, 4, 2], legB: [0, -8, -2, 6, 0], shinB: [2, 14, 10, 6, 2], armA: [0, -40, 20, 40, 0], armB: [0, 50, -30, -60, 0], elbow: still(-25), up: [0, 2, 1, 0, 0], lean: [0, 6, -4, -10, 0], ball: 'ground' },
        balance: { name: 'Balance', time: 3000, legA: [66, 70, 66, 71, 66], shinA: still(6), legB: [0, 2, -1, 2, 0], shinB: still(2), armA: [-92, -84, -96, -86, -92], armB: [82, 92, 80, 90, 82], elbow: still(-4), up: still(-12), lean: [34, 37, 33, 37, 34], beam: true }
    };
    const SKIN = '#C98A5B', FAR = '#B2774A';
    const leg = (cls, skin, shorts, shoe) => `<g class="${cls}"><path d="M0 0V25" stroke="${shorts}" stroke-width="15"></path><g transform="translate(0 27)"><g class="${cls === 'legA' ? 'shinA' : 'shinB'}"><path d="M0 0V24" stroke="${skin}" stroke-width="10"></path><path d="M-1 29h12" stroke="${shoe}" stroke-width="10"></path></g></g></g>`;
    const arm = (cls, skin, top) => `<g class="${cls}"><path d="M0 0V17" stroke="${top}" stroke-width="11"></path><g transform="translate(0 19)"><g class="elbow"><path d="M0 0V17" stroke="${skin}" stroke-width="8"></path></g></g></g>`;
    const childHtml = `<svg class="mv" viewBox="0 -24 360 234" role="img" aria-label="A child moving">
        <rect y="-24" width="360" height="234" rx="14" fill="#CDEBFF"></rect><circle cx="316" cy="20" r="17" fill="#FFD84D"></circle>
        <g class="mv-clouds" fill="#fff"><path d="M40 52a13 13 0 0 1 24-7 11 11 0 0 1 17 9 8 8 0 0 1-1 15H42a9 9 0 0 1-2-17z"></path><path d="M214 34a10 10 0 0 1 19-5 9 9 0 0 1 13 7 6 6 0 0 1-1 12h-30a7 7 0 0 1-1-14z"></path></g>
        <path d="M0 168h360v28a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z" fill="#8BCB6B"></path><g class="mv-grass" stroke="#5FA84E" stroke-width="3" stroke-linecap="round">${Array.from({ length: 12 }, (_, i) => `<path d="M${i * 60 + 12} ${184 + (i % 3) * 6}l3-8M${i * 60 + 18} ${184 + (i % 3) * 6}l4-6"></path>`).join('')}</g>
        <g class="mv-beam"><rect x="92" y="156" width="160" height="11" rx="4" fill="#B9774A"></rect><path d="M112 167v10M232 167v10" stroke="#8E5633" stroke-width="8"></path></g>
        <ellipse class="mv-shade" cx="168" cy="173" rx="30" ry="5" fill="#000" opacity=".16"></ellipse>
        <g transform="translate(165 113)" fill="none" stroke-linecap="round" stroke-linejoin="round"><g class="hips">
            <g transform="translate(-2 0)">${leg('legB', FAR, '#2C4A8C', '#D9DEE8')}</g>
            <g class="lean"><g transform="translate(0 -38)">${arm('armB', FAR, '#D95F45')}</g>
                <path d="M0 -4V-36" stroke="#FF7A59" stroke-width="23"></path>
                <circle cx="3" cy="-62" r="16" fill="${SKIN}"></circle><path d="M-14 -60a17 17 0 0 1 32-11c-9 1-15 3-19 7-2 6-6 8-13 4z" fill="#2B2430"></path><circle cx="11" cy="-62" r="2" fill="#2B2430"></circle><path d="M8 -54q4 3 7 0" stroke="#2B2430" stroke-width="2"></path></g>
            <g>${leg('legA', SKIN, '#3D5FB0', '#fff')}</g>
            <g class="lean"><g transform="translate(0 -38)">${arm('armA', SKIN, '#FF8F6E')}</g></g>
        </g></g>
        <g class="mv-ball"><circle r="9" fill="#FFD84D" stroke="#C98A1B" stroke-width="2"></circle><path d="M-8 -3q8 5 16 0" fill="none" stroke="#C98A1B" stroke-width="2"></path></g></svg>`;

    function move(el, spec) {
        const list = spec.moves.map(name => [name, MOVES[name]]);
        el.innerHTML = `${childHtml}<div class="lv-controls">${list.map(([id, m]) => `<button type="button" class="learn-mode" data-move="${id}" aria-pressed="false">${m.name}</button>`).join('')}</div>${captionHtml(spec.start || 'Press a movement to see it.')}`;
        const svg = el.querySelector('.mv'), buttons = [...el.querySelectorAll('[data-move]')], quiet = calm() || document.documentElement.dataset.skin === 'exam';
        let playing = [];
        const play = (cls, frames, time) => svg.querySelectorAll(`.${cls}`).forEach(part => {
            playing.push(part.animate(frames, { duration: time, iterations: Infinity, easing: 'linear' }));
        });
        function start(id) {
            const m = MOVES[id], turn = list => list.map(a => ({ transform: `rotate(${a}deg)`, easing: 'ease-in-out' }));
            playing.forEach(p => p.cancel());
            playing = [];
            svg.classList.toggle('on-beam', !!m.beam);
            svg.classList.toggle('with-ball', !!m.ball);
            ['legA', 'legB', 'shinA', 'shinB', 'armA', 'armB', 'elbow', 'lean'].forEach(part => play(part, turn(m[part]), m.time));
            play('hips', m.up.map(y => ({ transform: `translateY(${y}px)`, easing: 'ease-in-out' })), m.time);
            play('mv-shade', m.up.map(y => ({ transform: `scaleX(${y < -10 && !m.beam ? 0.6 : 1})` })), m.time);
            const going = { walk: 3400, run: 1300 }[id]; // the ground goes by while you walk or run
            if (going) play('mv-grass', [{ transform: 'translateX(0)' }, { transform: 'translateX(-60px)' }], going / 3);
            if (m.ball === 'air') play('mv-ball', [['150px', '120px', 1, 0], ['128px', '52px', 1, 0.25], ['190px', '38px', 1, 0.52], ['300px', '52px', 1, 0.74], ['385px', '120px', 1, 0.88], ['385px', '120px', 0, 0.9], ['150px', '120px', 0, 0.97], ['150px', '120px', 1, 1]].map(([x, y, opacity, offset]) => ({ transform: `translate(${x}, ${y})`, opacity, offset })), m.time);
            if (m.ball === 'ground') play('mv-ball', [['206px', '164px', 1, 0], ['206px', '164px', 1, 0.55], ['380px', '120px', 1, 0.85], ['380px', '120px', 0, 0.87], ['206px', '164px', 0, 0.94], ['206px', '164px', 1, 1]].map(([x, y, opacity, offset]) => ({ transform: `translate(${x}, ${y})`, opacity, offset })), m.time);
            if (quiet) playing.forEach(p => { p.pause(); p.currentTime = m.time * 0.45; }); // one still moment of it
        }
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-move]');
            if (!b) return;
            pick(buttons, b);
            start(b.dataset.move);
            say(el, spec.words[b.dataset.move]);
        });
        start(spec.moves[0]);
    }

    // ---------- The equipment shelf ----------
    // Drawn on a 64 x 64 board
    const PROPS = {
        parachute: ['Parachute', 'Everyone lifts it together. It teaches high, middle and low levels, and working as a team.', '<path d="M8 38a24 24 0 0 1 48 0z" fill="#FF7A59"/><path d="M22 38c0-14 4-22 10-24 6 2 10 10 10 24z" fill="#FFD84D"/><path d="M8 38l24 18 24-18M22 38l10 18 10-18" fill="none" stroke="#5B6B8C" stroke-width="2"/>'],
        ladder: ['Agility ladder', 'For jumping, hopping, twisting and turning, one space after another.', '<path d="M20 6v52M44 6v52" stroke="#3D5FB0" stroke-width="5"/><path d="M20 14h24M20 27h24M20 40h24M20 53h24" stroke="#FFD84D" stroke-width="5"/>'],
        hoop: ['Hula hoop', 'For jumping in and out, hopping, and turning it around your waist.', '<circle cx="32" cy="32" r="22" fill="none" stroke="#E0559A" stroke-width="6"/><path d="M14 20a22 22 0 0 1 12-9" stroke="#FFD1E6" stroke-width="6" fill="none"/>'],
        cone: ['Marking cone', 'Shows where the play area starts and ends.', '<path d="M10 54h44v5H10z" fill="#C7532F"/><path d="M28 8h8l12 46H16z" fill="#FF7A3D"/><path d="M24.500 24h15l3 11h-21z" fill="#fff"/>'],
        beanbag: ['Bean bag', 'For throwing and catching. It doesn\'t roll away. You can also balance it on your head.', '<path d="M10 26q22-14 44 0 4 14-4 26-18 6-36 0-8-12-4-26z" fill="#3DB88B"/><path d="M16 30q16-8 32 0" stroke="#D7F5E8" stroke-width="3" fill="none" stroke-dasharray="4 4"/>'],
        hurdle: ['Step hurdle', 'For jumping over. Small ones first, higher ones later.', '<path d="M10 20h44" stroke="#FFD84D" stroke-width="8"/><path d="M14 18v36M50 18v36M6 56h16M42 56h16" stroke="#3D5FB0" stroke-width="5"/>'],
        arch: ['Training arch', 'For crawling through. It is also a good target for kicking.', '<path d="M12 56V34a20 20 0 0 1 40 0v22" fill="none" stroke="#8B5CF6" stroke-width="8"/><path d="M4 57h56" stroke="#8BCB6B" stroke-width="4"/>'],
        mat: ['Gym mat', 'For front rolls, back rolls and crawling. It makes the floor soft.', '<path d="M6 40l14-18h40L48 40z" fill="#5B8DEF"/><path d="M6 40h42v10H6z" fill="#3D5FB0"/><path d="M48 40l12-18v10L48 50z" fill="#2C4A8C"/>'],
        beam: ['Balance beam', 'For walking without falling: balance.', '<path d="M6 30h52v9H6z" fill="#C98A5B"/><path d="M14 39v16M50 39v16M8 56h12M44 56h12" stroke="#8E5633" stroke-width="5"/>'],
        baton: ['Relay baton', 'Passed from one runner to the next in a relay race.', '<path d="M14 48L48 14" stroke="#E5484D" stroke-width="11"/><path d="M22 40l6-6M36 26l6-6" stroke="#fff" stroke-width="11"/>'],
        rope: ['Skipping rope', 'For skipping. It trains your heart, your legs and your timing.', '<path d="M14 20C10 60 54 60 50 20" fill="none" stroke="#FF9A3C" stroke-width="4"/><path d="M14 8v14M50 8v14" stroke="#3D5FB0" stroke-width="7"/>'],
        bib: ['Bib', 'Worn in team games, so you can see who is on which team.', '<path d="M18 8h8q6 8 12 0h8l4 48H14z" fill="#3DB88B"/><path d="M27 28h10l-6 18" fill="none" stroke="#fff" stroke-width="5"/>'],
        medicine: ['Medicine ball', 'A heavy ball. Throwing it makes your upper body stronger.', '<circle cx="32" cy="34" r="22" fill="#59616F"/><path d="M12 26q20 12 40 0M12 42q20-12 40 0" fill="none" stroke="#9AA3B5" stroke-width="3"/>'],
        reach: ['Sit and reach box', 'Measures how flexible your back and legs are.', '<path d="M28 24h28v30H28z" fill="#FFB84D"/><path d="M6 22h50v6H6z" fill="#C98A1B"/><path d="M12 22v4M20 22v4M28 22v4M36 22v4M44 22v4" stroke="#fff" stroke-width="2"/>'],
        watch: ['Stopwatch', 'For keeping time.', '<circle cx="32" cy="36" r="21" fill="#fff" stroke="#3D5FB0" stroke-width="5"/><path d="M26 6h12M32 6v8M32 36V23M32 36l8 5" stroke="#E5484D" stroke-width="4"/>'],
        pump: ['Foot pump', 'Fills balls with air.', '<path d="M8 50h48" stroke="#59616F" stroke-width="6"/><path d="M14 48l26-26" stroke="#E5484D" stroke-width="9"/><path d="M44 50V30h10" fill="none" stroke="#2B2430" stroke-width="4"/>']
    };
    function props(el, spec) {
        const seen = new Set();
        el.innerHTML = `${captionHtml(spec.start)}<div class="pat-shelf">${spec.items.map(id => `<button type="button" data-prop="${id}"><svg viewBox="0 0 64 64" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${PROPS[id][2]}</svg><span>${escape(PROPS[id][0])}</span></button>`).join('')}</div>`;
        const buttons = [...el.querySelectorAll('[data-prop]')];
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-prop]');
            if (!b) return;
            pick(buttons, b);
            b.classList.add('seen');
            seen.add(b.dataset.prop);
            const all = seen.size === spec.items.length && !el.classList.contains('solved');
            say(el, `${PROPS[b.dataset.prop][0]}: ${PROPS[b.dataset.prop][1]}${all ? ` ${spec.done}` : ''}`);
            if (all) { el.classList.add('solved'); celebrate(el); }
        });
    }

    Object.entries({ move, props }).forEach(([name, draw]) => window.LearnVisuals.add(name, draw));
})();
