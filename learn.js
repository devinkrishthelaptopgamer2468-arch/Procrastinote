// --- Learn page ---
// Ready-made topics to study, in three ways:
// - Learn it: lessons that explain one idea at a time, with moving pictures (learn/visuals.js). In
//   subjects with films: true, each one can also be watched like a video (learn/video.js)
// - Learn deeply: every point of the chapter, one small bit at a time (the subjects with deep: in learn-data.js)
// - Exam prep: notes whose key words you can hide, flashcards, a quiz that remembers your
//   mistakes, written questions you mark yourself, and a timed practice paper
// - On its first page: a plan for your exams (learn-plan.js), five questions a day, and your weak spots
// learn-data.js lists the subjects. What's inside each one is in the learn folder and loads when you open it.
// Loaded before school-app.js and uses its globals when called: appState, saveState, escapeHTML,
// showConfirm, showToast, gotoPage, upcomingExams, examTitle, and the AI helper (aiAvailable, callGroq).
// school-app.js and classes.js call window.Learn.
(function () {
    'use strict';

    const TOPICS = window.LEARN_TOPICS || [];
    const Motion = window.LearnMotion || { before() {}, after() {}, art: () => '', cheer() {}, follow() {} }; // everything works without it, just still
    const COMMON = ['learn/visuals.css', 'learn/visuals.js']; // needed by every subject
    const FILMS = ['learn/toon.css', 'learn/toon.js', 'learn/video.css', 'learn/video.js']; // and by the ones with videos
    const MINUTES_PER_MARK = 2.25; // as in the real papers: 80 marks in 3 hours
    const TABS = { notes: 'Notes', cards: 'Flashcards', quiz: 'Quiz', slips: 'Fix mistakes', written: 'Written', paper: 'Practice paper' };
    const tabsOf = topic => Object.entries(TABS).filter(([id]) => id !== 'slips' || topic.handsOn);
    const ALL_UNITS_QUIZ = 20; // questions in one round when no unit is picked
    const UNIT_QUIZ = 12; // and for one chapter, when there are more than that
    const SEEN_KEY = 'procrastinote_learn_seen'; // question id -> when you last had it, so a quiz starts with the ones you haven't had
    const MIXED_SLIPS = 10; // the same for the sums with a mistake in them
    const PAPER_KEY = 'procrastinote_learn_paper'; // a paper you're in the middle of, so a reload doesn't lose it
    const WAY_KEY = 'procrastinote_learn_way'; // 'lesson', 'deep' or 'exam': how you studied last time on this device
    const VIEW_KEY = 'procrastinote_learn_view'; // 'steps' if you'd rather do lessons step by step than watch them
    const TODAY_KEY = 'procrastinote_learn_today'; // the chapters your exam plan gave you today, so the list stays the same all day
    const DAILY_KEY = 'procrastinote_learn_daily'; // today's five questions, and where you are in them
    const LAST_KEY = 'procrastinote_learn_last'; // the lesson you were in, for "Carry on" at the top of the page
    const SHARE_PREFIX = '📘 Study: '; // a class chat message starting with this gets an "Open in Learn" button
    const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix', 'x'];

    function savedWay() {
        try { const way = localStorage.getItem(WAY_KEY); return ['deep', 'exam'].includes(way) ? way : 'lesson'; } catch (e) { return 'lesson'; }
    }

    function savedView() {
        try { return localStorage.getItem(VIEW_KEY) === 'steps' ? 'steps' : 'video'; } catch (e) { return 'video'; }
    }

    const freshUi = () => ({
        user: null,
        topic: TOPICS.length === 1 ? TOPICS[0].id : null,
        unit: 'all',
        part: '',         // 'Physics': only this part's chapters, in subjects that have parts to pick from
        tab: 'notes',
        way: savedWay(),
        view: savedView(), // 'video' or 'steps': how lessons open
        film: null,       // { unit, at }: the part of the video you're on
        lesson: null,     // { unit, step }: where you are in a lesson
        know: null,       // the quick checks of a chapter without its steps, see startKnow()
        deep: null,       // where you are in Learn deeply, see goDeep()
        carry: undefined, // the step "Carry on" opens
        move: '',         // 'next' or 'back': which side the next step slides in from
        hidden: false,    // key words in the notes are covered
        deck: null,       // { unit, ids: cards still to go, total }
        quiz: null,       // { unit, ids, index, score, picked }
        answers: {},      // written question id -> what you typed (not saved)
        works: {},        // written question id -> { work, found }: your typed lines and the slip in them (not saved)
        opened: {},       // written question id -> true once its points are shown
        ticks: {},        // '<written id>-<point>' -> true
        paper: null,      // see startPaper()
        askSixth: false,  // changing your 6th subject
        daily: null,      // today's five questions while you do them, see startDaily()
        planEdit: '',     // the exam whose chapters you're picking
        kept: {},         // name of a fold-out box -> true while it's open
        tutor: null,      // what you asked about the step you're on, see askStep()
        flick: ''         // 'known' or 'again': how the last flashcard leaves
    });
    let ui = freshUi();
    let drawnFrom = '';   // the saved progress the page was last drawn from
    let saveTimer = null;
    let clock = null;
    let player = null;    // the video on the page
    let drawnScene = null; // what the page showed when it was last drawn, so only what changed moves (learn-motion.js)

    // ---------- Small helpers ----------
    const root = () => document.getElementById('learn-root');
    const isOpen = () => !!document.getElementById('learn')?.classList.contains('active-view');
    const esc = value => escapeHTML(value);
    // Words on the page can hold maths: {3|4} is a fraction, and √(x + 1) has its root over all of it
    const ROOT = /√\(((?:[^()]|\([^()]*\))*)\)/g, FRACTION = /\{([^{}|]*)\|([^{}|]*)\}/g;
    function rich(value) {
        let html = esc(value).replace(ROOT, '<span class="learn-root">√<span>$1</span></span>'), before;
        do { // the inside ones first
            before = html;
            html = html.replace(FRACTION, '<span class="learn-frac"><span>$1</span><span class="learn-over"> over </span><span>$2</span></span>');
        } while (html !== before);
        return html;
    }
    const plain = value => esc(value).replace(FRACTION, '$1 over $2'); // the same words for a label, which can't hold HTML
    window.LearnText = rich;
    const bold = text => rich(text).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
    const keyWords = text => rich(text).replace(/\*\*(.+?)\*\*/g, '<b class="learn-key">$1</b>');
    const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
    const unitWord = topic => topic.unitWord || 'unit'; // some topics call them chapters
    const half = n => Math.round(n * 2) / 2;
    const topicNow = () => TOPICS.find(t => t.id === ui.topic) || null;
    const unitOf = (topic, id) => topic.units.find(u => u.id === id) || null;
    // 'all' means every chapter of the part you picked, or of the whole subject
    const unitsNow = topic => (ui.part && topic.units.some(u => u.part === ui.part) ? topic.units.filter(u => u.part === ui.part) : topic.units);
    const partsOf = topic => (topic.pickPart ? [...new Set(topic.units.map(u => u.part))] : []);
    function inUnit(items, unit) {
        if (unit !== 'all') return items.filter(i => i.unit === unit);
        const topic = topicNow(), ids = ui.part && topic && new Set(unitsNow(topic).map(u => u.id));
        return ids ? items.filter(i => ids.has(i.unit)) : items;
    }

    // Lessons: only some units have one, and a topic without any just shows Exam prep
    const lessonOf = (topic, unitId) => topic.lessons[unitId] || null;
    // A subject with parts (History, Geography...) gets each part's name above its first chapter
    const partAt = (list, i) => (list[i].part && list[i].part !== list[i - 1]?.part ? list[i].part : '');
    const hasLessons = topic => topic.units.some(u => lessonOf(topic, u.id));
    const wayOf = topic => (!hasLessons(topic) ? 'exam' : ui.way === 'deep' && !topic.deep ? 'lesson' : ui.way);
    const stepId = (unitId, step) => `${unitId}-${idOf(step.title)}`;
    const stepsDone = (topic, unitId) => lessonOf(topic, unitId).steps.filter(s => has(topic, 'step', stepId(unitId, s))).length;
    const lessonDone = (topic, unitId) => !!lessonOf(topic, unitId) && stepsDone(topic, unitId) === lessonOf(topic, unitId).steps.length;

    function setWay(way) {
        ui.way = way;
        try { localStorage.setItem(WAY_KEY, way); } catch (e) { /* it just won't be remembered */ }
    }

    // A short id made from the text, so progress survives questions being added or moved
    function idOf(text) {
        let h = 5381;
        for (let i = 0; i < text.length; i++) h = ((h * 33) ^ text.charCodeAt(i)) >>> 0;
        return h.toString(36);
    }
    const cardId = card => idOf(card.term);
    const questionId = q => q.id || idOf(q.q); // the made-up ones have their own (learn/maths/make.js)
    const questionOf = (topic, id) => topic.questions.find(q => questionId(q) === id) || (id?.[0] === '~' && topic.maker?.make(id)) || null;

    function shuffle(list) {
        const a = list.slice();
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    // ---------- Loading a subject ----------
    TOPICS.forEach(t => Object.assign(t, { state: 'new', cards: [], questions: [], written: [], lessons: {}, deeper: {} }));

    // A step's question can be written short: [question, options, answer, hint, why], or [question, answer, hint, why, slips]
    // if you type the answer
    const readLesson = lesson => ({ ...lesson, steps: lesson.steps.map(s => {
        if (!Array.isArray(s.ask)) return s;
        const [q, options, answer, hint, why] = s.ask;
        if (!Array.isArray(options)) return { ...s, ask: { q, typed: true, answer: options, hint: answer, why: hint, slips: why } };
        return { ...s, ask: { q, options, answer, hint, why } };
    }) });

    // The files in the learn folder call this with what they hold (learn-data.js explains the two shapes)
    window.LearnAdd = (topicId, part) => {
        const topic = TOPICS.find(t => t.id === topicId);
        if (!topic) return;
        if (part.id) { // one chapter, written the short way
            const unit = part.id, chapter = `${unitWord(topic)[0].toUpperCase()}${unitWord(topic).slice(1)} ${unit}`;
            unitOf(topic, unit).notes = part.notes;
            topic.cards.push(...part.cards.map(([term, meaning]) => ({ unit, term, meaning })));
            topic.questions.push(...part.questions.map(([q, options, answer, why, from = chapter]) => (Array.isArray(options)
                ? { unit, q, options, answer, why, from } : { unit, q, typed: true, answer: options, why: answer, slips: why, from: chapter })));
            topic.written.push(...part.written.map(([marks, q, points, from = chapter]) => ({ unit, q, marks, points, from })));
            if (part.lesson) topic.lessons[unit] = readLesson(part.lesson);
            return;
        }
        if (part.slips) addSlips(topic, part);
        if (part.maker) topic.maker = part.maker; // makes new questions (learn/maths/make.js)
        part.units?.forEach(u => Object.assign(unitOf(topic, u.id), u));
        ['cards', 'questions', 'written'].forEach(k => topic[k].push(...(part[k] || [])));
        ['essentials', 'paper'].forEach(k => { if (part[k]) topic[k] = part[k]; });
        Object.entries(part.lessons || {}).forEach(([unit, lesson]) => { topic.lessons[unit] = readLesson(lesson); });
    };

    // And the ones in a deep folder call this (see "Learn deeply")
    window.LearnDeep = (topicId, unitId, parts) => { TOPICS.find(t => t.id === topicId).deeper[unitId] = parts; };

    // Sums with a mistake in them (learn/maths/slips.js). Every lesson ends with one to find
    function addSlips(topic, { slipKinds, slips }) {
        topic.slipKinds = slipKinds;
        topic.slips = Object.entries(slips).flatMap(([unit, list]) =>
            list.map(([q, lines, wrong, kind, why, fixed]) => ({ unit, q, lines, wrong, kind, why, fixed })));
        topic.units.forEach(u => lessonOf(topic, u.id)?.steps.push({
            title: 'Find the slip',
            say: [
                'Everyone slips, even people who are great at Maths. What matters is finding the **first wrong line**. Everything above it is right, so you never have to start again.',
                'Someone got this one wrong. Work it out **on your own paper**, then find where they slipped.'
            ],
            see: { kind: 'slip', kinds: slipKinds, items: inUnit(topic.slips, u.id).slice(0, 1) }
        }));
    }

    const files = {}; // address -> a promise that it has loaded
    function loadFile(src) {
        return files[src] ||= new Promise((done, fail) => {
            const css = src.endsWith('.css');
            const el = document.createElement(css ? 'link' : 'script');
            if (css) el.rel = 'stylesheet';
            else el.async = false; // run in the order they're listed, since some need the ones before them
            el[css ? 'href' : 'src'] = src;
            el.onload = done;
            el.onerror = () => {
                delete files[src]; // so "Try again" really tries again
                el.remove();
                fail(new Error(src));
            };
            document.head.appendChild(el);
        });
    }

    function load(topic) {
        if (topic.state !== 'ready' && topic.state !== 'loading') topic.loading = loadNow(topic);
        return topic.loading;
    }
    async function loadNow(topic) {
        topic.state = 'loading';
        try {
            await Promise.all([...COMMON, ...(topic.films ? FILMS : topic.toons ? FILMS.slice(0, 2) : []), ...topic.files].map(loadFile));
            topic.state = 'ready';
        } catch (e) {
            topic.state = 'failed';
        }
        if (isOpen() && ui.topic === topic.id) draw();
    }

    const backHtml = () => TOPICS.length > 1 ? '<button type="button" class="icon-btn" data-learn="home" aria-label="Back to all topics" title="Back"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg></button>' : '';

    const wayArt = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
    const WAY_ART = {
        lesson: wayArt('<path d="M9 18h6M10 21h4M8 14.5a6 6 0 1 1 8 0c-.8.8-1 1.5-1 3H9c0-1.5-.2-2.2-1-3z"/><path class="ray" d="M12 1v1.6M3.5 4.5l1.2 1.2M20.5 4.5l-1.2 1.2M1.5 11h1.7M20.800 11h1.700"/>'),
        deep: wayArt('<path d="M12 7c-2-1.600-4.700-2.200-8-2v13c3.300-.2 6 .4 8 2 2-1.600 4.700-2.200 8-2V5c-3.300-.2-6 .4-8 2zM12 7v13"/><path class="ray" d="M7 9.500h2M7 12.500h2M15 9.500h2M15 12.500h2"/>'),
        exam: wayArt('<path class="line" d="M4 20.500h15"/><path class="pen" d="M9 17.500l.8-3.800L17.500 6l3 3-7.700 7.700z"/>')
    };

    const openingHtml = '<p class="learn-opening" aria-label="Opening"><i></i><i></i><i></i></p>';
    const loadingHtml = topic => `
        <div class="learn-head">${backHtml()}
            <div class="learn-head-text"><h3>${esc(topic.title)}</h3></div></div>
        <div class="card learn-pane" role="status">${topic.state === 'failed'
            ? '<p>This subject didn\'t load. Check your internet and try again.</p><div class="learn-row"><button type="button" class="btn primary-btn" data-learn="load">Try again</button></div>'
            : openingHtml}</div>`;

    // ---------- Progress ----------
    // appState.learn = { 'food-production:known:1x2y': 1, ... }: one flat list, so what you do on two
    // devices is merged item by item. Kinds: done (unit learned), known (card),
    // wrong (question), step (lesson step finished), seen (video watched to the end), through (lesson finished),
    // last (your newest answers in a chapter, like '110111'), deep and gap (see "Learn deeply"), in and ready (chapters of an exam, see "Your exam plan").
    function progress() {
        if (!appState.learn || typeof appState.learn !== 'object' || Array.isArray(appState.learn)) appState.learn = {};
        return appState.learn;
    }
    const has = (topic, kind, id) => !!progress()[`${topic.id}:${kind}:${id}`];

    const mark = (topic, kind, id, on) => put(`${topic.id}:${kind}:${id}`, on ? 1 : undefined);
    function put(key, value) {
        if (progress()[key] === value) return;
        if (value) progress()[key] = value;
        else delete progress()[key];
        clearTimeout(saveTimer);
        saveTimer = setTimeout(saveNow, 400); // saving redraws every page, so wait for quick taps to stop
    }

    function saveNow() {
        if (!saveTimer) return;
        clearTimeout(saveTimer);
        saveTimer = null;
        saveState();
    }

    const knownCount = (topic, unit) => inUnit(topic.cards, unit).filter(c => has(topic, 'known', cardId(c))).length;
    function mistakes(topic) {
        const start = `${topic.id}:wrong:~`;
        const made = topic.maker ? Object.keys(progress()).filter(k => k.startsWith(start)).map(k => topic.maker.make(k.slice(start.length - 1))).filter(Boolean) : [];
        return [...topic.questions.filter(q => has(topic, 'wrong', questionId(q))), ...made];
    }
    // Been through it at least once, one way or another
    const studied = (topic, unitId) => ['done', 'seen', 'through', 'last'].some(kind => has(topic, kind, unitId));

    // ---------- Weak spots ----------
    const LAST = 20, ENOUGH = 4, WEAK = 0.7; // how many answers are kept, how many it takes to tell, and under which share it's weak
    function noteAnswer(topic, unitId, right) {
        const key = `${topic.id}:last:${unitId}`;
        put(key, `${progress()[key] || ''}${right ? 1 : 0}`.slice(-LAST));
    }
    // The weakest first: [{ topic, unit, right, total }]
    const weakSpots = topics => topics.flatMap(topic => topic.units.map(unit => {
        const last = String(progress()[`${topic.id}:last:${unit.id}`] || '');
        return { topic, unit, right: last.split('1').length - 1, total: last.length };
    })).filter(w => w.total >= ENOUGH && w.right / w.total < WEAK).sort((a, b) => a.right / a.total - b.right / b.total);

    const goButton = (topic, unit, what, label, look = 'ghost-btn') =>
        `<button type="button" class="btn ${look} btn-sm" data-learn="go" data-topic="${esc(topic.id)}" data-id="${esc(unit?.id || 'all')}" data-what="${what}">${label}</button>`;
    const weakHtml = (list, named) => `<ul class="learn-weak">${list.map(({ topic, unit, right, total }) => `<li>
        <div><strong>${esc(unit.title)}</strong><span>${named ? `${esc(topic.title)}. ` : ''}${right} right out of your last ${total}</span>${barHtml(right, total, `Right answers in ${unit.title}`)}</div>
        <div>${goButton(topic, unit, 'lesson', 'Learn it again', 'secondary-btn')}${goButton(topic, unit, 'quiz', 'Quiz')}</div></li>`).join('')}</ul>`;

    const nextUnit = topic => unitsNow(topic).find(u => !has(topic, 'done', u.id));

    // ---------- Pen and paper, and fixing mistakes (subjects with handsOn: true) ----------
    const PEN_KEY = 'procrastinote_learn_pen'; // the day you last said you have them, so it asks once a day
    const hasPen = () => { try { return localStorage.getItem(PEN_KEY) === new Date().toDateString(); } catch (e) { return false; } };
    const penHtml = () => `<aside class="learn-pen">
        <svg viewBox="0 0 72 64" aria-hidden="true"><rect class="page" x="6" y="6" width="44" height="52" rx="4"/><path class="margin" d="M15 6v52"/><path class="write" pathLength="1" d="M20 18h22"/><path class="write" pathLength="1" d="M20 29h16"/><path class="write" pathLength="1" d="M20 40h20"/><g class="pen"><path d="M41 41l3.5-8L61 11.5l6 4.6L50.5 37.5z"/><path class="tip" d="M41 41l3.5-8 6 4.5z"/></g></svg>
        <div><strong>Grab a pen and some paper</strong><p>You learn Maths with your hand, not your eyes. Write every sum down and work it out line by line before you answer.</p></div>
        <button type="button" class="btn primary-btn btn-sm" data-learn="pen">I've got them</button></aside>`;
    const onPaper = '<p class="learn-on-paper"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4.5L16.5 4a2 2 0 0 1 3 3L8 18.5z"/></svg>Work it out on your paper first, then type your answer.</p>';

    // ---------- Typed answers ----------
    // The signs that are hard to find on a keyboard, and what people type instead of them
    const KEYS = ['√', '²', 'π', '/', '−', 'θ'];
    const tidyTyped = text => text.replace(/\^2(?!\d)/g, '²').replace(/\^3(?!\d)/g, '³').replace(/sqrt/gi, '√').replace(/\bpi\b/gi, 'π').replace(/theta/gi, 'θ').replace(/\*/g, '×');
    const keysHtml = `<div class="learn-keys" role="group" aria-label="Signs to type">${KEYS.map(k => `<button type="button" data-key="${k}" aria-label="Type ${k}">${k}</button>`).join('')}</div>`;
    const typeHtml = (value, where = '') => `<form class="learn-type" data-type-form="${where}"><div>
        <input type="text" data-typed="${where}" value="${esc(value || '')}" aria-label="Your answer" placeholder="Your answer" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="80">
        ${where.startsWith('paper') ? '' : '<button type="submit" class="btn primary-btn">Check</button>'}</div>${keysHtml}</form>`;

    // What you typed, with what probably went wrong under it
    const triedHtml = tries => tries.map((t, i) => `<div class="learn-tried ${t.right ? 'right' : 'wrong'}${i === tries.length - 1 ? '' : ' old'}"><b>${t.right ? '✓' : '✗'}</b><span>${esc(t.text)}</span></div>`).join('');

    // Type your lines and it finds the first wrong one
    function workHtml(state, id = '') {
        const found = state.found;
        return `<details class="learn-work" ${state.workOpen ? 'open' : ''}><summary>Type your working, and I'll find the slip</summary>
            <form data-work-form="${id}"><textarea rows="4" data-work="${id}" aria-label="Your working, one step on each line" placeholder="One step on each line, like&#10;2x + 3 = 11&#10;2x = 8" autocapitalize="off" autocorrect="off" spellcheck="false">${esc(state.work || '')}</textarea>
            ${keysHtml}<button type="submit" class="btn secondary-btn btn-sm">${state.right ? 'Check my lines' : 'Find my mistake'}</button></form>
            ${found ? `<div role="status"><ol class="lm-page">${found.lines.map(l => `<li class="${l.state}"><div class="lm-line"><span>${esc(l.text)}</span></div></li>`).join('')}</ol>
                <p class="learn-note"><strong>${found.lines.some(l => l.state === 'slipped') ? 'Here\'s the slip.' : found.right ? 'Good working.' : found.kind ? 'Look at line 1.' : 'Hmm.'}</strong> ${rich(found.say)}${found.lines.some(l => l.state === 'slipped') ? ' Fix it there and carry on from that line.' : ''}</p></div>` : ''}</details>`;
    }

    // Puts a sign where you're typing
    function typeKey(button) {
        const box = button.closest('form').querySelector('input, textarea'), { selectionStart: from, selectionEnd: to } = box;
        box.setRangeText(button.dataset.key, from, to, 'end');
        box.focus();
        box.dispatchEvent(new Event('input', { bubbles: true }));
    }

    // Swaps sqrt for √ and so on while you type, and keeps the cursor in its place
    function tidyBox(box) {
        const now = tidyTyped(box.value);
        if (now === box.value) return;
        const left = tidyTyped(box.value.slice(0, box.selectionStart)).length;
        box.value = now;
        box.setSelectionRange(left, left);
    }

    // What went wrong in each question: kept as '<kind>~<question>', so it follows you to every device
    const slipOf = (topic, id) => Object.keys(topic.slipKinds || {}).find(kind => has(topic, 'slip', `${kind}~${id}`));
    function slipCounts(topic) {
        const counts = {}, start = `${topic.id}:slip:`;
        Object.keys(progress()).filter(k => k.startsWith(start)).forEach(k => {
            const kind = k.slice(start.length).split('~')[0];
            if (topic.slipKinds[kind]) counts[kind] = (counts[kind] || 0) + 1;
        });
        return Object.entries(counts).sort((a, b) => b[1] - a[1]);
    }

    function usualHtml(topic) {
        const counts = slipCounts(topic);
        if (!counts.length) return '';
        const [name, tip] = topic.slipKinds[(counts.find(([kind]) => kind !== 'guess') || counts[0])[0]]; // the one there's a habit to change for
        return `<section class="learn-usual"><h4>Your usual slips</h4>
            ${counts.map(([kind, n]) => `<div><span>${esc(topic.slipKinds[kind][0])}</span>${barHtml(n, counts[0][1], topic.slipKinds[kind][0])}<b>${n}</b></div>`).join('')}
            <p class="learn-note"><strong>${esc(name)}.</strong> ${esc(tip)}</p></section>`;
    }

    // from: where the bar was before, so it can grow from there
    const barHtml = (value, max, label, from) =>
        `<div class="learn-bar${from === undefined ? '' : ' grow'}" ${from === undefined ? '' : `style="--from:${(from / max) * 100}%"`} role="progressbar" aria-label="${esc(label)}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${value}"><span style="width:${max ? (value / max) * 100 : 0}%"></span></div>`;

    // ---------- Drawing ----------
    const drawnOf = () => JSON.stringify([progress(), appState.exams]);
    function draw(focus) {
        const el = root();
        player?.stop();
        player = null;
        if (!el || !appState.user) return;
        const was = Motion.before(el), flick = ui.flick;
        ui.flick = '';
        // A redraw mustn't move the rows you've swiped along
        const rows = ['.learn-units', '.cls-tabs'];
        const swiped = rows.map(s => el.querySelector(s)?.scrollLeft || 0);
        const topic = topicNow();
        if (topic && topic.state !== 'ready' && !ui.daily) {
            if (topic.state === 'new') load(topic);
            el.innerHTML = loadingHtml(topic);
            showChange(el, was);
            return;
        }
        el.innerHTML = ui.daily ? dailyHtml(topic) : topic ? topicHtml(topic) : homeHtml();
        rows.forEach((s, i) => {
            const row = el.querySelector(s), active = row?.querySelector('.active');
            if (!row) return;
            row.scrollLeft = swiped[i];
            // On phones, the picked one may be past the edge (opened from a class chat, say)
            const r = row.getBoundingClientRect(), a = active?.getBoundingClientRect();
            if (a && (a.left < r.left || a.right > r.right)) row.scrollLeft += a.left - r.left - (r.width - a.width) / 2;
        });
        mountStep(topic);
        mountFilm(topic);
        showChange(el, was, flick);
        ui.move = '';
        drawnFrom = drawnOf();
        if (focus) el.querySelector(focus)?.focus({ preventScroll: true });
        runClock();
    }

    // Where you are. Numbers say which way to slide: a tab further right comes in from the right
    function sceneNow() {
        const topic = topicNow();
        if (ui.daily) return { page: 'daily', waiting: !ui.daily.list, question: ui.daily.at };
        if (!topic) return { page: 'home' };
        if (topic.state !== 'ready') return { page: topic.id, waiting: true };
        const exam = wayOf(topic) === 'exam';
        return {
            page: topic.id,
            way: exam ? 1 : wayOf(topic) === 'deep' ? 0.5 : 0,
            tab: exam ? Object.keys(TABS).indexOf(ui.tab) : 0,
            unit: topic.units.findIndex(u => u.id === ui.unit) + (ui.part ? 100 * (1 + partsOf(topic).indexOf(ui.part)) : 0),
            view: !exam && ui.view === 'steps' ? 1 : 0,
            paper: exam && ui.tab === 'paper' && ui.paper ? (ui.paper.done ? 2 : 1) : 0,
            question: exam && ui.tab === 'quiz' && ui.quiz ? `${ui.quiz.mistakes} ${ui.quiz.ids.length} ${ui.quiz.index}` : '',
            hidden: ui.hidden
        };
    }
    function showChange(el, was, flick) {
        const now = sceneNow();
        Motion.after(el, was, drawnScene, now, flick);
        drawnScene = now;
    }

    // The 6th subject isn't the same for everyone, so the page asks first and shows only yours. 'none' = not here, or none
    const SIXTH = TOPICS.filter(t => t.sixth);
    const sixthNow = () => { const s = appState.settings?.sixthSubject; return s === 'none' || SIXTH.some(t => t.id === s) ? s : ''; };

    const askSixthHtml = () => `
        <section class="card learn-pane learn-ask" aria-labelledby="learn-ask-title">
            <h3 class="learn-title" id="learn-ask-title">What's your 6th subject?</h3>
            <p class="learn-muted">It's the extra one you picked in Class 9. You can change this later.</p>
            <div class="learn-topics">${SIXTH.map(t => `
                <button type="button" class="card learn-topic" data-learn="sixth" data-id="${esc(t.id)}">${Motion.art(t.id)}
                    <span class="learn-topic-text"><strong>${esc(t.title)}</strong><span>${esc(t.about)}</span></span></button>`).join('')}</div>
            <div class="learn-row"><button type="button" class="btn secondary-btn" data-learn="sixth" data-id="none">Something else, or I don't have one</button></div>
        </section>`;

    const myTopics = () => [...SIXTH.filter(t => t.id === sixthNow()), ...TOPICS.filter(t => !t.sixth)];

    function homeHtml() {
        const sixth = sixthNow();
        if (SIXTH.length && (!sixth || ui.askSixth)) return askSixthHtml();
        const mine = myTopics(), weak = weakSpots(mine).slice(0, 3);
        return `<div class="learn-home">${carryHtml()}${planHtml()}
        <div class="learn-side">${dailyCardHtml()}${weak.length ? `<section class="card learn-pane learn-weak-home"><h3 class="learn-title">Weak spots</h3>
            <p class="learn-muted">You get these wrong the most. Get more right, and they leave this list.</p>${weakHtml(weak, true)}</section>` : ''}</div>
        <div class="learn-topics">${mine.map(t => {
            const done = t.units.filter(u => has(t, 'done', u.id)).length;
            return `
                <button type="button" class="card learn-topic" data-learn="topic" data-id="${esc(t.id)}">
                    ${Motion.art(t.id)}
                    <span class="learn-topic-text">
                        <strong>${esc(t.title)}</strong>
                        <span>${esc(t.about)}</span>
                        ${barHtml(done, t.units.length, `${unitWord(t)}s learned`)}
                        <small>${done} of ${plural(t.units.length, unitWord(t))} learned</small>
                    </span>
                </button>`;
        }).join('')}</div>
        ${SIXTH.length ? `<p class="learn-muted learn-my-sixth">${sixth === 'none' ? 'Your 6th subject isn\'t here yet.' : `Your 6th subject is ${esc(TOPICS.find(t => t.id === sixth).title)}.`} <button type="button" class="learn-link" data-learn="ask-sixth">Change it</button></p>` : ''}</div>`;
    }

    // ---------- Carry on ----------
    function savedPlace() {
        try {
            const p = JSON.parse(localStorage.getItem(LAST_KEY)), topic = p?.user === appState.user.email && myTopics().find(t => t.id === p.topic);
            const unit = topic && unitOf(topic, p.unit);
            return unit ? { ...p, topic, unit } : null;
        } catch (e) { return null; }
    }
    // The step you're on, or the next chapter once you've finished one
    function keepPlace(topic) {
        const { unit, step } = ui.lesson, { steps } = lessonOf(topic, unit);
        const next = step === steps.length && topic.units.slice(topic.units.indexOf(unitOf(topic, unit)) + 1).find(u => lessonOf(topic, u.id));
        const place = { user: appState.user.email, topic: topic.id, unit: next ? next.id : unit, step: next ? 0 : step, of: next ? lessonOf(topic, next.id).steps.length : steps.length };
        try {
            if (step === steps.length && !next) localStorage.removeItem(LAST_KEY);
            else localStorage.setItem(LAST_KEY, JSON.stringify(place));
        } catch (e) { /* it just won't be remembered */ }
    }
    function carryHtml() {
        const p = savedPlace();
        if (!p) return '';
        const deep = p.way === 'deep', word = deep ? 'part' : 'step';
        return `<button type="button" class="card learn-carry" data-learn="carry">
            <span><small>${p.step ? 'Carry on' : 'Next chapter'}${deep ? ', slowly' : ''}</small><strong>${esc(p.unit.title)}</strong><span>${esc(p.topic.title)}. ${p.step ? `${deep ? 'Part' : 'Step'} ${p.step + 1} of ${p.of}` : `${p.of} ${deep ? '' : 'short '}${word}s`}</span></span>
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></button>`;
    }

    // ---------- Your exam plan ----------
    // learn-plan.js decides the days. What you've done for an exam is kept as '<topic>:ready:<exam>~<chapter>', and the chapters
    // you picked yourself as '<topic>:in:<exam>~<chapter>'. A job is the same without the kind: '<topic>:<exam>~<chapter>',
    // with 'paper' as the chapter on the day before the exam.
    const Plan = window.LearnPlan;
    const dayNow = () => Plan.keyOf(new Date());
    const dayName = key => new Date(...key.split('-').map((n, i) => n - (i === 1))).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' });
    const inDays = n => (n === 0 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);

    // { exams: [{ exam, topic, parts, units, left, ready }], missing: subjects this page doesn't have, days }
    function examPlan() {
        const today = dayNow(), missing = [], taken = new Set(), exams = [], groups = [];
        upcomingExams().forEach(exam => {
            const sixth = SIXTH.find(t => t.id === sixthNow());
            const found = Plan.match(exam.subject, TOPICS) || (sixth && /\b(6th|sixth|skill)/i.test(exam.subject) ? { topic: sixth, parts: [] } : null);
            if (!found) { missing.push(exam.subject); return; }
            const { topic, parts } = found, start = `${topic.id}:in:${exam.id}~`, left = Plan.between(today, exam.date);
            const picked = topic.units.filter(u => progress()[start + u.id]), units = picked.length ? picked : Plan.chapters(topic, exam, parts);
            const isReady = id => has(topic, 'ready', `${exam.id}~${id}`), job = id => `${topic.id}:${exam.id}~${id}`;
            // If two exams have the same chapter, the first one gets it, and it comes back for the second
            const mine = units.filter(u => !taken.has(job(u.id).replace(exam.id, '')));
            mine.forEach(u => taken.add(job(u.id).replace(exam.id, '')));
            const weak = new Set(weakSpots([topic]).map(w => w.unit));
            exams.push({ exam, topic, parts, units, mine, left, ready: units.filter(u => isReady(u.id)).length });
            groups.push({ left, last: isReady('paper') ? '' : job('paper'), jobs: [...mine.filter(u => weak.has(u)), ...mine.filter(u => !weak.has(u))].filter(u => !isReady(u.id)).map(u => job(u.id)) });
        });
        // Today's list stays as it is until tomorrow, unless the exams or their chapters change
        const sign = JSON.stringify(exams.map(e => [e.exam.id, e.exam.date, e.mine.map(u => u.id)]));
        let kept = null;
        try { kept = JSON.parse(localStorage.getItem(TODAY_KEY)); } catch (e) { /* it gets made again */ }
        if (kept?.user !== appState.user.email || kept.day !== today || kept.sign !== sign) kept = null;
        const days = Plan.days(groups, kept?.jobs);
        if (!kept) {
            try { localStorage.setItem(TODAY_KEY, JSON.stringify({ user: appState.user.email, day: today, sign, jobs: days[0]?.jobs || [] })); } catch (e) { /* the list may change during the day */ }
        }
        return { exams, missing, days };
    }

    // 'maths:ex_1~4' -> what to show for it, or null if it's gone
    function jobOf(key, exams) {
        const at = key.indexOf(':'), id = key.slice(at + 1), [examId, unitId] = id.split('~');
        const plan = exams.find(e => e.exam.id === examId), unit = plan && unitOf(plan.topic, unitId);
        return unit || (plan && unitId === 'paper') ? { ...plan, id, unit, ready: has(plan.topic, 'ready', id) } : null;
    }

    function jobHtml(key, exams) {
        const job = jobOf(key, exams);
        if (!job) return '';
        const { topic, unit, exam, parts } = job, old = unit && studied(topic, unit.id);
        const title = unit ? unit.title : `Practice paper for ${examTitle(exam)}`;
        return `<li class="learn-job${job.ready ? ' ready' : ''}">
            <button type="button" class="learn-job-tick" role="checkbox" aria-checked="${job.ready}" aria-label="Done: ${esc(title)}" data-learn="job-done" data-topic="${esc(topic.id)}" data-id="${esc(job.id)}"></button>
            <button type="button" class="learn-job-go" data-learn="go" data-topic="${esc(topic.id)}" data-id="${esc(unit?.id || 'all')}" data-part="${esc(!unit && parts.length === 1 ? parts[0] : '')}" data-what="${!unit ? 'paper' : old ? 'quiz' : 'lesson'}">
                <strong>${esc(title)}</strong><span>${esc(topic.title)}. ${!unit ? 'Then fix your mistakes' : old ? 'Go over it with a quiz' : 'Learn it'}</span></button></li>`;
    }

    const foldHtml = (name, title, inside) => `<details class="learn-fold" data-keep="${name}" ${ui.kept[name] ? 'open' : ''}><summary>${title}</summary>${inside}</details>`;

    function planHtml() {
        const { exams, missing, days } = examPlan();
        const gone = missing.length ? `<p class="learn-muted">Not in the plan, because this page doesn't have ${missing.length > 1 ? 'them' : 'it'} yet: ${esc([...new Set(missing)].join(', '))}.</p>` : '';
        const card = inside => `<section class="card learn-pane learn-plan" aria-labelledby="learn-plan-title"><h3 class="learn-title" id="learn-plan-title">Your exam plan</h3>${inside}</section>`;
        if (!exams.length) {
            return card(`<p class="learn-muted">Add your exams and what's in them, and you'll see which chapter to do each day.</p>${gone}
                <div class="learn-row"><button type="button" class="btn ${missing.length ? 'secondary-btn' : 'primary-btn'}" data-learn="exams">${missing.length ? 'Open my exams' : 'Add my exams'}</button></div>`);
        }
        const now = exams.filter(e => e.left === 0), today = (days[0]?.jobs || []).filter(key => jobOf(key, exams)), left = today.filter(key => !jobOf(key, exams).ready).length;
        const next = days.slice(1).filter(d => d.jobs.length);
        const say = left > 4 ? 'That\'s a lot for one day. Start at the top and do what you can.'
            : left ? `${left === today.length ? 'Do' : 'Still to do:'} ${left === 1 ? 'this one' : `these ${left}`} today.`
                : today.length ? 'You\'ve done everything for today.' : next.length || days.length ? 'Nothing to do today.' : '';
        return card(`
            ${now.length ? `<p class="learn-note"><strong>Today: ${esc(now.map(e => examTitle(e.exam)).join(' and '))}.</strong> Good luck!</p>` : ''}
            ${say ? `<p class="learn-muted">${say}</p>` : ''}
            ${today.length ? `<ul class="learn-jobs">${today.map(key => jobHtml(key, exams)).join('')}</ul>` : ''}
            ${next.length ? foldHtml('days', 'The next days', next.slice(0, 14).map(d => `<h4>${d.day === 1 ? 'Tomorrow' : dayName(Plan.later(dayNow(), d.day))}</h4><ul class="learn-jobs">${d.jobs.map(key => jobHtml(key, exams)).join('')}</ul>`).join('')) : ''}
            ${foldHtml('exams', `Your ${plural(exams.length, 'exam')}`, exams.map(examRowHtml).join(''))}${gone}`);
    }

    function examRowHtml({ exam, topic, units, left, ready }) {
        const editing = ui.planEdit === exam.id;
        return `<section class="learn-exam"><div class="learn-exam-head"><div><strong>${esc(examTitle(exam))}</strong><span>${inDays(left)}, ${ready} of ${plural(units.length, unitWord(topic))} ready</span></div>
            <button type="button" class="btn ghost-btn btn-sm" data-learn="plan-edit" data-id="${esc(exam.id)}" aria-expanded="${editing}">${editing ? 'Close' : 'Change the chapters'}</button></div>
            ${barHtml(ready, units.length, 'Ready for the exam')}
            ${editing ? `<fieldset class="learn-ticks learn-exam-units"><legend>What's in this exam?</legend>${topic.units.map((u, i) => `${partAt(topic.units, i) ? `<span class="learn-part">${esc(partAt(topic.units, i))}</span>` : ''}
                <label><input type="checkbox" data-plan-unit="${esc(u.id)}" data-exam="${esc(exam.id)}" ${units.includes(u) ? 'checked' : ''}><span>${esc(u.title)}</span></label>`).join('')}</fieldset>` : ''}</section>`;
    }

    function pickChapter(box) {
        const { exam, topic, units } = examPlan().exams.find(e => e.exam.id === box.dataset.exam), ids = new Set(units.map(u => u.id));
        if (box.checked) ids.add(box.dataset.planUnit);
        else ids.delete(box.dataset.planUnit);
        if (!ids.size) {
            box.checked = true;
            showToast('An exam needs at least one chapter.');
            return;
        }
        topic.units.forEach(u => mark(topic, 'in', `${exam.id}~${u.id}`, ids.has(u.id)));
        draw(`[data-plan-unit="${box.dataset.planUnit}"]`);
    }

    // You've finished a chapter: that's done for the next exam it's in, and for any other exam soon after it
    function chapterReady(topic, unitId) {
        const mine = examPlan().exams.filter(e => e.topic === topic && e.units.some(u => u.id === unitId));
        mine.filter(e => e.exam.date <= Plan.later(mine[0].exam.date, 14)).forEach(e => mark(topic, 'ready', `${e.exam.id}~${unitId}`, true));
        // What was kept for exams you've removed isn't needed any more
        const exams = new Set((appState.exams || []).map(e => e.id));
        Object.keys(progress()).forEach(key => {
            const exam = key.match(/^[^:]+:(?:in|ready):([^~]+)~/)?.[1];
            if (exam && !exams.has(exam)) put(key);
        });
    }

    // ---------- Daily 5 ----------
    // { user, day, list: [{ topic, id }], at, right: [1, 0, ...] }. Days you finished are kept as 'daily:day:2027-01-01'
    const DAILY = { id: 'daily' }, FIVE = 5, DAYS_KEPT = 120;
    function savedDaily() {
        try {
            const d = JSON.parse(localStorage.getItem(DAILY_KEY));
            return d?.user === appState.user.email && d.day === dayNow() && d.list?.length ? d : null;
        } catch (e) { return null; }
    }
    function keepDaily() {
        try { localStorage.setItem(DAILY_KEY, JSON.stringify(ui.daily)); } catch (e) { /* a reload starts them again */ }
    }
    function daysInARow() {
        let day = dayNow(), n = 0;
        if (!has(DAILY, 'day', day)) day = Plan.later(day, -1); // you still have all of today
        for (; has(DAILY, 'day', day); day = Plan.later(day, -1)) n++;
        return n < 2 ? '' : `${n}${n >= DAYS_KEPT ? '+' : ''} days in a row.`;
    }

    function dailyCardHtml() {
        const d = savedDaily(), done = has(DAILY, 'day', dayNow());
        return `<section class="card learn-pane learn-daily" aria-labelledby="learn-daily-title"><h3 class="learn-title" id="learn-daily-title">Daily 5</h3>
            <p class="learn-muted">${done ? `Done for today${d ? `: ${d.right.filter(Boolean).length} out of ${d.list.length}` : ''}. New ones come tomorrow.` : `Five quick questions, mostly ones you got wrong before.`}</p>
            ${done ? '' : `<div class="learn-row"><button type="button" class="btn primary-btn" data-learn="daily">${d?.at ? `Carry on with question ${d.at + 1}` : 'Start'}</button></div>`}
            ${daysInARow() ? `<p class="learn-run">${daysInARow()}</p>` : ''}</section>`;
    }

    // Takes one from each list in turn
    function inTurn(lists) {
        const piles = lists.map(list => list.slice()), out = [];
        while (piles.some(p => p.length)) piles.forEach(p => { if (p.length) out.push(p.shift()); });
        return out;
    }

    // At most three subjects, so there isn't too much to load: first those with mistakes, then those in today's plan
    function dailyTopics() {
        const keys = Object.keys(progress()), mine = myTopics(), having = start => shuffle(mine.filter(t => keys.some(k => k.startsWith(t.id + start))));
        const { days, exams } = examPlan(), begun = having(':');
        return [...new Set([...having(':wrong:').slice(0, 2), ...(days[0]?.jobs || []).map(key => jobOf(key, exams)?.topic).filter(Boolean), ...(begun.length ? begun : shuffle(mine))])].slice(0, 3);
    }

    function pickDaily(topics) {
        const from = (topic, ids) => ids.map(id => ({ topic: topic.id, id }));
        const old = inTurn(topics.map(t => from(t, shuffle(mistakes(t)).map(questionId)))).slice(0, FIVE - 1);
        const others = inTurn(shuffle(topics).map(t => {
            const some = t.units.filter(u => studied(t, u.id)), units = (some.length ? some : t.units).map(u => u.id);
            const pool = t.questions.filter(q => !q.paperOnly && units.includes(q.unit) && !has(t, 'wrong', questionId(q)));
            return from(t, [...(t.maker ? t.maker.fresh(units, 2) : []), ...leastSeen(pool, FIVE).map(questionId)]);
        }));
        return shuffle([...old, ...others.slice(0, FIVE - old.length)]);
    }

    async function startDaily() {
        const waiting = ui.daily = { at: 0 }, kept = savedDaily();
        ui.topic = null;
        draw();
        const topics = kept ? TOPICS.filter(t => kept.list.some(q => q.topic === t.id)) : dailyTopics();
        await Promise.all(topics.map(load));
        if (ui.daily !== waiting) return; // you've gone back
        const ready = topics.filter(t => t.state === 'ready');
        ui.daily = ready.length < (kept ? topics.length : 1) ? { at: 0, failed: true }
            : kept || { user: appState.user.email, day: dayNow(), list: pickDaily(ready), at: 0, right: [] };
        showDaily();
    }

    // Each question is a quiz of its own, so answering works the same as in Exam prep
    function showDaily(focus) {
        const d = ui.daily;
        while (d.list?.[d.at] && !questionOf(TOPICS.find(t => t.id === d.list[d.at].topic), d.list[d.at].id)) d.list.splice(d.at, 1); // it's been taken out since
        const now = d.list?.[d.at];
        ui.topic = now?.topic || null;
        ui.unit = 'all';
        ui.part = '';
        ui.quiz = now ? { daily: true, mistakes: false, ids: [now.id], index: 0, score: 0, picked: -1 } : null;
        draw(focus);
    }

    function nextDaily() {
        const d = ui.daily;
        sawQuestion(d.list[d.at].id);
        d.right.push(ui.quiz.score);
        d.at++;
        if (d.at === d.list.length) {
            mark(DAILY, 'day', d.day, true);
            const oldest = `daily:day:${Plan.later(d.day, -DAYS_KEPT)}`;
            Object.keys(progress()).filter(k => k.startsWith('daily:day:') && k < oldest).forEach(k => put(k));
        }
        keepDaily();
        showDaily('[data-typed], .learn-option, .learn-finish ~ .learn-row .btn');
        showPaneStart();
        if (d.at === d.list.length) Motion.cheer(root().querySelector('.learn-finish'));
    }

    function leaveDaily() {
        ui.daily = ui.quiz = null;
    }

    function dailyHtml(topic) {
        const d = ui.daily;
        const page = inside => `<div class="learn-head">${backHtml()}<div class="learn-head-text"><h3>Daily 5</h3><p>Five quick questions, mostly ones you got wrong before.</p></div></div><div class="card learn-pane" ${d.list ? '' : 'role="status"'}>${inside}</div>`;
        if (d.failed) return page('<p>The questions didn\'t load. Check your internet and try again.</p><div class="learn-row"><button type="button" class="btn primary-btn" data-learn="daily">Try again</button></div>');
        if (!d.list) return page(openingHtml);
        if (topic) return page(`${topic.handsOn && !hasPen() ? penHtml() : ''}${questionHtml(topic, { at: d.at, of: d.list.length, daily: true })}`);
        const score = d.right.filter(Boolean).length;
        return page(`<h3 class="learn-title learn-finish">${score} out of ${d.list.length}</h3>
            <p class="learn-muted">${daysInARow()} ${score === d.list.length ? 'All correct.' : 'The ones you missed come back another day.'} New ones come tomorrow.</p>
            <ul class="learn-done-list">${d.list.map((item, i) => {
                const t = TOPICS.find(x => x.id === item.topic), q = questionOf(t, item.id), unit = q && unitOf(t, q.unit);
                return !q ? '' : `<li class="${d.right[i] ? 'right' : 'wrong'}"><b aria-label="${d.right[i] ? 'Right' : 'Wrong'}">${d.right[i] ? '✓' : '✗'}</b><div><strong>${rich(q.q)}</strong><span>${esc(t.title)}${unit ? `. ${esc(unit.title)}` : ''}</span></div>${d.right[i] || !unit ? '' : goButton(t, unit, 'lesson', 'Learn it again')}</li>`;
            }).join('')}</ul>
            <div class="learn-row"><button type="button" class="btn primary-btn" data-learn="home">Done</button></div>`);
    }

    function topicHtml(topic) {
        const way = wayOf(topic), lesson = way !== 'exam';
        // A fixed paper covers every unit, and once a paper has started there's nothing to pick
        const wide = !lesson && ui.tab === 'paper' && (!topic.paper.make || ui.paper?.topic === topic.id);
        const parts = partsOf(topic), units = [{ id: 'all', short: ui.part ? `All of ${ui.part}` : `All ${unitWord(topic)}s` }, ...unitsNow(topic)];
        if (!tabsOf(topic).some(([id]) => id === ui.tab)) ui.tab = 'notes'; // the last subject had a tab this one doesn't
        const pane = lesson ? lessonHtml(topic) : { notes: notesHtml, cards: cardsHtml, quiz: quizHtml, slips: slipsHtml, written: writtenHtml, paper: paperHtml }[ui.tab](topic);
        const pen = topic.handsOn && !hasPen() && (lesson || !['notes', 'cards'].includes(ui.tab)) ? penHtml() : '';
        return `
            <div class="learn-head">
                ${backHtml()}
                <div class="learn-head-text"><h3>${esc(topic.title)}</h3><p>${esc(topic.about)}</p></div>
                <button type="button" class="btn secondary-btn btn-sm" data-learn="share">Share to a class</button>
            </div>
            ${hasLessons(topic) ? `<div class="learn-ways${topic.deep ? ' three' : ''}" role="group" aria-label="How to study">${[
                ['lesson', 'Learn it', topic.deep ? 'The main ideas, with pictures' : 'Slowly, with pictures'],
                ...(topic.deep ? [['deep', 'Learn deeply', 'Every point, slowly']] : []),
                ['exam', 'Exam prep', 'Key points and practice']
            ].map(([id, name, about]) => `<button type="button" class="learn-way${way === id ? ' active' : ''}" aria-pressed="${way === id}" data-learn="way" data-id="${id}"><strong>${name}</strong><span>${about}</span>${WAY_ART[id]}</button>`).join('')}</div>` : ''}
            ${parts.length && !(wide && ui.paper?.topic === topic.id) ? `<div class="learn-row learn-modes learn-pick-part" role="group" aria-label="Part of ${esc(topic.title)}">${['', ...parts].map(p =>
                `<button type="button" class="learn-mode${ui.part === p ? ' active' : ''}" aria-pressed="${ui.part === p}" data-learn="part" data-id="${esc(p)}">${esc(p || 'Everything')}</button>`).join('')}</div>` : ''}
            ${lesson ? '' : `<div class="cls-tabs learn-tabs">${tabsOf(topic).map(([id, label]) =>
                `<button type="button" class="cls-tab${id === ui.tab ? ' active' : ''}" aria-pressed="${id === ui.tab}" data-learn="tab" data-id="${id}">${label}</button>`).join('')}</div>`}
            <div class="learn-layout${wide ? ' no-units' : ''}">
                ${wide ? '' : `<nav class="card learn-units" aria-label="${unitWord(topic)}s">${units.map((u, i) => {
                    const done = u.id !== 'all' && (way === 'deep' ? deepDone(topic, u.id) === topic.deep[u.id] : lesson ? lessonDone(topic, u.id) : has(topic, 'done', u.id));
                    return `${partAt(units, i) ? `<span class="learn-part">${esc(partAt(units, i))}</span>` : ''}<button type="button" class="learn-unit${u.id === ui.unit ? ' active' : ''}" aria-pressed="${u.id === ui.unit}" data-learn="unit" data-id="${esc(u.id)}">
                        <span>${esc(u.short)}</span>${done ? '<small class="learn-tick" aria-label="learned">✓</small>' : u.marks ? `<small>${plural(u.marks, 'mark')}</small>` : ''}</button>`;
                }).join('')}</nav>`}
                <div class="card learn-pane">${pen}${pane}</div>
            </div>`;
    }

    // ---------- Lessons ----------
    function lessonHtml(topic) {
        const unit = unitOf(topic, ui.unit);
        if (wayOf(topic) === 'deep') return !unit ? deepHomeHtml(topic) : deepHtml(topic, unit);
        if (unit && knowing(topic)) return knowHtml(topic, unit);
        return !unit ? lessonHomeHtml(topic) : lessonOf(topic, unit.id) ? !topic.films ? stepHtml(topic, unit) : viewsHtml(unit) + (ui.view === 'video' ? filmHtml(topic, unit) : stepHtml(topic, unit)) : `
            <h3 class="learn-title">${esc(unit.title)}</h3>
            <p class="learn-muted">There's no lesson for this one yet, but Exam prep has its notes and questions.</p>
            <div class="learn-row"><button type="button" class="btn primary-btn" data-learn="way" data-id="exam">Open Exam prep</button></div>`;
    }

    // ---------- Lessons as videos ----------
    const lasts = seconds => `${Math.max(1, Math.round(seconds / 60))} min`;
    const viewsHtml = unit => `
        <div class="learn-views" role="group" aria-label="How to go through it">
            <h3 class="learn-title">${esc(unit.title)}</h3>
            ${[['video', 'Watch'], ['steps', 'Step by step']].map(([id, name]) => `<button type="button" class="learn-mode${ui.view === id ? ' active' : ''}" aria-pressed="${ui.view === id}" data-learn="view" data-id="${id}">${name}</button>`).join('')}
        </div>`;

    const filmHtml = (topic, unit) => `
        <div class="learn-watch">
            <div id="learn-film"></div>
            <div class="learn-parts" role="group" aria-label="Parts of the video">${window.LearnVideo.scenes(lessonOf(topic, unit.id)).map((name, i) =>
                `<button type="button" data-learn="film-part" data-id="${i}"><span>${i + 1}</span>${rich(name)}</button>`).join('')}</div>
        </div>`;

    function setView(view) {
        ui.view = view;
        try { localStorage.setItem(VIEW_KEY, view); } catch (e) { /* it just won't be remembered */ }
    }

    function mountFilm(topic) {
        const el = document.getElementById('learn-film');
        if (!topic || !el) return;
        const unit = unitOf(topic, ui.unit), next = topic.units.slice(topic.units.indexOf(unit) + 1).find(u => lessonOf(topic, u.id));
        if (ui.film?.unit !== unit.id) ui.film = { unit: unit.id, at: 0 };
        const parts = [...root().querySelectorAll('.learn-parts button')];
        const light = at => parts.forEach((b, i) => b.classList.toggle('active', i === at));
        light(ui.film.at);
        player = window.LearnVideo.mount(el, {
            title: unit.title,
            part: unit.part || topic.title,
            lang: topic.lang,
            voice: unit.voice && `learn/voice/${unit.id}`, // it has recordings
            lesson: lessonOf(topic, unit.id),
            at: ui.film.at,
            next: next?.title,
            onScene(at) { ui.film.at = at; light(at); },
            onEnd() {
                ui.film.at = 0;
                mark(topic, 'seen', unit.id, true);
                chapterReady(topic, unit.id);
                drawnFrom = drawnOf(); // the page already shows this, so saving needn't redraw it
            },
            onSteps() { setView('steps'); draw(); toTop(); },
            onNext() { openUnit(next.id); }
        });
    }

    function lessonHomeHtml(topic) {
        return `
            <h3 class="learn-title">${topic.films ? 'Watch, then try it yourself' : 'Understand it first'}</h3>
            <p class="learn-muted">${topic.films ? 'Each chapter is a video that explains one small idea at a time. You can also do it step by step.' : 'One small idea at a time, with something to try and a quick check. No marks, no clock.'}</p>
            ${partGroups(topic).map(([part, units]) => `${part ? `<h4 class="learn-part-name">${esc(part)}</h4>` : ''}<div class="learn-lessons">${units.map(u => {
                const total = lessonOf(topic, u.id).steps.length, done = stepsDone(topic, u.id), i = topic.units.indexOf(u);
                if (!topic.films) return `<button type="button" class="learn-lesson" data-learn="unit" data-id="${esc(u.id)}">
                    <strong>${esc(u.title)}</strong>
                    ${barHtml(done, total, 'Steps done')}
                    <span>${done === total ? 'Finished. Go through it again' : done ? `${done} of ${total} steps done. Carry on` : `${total} short steps. Start`}</span>
                </button>`;
                return `<button type="button" class="learn-lesson film" data-learn="unit" data-id="${esc(u.id)}" style="--hue:${(215 + i * 47) % 360}">
                    <span class="learn-thumb" aria-hidden="true">${window.LearnVideo.cover(u.title, lessonOf(topic, u.id))}<i>${lasts(window.LearnVideo.seconds(lessonOf(topic, u.id)))}</i><svg class="learn-thumb-play" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg></span>
                    <span class="learn-film-text"><strong>${esc(u.title)}</strong>
                    ${barHtml(done, total, 'Steps done')}
                    <span>${[has(topic, 'seen', u.id) ? 'Watched ✓' : '', done === total ? 'All steps done ✓' : `${done} of ${total} steps done`].filter(Boolean).join(' · ')}</span></span>
                </button>`;
            }).join('')}</div>`).join('')}`;
    }

    // The chapters with a lesson, under the name of their part: [['Physics', [units]], ...]
    function partGroups(topic) {
        const groups = [];
        unitsNow(topic).filter(u => lessonOf(topic, u.id)).forEach(u => {
            if (!groups.length || groups[groups.length - 1][0] !== (u.part || '')) groups.push([u.part || '', []]);
            groups[groups.length - 1][1].push(u);
        });
        return groups;
    }

    // Opens at the first step you haven't finished, or at the start once you've done them all
    function lessonPlace(topic, unit) {
        if (ui.lesson?.unit !== unit.id) {
            const { steps } = lessonOf(topic, unit.id), first = steps.findIndex(s => !has(topic, 'step', stepId(unit.id, s)));
            ui.lesson = { unit: unit.id, step: ui.carry < steps.length ? ui.carry : Math.max(0, first) };
            ui.carry = undefined;
        }
        return ui.lesson.step;
    }

    const saysHtml = lines => lines.map((line, i) => `<p style="--i:${i}">${bold(line)}</p>`).join('');

    function stepHtml(topic, unit) {
        const { steps, recap } = lessonOf(topic, unit.id);
        const at = lessonPlace(topic, unit);
        const step = steps[at];
        const back = at ? '<button type="button" class="btn ghost-btn" data-learn="step-back">Back</button>' : '';
        if (!step) {
            const next = topic.units.slice(topic.units.indexOf(unit) + 1).find(u => lessonOf(topic, u.id));
            return `<div class="learn-step ${ui.move}" id="learn-finished">
                <h3 class="learn-title learn-step-title" tabindex="-1">You've finished ${esc(unit.title)}</h3>
                <p class="learn-muted">Read these once more. If one feels unclear, go back to its step.</p>
                <ul class="learn-points">${recap.map(line => `<li>${bold(line)}</li>`).join('')}</ul>
                <div class="learn-row learn-row-end">
                    <button type="button" class="btn primary-btn" data-learn="lesson-quiz">Try the exam quiz</button>
                    ${next ? `<button type="button" class="btn secondary-btn" data-learn="unit" data-id="${esc(next.id)}">Next: ${esc(next.title)}</button>` : ''}
                    <button type="button" class="btn ghost-btn" data-learn="step-first">Start again</button>
                </div></div>`;
        }
        return `<div class="learn-step ${ui.move}">
            <p class="learn-muted learn-step-top"><span>Step ${at + 1} of ${steps.length}</span>${knowable(topic, unit.id).length > 1 ? '<button type="button" class="learn-link" data-learn="know">Skip what I know</button>' : ''}</p>
            <div class="learn-stops" role="group" aria-label="Steps">${steps.map((s, i) => {
                const done = has(topic, 'step', stepId(unit.id, s));
                return `<button type="button" class="${done ? 'done' : ''}${i === at ? ' active' : ''}" data-learn="step-go" data-id="${i}" ${i === at ? 'aria-current="step"' : ''} aria-label="Step ${i + 1}: ${plain(s.title)}${done ? ', done' : ''}" title="${plain(s.title)}"><span></span></button>`;
            }).join('')}</div>
            <h3 class="learn-title learn-step-title" tabindex="-1">${esc(step.title)}</h3>
            <div class="learn-say">${saysHtml(step.say)}</div>
            ${step.see ? '<div id="learn-see"></div>' : ''}
            <section class="learn-check" id="learn-check" aria-label="Quick check"></section>
            <section class="learn-tutor" id="learn-tutor" aria-label="Ask about this step"></section>
            <div class="learn-row learn-row-end learn-step-nav">${back}<span class="learn-keys-tip">Keys: 1 to 4 to answer, ← → to move</span>
                <button type="button" class="btn secondary-btn" id="learn-step-next" data-learn="step-next">${at === steps.length - 1 ? 'Finish' : 'Next'}</button></div></div>`;
    }

    // The picture and the question are drawn apart, so answering doesn't restart the picture
    function mountStep(topic) {
        const see = document.getElementById('learn-see'), check = document.getElementById('learn-check');
        if (ui.move === 'next') window.LearnVisuals.celebrate(document.getElementById('learn-finished'), 60);
        const slip = document.getElementById('learn-slip');
        if (slip) window.LearnVisuals.mount(slip, { kind: 'slip', kinds: topic.slipKinds, items: ui.unit === 'all' ? shuffle(topic.slips).slice(0, MIXED_SLIPS) : inUnit(topic.slips, ui.unit) });
        if (topic && ui.lesson && wayOf(topic) === 'lesson' && (check || document.getElementById('learn-finished'))) keepPlace(topic);
        if (topic && document.getElementById('learn-know')) drawKnow(topic);
        if (topic && ui.deep && wayOf(topic) === 'deep' && ui.unit !== 'all') mountDeep(topic);
        if (!topic || !check) return;
        const lesson = lessonOf(topic, ui.lesson.unit), step = lesson.steps[ui.lesson.step];
        drawTutor(topic, unitOf(topic, ui.lesson.unit), step);
        if (see) window.LearnVisuals.mount(see, step.see.kind === 'toon' ? { cast: lesson.cast, ...step.see } : topic.handsOn && step.see.kind === 'worked' ? { hands: true, ...step.see } : step.see);
        if (step.ask) {
            drawCheck(step.ask, []);
            return;
        }
        check.remove(); // finding the slip is the check
        document.getElementById('learn-step-next').classList.replace('secondary-btn', 'primary-btn');
    }

    // tried: the options picked so far. You can try again until you get it
    function drawCheck(ask, tried) {
        const box = document.getElementById('learn-check');
        if (ask.typed) {
            drawTypedCheck(box, ask, { tries: [] });
            return;
        }
        const right = tried.includes(ask.answer);
        box.innerHTML = `
            <h4>Quick check</h4>
            <p class="learn-q">${rich(ask.q)}</p>
            <div class="learn-options">${ask.options.map((option, i) => {
                const state = !tried.includes(i) ? '' : (i === ask.answer ? ' right' : ' wrong') + (i === tried[tried.length - 1] ? '' : ' old');
                return `<button type="button" class="learn-option${state}" data-check="${i}" ${right || state ? 'disabled' : ''}>
                    <span class="learn-letter">${'abcdef'[i]}</span><span>${rich(option)}</span>${state ? `<span class="learn-verdict">${i === ask.answer ? '✓ Yes' : '✗ Not this one'}</span>` : ''}</button>`;
            }).join('')}</div>
            <div role="status">${right ? `<p class="learn-note"><strong>That's it.</strong> ${rich(ask.why)}</p>`
                : tried.length ? `<p class="learn-note"><strong>Think about this:</strong> ${rich(ask.hint)} Then try again.</p>` : ''}</div>`;
        const next = document.getElementById('learn-step-next');
        next.classList.toggle('primary-btn', right);
        next.classList.toggle('secondary-btn', !right);
        box.onclick = e => {
            const option = e.target.closest('[data-check]');
            if (!option || option.disabled) return;
            const now = [...tried, Number(option.dataset.check)];
            drawCheck(ask, now);
            if (now.includes(ask.answer)) window.LearnVisuals.celebrate(box);
            (now.includes(ask.answer) ? next : box.querySelector('.learn-option:not(:disabled)')).focus({ preventScroll: true });
        };
    }

    // A question you type the answer to. state: { tries: [{ text, right, say }], done, unread, draft }
    function typedCheckHtml(ask, state) {
        const last = state.tries[state.tries.length - 1];
        return `<p class="learn-q">${rich(ask.q)}</p>${last || state.done ? '' : onPaper}
            ${triedHtml(state.tries)}
            ${state.done ? '' : typeHtml(state.draft)}
            <div role="status">${state.unread ? `<p class="learn-note">${rich(state.unread)}</p>`
                : state.done ? `<p class="learn-note"><strong>${last?.right ? 'That\'s it.' : `It's ${rich(shownAnswer(ask))}.`}</strong> ${rich([last?.right && last.say, ask.why].filter(Boolean).join(' '))}</p>`
                    : last ? `<p class="learn-note"><strong>Not quite.</strong> ${rich(last.say || ask.hint)}${last.say && ask.hint && state.tries.length > 1 ? ` ${rich(ask.hint)}` : ''} Fix that line on your paper, then try again.</p>` : ''}</div>`;
    }

    // After two wrong tries you can ask for the answer
    function drawTypedCheck(box, ask, state) {
        box.innerHTML = `
            <h4>Quick check</h4>
            ${typedCheckHtml(ask, state)}
            ${!state.done && state.tries.length > 1 ? '<div class="learn-row"><button type="button" class="btn ghost-btn btn-sm" data-show>Show me the answer</button></div>' : ''}`;
        const next = document.getElementById('learn-step-next');
        next.classList.toggle('primary-btn', !!state.done);
        next.classList.toggle('secondary-btn', !state.done);
        box.onclick = e => {
            if (e.target.closest('[data-show]')) {
                drawTypedCheck(box, ask, { ...state, done: true });
                next.focus({ preventScroll: true });
            }
        };
        box.onsubmit = e => {
            e.preventDefault();
            e.stopPropagation(); // onSubmit is for the quiz
            const text = box.querySelector('input').value.trim();
            if (!text) return;
            const r = window.LearnCheck.answer(ask, text);
            drawTypedCheck(box, ask, r.unread ? { ...state, unread: r.say, draft: text } : { tries: [...state.tries, { text, ...r }], done: r.right });
            if (r.right) window.LearnVisuals.celebrate(box);
            (r.right ? next : box.querySelector('input')).focus({ preventScroll: true });
        };
    }
    const shownAnswer = q => q.answer.replace('~', '').split(/(?<=[a-z])\//i)[0]; // only the first of the words it takes

    // ---------- Skip what I know ----------
    // Only the quick checks of a chapter, one try each. A right answer ticks its step off, so what's left is what you need to learn
    // ui.know: { topic, unit, list: [step numbers], got: [true, false, ...], at, said }
    const knowing = topic => ui.know?.topic === topic.id && ui.know.unit === ui.unit;
    const knowable = (topic, unitId) => lessonOf(topic, unitId).steps.map((s, i) => i)
        .filter(i => { const s = lessonOf(topic, unitId).steps[i]; return s.ask && !has(topic, 'step', stepId(unitId, s)) && !/\bin the (\S+ )?picture\b/i.test(s.ask.q); });

    function startKnow(topic) {
        ui.know = { topic: topic.id, unit: ui.unit, list: knowable(topic, ui.unit), got: [], at: 0, said: null };
        ui.move = 'next';
        draw('[data-know], [data-typed]');
        showPaneStart();
    }

    function knowHtml(topic, unit) {
        const k = ui.know, { steps } = lessonOf(topic, unit.id);
        if (k.at < k.list.length) {
            return `<div class="learn-step ${ui.move}">
                <p class="learn-muted learn-step-top"><span>Question ${k.at + 1} of ${k.list.length}</span><button type="button" class="learn-link" data-learn="know-stop">Back to the lesson</button></p>
                ${barHtml(k.at + 1, k.list.length, 'Questions', ui.move ? k.at : undefined)}
                <section class="learn-check" id="learn-know" aria-label="What you know"></section>
                <div class="learn-row learn-row-end learn-step-nav"><span class="learn-keys-tip">Keys: 1 to 4 to answer, Enter for the next one</span>
                    <button type="button" class="btn secondary-btn" id="learn-step-next" data-learn="know-next">I don't know</button></div></div>`;
        }
        const right = k.got.filter(Boolean).length, left = steps.map((s, i) => i).filter(i => !has(topic, 'step', stepId(unit.id, steps[i])));
        return `<div class="learn-step ${ui.move}">
            <h3 class="learn-title learn-step-title" tabindex="-1">You knew ${right} of ${k.list.length}</h3>
            <p class="learn-muted">${left.length ? `${right ? 'Those steps are ticked off. ' : ''}${left.length === 1 ? 'This is the one' : `These ${left.length} are the ones`} to learn now.` : 'You know the whole chapter. Try it with exam questions.'}</p>
            ${left.length ? `<div class="learn-left">${left.map(i => `<button type="button" class="learn-unit" data-learn="step-go" data-id="${i}"><span>${rich(steps[i].title)}</span></button>`).join('')}</div>` : ''}
            <div class="learn-row learn-row-end">${left.length ? `<button type="button" class="btn primary-btn" data-learn="step-go" data-id="${left[0]}">Start with the first</button>` : '<button type="button" class="btn primary-btn" data-learn="lesson-quiz">Try the exam quiz</button>'}</div></div>`;
    }

    function drawKnow(topic) {
        const k = ui.know, box = document.getElementById('learn-know'), next = document.getElementById('learn-step-next');
        const step = lessonOf(topic, k.unit).steps[k.list[k.at]], { ask } = step, answered = k.got.length > k.at, right = k.got[k.at];
        box.innerHTML = `<h4>${rich(ask.q)}</h4>
            ${ask.typed ? answered ? k.said ? triedHtml([{ text: k.said, right }]) : '' : onPaper + typeHtml()
                : `<div class="learn-options">${ask.options.map((option, i) => {
                    const state = !answered ? '' : i === ask.answer ? ' right' : i === k.said ? ' wrong' : '';
                    return `<button type="button" class="learn-option${state}" data-know="${i}" ${answered ? 'disabled' : ''}><span class="learn-letter">${'abcdef'[i]}</span><span>${rich(option)}</span>${state ? `<span class="learn-verdict">${i === ask.answer ? '✓ Yes' : '✗ Not this one'}</span>` : ''}</button>`;
                }).join('')}</div>`}
            <div role="status">${answered ? `<p class="learn-note"><strong>${right ? 'That\'s it.' : ask.typed ? `It's ${rich(shownAnswer(ask))}.` : 'You\'ll learn this one.'}</strong> ${rich(ask.why || '')}</p>` : ''}</div>`;
        next.textContent = !answered ? 'I don\'t know' : k.at === k.list.length - 1 ? 'See what\'s left' : 'Next';
        next.classList.toggle('primary-btn', answered);
        next.classList.toggle('secondary-btn', !answered);
        const answer = (said, ok) => {
            k.said = said;
            k.got[k.at] = ok;
            if (ok) {
                mark(topic, 'step', stepId(k.unit, step), true);
                window.LearnVisuals.celebrate(box);
                if (lessonDone(topic, k.unit)) finishLesson(topic, k.unit);
            }
            drawnFrom = drawnOf(); // the page already shows this, so saving needn't redraw it
            drawKnow(topic);
            next.focus({ preventScroll: true });
        };
        box.onclick = e => {
            const option = e.target.closest('[data-know]');
            if (option && !option.disabled) answer(Number(option.dataset.know), Number(option.dataset.know) === ask.answer);
        };
        box.onsubmit = e => {
            e.preventDefault();
            e.stopPropagation(); // onSubmit is for the quiz
            const text = box.querySelector('input').value.trim(), r = text && window.LearnCheck.answer(ask, text);
            if (!r) return;
            if (r.unread) box.querySelector('[role="status"]').innerHTML = `<p class="learn-note">${rich(r.say)}</p>`;
            else answer(text, r.right);
        };
    }

    function nextKnow(topic) {
        const k = ui.know;
        if (k.got.length === k.at) { // "I don't know": show the answer first
            k.got.push(false);
            k.said = null;
            drawKnow(topic);
            document.getElementById('learn-step-next').focus({ preventScroll: true });
            return;
        }
        k.at++;
        k.said = null;
        ui.move = 'next';
        draw(k.at === k.list.length ? '.learn-step-title' : '[data-know], [data-typed]');
        showPaneStart();
    }

    function finishLesson(topic, unitId) {
        mark(topic, 'through', unitId, true);
        chapterReady(topic, unitId);
    }

    // ---------- Learn deeply ----------
    // Every point of a chapter, one small bit at a time, at your own speed. The parts are in <deepIn>/<chapter>.js and load
    // when you open the chapter; learn-data.js says how many each has (deep: { '5': 17 }). A part:
    //   { title, see: a picture, or the number of a Learn it step to borrow its picture, read: [bits], tell: [what to explain, [points]] }
    // A bit is a paragraph, or one of
    //   ['Think', question, answer]             you think first, then see it
    //   ['Example', text], ['Careful', text]    ['List', text, item, item, ...]   ['Order', text, step, step, ...]
    //   ['Words', [word, meaning], ...]         ['Table', [headings], [row], ...] ['Equation', equation, what it says]
    //   ['Lab', name, what you do, what you see, what it tells you]
    //   ['Check', question, [options], which is right, why]
    // and for Maths
    //   ['Worked', question, [line, why], ...] and ['Proof', what to prove, [line, why], ...]   one line at a time
    //   ['Sum', question, answer, hint, why, slips]   you type the answer (learn/maths/check.js reads it, and says what slips are)
    //   ['Do', name, what you do, what you see, what it tells you]   a Lab without the lab
    // Progress: 'deep' is a part you finished. 'gap' is a point you left out when you explained it, '<part>~<point>'.
    const deepId = (unitId, part) => `${unitId}-${idOf(part.title)}`;
    const deepDone = (topic, unitId) => Math.min(topic.deep[unitId] || 0, Object.keys(progress()).filter(k => k.startsWith(`${topic.id}:deep:${unitId}-`)).length);
    const gapId = (unitId, part, point) => `${deepId(unitId, part)}~${idOf(point)}`;
    const gapsOf = (topic, unitId) => topic.deeper[unitId].flatMap(part => part.tell[1].filter(p => has(topic, 'gap', gapId(unitId, part, p))).map(point => ({ part, point })));
    const plainBit = bit => (typeof bit === 'string' ? bit : bit.slice(1, bit[0] === 'Sum' ? 5 : undefined).flat(2).filter(x => typeof x === 'string').join('. '));

    function deepHomeHtml(topic) {
        return `<h3 class="learn-title">Know all of it</h3>
            <p class="learn-muted">Every point in the chapter, one small bit at a time. You go on when you're ready, and after each part you explain it back. Take a chapter over a few days.</p>
            ${partGroups(topic).map(([part, units]) => `${part ? `<h4 class="learn-part-name">${esc(part)}</h4>` : ''}<div class="learn-lessons">${units.filter(u => topic.deep[u.id]).map(u => {
                const total = topic.deep[u.id], done = deepDone(topic, u.id);
                return `<button type="button" class="learn-lesson" data-learn="unit" data-id="${esc(u.id)}"><strong>${esc(u.title)}</strong>
                    ${barHtml(done, total, 'Parts done')}<span>${done === total ? 'All of it done. Go through it again' : done ? `${done} of ${total} parts done. Carry on` : `${total} parts. Start`}</span></button>`;
            }).join('')}</div>`).join('')}`;
    }

    // ui.deep: { topic, unit, part, shown: how many bits you can see, stage: 'read', 'say' or 'points', open: { bit: true } for
    // thoughts you've turned over, tries: { bit: [options picked] }, sums: { bit: what you typed, see typedCheckHtml() },
    // lines: { bit: how many lines are open }, said: { point: true }, warm: a question from an earlier part }
    const newDeep = (topic, part, more) => ({ topic: topic.id, unit: ui.unit, part, shown: 1, stage: 'read', open: {}, tries: {}, sums: {}, lines: {}, said: {}, ...more });
    function goDeep(topic, part, keep) {
        const parts = topic.deeper[ui.unit];
        if (!keep) ui.move = part > (ui.deep?.part ?? -1) ? 'next' : 'back';
        const earlier = parts.slice(0, part).flatMap(p => p.read.filter(b => ['Check', 'Sum'].includes(b[0]))), missed = earlier.filter(b => ui.deep?.missed?.has(b));
        const from = missed.length ? missed : earlier;
        ui.deep = newDeep(topic, part, {
            missed: ui.deep?.unit === ui.unit ? ui.deep.missed : new Set(),
            warm: part < parts.length && from.length ? from[Math.floor(Math.random() * from.length)] : null
        });
        draw('.learn-step-title');
        showPaneStart();
    }
    const bitsOf = (d, part) => (d.warm ? [Object.assign([...d.warm], { earlier: true }), ...part.read] : part.read);

    function deepHtml(topic, unit) {
        const parts = topic.deeper[unit.id];
        if (!topic.deep[unit.id]) return '<p class="learn-muted">This chapter isn\'t here yet.</p>';
        if (!parts) {
            const src = `${topic.deepIn}/${unit.id}.js`;
            loadFile(src).then(() => { ui.deep = null; }, () => { ui.deep = { failed: unit.id }; }).then(() => { if (isOpen() && ui.topic === topic.id && ui.unit === unit.id) draw(); });
            return ui.deep?.failed === unit.id ? '<p>This chapter didn\'t load. Check your internet, then pick it again.</p>' : openingHtml;
        }
        if (ui.deep?.unit !== unit.id || ui.deep.topic !== topic.id) {
            const first = parts.findIndex(p => !has(topic, 'deep', deepId(unit.id, p))), at = ui.carry < parts.length ? ui.carry : Math.max(0, first);
            ui.carry = undefined;
            ui.deep = newDeep(topic, at, { missed: new Set(), warm: null });
        }
        const d = ui.deep, part = parts[d.part];
        if (d.all) return deepAllHtml(topic, unit, parts);
        if (!part) return deepEndHtml(topic, unit, parts);
        return `<div class="learn-step learn-deep ${ui.move}">
            <p class="learn-muted learn-step-top"><span>Part ${d.part + 1} of ${parts.length}</span><button type="button" class="learn-link" data-learn="deep-all">Every point</button></p>
            <div class="learn-stops" role="group" aria-label="Parts">${parts.map((p, i) => {
                const done = has(topic, 'deep', deepId(unit.id, p));
                return `<button type="button" class="${done ? 'done' : ''}${i === d.part ? ' active' : ''}" data-learn="deep-go" data-id="${i}" ${i === d.part ? 'aria-current="step"' : ''} aria-label="Part ${i + 1}: ${plain(p.title)}${done ? ', done' : ''}" title="${plain(p.title)}"><span></span></button>`;
            }).join('')}</div>
            <h3 class="learn-title learn-step-title" tabindex="-1">${rich(part.title)}</h3>
            ${part.see ? '<div id="learn-see"></div>' : ''}
            <div class="learn-say" id="learn-bits" aria-live="polite"></div>
            <section class="learn-tutor" id="learn-tutor" aria-label="Ask about this part"></section>
            <div class="learn-row learn-row-end learn-step-nav">${d.part ? '<button type="button" class="btn ghost-btn" data-learn="deep-back">Back</button>' : ''}<span class="learn-keys-tip" id="learn-bits-left"></span>
                <button type="button" class="btn primary-btn" id="learn-step-next" data-learn="deep-next">Go on</button></div></div>`;
    }

    const BIT_NAMES = { Think: 'Think first', Example: 'For example', Careful: 'Careful', Words: 'Words to know', Lab: 'Try it in the lab', Do: 'Try it yourself', Equation: 'As an equation', Worked: 'Worked example', Proof: 'Proof, line by line', Sum: 'Your turn', Check: 'Quick check' };
    const sumOf = ([, q, answer, hint, why, slips]) => ({ q, answer, hint, why, slips });
    function bitHtml(bit, i, d) {
        const [kind, a, ...rest] = typeof bit === 'string' ? ['Text', bit] : bit;
        const lines = list => list.map(x => `<li>${bold(x)}</li>`).join('');
        const tries = d.tries[i] || [], answer = rest[1], over = tries.includes(answer);
        const inside = {
            Text: () => `<p>${bold(a)}</p>`,
            Think: () => `<p class="learn-q">${bold(a)}</p>${d.open[i] ? `<p class="learn-answer">${bold(rest[0])}</p>` : ''}`,
            Example: () => `<p>${bold(a)}</p>`,
            Careful: () => `<p>${bold(a)}</p>`,
            List: () => `<p>${bold(a)}</p><ul class="learn-points">${lines(rest)}</ul>`,
            Order: () => `<p>${bold(a)}</p><ol class="learn-order">${lines(rest)}</ol>`,
            Words: () => `<dl>${[a, ...rest].map(([word, meaning]) => `<dt>${rich(word)}</dt><dd>${bold(meaning)}</dd>`).join('')}</dl>`,
            Table: () => `<div class="learn-table"><table><thead><tr>${a.map(c => `<th>${bold(c)}</th>`).join('')}</tr></thead><tbody>${rest.map(row => `<tr>${row.map(c => `<td>${bold(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`,
            Equation: () => `<p class="learn-eq">${rich(a)}</p>${rest[0] ? `<p>${bold(rest[0])}</p>` : ''}`,
            Worked: () => `<p class="learn-q">${bold(a)}</p>${d.lines[i] ? `<ol class="learn-lines">${rest.slice(0, d.lines[i]).map(([line, why], k) => `<li class="${k === d.lines[i] - 1 ? 'fresh' : ''}"><span>${bold(line)}</span>${why ? `<small>${bold(why)}</small>` : ''}</li>`).join('')}</ol>` : ''}${d.lines[i] < rest.length ? '<p class="learn-muted">Write the next line on your paper before you open it.</p>' : d.lines[i] ? '' : '<p class="learn-muted">Try it on your paper first. Then open one line at a time.</p>'}`,
            Sum: () => typedCheckHtml(sumOf(bit), d.sums[i] || { tries: [] }),
            Lab: () => `<p class="learn-q">${bold(a)}</p><dl>${['Do', 'See', 'So'].map((name, k) => (rest[k] ? `<dt>${name}</dt><dd>${bold(rest[k])}</dd>` : '')).join('')}</dl>`,
            Check: () => `<p class="learn-q">${bold(a)}</p><div class="learn-options">${rest[0].map((option, k) => {
                const state = !tries.includes(k) ? '' : k === answer ? ' right' : ' wrong old';
                return `<button type="button" class="learn-option${state}" data-deep-check="${i}" data-option="${k}" ${over || state ? 'disabled' : ''}><span class="learn-letter">${'abcdef'[k]}</span><span>${rich(option)}</span>${state ? `<span class="learn-verdict">${k === answer ? '✓ Yes' : '✗ Not this one'}</span>` : ''}</button>`;
            }).join('')}</div><div role="status">${over ? `<p class="learn-note">${bold(rest[2])}</p>` : tries.length ? '<p class="learn-note">Not that one. Read the last few bits again, then try another.</p>' : ''}</div>`
        };
        const name = bit.earlier ? 'From an earlier part' : BIT_NAMES[kind];
        return `<div class="learn-bit ${bit.earlier ? 'earlier' : kind.toLowerCase()}" data-bit="${i}">${name ? `<h4>${name}</h4>` : ''}${inside[{ Proof: 'Worked', Do: 'Lab' }[kind] || kind]()}</div>`;
    }

    // Is the last bit you see still waiting for you? 'think', 'line', 'sum' or 'check'
    function deepWaits(d, bits) {
        const i = d.shown - 1, [kind, , , answer] = Array.isArray(bits[i]) ? bits[i] : [];
        return kind === 'Think' && !d.open[i] ? 'think' : (kind === 'Worked' || kind === 'Proof') && (d.lines[i] || 0) < bits[i].length - 2 ? 'line'
            : kind === 'Sum' && !d.sums[i]?.done ? 'sum' : kind === 'Check' && !d.tries[i]?.includes(answer) ? 'check' : '';
    }

    const sayHtml = (topic, unit, part, d) => `
        <section class="learn-bit learn-said"><h4>Now you explain it</h4><p class="learn-q">${bold(part.tell[0])}</p>
            ${d.stage === 'say' ? `<p class="learn-muted">Say it out loud, write it on paper, or type it here. Try not to look back.</p>
                <textarea rows="5" data-answer="deep-${deepId(unit.id, part)}" aria-label="Your explanation" placeholder="In your own words">${esc(ui.answers[`deep-${deepId(unit.id, part)}`] || '')}</textarea>
                <button type="button" class="learn-link" data-learn="deep-look">${d.look ? 'Hide it again' : 'Let me look at it again'}</button>`
                : `<p class="learn-muted">Tick the points you said. Leave the ones you missed, and they come back at the end.</p>
                <div class="learn-ticks">${part.tell[1].map((p, i) => `<label><input type="checkbox" data-deep-point="${i}" ${d.said[i] ? 'checked' : ''}><span>${bold(p)}</span></label>`).join('')}</div>`}</section>`;

    function mountDeep(topic) {
        const d = ui.deep, unit = unitOf(topic, ui.unit), parts = topic.deeper[unit.id], part = parts?.[d.part], box = document.getElementById('learn-bits');
        if (!parts) return;
        if (!d.all) keepDeep(topic, unit, parts);
        if (!part || !box) {
            if (!part && ui.move === 'next') window.LearnVisuals.celebrate(document.getElementById('learn-finished'), 60);
            return;
        }
        const see = document.getElementById('learn-see'), spec = typeof part.see === 'number' ? lessonOf(topic, unit.id).steps[part.see - 1].see : part.see;
        if (see) window.LearnVisuals.mount(see, topic.handsOn && spec.kind === 'worked' ? { hands: true, ...spec } : spec);
        drawTutor(topic, unit, { title: part.title, say: part.read.map(plainBit) });
        drawBits(topic);
        box.onclick = e => {
            const option = e.target.closest('[data-deep-check]');
            if (!option || option.disabled) return;
            const i = Number(option.dataset.deepCheck), bits = bitsOf(d, part), bit = bits[i], picked = Number(option.dataset.option);
            (d.tries[i] ||= []).push(picked);
            if (picked !== bit[3]) d.missed.add(i || !d.warm ? bit : d.warm);
            redoBit(i, bits);
            if (picked === bit[3]) window.LearnVisuals.celebrate(box.querySelector(`[data-bit="${i}"]`), 14);
            (picked === bit[3] ? document.getElementById('learn-step-next') : box.querySelector(`[data-bit="${i}"] .learn-option:not(:disabled)`)).focus({ preventScroll: true });
        };
        box.onsubmit = e => {
            e.preventDefault();
            e.stopPropagation(); // onSubmit is for the quiz
            const i = Number(e.target.closest('[data-bit]').dataset.bit), bits = bitsOf(d, part), text = e.target.querySelector('input').value.trim();
            if (!text) return;
            const sum = d.sums[i] ||= { tries: [] }, r = window.LearnCheck.answer(sumOf(bits[i]), text);
            sum.unread = r.unread ? r.say : '';
            sum.draft = r.unread ? text : '';
            if (!r.unread) sum.tries.push({ text, ...r });
            if (r.right) sum.done = true;
            else if (!r.unread) d.missed.add(i || !d.warm ? bits[i] : d.warm);
            redoBit(i, bits);
            const bit = box.querySelector(`[data-bit="${i}"]`);
            if (r.right) window.LearnVisuals.celebrate(bit, 14);
            (r.right ? document.getElementById('learn-step-next') : bit.querySelector('input')).focus({ preventScroll: true });
        };
    }

    function redoBit(i, bits) {
        document.querySelector(`#learn-bits [data-bit="${i}"]`).outerHTML = bitHtml(bits[i], i, ui.deep);
        deepButton(bits);
    }

    // All the bits you've opened so far, and then your explanation with the bits put away
    function drawBits(topic) {
        const d = ui.deep, unit = unitOf(topic, d.unit), part = topic.deeper[d.unit][d.part], bits = bitsOf(d, part), box = document.getElementById('learn-bits');
        const reading = d.stage === 'read';
        box.innerHTML = (reading || d.look ? bits.slice(0, reading ? d.shown : bits.length).map((b, i) => bitHtml(b, i, d)).join('') : '') + (reading ? '' : sayHtml(topic, unit, part, d));
        deepButton(bits);
    }

    function deepButton(bits) {
        const d = ui.deep, next = document.getElementById('learn-step-next'), waits = d.stage === 'read' && deepWaits(d, bits);
        next.textContent = d.stage === 'say' ? 'Show me the points' : d.stage === 'points' ? 'Finish this part' : waits === 'think' ? 'Show me' : waits === 'line' ? (d.lines[d.shown - 1] ? 'Next line' : 'Open the first line') : waits ? 'I don\'t know' : d.shown < bits.length ? 'Go on' : 'Now I explain it';
        const asks = waits === 'check' || waits === 'sum';
        next.classList.toggle('primary-btn', !asks);
        next.classList.toggle('secondary-btn', asks);
        document.getElementById('learn-bits-left').textContent = d.stage === 'read' ? `Bit ${d.shown} of ${bits.length}` : '';
    }

    function nextDeep(topic) {
        const d = ui.deep, parts = topic.deeper[d.unit], part = parts[d.part], bits = bitsOf(d, part), box = document.getElementById('learn-bits'), i = d.shown - 1;
        const waits = d.stage === 'read' && deepWaits(d, bits);
        if (waits === 'think') {
            d.open[i] = true;
            redoBit(i, bits);
            showBit(box.lastElementChild);
        } else if (waits === 'line') {
            d.lines[i] = (d.lines[i] || 0) + 1;
            redoBit(i, bits);
            showBit(box.lastElementChild);
        } else if (waits === 'sum') {
            Object.assign(d.sums[i] ||= { tries: [] }, { done: true, unread: '' });
            d.missed.add(i || !d.warm ? bits[i] : d.warm);
            redoBit(i, bits);
            showBit(box.lastElementChild);
        } else if (waits === 'check') {
            (d.tries[i] ||= []).push(bits[i][3]);
            d.missed.add(i || !d.warm ? bits[i] : d.warm);
            redoBit(i, bits);
            showBit(box.lastElementChild);
        } else if (d.stage === 'read' && d.shown < bits.length) {
            box.insertAdjacentHTML('beforeend', bitHtml(bits[d.shown], d.shown, d));
            d.shown++;
            box.lastElementChild.classList.add('fresh');
            deepButton(bits);
            showBit(box.lastElementChild);
        } else if (d.stage !== 'points') {
            d.stage = d.stage === 'read' ? 'say' : 'points';
            d.look = false;
            drawBits(topic);
            box.lastElementChild.classList.add('fresh');
            showPaneStart();
            if (d.stage === 'say') box.querySelector('textarea').focus({ preventScroll: true });
        } else {
            part.tell[1].forEach((p, k) => mark(topic, 'gap', gapId(d.unit, part, p), !d.said[k]));
            mark(topic, 'deep', deepId(d.unit, part), true);
            if (deepDone(topic, d.unit) === topic.deep[d.unit]) finishLesson(topic, d.unit);
            goDeep(topic, d.part + 1);
        }
    }

    // Scrolls just enough to see the newest bit, above the buttons
    function showBit(bit) {
        const r = bit.getBoundingClientRect(), bar = (document.querySelector('.app-topbar')?.getBoundingClientRect().bottom || 0) + 16;
        const low = innerHeight - 130, by = Math.min(r.bottom - low, r.top - bar);
        if (r.bottom > low) window.scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
    }

    function deepEndHtml(topic, unit, parts) {
        const gaps = gapsOf(topic, unit.id), left = parts.map((p, i) => i).filter(i => !has(topic, 'deep', deepId(unit.id, parts[i])));
        const next = topic.units.slice(topic.units.indexOf(unit) + 1).find(u => topic.deep[u.id]);
        return `<div class="learn-step ${ui.move}" id="learn-finished">
            <h3 class="learn-title learn-step-title" tabindex="-1">${left.length ? `You still have ${plural(left.length, 'part')} to go` : `You've learned all of ${esc(unit.title)}`}</h3>
            ${left.length ? `<div class="learn-left">${left.map(i => `<button type="button" class="learn-unit" data-learn="deep-go" data-id="${i}"><span>${rich(parts[i].title)}</span></button>`).join('')}</div>` : ''}
            ${gaps.length ? `<h4>${plural(gaps.length, 'point')} you left out</h4><p class="learn-muted">Cover each one, say it, and tick it once you can.</p>
                <div class="learn-ticks">${gaps.map(({ part, point }) => `<label><input type="checkbox" data-deep-gap="${esc(gapId(unit.id, part, point))}"><span>${bold(point)}</span></label>`).join('')}</div>`
                : left.length ? '' : '<p class="learn-muted">You didn\'t leave out a single point. Come back in a few days and explain it all again. That\'s what makes it stay.</p>'}
            <div class="learn-row learn-row-end"><button type="button" class="btn primary-btn" data-learn="lesson-quiz">Try the exam quiz</button>
                ${next ? `<button type="button" class="btn secondary-btn" data-learn="unit" data-id="${esc(next.id)}">Next: ${esc(next.title)}</button>` : ''}
                <button type="button" class="btn ghost-btn" data-learn="deep-all">Every point</button></div></div>`;
    }

    // Every point of the chapter on one page, so nothing is missed
    function deepAllHtml(topic, unit, parts) {
        return `<p class="learn-muted learn-step-top"><span>${deepDone(topic, unit.id)} of ${plural(parts.length, 'part')} done</span><button type="button" class="learn-link" data-learn="deep-all">Back to where I was</button></p>
            <h3 class="learn-title">Every point in ${esc(unit.title)}</h3>
            <div class="learn-all">${parts.map((part, i) => {
                const done = has(topic, 'deep', deepId(unit.id, part));
                return `<section><h4><button type="button" class="learn-link" data-learn="deep-go" data-id="${i}">${i + 1}. ${rich(part.title)}</button></h4><ul>${part.tell[1].map(p => {
                    const gap = has(topic, 'gap', gapId(unit.id, part, p));
                    return `<li class="${gap ? 'gap' : done ? 'known' : ''}"><span aria-label="${gap ? 'You left this out' : done ? 'Known' : 'Not yet'}">${gap ? '!' : done ? '✓' : ''}</span><div>${bold(p)}</div></li>`;
                }).join('')}</ul></section>`;
            }).join('')}</div>`;
    }

    function keepDeep(topic, unit, parts) {
        const { part } = ui.deep, next = part === parts.length && topic.units.slice(topic.units.indexOf(unit) + 1).find(u => topic.deep[u.id]);
        try {
            if (part === parts.length && !next) localStorage.removeItem(LAST_KEY);
            else localStorage.setItem(LAST_KEY, JSON.stringify({ user: appState.user.email, way: 'deep', topic: topic.id, unit: next ? next.id : unit.id, step: next ? 0 : part, of: next ? topic.deep[next.id] : parts.length }));
        } catch (e) { /* it just won't be remembered */ }
    }

    // ---------- Ask about this step ----------
    const ASKS = ['Explain it more simply', 'Give me an example', 'Why is this true?'];
    // What the AI helper is told. The class's helper reads 2000 characters, so the rules come first
    function tutorRules(topic, unit, step) {
        const flat = text => text.replace(FRACTION, '($1)/($2)').replace(FRACTION, '($1)/($2)').replace(/\*\*/g, '');
        return [`You are a patient teacher. A Class 10 CBSE student in India is on one small step of a lesson and wants help with it.
Use simple everyday words and short sentences, at most 120 words. Explain it in a different way from the step, without repeating it. Only talk about this step and what it needs. If you aren't sure, say so.
Write maths as plain text like 3/4, x² and √5. No LaTeX, no tables, no headings.`,
            topic.lang === 'ta' ? 'Answer in easy Tamil. Add an English word in brackets when it helps.' : '',
            step.ask ? `There is a quick check under the step: "${flat(step.ask.q)}" Never give its answer or say which option is right, even if the student asks. Give a small hint instead.` : '',
            `Subject: ${topic.title}. Chapter: ${unit.title}. Step: "${step.title}"
The step says: ${flat(step.say.join(' '))}`].filter(Boolean).join('\n').slice(0, 2000);
    }
    // Models like to use LaTeX and lists anyway
    const replyHtml = text => text.replace(/\\d?frac\{([^{}]*)\}\{([^{}]*)\}/g, '{$1|$2}').replace(/\\sqrt\{([^{}]*)\}/g, '√($1)').replace(/\\times/g, '×').replace(/\^2(?!\d)/g, '²').replace(/\^3(?!\d)/g, '³').replace(/\\[()[\]]|\$/g, '')
        .split(/\n+/).map(line => line.trim().replace(/^#+\s*/, '').replace(/^[-*]\s+/, '• ')).filter(Boolean).map(line => `<p>${bold(line)}</p>`).join('');

    function drawTutor(topic, unit, step, focus) {
        const box = document.getElementById('learn-tutor'), id = `${topic.id} ${stepId(unit.id, step)}`;
        if (!box) return;
        if (ui.tutor?.id !== id) {
            ui.tutor = { id, log: [], busy: false, problem: '' };
            ui.kept.tutor = false;
        }
        const { log, busy, problem } = ui.tutor;
        box.innerHTML = foldHtml('tutor', 'Don\'t get it? Ask about this step', `
            <div class="learn-chat" role="log">${log.map(m => (m.role === 'user' ? `<p class="learn-asked">${esc(m.content)}</p>` : `<div class="learn-reply">${replyHtml(m.content)}</div>`)).join('')}
                ${busy ? '<p class="learn-opening" aria-label="Thinking"><i></i><i></i><i></i></p>' : ''}${problem ? `<p class="learn-note">${esc(problem)}</p>` : ''}</div>
            ${busy ? '' : `<div class="learn-row">${ASKS.map((ask, i) => `<button type="button" class="learn-mode" data-ask="${i}">${ask}</button>`).join('')}</div>
            <form class="learn-ask-form"><input type="text" data-question aria-label="Your question about this step" placeholder="Or ask your own question" autocomplete="off" maxlength="300"><button type="submit" class="btn primary-btn">Ask</button></form>`}
            <p class="learn-muted">The AI helper answers, and it can be wrong. If it doesn't match the step, trust the step.</p>`);
        box.onclick = e => {
            const chip = e.target.closest('[data-ask]');
            if (chip) askStep(topic, unit, step, ASKS[chip.dataset.ask]);
        };
        box.onsubmit = e => {
            e.preventDefault();
            e.stopPropagation(); // onSubmit is for the quiz
            const question = box.querySelector('input').value.trim();
            if (question) askStep(topic, unit, step, question);
        };
        if (focus) box.querySelector(focus)?.focus({ preventScroll: true });
    }

    async function askStep(topic, unit, step, question) {
        const tutor = ui.tutor;
        if (tutor.busy) return;
        Object.assign(tutor, { busy: true, problem: '' });
        tutor.log.push({ role: 'user', content: question });
        drawTutor(topic, unit, step);
        let reply = '', problem = '';
        try {
            if (await aiAvailable()) {
                reply = await callGroq(question, tutorRules(topic, unit, step), { history: tutor.log.slice(0, -1) });
                if (isAiProblemReply(reply)) problem = reply.replace(/^API Error:\s*/, '');
            } else problem = 'The AI helper isn\'t switched on yet. Add your own free key in Settings, or ask your class admin to add one for your class.';
        } catch (e) {
            problem = 'The AI helper didn\'t answer. Check your internet and try again.';
        }
        tutor.busy = false;
        if (problem || !reply) {
            tutor.log.pop();
            tutor.problem = problem || 'The AI helper didn\'t answer. Try again.';
        } else tutor.log.push({ role: 'assistant', content: reply });
        if (ui.tutor === tutor && ui.topic === topic.id) drawTutor(topic, unit, step, '[data-question]');
    }

    function goToStep(topic, step) {
        ui.move = step > ui.lesson.step ? 'next' : 'back';
        ui.lesson.step = step;
        draw('.learn-step-title');
        showPaneStart();
    }

    // ---------- Notes ----------
    // Makes a PDF (learn/sheet.js) and saves it. The button says how far it is
    async function makePdf(button, sheetOf) {
        const label = button.textContent;
        button.disabled = true;
        button.textContent = 'Making your PDF…';
        try {
            await loadFile('learn/sheet.js');
            await window.LearnSheet.download(await sheetOf(), (page, of) => { if (of > 1) button.textContent = `Making page ${page} of ${of}…`; });
        } catch (e) {
            console.error('PDF:', e);
            showToast('The PDF didn\'t work. Check your internet and try again.');
        }
        button.disabled = false;
        button.textContent = label;
    }

    const IN_CLASS = 'Class 10 CBSE';
    function notesSheet(topic) {
        const unit = unitOf(topic, ui.unit), name = unit ? unit.title : ui.part || topic.title;
        return {
            title: name, sub: `${unit || ui.part ? `${topic.title}, ` : ''}${IN_CLASS}. Revision notes.`, name: `${name === topic.title ? name : `${topic.title} - ${name}`} notes`,
            blocks: unit ? unit.notes : unitsNow(topic).flatMap(u => [{ chapter: u.title }, ...u.notes])
        };
    }
    const hasFormulas = topic => ['maths', 'science'].includes(topic.id);
    const hasSheet = topic => !['tamil', 'english'].includes(topic.id); // the languages have their notes only
    async function onePageSheet(topic) {
        const sheet = (title, blocks) => ({ title, sub: `${IN_CLASS}. From the Learn page.`, name: title, blocks, fit: true });
        if (hasFormulas(topic)) {
            await loadFile('learn/formulas.js');
            return sheet(`${topic.title} formula sheet`, window.LearnFormulas[topic.id].flatMap(([name, ...lines]) => [{ heading: name }, ...lines.map(l => (Array.isArray(l) ? { table: l } : { point: l }))]));
        }
        return sheet(`${topic.title} on one page`, [
            ...(topic.essentials ? [{ heading: 'Learn these first' }, ...topic.essentials.map(point => ({ point }))] : []),
            ...topic.units.flatMap(u => {
                const keep = u.notes.filter(b => b.remember);
                return keep.length ? [{ heading: u.short || u.title }, ...keep.map(b => ({ point: b.remember }))] : [];
            })
        ]);
    }

    function notesHtml(topic) {
        const unit = unitOf(topic, ui.unit);
        if (!unit) return overviewHtml(topic);
        const done = has(topic, 'done', unit.id);
        return `
            <h3 class="learn-title">${esc(unit.title)}</h3>
            <p class="learn-muted">${unit.marks ? `${plural(unit.marks, 'mark')}. ` : ''}${esc(unit.note)}</p>
            <div class="learn-row">
                <button type="button" class="btn secondary-btn btn-sm" data-learn="hide" aria-pressed="${ui.hidden}">${ui.hidden ? 'Show key words' : 'Hide key words'}</button>
                <button type="button" class="btn ${done ? 'secondary-btn' : 'primary-btn'} btn-sm" data-learn="done">${done ? 'Learned ✓' : 'Mark as learned'}</button>
                <button type="button" class="btn secondary-btn btn-sm" data-learn="pdf">Download PDF</button>
            </div>
            ${ui.hidden ? '<p class="learn-muted">Say the missing word, then tap the gap to check.</p>' : ''}
            <div class="learn-notes${ui.hidden ? ' hiding' : ''}">${blocksHtml(unit.notes)}</div>
            <div class="learn-row learn-row-end">
                <button type="button" class="btn secondary-btn btn-sm" data-learn="tab" data-id="cards">Flip the cards</button>
                <button type="button" class="btn secondary-btn btn-sm" data-learn="tab" data-id="quiz">Take the quiz</button>
            </div>`;
    }

    function blocksHtml(blocks) {
        let html = '<section class="learn-block">', inList = false;
        const endList = () => { if (inList) html += '</ul>'; inList = false; };
        const text = value => ui.hidden
            ? keyWords(value).replace(/<b class="learn-key">/g, '<b class="learn-key" role="button" tabindex="0" aria-label="Hidden word, press to show">')
            : keyWords(value);
        blocks.forEach(b => {
            if (b.point !== undefined) {
                if (!inList) html += '<ul class="learn-points">';
                inList = true;
                html += `<li>${text(b.point)}</li>`;
                return;
            }
            endList();
            if (b.heading) html += `</section><section class="learn-block"><h4>${esc(b.heading)}</h4>`;
            else if (b.trap) html += `<p class="learn-note"><strong>Exam trap:</strong> ${text(b.trap)}</p>`;
            else if (b.remember) html += `<p class="learn-note"><strong>Remember:</strong> ${text(b.remember)}</p>`;
            else if (b.example) {
                html += `<div class="learn-example"><p><strong>Example:</strong> ${bold(b.example)}</p>
                    <details><summary>${topicNow()?.handsOn ? 'Try it on paper, then open the working' : 'Show the working'}</summary><ol>${b.steps.map(s => `<li>${bold(s)}</li>`).join('')}</ol><p><strong>Answer:</strong> ${bold(b.answer)}</p></details></div>`;
            }
            else if (b.table) {
                html += `<div class="learn-table" tabindex="0"><table>${b.table.map((row, i) =>
                    `<tr>${row.map(cell => (i ? `<td>${text(cell)}</td>` : `<th scope="col">${rich(cell)}</th>`)).join('')}</tr>`).join('')}</table></div>`;
            }
        });
        endList();
        return (html + '</section>').replace('<section class="learn-block"></section>', ''); // nothing came before the first heading
    }

    function overviewHtml(topic) {
        const units = unitsNow(topic), done = units.filter(u => has(topic, 'done', u.id)).length;
        const known = knownCount(topic, 'all');
        const wrong = mistakes(topic).length;
        const next = nextUnit(topic);
        const word = unitWord(topic);
        const marks = topic.units.some(u => u.marks);
        const weak = weakSpots([topic]).filter(w => units.includes(w.unit)).slice(0, 5);
        return `
            <h3 class="learn-title">${next ? `Read a ${word}, flip its cards, then take the quiz` : `Every ${word} learned`}</h3>
            <p class="learn-muted">${next ? marks ? 'Units are in the best order to learn them.' : 'Go in order, or pick the one you need.' : 'Now try the practice paper against the clock.'}</p>
            <div class="learn-row">${next
                ? `<button type="button" class="btn primary-btn" data-learn="unit" data-id="${esc(next.id)}">${done ? 'Next' : 'Start'}: ${esc(next.title)}</button>`
                : '<button type="button" class="btn primary-btn" data-learn="tab" data-id="paper">Practice paper</button>'}
                ${hasSheet(topic) ? `<button type="button" class="btn secondary-btn" data-learn="pdf-sheet">${hasFormulas(topic) ? 'Formula sheet (PDF)' : 'One-page summary (PDF)'}</button>` : ''}
                <button type="button" class="btn secondary-btn" data-learn="pdf">${ui.part ? `${esc(ui.part)} notes (PDF)` : 'All the notes (PDF)'}</button></div>
            <div class="learn-stats">
                <div><strong>${done} of ${units.length}</strong><span>${word}s learned</span>${barHtml(done, units.length, `${word}s learned`)}</div>
                <div><strong>${known} of ${inUnit(topic.cards, 'all').length}</strong><span>cards known</span>${barHtml(known, inUnit(topic.cards, 'all').length, 'Cards known')}</div>
                <div><strong>${wrong}</strong><span>${wrong === 1 ? 'mistake' : 'mistakes'} to redo</span>${wrong ? '<button type="button" class="btn ghost-btn btn-sm" data-learn="mistakes">Redo them</button>' : ''}</div>
            </div>
            ${weak.length ? `<h4>Weak spots</h4><p class="learn-muted">The ${word}s you get wrong the most.</p>${weakHtml(weak)}` : ''}
            <div class="learn-overview"><div><h4>${marks ? `What each ${word} is worth` : `What's in each ${word}`}</h4>
            <div class="learn-table" tabindex="0"><table><tr><th scope="col">${word === 'unit' ? 'Unit' : 'Chapter'}</th>${marks ? '<th scope="col">Marks</th>' : ''}<th scope="col">Good to know</th></tr>
                ${units.map((u, i) => `${partAt(units, i) ? `<tr class="learn-part-row"><th colspan="3">${esc(partAt(units, i))}</th></tr>` : ''}<tr><td><button type="button" class="learn-link" data-learn="unit" data-id="${esc(u.id)}">${esc(u.title)}</button></td>${marks ? `<td>${u.marks}</td>` : ''}<td>${esc(u.note)}</td></tr>`).join('')}</table></div></div>
            ${topic.essentials ? `<div><h4>Short on time? Learn these first</h4><ul class="learn-points">${topic.essentials.map(t => `<li>${bold(t)}</li>`).join('')}</ul></div>` : ''}</div>
            <p class="learn-muted learn-sources">${esc(topic.sources)}</p>`;
    }

    // ---------- Flashcards ----------
    function newDeck(topic, everything) {
        const pool = inUnit(topic.cards, ui.unit);
        const left = everything ? pool : pool.filter(c => !has(topic, 'known', cardId(c)));
        ui.deck = { unit: ui.unit, ids: shuffle(left.map(cardId)) };
    }

    function cardsHtml(topic) {
        if (!ui.deck || ui.deck.unit !== ui.unit) newDeck(topic);
        const pool = inUnit(topic.cards, ui.unit);
        const known = knownCount(topic, ui.unit);
        const card = pool.find(c => cardId(c) === ui.deck.ids[0]);
        const top = `<p class="learn-muted">${known} of ${pool.length} known</p>${barHtml(known, pool.length, 'Cards known')}`;
        if (!card) {
            return `${top}<h3 class="learn-title learn-finish">You know all of these</h3>
                <div class="learn-row"><button type="button" class="btn primary-btn" data-learn="tab" data-id="quiz">Take the quiz</button>
                <button type="button" class="btn secondary-btn" data-learn="cards-again">Go through them again</button></div>`;
        }
        return `${top}
            <button type="button" class="flashcard learn-card${ui.deck.ids.length > 1 ? ' pile' : ''}${ui.deck.ids.length > 2 ? ' tall' : ''}" data-learn="flip" aria-label="${plain(card.term)}. Tap to see the meaning">
                <span class="flashcard-inner">
                    <span class="flashcard-face flashcard-front"><span>${rich(card.term)}</span></span>
                    <span class="flashcard-face flashcard-back" aria-hidden="true"><span>${rich(card.meaning)}</span></span>
                </span>
            </button>
            <p class="flashcard-hint" id="learn-card-hint">Say the meaning, then tap the card to check.</p>
            <div class="learn-row learn-card-answer" id="learn-card-answer" hidden>
                <button type="button" class="btn secondary-btn" data-learn="card-again">Not yet</button>
                <button type="button" class="btn primary-btn" data-learn="card-known">I knew it</button>
            </div>`;
    }

    function flipCard(button) {
        const card = inUnit(topicNow().cards, ui.unit).find(c => cardId(c) === ui.deck.ids[0]);
        const flipped = button.classList.toggle('flipped');
        button.setAttribute('aria-label', flipped ? `${card.term}: ${card.meaning}` : `${card.term}. Tap to see the meaning`);
        document.getElementById('learn-card-answer').hidden = false;
        document.getElementById('learn-card-hint').hidden = true;
    }

    // ---------- Quiz ----------
    const seen = () => { try { return JSON.parse(localStorage.getItem(SEEN_KEY)) || {}; } catch (e) { return {}; } };
    function sawQuestion(id) {
        if (id[0] === '~') return; // a made-up one doesn't come twice anyway
        try { localStorage.setItem(SEEN_KEY, JSON.stringify({ ...seen(), [id]: Date.now() })); } catch (e) { /* it may come again sooner */ }
    }

    // The ones you haven't had come first, then the ones you had longest ago
    function leastSeen(list, count) {
        const when = seen();
        return shuffle(list).sort((a, b) => (when[questionId(a)] || 0) - (when[questionId(b)] || 0)).slice(0, count);
    }

    function newQuiz(topic, onlyMistakes) {
        let ids;
        if (onlyMistakes) ids = mistakes(topic).map(questionId);
        else {
            const pool = inUnit(topic.questions, ui.unit).filter(q => !q.paperOnly), count = ui.unit === 'all' ? ALL_UNITS_QUIZ : topic.maker ? UNIT_QUIZ : pool.length;
            // With a maker, most questions are brand new. The rest are about ideas, and those take turns
            const made = topic.maker ? topic.maker.fresh(unitsNow(topic).filter(x => ui.unit === 'all' || x.id === ui.unit).map(x => x.id), Math.round(count * 0.75)) : [];
            ids = [...made, ...leastSeen(pool, count - made.length).map(questionId)];
        }
        ui.quiz = { unit: ui.unit, mistakes: !!onlyMistakes, ids: shuffle(ids), index: 0, score: 0, picked: -1 };
    }
    // One multiple-choice question. picked: -1 = not answered; shown: the right answer is revealed
    function optionsHtml(q, picked, shown, act, id) {
        return q.options.map((option, i) => {
            const right = shown && i === q.answer;
            const wrong = shown && i === picked && i !== q.answer;
            return `<button type="button" class="learn-option${right ? ' right' : wrong ? ' wrong' : i === picked ? ' picked' : ''}" data-learn="${act}" data-id="${id}" data-option="${i}" ${shown ? 'disabled' : `aria-pressed="${i === picked}"`}>
                <span class="learn-letter">${'abcdef'[i]}</span><span>${rich(option)}</span>${right ? '<span class="learn-verdict">✓ Right answer</span>' : wrong ? '<span class="learn-verdict">✗ Your answer</span>' : ''}</button>`;
        }).join('');
    }

    function quizHtml(topic) {
        if (!ui.quiz || (!ui.quiz.mistakes && ui.quiz.unit !== ui.unit)) newQuiz(topic);
        const quiz = ui.quiz;
        const wrong = mistakes(topic).length;
        const modes = `
            <div class="learn-row learn-modes">
                <button type="button" class="learn-mode${quiz.mistakes ? '' : ' active'}" aria-pressed="${!quiz.mistakes}" data-learn="quiz-new">${ui.unit === 'all' ? 'Mixed quiz' : `This ${unitWord(topic)}`}</button>
                <button type="button" class="learn-mode${quiz.mistakes ? ' active' : ''}" aria-pressed="${quiz.mistakes}" data-learn="mistakes">My mistakes (${wrong})</button>
            </div>`;
        if (!quiz.ids.length) {
            return `${modes}<h3 class="learn-title learn-finish">No mistakes to redo</h3><p class="learn-muted">Questions you get wrong in a quiz or a practice paper are kept here until you get them right.</p>${topic.handsOn ? usualHtml(topic) : ''}`;
        }
        if (!quizQuestion(topic)) {
            const total = quiz.ids.length;
            return `${modes}<h3 class="learn-title learn-finish">${quiz.score} out of ${total}</h3>
                <p class="learn-muted">${quiz.score === total ? 'All correct.' : `${quiz.fixed ? `You fixed ${quiz.fixed} more yourself on the second go. ` : ''}The ones you missed are saved in My mistakes.`}${quiz.stays ? ` This ${unitWord(topic)} stays in your exam plan until you get half of them right.` : ''}</p>
                <div class="learn-row">${wrong ? '<button type="button" class="btn primary-btn" data-learn="mistakes">Redo my mistakes</button>' : ''}
                <button type="button" class="btn ${wrong ? 'secondary-btn' : 'primary-btn'}" data-learn="quiz-new">New quiz</button></div>${topic.handsOn ? usualHtml(topic) : ''}`;
        }
        return modes + questionHtml(topic, { at: quiz.index, of: quiz.ids.length });
    }

    // One question, and what to say once it's answered
    function questionHtml(topic, { at, of, daily }) {
        const quiz = ui.quiz, q = quizQuestion(topic);
        const tries = quiz.tries || [], before = (quiz.mistakes || daily) && topic.handsOn && quiz.picked < 0 && !tries.length && slipOf(topic, questionId(q));
        const answered = quiz.picked >= 0;
        const last = at === of - 1;
        return `
            <p class="learn-muted learn-at">Question ${at + 1} of ${of} · ${daily ? esc(topic.title) : `Score ${quiz.score}`}</p>
            ${barHtml(at + (answered ? 1 : 0), of, 'Questions answered')}
            <h3 class="learn-question">${rich(q.q)}</h3>
            <p class="learn-from">${esc(q.from)}${q.id ? ' · New numbers, just for you' : ''}</p>
            ${before ? `<p class="learn-note"><strong>Last time: ${esc(topic.slipKinds[before][0].toLowerCase())}.</strong> ${esc(topic.slipKinds[before][1])}</p>` : ''}
            ${q.typed ? typedQuizHtml(q, quiz, answered) : `<div class="learn-options">${optionsHtml(q, quiz.picked, answered, 'answer', '')}</div>`}
            ${answered ? `<p class="learn-note" role="status"><strong>${quiz.shown ? `It's ${rich(shownAnswer(q))}.` : q.typed ? (tries.length > 1 ? 'You fixed it.' : 'Correct.') : quiz.picked === q.answer ? 'Correct.' : 'Not quite.'}</strong> ${rich([q.typed && !quiz.shown && tries[tries.length - 1].say, q.why].filter(Boolean).join(' '))}</p>
                ${q.typed && (quiz.shown || tries.length > 1) ? whatWentWrongHtml(topic, q) : ''}
                <div class="learn-row"><button type="button" class="btn primary-btn" id="learn-next" data-learn="next">${last ? 'See my score' : 'Next question'}</button></div>` : ''}`;
    }

    // You type the answer. A wrong one gets told what probably happened, and you try again until it's right
    function typedQuizHtml(q, quiz, answered) {
        const tries = quiz.tries || [], last = tries[tries.length - 1];
        return `${last || answered ? '' : onPaper}${triedHtml(tries)}
            ${answered ? '' : `${typeHtml(quiz.draft)}
            <div role="status">${quiz.unread ? `<p class="learn-note">${rich(quiz.unread)}</p>`
                : last ? `<p class="learn-note"><strong>Not quite, and that's fine.</strong> ${rich(last.say || 'Go down your lines and find the first one that\'s wrong, or type them below and I\'ll look.')}</p>` : ''}</div>`}
            ${tries.length && (!answered || quiz.found) ? workHtml({ ...quiz, right: false }) : ''}
            ${!answered && last ? '<div class="learn-row"><button type="button" class="btn ghost-btn btn-sm" data-learn="reveal">Show me the answer</button></div>' : ''}`;
    }
    function whatWentWrongHtml(topic, q) {
        const now = slipOf(topic, questionId(q));
        return `<section class="learn-slips"><h4>What went wrong?</h4>
            <p class="learn-muted">${now ? 'This is what it looked like. Tap another one if it was something else.' : 'Find the first line on your paper that\'s different from this, and say what happened there.'}</p>
            <div class="learn-row">${Object.entries(topic.slipKinds).map(([kind, [name]]) =>
                `<button type="button" class="learn-mode${kind === now ? ' active' : ''}" aria-pressed="${kind === now}" data-learn="slip" data-id="${kind}">${esc(name)}</button>`).join('')}</div>
            ${now ? `<p class="learn-note" role="status"><strong>Next time:</strong> ${esc(topic.slipKinds[now][1])}</p>` : ''}
            ${now === 'guess' ? `<div class="learn-row"><button type="button" class="btn secondary-btn btn-sm" data-learn="relearn" data-id="${esc(q.unit)}">Go over the ${unitWord(topic)}</button></div>` : ''}</section>`;
    }

    function slipsHtml(topic) {
        return `<h3 class="learn-title">Find the slip, then fix it</h3>
            <p class="learn-muted">Someone got these sums wrong. Work each one out on your paper, tap the first line that's wrong, and fix it from there. That's how you fix your own, too.</p>
            <div id="learn-slip"></div>
            ${usualHtml(topic) || '<p class="learn-muted learn-usual-none">When you get a quiz question wrong, say what went wrong. Your usual slips will show up here, so you know what to watch for.</p>'}`;
    }

    function answerQuiz(topic, option) {
        const quiz = ui.quiz;
        if (quiz.picked >= 0) return;
        const q = questionOf(topic, quiz.ids[quiz.index]);
        quiz.picked = option;
        if (option === q.answer) quiz.score++;
        mark(topic, 'wrong', questionId(q), option !== q.answer);
        noteAnswer(topic, q.unit, option === q.answer);
        draw('#learn-next');
        if (option === q.answer) window.LearnVisuals.celebrate(root().querySelector('.learn-options'));
    }

    const quizQuestion = topic => questionOf(topic, ui.quiz.ids[ui.quiz.index]);
    function setSlip(topic, id, kind) {
        Object.keys(topic.slipKinds).forEach(k => mark(topic, 'slip', `${k}~${id}`, k === kind));
    }

    function checkTyped(topic, text) {
        const quiz = ui.quiz, q = quizQuestion(topic), r = window.LearnCheck.answer(q, text);
        quiz.draft = text;
        quiz.unread = r.unread ? r.say : '';
        if (!r.unread) {
            const first = !quiz.tries?.length;
            if (first) noteAnswer(topic, q.unit, r.right);
            (quiz.tries ||= []).push({ text, ...r });
            if (r.right) {
                quiz.picked = 0;
                if (first) quiz.score++;
                else quiz.fixed = (quiz.fixed || 0) + 1;
            } else if (r.kind) setSlip(topic, questionId(q), r.kind);
            mark(topic, 'wrong', questionId(q), !r.right || !first);
        }
        draw(r.right ? '#learn-next' : '[data-typed]');
        if (r.right) window.LearnVisuals.celebrate(root().querySelector('.learn-tried.right'));
    }

    function checkWork(topic, id) {
        const q = id ? topic.written.find(x => questionId(x) === id) : quizQuestion(topic), state = id ? (ui.works[id] ||= {}) : ui.quiz;
        if (!state.work?.trim()) return;
        state.found = window.LearnCheck.working(q, state.work);
        state.workOpen = true;
        if (!id && state.found.kind) setSlip(topic, questionId(q), state.found.kind);
        draw(`[data-work="${id}"]`);
    }
    // ---------- Written questions ----------
    function writtenHtml(topic) {
        const list = inUnit(topic.written, ui.unit);
        return `
            <h3 class="learn-title">Written questions</h3>
            <p class="learn-muted">${topic.handsOn ? 'Do these on paper, with every step. Type your lines if you\'d like me to look for a slip, then tick the points you had.'
                : 'Write your answer, or say it out loud. Then open the points and tick the ones you had. Answers here aren\'t saved.'}</p>
            <div class="learn-list">${list.map(q => {
                const id = questionId(q);
                const open = ui.opened[id];
                const ticked = q.points.filter((p, i) => ui.ticks[`${id}-${i}`]).length;
                return `<section class="learn-written">
                    <h4>${rich(q.q)}</h4>
                    <p class="learn-from">${plural(q.marks, 'mark')} · ${esc(q.from)}</p>
                    ${topic.handsOn ? workHtml({ ...ui.works[id], right: true }, id) : `<textarea rows="3" data-answer="${id}" aria-label="Your answer: ${plain(q.q)}" placeholder="Your answer">${esc(ui.answers[id] || '')}</textarea>`}
                    <button type="button" class="btn secondary-btn btn-sm" data-learn="points" data-id="${id}" aria-expanded="${!!open}">${open ? 'Hide the points' : topic.handsOn ? 'I\'ve written it. Check' : 'Check my answer'}</button>
                    ${open ? pointsHtml(q, id, ui.ticks) + `<p class="learn-muted" data-ticked="${id}">You had ${ticked} of ${plural(q.points.length, 'point')}</p>` : ''}
                </section>`;
            }).join('')}</div>`;
    }

    const pointsHtml = (q, id, ticks) => `<div class="learn-ticks">${q.points.map((p, i) =>
        `<label><input type="checkbox" data-tick="${id}-${i}" ${ticks[`${id}-${i}`] ? 'checked' : ''}><span>${bold(p)}</span></label>`).join('')}</div>`;

    // ---------- Practice paper ----------
    // Takes from each chapter in turn, so a paper covers all of them
    function spread(topic, items, count) {
        const piles = topic.units.map(u => shuffle(items.filter(i => i.unit === u.id))).filter(pile => pile.length);
        const taken = [];
        while (taken.length < count && piles.some(pile => pile.length)) {
            shuffle(piles).forEach(pile => { if (pile.length && taken.length < count) taken.push(pile.pop()); });
        }
        return taken;
    }

    // A new paper from the subject's own questions: the whole book, or a shorter test on one chapter.
    // Questions are kept by their text, so the paper can be saved and brought back after a reload
    function makePaper(topic, unit) {
        const make = topic.paper.make, whole = unit === 'all';
        const count = whole ? make.choice : 10, made = topic.maker ? topic.maker.fresh(unitsNow(topic).filter(x => whole || x.id === unit).map(x => x.id), Math.round(count * 0.75)) : [];
        const choice = [...made.map(id => topic.maker.make(id)), ...spread(topic, inUnit(topic.questions, unit), count - made.length)];
        // A section with only: 'Map work' takes the questions that start that way, and the others leave them out
        const special = make.written.map(s => s.only).filter(Boolean);
        const fits = (q, s) => q.marks === s.marks && (s.only ? q.q.startsWith(s.only) : !special.some(name => q.q.startsWith(name)));
        const written = make.written.map(s => {
            const pick = whole ? s.pick : Math.max(1, Math.round(s.pick * 0.45));
            const found = spread(topic, inUnit(topic.written, unit).filter(q => fits(q, s)), pick + 1);
            return { title: s.title, pick: Math.min(pick, found.length), length: s.length, questions: found.map(q => q.q) };
        }).filter(s => s.questions.length);
        return { choice: [{ title: choice[0]?.typed ? 'Short answers' : 'Multiple choice', pick: choice.length, questions: choice.map(q => q.id || q.q) }], written };
    }

    // The sections of the paper you're writing, or of the subject's fixed one
    function sectionsOf(topic) {
        const made = ui.paper?.topic === topic.id && ui.paper.made;
        return !made ? topic.paper : { choice: made.choice, written: made.written.map(s => ({ ...s, questions: s.questions.map(text => topic.written.find(q => q.q === text)).filter(Boolean) })) };
    }

    const choiceMarks = topic => sectionsOf(topic).choice.reduce((sum, s) => sum + s.pick, 0);
    const writtenMarks = topic => sectionsOf(topic).written.reduce((sum, s) => sum + s.pick * s.questions[0].marks, 0);

    // Marks and minutes for the start screen: { marks, full, quick }
    function planOf(topic, made) {
        if (!made) return { marks: choiceMarks(topic) + writtenMarks(topic), full: topic.paper.fullMinutes, quick: topic.paper.quickMinutes };
        const choice = made.choice[0].pick;
        const marks = choice + made.written.reduce((sum, s) => sum + s.pick * topic.written.find(q => q.q === s.questions[0]).marks, 0);
        return { marks, full: Math.ceil(marks * MINUTES_PER_MARK / 5) * 5, quick: Math.ceil(choice * 1.2) };
    }

    function startPaper(topic, full) {
        const made = topic.paper.make ? makePaper(topic, ui.unit) : null;
        const plan = planOf(topic, made), minutes = full ? plan.full : plan.quick;
        ui.paper = { topic: topic.id, user: appState.user.email, full, made, end: Date.now() + minutes * 60000, picked: {}, answers: {}, ticks: {}, done: false };
        keepPaper();
    }

    function keepPaper() {
        try {
            if (ui.paper) sessionStorage.setItem(PAPER_KEY, JSON.stringify(ui.paper));
            else sessionStorage.removeItem(PAPER_KEY);
        } catch (e) { /* the paper still works, it just won't survive a reload */ }
    }

    function restorePaper() {
        try {
            const saved = JSON.parse(sessionStorage.getItem(PAPER_KEY));
            if (saved?.user === appState.user?.email && TOPICS.some(t => t.id === saved.topic)) ui.paper = saved;
        } catch (e) { /* nothing to bring back */ }
    }

    const lasting = minutes => {
        const h = Math.floor(minutes / 60), m = minutes % 60;
        return [h && plural(h, 'hour'), m && plural(m, 'minute')].filter(Boolean).join(' ');
    };
    const paperQuestion = (topic, text) => (text[0] === '~' ? topic.maker?.make(text) : topic.questions.find(q => q.q === text));

    const howMany = s => (s.pick === s.questions.length ? `all ${s.pick}` : `any ${s.pick} of ${s.questions.length}`);

    const isRight = (q, picked) => (q.typed ? !!picked && !!window.LearnCheck.answer(q, picked).right : picked === q.answer);
    const shortName = topic => (topic.questions[0]?.typed ? 'Short answers' : 'Multiple choice');
    // Each section counts only as many right answers as you're asked for, like the real paper
    function choiceScore(topic, section, s) {
        const right = section.questions.filter((text, i) => isRight(paperQuestion(topic, text), ui.paper.picked[`${s}-${i}`])).length;
        return Math.min(right, section.pick);
    }

    // Your best answers count: each earns the share of its points you ticked
    function writtenScore(section, s) {
        return section.questions
            .map((q, i) => q.points.filter((p, j) => ui.paper.ticks[`${s}-${i}-${j}`]).length / q.points.length * q.marks)
            .sort((a, b) => b - a)
            .slice(0, section.pick)
            .reduce((a, b) => a + b, 0);
    }

    function paperHtml(topic) {
        const paper = ui.paper?.topic === topic.id ? ui.paper : null;
        const { choice: choiceSections, written: writtenSections } = sectionsOf(topic);
        if (!paper) {
            const make = topic.paper.make, unit = unitOf(topic, ui.unit);
            const plan = planOf(topic, make && makePaper(topic, ui.unit));
            return `
                <h3 class="learn-title">${!make ? 'Practice paper' : unit ? `Test: ${esc(unit.title)}` : ui.part ? `Practice paper: ${esc(ui.part)}` : 'Practice paper: every chapter here'}</h3>
                <p>${esc(make ? 'You get different questions each time. Pick one chapter for a shorter test.' : 'The same pattern as the real paper.')} It has ${plan.marks} marks in ${lasting(plan.full)}, and the clock starts when you tap a button.</p>
                <div class="learn-row">
                    <button type="button" class="btn primary-btn" data-learn="paper-start" data-full="1">Full paper, ${lasting(plan.full)}</button>
                    <button type="button" class="btn secondary-btn" data-learn="paper-start">${shortName(topic)} only, ${lasting(plan.quick)}</button>
                </div>
                ${topic.paper.tips ? `<ul class="learn-points">${topic.paper.tips.map(t => `<li>${bold(t)}</li>`).join('')}</ul>` : ''}
                <p class="learn-muted">${shortName(topic)} ${topic.questions[0]?.typed ? 'are' : 'is'} marked for you. For written answers, you tick the points you wrote.</p>`;
        }
        let number = 0;
        const choice = choiceSections.map((section, s) => `
            <h4>Question ${++number}. ${esc(section.title)}: ${howMany(section)}${paper.done ? ` · ${choiceScore(topic, section, s)} out of ${section.pick}` : ''}</h4>
            <div class="learn-list">${section.questions.map((text, i) => {
                const q = paperQuestion(topic, text), id = `${s}-${i}`;
                return `<section class="learn-written"><p class="learn-q">${ROMAN[i] || i + 1}. ${rich(q.q)}</p>
                    ${!q.typed ? `<div class="learn-options">${optionsHtml(q, paper.picked[id] ?? -1, paper.done, 'pick', id)}</div>` : paper.done ? paperTypedHtml(q, paper.picked[id]) : typeHtml(paper.picked[id], `paper ${id}`)}
                    ${paper.done ? `<p class="learn-muted">${rich(q.why)}</p>` : ''}</section>`;
            }).join('')}</div>`).join('');
        const written = !paper.full ? '' : writtenSections.map((section, s) => `
            <h4>${esc(section.title)}: ${howMany(section)}, ${esc(section.length)}</h4>
            <div class="learn-list">${section.questions.map((q, i) => {
                const id = `${s}-${i}`;
                return `<section class="learn-written"><p class="learn-q">${++number}. ${rich(q.q)} <span class="learn-from">${plural(q.marks, 'mark')}</span></p>
                    ${topic.handsOn ? paper.done ? '' : '<p class="learn-muted">Write this one on your paper, with its number.</p>'
                        : `<textarea rows="4" data-paper-answer="${id}" aria-label="Answer to question ${number}" placeholder="Your answer" ${paper.done ? 'readonly' : ''}>${esc(paper.answers[id] || '')}</textarea>`}
                    ${paper.done ? pointsHtml(q, id, paper.ticks) : ''}</section>`;
            }).join('')}</div>`).join('');
        return `
            <div class="learn-paper-bar">
                <strong id="learn-clock">${paper.done ? 'Your result' : ''}</strong>
                <button type="button" class="btn primary-btn btn-sm" data-learn="${paper.done ? 'paper-close' : 'paper-finish'}">${paper.done ? 'New paper' : 'Finish'}</button>
            </div>
            ${paper.done ? `<p class="learn-note" id="learn-result" role="status">${resultHtml(topic)}</p>${mistakes(topic).length ? '<div class="learn-row"><button type="button" class="btn secondary-btn btn-sm" data-learn="mistakes">Fix my mistakes</button></div>' : ''}` : ''}
            ${choice}${written}
            <div class="learn-row learn-row-end"><button type="button" class="btn primary-btn" data-learn="${paper.done ? 'paper-close' : 'paper-finish'}">${paper.done ? 'New paper' : 'Finish the paper'}</button></div>`;
    }

    function paperTypedHtml(q, typed) {
        const r = typed ? window.LearnCheck.answer(q, typed) : {};
        return `${typed ? triedHtml([{ text: typed, right: r.right }]) : '<p class="learn-muted">No answer.</p>'}
            ${r.right ? (r.say ? `<p class="learn-note">${rich(r.say)}</p>` : '') : `<p class="learn-note">${r.say && !r.unread ? `${rich(r.say)} ` : ''}<strong>It's ${rich(shownAnswer(q))}.</strong></p>`}`;
    }

    function resultHtml(topic) {
        const sections = sectionsOf(topic);
        const a = sections.choice.reduce((sum, section, s) => sum + choiceScore(topic, section, s), 0);
        const outOfA = choiceMarks(topic);
        if (!ui.paper.full) return `<strong>${a} out of ${outOfA}.</strong> Wrong answers are saved in Quiz, under My mistakes.`;
        const b = half(sections.written.reduce((sum, section, s) => sum + writtenScore(section, s), 0));
        const outOfB = writtenMarks(topic);
        return `<strong>${a + b} out of ${outOfA + outOfB}.</strong> ${shortName(topic)} ${a} out of ${outOfA}, written ${b} out of ${outOfB}. Tick each point you wrote to mark the written part.`;
    }

    function finishPaper() {
        const topic = TOPICS.find(t => t.id === ui.paper?.topic);
        if (!topic || ui.paper.done) return;
        if (topic.state !== 'ready') { // time ran out while another subject was open
            load(topic).then(() => { if (topic.state === 'ready') finishPaper(); });
            return;
        }
        ui.paper.done = true;
        sectionsOf(topic).choice.forEach((section, s) => section.questions.forEach((text, i) => {
            const q = paperQuestion(topic, text), picked = ui.paper.picked[`${s}-${i}`];
            if (picked === undefined || picked === '') return;
            mark(topic, 'wrong', questionId(q), !isRight(q, picked));
            noteAnswer(topic, q.unit, isRight(q, picked));
        }));
        examPlan().exams.filter(e => e.topic === topic && e.left < 2).forEach(e => mark(topic, 'ready', `${e.exam.id}~paper`, true));
        keepPaper();
        if (ui.tab === 'paper' && ui.topic === topic.id && wayOf(topic) === 'exam' && isOpen() && !ui.daily) {
            draw();
            showPaneStart();
        }
    }

    // The clock only runs while there's a paper to time
    function runClock() {
        const running = ui.paper && !ui.paper.done;
        if (running && !clock) clock = setInterval(tick, 1000);
        if (!running && clock) {
            clearInterval(clock);
            clock = null;
        }
        if (running) tick();
    }

    function tick() {
        if (!ui.paper || ui.paper.done) return;
        const left = Math.max(0, Math.round((ui.paper.end - Date.now()) / 1000));
        if (!left) {
            finishPaper();
            return;
        }
        const el = document.getElementById('learn-clock');
        el?.classList.toggle('low', left <= 60);
        const two = n => String(n).padStart(2, '0');
        const hours = Math.floor(left / 3600);
        if (el) el.textContent = `${hours ? `${hours}:${two(Math.floor(left / 60) % 60)}` : Math.floor(left / 60)}:${two(left % 60)} left`;
    }

    // ---------- Actions ----------
    const toTop = () => window.scrollTo({ top: 0, behavior: 'auto' });

    // After the next question, a finished paper, or picking a chapter further down the page: keep what's new in view.
    // The page only moves if it has to, and only as far as the new part, never all the way up
    function showPaneStart() {
        const start = root()?.querySelector('#learn-result, .learn-at, .learn-finish') || root()?.querySelector('.learn-pane');
        if (!start) return;
        const bar = (document.querySelector('.app-topbar')?.getBoundingClientRect().bottom || 0) + 16;
        let top = -window.scrollY; // where it will rest: it may still be sliding in
        for (let e = start; e; e = e.offsetParent) top += e.offsetTop;
        if (top < bar || top > innerHeight * 0.5) window.scrollTo({ top: window.scrollY + top - bar, behavior: 'instant' });
    }

    function onClick(e) {
        const hiddenWord = e.target.closest('.hiding .learn-key');
        if (hiddenWord) {
            toggleWord(hiddenWord);
            return;
        }
        const key = e.target.closest('[data-key]');
        if (key) typeKey(key);
        const el = e.target.closest('[data-learn]');
        if (!el) return;
        const topic = topicNow();
        const { learn: act, id } = el.dataset;

        switch (act) {
            case 'home':
                if (ui.daily) leaveDaily();
                ui.topic = null;
                draw();
                toTop();
                break;
            case 'daily':
                startDaily();
                toTop();
                break;
            case 'go':
                go(el.dataset);
                break;
            case 'exams':
                gotoPage('exams');
                break;
            case 'job-done': {
                const at = { id: el.dataset.topic }, on = !has(at, 'ready', id);
                mark(at, 'ready', id, on);
                draw(`[data-learn="job-done"][data-id="${id}"]`);
                if (on) Motion.cheer(root().querySelector(`[data-learn="job-done"][data-id="${id}"]`), 12);
                break;
            }
            case 'plan-edit':
                ui.planEdit = ui.planEdit === id ? '' : id;
                draw(`[data-learn="plan-edit"][data-id="${id}"]`);
                break;
            case 'pdf':
                makePdf(el, () => notesSheet(topic));
                break;
            case 'pdf-sheet':
                makePdf(el, () => onePageSheet(topic));
                break;
            case 'topic':
                open(id);
                break;
            case 'ask-sixth':
                ui.askSixth = true;
                draw('.learn-ask button');
                toTop();
                break;
            case 'sixth':
                ui.askSixth = false;
                appState.settings.sixthSubject = id;
                saveState();
                draw('.learn-topic');
                toTop();
                break;
            case 'load':
                topic.state = 'new';
                draw();
                break;
            case 'tab':
                ui.tab = id;
                draw(`[data-learn="tab"][data-id="${id}"]`);
                showPaneStart();
                break;
            case 'way':
                setWay(id);
                draw(`[data-learn="way"][data-id="${id}"]`);
                break;
            case 'step-next': {
                const { steps } = lessonOf(topic, ui.lesson.unit);
                mark(topic, 'step', stepId(ui.lesson.unit, steps[ui.lesson.step]), true);
                if (ui.lesson.step === steps.length - 1) finishLesson(topic, ui.lesson.unit);
                goToStep(topic, ui.lesson.step + 1);
                break;
            }
            case 'step-go':
                ui.know = null;
                lessonPlace(topic, unitOf(topic, ui.unit));
                goToStep(topic, Number(id));
                break;
            case 'know':
                startKnow(topic);
                break;
            case 'know-next':
                nextKnow(topic);
                break;
            case 'know-stop':
                ui.know = ui.lesson = null; // opens at the first step that's left
                draw('.learn-step-title');
                showPaneStart();
                break;
            case 'carry': {
                const p = savedPlace();
                if (!p) break;
                if (p.way === 'deep') {
                    setWay('deep');
                    go({ topic: p.topic.id, id: p.unit.id, what: 'deep' });
                    if (p.topic.deeper[p.unit.id]) goDeep(p.topic, p.step);
                    else ui.carry = p.step;
                    break;
                }
                ui.carry = p.step;
                setView('steps');
                go({ topic: p.topic.id, id: p.unit.id, what: 'lesson' });
                break;
            }
            case 'deep-next':
                nextDeep(topic);
                break;
            case 'deep-back':
                goDeep(topic, ui.deep.part - 1);
                break;
            case 'deep-go':
                goDeep(topic, Number(id));
                break;
            case 'deep-look':
                ui.deep.look = !ui.deep.look;
                drawBits(topic);
                root().querySelector('[data-learn="deep-look"]').focus();
                break;
            case 'deep-all':
                ui.deep.all = !ui.deep.all;
                draw('.learn-step-top .learn-link');
                showPaneStart();
                break;
            case 'step-back':                goToStep(topic, ui.lesson.step - 1);
                break;
            case 'step-first':
                goToStep(topic, 0);
                break;
            case 'lesson-quiz':
                setWay('exam');
                ui.tab = 'quiz';
                newQuiz(topic);
                draw();
                showPaneStart();
                break;
            case 'unit':
                openUnit(id);
                break;
            case 'part':
                ui.part = id;
                ui.unit = 'all';
                ui.lesson = ui.deep = ui.deck = ui.quiz = null;
                draw(`[data-learn="part"][data-id="${id}"]`);
                break;
            case 'view':
                setView(id);
                draw(`[data-learn="view"][data-id="${id}"]`);
                break;
            case 'film-part':
                player?.jump(Number(id));
                break;
            case 'share': {
                const unit = unitOf(topic, ui.unit);
                window.Classes?.shareStudy?.(SHARE_PREFIX + topic.title + (unit ? ` · ${unit.title}` : ''));
                break;
            }
            case 'hide':
                ui.hidden = !ui.hidden;
                draw('[data-learn="hide"]');
                break;
            case 'done':
                mark(topic, 'done', ui.unit, !has(topic, 'done', ui.unit));
                if (has(topic, 'done', ui.unit)) chapterReady(topic, ui.unit);
                draw('[data-learn="done"]');
                if (has(topic, 'done', ui.unit)) Motion.cheer(root().querySelector('[data-learn="done"]'));
                break;
            case 'flip':
                flipCard(el);
                break;
            case 'card-known':
                mark(topic, 'known', ui.deck.ids.shift(), true);
                ui.flick = 'known';
                draw('.learn-card');
                break;
            case 'card-again': {
                const again = ui.deck.ids.shift();
                mark(topic, 'known', again, false);
                ui.deck.ids.push(again);
                ui.flick = 'again';
                draw('.learn-card');
                break;
            }
            case 'cards-again':
                newDeck(topic, true);
                draw('.learn-card');
                break;
            case 'mistakes':
                ui.tab = 'quiz';
                newQuiz(topic, true);
                draw();
                break;
            case 'quiz-new':
                newQuiz(topic);
                draw();
                break;
            case 'answer':
                answerQuiz(topic, Number(el.dataset.option));
                break;
            case 'pen':
                try { localStorage.setItem(PEN_KEY, new Date().toDateString()); } catch (err) { /* it just asks again */ }
                el.closest('.learn-pen').remove(); // no redraw, so the picture you're on stays
                break;
            case 'reveal':
                ui.quiz.picked = 0;
                ui.quiz.shown = true;
                draw('.learn-slips .learn-mode');
                break;
            case 'slip': {
                setSlip(topic, ui.quiz.ids[ui.quiz.index], id);
                draw(`[data-learn="slip"][data-id="${id}"]`);
                break;
            }
            case 'relearn':
                if (ui.daily) leaveDaily();
                setWay('lesson');
                openUnit(id);
                break;
            case 'next':
                if (ui.daily) {
                    nextDaily();
                    break;
                }
                sawQuestion(ui.quiz.ids[ui.quiz.index]);
                ui.quiz.index++;
                ui.quiz.picked = -1;
                if (ui.quiz.index === ui.quiz.ids.length && ui.quiz.unit !== 'all' && !ui.quiz.mistakes) {
                    if (ui.quiz.score * 2 >= ui.quiz.index) chapterReady(topic, ui.quiz.unit);
                    else ui.quiz.stays = examPlan().exams.some(e => e.topic === topic && e.units.some(u => u.id === ui.quiz.unit && !has(topic, 'ready', `${e.exam.id}~${u.id}`)));
                }
                ['tries', 'draft', 'unread', 'shown', 'work', 'workOpen', 'found'].forEach(k => delete ui.quiz[k]);
                draw('[data-typed], .learn-option, .learn-finish + p + .learn-row .btn');
                showPaneStart();
                break;
            case 'points':
                ui.opened[id] = !ui.opened[id];
                draw(`[data-learn="points"][data-id="${id}"]`);
                break;
            case 'paper-start': {
                const start = () => {
                    startPaper(topic, !!el.dataset.full);
                    draw();
                    toTop();
                };
                const other = ui.paper && !ui.paper.done && TOPICS.find(t => t.id === ui.paper.topic);
                if (!other) start();
                else showConfirm(`You're in the middle of a ${other.title} paper. Starting this one throws those answers away.`, start,
                    { title: 'Start a new paper', confirmLabel: 'Start', danger: true });
                break;
            }
            case 'pick': {
                const option = Number(el.dataset.option);
                if (ui.paper.picked[id] === option) delete ui.paper.picked[id]; // tap again to clear it
                else ui.paper.picked[id] = option;
                keepPaper();
                root().querySelectorAll(`[data-learn="pick"][data-id="${id}"]`).forEach(b => {
                    const on = ui.paper.picked[id] === Number(b.dataset.option);
                    b.classList.toggle('picked', on);
                    b.setAttribute('aria-pressed', on);
                });
                break;
            }
            case 'paper-finish':
                showConfirm('Finish now and see your marks? You can\'t change your answers after this.', finishPaper,
                    { title: 'Finish the paper', confirmLabel: 'Finish', danger: false });
                break;
            case 'paper-close':
                ui.paper = null;
                keepPaper();
                draw();
                toTop();
                break;
        }
    }

    function openUnit(id) {
        ui.unit = id;
        ui.know = null;
        ui.lesson = ui.deep = null; // picking a chapter opens its lesson where you left off
        if (ui.quiz?.mistakes) ui.quiz = null;
        draw(`.learn-units [data-id="${id}"]`);
        showPaneStart();
    }

    function toggleWord(word) {
        const shown = word.classList.toggle('shown');
        if (shown) word.removeAttribute('aria-label');
        else word.setAttribute('aria-label', 'Hidden word, press to show');
    }

    function onInput(e) {
        const { answer, paperAnswer, tick: point, typed, work, planUnit, deepPoint, deepGap } = e.target.dataset;
        if (deepPoint) ui.deep.said[deepPoint] = e.target.checked;
        if (deepGap) {
            mark(topicNow(), 'gap', deepGap, !e.target.checked);
            drawnFrom = drawnOf(); // stays in the list until you leave, in case you ticked it by mistake
        }
        if (planUnit) pickChapter(e.target);
        if (typed !== undefined || work !== undefined) tidyBox(e.target);
        if (typed?.startsWith('paper')) {
            ui.paper.picked[typed.slice(6)] = e.target.value;
            keepPaper();
        } else if (typed !== undefined && e.target.closest('.learn-pane') && !e.target.closest('.learn-check, .learn-bit')) ui.quiz.draft = e.target.value;
        else if (work) (ui.works[work] ||= {}).work = e.target.value;
        else if (work !== undefined) ui.quiz.work = e.target.value;
        else if (answer) ui.answers[answer] = e.target.value;
        else if (paperAnswer && ui.paper) {
            ui.paper.answers[paperAnswer] = e.target.value;
            keepPaper();
        } else if (point && ui.tab === 'paper') {
            ui.paper.ticks[point] = e.target.checked;
            keepPaper();
            document.getElementById('learn-result').innerHTML = resultHtml(topicNow());
        } else if (point) {
            ui.ticks[point] = e.target.checked;
            const boxes = [...e.target.closest('.learn-ticks').querySelectorAll('input')];
            const line = e.target.closest('.learn-written').querySelector('[data-ticked]');
            line.textContent = `You had ${boxes.filter(b => b.checked).length} of ${plural(boxes.length, 'point')}`;
        }
    }

    function onSubmit(e) {
        e.preventDefault();
        const { typeForm, workForm } = e.target.dataset;
        if (workForm !== undefined) checkWork(topicNow(), workForm);
        else if (typeForm === '' && e.target.querySelector('input').value.trim()) checkTyped(topicNow(), e.target.querySelector('input').value.trim());
    }

    // ---------- Opening, and staying up to date ----------
    // Everything here is for Class 10, so nobody else gets the page. "10th Grade", "Grade 10" and "10 C" all count
    const forMe = () => /^\D*10(?!\d)/.test(appState.user?.class || '');
    const menuButton = document.querySelector('.dock-item[data-tab="learn"]');

    // A different person logged in on this device: start clean
    function checkUser() {
        if (menuButton) menuButton.hidden = !forMe();
        const email = appState.user?.email || null;
        if (ui.user === email) return;
        ui = freshUi();
        ui.user = email;
        if (email) restorePaper();
    }

    // A chapter from the plan or the weak spots. what: 'lesson', 'quiz' or 'paper'
    function go({ topic, id, what, part }) {
        if (what === 'lesson') setWay('lesson');
        ui.lesson = ui.know = ui.deep = null;
        if (ui.quiz?.mistakes) ui.quiz = null;
        ui.part = '';
        open(topic, id, ['lesson', 'deep'].includes(what) ? '' : what, part);
        toTop();
    }

    function open(topicId, unitId, tab, part) {
        checkUser();
        if (!forMe()) return;
        const topic = TOPICS.find(t => t.id === topicId);
        if (ui.daily) leaveDaily();
        if (topic) {
            if (ui.topic !== topic.id) {
                ui.deck = ui.quiz = ui.lesson = ui.deep = null; // these belong to the topic you left
                ui.part = '';
            }
            if (ui.part && unitOf(topic, unitId) && unitOf(topic, unitId).part !== ui.part) ui.part = '';
            if (part && partsOf(topic).includes(part)) ui.part = part;
            ui.topic = topic.id;
            ui.unit = unitOf(topic, unitId) ? unitId : 'all';
            ui.tab = TABS[tab] ? tab : 'notes';
            if (TABS[tab]) ui.way = 'exam';
        }
        if (!isOpen()) {
            drawnScene = null; // everything comes in
            gotoPage('learn');
        }
        draw();
    }

    // Called after every save: redraw only if the progress changed somewhere else (another device)
    function refresh() {
        checkUser();
        if (isOpen() && !forMe()) {
            gotoPage('dashboard');
            return;
        }
        if (!isOpen() || saveTimer || player?.isPlaying() || drawnOf() === drawnFrom) return;
        if (ui.tab === 'paper' && topicNow()?.state === 'ready' && wayOf(topicNow()) === 'exam' || root()?.contains(document.activeElement) && document.activeElement.matches('textarea, [data-typed], [data-question]')) return;
        draw();
    }

    // "📘 Study: Food Production · Soups" -> { topic, unit }, for the button in class chats
    function fromMessage(text) {
        if (!text?.startsWith(SHARE_PREFIX) || !forMe()) return null;
        const [title, unitTitle] = text.slice(SHARE_PREFIX.length).split(' · ');
        const topic = TOPICS.find(t => t.title === title);
        if (!topic) return null;
        return { topic: topic.id, unit: topic.units.find(u => u.title === unitTitle)?.id || 'all' };
    }

    const el = root();
    el?.addEventListener('click', onClick);
    el?.addEventListener('input', onInput);
    el?.addEventListener('submit', onSubmit);
    // Remember which boxes are open, so a redraw leaves them that way
    el?.addEventListener('toggle', e => {
        if (e.target.dataset.keep) ui.kept[e.target.dataset.keep] = e.target.open;
        const box = e.target.matches?.('.learn-work') && e.target.querySelector('[data-work]');
        if (box) (box.dataset.work ? (ui.works[box.dataset.work] ||= {}) : ui.quiz).workOpen = e.target.open;
    }, true);
    el?.addEventListener('keydown', e => {
        if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.hiding .learn-key')) {
            e.preventDefault();
            toggleWord(e.target);
        }
    });
    // In a lesson, and in the quiz: 1 to 4 pick an answer. ← and → move between steps
    document.addEventListener('keydown', e => {
        if (!isOpen() || e.ctrlKey || e.altKey || e.metaKey || e.defaultPrevented || e.target.closest?.('input, textarea, select, [contenteditable], dialog, [role="dialog"], .learn-film, #learn-film')) return;
        const next = document.getElementById('learn-step-next'), quiz = topicNow() && wayOf(topicNow()) === 'exam' && ui.tab === 'quiz' || ui.daily;
        if (!next && !quiz) return;
        if (/^[1-6]$/.test(e.key)) root().querySelectorAll(document.getElementById('learn-bits') ? '.learn-bit:last-child .learn-option' : '.learn-pane .learn-option')[e.key - 1]?.click();
        else if (e.key === 'ArrowRight' && ['step-next', 'deep-next'].includes(next?.dataset.learn) && !e.target.closest?.('#learn-see')) next.click();
        else if (e.key === 'ArrowLeft' && next && !e.target.closest?.('#learn-see')) root().querySelector('[data-learn="step-back"]')?.click();
        else return;
        e.preventDefault();
    });
    menuButton?.addEventListener('click', e => {
        checkUser();
        if (!forMe()) { // the button is hidden, but a link could still press it
            e.stopImmediatePropagation();
            return;
        }
        drawnScene = null;
        draw();
    });
    if (el) Motion.follow(el);
    // Don't lose the last tap when the tab is closed or hidden
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveNow(); });
    window.addEventListener('pagehide', saveNow);

    window.Learn = { open, refresh, fromMessage };
})();
