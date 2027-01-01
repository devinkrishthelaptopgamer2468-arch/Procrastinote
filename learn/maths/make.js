// Makes new Maths questions: every maker picks its own numbers, so you don't see the same question twice.
// MAKERS: chapter -> functions that return [question, answer, why, slips], the same shape as in the chapter files.
// A question is kept as its chapter, maker and seed (like ~4.2.81734), and the same seed always makes the same question,
// so My mistakes can bring it back. Add new makers at the END of a chapter's list, or old mistakes turn into other questions.
(function () {
    'use strict';

    // ---------- Picking numbers ----------
    let next = Math.random; // swapped for a seeded one while a question is made
    function seeded(seed) {
        let a = seed >>> 0;
        return () => {
            a = (a + 0x6D2B79F5) | 0;
            let t = Math.imul(a ^ (a >>> 15), 1 | a);
            t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
            return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
        };
    }
    const R = (a, b) => a + Math.floor(next() * (b - a + 1)); // a whole number from a to b
    const pick = list => list[R(0, list.length - 1)];
    const not0 = (a, b) => { let n; do n = R(a, b); while (!n); return n; };
    const two = (a, b, ok = () => true) => { let x, y; do { x = R(a, b); y = R(a, b); } while (x === y || !ok(x, y)); return [x, y]; };

    // ---------- Writing maths ----------
    const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
    const lcm = (a, b) => a / gcd(a, b) * b;
    const n = x => String(+(+x).toFixed(4)).replace('-', '−');
    const b = x => (x < 0 ? `(${n(x)})` : n(x)); // in brackets when it's negative
    const fr = (p, q) => { const g = gcd(p, q) * Math.sign(q); p /= g; q /= g; return q === 1 ? n(p) : `${p < 0 ? '−' : ''}{${Math.abs(p)}|${q}}`; };
    const co = k => (k === 1 ? '' : k === -1 ? '−' : n(k)); // 1x is x
    const plus = (k, name = '') => (!k ? '' : ` ${k < 0 ? '−' : '+'} ${name ? co(Math.abs(k)) : Math.abs(k)}${name}`);
    const quad = (x2, x1, x0) => `${co(x2)}x²${plus(x1, 'x')}${plus(x0)}`;
    const line = (x1, y1) => `${co(x1)}x${plus(y1, 'y')}`;
    const at = (x, y) => `(${n(x)}, ${n(y)})`;
    const both = (x, y) => `${n(x)} and ${n(y)}`;
    const root = k => { let out = 1; for (let i = 2; i * i <= k; i++) while (k % (i * i) === 0) { k /= i * i; out *= i; } return k === 1 ? n(out) : `${out === 1 ? '' : out}√${k}`; };
    const primes = k => { const out = []; for (let p = 2; k > 1; p++) while (k % p === 0) { out.push(p); k /= p; } return out; };
    const powers = k => { const f = primes(k); return [...new Set(f)].map(p => { const c = f.filter(x => x === p).length; return `${p}${c > 1 ? '⁰¹²³⁴⁵⁶⁷⁸⁹'[c] : ''}`; }).join(' × '); };
    const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [20, 21, 29], [15, 20, 25], [10, 24, 26]];
    const PARTS = [[2, 3], [3, 4], [2, 5], [3, 5], [4, 5], [5, 6], [3, 7], [4, 7], [5, 7], [5, 8]]; // no shared factor
    const PI7 = 22 / 7;

    const MAKERS = {
        1: [
            () => { const g = pick([6, 8, 10, 12, 14, 15, 18, 20]), [p, q] = pick(PARTS), x = g * p, y = g * q;
                return [`Find the HCF of ${x} and ${y}.`, n(g), `${x} = ${powers(x)} and ${y} = ${powers(y)}. What they share makes ${g}.`, [[n(lcm(x, y)), 'idea', 'That\'s the LCM. The HCF takes only what both numbers share.'], [n(g / primes(g)[0]), 'calc', 'That divides both, but a bigger number does too. You missed a prime.']]]; },
            () => { const g = pick([2, 3, 4, 5, 6, 8]), [p, q] = pick(PARTS), x = g * p, y = g * q;
                return [`Find the LCM of ${x} and ${y}.`, n(lcm(x, y)), `${x} = ${powers(x)} and ${y} = ${powers(y)}. The greatest powers make ${lcm(x, y)}.`, [[n(g), 'idea', 'That\'s the HCF. The LCM is at least as big as the bigger number.'], [n(x * y), 'idea', 'You multiplied them. What they share counts only once.']]]; },
            () => { const h = pick([4, 6, 8, 9, 12, 14]), [p, q] = pick(PARTS), x = h * p, y = h * q, l = h * p * q;
                return [`The HCF of two numbers is ${h} and their LCM is ${l}. One number is ${x}. Find the other.`, n(y), `${h} × ${l} ÷ ${x} = ${y}.`, [[n(l / x), 'idea', 'You left out the HCF. The rule is HCF × LCM = one number × the other.'], [n(l / h), 'idea', 'You divided the LCM by the HCF. Multiply them, then divide by the number you know.']]]; },
            () => { const g = pick([12, 15, 18, 20, 24, 30]), [p, q] = pick(PARTS), r = R(1, 5), s = R(6, 10), x = g * p + r, y = g * q + s;
                return [`Find the greatest number that divides ${x} and ${y}, leaving remainders ${r} and ${s}.`, n(g), `Take the remainders away: ${g * p} and ${g * q}. Their HCF is ${g}.`, [[n(gcd(x, y)), 'read', 'You took the HCF of the numbers as they are. Take the remainders away first.'], [n(lcm(g * p, g * q)), 'idea', 'That\'s the LCM. "Greatest number that divides" means HCF.']]]; },
            () => { const g = pick([3, 4, 5, 6]), [p, q] = pick(PARTS), x = g * p, y = g * q, l = lcm(x, y);
                return [`Two bells ring every ${x} minutes and every ${y} minutes. They ring together now. After how many minutes do they next ring together?`, n(l), `The LCM of ${x} and ${y} is ${l}.`, [[n(g), 'idea', 'That\'s the HCF. You need a number that\'s in both times tables.'], [n(x * y), 'calc', 'They do ring together then, but not for the first time.'], [n(x + y), 'idea', 'Adding doesn\'t help. Look for a number that\'s in both times tables.']]]; },
            () => { const g = pick([8, 12, 14, 15, 16, 18, 24]), [p, q] = pick(PARTS), x = g * p, y = g * q;
                return [`Two ropes, ${x} cm and ${y} cm long, are cut into equal pieces with none left over. What's the longest each piece can be, in cm?`, n(g), `"Longest" means HCF. The HCF of ${x} and ${y} is ${g}.`, [[n(lcm(x, y)), 'idea', 'That\'s the LCM. A piece can\'t be longer than the rope.']]]; },
            () => { const k = pick([72, 108, 120, 144, 200, 240, 300, 360, 500, 540, 600, 720]), f = primes(k);
                return [`Write ${k} as a product of primes. What do the powers add up to?`, n(f.length), `${k} = ${powers(k)}, and the powers add up to ${f.length}.`, [[n(new Set(f).size), 'read', 'That\'s how many different primes there are. Add their powers.'], [n(f.reduce((s, x) => s + x, 0)), 'read', 'You added the primes. Add the small numbers above them.']]]; },
            () => { const x = R(3, 9), r = pick([2, 3, 5, 6, 7].filter(k => k < x * x));
                return [`Work out (${x} + √${r})(${x} − √${r}).`, n(x * x - r), `It is ${x}² − (√${r})² = ${x * x} − ${r} = ${x * x - r}, which is rational.`, [[n(x * x + r), 'sign', `(√${r})² is taken away here, not added.`], [n(x * x - r * r), 'calc', `(√${r})² is ${r}, not ${r * r}.`]]]; },
            () => { const g = pick([2, 4, 6]), [p, q] = pick(PARTS), x = g * p, y = g * q, l = lcm(x, y);
                return [`Plates come in packs of ${x} and cups in packs of ${y}. You want the same number of both, and as few as you can. How many packs of plates do you buy?`, n(l / x), `The LCM is ${l}, and ${l} ÷ ${x} = ${l / x} packs.`, [[n(l), 'stop', `That's how many plates. Divide by ${x} to get the packs.`], [n(l / y), 'read', 'That\'s the packs of cups.']]]; },
            () => { const [p, s] = two(1, 4), [q, t] = two(1, 4), up = k => '⁰¹²³⁴'[k].replace('¹', ''), best = Math.max, big = `a${up(best(p, s))}b${up(best(q, t))}`, small = `a${up(Math.min(p, s))}b${up(Math.min(q, t))}`;
                return [`a and b are primes. Find the LCM of a${up(p)}b${up(q)} and a${up(s)}b${up(t)}.`, big, `Take the greatest power of each: ${big}.`, [[small, 'idea', 'That\'s the HCF. For the LCM take the greatest power of each.']]]; }
        ],
        2: [
            () => { const [p, q] = two(-9, 9, (x, y) => x && y && x + y);
                return [`Find the zeroes of ${quad(1, -p - q, p * q)}.`, both(p, q), `They add to ${n(p + q)} and multiply to ${n(p * q)}.`, [[both(-p, -q), 'sign', `The signs are flipped. x − 2 = 0 gives x = +2. Put ${n(-p)} back in and see.`]]]; },
            () => { const a = R(2, 5), s = not0(-6, 6), c = not0(-9, 9);
                return [`Find the sum of the zeroes of ${quad(a, -a * s, c)}.`, n(s), `−{b|a} = −{${n(-a * s)}|${a}} = ${n(s)}.`, [[n(-s), 'sign', 'The sum is −{b|a}. Don\'t lose that minus.'], [n(a * s), 'stop', `Divide by a, which is ${a}.`], [fr(c, a), 'read', 'That\'s the product. The sum is −{b|a}.']]]; },
            () => { const a = R(2, 5), p = not0(-6, 6), k = not0(-9, 9);
                return [`Find the product of the zeroes of ${quad(a, k, a * p)}.`, n(p), `{c|a} = {${n(a * p)}|${a}} = ${n(p)}.`, [[n(-p), 'sign', 'The product is {c|a}, with no extra minus.'], [n(a * p), 'stop', `Divide by a, which is ${a}.`], [fr(-k, a), 'read', 'That\'s the sum. The product is {c|a}.']]]; },
            () => { const [p, q] = two(-8, 8, (x, y) => x && y && x + y);
                return [`Write a quadratic polynomial with the zeroes ${both(p, q)}.`, `~${quad(1, -p - q, p * q)}`, `The sum is ${n(p + q)} and the product is ${n(p * q)}, so it is ${quad(1, -p - q, p * q)}.`, [[quad(1, p + q, p * q), 'sign', 'It\'s x² **minus** (sum)x + product.'], [quad(1, -p - q, -p * q), 'sign', `${n(p)} × ${b(q)} is ${n(p * q)}.`]]]; },
            () => { const z = not0(-5, 5), m = not0(-9, 9), k = -(z * z + m * z);
                return [`${n(z)} is a zero of x²${plus(m, 'x')} + k. Find k.`, n(k), `Put x = ${n(z)}: ${z * z}${plus(m * z)} + k = 0, so k = ${n(k)}.`, [[n(-k), 'sign', `${z * z}${plus(m * z)} is ${n(-k)}. k is what brings it back to 0.`], [n(-(z * z - m * z)), 'sign', `Check the sign of ${n(m)} × ${b(z)}.`]]]; },
            () => { const s = R(3, 9), p = R(1, 7);
                return [`α and β are the zeroes of x² − ${s}x + ${p}. Find α² + β².`, n(s * s - 2 * p), `(α + β)² − 2αβ = ${s * s} − ${2 * p} = ${s * s - 2 * p}.`, [[n(s * s), 'stop', 'That\'s (α + β)². Take away 2αβ.'], [n(s * s + 2 * p), 'sign', 'Take 2αβ away. Don\'t add it.'], [n(s * s - p), 'calc', 'Take away 2αβ, not αβ.']]]; },
            () => { const s = R(2, 9), p = R(2, 9);
                return [`α and β are the zeroes of x² − ${s}x + ${p}. Find {1|α} + {1|β}.`, fr(s, p), `{α + β|αβ} = {${s}|${p}}${fr(s, p) === `{${s}|${p}}` ? '' : ` = ${fr(s, p)}`}.`, [[fr(p, s), 'idea', 'Upside down. {1|α} + {1|β} = {α + β|αβ}.'], [fr(1, s), 'idea', 'You can\'t add the bottoms. Make them the same first.'], [fr(-s, p), 'sign', `α + β is −(−${s}) = ${s}.`]]]; },
            () => { const s = not0(-7, 7), p = not0(-9, 9);
                return [`Write a quadratic polynomial whose zeroes add to ${n(s)} and multiply to ${n(p)}.`, `~${quad(1, -s, p)}`, `x² − (sum)x + (product) = ${quad(1, -s, p)}.`, [[quad(1, s, p), 'sign', 'It\'s x² **minus** (sum)x + product.'], [quad(1, -p, s), 'read', 'You swapped them. The sum goes with x.']]]; },
            () => { const a = R(2, 9), m = R(10, 20);
                return [`One zero of ${a}x² + ${m}x + k is the reciprocal of the other. Find k.`, n(a), `The product of reciprocals is 1, so {k|${a}} = 1.`, [['1', 'stop', 'That\'s the product of the zeroes. Now find k.'], [fr(1, a), 'idea', `k ÷ ${a} = 1. Multiply, don't divide.`]]]; },
            () => { const k = not0(-8, 8), c = R(2, 9);
                return [`The zeroes of x² + (k${plus(-k)})x − ${c * c} are equal in size but opposite in sign. Find k.`, n(k), `The sum is 0, so k${plus(-k)} = 0.`, [[n(-k), 'sign', `k${plus(-k)} = 0. What must k be?`], ['0', 'idea', 'It\'s the whole middle number that is 0, not k.']]]; }
        ],
        3: [
            () => { const [x, y] = two(2, 15, (p, q) => p > q);
                return [`If x + y = ${x + y} and x − y = ${x - y}, find x.`, n(x), `Add them: 2x = ${2 * x}, so x = ${x}.`, [[n(y), 'read', 'That\'s y. The question asks for x.'], [n(2 * x), 'stop', 'That\'s 2x. Halve it.']]]; },
            () => { const x = not0(-5, 6), y = not0(-5, 6), a = R(1, 4), c = R(1, 4), [p, q] = [R(1, 5), -R(1, 5)];
                return [`Solve ${line(a, c)} = ${n(a * x + c * y)} and ${line(p, q)} = ${n(p * x + q * y)}. Type it as a point, (x, y).`, at(x, y), `Put x = ${n(x)} and y = ${n(y)} back in, and both are true.`, [[at(y, x), 'read', 'Right numbers, wrong way round. x comes first.']]]; },
            () => { const m = R(2, 6), a = R(1, 4), c = R(2, 5), e = R(1, 9);
                return [`The pair ${line(a, c)} = ${e} and ${m * a}x + ky = ${m * e + R(1, 5)} has no solution. Find k.`, n(m * c), `{${a}|${m * a}} = {${c}|k}, so k = ${m * c}.`, [[n(c), 'calc', `x is multiplied by ${m}, so y must be too.`]]]; },
            () => { const m = R(2, 6), a = R(1, 4), c = R(2, 7), e = R(1, 9);
                return [`The pair ${line(a, c)} = ${e} and ${m * a}x + ky = ${m * e} has infinitely many solutions. Find k.`, n(m * c), `Everything is multiplied by ${m}, so k = ${m * c}.`, [[n(c), 'calc', `Everything must be multiplied by ${m}.`], [n(m * e), 'read', 'That\'s the number on the right. k goes with y.']]]; },
            () => { const [a, c] = two(2, 7), x = R(2, 9), y = R(1, 9);
                return [`If ${line(a, c)} = ${a * x + c * y} and ${line(c, a)} = ${c * x + a * y}, find x + y.`, n(x + y), `Add them: ${a + c}x + ${a + c}y = ${(a + c) * (x + y)}. Divide by ${a + c}.`, [[n((a + c) * (x + y)), 'stop', `That's ${a + c}x + ${a + c}y. Divide by ${a + c}.`], [n(x - y), 'read', 'That\'s x − y. Add the equations.']]]; },
            () => { const m = R(2, 6), c = R(6, 14);
                return [`A parent is ${m} times as old as their child. Their ages add to ${(m + 1) * c}. How old is the child?`, n(c), `x + ${m}x = ${(m + 1) * c}, so x = ${c}.`, [[n((m + 1) * c / m), 'idea', `You divided by ${m}. Child and parent together make ${m + 1} parts.`], [n(m * c), 'read', 'That\'s the parent.']]]; },
            () => { const [t, u] = two(1, 9, (p, q) => q > p);
                return [`The digits of a two-digit number add to ${t + u}. Swapping them makes it ${9 * (u - t)} more. Find the number.`, n(10 * t + u), `x + y = ${t + u} and 9(y − x) = ${9 * (u - t)}, so the tens digit is ${t} and the units digit is ${u}.`, [[n(10 * u + t), 'read', 'The digits are swapped. Yours gets smaller when you swap it, not bigger.']]]; },
            () => { const p = R(6, 15), c = R(2, 5), [a, d] = two(2, 5);
                return [`${a} pens and ${d} pencils cost ₹${a * p + d * c}. 1 pen and 1 pencil cost ₹${p + c}. What does one pen cost, in ₹?`, n(p), `${d} of each cost ₹${d * (p + c)}. Compare with ₹${a * p + d * c}, and a pen is ₹${p}.`, [[n(c), 'read', 'That\'s a pencil.'], [n(p + c), 'read', 'That\'s a pen and a pencil.']]]; },
            () => { const x = R(2, 9), y = not0(2, 9), g = R(1, 2), k = lcm(x, y) * g, a = k / x, c = k / y;
                return [`Where does the line ${line(a, c)} = ${k} cut the y-axis? Type the point.`, at(0, y), `On the y-axis x = 0, so ${co(c)}y = ${k}.`, [[at(x, 0), 'read', 'That\'s where it cuts the x-axis. On the y-axis, x is 0.'], [at(y, 0), 'read', `${y} is the y value, so it goes second.`]]]; },
            () => { const [x, y] = two(5, 40, (p, q) => p > q);
                return [`Two numbers add to ${x + y} and their difference is ${x - y}. Find the bigger one.`, n(x), `(${x + y} + ${x - y}) ÷ 2 = ${x}.`, [[n(y), 'read', 'That\'s the smaller one.'], [n(2 * x), 'stop', 'That\'s double it. Halve it.']]]; }
        ],
        4: [
            () => { const [p, q] = two(-9, 9, (x, y) => x && y && x + y);
                return [`Solve ${quad(1, -p - q, p * q)} = 0.`, both(p, q), `(x${plus(-p)})(x${plus(-q)}) = 0.`, [[both(-p, -q), 'sign', `The signs are flipped. x${plus(-p)} = 0 gives x = ${n(p)}.`]]]; },
            () => { const a = R(1, 4), m = not0(-9, 9), c = not0(-5, 5), D = m * m - 4 * a * c;
                return [`Find the discriminant of ${quad(a, m, c)} = 0.`, n(D), `b² − 4ac = ${m * m} − 4 × ${a} × ${b(c)} = ${n(D)}.`, [[n(m * m + 4 * a * c), 'sign', c < 0 ? 'c is negative, so −4ac becomes +.' : '4ac is taken away.'], [n(-m * m - 4 * a * c), 'sign', `b² is never negative: (${n(m)})² = ${m * m}.`]]]; },
            () => { const r = R(2, 9);
                return [`x² + kx + ${r * r} = 0 has equal roots. Find both values of k.`, both(2 * r, -2 * r), `k² = 4 × ${r * r} = ${4 * r * r}, so k = ${2 * r} or −${2 * r}.`, [[n(2 * r), 'stop', `k² = ${4 * r * r} has two answers.`], [both(r, -r), 'calc', `k² = 4 × ${r * r}. Don't forget the 4.`]]]; },
            () => { const a = R(1, 4), h = R(1, 5), c = a * h * h;
                return [`${quad(a, -2 * a * h, 0)} + k = 0 has equal roots. Find k.`, n(c), `b² = 4ac: ${4 * a * a * h * h} = ${4 * a}k, so k = ${c}.`, [[n(-c), 'sign', `${4 * a * a * h * h} = ${4 * a}k, so k is positive.`], [n(4 * a * c), 'stop', `That's ${4 * a}k. Divide by ${4 * a}.`]]]; },
            () => { const r = R(2, 7), s = not0(-6, 6), k = r + s;
                return [`${r} is a root of x² − kx ${r * s < 0 ? '−' : '+'} ${Math.abs(r * s)} = 0. Find k.`, n(k), `Put x = ${r}: ${r * r} − ${r}k${plus(r * s)} = 0, so ${r}k = ${n(r * k)}.`, [[n(-k), 'sign', `It's −kx, so ${r * r}${plus(r * s)} = ${r}k.`], [n(r * k), 'stop', `That's ${r}k. Divide by ${r}.`]]]; },
            () => { const x = R(6, 25);
                return [`The product of two consecutive positive integers is ${x * (x + 1)}. Find the smaller one.`, n(x), `x² + x − ${x * (x + 1)} = (x + ${x + 1})(x − ${x}).`, [[n(x + 1), 'read', 'That\'s the bigger one.'], [n(-x - 1), 'read', 'They must be positive.']]]; },
            () => { const w = R(4, 12), d = R(2, 7);
                return [`A rectangle is ${d} cm longer than it is wide. Its area is ${w * (w + d)} cm². Find its width in cm.`, n(w), `x(x + ${d}) = ${w * (w + d)}, and ${w} × ${w + d} = ${w * (w + d)}.`, [[n(w + d), 'read', 'That\'s the length.'], [n(-w - d), 'read', 'A width can\'t be negative.']]]; },
            () => { const [p, q] = two(2, 15);
                return [`Two numbers add to ${p + q} and multiply to ${p * q}. Find them.`, both(p, q), `x² − ${p + q}x + ${p * q} = (x − ${p})(x − ${q}).`, []]; },
            () => { const [p, q] = two(-8, 8, (x, y) => x && y && x + y);
                return [`Write a quadratic equation with the roots ${both(p, q)}.`, `${quad(1, -p - q, p * q)} = 0`, `The sum is ${n(p + q)} and the product is ${n(p * q)}. Use x² − (sum)x + (product) = 0.`, [[`${quad(1, p + q, p * q)} = 0`, 'sign', 'It\'s x² **minus** the sum.'], [`${quad(1, -p - q, -p * q)} = 0`, 'sign', `${n(p)} × ${b(q)} is ${n(p * q)}.`]]]; },
            () => { const [a, m] = two(2, 9), s = pick([1, -1]);
                return [`Solve ${a}x²${plus(-s * m, 'x')} = 0.`, `0 and ${fr(s * m, a)}`, `x(${a}x${plus(-s * m)}) = 0. Don't lose the root 0.`, [[fr(s * m, a), 'stop', 'Don\'t divide by x. You lose the root 0.'], [`0 and ${fr(-s * m, a)}`, 'sign', `${a}x${plus(-s * m)} = 0. Which sign does x have?`], [`0 and ${fr(s * a, m)}`, 'idea', `Upside down. ${a}x = ${n(s * m)}, so divide by ${a}.`]]]; }
        ],
        5: [
            () => { const a = R(-6, 20), d = not0(-6, 9), t = R(9, 30), v = a + (t - 1) * d;
                return [`Find the ${t}th term of the AP ${n(a)}, ${n(a + d)}, ${n(a + 2 * d)}, …`.replace(/(2)1th/, '$11st').replace(/(2)2th/, '$12nd').replace(/(2)3th/, '$13rd'), n(v), `${n(a)} + ${t - 1} × ${b(d)} = ${n(v)}.`, [[n(v + d), 'calc', `You took ${t} steps. From the 1st term it's only ${t - 1}.`], [n(v - a), 'idea', 'You left out the first term.'], [n(a - (t - 1) * d), 'sign', `The common difference is ${n(d)}.`]]]; },
            () => { const a = R(1, 12), d = R(2, 9), t = R(11, 40), v = a + (t - 1) * d;
                return [`In the AP ${a}, ${a + d}, ${a + 2 * d}, …, which term is ${v}? Type its position.`, n(t), `(${v} − ${a}) ÷ ${d} = ${t - 1} steps, so it is term number ${t}.`, [[n(t - 1), 'stop', 'That\'s the number of steps. The position is one more.']]]; },
            () => { const a = R(1, 9), d = R(1, 6), t = pick([10, 12, 15, 20, 25]), s = t * (2 * a + (t - 1) * d) / 2;
                return [`Find the sum of the first ${t} terms of ${a}, ${a + d}, ${a + 2 * d}, …`, n(s), `{${t}|2}(2 × ${a} + ${t - 1} × ${d}) = ${s}.`, [[n(2 * s), 'stop', 'Halve it: it\'s {n|2}(…).'], [n(a + (t - 1) * d), 'read', 'That\'s the last term. You need all of them added up.'], [n(t * (a + (t - 1) * d) / 2), 'calc', 'It\'s 2a in the bracket, not a.']]]; },
            () => { const p = R(8, 15), g = R(3, 7), d = not0(-9, 9);
                return [`In an AP, the ${p + g}th term minus the ${p}th term is ${n(g * d)}. Find the common difference.`, n(d), `There are ${g} steps between them, so ${g}d = ${n(g * d)}.`, [[n(g * d), 'stop', `That's ${g} steps. Divide by ${g}.`], [n(g), 'read', 'That\'s the number of steps.']]].map((x, i) => (i ? x : x.replace(/(2)1th/g, '$11st').replace(/(2)2th/g, '$12nd'))); },
            () => { const a = R(2, 9), d = R(2, 6), l = a + d * R(25, 45), t = R(6, 12);
                return [`Find the ${t}th term from the end of ${a}, ${a + d}, ${a + 2 * d}, …, ${l}.`, n(l - (t - 1) * d), `${l} − ${t - 1} × ${d} = ${l - (t - 1) * d}.`, [[n(l - t * d), 'calc', `The last one is already the 1st from the end, so go back ${t - 1} steps.`], [n(a + (t - 1) * d), 'read', 'That\'s from the start.']]]; },
            () => { const p = R(1, 4), q = R(1, 6), t = R(3, 8), S = k => p * k * k + q * k;
                return [`The sum of the first n terms of an AP is ${co(p)}n² + ${co(q)}n. Find its term number ${t}.`, n(S(t) - S(t - 1)), `The sum of ${t} terms is ${S(t)}, and of ${t - 1} terms is ${S(t - 1)}. ${S(t)} − ${S(t - 1)} = ${S(t) - S(t - 1)}.`, [[n(S(t)), 'read', `That's the sum of ${t} terms. Take away the sum of ${t - 1}.`]]]; },
            () => { const k = pick([3, 4, 6, 7, 8, 9, 11, 12, 13]), f = Math.ceil(10 / k) * k, l = Math.floor(99 / k) * k, c = (l - f) / k + 1;
                return [`How many two-digit numbers are divisible by ${k}?`, n(c), `They are ${f}, ${f + k}, …, ${l}. That is {${l} − ${f}|${k}} + 1 = ${c}.`, [[n(c - 1), 'calc', 'Count both ends: add 1 after dividing.'], [n(l / k), 'read', 'That counts the one-digit ones too.']]]; },
            () => { const a = R(-6, 12), d = not0(-5, 8), p = R(3, 6), g = R(3, 6);
                return [`In an AP, term number ${p} is ${n(a + (p - 1) * d)} and term number ${p + g} is ${n(a + (p + g - 1) * d)}. Find the first term.`, n(a), `${g}d = ${n(g * d)}, so d = ${n(d)}. Go back ${p - 1} steps: a = ${n(a)}.`, [[n(d), 'read', 'That\'s d.'], [n(a - d), 'calc', `From term ${p} back to term 1 is ${p - 1} steps, not ${p}.`]]]; },
            () => { const t = R(12, 40);
                return [`Find the sum of the first ${t} odd natural numbers.`, n(t * t), `It is n²: ${t}² = ${t * t}.`, [[n(t * (t + 1)), 'read', 'That\'s the even ones.'], [n(t * (t + 1) / 2), 'read', `That's 1 to ${t}. You need only odd numbers.`], [n(2 * t * t), 'stop', 'Halve it.']]]; },
            () => { const m = R(6, 30);
                return [`Three numbers in AP add to ${3 * m}. Find the middle one.`, n(m), `a − d + a + a + d = 3a = ${3 * m}.`, [[n(3 * m), 'stop', 'That\'s all three. Divide by 3.']]]; }
        ],
        6: [
            () => { const [p, q] = pick(PARTS), m = pick([1.5, 2, 2.5, 3]), [x, y] = pick([[p, q], [q, p]]);
                return [`In triangle ABC, DE ∥ BC. AD = ${x} cm, DB = ${y} cm and AE = ${n(x * m)} cm. Find EC in cm.`, n(y * m), `{${x}|${y}} = {${n(x * m)}|EC}, so EC = ${n(y * m)}.`, [[n(x * m * x / y), 'idea', 'Upside down: {AD|DB} = {AE|EC}.'], [n(x * m + y - x), 'idea', 'The sides are in a ratio. You can\'t just add the same amount.']]]; },
            () => { const a = R(2, 5) * 2, m = pick([1.5, 2, 2.5, 3]), s = R(3, 9) * 2;
                return [`ABC ~ PQR. AB = ${a} cm, PQ = ${n(a * m)} cm and BC = ${s} cm. Find QR in cm.`, n(s * m), `The scale is ${n(m)}, and ${s} × ${n(m)} = ${n(s * m)}.`, [[n(s + a * m - a), 'idea', 'Multiply by the scale. Don\'t add.'], [n(s / m), 'idea', 'PQR is the bigger one, so multiply.']]]; },
            () => { const p = R(4, 9) * 5, m = pick([1.2, 1.4, 1.6, 2]), s = R(1, 5) * 5;
                return [`The perimeters of two similar triangles are ${p} cm and ${n(p * m)} cm. A side of the first is ${s} cm. Find the matching side of the second, in cm.`, n(s * m), `The scale is {${n(p * m)}|${p}} = ${n(m)}, and ${s} × ${n(m)} = ${n(s * m)}.`, [[n(s / m), 'idea', 'The second one is bigger, so multiply.'], [n(s + p * m - p), 'idea', 'Multiply by the scale. Don\'t add.']]]; },
            () => { const [h, s] = two(2, 8), m = R(4, 12);
                return [`A ${h} m pole has a ${s} m shadow. At the same time, a tower has a ${s * m} m shadow. How high is the tower, in m?`, n(h * m), `{${h}|${s}} = {h|${s * m}}, so h = ${h * m}.`, [[n(s * m * s / h), 'idea', 'Upside down. Height over shadow is the same for both.'], [n(h + s * m - s), 'idea', 'Use the ratio. Don\'t add.']]]; },
            () => { const [a, d] = pick(PARTS), [i, j] = two(1, 4, (p, q) => q > p), x = a * i, k = a * (j - i), DB = d * i, EC = d * j;
                return [`In triangle ABC, DE ∥ BC. AD = x, DB = ${DB}, AE = x + ${k} and EC = ${EC}. Find x.`, n(x), `{x|${DB}} = {x + ${k}|${EC}}, so ${EC}x = ${DB}x + ${DB * k} and x = ${x}.`, [[n(x + k), 'read', `That's AE, which is x + ${k}.`], [n(x * (EC - DB)), 'stop', `That's ${EC - DB}x. Divide by ${EC - DB}.`], [fr(k, EC - DB), 'calc', `The ${DB} multiplies the ${k} too: ${DB}(x + ${k}).`]]]; },
            () => { const [p, q] = pick(PARTS), m = pick([1.5, 2, 2.5, 3]);
                return [`In trapezium ABCD, AB ∥ DC, and the diagonals meet at O. OA = ${p} cm, OC = ${q} cm and OB = ${n(p * m)} cm. Find OD in cm.`, n(q * m), `{OA|OC} = {OB|OD}, so OD = ${n(q * m)}.`, [[n(p * m * p / q), 'idea', 'Upside down: {OA|OC} = {OB|OD}.'], [n(p * m + q - p), 'idea', 'It\'s a ratio. Don\'t add.']]]; },
            () => { const [p, q] = pick(PARTS);
                return [`In triangle ABC, DE ∥ BC and {AD|DB} = {${p}|${q}}. Find {DE|BC}.`, fr(p, p + q), `{DE|BC} = {AD|AB} = {${p}|${p} + ${q}}.`, [[fr(p, q), 'idea', `BC goes with all of AB, which is ${p} + ${q}.`], [fr(q, p + q), 'read', 'That\'s {DB|AB}.']]]; },
            () => { const A = R(35, 75), B = R(40, 80), C = 180 - A - B;
                return [`ABC ~ DEF. Angle A = ${A}° and angle E = ${B}°. Find angle C.`, n(C), `Angle B = angle E, so angle C = 180° − ${A}° − ${B}° = ${C}°.`, [[n(A), 'read', 'That\'s angle A.'], [n(B), 'read', 'That\'s angle B, which matches E.'], [n(A + B), 'stop', 'Take that from 180°.']]]; },
            () => { const s = pick([[3, 4, 6], [4, 5, 7], [4, 6, 8], [5, 6, 10], [6, 8, 12]]), m = pick([1.5, 2, 2.5, 3]);
                return [`A triangle has sides ${s.join(' cm, ')} cm. A similar one has a shortest side of ${n(s[0] * m)} cm. Find its longest side in cm.`, n(s[2] * m), `The scale is ${n(m)}, and ${s[2]} × ${n(m)} = ${n(s[2] * m)}.`, [[n(s[1] * m), 'read', 'That\'s the middle side.'], [n(s[2] + s[0] * m - s[0]), 'idea', 'Multiply by the scale. Don\'t add.']]]; }
        ],
        7: [
            () => { const [p, q, h] = pick(TRIPLES), x = R(-6, 6), y = R(-6, 6), s = pick([1, -1]);
                return [`Find the distance between ${at(x, y)} and ${at(x + p, y + s * q)}.`, n(h), `√(${p}² + ${q}²) = √(${h * h}) = ${h}.`, [[n(p + q), 'idea', `You added ${p} and ${q}. Square, add, then take the root.`], [n(h * h), 'stop', 'Take the square root.']]]; },
            () => { const x = R(-5, 7), y = R(-5, 7), p = not0(-6, 6), q = not0(-6, 6);
                return [`Find the midpoint of ${at(x - p, y - q)} and ${at(x + p, y + q)}.`, at(x, y), `{${n(x - p)} + ${b(x + p)}|2} = ${n(x)} and {${n(y - q)} + ${b(y + q)}|2} = ${n(y)}.`, [[at(2 * x, 2 * y), 'stop', 'Halve both.'], [at(p, q), 'idea', 'Add them, then halve. You subtracted.']]]; },
            () => { const [m, k] = pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), s = m + k, x = R(-5, 5), y = R(-5, 5), p = not0(-3, 3), q = not0(-3, 3);
                return [`Find the point that divides A${at(x, y)} and B${at(x + s * p, y + s * q)} in the ratio ${m} : ${k}.`, at(x + m * p, y + m * q), `{${m} × ${b(x + s * p)} + ${k} × ${b(x)}|${s}} = ${n(x + m * p)} and {${m} × ${b(y + s * q)} + ${k} × ${b(y)}|${s}} = ${n(y + m * q)}.`, [[at(x + k * p, y + k * q), 'read', `That's for ${k} : ${m}. The first number goes with B.`], [at(s * (x + m * p), s * (y + m * q)), 'stop', `Divide by ${m} + ${k}.`]]]; },
            () => { const x = R(-4, 5), y = R(-4, 5), p = not0(-5, 5), q = not0(-5, 5);
                return [`AB is a diameter of a circle with centre ${at(x, y)}. A is ${at(x + p, y + q)}. Find B.`, at(x - p, y - q), `The centre is the midpoint: 2 × ${b(x)} − ${b(x + p)} = ${n(x - p)} and 2 × ${b(y)} − ${b(y + q)} = ${n(y - q)}.`, [[at(x + 2 * p, y + 2 * q), 'idea', 'B is on the other side of the centre.']]]; },
            () => { const [p, q, h] = pick(TRIPLES), k = R(-4, 8), x = R(-3, 5);
                return [`The distance between ${`(${n(x)}, k)`} and ${at(x + p, k)} is ${h}. Find both values of k.`, both(k + q, k - q), `${p * p} + (k${plus(-k)})² = ${h * h}, so k${plus(-k)} = ${q} or −${q}.`, [[n(k + q), 'stop', `k${plus(-k)} can be −${q} too.`], [both(q, -q), 'stop', `That's k${plus(-k)}. Now find k.`]]]; },
            () => { const [m, k] = pick(PARTS), f = R(1, 2), x = R(-4, 4), d = not0(-5, 5);
                return [`In what ratio does the x-axis divide the line joining ${at(x, m * f)} and ${at(x + d, -k * f)}?`, `${m} : ${k}`, `The heights are ${m * f} and ${k * f}, on opposite sides of the axis: ${m} : ${k}.`, []]; },
            () => { const A = [R(-3, 3), R(-3, 3)], B = [A[0] + R(2, 6), A[1] + R(0, 2)], D = [A[0] + R(1, 3), A[1] + R(3, 6)], C = [B[0] + D[0] - A[0], B[1] + D[1] - A[1]];
                return [`A${at(...A)}, B${at(...B)}, C${at(...C)} and D are the corners of a parallelogram, in order. Find D.`, at(...D), `The diagonals share a midpoint, so D = (${n(A[0])} + ${b(C[0])} − ${b(B[0])}, ${n(A[1])} + ${b(C[1])} − ${b(B[1])}).`, [[at(B[0] + C[0] - A[0], B[1] + C[1] - A[1]), 'idea', 'D is opposite B, so it\'s A + C − B.']]]; },
            () => { const [p, q, h] = pick(TRIPLES);
                return [`Find the perimeter of the triangle with corners (0, 0), ${at(p, 0)} and ${at(0, q)}.`, n(p + q + h), `The sides are ${p}, ${q} and √(${p * p} + ${q * q}) = ${h}.`, [[n(p + q), 'stop', 'Don\'t forget the third side.'], [n(2 * (p + q)), 'idea', `The third side is √(${p * p} + ${q * q}), not ${p} + ${q}.`], [n(p * q / 2), 'read', 'That\'s the area. Perimeter means go around.']]]; },
            () => { const x = R(-5, 6), [p, q] = two(1, 6);
                return [`Find the point on the x-axis that is equidistant from ${at(x + p, q)} and ${at(x - q, p)}.`, at(x, 0), `Call it (x, 0) and make the two distances equal. Both are √(${p * p + q * q}) from ${at(x, 0)}.`, [[at(0, x), 'read', 'On the x-axis, y is 0.']]]; }
        ],
        8: [
            () => { const [o, a, h] = pick(TRIPLES);
                return [`Triangle ABC is right-angled at B. AB = ${a} cm, BC = ${o} cm and AC = ${h} cm. Find sin A.`, fr(o, h), `BC is opposite A, and AC is the hypotenuse: {${o}|${h}}.`, [[fr(a, h), 'idea', 'That\'s cos A. Opposite A is BC.'], [fr(o, a), 'idea', 'That\'s tan A. sin needs the hypotenuse below.']]]; },
            () => { const [o, a, h] = pick(TRIPLES);
                return [`If tan θ = ${fr(o, a)}, find sin θ.`, fr(o, h), `For sides ${o} and ${a}, the hypotenuse is √(${o * o} + ${a * a}) = ${h}, so sin θ = {${o}|${h}}.`, [[fr(a, h), 'idea', 'That\'s cos θ.'], [fr(o, o + a), 'idea', 'The hypotenuse comes from Pythagoras. You can\'t just add.']]]; },
            () => { const [o, a, h] = pick(TRIPLES);
                return [`If cos A = ${fr(a, h)}, find tan A.`, fr(o, a), `For ${a} and ${h}, the third side is √(${h * h} − ${a * a}) = ${o}, so tan A = {${o}|${a}}.`, [[fr(a, o), 'idea', 'Upside down. cos gives you the adjacent side.'], [fr(o, h), 'idea', 'That\'s sin A.']]]; },
            () => { const p = R(1, 4), q = R(1, 4) * 2;
                return [`Find the value of ${co(p)} tan² 60° + ${q} sin² 45°.`.replace('of  ', 'of '), n(3 * p + q / 2), `${p} × 3 + ${q} × {1|2} = ${n(3 * p + q / 2)}.`, [[n(3 * p), 'stop', 'That\'s only the first part.'], [n(3 * p + q), 'calc', 'sin² 45° is {1|2}, not 1.'], [n(9 * p + q / 2), 'calc', 'tan² 60° is (√3)², which is 3.']]]; },
            () => { const k = R(2, 15), [f, g] = pick([['cosec', 'cot'], ['sec', 'tan']]);
                return [`Find the value of ${k} ${f}² θ − ${k} ${g}² θ.`, n(k), `Take out ${k}: ${k}(${f}² θ − ${g}² θ) = ${k} × 1.`, [['0', 'idea', `${f}² θ − ${g}² θ is 1, not 0.`], ['1', 'stop', `Multiply by the ${k}.`]]]; },
            () => { const k = R(2, 12), [f, g] = pick([['sec', 'tan'], ['cosec', 'cot']]);
                return [`If ${f} θ + ${g} θ = ${k}, find ${f} θ − ${g} θ.`, fr(1, k), `They multiply to ${f}² θ − ${g}² θ = 1.`, [[n(k), 'idea', 'They multiply to 1.'], [n(-k), 'idea', 'They multiply to 1. They aren\'t opposites.']]]; },
            () => { const [o, a] = pick(PARTS), p = R(2, 5), q = R(1, 3), top = p * o + q * a, bot = p * o - q * a;
                if (!bot) return MAKERS[8][5]();
                return [`If tan θ = {${o}|${a}}, find {${p} sin θ + ${co(q)} cos θ|${p} sin θ − ${co(q)} cos θ}.`.replace(/([+−])  /g, '$1 '), fr(top, bot), `Divide the top and bottom by cos θ: {${p} tan θ + ${q}|${p} tan θ − ${q}} = {${top}|${n(bot)}}${fr(top, bot).includes(`{${top}|${bot}}`) ? '' : ` = ${fr(top, bot)}`}.`, [[fr(bot, top), 'idea', 'Upside down.'], ['1', 'sign', 'The bottom has a minus, so the two don\'t cancel.']]]; },
            () => { const [s, d] = pick([[90, 30], [60, 30], [90, 60]]), A = (s + d) / 2, B = (s - d) / 2, F = { 30: '{1|2}', 60: '{√3|2}', 90: '1' };
                return [`If sin (A + B) = ${F[s]} and sin (A − B) = ${F[d]}, with A and B acute, find A in degrees.`, n(A), `A + B = ${s}° and A − B = ${d}°, so 2A = ${s + d}° and A = ${n(A)}°.`, [[n(B), 'read', 'That\'s B.'], [n(s + d), 'stop', 'That\'s 2A. Halve it.']]]; },
            () => { const [f, a, v, o] = pick([['sin', 30, '{1|2}', 60], ['cos', 60, '{1|2}', 30], ['tan', 60, '√3', 30], ['tan', 30, '{1|√3}', 60], ['sin', 60, '{√3|2}', 30], ['cos', 30, '{√3|2}', 60]]), k = R(2, 9);
                return [`If ${k} ${f} θ = ${v === '{1|2}' ? fr(k, 2) : v === '√3' ? `${k}√3` : v === '{1|√3}' ? `{${k}|√3}` : `{${k}√3|2}`} and θ is acute, find θ in degrees.`, n(a), `${f} θ = ${v}, and ${f} ${a}° = ${v}.`, [[n(o), 'idea', `${f} ${o}° is something else. Write out the table for ${f} once more.`]]]; }
        ],
        9: [
            () => { const d = R(3, 20) * 3, t = pick([30, 45, 60]), h = { 30: `${d / 3}√3`, 45: n(d), 60: `${d}√3` };
                return [`From a point ${d} m from the foot of a tower, the angle of elevation of the top is ${t}°. Find its height in m.`, h[t].replace(/^1√/, '√'), `tan ${t}° = {h|${d}}, so h = ${h[t].replace(/^1√/, '√')}.`, [[h[t === 30 ? 60 : 30].replace(/^1√/, '√'), 'idea', `Check tan ${t}°. It is ${{ 30: '{1|√3}', 45: '1', 60: '√3' }[t]}.`], [n(d / 2), 'idea', 'The ground is next to the angle and the tower is opposite it, so use tan.']]]; },
            () => { const l = R(4, 30) * 4, t = pick([30, 60]);
                return [`A kite is on a straight string ${l} m long, which makes ${t}° with the ground. How high is the kite, in m?`, t === 30 ? n(l / 2) : `${l / 2}√3`, `sin ${t}° = {h|${l}}, so h = ${t === 30 ? l / 2 : `${l / 2}√3`}.`, [[t === 30 ? `${l / 2}√3` : n(l / 2), 'idea', 'That\'s with cos. The height is opposite the angle, so use sin.']]]; },
            () => { const h = R(4, 30) * 3, t = pick([30, 60]), d = { 30: `${h}√3`, 60: `${h / 3}√3` };
                return [`From the top of a ${h} m cliff, the angle of depression of a boat is ${t}°. How far is the boat from the foot of the cliff, in m?`, d[t], `tan ${t}° = {${h}|d}, so d = ${d[t]}.`, [[d[t === 30 ? 60 : 30], 'idea', `Upside down. tan ${t}° = {${h}|d}, so divide ${h} by tan ${t}°.`]]]; },
            () => { const l = R(3, 12) * 2;
                return [`A ${l} m ladder makes 60° with the ground. How high up the wall does it reach, in m?`, `${l / 2}√3`, `sin 60° = {h|${l}}, so h = ${l} × {√3|2} = ${l / 2}√3.`, [[n(l / 2), 'idea', 'That\'s how far the foot is from the wall. Use sin for the height.'], [`${l}√3`, 'idea', 'The ladder is the hypotenuse, so it\'s sin and not tan.']]]; },
            () => { const l = R(3, 12) * 2;
                return [`A ${l} m ladder makes 60° with the wall. How high up the wall does it reach, in m?`, n(l / 2), `The angle is with the wall, so the height is adjacent: ${l} × cos 60° = ${l / 2}.`, [[`${l / 2}√3`, 'read', 'The angle is with the wall, not the ground. The height is next to it, so use cos.']]]; },
            () => { const d = R(8, 40), e = pick([1.4, 1.5, 1.6, 1.7]);
                return [`A person's eyes are ${e} m above the ground. They stand ${d} m from a building, and the elevation of its top is 45°. Find the building's height in m.`, n(d + e), `tan 45° = 1, so it is ${d} m above eye level, plus ${e} m.`, [[n(d), 'stop', 'Add the height of their eyes.'], [n(d - e), 'sign', 'The eyes are above the ground, so add.']]]; },
            () => { const h = R(2, 9);
                return [`A tree breaks ${h} m above the ground. Its top bends over and touches the ground at 30°. How tall was the tree, in m?`, n(3 * h), `The broken part is ${h} ÷ sin 30° = ${2 * h} m, and ${h} + ${2 * h} = ${3 * h}.`, [[n(2 * h), 'stop', `That's only the broken part. Add the ${h} m still standing.`]]]; },
            () => { const s = R(3, 30), [t, h, o] = pick([[60, `${s}√3`, n(s)], [30, n(s), `${s}√3`], [45, n(s), n(s)]]);
                return [`A ${h} m pole has a shadow ${o} m long. Find the Sun's elevation in degrees.`, n(t), `tan θ = {${h}|${o}} = ${{ 30: '{1|√3}', 45: '1', 60: '√3' }[t]}, so θ = ${t}°.`, t === 45 ? [] : [[n(90 - t), 'idea', `Upside down. tan θ is height over shadow, which is ${{ 30: '{1|√3}', 60: '√3' }[t]}.`]]]; },
            () => { const h = R(2, 12);
                return [`The top of a slide is ${h} m high. The slide makes 30° with the ground. How long is the slide, in m?`, n(2 * h), `sin 30° = {${h}|l}, so l = ${2 * h}.`, [[n(h / 2), 'idea', 'The slide is longer than it is high.'], [`${h}√3`, 'idea', 'That\'s the distance along the ground. The slide is the hypotenuse.']]]; }
        ],
        10: [
            () => { const [r, t, h] = pick(TRIPLES);
                return [`The radius of a circle is ${r} cm, and P is ${h} cm from its centre. Find the length of the tangent from P, in cm.`, n(t), `√(${h * h} − ${r * r}) = √(${t * t}) = ${t}.`, [[n(h - r), 'idea', 'Square them first, then subtract.'], [n(t * t), 'stop', 'Take the square root.'], [root(h * h + r * r), 'idea', `${h} is the hypotenuse, so subtract the squares.`]]]; },
            () => { const a = R(20, 70) * 2;
                return [`PA and PB are tangents to a circle with centre O, and angle APB = ${a}°. Find angle AOB.`, n(180 - a), `They add up to 180°: 180° − ${a}° = ${180 - a}°.`, [[n(a), 'idea', 'They add to 180°.'], [n(360 - a), 'idea', 'The two right angles are in there too.'], [n(a / 2), 'read', 'That\'s half of angle APB.']]]; },
            () => { const a = R(20, 70) * 2;
                return [`PA and PB are tangents to a circle with centre O, and angle APB = ${a}°. Find angle OAB.`, n(a / 2), `Angle PAB = (180° − ${a}°) ÷ 2 = ${90 - a / 2}° and angle OAP = 90°, so angle OAB = ${a / 2}°.`, [[n(90 - a / 2), 'read', 'That\'s angle PAB. Take it from 90°.'], [n(180 - a), 'read', 'That\'s angle AOB.']]]; },
            () => { const [r, t, h] = pick(TRIPLES);
                return [`Two circles with the same centre have radii ${h} cm and ${r} cm. A chord of the bigger one touches the smaller one. Find its length in cm.`, n(2 * t), `Half of it is √(${h * h} − ${r * r}) = ${t}.`, [[n(t), 'stop', 'That\'s half of the chord.'], [n(h - r), 'idea', 'Square them first, then subtract.']]]; },
            () => { const [p, q, r, s] = [R(3, 9), R(3, 9), R(3, 9), R(3, 9)];
                return [`ABCD is drawn around a circle. AB = ${p + q} cm, BC = ${q + r} cm and CD = ${r + s} cm. Find AD in cm.`, n(p + s), `AB + CD = AD + BC, so ${p + q + r + s} = AD + ${q + r}.`, [[n(Math.abs(p + 2 * q + r - r - s)), 'idea', 'Opposite sides go together: AB + CD = AD + BC.'], [n(p + q + r + s), 'stop', `Take BC away from ${p + q + r + s}.`]]]; },
            () => { const [p, q, h] = pick(TRIPLES);
                return [`The short sides of a right triangle are ${p} cm and ${q} cm. Find the radius of the circle inside it that touches all three sides, in cm.`, n((p + q - h) / 2), `The hypotenuse is ${h}, and {${p} + ${q} − ${h}|2} = ${(p + q - h) / 2}.`, [[n(p + q - h), 'stop', 'Halve it.'], [n(h / 2), 'idea', 'That\'s the circle around it. This one is inside.']]]; },
            () => { const [r, t, h] = pick(TRIPLES);
                return [`The tangent from P to a circle is ${t} cm long, and the radius is ${r} cm. How far is P from the centre, in cm?`, n(h), `OP is the hypotenuse: √(${t * t} + ${r * r}) = ${h}.`, [[n(t + r), 'idea', 'Square them first, then add and take the root.'], [root(Math.abs(t * t - r * r)), 'idea', 'OP is the hypotenuse, so add the squares.']]]; },
            () => { const a = R(20, 65);
                return [`PA is a tangent to a circle with centre O, and angle OPA = ${a}°. Find angle AOP.`, n(90 - a), `180° − 90° − ${a}° = ${90 - a}°.`, [[n(180 - a), 'stop', 'Take away the right angle too.'], [n(a), 'idea', 'The angles in the triangle add to 180°, with a 90° at A.']]]; },
            () => { const [p, q, r] = [R(3, 9), R(3, 9), R(3, 9)];
                return [`A circle touches side BC of triangle ABC at D, and the other two sides too. BD = ${p} cm, DC = ${q} cm, and the perimeter is ${2 * (p + q + r)} cm. Find the tangent from A, in cm.`, n(r), `2(${p} + ${q} + x) = ${2 * (p + q + r)}, so x = ${r}.`, [[n(2 * r), 'stop', 'That\'s both tangents from A.'], [n(p + q + 2 * r), 'idea', 'Each part counts twice.']]]; },
            () => { const k = R(2, 5), x = R(2, 9), c = not0(-5, 9);
                return [`PA = ${k}x${plus(c)} and PB = ${k * x + c} are tangents from the same point. Find x.`, n(x), `The two tangents are equal: ${k}x${plus(c)} = ${k * x + c}, so x = ${x}.`, [[n(k * x), 'stop', `That's ${k}x. Divide by ${k}.`], [n((k * x + 2 * c) / k), 'sign', `${n(c)} changes its sign when it moves to the other side.`]]]; }
        ],
        11: [
            () => { const r = pick([7, 14, 21]), t = pick([30, 45, 60, 90, 120]), A = PI7 * r * r;
                return [`Find the area of a sector of radius ${r} cm and angle ${t}°, in cm². Use π = {22|7}. A fraction is fine.`, `${fr(22 * r * r * t, 7 * 360)} cm²`, `{${t}|360} × {22|7} × ${r} × ${r} = ${fr(22 * r * r * t, 7 * 360)}.`, [[n(A), 'stop', `That's the whole circle. Take {${t}|360} of it.`], [fr(44 * r * t, 7 * 360), 'read', 'That\'s the arc. You need the area.']]]; },
            () => { const r = pick([7, 14, 21, 28, 42]), t = pick([30, 45, 60, 90, 120, 150]);
                return [`Find the length of an arc of radius ${r} cm and angle ${t}°, in cm. Use π = {22|7}.`, fr(44 * r * t, 7 * 360), `{${t}|360} × 2 × {22|7} × ${r} = ${fr(44 * r * t, 7 * 360)}.`, [[fr(22 * r * r * t, 7 * 360), 'read', 'That\'s the area. You need the arc.'], [fr(22 * r * t, 7 * 360), 'idea', 'The whole way round is 2πr, not πr.'], [n(2 * PI7 * r), 'stop', `That's the whole circle. Take {${t}|360} of it.`]]]; },
            () => { const r = pick([7, 14, 21]), m = pick([5, 10, 15, 20, 30]);
                return [`A minute hand is ${r} cm long. What area does it sweep in ${m} minutes, in cm²? Use π = {22|7}.`, `${fr(22 * r * r * m, 420)} cm²`, `It turns ${6 * m}°: {${m}|60} of ${n(PI7 * r * r)} is ${fr(22 * r * r * m, 420)}.`, [[n(PI7 * r * r), 'stop', `That's the whole circle. ${m} minutes is {${m}|60} of it.`], [fr(44 * r * m, 420), 'read', 'That\'s how far the tip moves. You need the area.']]]; },
            () => { const m = R(3, 11) * 5;
                return [`Through how many degrees does a minute hand turn in ${m} minutes?`, n(6 * m), `It turns 6° every minute: ${m} × 6 = ${6 * m}.`, [[n(m), 'idea', 'One minute isn\'t one degree. It\'s 360° in 60 minutes.'], [n(5 * m), 'calc', 'It\'s 6° a minute, not 5°.']]]; },
            () => { const r = pick([7, 10.5, 14, 21]), t = pick([60, 90, 120]), a = 2 * PI7 * r * t / 360;
                return [`Find the perimeter of a sector of radius ${r} cm and angle ${t}°, in cm. Use π = {22|7}.`, fr(Math.round(a * 6 + 12 * r), 6), `The arc is ${fr(Math.round(a * 6), 6)} cm, and the two radii add ${n(2 * r)} cm.`, [[fr(Math.round(a * 6), 6), 'stop', 'That\'s the arc. Add the two straight edges.'], [fr(Math.round(a * 6 + 6 * r), 6), 'calc', 'There are two straight edges.']]]; },
            () => { const r = pick([7, 14, 21, 28, 35]);
                return [`The circumference of a circle is ${44 * r / 7} cm. Find its area in cm². Use π = {22|7}.`, `${n(PI7 * r * r)} cm²`, `2πr = ${44 * r / 7} gives r = ${r}, and {22|7} × ${r} × ${r} = ${n(PI7 * r * r)}.`, [[n(4 * PI7 * r * r), 'calc', `r is ${r}. ${2 * r} is the diameter.`], [n(r), 'stop', 'That\'s the radius. Now find the area.']]]; },
            () => { const d = pick([35, 42, 56, 70, 84]), k = pick([50, 100, 150, 200, 250]), c = 22 * d / 7;
                return [`A wheel has a diameter of ${d} cm. How many times does it turn to roll ${n(c * k / 100)} m? Use π = {22|7}.`, n(k), `One turn is {22|7} × ${d} = ${c} cm, and ${n(c * k)} ÷ ${c} = ${k}.`, [[n(k / 2), 'calc', `${d} cm is the diameter. One turn is πd, not 2πd.`], [n(k / 100), 'calc', 'Use the same unit for both. 1 m is 100 cm.']]]; },
            () => { const [p, q] = pick(PARTS);
                return [`The areas of two circles are in the ratio ${p * p} : ${q * q}. In what ratio are their circumferences? Type it like 1 : 5.`, `${p} : ${q}`, `Area goes with r², so the radii are in the ratio ${p} : ${q}.`, [[`${p * p} : ${q * q}`, 'idea', 'Area goes with r², so take the roots.'], [`${p ** 4} : ${q ** 4}`, 'idea', 'Take the root. Don\'t square.']]]; },
            () => { const r = R(4, 12), a = R(3, 10) * 2;
                return [`A sector has a radius of ${r} cm and an arc of ${a} cm. Find its area in cm².`, `${r * a / 2} cm²`, `{1|2} × ${a} × ${r} = ${r * a / 2}.`, [[n(r * a), 'stop', 'Halve it: {1|2} × arc × radius.'], [n(a + 2 * r), 'read', 'That\'s the perimeter.']]]; },
            () => { const [r, s] = pick([[7, 14], [7, 21], [14, 21], [14, 28], [21, 28]]);
                return [`Two circles with the same centre have radii ${r} cm and ${s} cm. Find the area of the ring between them, in cm². Use π = {22|7}.`, `${n(PI7 * (s * s - r * r))} cm²`, `${n(PI7 * s * s)} − ${n(PI7 * r * r)} = ${n(PI7 * (s * s - r * r))}.`, [[n(PI7 * (s - r) ** 2), 'idea', 'Square first, then subtract.'], [n(PI7 * (s * s + r * r)), 'sign', 'Take the small circle away.']]]; },
            () => { const h = R(2, 11);
                return [`Through how many degrees does the hour hand of a clock turn in ${h} hours?`, n(30 * h), `It turns 30° each hour: ${h} × 30 = ${30 * h}.`, [[n(360 * h), 'read', 'That\'s the minute hand.'], [n(6 * h), 'read', 'The minute hand turns 6° a minute. The hour hand turns 360° in 12 hours.']]]; }
        ],
        12: [
            () => { const r = pick([7, 14, 21, 3.5]), l = R(5, 20) * 2;
                return [`Find the curved surface area of a cone of radius ${r} cm and slant height ${l} cm, in cm². Use π = {22|7}.`, `${n(PI7 * r * l)} cm²`, `πrl = {22|7} × ${r} × ${l} = ${n(PI7 * r * l)}.`, [[n(2 * PI7 * r * l), 'calc', 'It\'s πrl, not 2πrl.'], [n(PI7 * r * (l + r)), 'read', 'That\'s with the base. Only the curved part is asked.']]]; },
            () => { const a = R(2, 12);
                return [`Two cubes of edge ${a} cm are joined face to face. Find the surface area of the new cuboid, in cm².`, `${10 * a * a} cm²`, `Two of the 12 faces are hidden: 10 × ${a * a} = ${10 * a * a}.`, [[n(12 * a * a), 'idea', 'Two faces are hidden where they join.'], [n(11 * a * a), 'calc', 'Two faces are hidden, one on each cube.'], [n(6 * a * a), 'read', 'That\'s one cube.']]]; },
            () => { const [r, h, l] = pick(TRIPLES);
                return [`A cone has a radius of ${r} cm and a height of ${h} cm. Find its slant height in cm.`, n(l), `√(${r * r} + ${h * h}) = ${l}.`, [[n(r + h), 'idea', 'Square them first, then add and take the root.'], [n(l * l), 'stop', 'Take the square root.']]]; },
            () => { const r = pick([3, 6, 9, 12]);
                return [`Find the volume of a hemisphere of radius ${r} cm, in cm³. Leave π in your answer.`, `${2 * r ** 3 / 3}π cm³`, `{2|3}π × ${r ** 3} = ${2 * r ** 3 / 3}π.`, [[`${4 * r ** 3 / 3}π`, 'idea', 'That\'s a whole sphere.'], [`${2 * r * r}π`, 'read', 'That\'s the curved surface. You need the volume.']]]; },
            () => { const [R1, r, h] = pick([[3, 2, 9], [6, 4, 18], [3, 1, 36], [6, 3, 32], [6, 6, 8], [9, 6, 27], [6, 2, 72], [3, 3, 4], [12, 8, 36]]);
                return [`A metal sphere of radius ${R1} cm is melted and made into a cylinder of radius ${r} cm. Find the height of the cylinder in cm.`, n(h), `{4|3}π × ${R1 ** 3} = ${4 * R1 ** 3 / 3}π, and ${4 * R1 ** 3 / 3}π ÷ ${r * r}π = ${h}.`, [[n(h / 2), 'idea', 'That\'s for a hemisphere. Use {4|3}πr³.'], [n(4 * R1 ** 3 / 3 / r), 'calc', `The cylinder's base is π × ${r}², not π × ${r}.`]]]; },
            () => { const r = pick([7, 14, 21, 3.5]);
                return [`Find the area of the inside of a hemispherical bowl of radius ${r} cm, in cm². Use π = {22|7}.`, `${n(2 * PI7 * r * r)} cm²`, `2πr² = 2 × {22|7} × ${n(r * r)} = ${n(2 * PI7 * r * r)}.`, [[n(3 * PI7 * r * r), 'read', 'The bowl has no lid, so leave the flat circle out.'], [n(4 * PI7 * r * r), 'idea', 'That\'s a whole sphere.'], [n(PI7 * r * r), 'calc', 'The curved part is 2πr².']]]; },
            () => { const r = pick([7, 14, 3.5]), h = R(4, 20);
                return [`Find the volume of a cylinder of radius ${r} cm and height ${h} cm, in cm³. Use π = {22|7}.`, `${n(PI7 * r * r * h)} cm³`, `{22|7} × ${n(r * r)} × ${h} = ${n(PI7 * r * r * h)}.`, [[n(2 * PI7 * r * h), 'read', 'That\'s the curved surface. You need the volume.'], [n(PI7 * r * h), 'calc', 'The radius is squared.'], [n(PI7 * r * r * h / 3), 'idea', 'That\'s a cone. A cylinder isn\'t divided by 3.']]]; },
            () => { const [p, q] = pick(PARTS);
                return [`The volumes of two spheres are in the ratio ${p ** 3} : ${q ** 3}. In what ratio are their surface areas? Type it like 1 : 5.`, `${p * p} : ${q * q}`, `The radii are in the ratio ${p} : ${q}, and area goes with r².`, [[`${p} : ${q}`, 'stop', 'That\'s the radii. Square them for areas.'], [`${p ** 3} : ${q ** 3}`, 'idea', 'Take the cube root first, then square.']]]; },
            () => { const v = R(4, 40) * 3;
                return [`A cylinder has a volume of ${v} cm³. Find the volume of a cone with the same radius and height, in cm³.`, `${v / 3} cm³`, `A cone is one third of its cylinder: ${v} ÷ 3 = ${v / 3}.`, [[n(3 * v), 'idea', 'The cone is the smaller one.'], [n(v / 2), 'idea', 'It\'s a third, not a half.']]]; },
            () => { const k = R(2, 6), s = pick(['cone', 'cylinder']);
                return [`The radius of a ${s} becomes ${k} times as big, and its height stays the same. Its volume becomes how many times as big?`, n(k * k), `The volume depends on r², and ${k}² = ${k * k}.`, [[n(k), 'idea', `The volume has r², so it's ${k} × ${k}.`], [n(k ** 3), 'idea', 'Only the radius changed, not the height.']]]; },
            () => { const r = R(3, 9), h = R(4, 15);
                return [`A cone stands on a hemisphere of radius ${r} cm. The total height is ${r + h} cm. How high is the cone, in cm?`, n(h), `The hemisphere is as tall as its radius: ${r + h} − ${r} = ${h}.`, [[n(2 * r + h), 'sign', 'Take the hemisphere away.']]]; }
        ],
        13: [
            () => { const l = R(1, 12) * 5, h = pick([5, 10, 15, 20]);
                return [`Find the class mark of ${l}–${l + h}.`, n(l + h / 2), `{${l} + ${l + h}|2} = ${n(l + h / 2)}.`, [[n(h), 'read', 'That\'s the class size.'], [n(2 * l + h), 'stop', 'Halve it.']]]; },
            () => { const m = R(15, 50), k = R(15, 50);
                return [`The mean of some data is ${m} and the median is ${k}. Using 3 median = mode + 2 mean, find the mode.`, n(3 * k - 2 * m), `${3 * k} − ${2 * m} = ${n(3 * k - 2 * m)}.`, [[n(3 * m - 2 * k), 'read', 'You swapped the mean and the median.'], [n(3 * k - m), 'calc', 'Take away 2 × the mean.']]]; },
            () => { const mean = R(10, 40), d = not0(-5, 5) * 3;
                return [`The mode of some data is ${mean + d} and the mean is ${mean}. Using 3 median = mode + 2 mean, find the median.`, n(mean + d / 3), `{${mean + d} + ${2 * mean}|3} = ${n(mean + d / 3)}.`, [[n(3 * mean + d), 'stop', 'Divide by 3.'], [n((2 * mean + 2 * d + mean) / 3), 'read', 'You swapped the mode and the mean.']]]; },
            () => { const m = R(8, 40), f = pick([10, 20, 25, 30, 40, 50]);
                return [`If Σfx = ${m * f} and Σf = ${f}, find the mean.`, n(m), `${m * f} ÷ ${f} = ${m}.`, [[fr(f, m * f), 'idea', 'Upside down. It\'s Σfx ÷ Σf.']]]; },
            () => { const m = R(4, 12), f = pick([10, 20, 25, 30]), c = R(2, 6), k = R(2, 12);
                return [`The mean of some data is ${m}. Σfx = ${m * f - c * k} + ${c}k and Σf = ${f}. Find k.`, n(k), `${m * f - c * k} + ${c}k = ${m * f}, so ${c}k = ${c * k}.`, [[n(c * k), 'stop', `That's ${c}k. Divide by ${c}.`]]]; },
            () => { const f = [R(2, 9), R(4, 12), R(5, 15), R(3, 12)], i = R(1, 2);
                return [`0–10: ${f[0]}, 10–20: ${f[1]}, 20–30: ${f[2]}, 30–40: ${f[3]}. Find the cumulative frequency of ${i}0–${i + 1}0.`, n(f.slice(0, i + 1).reduce((a, x) => a + x)), `${f.slice(0, i + 1).join(' + ')} = ${f.slice(0, i + 1).reduce((a, x) => a + x)}.`, [[n(f[i]), 'read', 'That\'s its own frequency. Add the ones before.']]]; },
            () => { const k = R(5, 9), m = R(12, 30), d = not0(-3, 3), out = m * k - (m + d) * (k - 1);
                return [`The mean of ${k} numbers is ${m}. One is removed, and the mean of the rest is ${m + d}. Which number was removed?`, n(out), `${k} × ${m} − ${k - 1} × ${m + d} = ${m * k} − ${(m + d) * (k - 1)} = ${n(out)}.`, [[n(-d), 'idea', 'Use the totals, not the means.'], [n(Math.abs(d)), 'idea', 'Use the totals, not the means.'], [n(m * k - (m + d) * k), 'calc', `There are only ${k - 1} numbers left.`]]]; },
            () => { const m = R(10, 60), k = R(2, 9), up = pick([1, -1]);
                return [`The mean of some data is ${m}. Every value goes ${up > 0 ? 'up' : 'down'} by ${k}. Find the new mean.`, n(m + up * k), `The whole set slides along by ${k}, and the mean slides with it.`, [[n(m), 'idea', 'Every value moves, so the mean moves too.'], [n(m * k), 'idea', 'Add or take away. Don\'t multiply.']]]; },
            () => { const h = pick([10, 20]), i = R(1, 3), [x, y] = pick([[2, 4], [3, 6], [4, 4], [6, 3], [4, 2], [2, 8], [8, 2], [5, 5]]), f1 = R(10, 16), mode = h * i + x / (x + y) * h;
                return [`The modal class is ${h * i}–${h * (i + 1)}, with frequency ${f1}. The class before it has ${f1 - x} and the class after it has ${f1 - y}. Find the mode. (Round to 2 decimals if you need to.)`, +(mode * 100).toFixed(6) % 1 ? fr(Math.round(h * i * (x + y) + x * h), x + y) : n(mode), `${h * i} + {${f1} − ${f1 - x}|2 × ${f1} − ${f1 - x} − ${f1 - y}} × ${h} = ${h * i} + {${x}|${x + y}} × ${h}.`, [[n(x / (x + y) * h), 'stop', `Add the lower limit, ${h * i}.`], [n(h * i + y / (x + y) * h), 'read', 'You swapped the class before and the class after.']]]; },
            () => { const h = 10, i = R(1, 3), f = pick([8, 10, 16, 20]), cf = R(5, 15), part = R(1, 3) / 4 * f, N = (cf + part) * 2;
                return [`n = ${N}, the median class is ${h * i}–${h * (i + 1)} with frequency ${f}, and the running total before it is ${cf}. Find the median.`, n(h * i + part / f * h), `${h * i} + {${N / 2} − ${cf}|${f}} × ${h} = ${n(h * i + part / f * h)}.`, [[n(part / f * h), 'stop', `Add the lower limit, ${h * i}.`], [n(h * i + (N - cf) / f * h), 'calc', 'Use half of n.']]]; }
        ],
        14: [
            () => { const k = R(1, 5);
                return [`A die is thrown once. Find the probability of a number greater than ${k}.`, fr(6 - k, 6), `${6 - k} of the 6 faces.`, [[fr(7 - k, 6), 'read', `Greater than ${k} leaves out the ${k}.`], [fr(k, 6), 'read', `That's ${k} or less.`]]]; },
            () => { const p = R(3, 97);
                return [`If P(E) = ${n(p / 100)}, find P(not E).`, n((100 - p) / 100), `1 − ${n(p / 100)} = ${n((100 - p) / 100)}.`, [[n((100 + p) / 100), 'sign', 'Take it away from 1.']]]; },
            () => { const s = R(2, 12), w = 6 - Math.abs(7 - s);
                return [`Two dice are thrown. Find the probability that the sum is ${s}.`, fr(w, 36), `There ${w === 1 ? 'is 1 way' : `are ${w} ways`} out of 36.`, [['1/11', 'idea', 'The sums from 2 to 12 aren\'t equally likely. Count pairs out of 36.'], [fr(Math.ceil(w / 2), 36), 'idea', '(1, 2) and (2, 1) are different. Count both.']]]; },
            () => { const [what, c, say] = pick([['an ace', 4, ''], ['a king', 4, ''], ['a heart', 13, ''], ['a red card', 26, ''], ['a face card', 12, ''], ['a black king', 2, ''], ['a red face card', 6, ''], ['a queen of hearts', 1, ''], ['a black ace', 2, ''], ['a number card from 2 to 10', 36, '']]), q = pick([0, 1]);
                return [`One card is drawn from a pack of 52. Find the probability that it ${q ? 'isn\'t' : 'is'} ${what}.`, fr(q ? 52 - c : c, 52), q ? `${c} of the 52 cards are, so 52 − ${c} = ${52 - c} aren't.` : `${c} of the 52 cards.`, [[fr(q ? c : 52 - c, 52), 'read', q ? 'Read it again: it says **isn\'t**.' : 'That\'s the chance that it isn\'t.']]]; },
            () => { const [r, u, g] = [R(2, 9), R(2, 9), R(2, 9)], t = r + u + g;
                return [`A bag has ${r} red, ${u} blue and ${g} green balls. Find the probability of not drawing a red one.`, fr(u + g, t), `${u + g} of the ${t} balls aren't red.`, [[fr(r, t), 'read', 'That\'s red. You need not red.'], [fr(u + g, r), 'idea', 'All the balls go below, the red ones too.']]]; },
            () => { const top = pick([20, 25, 30, 40, 50]), k = R(3, 9), c = Math.floor(top / k);
                return [`A number is chosen from 1 to ${top}. Find the probability that it is a multiple of ${k}.`, fr(c, top), `There are ${c}: ${k}, ${2 * k}, …, ${c * k}.`, [[fr(1, k), 'idea', `Count them. ${top} isn't a multiple of ${k}.`]]]; },
            () => { const q = R(3, 6), r = R(3, 9);
                return [`A bag has ${r} red balls and some blue ones. The probability of red is {1|${q}}. How many blue balls are there?`, n(r * q - r), `${r} is {1|${q}} of ${r * q}, and ${r * q} − ${r} = ${r * q - r}.`, [[n(r * q), 'stop', 'That\'s all of them. Take the red ones away.']]]; },
            () => { const k = R(0, 3), c = [1, 3, 3, 1][k], [w, all] = pick([[`exactly ${k} ${k === 1 ? 'head' : 'heads'}`, c], ...(k ? [[`at least ${k} ${k === 1 ? 'head' : 'heads'}`, [8, 7, 4, 1][k]]] : []), ...(k < 3 ? [[`at most ${k} ${k === 1 ? 'head' : 'heads'}`, [1, 4, 7][k]]] : [])]);
                return [`Three coins are tossed. Find the probability of ${w}.`, fr(all, 8), `${all} of the 8 outcomes.`, [[fr(c, 8), 'read', `That's exactly ${k}. Read "at least" and "at most" again.`], [fr(k, 3), 'idea', 'List all 8 outcomes: HHH, HHT, HTH and so on.']]]; },
            () => { const w = pick(['MATHEMATICS', 'PROBABILITY', 'ASSASSINATION', 'STATISTICS', 'TRIANGLE', 'POLYNOMIAL', 'HYPOTENUSE', 'EQUATION', 'SCHOOL', 'TANGENT']), v = [...w].filter(c => 'AEIOU'.includes(c));
                return [`A letter is chosen from the word ${w}. Find the probability that it is a vowel.`, fr(v.length, w.length), `${v.join(', ')}: ${v.length} of the ${w.length} letters.`, [[fr(new Set(v).size, w.length), 'calc', 'Count a letter each time it\'s there.'], [fr(w.length - v.length, w.length), 'read', 'That\'s the other letters.']]]; },
            () => { const k = pick([4, 6, 8, 10, 12, 15, 18, 20, 24, 30]); let c = 0; for (let i = 1; i < 7; i++) for (let j = 1; j < 7; j++) if (i * j === k) c++;
                return [`Two dice are thrown. Find the probability that the product is ${k}.`, fr(c, 36), `There are ${c} ways out of 36.`, [[fr(Math.ceil(c / 2), 36), 'idea', '(2, 3) and (3, 2) are different. Count both.']]]; }
        ]
    };

    // ---------- Making one ----------
    const KEY = /^~(\w+)\.(\d+)\.(\d+)$/, made = new Map();
    function make(id) {
        if (made.has(id)) return made.get(id);
        const [, unit, which, seed] = id.match(KEY) || [], maker = MAKERS[unit]?.[which];
        if (!maker) return null;
        const was = next;
        next = seeded(Number(seed));
        const [q, answer, why, slips] = maker();
        next = was;
        const question = { id, unit, q, typed: true, answer, why, from: `Chapter ${unit}`, slips: [] };
        // Sometimes a slip lands on the right answer, or on another slip
        slips.forEach(([wrong, kind, say]) => {
            if (!window.LearnCheck.answer(question, wrong).right && !question.slips.some(s => s[0] === wrong)) question.slips.push([wrong, kind, say]);
        });
        made.set(id, question);
        return question;
    }

    // count new ones from these chapters, each from a different maker for as long as there are some
    function fresh(units, count) {
        const pool = units.flatMap(u => MAKERS[u].map((m, i) => [u, i])), ids = [];
        let left = [];
        while (ids.length < count && pool.length) {
            if (!left.length) left = pool.slice();
            const [[u, i]] = left.splice(Math.floor(Math.random() * left.length), 1);
            ids.push(`~${u}.${i}.${Math.floor(Math.random() * 1e6)}`);
        }
        return ids;
    }

    LearnAdd('maths', { maker: { make, fresh, count: unit => MAKERS[unit].length } });
})();
