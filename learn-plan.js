// --- Learn page: the exam plan ---
// Works out which chapter to do on which day, from the exams on your Exams page. learn.js shows it and keeps what
// you've done. Nothing here touches the page, so it can be tried with any exams and any date.
//   LearnPlan.match('Physics', topics)            which subject an exam is, and which parts of it
//   LearnPlan.chapters(topic, exam, parts)        the chapters its portions name, or all of them
//   LearnPlan.days(groups, firstDay)              the days: [{ day, jobs }]
(function () {
    'use strict';

    const clean = text => String(text || '').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();

    // What people call each subject. The first one that fits wins, so "social science" comes before "science"
    const NAMES = [
        ['social', /\b(political science|pol ?sci|politics|civics)\b/, 'Political Science'],
        ['social', /\bhistory\b/, 'History'], ['social', /\bgeo(graphy)?\b/, 'Geography'], ['social', /\beco(nomics)?\b/, 'Economics'],
        ['social', /\b(social|sst|ss)\b/],
        ['it', /\b(it|information technology|computers?|402)\b/],
        ['pat', /\b(pat|physical activity|418)\b/],
        ['food-production', /\b(food|fp|409)\b/],
        ['science', /\bphy(sics)?\b/, 'Physics'], ['science', /\bchem(istry)?\b/, 'Chemistry'], ['science', /\bbio(logy)?\b/, 'Biology'],
        ['science', /\b(science|sci)\b/],
        ['maths', /\b(maths?|mathematics)\b/], ['english', /\b(english|eng)\b/], ['tamil', /\btamil\b|தமிழ்/]
    ];

    function match(subject, topics) {
        const words = clean(subject), fits = NAMES.filter(([id, name]) => name.test(words) && topics.some(t => t.id === id));
        if (!fits.length) return null;
        const topic = topics.find(t => t.id === fits[0][0]);
        return { topic, parts: fits.filter(f => f[0] === topic.id && f[2]).map(f => f[2]) };
    }

    // "Ch 1-4, 6 and 9 to 11" -> [1, 2, 3, 4, 6, 9, 10, 11]
    function numbers(text) {
        const found = [];
        String(text).replace(/(\d+)\s*(?:-|–|—|to)\s*(\d+)|\d+/gi, (all, from, to) => {
            if (!from) found.push(Number(all));
            else for (let n = Number(from); n <= Number(to) && n - from < 40; n++) found.push(n);
            return '';
        });
        return found;
    }

    // Chapter 4 is '4' in Maths, 'g4' in Geography, '4a' and '4b' in Physical Activity Trainer and 't4a' in Tamil
    const numberOf = unit => Number(String(unit.id).match(/\d+/)?.[0]);
    const pickNumbers = (units, text) => {
        const wanted = new Set(numbers(text));
        const right = units.filter(u => wanted.has(numberOf(u)));
        // "Physics 1, 2" can also mean the first and second Physics chapter
        return right.length || !wanted.size ? right : units.filter((u, i) => wanted.has(i + 1));
    };

    function chapters(topic, exam, parts) {
        const units = parts.length ? topic.units.filter(u => parts.includes(u.part)) : topic.units;
        const text = exam.portions || '', words = ` ${clean(text)} `;
        if (!words.trim()) return units;
        // By name: the whole short name, the title up to its colon, or a long word only that chapter has
        const long = u => clean(u.title).split(' ').filter(w => w.length > 5);
        const named = units.filter(u => [clean(String(u.short || '').replace(/^\d+\.\s*/, '')), clean(u.title.split(':')[0])].some(n => n.length > 2 && words.includes(` ${n} `))
            || long(u).some(w => words.includes(` ${w} `) && units.filter(o => long(o).includes(w)).length === 1));
        let counted = [];
        const names = [...new Set(units.map(u => u.part).filter(Boolean))];
        const places = names.map(part => [part, text.toLowerCase().indexOf(part.toLowerCase().slice(0, 5))]).filter(p => p[1] >= 0).sort((a, b) => a[1] - b[1]);
        if (places.length) {
            places.forEach(([part, at], i) => { // "History 1-3, Geography 2"
                const own = units.filter(u => u.part === part), bit = text.slice(at, places[i + 1]?.[1]), some = pickNumbers(own, bit);
                counted.push(...(some.length || named.some(u => u.part === part) ? some : own));
            });
        } else if (topic.id !== 'english' && (topic.id !== 'social' || parts.length === 1)) counted = pickNumbers(units, text);
        const chosen = units.filter(u => named.includes(u) || counted.includes(u));
        return chosen.length ? chosen : units;
    }

    // ---------- Dates ----------
    const keyOf = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const numberOfDay = key => Date.UTC(...key.split('-').map((n, i) => n - (i === 1))) / 86400000;
    const between = (from, to) => Math.round(numberOfDay(to) - numberOfDay(from));
    const later = (key, n) => new Date((numberOfDay(key) + n) * 86400000).toISOString().slice(0, 10);

    // ---------- Spreading the work ----------
    // groups: [{ left: days to the exam, jobs: [chapters still to do], last: what to do on the day before }], in any order.
    // Each day gets as many chapters as it takes to be ready for every exam, so the work is spread evenly.
    // today: the jobs already picked for today, when they shouldn't change any more
    function days(groups, today) {
        const queue = groups.filter(g => g.left > 0).sort((a, b) => a.left - b.left)
            .map(g => ({ ...g, room: Math.max(1, g.left - 1), jobs: g.jobs.filter(j => !today?.includes(j)) }));
        const plan = [], end = Math.max(0, ...queue.map(g => g.left));
        for (let day = 0; day < end; day++) {
            const jobs = day === 0 && today ? [...today] : [];
            if (day || !today) {
                let sum = 0, load = 0;
                queue.filter(g => g.room > day).forEach(g => {
                    sum += g.jobs.length;
                    load = Math.max(load, Math.ceil(sum / (g.room - day)));
                });
                queue.filter(g => g.room > day).forEach(g => jobs.push(...g.jobs.splice(0, load - jobs.length)));
                queue.filter(g => g.last && g.left - 1 === day).forEach(g => jobs.push(g.last));
            }
            plan.push({ day, jobs });
        }
        return plan;
    }

    window.LearnPlan = { match, chapters, days, keyOf, between, later };
})();
