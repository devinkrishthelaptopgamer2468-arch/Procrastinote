// Plays a Learn it lesson like a video: it reads the lines aloud, works the pictures by itself, stops for the
// quick check, and ends with the recap. It is made from the same lesson the steps use, so a new chapter gets a video
// without any extra work. A chapter with recordings (learn/voice) sounds the same everywhere. The others use the
// voice built into the phone or computer.
//   LearnVideo.cover(title, lesson)   a drawing for the front of the chapter
//   LearnVideo.mount(element, { title, part, lesson, at, onScene(i), onEnd(), next, onNext(), onSteps() })
//   LearnVideo.seconds(lesson)   about how long it runs
//   LearnVideo.scenes(lesson)    the names of its parts, for the list next to it
(function () {
    'use strict';

    const { rich, celebrate, calm } = window.LearnVisuals.kit;
    const KEY = 'procrastinote_learn_video'; // { voice, speed }, kept on this device
    const SPEEDS = [1, 1.25, 1.5, 0.8];
    const STOPPED = new Error('stopped'); // thrown inside a scene when you jump away from it
    const synth = window.speechSynthesis;
    const bold = text => rich(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const icon = d => `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const ICONS = {
        play: icon('<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>'), pause: icon('<path d="M8 5v14M16 5v14"/>'),
        back: icon('<path d="M18 6l-8 6 8 6zM6 6v12"/>'), next: icon('<path d="M6 6l8 6-8 6zM18 6v12"/>'),
        voice: icon('<path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'), mute: icon('<path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/>'),
        full: icon('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>')
    };

    // ---------- Words ----------
    // The steps tell you to tap things. In a video that happens by itself, so those sentences are left out
    const TELLING = /^(now |then )?(tap|press|slide|drag|swipe|pick|move the slider|try it|use the slider|push the|sort (out|them|each|these|the)|put (each|them|these)|match (each|them)|choose|follow it)\b/i;
    const sentences = text => String(text).split(/(?<=[.?!]["'*)]*)(?<!\b(?:Mr|Mrs|Dr|St)\.)\s+(?=\S)/).map(s => s.trim()).filter(Boolean);
    const watchable = text => sentences(text).filter(s => !TELLING.test(s.replace(/\*\*/g, ''))).join(' ');

    // The same words, written the way they're said
    const SIGNS = [[/\*\*/g, ''], [/\{([^{}|]*)\|([^{}|]*)\}/g, ' $1 over $2 '], [/(\d)\s*–\s*(\d)/g, '$1 to $2'], [/→/g, ' gives '], [/×/g, ' times '], [/÷/g, ' divided by '],
        [/≈/g, ' is about '], [/≠/g, ' is not equal to '], [/≥/g, ' is at least '], [/≤/g, ' is at most '], [/=/g, ' equals '], [/√/g, ' root '], [/−/g, ' minus '], [/ \+ /g, ' plus '],
        [/²/g, ' squared '], [/³/g, ' cubed '], [/°C/g, ' degrees Celsius '], [/°/g, ' degrees '], [/θ/g, ' theta '], [/π/g, ' pi '], [/Ω/g, ' ohms '], [/∠/g, ' angle '], [/△/g, ' triangle '],
        [/[₀-₉]/g, c => ` ${c.charCodeAt(0) - 0x2080} `], [/₹\s*([\d,.]+)/g, '$1 rupees'], [/[✓✗↓↑]|\p{Extended_Pictographic}|\uFE0F/gu, ' '], [/\s+/g, ' ']];
    // Years are said in two halves: 1914 is nineteen-fourteen and the 1920s are the nineteen-twenties. The hyphens
    // keep a year one word, so the subtitles stay in step
    const ONES = 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
    const TENS = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
    const number = n => (n < 20 ? ONES[n - 1] : TENS[Math.floor(n / 10) - 2] + (n % 10 ? `-${ONES[n % 10 - 1]}` : ''));
    const year = (first, last, many) => {
        const end = !last ? 'hundred' : last < 10 ? `oh-${number(last)}` : number(last);
        return `${number(first)}-${many ? end.replace(/y$/, 'ie') + 's' : end}`;
    };
    const YEARS = /(?<![\d.,]|₹\s*)(1[1-9]|20(?=[1-9]))(\d\d)(s?)(?![\p{L}\d]|[.,]\d)/gu;
    const spoken = text => SIGNS.reduce((t, [from, to]) => t.replace(from, to), String(text)
        .replace(/\b((?:1[1-9]|20)\d\d)\s*[-–]\s*(\d\d(?:\d\d)?)\b/g, '$1 to $2').replace(YEARS, (all, a, b, s) => year(+a, +b, s))).trim();
    const words = text => (spoken(text).match(/\S+/g) || []).length;

    const saved = () => { try { return { voice: true, speed: 1, ...JSON.parse(localStorage.getItem(KEY)) }; } catch (e) { return { voice: true, speed: 1 }; } };
    const keep = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* it just won't be remembered */ } };

    // ---------- Voices ----------
    // The most human voice there is, then Indian English. Browsers don't say who a voice sounds like, so go by its name
    const HUMAN = /natural|neural|siri|premium|enhanced/i, CHILD = /\b(ana|maisie|child|kid)\b/i;
    const WOMAN = /female|woman|\b(neerja|heera|zira|aria|jenny|sonia|libby|emma|ava|michelle|natasha|clara|emily|molly|leah|yan|luna|samantha|karen|moira|veena|tessa|susan|hazel|catherine|linda)/i;
    const MAN = /\b(male|man|prabhat|ravi|david|mark|guy|ryan|thomas|brian|andrew|christopher|eric|roger|steffan|william|liam|connor|mitchell|james|luke|wayne|george|daniel|rishi|alex|fred|aaron|arthur)/i;
    let onlineFails = false; // no internet, or the voice's maker didn't answer: use the ones on this device
    function voicesFor(lang) {
        const rank = v => (v.lang.replace('_', '-') === lang ? 8 : v.lang.startsWith(lang.slice(0, 2)) ? (/GB/.test(v.lang) ? 3 : 2) : -99)
            + (HUMAN.test(v.name) ? 20 : /google/i.test(v.name) ? 8 : 0) + (v.localService ? 3 : 0);
        return (synth?.getVoices() || []).filter(v => v.localService || (!onlineFails && navigator.onLine !== false))
            .map(v => [rank(v), v]).filter(([r]) => r > 0).sort((a, b) => b[0] - a[0]);
    }
    // Who is talking: nobody (the storyteller), or one of the people in the story, who keeps the same voice all through
    function voiceOf(lang, who, person) {
        const all = voicesFor(lang), good = all.filter(([r]) => r >= (all[0]?.[0] || 0) - 12).map(([, v]) => v);
        const teller = good.find(v => WOMAN.test(v.name)) || good[0] || null;
        if (!who) return { voice: teller, pitch: 1 };
        const child = person.small, woman = person.kind === 'woman', sound = child ? CHILD : woman ? WOMAN : MAN;
        const fits = good.filter(v => sound.test(v.name) && v !== teller), turn = [...who].reduce((n, c) => n + c.charCodeAt(0), 0);
        const voice = fits[turn % Math.min(fits.length, 4)] || teller, real = voice && sound.test(voice.name);
        // A small change of pitch sounds like another person. A big one sounds like a machine
        const pitch = person.voice ? 1 + (person.voice - 1) * 0.6 : child ? (real ? 1.05 : 1.25) : woman ? 1.08 : person.kind ? 1.25 : real ? 0.95 : 0.8;
        return { voice, pitch };
    }
    // How a feeling sounds: [speed, pitch]
    const FEEL = { plain: [1, 1], happy: [1.05, 1.07], love: [0.97, 1.05], sad: [0.87, 0.92], cry: [0.87, 0.95], angry: [1.08, 0.94], scared: [1.12, 1.12], shock: [1.08, 1.14], sly: [0.93, 0.95], sleep: [0.82, 0.9], sleepy: [0.82, 0.9] };
    // Nobody says every sentence the same way: questions go up, "!" has more energy, and the rest move a little
    function toneOf(line, i, mood) {
        const [rate, pitch] = FEEL[mood] || [1, 1], end = line.replace(/["')\s]+$/, '').slice(-1);
        const [r, p] = end === '!' ? [1.05, 1.08] : end === '?' ? [0.98, 1.07] : [[1, 1], [0.97, 0.97], [1.02, 1.03]][i % 3];
        return [rate * r, pitch * p];
    }
    // ---------- Recordings ----------
    // Who reads what in the recordings. Changing a name here means recording again
    const ACTORS = { teller: 'af_heart', child: ['af_sky', 'af_nova', 'bf_lily'], woman: ['bf_emma', 'af_bella', 'bf_isabella', 'af_sarah'], man: ['bm_george', 'am_michael', 'bm_fable', 'am_fenrir', 'bm_lewis', 'am_puck'] };
    function actorOf(who, person) {
        if (!who) return ACTORS.teller;
        const group = ACTORS[person.small ? 'child' : person.kind === 'woman' ? 'woman' : 'man'];
        return group[[...who].reduce((n, c) => n + c.charCodeAt(0), 0) % group.length];
    }
    // One sound file for the chapter, and where each sentence is in it: { 'actor|sentence': [from, to] } in seconds
    async function loadTape(url) {
        try {
            const signal = AbortSignal.timeout?.(15000); // on very slow internet, don't keep you waiting
            const [clips, sound] = await Promise.all([fetch(`${url}.json`, { signal }).then(r => (r.ok ? r.json() : null)), fetch(`${url}.mp3`, { signal }).then(r => (r.ok ? r.blob() : null))]);
            if (!clips || !sound) return null;
            const audio = new Audio(URL.createObjectURL(new Blob([sound], { type: 'audio/mpeg' })));
            audio.preload = 'auto';
            return { clips, audio };
        } catch (e) { return null; } // the browser's own voice does it
    }

    synth?.getVoices(); // the first call only makes the browser start loading them

    // ---------- What the pointer does in each kind of picture ----------
    // A list of [element to tap (or a function that finds it), what to say (or nothing: read the picture's own words)]
    function actions(box, spec) {
        const all = s => [...box.querySelectorAll(s)], one = s => () => box.querySelector(s);
        switch (spec.kind) {
            case 'sort': return Array.from(spec.items, () => [() => {
                const now = spec.items.find(i => box.querySelector('.lv-card')?.innerHTML === `<span>${rich(i[0])}</span>`);
                return now && box.querySelector(`[data-group="${now[1]}"]`);
            }, () => {
                const now = spec.items.find(i => box.querySelector('.lv-card')?.innerHTML === `<span>${rich(i[0])}</span>`);
                return now ? `${now[0]}: ${spec.groups[now[1]]}. ${now[2] || ''}` : '';
            }]);
            case 'order': return spec.items.map((item, i) => [one(`[data-card="${i}"]`), `${/^\d{1,2}$/.test(item[0]) ? '' : `${item[0]}. `}${item[1]}.`]);
            case 'worked': return spec.lines.map(([line, why]) => [one('button'), `${line}. ${why}`]);
            case 'layers': return spec.items.map(o => [one('button'), `${o.name}. ${o.caption}`]);
            case 'unite': return spec.parts.map(() => [one('[data-join]')]);
            case 'timeline': return spec.events.map(([when, , what, about], i) => [one(`[data-stop="${i}"]`), `${when}. ${what}. ${about}`]);
            case 'cycle': case 'web': return all('[data-node]').map(b => [b]);
            case 'flow': return all('[data-box]').map(b => [b]);
            case 'scale': return spec.stops.map(([v, name, about], i) => [one(`[data-stop="${i}"]`), `${spec.years ? v : name}. ${about}`]);
            case 'balance': return spec.answer.flatMap((n, i) => Array.from({ length: n - 1 }, () => [one(`[data-step="1"][data-i="${i}"]`), '']));
            case 'market': return [0, 0, 0, 1, 1, 1].map(n => [() => all('button')[n]]);
            case 'genes': return all('[data-parent]').filter((b, i) => i % 2 === 0).map(b => [b]);
            case 'india': return spec.find ? spec.find.map(() => [() => {
                const now = spec.find.find(q => box.querySelector('.lv-task').innerHTML === rich(q[0]));
                return now && box.querySelector(`[data-state="${now[1].split(' ')[0]}"]`);
            }, () => { const now = spec.find.find(q => box.querySelector('.lv-task').innerHTML === rich(q[0])); return now ? `${now[0]} ${box.querySelector(`[data-state="${now[1].split(' ')[0]}"]`).getAttribute('aria-label')}. ${now[2]}` : ''; }]) : all('[data-pick]').map(b => [b]);
            default: return all('button').filter(b => !b.disabled).slice(0, 7).map(b => [b]);
        }
    }

    // ---------- Scenes ----------
    const scenesOf = lesson => [{ type: 'start', name: 'Start' }, ...lesson.steps.map(step => ({ type: 'step', name: step.title, step })), { type: 'recap', name: 'Remember these' }];
    function secondsOf(scene, lesson, title = '') {
        const read = text => words(text) / 2.5 + 0.5;
        if (scene.type === 'start') return 4 + read(title);
        if (scene.type === 'recap') return 4 + lesson.recap.reduce((n, l) => n + read(l), 0);
        const { say, see, ask } = scene.step;
        if (see?.kind === 'toon') return 2 + see.shots.reduce((n, [text]) => n + read(text) + 0.4, 0) + read(ask.q) + 7 + read(ask.why);
        const moves = !see ? 0 : JSON.stringify(see).length / 17 + 5;
        return 2 + say.reduce((n, l) => n + read(l), 0) + Math.min(75, moves) + read(ask.q) + 7 + read(ask.why);
    }
    const seconds = lesson => scenesOf(lesson).reduce((n, s) => n + secondsOf(s, lesson), 0);

    // A drawing for the front of a chapter: its own, or one that fits its name
    const cover = (title, lesson) => window.LearnToon.still(lesson.cover || window.LearnToon.direct(title).shot, lesson.cast);

    function mount(root, spec) {
        const { lesson, title } = spec, scenes = scenesOf(lesson), fast = spec.fast;
        const lengths = scenes.map(s => secondsOf(s, lesson, title));
        const set = saved();
        root.innerHTML = `
            <div class="lvd" tabindex="0" role="region" aria-label="Video: ${rich(title)}">
                <div class="lvd-stage">
                    <div class="lvd-sky" aria-hidden="true"><i></i><i></i><i></i></div>
                    <div class="lvd-scene"></div>
                    <i class="lvd-hand" aria-hidden="true"></i>
                    <button type="button" class="lvd-big" aria-label="Play">${ICONS.play}</button>
                </div>
                <div class="lvd-seek" role="group" aria-label="Parts of the video">${scenes.map((s, i) => `<button type="button" data-scene="${i}" style="flex-grow:${Math.round(lengths[i])}" aria-label="${rich(s.name)}" title="${rich(s.name)}"><i></i></button>`).join('')}</div>
                <div class="lvd-bar">
                    <button type="button" data-do="play" aria-label="Play">${ICONS.play}</button>
                    <button type="button" data-do="back" aria-label="Previous part">${ICONS.back}</button>
                    <button type="button" data-do="next" aria-label="Next part">${ICONS.next}</button>
                    <span class="lvd-where"></span>
                    <button type="button" data-do="speed" aria-label="Speed"></button>
                    <button type="button" data-do="voice"></button>
                    <button type="button" data-do="full" aria-label="Full screen">${ICONS.full}</button>
                </div>
            </div>`;
        const box = root.firstElementChild, $ = s => box.querySelector(s);
        const stage = $('.lvd-stage'), view = $('.lvd-scene'), hand = $('.lvd-hand'), parts = [...box.querySelectorAll('[data-scene]')];
        const voices = { works: !!synth && !fast };
        let tape = null; // a promise for this chapter's recordings, once you press play
        let at = Math.min(spec.at || 0, scenes.length - 1), run = 0, playing = false, ended = false, spent = 0, home = null, ticker = null;

        // ---------- Time that stops when you pause ----------
        const alive = me => { if (me !== run || !box.isConnected) throw STOPPED; };
        const nap = ms => new Promise(r => {
            if (!fast) return void setTimeout(r, ms);
            const c = new MessageChannel(); // tests don't wait at all
            c.port1.onmessage = () => { c.port1.close(); r(); };
            c.port2.postMessage(0);
        });
        async function wait(ms, me, enough) {
            let left = fast ? Math.min(ms, 1) : ms / set.speed, last = performance.now();
            do {
                await nap(Math.min(60, Math.max(4, left)));
                alive(me);
                const now = performance.now();
                if (playing) left -= now - last;
                last = now;
                if (enough?.()) return;
            } while (left > 0 || !playing);
        }

        // Speaks a few sentences. They're all handed over at once, so there's no gap while the next one gets ready.
        // onLine(i) is called when sentence i can really be heard, and onWord(i, n) as each word comes
        async function talk(text, me, { onLine, onWord, who, person, mood } = {}) {
            const lines = sentences(spoken(text)).filter(l => /[\p{L}\d]/u.test(l));
            spec.onTalk?.(lines, actorOf(who, person));
            const recorded = await tape, actor = actorOf(who, person);
            alive(me);
            for (let i = 0; i < lines.length;) {
                await wait(1, me);
                if (set.voice && recorded && !recorded.broken && lines.every(l => recorded.clips[`${actor}|${l}`])) {
                    const { how, at: reached } = await replay(recorded, lines.map(l => recorded.clips[`${actor}|${l}`]), lines, i, me, onLine, onWord, mood);
                    alive(me);
                    if (how === 'done') return;
                    i = reached;
                    if (how === 'broken') recorded.broken = true;
                    continue;
                }
                if (set.voice && voices.works) {
                    const sound = voiceOf(spec.lang || 'en-IN', who, person);
                    const { how, at: reached } = await aloud(lines, i, me, onLine, onWord, sound, mood);
                    alive(me);
                    if (how === 'done') return;
                    i = reached; // paused, muted or sped up in the middle: say that sentence again
                    if (how !== 'broken') continue;
                    if (sound.voice && !sound.voice.localService && !onlineFails) { onlineFails = true; continue; }
                    voices.works = false;
                }
                onLine?.(i);
                await wait(words(lines[i]) * 340 + 350, me);
                i++;
            }
        }
        // The same as aloud(), from the recording
        function replay({ audio }, clips, lines, from, me, onLine, onWord, mood) {
            return new Promise(done => {
                const speed = set.speed;
                let i = from, started = false, asked = performance.now();
                const finish = how => { clearInterval(watch); audio.pause(); done({ how, at: i }); };
                const cue = () => {
                    started = false;
                    asked = performance.now();
                    if (i === from || Math.abs(audio.currentTime - clips[i][0]) > 0.5) audio.currentTime = clips[i][0];
                    audio.playbackRate = speed * toneOf(lines[i], i, mood)[0];
                };
                const watch = setInterval(() => {
                    if (me !== run || !box.isConnected || !playing || !set.voice || set.speed !== speed) return finish('again');
                    const [a, b] = clips[i], now = audio.currentTime;
                    if (!started && !audio.seeking && !audio.paused && now >= a) { started = true; onLine?.(i); }
                    if (!started) { if (performance.now() - asked > 5000) finish('broken'); return; }
                    onWord?.(i, Math.floor((now - a) / (b - a) * (lines[i].match(/\S+/g) || []).length));
                    if (now < b && !audio.ended) return;
                    if (i === lines.length - 1) return finish('done');
                    i++;
                    cue();
                }, 30);
                cue();
                audio.play().catch(() => finish(me !== run || !playing ? 'again' : 'broken'));
            });
        }
        function aloud(lines, from, me, onLine, onWord, { voice, pitch }, mood) {
            return new Promise(done => {
                const speed = set.speed;
                let i = from, started = 0, began = performance.now(), over = false;
                const finish = how => {
                    if (over) return;
                    over = true;
                    clearInterval(watch);
                    if (how !== 'done') synth.cancel();
                    done({ how, at: i });
                };
                if (synth.speaking || synth.pending) synth.cancel();
                const queue = lines.slice(from).map((line, k) => {
                    const u = new SpeechSynthesisUtterance(line);
                    if (voice) u.voice = voice;
                    u.lang = voice?.lang || spec.lang || 'en-IN';
                    const [quick, high] = toneOf(line, from + k, mood);
                    u.rate = speed * quick;
                    u.pitch = Math.min(1.6, Math.max(0.6, pitch * high));
                    u.onstart = () => { if (!over) { i = from + k; started = performance.now(); onLine?.(i); } };
                    u.onboundary = e => { if (!over && e.name !== 'sentence') onWord?.(from + k, (line.slice(0, e.charIndex).match(/\S+/g) || []).length); };
                    u.onend = () => {
                        if (over) return;
                        // "Finished" without saying anything, as in some built-in browsers
                        if (performance.now() - (started || began) < words(line) * 60 / speed) return finish('broken');
                        if (from + k === lines.length - 1) finish('done');
                        else { i = from + k + 1; started = 0; began = performance.now(); }
                    };
                    u.onerror = () => finish(me !== run || !playing ? 'again' : 'broken');
                    return u;
                });
                const watch = setInterval(() => {
                    const now = performance.now();
                    if (me !== run || !box.isConnected || !playing || !set.voice || set.speed !== speed) finish('again');
                    else if (!started && now - began > 4000) finish('broken');
                    else if (started && now - started > (words(lines[i]) * 1100 + 6000) / speed) finish('broken');
                }, 60);
                voices.queue = queue; // some browsers forget sentences nobody is holding on to
                queue.forEach(u => synth.speak(u));
            });
        }
        // ---------- Drawing ----------
        // Words arrive one after the other, about as fast as they're read
        function show(html, name = '') {
            view.innerHTML = `<div class="lvd-page ${name}">${html}</div>`;
            return view.firstElementChild;
        }
        // Each word waits until its sentence can be heard
        function wordsIn(el) {
            const all = [], ends = [];
            const walk = node => [...node.childNodes].forEach(c => {
                if (c.nodeType === 3) {
                    c.replaceWith(...c.textContent.split(/(\s+)/).map(t => {
                        if (!t.trim()) return document.createTextNode(t);
                        const s = document.createElement('span');
                        s.className = 'lvd-word';
                        s.textContent = t;
                        all.push(s);
                        return s;
                    }));
                } else if (!c.classList.contains('learn-frac') && !c.classList.contains('learn-root')) walk(c);
                else { c.classList.add('lvd-word'); all.push(c); }
            });
            const lines = sentences(el.textContent);
            walk(el);
            lines.reduce((n, l) => { ends.push(n + (l.match(/\S+/g) || []).length); return ends[ends.length - 1]; }, 0);
            const startOf = i => ends[i - 1] || 0, reveal = (n, wait = 0) => {
                const w = all[n];
                if (w && !w.classList.contains('on')) { w.style.animationDelay = `${wait}s`; w.classList.add('on'); }
                else if (w && !wait) w.style.animationDelay = '0s';
            };
            return {
                onLine(i) {
                    for (let n = 0; n < startOf(i); n++) reveal(n);
                    for (let n = startOf(i); n < (ends[i] ?? all.length); n++) reveal(n, (n - startOf(i)) * 0.33 / set.speed);
                },
                onWord(i, n) { for (let k = startOf(i); k <= startOf(i) + n; k++) reveal(k); }
            };
        }

        // ---------- Cartoons ----------
        // A stage that fills the screen, with the words along the bottom like subtitles
        function theatre(cast, chip) {
            const page = show(`<div class="lvd-toon"></div><p class="lvd-chip"${chip ? '' : ' hidden'}>${rich(chip || '')}</p><div class="lvd-sub" hidden></div>`, 'toon');
            const s = window.LearnToon.stage(page.firstElementChild, cast), sub = page.lastElementChild;
            return {
                ...s,
                chip(text) { const c = page.querySelector('.lvd-chip'); c.hidden = !text; c.innerHTML = rich(text); window.LearnVisuals.kit.replay(c, 'fresh'); },
                sub(html, said) { sub.hidden = !html; sub.innerHTML = `<p${said ? ' class="said"' : ''}>${html}</p>`; return html ? wordsIn(sub.firstElementChild) : {}; }
            };
        }
        // One sentence at a time along the bottom, in time with the voice
        function subtitles(s, text, onEach, said) {
            const each = sentences(text).map(l => ((l.match(/\*\*/g) || []).length % 2 ? l.replace(/\*\*/g, '') : l));
            let now = {};
            return {
                onLine(i) { onEach?.(each[i] || ''); now = s.sub(bold(each[i] || ''), said); now.onLine?.(0); },
                onWord(i, n) { now.onWord?.(0, n); }
            };
        }
        // A story: each shot moves the people, then its words are told, or said by one of them
        async function playStory(see, chip, me) {
            const s = theatre(see.cast, chip), moods = {};
            for (const [text, shot] of see.shots) {
                Object.entries(shot || {}).forEach(([k, v]) => { if (typeof v === 'string') moods[k] = v.split(/\s+/).find(w => FEEL[w]) || moods[k]; });
                const { who, text: said } = window.LearnToon.lineOf(text, see.cast);
                if (!who) s.quiet();
                s.show(shot || {}, said, who);
                if (who) {
                    s.sub('');
                    const person = { ...window.LearnToon.cast[see.cast?.[who]?.like || who], ...see.cast?.[who] };
                    const words = subtitles(s, said, null, true);
                    let begun = false; // the mouth moves when the voice starts, not before
                    await talk(said, me, { who, person, mood: moods[who], onLine: i => { if (!begun) { begun = true; s.say(who); } words.onLine(i); }, onWord: words.onWord });
                } else {
                    await talk(said, me, subtitles(s, said));
                }
                await wait(380, me);
            }
            s.quiet();
            await wait(500, me);
        }
        // Lines without a story of their own get a place and people that fit what they say
        const front = lesson.cover, setting = { ...window.LearnToon.direct(title), ...(front && { shot: front, at: front.at, who: Object.keys(front).filter(k => !['at', 'do', 'sky', 'crowd', 'things', 'write'].includes(k)) }) };
        let scene = null;
        const direct = (s, text) => {
            const next = window.LearnToon.direct(text, scene);
            if (next) { s.show(next.shot, text); scene = next; }
            else s.show({}, text);
        };
        async function playLines(lines, chip, me) {
            const s = theatre(null, chip);
            scene = setting; // for lines that don't say where they happen
            s.show(scene.shot);
            for (const line of lines) {
                await talk(line, me, subtitles(s, line, text => direct(s, text)));
                await wait(300, me);
            }
        }
        // Events and ideas, one scene each: [[name, what about it], ...]
        async function playEvents(list, me) {
            const s = theatre(null, list[0][0]);
            scene = setting;
            s.show(scene.shot);
            for (const [name, about] of list) {
                s.chip(name);
                direct(s, `${name}. ${about}`);
                await talk(name, me);
                await talk(about, me, subtitles(s, about));
                await wait(300, me);
            }
        }
        const EVENTS = { timeline: see => see.events.map(([when, , what, about]) => [`${when}: ${what}`, about]), web: see => see.nodes.map(([, name, about]) => [name, about]) };
        // Makes something as big as the screen allows
        function fit(el, room) {
            el.style.transform = '';
            const w = el.offsetWidth, h = el.offsetHeight;
            if (w && h) el.style.transform = `scale(${Math.min(room.clientWidth / w, room.clientHeight / h, 1.7).toFixed(3)})`;
        }
        async function tap(el, me) {
            const a = el.getBoundingClientRect(), b = stage.getBoundingClientRect();
            hand.style.left = `${a.left + a.width / 2 - b.left}px`;
            hand.style.top = `${a.top + Math.min(a.height * 0.6, a.height - 6) - b.top}px`;
            hand.classList.add('on');
            await wait(300, me);
            hand.classList.remove('press');
            void hand.offsetWidth;
            hand.classList.add('press');
            el.click();
        }

        async function playPicture(see, me) {
            const page = show('<div class="lvd-room"><div class="lvd-picture" inert></div></div>', 'see'), room = page.firstElementChild, holder = room.firstElementChild;
            window.LearnVisuals.mount(holder, see);
            const picture = holder.firstElementChild, caption = () => picture.querySelector('.lv-caption');
            const watch = new ResizeObserver(() => fit(holder, room)); // it can grow as things are added
            watch.observe(holder);
            watch.observe(room);
            fit(holder, room);
            try {
                const first = caption()?.textContent || '', opening = watchable(first);
                if (!opening) caption()?.classList.add('lvd-quiet');
                await wait(500, me);
                if (see.kind === 'worked') await talk(see.q, me);
                else if (opening && !/basket|tap|slide|button/i.test(opening) && see.kind !== 'timeline' && see.kind !== 'scale') await talk(opening, me);
                let heard = first;
                const listen = async words => {
                    caption()?.classList.remove('lvd-quiet');
                    const now = caption()?.textContent || '';
                    if (words) await talk(words, me);
                    else if (now !== heard) await talk(watchable(now), me);
                    heard = now;
                };
                const list = actions(picture, see), sliders = [...picture.querySelectorAll('input[type="range"]')];
                for (let i = 0; i < list.length; i++) {
                    const [find, what] = list[i], el = typeof find === 'function' ? find() : find;
                    if (!el) continue;
                    const text = typeof what === 'function' ? what() : what;
                    const quick = see.kind === 'balance' || see.kind === 'sort' && i >= 6; // after six cards you've got the idea
                    await tap(el, me);
                    await wait(quick ? 550 : 60, me);
                    if (!quick || i === list.length - 1) await listen(text);
                    if (see.kind === 'sort') await wait(200, me);
                }
                if (see.kind !== 'scale') {
                    for (const s of sliders) {
                        for (const part of sliders.length > 1 ? [0.2, 0.85] : [0.15, 0.5, 0.9]) {
                            await glide(s, part, me);
                            await listen();
                        }
                    }
                }
                if (/^(sort|order)$/.test(see.kind)) await talk(see.done || '', me);
                await wait(900, me);
            } finally {
                watch.disconnect();
                hand.classList.remove('on', 'press');
            }
        }
        async function glide(slider, part, me) {
            const lo = Number(slider.min), hi = Number(slider.max), from = Number(slider.value), to = lo + (hi - lo) * part, steps = fast ? 3 : 32;
            for (let i = 1; i <= steps; i++) {
                slider.value = from + (to - from) * i / steps;
                slider.dispatchEvent(new Event('input', { bubbles: true }));
                const a = slider.getBoundingClientRect(), b = stage.getBoundingClientRect();
                hand.classList.add('on');
                hand.style.left = `${a.left + a.width * (slider.value - lo) / (hi - lo) - b.left}px`;
                hand.style.top = `${a.top + a.height / 2 - b.top}px`;
                await wait(45, me);
            }
        }

        async function playCheck(ask, me) {
            const page = show(`<p class="lvd-tag">Your turn</p><h3>${rich(ask.q)}</h3><div class="lvd-options">${ask.options.map((o, i) =>
                `<button type="button" class="learn-option" data-option="${i}" style="--i:${i}"><span class="learn-letter">${'abcd'[i]}</span><span>${rich(o)}</span></button>`).join('')}</div>
                <div class="lvd-think"><i></i></div><p class="lvd-why" role="status"></p>`, 'check');
            let picked = -1;
            const options = [...page.querySelectorAll('[data-option]')];
            page.addEventListener('click', e => {
                const b = e.target.closest('[data-option]');
                if (!b || picked >= 0 || page.classList.contains('told')) return;
                picked = Number(b.dataset.option);
                b.classList.add(picked === ask.answer ? 'right' : 'wrong');
                if (!playing) play();
            });
            await talk(ask.q, me);
            if (picked < 0) {
                page.classList.add('thinking');
                page.style.setProperty('--think', `${6.5 / set.speed}s`);
                await wait(6500, me, () => picked >= 0);
            }
            page.classList.remove('thinking');
            page.classList.add('told');
            options.forEach((b, i) => { b.disabled = true; b.classList.toggle('right', i === ask.answer); });
            page.querySelector('.lvd-why').innerHTML = `${picked === ask.answer ? '<b>You got it.</b> ' : ''}${rich(ask.why)}`;
            if (picked === ask.answer) celebrate(page);
            await talk(`${picked === ask.answer ? 'You got it.' : ask.options[ask.answer].replace(/[^.!?]$/, '$&.')} ${ask.why}`, me);
            await wait(900, me);
        }

        async function playScene(part, me) {
            if (part.type === 'start') {
                show(`<div class="lvd-cover">${cover(title, lesson)}</div><div class="lvd-name"><p class="lvd-tag">${rich(spec.part || '')}</p><h2>${rich(title)}</h2></div>`, 'title');
                await wait(700, me);
                await talk(title, me);
                return wait(900, me);
            }
            if (part.type === 'recap') {
                const page = show(`<p class="lvd-tag">Remember these</p><ul>${lesson.recap.map(l => `<li>${bold(l)}</li>`).join('')}</ul>`, 'recap'), items = [...page.querySelectorAll('li')];
                await talk('Remember these.', me);
                for (const [i, li] of items.entries()) {
                    items.forEach(x => x.classList.remove('now'));
                    li.classList.add('on', 'now');
                    li.scrollIntoView?.({ block: 'nearest', inline: 'nearest' });
                    await talk(lesson.recap[i], me);
                    await wait(250, me);
                }
                return wait(1000, me);
            }
            const { step } = part;
            const lines = step.say.map(watchable).filter(Boolean);
            if (step.see?.kind === 'toon') await playStory({ cast: lesson.cast, ...step.see }, step.title, me);
            else {
                await playLines([`${step.title}${/[.?!]$/.test(step.title) ? '' : '.'}`, ...lines], step.title, me);
                if (EVENTS[step.see?.kind]) await playEvents(EVENTS[step.see.kind](step.see), me);
                else if (step.see) await playPicture(step.see, me);
            }
            await playCheck(step.ask, me);
        }

        // ---------- Playing ----------
        async function start(i) {
            const me = ++run;
            ended = false;
            for (at = i; at < scenes.length; at++) {
                spent = 0;
                spec.onScene?.(at);
                paint();
                try {
                    await playScene(scenes[at], me);
                } catch (e) {
                    if (e === STOPPED) return;
                    if (fast) throw e;
                    console.error('[Learn video]', e); // carry on with the next part
                }
                if (me !== run) return;
            }
            at = scenes.length - 1;
            ended = true;
            pause();
            finish();
        }
        function finish() {
            const page = show(`<h2>That's the chapter</h2><div class="lvd-after">
                <button type="button" class="btn primary-btn" data-do="steps">Try it yourself</button>
                ${spec.next ? `<button type="button" class="btn secondary-btn" data-do="following">Next: ${rich(spec.next)}</button>` : ''}
                <button type="button" class="btn ghost-btn" data-do="again">Watch again</button></div>`, 'title end');
            celebrate(page, 60);
            spec.onEnd?.();
        }
        function play() {
            if (playing) return;
            playing = true;
            box.classList.add('begun');
            if (spec.voice && !fast) tape ||= loadTape(spec.voice);
            if (ended) at = 0;
            if (!run || ended) start(at);
            clearInterval(ticker);
            ticker = setInterval(tick, 200);
            paint();
        }
        function pause() {
            playing = false;
            clearInterval(ticker);
            synth?.cancel();
            paint();
        }
        function tick() {
            if (!box.isConnected || !box.getClientRects().length) return pause(); // you went to another page
            spent += 0.2 * set.speed;
            paint();
        }
        function jump(i) {
            box.classList.add('begun');
            synth?.cancel();
            hand.classList.remove('on');
            if (playing) return void start(Math.max(0, Math.min(scenes.length - 1, i)));
            at = Math.max(0, Math.min(scenes.length - 1, i));
            run++;
            playing = true;
            clearInterval(ticker);
            ticker = setInterval(tick, 200);
            start(at);
        }

        function paint() {
            box.classList.toggle('paused', !playing);
            const main = $('[data-do="play"]'), label = playing ? 'Pause' : 'Play';
            if (main.getAttribute('aria-label') !== label || !main.dataset.set) {
                main.dataset.set = 1;
                main.innerHTML = playing ? ICONS.pause : ICONS.play;
                main.setAttribute('aria-label', label);
            }
            parts.forEach((p, i) => {
                p.classList.toggle('now', i === at);
                p.firstElementChild.style.width = `${ended || i < at ? 100 : i > at ? 0 : Math.min(97, spent / lengths[i] * 100)}%`;
            });
            const text = `${at + 1} of ${scenes.length}: ${scenes[at].name}`, where = $('.lvd-where');
            if (where.said !== text) { where.said = text; where.innerHTML = rich(text); }
        }
        function paintSet() {
            $('[data-do="speed"]').textContent = `${set.speed}×`;
            const b = $('[data-do="voice"]');
            b.innerHTML = set.voice ? ICONS.voice : ICONS.mute;
            b.setAttribute('aria-label', set.voice ? 'Turn the voice off' : 'Turn the voice on');
            keep(set);
        }

        // iPhones can't make a part of a page full screen, so there it covers the page instead
        function full() {
            if (document.fullscreenElement) return document.exitFullscreen();
            if (home) {
                home.replaceWith(box);
                home = null;
                box.classList.remove('cover');
                return;
            }
            const cover = () => {
                home = document.createElement('div');
                box.replaceWith(home);
                document.body.append(box);
                box.classList.add('cover');
            };
            if (box.requestFullscreen) box.requestFullscreen().catch(cover);
            else cover();
        }

        box.addEventListener('click', e => {
            if (e.target.closest('.lvd-picture')) return; // the pointer working a picture, not you
            const scene = e.target.closest('[data-scene]'), b = e.target.closest('[data-do]');
            if (scene) return jump(Number(scene.dataset.scene));
            if (b) {
                switch (b.dataset.do) {
                    case 'play': return playing ? pause() : play();
                    case 'back': return jump(spent > 4 ? at : at - 1);
                    case 'next': return jump(at + 1);
                    case 'again': return jump(0);
                    case 'speed': set.speed = SPEEDS[(SPEEDS.indexOf(set.speed) + 1) % SPEEDS.length]; return paintSet();
                    case 'voice': set.voice = !set.voice; voices.works = !!synth; return paintSet();
                    case 'full': return full();
                    case 'steps': case 'following':
                        if (home || document.fullscreenElement) full();
                        return b.dataset.do === 'steps' ? spec.onSteps?.() : spec.onNext?.();
                }
            }
            if (e.target.closest('[data-option]') || ended) return;
            if (e.target.closest('.lvd-stage')) playing ? pause() : play();
        });
        box.addEventListener('keydown', e => {
            if (e.target.matches('button') && /^( |Enter)$/.test(e.key)) return;
            const does = { ' ': () => (playing ? pause() : play()), k: () => (playing ? pause() : play()), ArrowRight: () => jump(at + 1), ArrowLeft: () => jump(at - 1), f: full, m: () => $('[data-do="voice"]').click(), Escape: () => home && full() }[e.key];
            if (!does || e.ctrlKey || e.metaKey || e.altKey) return;
            e.preventDefault();
            does();
        });
        const hide = () => { if (!box.isConnected) document.removeEventListener('visibilitychange', hide); else if (document.hidden && playing && !fast) pause(); };
        document.addEventListener('visibilitychange', hide);

        // Before you press play, the first picture you see is the chapter's name
        show(`<div class="lvd-cover">${cover(title, lesson)}</div><div class="lvd-name"><p class="lvd-tag">${rich(spec.part || '')}</p><h2>${rich(at ? scenes[at].name : title)}</h2></div>`, 'title still');
        paintSet();
        paint();
        return { play, pause, jump, isPlaying: () => playing, get at() { return at; }, get ended() { return ended; }, stop() { run++; pause(); box.remove(); home?.remove(); tape?.then(t => t && URL.revokeObjectURL(t.audio.src)); } };
    }

    window.LearnVideo = { mount, spoken, voiceOf, seconds, cover, scenes: lesson => scenesOf(lesson).map(s => s.name), calm };
})();
