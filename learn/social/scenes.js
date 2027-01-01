// Little scenes for Geography and Economics. They join the pictures in pictures.js and are used the same way:
// see: { kind, ... }
//   hill   - rain on a hillside. Pick what is on the hill and see how much soil washes into the river
//   dam    - one dam, many jobs. Pick a job and watch the water
//   roof   - rain runs off a roof into a tank under the house. Make it rain, then use the water
//   months - the farming year. rows: [[name, sowing month, harvest month, about], ...] with months from 1 to 12
//   market - three people who want to swap things, first without money and then with it
(function () {
    'use strict';

    const { escape, captionHtml, say, replay, pick, modes, onPick, calm, celebrate } = window.LearnVisuals.kit;
    const button = (name, data) => `<button type="button" class="btn secondary-btn btn-sm lv-nudge" ${data}>${escape(name)}</button>`;
    const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
    // Rain over a width, starting at a height and falling a distance
    const rain = (n, wide, top, far) => `<g class="ls-rain">${many(n, i => `<path d="M${8 + (i * 61) % (wide - 16)} ${top + (i * 7) % 14} l-3 11" style="--far:${far}px;animation-delay:${-(i * 0.17) % 1}s"></path>`)}</g>`;

    // ---------- Rain on a hillside ----------
    const HILLS = [
        ['Bare hill', 'bare', 'Nothing holds the soil. The rain washes it down, and the river turns brown.'],
        ['Plant trees', 'trees', 'Roots grip the soil and leaves break the fall of the rain. The river stays clear.'],
        ['Plough across', 'across', 'Contour ploughing: furrows run along the hill, not down it, so each one catches water.'],
        ['Cut terraces', 'steps', 'Terraces: flat steps slow the water down. You can also farm on them.']
    ];
    function hill(el) {
        const y = x => 56 + x * 0.36;
        el.innerHTML = `
            <svg class="ls-scene ls-hill" viewBox="0 0 420 210" role="img" aria-label="Rain falling on a hillside beside a river">
                ${rain(26, 420, 4, 120)}
                <path class="ground slope" d="M0 56 L322 172 V210 H0 Z"></path>
                <path class="ground stepped" d="M0 56 H64 V80 H128 V104 H192 V128 H256 V152 H322 V210 H0 Z"></path>
                <g class="furrows">${many(9, i => `<path d="M${18 + i * 34} ${y(18 + i * 34)} q8 11 20 7"></path>`)}</g>
                <g class="wood">${many(6, i => `<text x="${22 + i * 52}" y="${y(22 + i * 52) + 3}" style="--i:${i}">🌳</text>`)}</g>
                <path class="river" d="M322 172 H420 V210 H322 Z"></path>
                <g class="soil">${many(16, i => { const x = 20 + (i * 47) % 270; return `<circle cx="${x}" cy="${y(x) - 3}" r="${3 + i % 3}" style="--x:${340 - x}px;--y:${(340 - x) * 0.36}px;animation-delay:${-(i * 0.31) % 2.4}s"></circle>`; })}</g>
            </svg>
            ${modes(HILLS.map(([name], i) => [i, name]), 'What is on the hill')}${captionHtml('It is raining hard. Pick what is on the hill and watch the river.')}`;
        const svg = el.querySelector('svg');
        onPick(el, i => { svg.setAttribute('class', `ls-scene ls-hill ${HILLS[i][1]}`); say(el, HILLS[i][2]); });
    }

    // ---------- A dam ----------
    const JOBS = [
        ['Store the rain', 'store', 'The monsoon lasts a few months. The dam keeps that water for the dry ones.'],
        ['Make electricity', 'power', 'Water rushes down through the turbine and spins it. The bulb lights up.'],
        ['Water the fields', 'fields', 'Canals carry the stored water to crops far away.'],
        ['Hold back a flood', 'flood', 'Heavy rain upstream is held in the lake and let out slowly.'],
        ['Years later', 'silt', 'Mud settles at the bottom, so the lake holds less. The river below also gets less rich mud.']
    ];
    function dam(el) {
        el.innerHTML = `
            <svg class="ls-scene ls-dam" viewBox="0 0 420 210" role="img" aria-label="A dam with a lake on the left and a river on the right">
                <g class="cloudy">${rain(14, 180, 0, 70)}</g>
                <g class="lake"><path d="M0 58 q15 -7 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V240 H0 Z"></path></g>
                <path class="mud" d="M0 210 V150 Q90 146 196 178 V210 Z"></path>
                <path class="wall" d="M186 36 H206 L236 210 H186 Z"></path>
                <path class="pipe" d="M186 146 L262 172"></path>
                <g class="wheel" transform="translate(272 172)"><g>${many(6, i => `<path d="M0 0 L0 -17" transform="rotate(${i * 60})"></path>`)}<circle r="5"></circle></g></g>
                <path class="stream" d="M228 188 H420 V210 H236 Z"></path>
                <path class="canal" d="M290 188 C300 140 320 128 420 128"></path>
                <g class="crops">${many(5, i => `<text x="${300 + i * 22}" y="${118 - (i % 2) * 5}" style="--i:${i}">🌾</text>`)}</g>
                <path class="wire" d="M272 152 V66 H330"></path>
                <text class="bulb" x="340" y="74">💡</text>
            </svg>
            ${modes(JOBS.map(([name], i) => [i, name]), 'What the dam does')}${captionHtml('Pick a job and watch what the water does.')}`;
        const svg = el.querySelector('svg');
        onPick(el, i => { svg.setAttribute('class', `ls-scene ls-dam ${JOBS[i][1]}`); say(el, JOBS[i][2]); });
    }

    // ---------- Rainwater from a roof ----------
    function roof(el) {
        el.innerHTML = `
            <svg class="ls-scene ls-roof" viewBox="0 0 420 220" role="img" aria-label="A house with a pipe from its roof to a tank under the ground">
                ${rain(24, 420, 2, 58)}
                <path class="walls" d="M110 86 H290 V150 H110 Z"></path>
                <path class="tiles" d="M92 88 L200 44 L308 88 Z"></path>
                <path class="door" d="M182 106 H214 V150 H182 Z"></path>
                <path class="earth" d="M0 150 H420 V220 H0 Z"></path>
                <path class="tank" d="M226 160 H350 V212 H226 Z"></path>
                <g class="full"><path d="M230 164 q15 -5 29 0 t29 0 t29 0 t29 0 V208 H230 Z"></path></g>
                <path class="gutter" d="M306 88 H322 V162"></path>
                <path class="runs" d="M306 88 H322 V162"></path>
                <text class="pot" x="248" y="146">🪣</text>
            </svg>
            <div class="lv-controls">${button('Make it rain', 'data-rain')}<button type="button" class="btn ghost-btn btn-sm" data-use>Use some water</button></div>
            ${captionHtml('The tank is nearly empty. What could fill it for free?')}`;
        const svg = el.querySelector('svg'), go = el.querySelector('[data-rain]');
        let level = 0, timer;
        const set = n => { level = Math.max(0, Math.min(3, n)); svg.style.setProperty('--level', level); };
        go.addEventListener('click', () => {
            go.classList.remove('lv-nudge');
            const was = level;
            set(level + 1);
            svg.classList.add('raining');
            clearTimeout(timer);
            timer = setTimeout(() => svg.classList.remove('raining'), calm() ? 0 : 3000);
            say(el, was === 3 ? 'The tank is full. The extra can go into the ground and fill up the wells.' : ['The first shower washes the roof and pipes, so people let that water go. The next showers are clean.', 'Down the pipe it goes. No water is lost to the sun, because the tank is under the ground.', 'Full! Enough to drink through the dry months.'][was]);
            if (was === 2) celebrate(el);
        });
        el.querySelector('[data-use]').addEventListener('click', () => {
            const was = level;
            set(level - 1);
            say(el, was ? 'Clean water in summer, when wells and rivers are dry. In Rajasthan it is called palar pani.' : 'It is empty. Make it rain first.');
        });
        set(0);
    }

    // ---------- The farming year ----------
    const YEAR = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    function months(el, spec) {
        el.innerHTML = `
            <ol class="ls-year">${YEAR.map(m => `<li><b>${m}</b><span aria-hidden="true"></span></li>`).join('')}</ol>
            ${modes(spec.rows.map(([name], i) => [i, name]), 'Pick a season')}${captionHtml(spec.begin || 'Pick a season and watch the crop grow.')}`;
        const all = [...el.querySelectorAll('li')];
        onPick(el, i => {
            const [, sow, harvest, about] = spec.rows[i], long = (harvest - sow + 12) % 12;
            all.forEach((li, k) => {
                const n = (k + 1 - sow + 12) % 12, on = n <= long;
                li.className = !on ? '' : n === 0 ? 'sow' : n === long ? 'reap' : 'grow';
                li.style.setProperty('--i', on ? n : 0);
                li.lastChild.textContent = !on ? '' : n === 0 ? '🌱' : n === long ? '🌾' : '🌿';
                if (on) replay(li, 'fresh');
            });
            say(el, about);
        });
    }

    // ---------- A market, with and without money ----------
    const PEOPLE = [['Shoemaker', '👞', '🌾'], ['Farmer', '🌾', '👕'], ['Weaver', '👕', '👞']], NAMES = { '👞': 'shoes', '🌾': 'wheat', '👕': 'cloth' };
    function market(el) {
        const spots = [[50, 16], [84, 78], [16, 78]];
        el.innerHTML = `
            <div class="lv-ring ls-market">${PEOPLE.map(([name, has, wants], i) => `<span class="ls-person" style="left:${spots[i][0]}%;top:${spots[i][1]}%"><strong>${name}</strong><span>has ${has}</span><span>wants ${wants}</span></span>`).join('')}
                <span class="ls-goods" aria-hidden="true"></span><span class="ls-coin" aria-hidden="true">🪙</span></div>
            <div class="lv-controls">${button('Try a swap', 'data-swap')}<button type="button" class="btn ghost-btn btn-sm" data-money>Use money</button></div>
            ${captionHtml('Three people, each with something to trade. Can any two of them swap?')}`;
        const cards = [...el.querySelectorAll('.ls-person')], coin = el.querySelector('.ls-coin'), goods = el.querySelector('.ls-goods'), box = el.querySelector('.ls-market');
        const put = (x, i) => { x.style.left = `${spots[i][0] + (50 - spots[i][0]) * 0.42}%`; x.style.top = `${spots[i][1] + (52 - spots[i][1]) * 0.42}%`; };
        let tried = 0, paid = 0;
        const light = (a, b, how) => cards.forEach((c, k) => { c.classList.remove('shake', 'happy'); if (k === a || k === b) replay(c, how); });
        const start = () => { put(coin, 0); put(goods, 0); };
        el.querySelector('[data-swap]').addEventListener('click', e => {
            e.target.classList.remove('lv-nudge');
            box.classList.remove('money');
            const a = tried % 3, b = (a + 1) % 3;
            light(a, b, 'shake');
            paid = 0;
            tried++;
            say(el, `The ${PEOPLE[a][0].toLowerCase()} wants ${NAMES[PEOPLE[a][2]]}, and the ${PEOPLE[b][0].toLowerCase()} has some. But the ${PEOPLE[b][0].toLowerCase()} doesn't want ${NAMES[PEOPLE[a][1]]}. No deal.${tried % 3 ? '' : ' That was every pair. Now try with money.'}`);
        });
        el.querySelector('[data-money]').addEventListener('click', () => {
            box.classList.add('money');
            const a = paid % 3, b = (a + 1) % 3;
            goods.style.transition = 'none';
            goods.textContent = PEOPLE[b][1];
            put(goods, b);
            put(coin, a);
            void goods.getBoundingClientRect();
            goods.style.transition = '';
            put(goods, a);
            put(coin, b);
            light(a, b, 'happy');
            paid++;
            say(el, `The ${PEOPLE[a][0].toLowerCase()} pays the ${PEOPLE[b][0].toLowerCase()} and gets ${NAMES[PEOPLE[b][1]]}.${paid % 3 ? ' Press again.' : ' The coin is back where it began, and everybody has what they wanted.'}`);
            if (paid % 3 === 0) celebrate(el);
        });
        start();
    }

    Object.entries({ hill, dam, roof, months, market }).forEach(([name, draw]) => window.LearnVisuals.add(name, draw));
})();
