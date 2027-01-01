// --- Learn page: movement ---
// learn.js draws the page again on every tap. This looks at what was there before and what is there now, and moves only
// what changed: pages slide in from the side you're heading to, highlights glide, flashcards are thrown, bars fill up.
// The styles are in school-styles.css ("Learn: movement"). Nothing here runs in Exam Mode, or when the device asks for less motion.
// Phones get one quick fade instead (and the thrown flashcard), because moving every item made them lag.
//   const was = LearnMotion.before(root); ...draw...; LearnMotion.after(root, was, sceneBefore, sceneNow, flick)
//   LearnMotion.art('science')   the moving drawing on a subject's box
//   LearnMotion.cheer(element)   a little jump and confetti
(function () {
    'use strict';

    const OUT = 'cubic-bezier(0.16, 1, 0.3, 1)', SPRING = 'cubic-bezier(0.34, 1.45, 0.64, 1)';
    const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.skin === 'exam';
    const move = (el, frames, options) => el?.animate(frames, { duration: 500, easing: OUT, fill: 'backwards', ...options });

    // ---------- Drawings for the subjects ----------
    const picture = (sky, inside) => `<svg viewBox="0 0 320 140" preserveAspectRatio="xMidYMid slice" style="background:linear-gradient(160deg, ${sky})">${inside}</svg>`;
    const float = (text, x, y, size, colour, wait) => `<text class="la-rise" x="${x}" y="${y}" font-size="${size}" font-weight="800" fill="${colour}" text-anchor="middle" style="animation-delay:-${wait}s">${text}</text>`;
    const land = '<path d="M12 22c10-12 30-12 38-4s-2 14-10 16-6 16-16 16S4 32 12 22zM62 52c8-6 20-2 20 8s-8 22-14 20-12-22-6-28zM84 12c10-4 24 0 24 10s-12 14-20 10-12-18-4-20z"/>';
    const ART = {
        'food-production': () => picture('#FFC27A, #E8743B', `
            <rect y="116" width="320" height="24" fill="#4A2A22"/><rect y="112" width="320" height="7" fill="#6B3E30"/>
            <path d="M30 18h74M216 18h74" stroke="#7A4230" stroke-width="5" stroke-linecap="round"/>
            <g class="la-swing" style="transform-origin:48px 18px"><path d="M48 18v34" stroke="#F4E3D0" stroke-width="5" stroke-linecap="round"/><circle cx="48" cy="61" r="12" fill="#F4E3D0"/></g>
            <g class="la-swing" style="transform-origin:84px 18px;animation-delay:-1.9s"><path d="M84 18v26" stroke="#F4E3D0" stroke-width="5" stroke-linecap="round"/><path d="M76 42h16l-2 26H78z" fill="#F4E3D0"/></g>
            <g class="la-swing" style="transform-origin:254px 18px;animation-delay:-1s"><path d="M254 18v20" stroke="#3B2A2A" stroke-width="6" stroke-linecap="round"/><circle cx="254" cy="56" r="20" fill="#3B2A2A"/><circle cx="254" cy="56" r="13" fill="#574141"/></g>
            ${[0, 1, 2].map(i => `<path class="la-steam" style="animation-delay:-${i * 1.5}s" d="M${138 + i * 22} 44c-8-8 8-14 0-24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`).join('')}
            <rect x="112" y="60" width="96" height="48" rx="12" fill="#D9463E"/><path d="M112 76h96" stroke="#F0776C" stroke-width="5"/>
            <path d="M112 72H98M208 72h14" stroke="#8C2B27" stroke-width="8" stroke-linecap="round"/>
            <g class="la-lid"><path d="M108 60c6-16 98-16 104 0z" fill="#F0776C"/><circle cx="160" cy="45" r="6" fill="#8C2B27"/></g>
            ${[126, 146, 166, 186].map((x, i) => `<path class="la-flame" style="animation-delay:-${i * 0.22}s" d="M${x} 118c-8-8 4-10 6-18 6 6 10 12 4 18z" fill="${i % 2 ? '#FFD84D' : '#FF8A3D'}"/>`).join('')}`),
        it: () => picture('#8FB8FF, #3B4CCA', `
            <rect x="78" y="18" width="164" height="94" rx="10" fill="#1B2452"/><rect x="85" y="25" width="150" height="80" rx="5" fill="#F6F8FF"/>
            <path d="M85 30a5 5 0 0 1 5-5h140a5 5 0 0 1 5 5v8H85z" fill="#5B6FE8"/><circle cx="93" cy="31.500" r="2.500" fill="#FF9A9A"/><circle cx="101" cy="31.500" r="2.500" fill="#FFD84D"/><circle cx="109" cy="31.500" r="2.500" fill="#7FF0CE"/>
            <path d="M93 50h52M93 64h52M93 78h52M93 92h52M93 50v42M110 50v42M127 50v42M145 50v42" stroke="#B9C4EE" stroke-width="2"/>
            <rect x="111" y="65" width="15" height="12" fill="#FFD84D"/>
            ${[0, 1, 2, 3].map(i => `<rect class="la-beat" style="animation-delay:-${i * 0.8}s" x="${163 + i * 16}" y="${[70, 58, 64, 50][i]}" width="11" height="${[24, 36, 30, 44][i]}" rx="2" fill="${['#FF8A9A', '#FFC04D', '#3DD6A0', '#5B6FE8'][i]}"/>`).join('')}
            <path d="M146 112h28l4 12h-36z" fill="#2C3875"/><rect x="128" y="122" width="64" height="6" rx="3" fill="#1B2452"/>
            <g class="la-swing small" style="transform-origin:212px 84px"><path d="M204 76l20 9-9 3-3 9z" fill="#fff" stroke="#1B2452" stroke-width="2" stroke-linejoin="round"/></g>
            ${float('{ }', 44, 74, 26, '#ffffff', 0)}${float('fx', 268, 60, 26, '#FFE07A', 2.1)}${float('01', 298, 108, 20, '#ffffff', 4.1)}${float('@', 44, 112, 22, '#FFE07A', 3.2)}`),
        pat: () => picture('#8FE0C8, #2E8FC9', `
            <path d="M0 104h320v36H0z" fill="#E8744F"/><path d="M0 116h320M0 128h320" stroke="#fff" stroke-width="2" opacity="0.8"/><path d="M0 96h320v9H0z" fill="#7CC576"/>
            <circle cx="276" cy="28" r="14" fill="#FFE07A"/>
            <g transform="translate(66 78)"><g class="la-turn back"><circle r="25" fill="none" stroke="#FF5FA2" stroke-width="7"/><path d="M-25 0A25 25 0 0 1 0 -25" fill="none" stroke="#FFD1E6" stroke-width="7"/></g></g>
            <g fill="none" stroke-linecap="round" stroke-linejoin="round">
                <g class="la-swing" style="transform-origin:160px 78px;animation-delay:-1s"><path d="M160 78l-16 14-14-4" stroke="#B2774A" stroke-width="8"/><path d="M130 88l-4-5" stroke="#fff" stroke-width="8"/></g>
                <g class="la-swing" style="transform-origin:160px 78px"><path d="M160 78l18 8-4 22" stroke="#C98A5B" stroke-width="8"/><path d="M174 108h8" stroke="#fff" stroke-width="8"/></g>
                <path d="M160 78l6-27" stroke="#FFD84D" stroke-width="19"/><path d="M160 79l1-3" stroke="#3D5FB0" stroke-width="19"/>
                <g class="la-swing" style="transform-origin:167px 50px;animation-delay:-0.5s"><path d="M167 50l-16 9-9-9" stroke="#C98A5B" stroke-width="7"/><path d="M167 50l15 9 11-10" stroke="#C98A5B" stroke-width="7"/></g>
            </g>
            <circle cx="171" cy="27" r="13" fill="#C98A5B"/><path d="M158 27a13 13 0 0 1 25-5c-8 1-12 1-15 5-2 5-6 6-10 0z" fill="#2B2430"/><path d="M175 31q3 3 6 0" fill="none" stroke="#2B2430" stroke-width="2"/>
            <path d="M238 104l10-32h6l10 32z" fill="#FF7A3D"/><path d="M243.500 87h15l2.500 8h-20z" fill="#fff"/><path d="M233 104h36" stroke="#C7532F" stroke-width="5" stroke-linecap="round"/>
            <g class="la-lid"><circle cx="215" cy="92" r="10" fill="#FFD84D" stroke="#C98A1B" stroke-width="2"/><path d="M206 89q9 6 18 0" fill="none" stroke="#C98A1B" stroke-width="2"/></g>
            ${float('1', 26, 60, 22, '#ffffff', 0)}${float('2', 112, 40, 22, '#FFF1B8', 2.1)}${float('3', 298, 84, 22, '#ffffff', 4.1)}`),
        science: () => picture('#1FA38F, #123F6B', `
            <g transform="translate(222 66)"><g class="la-turn"><g fill="none" stroke="#BFF3E6" stroke-width="2.5" opacity="0.8"><ellipse rx="54" ry="19"/><ellipse rx="54" ry="19" transform="rotate(60)"/><ellipse rx="54" ry="19" transform="rotate(120)"/></g>
            ${[0, 60, 120].map((turn, i) => `<g transform="rotate(${turn})"><circle class="la-orbit" r="6.5" fill="${['#FFD84D', '#FF9A9A', '#9CC4FF'][i]}" style="animation-delay:-${i * 1.2}s"/></g>`).join('')}</g>
            <circle class="la-beat" r="11" fill="#FF7A59"/></g>
            <g class="la-swing small" style="transform-origin:96px 124px"><path d="M84 24h24v34l28 54c3 7-1 14-9 14H65c-8 0-12-7-9-14l28-54z" fill="#ffffff" opacity="0.24"/>
            <path d="M71 84h50l15 28c3 7-1 14-9 14H65c-8 0-12-7-9-14z" fill="#FFD84D"/><path d="M80 22h32" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
            ${[78, 96, 112, 88].map((x, i) => `<circle class="la-bubble" cx="${x}" cy="112" r="${4 + i % 3 * 1.6}" fill="#FFF3B8" style="animation-delay:-${i * 0.92}s"/>`).join('')}</g>`),
        maths: () => picture('#7C6CF2, #33298F', `
            <path d="M0 35h320M0 70h320M0 105h320M40 0v140M80 0v140M120 0v140M160 0v140M200 0v140M240 0v140M280 0v140" stroke="#fff" stroke-width="1" opacity="0.16"/>
            <path d="M20 118h280M40 14v118" stroke="#fff" stroke-width="2.5" opacity="0.6"/>
            <path class="la-draw" pathLength="100" d="M44 108c30-96 62-96 92-40s60 52 96-10 40-36 62-40" fill="none" stroke="#FFD84D" stroke-width="5" stroke-linecap="round"/>
            <path class="la-turn" d="M96 40l24 42H72z" fill="none" stroke="#7FF0CE" stroke-width="5" stroke-linejoin="round"/>
            <g class="la-turn back"><circle cx="222" cy="92" r="21" fill="#FF9A9A"/><path d="M222 92V71a21 21 0 0 1 21 21z" fill="#fff"/></g>
            ${float('π', 168, 58, 30, '#ffffff', 0)}${float('√', 276, 92, 26, '#7FF0CE', 2.2)}${float('+', 196, 46, 30, '#FFD84D', 3.6)}${float('×', 60, 112, 24, '#ffffff', 4.9)}`),
        social: () => picture('#7FD3FF, #2F7FD8', `
            <g fill="#fff" opacity="0.9"><path class="la-drift" d="M24 40c0-10 14-12 18-4 10-4 18 10 6 14H30c-6 0-8-6-6-10z"/><path class="la-drift back" d="M250 98c0-12 17-14 21-5 12-5 22 12 8 17h-22c-7 0-9-7-7-12z"/></g>
            <clipPath id="la-globe"><circle cx="160" cy="72" r="47"/></clipPath>
            <circle cx="160" cy="72" r="47" fill="#2C62C9"/><g clip-path="url(#la-globe)"><g class="la-world" fill="#6BD18A" transform="translate(108 24)">${[0, 1, 2].map(i => `<g transform="translate(${i * 116} 0)">${land}</g>`).join('')}</g></g>
            <circle cx="160" cy="72" r="47" fill="none" stroke="#fff" stroke-width="3" opacity="0.65"/>
            <g transform="translate(160 72) rotate(-16)"><ellipse rx="92" ry="28" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 9" stroke-linecap="round" opacity="0.8"/>
            <g class="la-orbit wide"><path d="M16 0c0-3-4-4-8-4H3l-8-12h-5l4 12h-6l-4-5h-4l3 9-3 9h4l4-5h6l-4 12h5L3 4h5c4 0 8-1 8-4z" fill="#FFD84D" stroke="#7A4A00" stroke-width="1.2"/></g></g>`),
        english: () => picture('#FF9AC1, #8E4BC9', `
            ${float('A', 118, 72, 34, '#ffffff', 0)}${float('b', 160, 66, 30, '#FFE07A', 1.9)}${float('c', 204, 74, 32, '#B9F3E0', 3.7)}${float('?', 92, 92, 24, '#FFE07A', 4.9)}${float('!', 236, 92, 26, '#ffffff', 2.9)}
            <path d="M76 88c30-12 62-8 84 6 22-14 54-18 84-6v36c-30-10-62-8-84 6-22-14-54-16-84-6z" fill="#5B2E8C"/>
            <path d="M84 82c28-10 56-6 76 8v36c-20-13-48-16-76-7zM236 82c-28-10-56-6-76 8v36c20-13 48-16 76-7z" fill="#FFF6EA"/>
            <path d="M98 92c16-4 32-2 48 5M98 103c16-4 32-2 48 5M222 92c-16-4-32-2-48 5M222 103c-16-4-32-2-48 5" stroke="#C9B6D9" stroke-width="3" stroke-linecap="round" fill="none"/>
            <path class="la-page" d="M160 90c20-14 48-18 76-8v37c-28-9-56-6-76 7z" fill="#FFE9CF" stroke="#E4C9A6" stroke-width="1.5"/>`),
        tamil: () => picture('#FFD27A, #E8556D', `
            <circle class="la-beat" cx="70" cy="48" r="20" fill="#FFF1B8"/>
            <path d="M0 122c60-14 120-14 160-8s110 4 160-6v32H0z" fill="#7A2E4B"/>
            <g fill="#8C2F5B"><path d="M118 122l8-26h68l8 26z"/><path d="M130 94l7-22h46l7 22z"/><path d="M141 70l5-18h28l5 18z"/><path d="M150 50c0-14 20-14 20 0z"/></g>
            <g fill="#FFD27A"><path d="M152 122v-12c0-10 16-10 16 0v12z"/><path d="M154 90v-6c0-8 12-8 12 0v6zM156 66v-5c0-5 8-5 8 0v5z"/></g><path d="M160 40V28" stroke="#8C2F5B" stroke-width="4" stroke-linecap="round"/><path class="la-flag" d="M161 27h18l-5 5 5 5h-18z" fill="#3DD6A0"/>
            ${[[38, 0], [284, 1]].map(([x, i]) => `<g class="la-swing small" style="transform-origin:${x}px 128px;animation-delay:-${i * 2.4}s"><path d="M${x} 128c4-22 2-36-2-48" stroke="#5B2340" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M${x - 2} 80c-20-10-30 2-32 10 10-6 20-6 32-10zM${x - 2} 80c20-10 30 2 32 10-10-6-20-6-32-10zM${x - 2} 80c-10-18-24-14-28-8 12 0 20 2 28 8zM${x - 2} 80c10-18 24-14 28-8-12 0-20 2-28 8z" fill="#2F8F6B"/></g>`).join('')}
            ${float('அ', 96, 92, 30, '#ffffff', 0.68)}${float('ஆ', 232, 80, 32, '#ffffff', 2.7)}${float('இ', 256, 56, 24, '#FFF1B8', 4.6)}`)
    };
    const art = id => `<span class="learn-art" aria-hidden="true">${ART[id]?.() || ''}</span>`;

    // ---------- Things that stay behind for a moment ----------
    // What was on the page before the redraw, held still on top of the new page while it flies off
    function leftBehind(el, rect, ms) {
        const layer = document.createElement('div');
        layer.className = 'learn-ghosts';
        layer.inert = true;
        layer.setAttribute('aria-hidden', 'true');
        Object.assign(el.style, { position: 'absolute', margin: 0, left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px` });
        layer.append(el);
        document.body.append(layer);
        setTimeout(() => layer.remove(), ms);
    }

    const GROUPS = [['.learn-ways', '.learn-way'], ['.learn-tabs', '.cls-tab'], ['.learn-units', '.learn-unit'], ['.learn-views', '.learn-mode'], ['.learn-modes', '.learn-mode']];
    const spot = el => ({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    const nameOf = el => `${el.dataset.learn} ${el.dataset.id}`;
    const valueOf = bar => bar.firstElementChild.style.width;

    // ---------- Before the redraw ----------
    function before(root) {
        if (!root || calm()) return null;
        const rectOf = el => el && { el, rect: el.getBoundingClientRect() };
        if (lightMotion.matches) return { card: rectOf(root.querySelector('.learn-card')) };
        return {
            home: rectOf(root.querySelector('.learn-topics')),
            boxes: [...root.querySelectorAll('.learn-topic')].map(rectOf),
            card: rectOf(root.querySelector('.learn-card')),
            lit: GROUPS.map(([group, item]) => { const el = root.querySelector(`${group} > ${item}.active`); return el && { name: nameOf(el), ...spot(el) }; }),
            bars: Object.fromEntries([...root.querySelectorAll('.learn-pane .learn-bar')].map(b => [b.getAttribute('aria-label'), valueOf(b)])),
            ticks: [...root.querySelectorAll('.learn-tick')].map(t => t.parentElement.dataset.id),
            open: [...root.querySelectorAll('[data-learn="points"][aria-expanded="true"]')].map(b => b.dataset.id)
        };
    }

    // ---------- After it ----------
    const ITEMS = ['.learn-pane > :is(h3, h4, p, ul, .learn-row, .learn-modes, .learn-views, .learn-watch, .learn-bar, .learn-card, .learn-paper-bar)', '.learn-pane > .learn-step:not(.next, .back) > *:not(.learn-say)',
        '.learn-pane > .learn-options > *', '.learn-block', '.learn-written', '.learn-lesson', '.learn-stats > div', '.learn-overview > div'].join(',');
    let watcher = null;

    // The items come in one after the other. Those further down wait until you scroll to them
    function arrive(items, dx, dy) {
        watcher?.disconnect();
        watcher = new IntersectionObserver(list => list.filter(e => e.isIntersecting).forEach((e, i) => {
            watcher.unobserve(e.target);
            show(e.target, i, 0, 1);
        }), { rootMargin: '0px 0px -40px' });
        let n = 0;
        items.forEach(el => {
            const r = el.getBoundingClientRect();
            if (r.top > innerHeight - 40) { el.classList.add('learn-wait'); watcher.observe(el); }
            else if (r.width) show(el, Math.min(n++, 12), dx, dy);
        });
    }
    function show(el, i, dx, dy) {
        el.style.setProperty('--n', i);
        el.style.setProperty('--dx', dx);
        el.style.setProperty('--dy', dy);
        el.classList.remove('learn-wait');
        el.classList.add('learn-in');
        el.querySelectorAll(':scope > strong:first-child').forEach(s => s.closest('.learn-stats') && count(s, i * 50));
    }

    // "7 out of 10" counts up to 7
    function count(el, wait = 0) {
        const text = el?.textContent || '', to = parseFloat(text);
        if (!to) return;
        const rest = text.slice(String(to).length), began = performance.now() + wait;
        const step = now => {
            if (!el.isConnected) return;
            const part = Math.min(1, Math.max(0, (now - began) / 700));
            el.textContent = part === 1 ? text : Math.round(to * (1 - (1 - part) ** 3)) + rest;
            if (part < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }

    // The highlight slides from what was picked to what is picked now
    function glide(root, was) {
        GROUPS.forEach(([group, item], i) => {
            const box = root.querySelector(group), el = box?.querySelector(`:scope > ${item}.active`), from = was.lit[i];
            if (!el || !from || from.name === nameOf(el)) return;
            const to = spot(el), look = getComputedStyle(el), light = document.createElement('span');
            light.className = 'learn-glide';
            light.setAttribute('aria-hidden', 'true');
            Object.assign(light.style, { background: look.background, borderRadius: look.borderRadius, boxShadow: look.boxShadow, border: look.border });
            box.prepend(light);
            box.classList.add('gliding');
            ['background', 'box-shadow'].forEach(p => el.style.setProperty(p, p === 'background' ? 'transparent' : 'none', 'important'));
            const at = r => ({ transform: `translate(${r.x}px, ${r.y}px)`, width: `${r.w}px`, height: `${r.h}px` });
            move(light, [at(from), at(to)], { duration: 480, easing: SPRING, fill: 'both' });
            setTimeout(() => {
                light.remove();
                box.classList.remove('gliding');
                el.style.removeProperty('background');
                el.style.removeProperty('box-shadow');
            }, 480);
        });
    }

    // ---------- The subject boxes ----------
    const middle = r => [r.left + r.width / 2, r.top + r.height / 2];
    // Which way a box flies: away from the one you picked
    function awayFrom(centre, rect, far) {
        const [x, y] = middle(rect), dx = x - centre[0], dy = y - centre[1], long = Math.hypot(dx, dy) || 1;
        return [dx / long * far, dy / long * far, Math.sign(dx || dy) * 9];
    }
    function leaveHome(root, was, id) {
        const picked = was.boxes.find(b => b.el.dataset.id === id);
        if (!picked) return;
        const centre = middle(picked.rect);
        leftBehind(was.home.el, was.home.rect, 520);
        was.boxes.forEach(({ el, rect }) => {
            el.style.animation = 'none';
            if (el === picked.el) return void move(el, [{ transform: 'none', opacity: 1 }, { transform: 'scale(1.18)', opacity: 0 }], { duration: 420, fill: 'forwards' });
            const [x, y, turn] = awayFrom(centre, rect, 260);
            move(el, [{ transform: 'none', opacity: 1 }, { transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(0.6)`, opacity: 0 }], { duration: 460, easing: 'cubic-bezier(0.5, 0, 0.75, 0)', fill: 'forwards' });
        });
        const head = root.querySelector('.learn-head');
        if (head) move(head, [{ transform: `translate(${(centre[0] - innerWidth / 2) * 0.3}px, ${(centre[1] - head.getBoundingClientRect().top) * 0.4}px) scale(1.1)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 560 });
    }
    function comeHome(root, from) {
        const boxes = [...root.querySelectorAll('.learn-topic')], left = boxes.find(b => b.dataset.id === from);
        const centre = left && middle(left.getBoundingClientRect());
        boxes.forEach((el, i) => {
            if (el === left) return void move(el, [{ transform: 'scale(1.3)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520 });
            const [x, y, turn] = centre ? awayFrom(centre, el.getBoundingClientRect(), 220) : [0, 90, i % 2 ? 7 : -7];
            move(el, [{ transform: `translate(${x}px, ${y}px) rotate(${turn}deg) scale(0.75)`, opacity: 0 }, { opacity: 1, offset: 0.5 }, { transform: 'none', opacity: 1 }], { duration: 720, easing: SPRING, delay: centre ? 40 : i * 80 });
        });
        root.querySelectorAll('.learn-topic .learn-bar span').forEach((bar, i) => move(bar, [{ width: 0 }, { width: bar.style.width }], { duration: 1000, delay: 350 + i * 80 }));
    }

    function after(root, was, last, now, flick) {
        if (!was || calm()) return;
        const pane = root.querySelector('.learn-pane'), newPage = now.page !== last?.page;
        if (lightMotion.matches) {
            if (newPage || ['way', 'tab', 'unit', 'view', 'paper', 'question'].some(k => now[k] !== last[k])) move(newPage ? root : pane, [{ opacity: 0 }, { opacity: 1 }], { duration: 180 });
            if (flick && was.card) throwCard(pane, was.card, flick);
            return;
        }
        if (now.page === 'home') {
            if (newPage) comeHome(root, last?.page);
            return;
        }
        if (newPage && last?.page === 'home') leaveHome(root, was, now.page);
        if (newPage || now.waiting || last.waiting) {
            if (!newPage && now.waiting) return;
            arrive([...root.querySelectorAll(`${newPage && last?.page !== 'home' ? '.learn-head,' : ''}.learn-way, .learn-tabs, .learn-units, ${ITEMS}`)], 0, 1);
            return;
        }
        glide(root, was);
        const turned = ['way', 'tab', 'unit', 'view', 'paper'].find(k => now[k] !== last[k]), entering = turned || now.question !== last.question;
        if (turned) {
            const side = Math.sign(now[turned] - last[turned]), upDown = turned === 'unit' && innerWidth > 820;
            arrive([...pane.querySelectorAll(ITEMS)].filter(el => !(turned === 'view' && el.matches('.learn-views'))), upDown ? 0 : side, upDown ? side : 0);
            if (now.paper === 2 && last.paper === 1) count(root.querySelector('#learn-result strong'), 250);
        } else if (entering) {
            arrive([...pane.querySelectorAll('.learn-question, .learn-from, .learn-options > *, .learn-finish, .learn-finish ~ *')], 1, 0);
            count(pane.querySelector('.learn-finish'), 200);
        }
        if (now.hidden !== last.hidden || turned && now.tab === 0 && now.way === 1) {
            [...pane.querySelectorAll('.learn-key')].filter(k => k.getBoundingClientRect().top < innerHeight).forEach((k, i) => { k.style.setProperty('--n', Math.min(i, 25)); k.classList.add('learn-sweep'); });
        }
        root.querySelectorAll('.learn-pane .learn-bar:not(.grow)').forEach(b => {
            const old = was.bars[b.getAttribute('aria-label')];
            if (!turned && old && old !== valueOf(b)) move(b.firstElementChild, [{ width: old }, { width: valueOf(b) }], { duration: 700 });
        });
        root.querySelectorAll('.learn-tick').forEach(t => { if (!turned && !was.ticks.includes(t.parentElement.dataset.id)) t.classList.add('learn-pop'); });
        root.querySelectorAll('[data-learn="points"][aria-expanded="true"]').forEach(b => {
            if (!was.open.includes(b.dataset.id)) b.closest('.learn-written').querySelectorAll('.learn-ticks label').forEach((l, i) => show(l, i * 2, 0, 1));
        });
        if (flick && was.card) throwCard(pane, was.card, flick);
    }

    // "I knew it" throws the card off to the right, and "Not yet" tucks it back under the pile
    function throwCard(pane, { el, rect }, flick) {
        leftBehind(el, rect, 520);
        move(el, [{ transform: 'none', opacity: 1 }, flick === 'known' ? { transform: 'translate(70%, -60px) rotate(16deg)', opacity: 0 } : { transform: 'translate(-26%, 46px) rotate(-9deg) scale(0.78)', opacity: 0 }],
            { duration: 480, easing: 'cubic-bezier(0.45, 0, 0.8, 0.4)', fill: 'forwards' });
        const next = pane.querySelector('.learn-card');
        if (next) move(next, [{ transform: 'translateY(22px) scale(0.92)', opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: SPRING, delay: 60 });
        else cheer(pane.querySelector('.learn-finish'), 50);
    }

    function cheer(el, amount = 26) {
        if (!el || calm()) return;
        move(el, [{ transform: 'scale(1)' }, { transform: 'scale(1.12)' }, { transform: 'scale(0.97)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'ease-out' });
        window.LearnVisuals?.celebrate(el, amount);
    }

    // ---------- Boxes lean towards the mouse ----------
    function follow(root) {
        const box = e => e.target.closest?.('.learn-topic, .learn-lesson');
        root.addEventListener('pointermove', e => {
            const el = e.pointerType === 'mouse' && !calm() && box(e);
            if (!el) return;
            const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height, lean = el.matches('.learn-topic') ? 13 : 7;
            Object.entries({ '--ry': `${((x - 0.5) * lean).toFixed(1)}deg`, '--rx': `${((0.5 - y) * lean).toFixed(1)}deg`, '--mx': `${Math.round(x * 100)}%`, '--my': `${Math.round(y * 100)}%` }).forEach(([k, v]) => el.style.setProperty(k, v));
        });
        root.addEventListener('pointerout', e => {
            const el = box(e);
            if (el && !el.contains(e.relatedTarget)) ['--rx', '--ry'].forEach(k => el.style.removeProperty(k));
        });
    }

    window.LearnMotion = { before, after, art, cheer, follow };
})();
