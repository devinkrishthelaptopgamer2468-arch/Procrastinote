// Maths chapter 1: Real Numbers. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '1',
    notes: [
        { heading: 'Prime factors' },
        { point: '**Fundamental Theorem of Arithmetic**: every composite number is a product of **primes** in only **one way** (the order doesn\'t matter).' },
        { point: '**HCF** = the **smallest** power of each prime they **share**.' },
        { point: '**LCM** = the **greatest** power of **every** prime that appears.' },
        { point: 'For **two** numbers: **HCF × LCM = product of the numbers**.' },
        { example: 'Find the HCF and LCM of 84 and 120.', steps: ['84 = 2² × 3 × 7 and 120 = 2³ × 3 × 5', 'HCF: they share 2 and 3. Smallest powers: 2² × 3 = **12**', 'LCM: greatest power of every prime: 2³ × 3 × 5 × 7 = **840**', 'Check: 12 × 840 = 10,080 and 84 × 120 = 10,080'], answer: 'HCF 12, LCM 840' },
        { heading: 'Which one does the question want?' },
        { table: [['Words in the question', 'Find the'], ['Greatest, longest, maximum, equal groups, divides exactly', '**HCF**'], ['Together again, smallest number divisible by, at the same time', '**LCM**']] },
        { point: '"Greatest number that divides a and b, leaving remainders": **take the remainders away first**, then find the HCF.' },
        { point: 'A number ends in 0 only if its primes include both **2 and 5**.' },
        { heading: 'Irrational numbers' },
        { point: '**Rational**: can be written as {p|q}, with whole numbers and q not 0. **Irrational**: can\'t.' },
        { point: '√2, √3, √5 and the root of any other **prime** are irrational.' },
        { point: 'If a prime p divides a², then **p divides a**. Every proof uses this.' },
        { example: 'Prove that √5 is irrational.', steps: ['Suppose √5 is rational: √5 = {a|b}, where a and b share no factor except 1.', 'Then a² = 5b², so 5 divides a², and so **5 divides a**. Let a = 5c.', 'Then 25c² = 5b², so b² = 5c², and so **5 divides b** too.', 'But a and b weren\'t meant to share a factor. This is a **contradiction**.'], answer: 'So √5 is irrational.' },
        { point: 'Rational ± irrational = **irrational**. A non-zero rational × irrational = **irrational**.' },
        { trap: 'HCF × LCM = product works for two numbers only, not three.' },
        { trap: 'Irrational × irrational can be rational: √2 × √8 = √(16) = 4.' },
        { remember: 'HCF is never bigger than the smaller number. LCM is never smaller than the bigger one. Use this to catch mistakes.' }
    ],
    cards: [
        ['Fundamental Theorem of Arithmetic', 'Every composite number is a product of primes in only one way, apart from the order'],
        ['HCF from prime factors', 'Multiply the smallest power of each prime they share'],
        ['LCM from prime factors', 'Multiply the greatest power of every prime that appears'],
        ['HCF × LCM', 'Equals the product of the two numbers (only for two numbers)'],
        ['Co-prime numbers', 'Numbers whose HCF is 1'],
        ['LCM of two co-prime numbers', 'Their product'],
        ['Rational number', 'Can be written as {p|q}, where p and q are whole numbers and q is not 0'],
        ['Irrational number', 'Can\'t be written as {p|q}, like √2 or π'],
        ['If a prime p divides a²', 'Then p divides a'],
        ['First line of an irrational proof', 'Suppose it is rational, so it equals {a|b} with a and b co-prime'],
        ['When a number ends in 0', 'Its prime factors include both 2 and 5'],
        ['"When will they ring together again?"', 'Find the LCM'],
        ['"Longest piece that measures both exactly"', 'Find the HCF'],
        ['Rational + irrational', 'Always irrational']
    ],
    questions: [
        ['The HCF of 48 and 180 is', '12', '48 = 2⁴ × 3 and 180 = 2² × 3² × 5. They share 2² × 3 = 12.', [['6', 'calc', 'You missed a 2. Both numbers have 2 × 2 in them.'], ['720', 'idea', 'That\'s the LCM. The HCF takes only what both numbers share.'], ['24', 'calc', '24 doesn\'t divide 180. 180 has only two 2s.']]],
        ['The LCM of 12, 15 and 20 is', '60', 'Greatest powers: 2² × 3 × 5 = 60.', [['180', 'calc', '180 works, but a smaller number works too. Use each prime only as often as one number needs it.'], ['30', 'calc', '12 doesn\'t go into 30. 12 needs the 2 twice.'], ['3', 'idea', 'That\'s the HCF. The LCM is at least as big as the biggest number.'], ['3600', 'idea', 'You multiplied all three. Shared primes count only once.']]],
        ['The HCF of two numbers is 9 and their LCM is 360. If one number is 45, the other is', '72', '9 × 360 ÷ 45 = 72.', [['8', 'idea', 'You divided the LCM by 45 and left out the HCF. The rule is HCF × LCM = one number × the other.'], ['40', 'idea', 'You divided the LCM by the HCF. Multiply them, then divide by 45.']]],
        ['If p = a²b³ and q = a³b, where a and b are primes, then the LCM of p and q is', 'a³b³', 'Take the greatest power of each: a³ and b³.', [['a²b', 'idea', 'That\'s the HCF. For the LCM take the greatest power of each.'], ['a⁵b⁴', 'idea', 'That\'s p × q. The LCM takes the greatest power of each prime, and doesn\'t add them.']]],
        ['The greatest number that divides 62 and 132, leaving remainders 2 and 12, is', '60', 'Take the remainders away: 60 and 120. Their HCF is 60.', [['2', 'read', 'You took the HCF of 62 and 132. Take the remainders away first.'], ['120', 'calc', '120 doesn\'t divide 60. You need the HCF, not the bigger number.'], ['30', 'calc', '30 works, but a bigger number works too.']]],
        ['A number that ends in 0 has 2 as a prime factor. Which other prime must it have?', '5', '10 = 2 × 5, so it needs both. That\'s why 6ⁿ never ends in 0: it\'s made only of 2s and 3s.', [['10', 'idea', '10 isn\'t prime. Split it.'], ['2', 'read', 'That one is given. 10 = 2 × ?']]],
        ['In the prime factorisation of 360, the sum of the powers is', '6', '360 = 2³ × 3² × 5¹, and 3 + 2 + 1 = 6.', [['3', 'read', 'That\'s how many different primes there are. Add their powers.'], ['5', 'calc', 'The 5 has a power too: 5 is 5¹.'], ['10', 'read', 'You added the primes. Add the small numbers above them.']]],
        ['Two bells ring every 18 minutes and every 24 minutes. They ring together at 9:00 am. After how many minutes do they next ring together?', '72', 'The LCM of 18 and 24 is 72, so it\'s at 10:12 am.', [['6', 'idea', 'That\'s the HCF. Neither bell rings after 6 minutes. You need a number that both 18 and 24 go into.'], ['432', 'calc', 'They do ring together then, but not for the first time.'], ['42', 'idea', 'Adding doesn\'t help. Look for a number that\'s in both times tables.']]],
        ['One of these is irrational: √(49), 0.333…, √7, {22|7}. Which one?', '√7', '√(49) = 7, 0.333… = {1|3}, and {22|7} is already a fraction. (It is only close to π.)', [['√49', 'idea', '√49 is exactly 7, which is rational.'], ['0.333', 'idea', 'A decimal that repeats forever is a fraction. This one is {1|3}.'], ['22/7', 'idea', 'It\'s already a fraction. It is only close to π.']]],
        ['(2 + √3)(2 − √3) is', '1', 'It is 2² − (√3)² = 4 − 3 = 1.', [['7', 'sign', '(√3)² is taken away here, not added.'], ['4−2√3', 'calc', 'The middle parts cancel: −2√3 + 2√3 = 0.']]],
        ['Two co-prime numbers have a product of 221. Their LCM is', '221', 'Their HCF is 1, so the LCM is the product.', [['1', 'read', 'That\'s their HCF. The question asks for the LCM.']]],
        ['The HCF of the smallest prime number and the smallest composite number is', '2', 'They are 2 and 4.', [['1', 'idea', '1 isn\'t prime. The smallest prime is 2, and the smallest composite is 4.'], ['4', 'idea', '4 doesn\'t divide 2. The HCF has to divide both.']]],
        ['The product of a non-zero rational number and an irrational number is always', 'irrational', 'If it were rational, dividing would make the irrational one rational too.', [['rational', 'idea', 'Try one: 2 × √3. Can you write 2√3 as a fraction?']]],
        ['5 × 7 × 11 + 7 is composite, because 7 comes out of it: 5 × 7 × 11 + 7 = 7 × ?', '56', 'Take out 7: it is 7 × (55 + 1) = 7 × 56.', [['55', 'calc', 'The last 7 leaves a 1 behind: 55 + 1.'], ['62', 'calc', 'Only a 1 is left of the last 7, not the 7 itself.']]],
        ['The least number that both 14 and 35 divide exactly is', '70', '14 = 2 × 7 and 35 = 5 × 7, so the LCM is 2 × 5 × 7.', [['490', 'calc', '490 works, but 7 is shared, so count it only once.'], ['7', 'idea', 'That\'s the HCF. You need a number that 14 and 35 go into.']]],
        ['To prove that √3 is irrational, we begin by supposing that it is', 'rational', 'Then we show that this leads to something impossible.', [['irrational', 'idea', 'That\'s what we want to prove. We suppose the opposite, and show that it can\'t be.']]],
        ['Two ribbons, 96 cm and 120 cm long, are cut into equal pieces with none left over. The longest each piece can be is', '24', '"Longest" means HCF: 2³ × 3 = 24.', [['480', 'idea', 'That\'s the LCM. A piece can\'t be longer than the ribbon.'], ['12', 'calc', '12 works, but a longer piece works too.'], ['8', 'calc', 'They also share a 3.'], ['48', 'calc', '48 doesn\'t go into 120.']]],
        ['12 and 35 share no prime factor. So their HCF is', '1', '12 = 2² × 3 and 35 = 5 × 7. Nothing is shared, which is why the HCF is 1.', [['0', 'idea', 'Nothing divides by 0. When they share no prime, 1 still divides both.'], ['420', 'read', 'That\'s their LCM.']]]
    ],
    written: [
        [2, 'Find the HCF and LCM of 90 and 144 by prime factorisation.', ['90 = 2 × 3² × 5 and 144 = 2⁴ × 3²', 'HCF = 2 × 3² = **18** and LCM = 2⁴ × 3² × 5 = **720**']],
        [2, 'Can 12ⁿ end with the digit 0 for any natural number n? Give a reason.', ['To end in 0, a number must have both **2 and 5** as prime factors.', '12ⁿ = (2² × 3)ⁿ has **no factor 5**, and prime factors are unique. So **no**.']],
        [2, 'Explain why 3 × 5 × 13 + 5 is a composite number.', ['Take out 5: 5 × (39 + 1) = **5 × 40**', 'It has factors other than 1 and itself, so it is **composite**.']],
        [3, 'Prove that √3 is irrational.', ['Suppose √3 = {a|b}, where a and b are **co-prime** and b is not 0. Then **a² = 3b²**.', 'So 3 divides a², and so **3 divides a**. Put a = 3c: 9c² = 3b², so b² = 3c² and **3 divides b**.', 'a and b share the factor 3, which **contradicts** what we supposed. So √3 is irrational.'], 'Based on a textbook question'],
        [3, 'Given that √2 is irrational, prove that 4 − 3√2 is irrational.', ['Suppose 4 − 3√2 is rational, so it equals **{a|b}** with whole numbers a and b.', 'Then 3√2 = 4 − {a|b}, so **√2 = {4b − a|3b}**, which is rational.', 'But √2 is irrational. This is a **contradiction**, so 4 − 3√2 is irrational.']],
        [3, 'Three lights flash every 12, 18 and 30 seconds. They flash together at 8:00 am. When do they next flash together? How many more times do they do so by 9:00 am?', ['12 = 2² × 3, 18 = 2 × 3² and 30 = 2 × 3 × 5', 'LCM = 2² × 3² × 5 = **180 seconds** = 3 minutes, so they next flash together at **8:03 am**.', '60 ÷ 3 = **20 times**']],
        [3, 'Find the greatest number that divides 245 and 1037, leaving a remainder of 5 each time.', ['Take away the remainders: **240 and 1032**.', '240 = 2⁴ × 3 × 5 and 1032 = 2³ × 3 × 43', 'HCF = 2³ × 3 = **24**']],
        [3, 'Two numbers are in the ratio 3 : 4 and their HCF is 15. Find the numbers and their LCM.', ['The numbers are 3 × 15 = **45** and 4 × 15 = **60**.', 'HCF × LCM = product, so LCM = 45 × 60 ÷ 15', 'LCM = **180**']],
        [4, 'Case study: For a quiz, 60 Maths, 84 Science and 108 English students must sit in rooms. Every room has the same number of students, all from one subject. (i) What is the largest number in each room? (ii) How many rooms are needed? (iii) Find the LCM of 60, 84 and 108. (iv) Is HCF × LCM equal to 60 × 84 × 108?', ['(i) 60 = 2² × 3 × 5, 84 = 2² × 3 × 7, 108 = 2² × 3³. HCF = **12** students.', '(ii) 5 + 7 + 9 = **21 rooms**', '(iii) 2² × 3³ × 5 × 7 = **3780**', '(iv) **No.** 12 × 3780 = 45,360, but the product is 544,320. The rule works for two numbers only.']],
        [5, 'Prove that √7 is irrational. Use it to show that 2 + 5√7 is irrational.', ['Suppose √7 = {a|b}, with a and b **co-prime**. Then **a² = 7b²**.', 'So 7 divides a², and so **7 divides a**. Put a = 7c.', '49c² = 7b² gives b² = 7c², so **7 divides b**. This is a **contradiction**, so √7 is irrational.', 'Now suppose 2 + 5√7 = {p|q}. Then **√7 = {p − 2q|5q}**, which is rational.', 'That contradicts the first part, so **2 + 5√7 is irrational**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Numbers are built from primes',
                say: [
                    'A **prime** can only be divided by 1 and itself: 2, 3, 5, 7, 11… Every other whole number above 1 is primes multiplied together. 12 is 2 × 2 × 3, and there is no other way to build it.',
                    'Slide the numbers and watch them break into primes.'
                ],
                see: { kind: 'primes', a: 12, b: 20 },
                ask: ['Fill the gap with a prime: 60 = 2 × 2 × 3 × ?', '5', '2 × 2 × 3 is 12. How many 12s are in 60?', '2, 2, 3 and 5 are all prime, and they multiply to 60.', [['15', 'calc', 'You\'ve used the 3 already.']]]
            },
            {
                title: 'The middle is the HCF',
                say: [
                    'Put two numbers in overlapping circles. The primes they **share** drop into the middle.',
                    'Multiply the middle and you get the **HCF**, the biggest number that divides both.'
                ],
                see: { kind: 'primes', a: 36, b: 48 },
                ask: ['30 = 2 × 3 × 5 and 42 = 2 × 3 × 7. What is their HCF?', '6', 'Which primes are in both?', 'They share 2 and 3, and 2 × 3 = 6.', [['210', 'idea', 'That\'s the LCM, with every prime. The HCF has only the shared ones.'], ['2', 'calc', 'They share one more prime.']]]
            },
            {
                title: 'Everything once is the LCM',
                say: [
                    'Now multiply **every** circle once: left, middle and right. That is the **LCM**, the smallest number that both divide into.',
                    'Try two numbers that share nothing, like 8 and 15. What happens to the LCM?'
                ],
                see: { kind: 'primes', a: 8, b: 15 },
                ask: ['4 and 9 share no primes. Their LCM is', '36', 'If the middle is empty, what do you multiply?', 'Nothing is shared, so every prime of both is used: that is the product.', [['1', 'read', 'That\'s the HCF.']]]
            },
            {
                title: 'Which one is the story asking for?',
                say: ['Exam questions hide HCF and LCM in stories. If you are **cutting or sharing**, you want something that goes **into** the numbers: HCF. If you are **waiting for things to meet**, you want something they both go into: LCM.'],
                see: { kind: 'sort', groups: ['HCF', 'LCM'], items: [['Two buses leave together. When next?', 1, 'They meet at a multiple of both times.'], ['The largest tile that fits a floor exactly', 0, 'The tile goes into both sides.'], ['The smallest number divisible by 8 and 9', 1, 'Smallest multiple of both.'], ['Equal groups, as big as possible', 0, 'The group size divides both.'], ['Runners meet again at the start', 1, 'Each finishes a whole number of laps.'], ['Longest rod that measures two lengths', 0, 'The rod goes into both.']], done: 'Cutting up: HCF. Meeting again: LCM.' },
                ask: ['Pencils come in packs of 12 and erasers in packs of 8. You want the same number of each. What\'s the smallest number of each you can buy?', '24', 'You are buying packs until the totals match.', '24 is the first number in both the 12 and 8 times tables.', [['4', 'idea', 'That\'s the HCF. You\'re buying packs until the totals match, so the number grows.'], ['96', 'calc', 'That works, but they match sooner.']]]
            },
            {
                title: 'A shortcut for two numbers',
                say: [
                    'Multiply the two numbers and the shared primes get used **twice**. Multiply HCF × LCM and the same thing happens. So they are equal: **HCF × LCM = a × b**.',
                    'If you know three of these, you can find the fourth.'
                ],
                see: { kind: 'worked', q: 'The HCF of 24 and another number is 6. Their LCM is 120. Find the other number.', lines: [['HCF × LCM = 24 × other', 'Start with the rule.'], ['6 × 120 = 24 × other', 'Put in what you know.'], ['720 = 24 × other', 'Multiply the left side.'], ['other = {720|24} = 30', 'Divide. Check: 24 and 30 share 2 × 3 = 6. Yes.']] },
                ask: ['HCF = 5, LCM = 60, one number is 15. The other is', '20', '5 × 60 is 300. Divide by the number you know.', '300 ÷ 15 = 20.', [['4', 'idea', 'You left out the HCF. Start with 5 × 60.'], ['12', 'idea', 'You divided 60 by 5. Multiply them first.']]]
            },
            {
                title: 'Numbers that refuse to be fractions',
                say: [
                    '**Rational** numbers can be written as a fraction. Decimals that stop or repeat are rational too. But some numbers can\'t be written as a fraction, however hard you try: they are **irrational**.',
                    'Careful: a root isn\'t always irrational.'
                ],
                see: { kind: 'sort', groups: ['Rational', 'Irrational'], items: [['√(25)', 0, 'It is just 5.'], ['√2', 1, '2 isn\'t a perfect square.'], ['0.777…', 0, 'It repeats. It is {7|9}.'], ['π', 1, 'Its decimals never stop or repeat.'], ['√3 × √3', 0, 'That is 3.'], ['5 + √2', 1, 'Adding 5 can\'t fix √2.'], ['1.25', 0, 'It is {5|4}.']], done: 'The root of a number is rational only if the number is a perfect square (or a fraction made of them).' },
                ask: ['One of these is rational: √5, √(12), √8, √(81). Which one?', '√(81)', 'Look for a perfect square.', '√(81) = 9.']
            },
            {
                title: 'Proving it: chase the lie',
                say: [
                    'How do you prove that **no** fraction equals √2? You can\'t test them all. So suppose there **is** one, and follow where that leads. If you reach nonsense, the idea was wrong.',
                    'This is **proof by contradiction**. Take it one line at a time.'
                ],
                see: { kind: 'worked', q: 'Prove that √2 is irrational.', start: 'First, pretend the opposite is true.', lines: [['Suppose √2 = {a|b}, in its simplest form.', 'Simplest form means a and b share no factor. Remember this.'], ['2 = {a²|b²}, so a² = 2b²', 'Square both sides, then multiply by b².'], ['2 divides a², so 2 divides a. Let a = 2c.', 'If a prime divides a square, it divides the number.'], ['4c² = 2b², so b² = 2c²', 'Put 2c in place of a, then divide by 2.'], ['2 divides b² too, so 2 divides b.', 'The same step again, now for b.'], ['a and b are both even. Contradiction!', 'But they shared no factor. The lie is caught, so √2 is irrational.']] },
                ask: ['In the proof, {a|b} is in its simplest form. What\'s the biggest number that divides both a and b?', '1', 'Simplest form means they share nothing.', 'They share only 1. Then we find that 2 divides both, and that can\'t be.', [['2', 'idea', 'That comes later, and it\'s the contradiction. What does "simplest form" promise?']]]
            },
            {
                title: 'Hiding an irrational',
                say: [
                    'Is 3 + 2√5 irrational? You don\'t need the long proof again. Suppose it is a fraction, then get √5 **alone** on one side.',
                    'If √5 comes out as a fraction, you have your contradiction.'
                ],
                see: { kind: 'worked', q: '√5 is irrational. Prove that 3 + 2√5 is irrational.', lines: [['Suppose 3 + 2√5 = {a|b}', 'Pretend it is rational.'], ['2√5 = {a|b} − 3 = {a − 3b|b}', 'Take 3 to the other side.'], ['√5 = {a − 3b|2b}', 'Divide by 2. Now √5 is alone.'], ['The right side is a fraction of whole numbers.', 'So √5 would be rational.'], ['But √5 is irrational. Contradiction!', 'So 3 + 2√5 is irrational.']] },
                ask: ['To prove 7 − √3 irrational, suppose 7 − √3 = {a|b}. Get the root alone: √3 =', '7 − {a|b}', 'Get the root alone.', 'Then the right side is rational but the left isn\'t.', [['a/b−7', 'sign', 'Check the signs. Move √3 to the right and {a|b} to the left.'], ['a/b+7', 'sign', '{a|b} changes sides, so its sign changes.']]]
            }
        ],
        recap: [
            'Every composite number is a product of primes in **one way** only.',
            '**HCF**: the shared primes. **LCM**: every prime, with its greatest power.',
            'Cutting or grouping: **HCF**. Meeting again: **LCM**.',
            'For two numbers, **HCF × LCM = a × b**.',
            'To end in 0, a number needs both **2 and 5**.',
            'Irrational proof: suppose it is {a|b} in simplest form, show both share a factor, **contradiction**.'
        ]
    }
});
