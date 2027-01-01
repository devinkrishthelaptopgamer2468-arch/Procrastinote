// Reads what you type in Maths: is it right, and if not, what probably went wrong.
//   LearnCheck.answer(question, typed)   -> { right, unread, kind, say }
//   LearnCheck.working(question, lines)  -> { lines: [{ text, state }], right, kind, say }, and it stops at the first wrong line
// kind is one of the slip kinds in slips.js. A question's answer can be:
//   a value (12, {3|4}, 5√3 m), a few values (4 and 5), a point (3, −2), a ratio (1 : 2), an expression (x² − 2x − 15,
//   or ~x² − 2x − 15 if any multiple of it is right too), an equation, or words (secant / a secant: any of them will do)
// slips: [what someone might type, kind, what they probably did]. let: { x: 7 }, the real values of the letters.
(function () {
    'use strict';

    // ---------- Reading maths ----------
    const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹', SUB = '₀₁₂₃₄₅₆₇₈₉';
    const COUNT = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
    const digits = (text, set) => [...text].map(c => set.indexOf(c)).join('');

    function clean(text) {
        let s = String(text), before;
        do { before = s; s = s.replace(/\{([^{}|]*)\|([^{}|]*)\}/g, '(($1)/($2))'); } while (s !== before);
        return s.replace(/\*\*|[…"“”]/g, '').replace(/[−–—]/g, '-').replace(/[×·∙⋅]/g, '*').replace(/÷/g, '/').replace(/\[/g, '(').replace(/\]/g, ')')
            .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => `^${digits(m, SUP)}`).replace(/ⁿ/g, '^n').replace(/[₀₁₂₃₄₅₆₇₈₉]+/g, m => digits(m, SUB)).replace(/ₙ/g, 'n')
            .replace(/(\d)½/g, '($1+1/2)').replace(/½/g, '(1/2)').replace(/¼/g, '(1/4)').replace(/¾/g, '(3/4)')
            .replace(/(?:sqrt|root)\s*(?=[\d(√]|[a-z](?![a-z]))/gi, '√').replace(/(^|[^a-z])pi(?=[^a-z]|[rdhl]{1,2}(?![a-z])|$)/gi, '$1π')
            .replace(/theta/gi, 'θ').replace(/alpha/gi, 'α').replace(/beta/gi, 'β')
            .replace(/°|\bdeg(?:rees?)?\b|∠|\bangle\b|₹|\brs\.?(?=\s*\d)|\brupees?\b/gi, ' ')
            .replace(/(\d),(?=\d{3}(?!\d))/g, '$1')
            .replace(/([\d)π])\s*(?:sq\.?\s*|square\s+|cu\.?\s*|cubic\s+)?(?:cm|mm|km|m)(?:\s*\^\s*[23]|[23])?(?![a-z\d^])/g, '$1')
            .replace(/(\d)\s*[xX]\s*(?=\d)/g, '$1*').replace(/([\d)π])\s+[xX]\s+(?=[\d(√π])/g, '$1*'); // 2 x 3 means 2 × 3
    }

    const FN = /^(?:cosec|csc|sin|cos|tan|sec|cot)(?!t\b|e\b|ine|[a-z]{2})/i;
    function tokens(s) {
        const out = [];
        for (let i = 0; i < s.length;) {
            const rest = s.slice(i);
            let m;
            if ((m = rest.match(/^\s+/))) { i += m[0].length; continue; }
            const put = (t, text, v) => { out.push({ t, v, from: i, to: i + text.length }); i += text.length; };
            if ((m = rest.match(/^(?:\d+(?:\.\d+)?|\.\d+)/))) put('num', m[0], m[0]);
            else if ((m = rest.match(FN))) put('fn', m[0], m[0].toLowerCase().replace('csc', 'cosec'));
            else if ((m = rest.match(/^(?:[A-Z]{2,}(?![a-z])|[A-Za-z]{3,}|an(?![a-z])|S[nk](?![a-z])|[A-Za-zαβθ](?:_?\d+)?)/))) put('name', m[0], m[0].replace('_', ''));
            else if (/[-+*/^()√π%]/.test(rest[0])) put(rest[0], rest[0]);
            else return null; // something I can't read
        }
        return out;
    }

    // tight: 1/2x is 1/(2x), not half of x. People mean either, so both are tried
    function parse(text, tight) {
        const s = clean(text), ts = tokens(s);
        if (!ts?.length) return null;
        let i = 0;
        const is = t => ts[i]?.t === t;
        const starts = () => ['name', 'fn', '(', '√', 'π'].includes(ts[i]?.t);
        const node = (from, n) => ({ ...n, s: s.slice(from, ts[i - 1].to).trim() });
        function sum() {
            const from = ts[i]?.from;
            let a = product();
            while (a && (is('+') || is('-'))) {
                const op = ts[i++].t, b = product();
                a = b && node(from, { k: 'bin', op, a, b });
            }
            return a;
        }
        function side(first) { // things next to each other are multiplied
            const from = ts[i]?.from;
            let a = first();
            while (a && starts()) { const b = power(); a = b && node(from, { k: 'bin', op: '*', a, b }); }
            return a;
        }
        function product() {
            const from = ts[i]?.from;
            let a = side(signed);
            while (a && (is('*') || is('/'))) {
                const op = ts[i++].t, b = tight ? side(signed) : signed();
                a = b && node(from, { k: 'bin', op, a, b });
                while (a && starts()) { const c = power(); a = c && node(from, { k: 'bin', op: '*', a, b: c }); }
            }
            return a;
        }
        function signed() {
            const from = ts[i]?.from;
            if (is('+')) { i++; return signed(); }
            if (!is('-')) return power();
            i++;
            const a = signed();
            return a && node(from, { k: 'neg', a });
        }
        function power() {
            const from = ts[i]?.from;
            let a = atom();
            while (a && (is('^') || is('%'))) {
                if (ts[i++].t === '%') { a = node(from, { k: 'bin', op: '/', a, b: { k: 'num', v: 100, d: 0, s: '100' } }); continue; }
                const minus = is('-') && i++, b = atom();
                a = b && node(from, { k: 'pow', a, b: minus ? { k: 'neg', a: b, s: `-${b.s}` } : b });
            }
            return a;
        }
        function atom() {
            const t = ts[i];
            if (!t) return null;
            i++;
            if (t.t === 'num') return node(t.from, { k: 'num', v: Number(t.v), d: (t.v.split('.')[1] || '').length });
            if (t.t === 'π') return node(t.from, { k: 'pi' });
            if (t.t === 'name') return node(t.from, { k: 'name', v: t.v });
            if (t.t === '(') {
                const a = sum();
                if (!a || !is(')')) return null;
                i++;
                return { ...a, s: a.k === 'bin' ? `(${a.s})` : a.s };
            }
            if (t.t === '√') { const a = atom(); return a && node(t.from, { k: 'root', a }); }
            if (t.t === 'fn') {
                let e = 1;
                if (is('^') && ts[i + 1]?.t === 'num') { e = Number(ts[i + 1].v); i += 2; }
                let a = atom();
                if (a?.k === 'num' && is('name')) { const b = atom(); a = { k: 'bin', op: '*', a, b, s: a.s + b.s }; } // sin 2A
                return a && node(t.from, { k: 'fn', f: t.v, e, a });
            }
            return null;
        }
        const all = sum();
        return i === ts.length ? all : null;
    }

    // Both ways to read it, when they differ
    function readings(text) {
        const a = parse(text);
        return !a ? [] : /\/[^+*/-]*[a-zαβθ(√π]/i.test(clean(text)) ? [a, parse(text, true)].filter(Boolean) : [a];
    }

    let PI = Math.PI;
    const RAD = Math.PI / 180;
    function val(n, env = {}) {
        switch (n.k) {
            case 'num': return n.v;
            case 'pi': return PI;
            case 'name': return env[n.v] ?? NaN;
            case 'neg': return -val(n.a, env);
            case 'root': return Math.sqrt(val(n.a, env));
            case 'pow': return val(n.a, env) ** val(n.b, env);
            case 'fn': {
                const x = val(n.a, env) * RAD, sin = Math.sin(x), cos = Math.cos(x), over = (p, q) => (Math.abs(q) < 1e-9 ? NaN : p / q);
                return { sin, cos, tan: over(sin, cos), cot: over(cos, sin), sec: over(1, cos), cosec: over(1, sin) }[n.f] ** n.e;
            }
        }
        const a = val(n.a, env), b = val(n.b, env);
        return n.op === '+' ? a + b : n.op === '-' ? a - b : n.op === '*' ? a * b : b === 0 ? NaN : a / b;
    }

    function each(n, f) { f(n); if (n.a) each(n.a, f); if (n.b) each(n.b, f); }
    function names(...nodes) { const out = new Set(); nodes.forEach(n => each(n, x => { if (x.k === 'name') out.add(x.v); })); return out; }
    const places = n => { let d = 0; each(n, x => { if (x.d > d) d = x.d; }); return d; };
    const hasPi = n => { let yes = false; each(n, x => { if (x.k === 'pi') yes = true; }); return yes; };
    const near = (x, y, slack = 1e-7) => Math.abs(x - y) <= slack * Math.max(1, Math.abs(x), Math.abs(y));
    const PIES = [Math.PI, 22 / 7, 3.14];

    // true, false, or null when it can't be worked out. Rounded decimals are fine, and π can be 22/7 or 3.14
    function equal(a, b, env) {
        const d = Math.max(places(a), places(b)), results = (hasPi(a) || hasPi(b) ? PIES : [Math.PI]).map(p => {
            PI = p;
            const x = val(a, env), y = val(b, env);
            PI = Math.PI;
            return Number.isNaN(x) || Number.isNaN(y) ? null : near(x, y) || d > 1 && near(x, y, 0.002) || d > 0 && Math.abs(x - y) <= 0.51 * 10 ** -d;
        });
        return results.includes(true) ? true : results.includes(false) ? false : null;
    }

    // How a piece looks in a sentence
    const SIGNS = { '-': '−', '*': '×' };
    const show = n => n.s.replace(/^\((.*)\)$/, (all, inside) => (/^[^()]*$/.test(inside) ? inside : all)).replace(/\^(\d+)/g, (m, p) => [...p].map(c => SUP[c]).join('')).replace(/[-*]/g, c => SIGNS[c]);

    // ---------- Is the answer right? ----------
    const plainWords = text => text.toLowerCase().replace(/[^a-z\s]/g, ' ').replace(/\b(?:the|a|an|it|is|its|are|they|be|will)\b/g, ' ').replace(/\s+/g, ' ').trim();
    const label = text => text.replace(/^.*[=≈]/, '').replace(/^\s*(?:answer|ans)\b\s*:?/i, '').trim();
    const pieces = text => text.replace(/^±\s*(.+)$/, '$1, −$1').replace(/(\d)\s+(?=[-−]?\d)/g, '$1,').split(/,|;|&|\band\b|\bor\b/i).map(label).filter(Boolean);
    const inBrackets = text => text.replace(/^[^(]*=/, '').trim().replace(/^\(|\)$/g, '').split(/,/).map(t => t.trim());

    const specs = new Map();
    function specOf(answer) {
        if (specs.has(answer)) return specs.get(answer);
        const many = answer[0] === '~', text = answer.replace('~', '');
        const kind = /^[a-z][a-z' /-]*$/i.test(text) && /[a-z]{3}|[A-Z]{2}|\//.test(text) ? 'words' : /\d\s*:\s*\d/.test(text) ? 'ratio' : /^\(.*,.*\)$/.test(text) ? 'point'
            : / (?:and|or) /.test(text) ? 'set' : /=/.test(text) ? 'equation' : 'maths';
        const spec = { kind, many, text };
        if (kind === 'words') spec.words = text.split('/').map(plainWords);
        if (kind === 'ratio') spec.sides = text.split(':').map(t => parse(t));
        if (kind === 'point') spec.parts = inBrackets(text).map(t => parse(t));
        if (kind === 'set') spec.parts = text.split(/ (?:and|or) /).map(t => parse(t));
        if (kind === 'equation') spec.sides = text.split('=').map(t => parse(t));
        if (kind === 'maths') { spec.node = parse(text); spec.value = !names(spec.node).size; spec.power = (text.match(/[cm]m?([²³])$/) || [])[1]; }
        specs.set(answer, spec);
        return spec;
    }

    // Values to try letters with. Angles stay between 20° and 70°
    const TRIES = [[23, 1.37], [31, 2.71], [44, 0.83], [52, 3.19], [67, 1.93]];
    function tries(nodes) {
        const angles = new Set(), all = [...names(...nodes)];
        nodes.forEach(n => each(n, x => { if (x.k === 'fn') names(x.a).forEach(v => angles.add(v)); }));
        return TRIES.map(([angle, number]) => Object.fromEntries(all.map((v, i) => [v, angles.has(v) ? angle + i * 1.7 : number + i * 0.61])));
    }
    // The same for every value of the letters. many: one can be a multiple of the other
    function alike(a, b, many) {
        const pairs = tries([a, b]).map(env => [val(a, env), val(b, env)]);
        if (pairs.some(p => p.some(Number.isNaN))) return false;
        if (!many) return pairs.every(([x, y]) => near(x, y, 1e-6));
        const times = pairs[0][0] / pairs[0][1];
        return Math.abs(times) > 1e-9 && Number.isFinite(times) && pairs.every(([x, y]) => near(x, y * times, 1e-6));
    }
    const minus = (a, b) => ({ k: 'bin', op: '-', a, b, s: '' });

    // Distance between two words: 1 = one letter added, missing or different
    function oneSlipOfThePen(a, b) {
        if (Math.abs(a.length - b.length) > 1 || Math.min(a.length, b.length) < 5) return false;
        let i = 0, j = a.length, k = b.length;
        while (i < j && i < k && a[i] === b[i]) i++;
        while (j > i && k > i && a[j - 1] === b[k - 1]) { j--; k--; }
        return j - i <= 1 && k - i <= 1;
    }

    // { right } or { unread }, and sometimes say: a small thing to know even though it's right
    function test(spec, typed) {
        const text = typed.trim();
        if (spec.kind === 'words') {
            const t = plainWords(text);
            if (/^(?:yes|no)$/.test(spec.words[0]) && /^(?:yes|no)\b/.test(t)) return { right: t.split(' ')[0] === spec.words[0] };
            return { right: spec.words.includes(t), close: spec.words.some(w => oneSlipOfThePen(w, t)), unread: !t };
        }
        if (spec.kind === 'set') {
            const got = pieces(text).map(t => parse(t));
            if (!got.length || got.some(n => !n || names(n).size)) return { unread: true };
            const hit = got.map(n => spec.parts.findIndex(p => equal(n, p))), found = new Set(hit.filter(i => i >= 0));
            return { right: !hit.includes(-1) && found.size === spec.parts.length, some: !hit.includes(-1), flipped: got.length === spec.parts.length && got.every(n => spec.parts.some(p => near(val(n), -val(p)))) };
        }
        if (spec.kind === 'point') {
            const got = inBrackets(text).map(t => parse(label(t)));
            if (got.length !== 2 || got.some(n => !n || names(n).size)) return { unread: true };
            const hit = got.map((n, i) => equal(n, spec.parts[i]));
            return { right: hit.every(Boolean), hit, swapped: equal(got[0], spec.parts[1]) && equal(got[1], spec.parts[0]), signs: got.map((n, i) => !hit[i] && near(val(n), -val(spec.parts[i]))) };
        }
        if (spec.kind === 'ratio') {
            const got = label(text).split(/:|\bto\b/i).map(t => parse(t));
            if (got.length > 2 || got.some(n => !n || names(n).size)) return { unread: true };
            const x = got.length === 2 ? val(got[0]) / val(got[1]) : val(got[0]), y = val(spec.sides[0]) / val(spec.sides[1]);
            return { right: near(x, y), swapped: near(x, 1 / y) };
        }
        if (spec.kind === 'equation') {
            const got = (text.includes('=') ? text.split('=') : [text, '0']).map(t => parse(t));
            if (got.length !== 2 || got.some(n => !n)) return { unread: true };
            return { right: alike(minus(...got), minus(...spec.sides), true), say: text.includes('=') ? '' : 'Write "= 0" at the end, so that it\'s an equation.', nodes: [minus(...got)], target: minus(...spec.sides), many: true };
        }
        let t = label(text);
        if (spec.value) t = t.replace(/^(?:none|no|never)$/i, '0').replace(new RegExp(`\\b(?:${COUNT.join('|')})\\b`, 'gi'), w => COUNT.indexOf(w.toLowerCase()));
        let got = readings(t);
        if (!got.length) return { unread: true };
        if (spec.value) {
            if (names(got[0]).size) return { unread: true };
            const x = val(got[0]), y = val(spec.node), d = places(got[0]), pi = hasPi(got[0]) !== hasPi(spec.node);
            const exact = got.some(n => near(val(n), y)), power = (t.match(/(?:cm|mm|km|m)\s*\^?\s*([23²³])?\s*$/) || [0, null])[1];
            const right = exact || pi && got.some(n => equal(n, spec.node)) || d > 1 && Math.abs(x - y) <= 0.51 * 10 ** -d;
            const unit = right && spec.power && power !== null && power?.replace('2', '²').replace('3', '³') !== spec.power;
            return { right, x, y, say: unit ? `Watch the unit: it's ${spec.text.match(/[cm]m?[²³]$/)[0]}.` : right && !exact && !pi ? `That's the rounded answer. In the exam, leave it as ${spec.text} unless it asks for a decimal.` : '' };
        }
        // x2 for x², and capitals, are fine
        const forms = [t, t.replace(/([a-z])([23])(?!\d)/gi, '$1^$2'), t.toLowerCase(), t.toLowerCase().replace(/([a-z])([23])(?!\d)/g, '$1^$2')];
        got = forms.flatMap(readings);
        return { right: got.some(n => alike(n, spec.node, spec.many)), nodes: got, target: spec.node, many: spec.many };
    }

    const EXPECTS = {
        words: 'a word or two', set: 'both answers, like 2 and 5', point: 'a point, like (2, −3)', ratio: 'a ratio, like 2 : 3',
        equation: 'an equation, like x² − 3x + 2 = 0', maths: 'maths, like 3x² − 2', value: 'a number, like 12, 3/4 or 2√3'
    };

    function answer(q, typed) {
        const spec = specOf(q.answer), t = test(spec, typed);
        if (t.right) return { right: true, say: t.say || '' };
        for (const [wrong, kind, say] of q.slips || []) if (test(specOf(wrong), typed).right) return { right: false, kind, say };
        if (t.close) return { right: true, say: 'Check your spelling in the exam.' };
        if (t.unread) return { unread: true, say: `I can't read that. Type ${EXPECTS[spec.value ? 'value' : spec.kind]}.` };
        const no = (kind, say) => ({ right: false, kind, say });
        if (t.some) return no('stop', 'That\'s one of them, but there\'s another.');
        if (t.flipped) return no('sign', 'Right numbers, wrong signs. Put one of yours back into the question and see.');
        if (t.swapped) return no('read', spec.kind === 'point' ? 'Right numbers, wrong way round. x comes first, then y.' : 'Right numbers, wrong way round. Which one does the question name first?');
        if (spec.kind === 'point') {
            if (t.signs.some(Boolean)) return no('sign', `Check the sign of ${t.signs[0] ? 'x' : 'y'}.`);
            if (t.hit.some(Boolean)) return no('calc', `${t.hit[0] ? 'x' : 'y'} is right. Work out ${t.hit[0] ? 'y' : 'x'} again.`);
        }
        if (t.nodes) {
            for (const n of t.nodes) for (const s of slipsIn(n, true)) if (s.flip && alike(s.n, t.target, t.many)) return no('sign', `Almost. Check the sign of ${show(s.flip)}.`);
        }
        if (spec.value) {
            const { x, y } = t, is = z => near(x, z);
            if (y && is(-y)) return no('sign', 'Right size, wrong sign. Go back and circle every minus.');
            if (/probability/i.test(q.q) && (x > 1 || x < 0)) return no('idea', 'A probability is always from 0 to 1. What you want goes on top, and everything that can happen goes below.');
            if (y && Math.abs(y) !== 1 && is(1 / y)) return no('idea', 'It\'s upside down. Check what goes on top.');
            if (Math.abs(y) !== 1 && y && is(y * y)) return no('stop', 'That\'s the square of it. Take the square root at the end.');
            if (y && (is(2 * y) || is(y / 2))) return no('calc', `That's exactly ${is(2 * y) ? 'double' : 'half'} of it. Look for a 2 you ${is(2 * y) ? 'forgot to divide by, or used twice' : 'left out'}.`);
            if (y && (is(10 * y) || is(y / 10) || is(100 * y) || is(y / 100))) return no('calc', 'The decimal point is in the wrong place.');
            if (Number.isInteger(x) && Number.isInteger(y) && Math.abs(x - y) === 1) return no('calc', 'You\'re only 1 away. Count or add it again.');
        }
        return no('', '');
    }

    // ---------- What one small slip turns a line into ----------
    // Yields { n: the line with the slip in it, kind, say }. down: this part sits behind a minus sign
    function* slipsIn(n, algebra, down) {
        yield* slipsHere(n, algebra, down);
        if (n.a) for (const s of slipsIn(n.a, algebra, n.k === 'neg' ? !down : n.op === '*' || n.op === '/' ? down : false)) yield { ...s, n: { ...n, a: s.n } };
        if (n.b) for (const s of slipsIn(n.b, algebra, n.op === '-' ? true : n.op === '*' ? down || n.a.k === 'neg' : false)) yield { ...s, n: { ...n, b: s.n } };
    }

    function* slipsHere(n, algebra, down) {
        const bin = (op, a, b) => ({ k: 'bin', op, a, b, s: n.s }), isSum = x => x.k === 'bin' && (x.op === '+' || x.op === '-');
        const a = n.a && show(n.a), b = n.b && show(n.b);
        if (isSum(n)) {
            yield { n: bin(n.op === '+' ? '-' : '+', n.a, n.b), flip: n.b, kind: 'sign', say: n.op === '-' && n.b.k === 'neg' ? `Taking away ${b} is the same as adding ${show(n.b.a)}.`
                : down ? `The minus in front of the bracket flips every sign inside it. Check ${b}.`
                    : algebra ? `Check the sign of ${b}. When something moves to the other side of the equals sign, its sign changes.`
                        : n.op === '-' ? `You added ${b}. It should be taken away.` : `You took ${b} away. It should be added.` };
            if (algebra) yield { n: bin(n.op, { k: 'neg', a: n.a, s: `-${n.a.s}` }, n.b), flip: n.a, kind: 'sign', say: `Check the sign of ${a}.` };
            if (n.b.k === 'bin' && n.b.op !== n.op && !isSum(n.b)) yield { n: { ...n.b, a: bin(n.op, n.a, n.b.a) }, kind: 'calc', say: 'Multiply and divide first. Add and take away after that.' };
        }
        if (n.k === 'neg') yield { n: n.a, flip: n.a, kind: 'sign', say: n.a.k === 'neg' ? 'Two minus signs make a plus.' : `Don't lose the minus in front of ${a}.` };
        if (n.op === '*') {
            const [x, y] = isSum(n.b) ? [n.a, n.b] : [n.b, n.a];
            if (isSum(y) && !isSum(x)) yield { n: bin(y.op, bin('*', x, y.a), y.b), kind: 'idea', say: `Multiply everything in the bracket by ${show(x)}, not only the first part.` };
            const under = [n.a, n.b].filter(x => x.k === 'neg').length;
            if (under) yield { n: { k: 'neg', a: n, s: `-${n.s}` }, kind: 'sign', say: under === 2 ? 'A minus times a minus is a plus.' : 'A minus times a plus is a minus.' };
            if (!algebra) yield { n: bin('+', n.a, n.b), kind: 'idea', say: `You added ${a} and ${b}. They should be multiplied.` };
        }
        if (n.op === '/') {
            if (isSum(n.a)) {
                yield { n: bin(n.a.op, n.a.a, bin('/', n.a.b, n.b)), kind: 'idea', say: `All of the top is divided by ${b}, not only the last part.` };
                yield { n: bin(n.a.op, bin('/', n.a.a, n.b), n.a.b), kind: 'idea', say: `All of the top is divided by ${b}, not only the first part.` };
            }
            yield { n: bin('/', n.b, n.a), kind: 'idea', say: `That's upside down. It's ${a} over ${b}.` };
            if (!algebra) yield { n: bin('*', n.a, n.b), kind: 'idea', say: `You multiplied by ${b}. It should be divided.` };
        }
        if (n.k === 'pow' && n.b.v === 2) {
            if (isSum(n.a)) for (const op of ['+', '-']) yield { n: bin(op, { ...n, a: n.a.a }, { ...n, a: n.a.b }), kind: 'idea', say: `(${a})² has a middle part too. Write the bracket twice and multiply it out.` };
            const base = isSum(n.a) ? `(${a})` : a;
            yield { n: bin('*', n.a, n.b), kind: 'calc', say: `${base}² means ${base} × ${base}, not ${base} × 2.` };
            yield { n: { k: 'neg', a: n, s: `-${n.s}` }, kind: 'sign', say: 'A square is never negative: a minus times a minus is a plus.' };
            yield { n: n.a, kind: 'calc', say: `Don't forget to square ${a}.` };
        }
        if (n.k === 'root') {
            yield { n: n.a, kind: 'stop', say: 'Don\'t forget the square root.' };
            if (isSum(n.a)) yield { n: bin(n.a.op, { ...n, a: n.a.a }, { ...n, a: n.a.b }), kind: 'idea', say: 'Work out everything under the root first. You can\'t take the root of each part.' };
            yield { n: bin('/', n.a, { k: 'num', v: 2, d: 0, s: '2' }), kind: 'idea', say: 'A square root isn\'t half. Ask what times itself makes the number.' };
        }
        if (n.k === 'fn') {
            for (const f of ['sin', 'cos', 'tan']) if (f !== n.f) yield { n: { ...n, f }, kind: 'idea', say: `That's what ${f} gives. This line has ${n.f} ${a}.` };
            if (n.e === 2) yield { n: { ...n, e: 1 }, kind: 'calc', say: `Don't forget to square ${n.f} ${a}.` };
        }
        if (algebra && n.k === 'name') yield { n: { k: 'num', v: 0, d: 0, s: '0' }, kind: 'calc', say: `A plain ${n.v} counts as 1${n.v}. Don't lose it.` };
    }

    // ---------- Your working, line by line ----------
    // Which values of the letter make a = b? { roots }, { all: true }, or null if it can't tell
    function solve(a, b, letter, env) {
        const below = [];
        [a, b].forEach(n => each(n, x => { if (x.op === '/' && names(x.b).has(letter)) below.push(x.b); }));
        const under = e => below.reduce((p, n) => p * val(n, e), 1);
        const f = t => { const e = { ...env, [letter]: t }; return (val(a, e) - val(b, e)) * under(e); };
        const xs = [-3.1, -1.7, -0.6, 0.9, 2.3, 4.4, 7.2], ys = xs.map(f);
        if (ys.every(Number.isFinite)) {
            const c1 = (ys[1] - ys[0]) / (xs[1] - xs[0]), A = ((ys[2] - ys[1]) / (xs[2] - xs[1]) - c1) / (xs[2] - xs[0]);
            const B = c1 - A * (xs[0] + xs[1]), C = ys[0] - c1 * xs[0] + A * xs[0] * xs[1], size = Math.max(...ys.map(Math.abs), 1);
            if (xs.every((x, i) => Math.abs(A * x * x + B * x + C - ys[i]) < size * 1e-7)) {
                const none = size * 1e-9;
                if (Math.abs(A) < none && Math.abs(B) < none) return Math.abs(C) < none ? { all: true } : { roots: [] };
                const D = B * B - 4 * A * C, r = Math.sqrt(Math.max(0, D));
                const roots = Math.abs(A) < none ? [-C / B] : D < -none ? [] : [(-B - r) / (2 * A), (-B + r) / (2 * A)];
                return { roots: roots.filter(x => Math.abs(under({ ...env, [letter]: x })) > 1e-9) };
            }
        }
        const roots = []; // not a quadratic: walk along and look for where it crosses 0
        for (let x = -400.137, y = f(x); x < 400; x += 0.5) {
            let p = x, q = x + 0.5, last = f(q);
            if (Number.isFinite(y) && Number.isFinite(last) && y * last < 0) {
                for (let i = 0; i < 50; i++) { const m = (p + q) / 2, v = f(m); if (v * y > 0) p = m; else q = m; }
                if (Math.abs(f(p)) < 1e-4) roots.push(p);
            }
            y = last;
        }
        return roots.length ? { roots } : null;
    }

    const within = (some, all, slack) => some.every(r => all.some(s => near(r, s, slack)));
    const fits = (now, before, slack) => (now.length && before.length ? within(now, before, slack) || within(before, now, slack) : now.length === before.length);

    // The letters whose values the question gives away: "Find k" and its answer
    function knownIn(q) {
        if (!q.answer) return { ...q.let };
        const asked = q.q.match(/(?:\bfind|\bwhat is|\bvalue of|\bthen|\bso) ([a-zθ])(?: is)?[.?]?$/i), spec = specOf(q.answer);
        return { ...(asked && spec.value ? { [asked[1]]: val(spec.node) } : {}), ...q.let };
    }

    function working(q, text) {
        const known = knownIn(q), found = {}, before = {}, out = [];
        let bad = null, last = null, read = 0;

        // Is this line true, and does it follow from the last one with the same letter?
        function pair(a, b) {
            const letters = names(a, b), unknown = [...letters].filter(v => !(v in known));
            if (!letters.size) {
                const same = equal(a, b, {});
                if (same === false) return numbersSay(a, b);
                return null;
            }
            if (!unknown.length && equal(a, b, known) === false) {
                const v = letters.size === 1 && [...letters][0], now = v && solve(a, b, v, {});
                return v && before[v] && now?.roots ? stepSay(before[v], { a, b, roots: now.roots }, v, {}) : lineSay();
            }
            const free = unknown.length > 1 ? unknown.filter(v => !(v in found)) : unknown.length ? unknown : letters.size === 1 ? [...letters] : [];
            if (free.length !== 1 || /^[a-z]{3,}/i.test(free[0]) && !/^[A-Z]+$/.test(free[0])) return null; // a formula, or a name like "height"
            return { letter: free[0], a, b, env: { ...found, ...known, [free[0]]: undefined } };
        }

        function check(line) {
            const body = line.replace(/^\s*(?:\d+[.)]\s+|step\s*\d+\s*[:.)]?|so\b|then\b|therefore\b|hence\b|∴|=>|⇒)\s*/i, '');
            const sets = {};
            for (const piece of body.split(/=>|⇒|→|∴|;|\s(?:so|and|or|then|gives)\s|,(?![^(]*\))/i)) {
                const sides = piece.split(/[=≈]/).map((t, i) => (!i && !t.trim() && last ? last : readings(t)));
                last = sides[sides.length - 1].length ? sides[sides.length - 1] : last;
                if (sides.length < 2 || /[<>≤≥≠]/.test(piece)) continue;
                const clear = sides.filter(s => s.length);
                for (let i = 1; i < clear.length; i++) {
                    read++;
                    const ways = clear[i - 1].flatMap(a => clear[i].map(b => pair(a, b)));
                    if (ways.includes(null)) continue;
                    const steps = ways.filter(w => w.letter);
                    if (!steps.length) return ways[0];
                    const ok = steps.map(s => ({ ...s, ...solve(s.a, s.b, s.letter, s.env) })).filter(s => s.roots);
                    if (!ok.length) continue;
                    const v = ok[0].letter, prev = before[v], slack = s => ([s.a, s.b, prev?.a, prev?.b].some(n => n && (places(n) || hasPi(n))) ? 0.006 : 1e-6);
                    const plain = ok[0].a.k === 'name' && !names(ok[0].b).size;
                    if (plain) { (sets[v] ||= []).push(ok[0]); continue; } // x = 2 or x = 3: look at them together
                    const fit = ok.find(s => !prev || fits(s.roots, prev.roots, slack(s)));
                    if (!fit) return stepSay(prev, ok[0], v, ok[0].env);
                    before[v] = fit;
                }
            }
            for (const [v, list] of Object.entries(sets)) {
                const roots = list.flatMap(s => s.roots), prev = before[v], now = { ...list[0], roots, given: list[0].b.k === 'num' };
                const slack = prev && [list[0].b, prev.a, prev.b].some(n => places(n) || hasPi(n)) ? 0.006 : 1e-6;
                if (prev && !(prev.given && now.given) && !fits(roots, prev.roots, slack)) return stepSay(prev, now, v, now.env);
                before[v] = now;
                if (roots.length === 1) found[v] = roots[0];
            }
            return null;
        }

        text.split('\n').map(t => t.trim()).filter(Boolean).forEach(line => {
            if (bad) { out.push({ text: line, state: 'after' }); return; }
            const had = read;
            bad = check(line);
            out.push({ text: line, state: bad ? 'slipped' : read > had ? 'fine' : '' });
        });
        if (bad) return { lines: out, kind: bad.kind, say: bad.say };
        if (!read) return { lines: out, say: 'I can\'t find any sums in there to check. Put one step on each line, like 2x + 3 = 11.' };
        if (!q.answer) return { lines: out, right: true, say: 'Every line I can read follows from the one before. Now check it against the points.' };
        const end = out[out.length - 1].text, spec = specOf(q.answer), got = Object.values(before).map(s => s.roots);
        const there = test(spec, end).right || spec.value && got.some(r => r.length === 1 && near(r[0], val(spec.node), 1e-4))
            || spec.kind === 'set' && got.some(r => r.length === spec.parts.length && spec.parts.every(p => r.some(x => near(x, val(p), 1e-4))));
        return there ? { lines: out, right: true, say: 'Every line I can read is right, and it ends at the answer.' }
            : { lines: out, kind: 'idea', say: 'These lines follow from each other, so your sums are fine. The slip is at the start: is it the right rule, and does line 1 say what the question says?' };
    }

    // a = b, but it isn't. What did they do?
    function numbersSay(a, b) {
        for (const [from, to] of [[a, b], [b, a]]) for (const s of slipsIn(from, false)) if (equal(s.n, to, {})) return { kind: s.kind, say: s.say };
        return { kind: 'calc', say: `${show(a)} doesn't make ${show(b)}. Work it out again, one small step at a time.` };
    }

    // The letters' real values don't fit, and nothing came before it to compare with
    const lineSay = () => ({ kind: 'read', say: 'This line doesn\'t fit the question. Read the question again, and check each number and each sign in it.' });

    // The line before was fine and this one isn't
    function stepSay(was, now, v, env) {
        const same = (p, q) => p.length === q.length && within(p, q, 1e-5) && within(q, p, 1e-5), to = now.roots;
        for (const [x, y, z, w] of [[was.a, now.a, was.b, now.b], [was.b, now.b, was.a, now.a]]) { // one side is the same, and the other is a sum
            if (names(x).size && !names(z, w).size && alike(x, y)) return numbersSay(z, w);
        }
        for (const side of ['a', 'b']) {
            for (const s of slipsIn(was[side], true)) {
                const r = solve(side === 'a' ? s.n : was.a, side === 'b' ? s.n : was.b, v, env);
                if (r?.roots && same(r.roots, to)) return { kind: s.kind, say: s.say };
            }
        }
        if (to.length === 2 && same(to.map(r => -r), was.roots)) return { kind: 'sign', say: `The signs are the wrong way round. If ${v} − 2 = 0, then ${v} is +2.` };
        if (!names(was.b).size && names(was.a).size === 1 && to.length === 1) { // 5x = 15
            const c = val(was.b), none = val(was.a, { [v]: 0 }), k = val(was.a, { [v]: 1 }) - none;
            if (Math.abs(none) < 1e-9 && near(val(was.a, { [v]: 3 }), 3 * k)) {
                if (near(to[0], k / c)) return { kind: 'idea', say: `You divided the wrong way round. It's ${show(was.b)} ÷ ${+k.toFixed(3)}.` };
                if ([c - k, c + k, c * k].some(x => near(x, to[0]))) return { kind: 'idea', say: `${show(was.a)} means ${+k.toFixed(3)} times ${v}. To undo that, divide by ${+k.toFixed(3)}.` };
            }
        }
        return { kind: 'calc', say: 'The line above is fine, but something changed here. Check each sign, and each number you moved.' };
    }

    window.LearnCheck = { answer, working, parse, val: text => { const n = parse(text); return n ? val(n) : NaN; } };
})();
