// Moving pictures only Social Science needs. They join the ones in learn/visuals.js and are used the same way:
// see: { kind, ... }
//   timeline - travel along a line of dates. events: [[when, emoji, what, about], ...]
//   order    - tap the cards in the order things happened. items: [[when, what], ...] in the right order, done
//   crowd    - 100 people (or, with house: true, 100 seats) that change colour. cases: [[name, [[label, how many], ...], about], ...]
//   bars     - bars that glide between sets. sets: [[name, [[label, value], ...], about, its own max (or leave out)], ...], unit, before
//   unite    - small parts join one big one, or leave it with apart: true. into, emoji, parts: [[name, about], ...], start, button
//   web      - one thing linked to many. centre: [emoji, name], nodes: [[emoji, name, about], ...], way: 'in', 'out' or 'both'
//   loan     - how interest grows. amount, rate, months: where the sliders start
//   india    - one square for each state and union territory. modes: [[name, 'PB HR', about], ...] lights some up,
//              find: [[question, 'GJ', about], ...] asks you to tap the right one
(function () {
    'use strict';

    const { escape, rich, captionHtml, say, replay, pick, modes, onPick, calm, celebrate } = window.LearnVisuals.kit;

    const COLOURS = ['#6FA8F5', '#F5A25D', '#5CCB9F', '#C3A2F5', '#F08DAA', '#F2D45C', '#9FB0C8'];
    const face = (e, c = '') => `<span class="ls-emoji ${c}" aria-hidden="true">${e || ''}</span>`;
    const tidy = n => (Math.round(n * 100) / 100).toLocaleString('en-IN');
    const button = (name, data) => `<button type="button" class="btn secondary-btn btn-sm lv-nudge" ${data}>${escape(name)}</button>`;

    // Counts a number up or down to its new value
    function count(el, to, write) {
        clearInterval(el.timer);
        const from = el.now || 0;
        el.now = to;
        if (calm() || from === to) { el.textContent = write(to); return; }
        let step = 0;
        el.timer = setInterval(() => {
            step++;
            el.textContent = write(step >= 14 ? to : Math.round(from + (to - from) * (1 - (1 - step / 14) ** 3)));
            if (step >= 14) clearInterval(el.timer);
        }, 40);
    }

    // ---------- Timeline ----------
    function timeline(el, spec) {
        const n = spec.events.length;
        el.innerHTML = `
            <div class="ls-stage">${face('', 'big')}<strong></strong><span></span></div>
            <div class="ls-track" style="--n:${n}"><i class="ls-fill"></i>${spec.events.map(([when, , what], i) =>
                `<button type="button" class="ls-stop" data-stop="${i}" aria-pressed="false" aria-label="${escape(`${when}: ${what}`)}"><i></i></button>`).join('')}<i class="ls-traveller" aria-hidden="true"></i></div>
            <div class="lv-ends"><span>${escape(spec.events[0][0])}</span><span>${escape(spec.events[n - 1][0])}</span></div>
            <div class="lv-controls">${button('Play', 'data-play')}<button type="button" class="btn ghost-btn btn-sm" data-next>Next</button></div>
            ${captionHtml('')}`;
        const stage = el.querySelector('.ls-stage'), stops = [...el.querySelectorAll('[data-stop]')], play = el.querySelector('[data-play]');
        let at = 0, timer = null;
        const show = i => {
            at = i;
            const [when, emoji, what, about] = spec.events[i];
            stage.children[0].textContent = emoji;
            stage.children[1].textContent = when;
            stage.children[2].innerHTML = rich(what);
            replay(stage, 'fresh');
            el.style.setProperty('--at', (i + 0.5) / n);
            stops.forEach((s, k) => s.classList.toggle('past', k <= i));
            pick(stops, stops[i]);
            say(el, about);
        };
        const stop = () => { clearTimeout(timer); timer = null; play.textContent = at === n - 1 ? 'Play again' : 'Play'; };
        const run = i => {
            if (!el.isConnected) return stop();
            show(i);
            if (i === n - 1) return stop();
            timer = setTimeout(run, 3200, i + 1);
        };
        el.addEventListener('click', e => {
            const s = e.target.closest('[data-stop]');
            if (s) { stop(); show(Number(s.dataset.stop)); play.textContent = 'Play'; return; }
            if (e.target.closest('[data-next]')) { stop(); show((at + 1) % n); return stop(); }
            if (!e.target.closest('[data-play]')) return;
            play.classList.remove('lv-nudge');
            if (timer) return stop();
            play.textContent = 'Stop';
            run(at === n - 1 ? 0 : at);
        });
        show(0);
    }

    // ---------- Put them in order ----------
    function order(el, spec) {
        const mixed = spec.items.map((_, i) => i).sort(() => Math.random() - 0.5);
        if (mixed.every((v, i) => v === i)) mixed.reverse();
        el.innerHTML = `
            <ol class="ls-done"></ol>
            <div class="ls-pile" role="group" aria-label="Cards to put in order">${mixed.map(i => `<button type="button" class="ls-card" data-card="${i}">${rich(spec.items[i][1])}</button>`).join('')}</div>
            ${captionHtml(spec.begin || 'Tap the one that happened first.')}`;
        let next = 0;
        el.addEventListener('click', e => {
            const card = e.target.closest('[data-card]');
            if (!card) return;
            const i = Number(card.dataset.card), [when, what] = spec.items[i];
            if (i !== next) {
                replay(card, 'shake');
                return say(el, `Not yet. Something else came before "${what}".`);
            }
            card.remove();
            next++;
            const row = document.createElement('li');
            row.innerHTML = `<b>${escape(when)}</b> <span>${rich(what)}</span>`;
            el.querySelector('.ls-done').appendChild(row);
            if (next < spec.items.length) return say(el, `Yes, ${when}. What came next?`);
            el.classList.add('solved');
            say(el, spec.done);
            celebrate(el);
        });
    }

    // ---------- A crowd of 100 ----------
    const people = () => Array.from({ length: 100 }, (_, i) => {
        const x = 12 + Math.floor(i / 5) * 21, y = 12 + (i % 5) * 31;
        return `<g style="--i:${Math.floor(i / 5)}"><circle cx="${x}" cy="${y}" r="5.5"></circle><path d="M${x - 7} ${y + 18} v-5 a7 6 0 0 1 14 0 v5 Z"></path></g>`;
    }).join('');
    const seats = () => [14, 17, 20, 23, 26].flatMap((k, row) => Array.from({ length: k }, (_, i) => [Math.PI - i / (k - 1) * Math.PI, 78 + row * 25]))
        .sort((a, b) => b[0] - a[0]).map(([a, r], i) => `<g style="--i:${Math.floor(i / 5)}"><circle cx="${(210 + Math.cos(a) * r).toFixed(1)}" cy="${(192 - Math.sin(a) * r).toFixed(1)}" r="8.5"></circle></g>`).join('');
    function crowd(el, spec) {
        const start = spec.begin || (spec.house ? 'Each dot is one seat out of 100.' : 'Each person here stands for 1 in every 100.');
        el.innerHTML = `
            <svg class="ls-crowd" viewBox="${spec.house ? '0 0 420 210' : '0 0 423 160'}" role="img" aria-label="${escape(start)}">${spec.house ? seats() : people()}</svg>
            <ul class="ls-key"></ul>
            ${modes(spec.cases.map(([name], i) => [i, name]), 'Pick one to show')}${captionHtml(start)}`;
        const all = [...el.querySelectorAll('.ls-crowd g')];
        onPick(el, i => {
            const [, parts, about] = spec.cases[i];
            const colours = parts.flatMap(([, n], k) => Array(n).fill(COLOURS[k]));
            all.forEach((g, k) => { g.style.fill = colours[k] || ''; });
            el.querySelector('.ls-key').innerHTML = parts.map(([label, n], k) => `<li><i style="background:${COLOURS[k]}"></i>${escape(label)} <b>${n}</b></li>`).join('');
            say(el, about);
        });
    }

    // ---------- Bars ----------
    function bars(el, spec) {
        const labels = [...new Set(spec.sets.flatMap(([, rows]) => rows.map(r => r[0])))], high = spec.max || Math.max(...spec.sets.flatMap(([, rows]) => rows.map(r => r[1])));
        const write = v => `${spec.before || ''}${tidy(v)}${spec.unit || ''}`;
        el.innerHTML = `
            <div class="ls-bars">${labels.map((label, i) => `<div class="ls-bar"><span>${rich(label)}</span><i><b style="background:${COLOURS[i % COLOURS.length]};transition-delay:${i * 90}ms"></b></i><strong>${write(0)}</strong></div>`).join('')}</div>
            ${modes(spec.sets.map(([name], i) => [i, name]), 'Pick one to show')}${captionHtml(spec.begin || 'Guess first. Which bar will be the longest?')}`;
        onPick(el, i => {
            const [, rows, about, top = high] = spec.sets[i];
            el.querySelectorAll('.ls-bar').forEach((bar, k) => {
                const value = rows.find(r => r[0] === labels[k])?.[1] || 0;
                bar.querySelector('b').style.width = `${value / top * 100}%`;
                count(bar.querySelector('strong'), value, write);
            });
            say(el, about);
        });
    }

    // ---------- Joining into one, or breaking away ----------
    function unite(el, spec) {
        const n = spec.parts.length, name = spec.button || (spec.apart ? 'What leaves first?' : 'Join the first one');
        const spot = i => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return `left:${50 + Math.cos(a) * 36}%;top:${50 + Math.sin(a) * 38}%`; };
        el.innerHTML = `
            <div class="lv-ring ls-unite ${spec.apart ? 'apart' : ''}">${spec.parts.map(([part], i) => `<span class="ls-part" style="${spot(i)};--c:${COLOURS[i % 6]}">${escape(part)}</span>`).join('')}
                <span class="ls-core">${face(spec.emoji)}<strong>${escape(spec.into)}</strong></span></div>
            <div class="lv-controls">${button(name, 'data-join')}</div>${captionHtml(spec.start)}`;
        const parts = [...el.querySelectorAll('.ls-part')], go = el.querySelector('[data-join]'), core = el.querySelector('.ls-core');
        let done = 0;
        go.addEventListener('click', () => {
            go.classList.remove('lv-nudge');
            if (done === n) {
                done = 0;
                say(el, spec.start);
            } else {
                say(el, `${spec.parts[done][0]}: ${spec.parts[done][1]}`);
                done++;
                if (done === n) celebrate(el);
            }
            parts.forEach((p, i) => p.classList.toggle('moved', i < done));
            core.style.setProperty('--grow', 1 + (spec.apart ? n - done : done) / n * 0.45);
            replay(core, 'bump');
            go.textContent = done === n ? 'Start again' : done ? 'Next' : name;
        });
        core.style.setProperty('--grow', spec.apart ? 1.45 : 1);
    }

    // ---------- One thing linked to many ----------
    function web(el, spec) {
        const n = spec.nodes.length;
        const spot = i => { const a = (i / n) * 2 * Math.PI - Math.PI / 2; return [50 + Math.cos(a) * 38, 50 + Math.sin(a) * 42]; };
        const [emoji, name] = spec.centre;
        el.innerHTML = `
            <div class="lv-ring ls-web ${spec.way || 'out'}">
                <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${spec.nodes.map((_, i) => { const [x, y] = spot(i); return `<path d="M50 50 L${x.toFixed(1)} ${y.toFixed(1)}"></path>`; }).join('')}</svg>
                <span class="ls-core">${face(emoji)}<strong>${escape(name)}</strong></span>
                ${spec.nodes.map(([e, label], i) => { const [x, y] = spot(i); return `<button type="button" class="lv-node ls-node" aria-pressed="false" data-node="${i}" style="left:${x}%;top:${y}%;--i:${i}">${face(e)}${escape(label)}</button>`; }).join('')}
            </div>
            ${captionHtml(spec.begin || 'Tap each one to follow its line.')}`;
        const nodes = el.querySelectorAll('[data-node]'), lines = el.querySelectorAll('path');
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-node]');
            if (!b) return;
            const i = Number(b.dataset.node);
            pick(nodes, b);
            b.classList.add('seen');
            lines.forEach((l, k) => l.classList.toggle('on', k === i));
            say(el, `${spec.nodes[i][1]}: ${spec.nodes[i][2]}`);
        });
    }

    // ---------- How a loan grows ----------
    function loan(el, spec) {
        const { amount = 10000, rate = 5, months = 12 } = spec;
        el.innerHTML = `
            <div class="ls-loan" role="img" aria-label="What was borrowed, with the interest on top"><i class="ls-own"><span>Borrowed ₹${tidy(amount)}</span></i><i class="ls-extra"><span></span></i></div>
            <div class="lv-sliders"><label><span></span><input type="range" min="0.5" max="10" step="0.5" value="${rate}"></label><label><span></span><input type="range" min="1" max="24" step="1" value="${months}"></label></div>
            ${captionHtml('')}`;
        const [r, m] = el.querySelectorAll('input'), extra = el.querySelector('.ls-extra');
        const show = () => {
            const interest = amount * r.value / 100 * m.value;
            r.previousElementSibling.textContent = `Interest: ${r.value}% every month`;
            m.previousElementSibling.textContent = `Time: ${m.value} ${m.value === '1' ? 'month' : 'months'}`;
            extra.style.flexGrow = interest / amount;
            extra.firstElementChild.textContent = interest / amount > 0.35 ? `Interest ₹${tidy(interest)}` : '';
            say(el, `You pay back ₹${tidy(amount + interest)}: the ₹${tidy(amount)} you borrowed and ₹${tidy(interest)} of interest. ${interest >= amount ? 'The interest is now as big as the loan, or bigger. This is how a debt trap starts.' : r.value <= 1 ? 'About what a bank might charge.' : 'Slide the interest down and see how much you save.'}`);
        };
        r.addEventListener('input', show);
        m.addEventListener('input', show);
        show();
    }

    // ---------- India, one square for each state ----------
    // code: [name, column, row]. The squares sit roughly where the states are. It isn't a map and isn't to scale
    const STATES = {
        JK: ['Jammu and Kashmir', 2, 1], LA: ['Ladakh', 3, 1], CH: ['Chandigarh', 1, 2], PB: ['Punjab', 2, 2], HP: ['Himachal Pradesh', 3, 2], UK: ['Uttarakhand', 4, 2], AR: ['Arunachal Pradesh', 9, 2],
        RJ: ['Rajasthan', 1, 3], HR: ['Haryana', 2, 3], DL: ['Delhi', 3, 3], UP: ['Uttar Pradesh', 4, 3], BR: ['Bihar', 5, 3], SK: ['Sikkim', 6, 3], AS: ['Assam', 8, 3], NL: ['Nagaland', 9, 3],
        GJ: ['Gujarat', 1, 4], MP: ['Madhya Pradesh', 2, 4], CG: ['Chhattisgarh', 3, 4], JH: ['Jharkhand', 4, 4], WB: ['West Bengal', 5, 4], ML: ['Meghalaya', 8, 4], MN: ['Manipur', 9, 4],
        DH: ['Dadra and Nagar Haveli and Daman and Diu', 1, 5], MH: ['Maharashtra', 2, 5], TG: ['Telangana', 3, 5], OD: ['Odisha', 4, 5], TR: ['Tripura', 8, 5], MZ: ['Mizoram', 9, 5],
        GA: ['Goa', 1, 6], KA: ['Karnataka', 2, 6], AP: ['Andhra Pradesh', 3, 6], KL: ['Kerala', 2, 7], TN: ['Tamil Nadu', 3, 7], PY: ['Puducherry', 4, 7], LD: ['Lakshadweep', 1, 8], AN: ['Andaman and Nicobar Islands', 7, 7]
    };
    function india(el, spec) {
        const asked = (spec.find || []).map((_, i) => i).sort(() => Math.random() - 0.5);
        el.innerHTML = `
            ${spec.find ? '<p class="lv-task"></p>' : ''}
            <div class="ls-india" role="group" aria-label="The states and union territories of India">${Object.entries(STATES).map(([code, [name, x, y]]) =>
                `<button type="button" class="ls-tile" data-state="${code}" style="grid-column:${x};grid-row:${y};--i:${x + y}" aria-label="${escape(name)}">${code}</button>`).join('')}</div>
            <p class="ls-note">One square for each state and union territory, roughly where it is. Not to scale.</p>
            ${spec.modes ? modes(spec.modes.map(([name], i) => [i, name]), 'Pick what to show') : ''}${captionHtml(spec.begin || (spec.find ? 'Tap the right square.' : 'Pick one, or tap a square for its name.'))}`;
        const tile = code => el.querySelector(`[data-state="${code}"]`), all = [...el.querySelectorAll('.ls-tile')], task = el.querySelector('.lv-task');
        let wrong = 0, lit = null;
        const ask = () => { task.innerHTML = asked.length ? rich(spec.find[asked[0]][0]) : 'All found!'; wrong = 0; };
        onPick(el, i => {
            lit = spec.modes[i];
            const on = lit[1].split(' ');
            all.forEach(t => { t.classList.toggle('on', on.includes(t.dataset.state)); });
            say(el, lit[2]);
        });
        el.addEventListener('click', e => {
            const t = e.target.closest('[data-state]');
            if (!t) return;
            const name = STATES[t.dataset.state][0];
            if (!spec.find) return say(el, lit ? `${name}: ${t.classList.contains('on') ? 'yes' : 'not'} part of "${lit[0]}".` : `${name}.`);
            if (!asked.length) return say(el, `${name}.`);
            const [, right, about] = spec.find[asked[0]];
            if (!right.split(' ').includes(t.dataset.state)) {
                wrong++;
                replay(t, 'shake');
                if (wrong === 2) tile(right.split(' ')[0]).classList.add('hint');
                return say(el, `That is ${name}. ${wrong > 1 ? 'Look for the square that is glowing.' : 'Try again.'}`);
            }
            all.forEach(x => x.classList.remove('hint'));
            t.classList.add('on');
            replay(t, 'bump');
            asked.shift();
            ask();
            say(el, `Yes, ${name}. ${about}`);
            if (!asked.length) { el.classList.add('solved'); celebrate(el); }
        });
        if (spec.find) ask();
    }

    Object.entries({ timeline, order, crowd, bars, unite, web, loan, india }).forEach(([name, draw]) => window.LearnVisuals.add(name, draw));
})();
