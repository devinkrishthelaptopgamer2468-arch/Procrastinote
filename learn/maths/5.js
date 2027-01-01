// Maths chapter 5: Arithmetic Progressions. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '5',
    notes: [
        { heading: 'What an AP is' },
        { point: 'In an **arithmetic progression** (AP), you add the **same number** each time. That number is the **common difference, d**.' },
        { point: 'd = **any term − the term before it**. It can be positive, negative or 0.' },
        { point: 'The AP is **a, a + d, a + 2d, a + 3d, …**' },
        { heading: 'Formulas' },
        { table: [['To find', 'Use'], ['The nth term', '**aₙ = a + (n − 1)d**'], ['The sum of n terms', '**Sₙ = {n|2}[2a + (n − 1)d]**'], ['The sum, if you know the last term l', '**Sₙ = {n|2}(a + l)**'], ['The nth term from the end', '**l − (n − 1)d**'], ['A term, from the sums', '**aₙ = Sₙ − Sₙ₋₁**']] },
        { point: 'If p, q, r are in AP, then **2q = p + r**.' },
        { point: 'Sum of the first n natural numbers: **{n(n + 1)|2}**. First n odd numbers: **n²**.' },
        { example: 'How many terms of 5, 9, 13, … add to 275?', steps: ['a = 5, d = 4: {n|2}[10 + (n − 1) × 4] = 275', 'n(2n + 3) = 275, so 2n² + 3n − 275 = 0', '(n − 11)(2n + 25) = 0'], answer: 'n = 11, because n can\'t be negative or a fraction' },
        { heading: 'Good to know' },
        { point: 'If the nth term is **pn + q**, the common difference is **p**.' },
        { point: 'n must be a **positive whole number**. If it isn\'t, that number isn\'t a term of the AP.' },
        { trap: 'It is (n − 1)d, not nd. To reach the 10th term you take only 9 steps.' },
        { trap: 'For 9, 5, 1, … the difference is 5 − 9 = −4. Don\'t lose the minus sign.' },
        { remember: 'Two facts about an AP give two equations. Subtract them to find d.' }
    ],
    cards: [
        ['Arithmetic progression', 'A list where you add the same number each time'],
        ['Common difference', 'Any term minus the term before it'],
        ['nth term of an AP', 'aₙ = a + (n − 1)d'],
        ['Sum of n terms, using d', 'Sₙ = {n|2}[2a + (n − 1)d]'],
        ['Sum of n terms, using the last term', 'Sₙ = {n|2}(a + l)'],
        ['nth term from the end', 'l − (n − 1)d'],
        ['p, q, r are in AP', '2q = p + r'],
        ['Sum of the first n natural numbers', '{n(n + 1)|2}'],
        ['Sum of the first n odd numbers', 'n²'],
        ['nth term from the sums', 'Sₙ − Sₙ₋₁'],
        ['Common difference when aₙ = 7n + 2', '7, the number in front of n'],
        ['An AP with d = 0', 'Every term is the same']
    ],
    questions: [
        ['The common difference of 8, 5, 2, −1, … is', '−3', '5 − 8 = −3.', [['3', 'sign', 'The terms go down, so d is negative. It\'s 5 − 8.']]],
        ['The 12th term of 5, 9, 13, … is', '49', '5 + 11 × 4 = 49.', [['53', 'calc', 'You took 12 steps. From the 1st to the 12th it\'s only 11.'], ['45', 'calc', 'You took 10 steps. It\'s 11.'], ['48', 'idea', 'You left out the first term, or used 12 × 4. It\'s 5 + 11 × 4.']]],
        ['If k + 1, 2k + 1, 4k − 1 are in AP, then k is', '2', '2(2k + 1) = 5k, so k = 2. The terms are 3, 5, 7.', [['1', 'calc', 'Put 1 in: 2, 3, 3. The steps aren\'t equal.'], ['3', 'calc', 'Put 3 in: 4, 7, 11. The steps aren\'t equal.']]],
        ['4, 10, 16, … Which term is 100? Type its position.', '17', '96 ÷ 6 = 16 steps, so it is the 17th term.', [['16', 'stop', 'That\'s the number of steps. The position is one more.'], ['15', 'calc', 'Take 4 away from 100, then divide by 6.']]],
        ['The nth term of an AP is 6n − 5. Its common difference is', '6', 'The terms are 1, 7, 13, …', [['−5', 'read', 'd is the number next to n.'], ['1', 'read', 'That\'s the first term.']]],
        ['The sum of the first 20 natural numbers is', '210', '{20 × 21|2} = 210.', [['420', 'stop', 'Halve it.'], ['400', 'idea', 'It\'s n(n + 1) ÷ 2.'], ['190', 'calc', 'That\'s the sum to 19. It\'s 20 × 21 ÷ 2.'], ['200', 'idea', 'It\'s n(n + 1) ÷ 2, not n² ÷ 2.']]],
        ['In an AP, a = 10 and d = −2. The sum of its first 11 terms is', '0', '{11|2}(20 − 20) = 0. The positive and negative terms cancel.', [['−10', 'read', 'That\'s the last term. Add them all up.'], ['110', 'calc', 'Use all of the bracket: 2a + 10d = 20 − 20.']]],
        ['In an AP, a₁₈ − a₁₄ = 32. The common difference is', '8', 'There are 4 steps between them, so 4d = 32.', [['32', 'stop', 'That\'s 4 steps. Divide by 4.'], ['4', 'read', 'That\'s the number of steps.']]],
        ['The 10th term from the end of 5, 8, 11, …, 122 is', '95', '122 − 9 × 3 = 95.', [['92', 'calc', 'You took 10 steps back. The last one is already the 1st from the end.'], ['98', 'calc', 'It\'s 9 steps back, not 8.'], ['32', 'read', 'That\'s the 10th from the start.']]],
        ['The sum of the first n terms of an AP is n² + 2n. Its third term is', '7', 'S₃ − S₂ = 15 − 8 = 7.', [['15', 'read', 'That\'s S₃, the sum of three. Take S₂ away.'], ['5', 'read', 'That\'s the 2nd term.'], ['8', 'read', 'That\'s S₂.']]],
        ['The sum of the first 25 odd natural numbers is', '625', 'It is n², and 25² = 625.', [['325', 'read', 'That\'s 1 to 25. You need the odd ones: 1 to 49.'], ['1250', 'stop', 'Halve it.'], ['650', 'read', 'That\'s the sum of the first 25 even numbers.']]],
        ['1, 4, 9, 16, … isn\'t an AP. The first two differences are', '3 and 5', '4 − 1 = 3 and 9 − 4 = 5. They change, so it isn\'t an AP.', [['1 and 4', 'read', 'Those are the terms. Take each from the next.']]],
        ['How many two-digit numbers are divisible by 7?', '13', 'They are 14, 21, …, 98. That is {98 − 14|7} + 1 = 13.', [['14', 'calc', '14 is the 2nd in the 7 times table. 7 has only one digit.'], ['12', 'calc', 'Count both ends: {98 − 14|7} + 1.']]],
        ['The next term of the AP √3, √(12), √(27), … is', '√(48)', 'They are √3, 2√3, 3√3, so the next is 4√3 = √(48).', [['√39', 'idea', 'Write them as √3, 2√3, 3√3 first.'], ['√36', 'idea', 'The numbers under the root don\'t go up evenly. Write them as √3, 2√3, 3√3.']]],
        ['The 5th term of an AP is 22 and the 9th is 42. The first term is', '2', '4d = 20, so d = 5. Then a = 22 − 20 = 2.', [['5', 'read', 'That\'s d.'], ['7', 'calc', 'Go back 4 steps from the 5th, not 3.'], ['−3', 'calc', 'Go back 4 steps, not 5.']]],
        ['Three numbers in AP add to 48. The middle one is', '16', 'a − d + a + a + d = 3a = 48.', [['48', 'stop', 'That\'s all three. Divide by 3.'], ['24', 'idea', 'Divide by 3, not by 2.']]],
        ['The first term of an AP is 7 and d = 0. Its 50th term is', '7', 'Adding 0 changes nothing: 7, 7, 7, …', [['0', 'idea', 'Adding 0 changes nothing.'], ['350', 'idea', 'That\'s the sum. Each term is still 7.']]],
        ['10, 7, 4, … The 6th term is', '−5', '10 + 5 × (−3) = −5. A common difference can be negative.', [['−8', 'calc', 'It\'s 5 steps, not 6.'], ['25', 'sign', 'The terms go down: d is −3.'], ['5', 'sign', '10 − 15 is negative.']]]
    ],
    written: [
        [2, 'Find the 15th term of 7, 3, −1, …', ['a = 7 and **d = −4**', 'a₁₅ = 7 + 14 × (−4) = **−49**']],
        [2, 'Is 200 a term of the AP 5, 11, 17, …? Give a reason.', ['200 = 5 + (n − 1) × 6, so **n − 1 = 32.5**', 'n must be a whole number, so **no**, it isn\'t a term.']],
        [2, 'Find the sum of the first 12 multiples of 7.', ['a = 7, d = 7, n = 12, and the last term is **84**', 'S = {12|2}(7 + 84) = **546**']],
        [3, 'The 4th term of an AP is 14 and the 10th term is 38. Find its 25th term.', ['a + 3d = 14 and a + 9d = 38', 'Subtract: 6d = 24, so **d = 4** and **a = 2**', 'a₂₅ = 2 + 24 × 4 = **98**']],
        [3, 'Find the sum of all three-digit numbers that are divisible by 9.', ['The AP is **108, 117, …, 999**', '999 = 108 + (n − 1) × 9, so **n = 100**', 'S = {100|2}(108 + 999) = **55,350**']],
        [3, 'How many terms of the AP 20, 17, 14, … add to 65?', ['{n|2}[40 + (n − 1)(−3)] = 65', '**3n² − 43n + 130 = 0**, so (n − 10)(3n − 13) = 0', 'n must be a whole number, so **n = 10**.']],
        [3, 'The first term of an AP is 8, the last is 62 and the sum is 350. Find the number of terms and the common difference.', ['{n|2}(8 + 62) = 350, so **n = 10**', '62 = 8 + 9d', '**d = 6**']],
        [4, 'Case study: The first row of a theatre has 18 seats. Each row after it has 4 more seats than the one in front. (i) How many seats are in the 12th row? (ii) Which row has 50 seats? (iii) How many seats are there in the first 15 rows? (iv) How many rows are needed for 360 seats?', ['(i) 18 + 11 × 4 = **62 seats**', '(ii) 50 = 18 + (n − 1) × 4, so it is the **9th row**.', '(iii) {15|2}(36 + 14 × 4) = **690 seats**', '(iv) {n|2}[36 + 4(n − 1)] = 360 gives n² + 8n − 180 = 0, so (n + 18)(n − 10) = 0 and **10 rows**.']],
        [5, 'The first 6 terms of an AP add to 42. The first 10 terms add to 150. Find the AP and the sum of its first 20 terms.', ['{6|2}(2a + 5d) = 42, so **2a + 5d = 14**', '{10|2}(2a + 9d) = 150, so **2a + 9d = 30**', 'Subtract: 4d = 16, so **d = 4** and **a = −3**', 'The AP is −3, 1, 5, 9, …', 'S₂₀ = {20|2}(−6 + 19 × 4) = **700**']],
        [5, 'A loan of ₹60,000 is paid back monthly. The first payment is ₹2,000, and each one after is ₹200 more. Find the 16th payment, how much has been paid after 16 payments, and how much is left.', ['**a = 2000 and d = 200**', 'a₁₆ = 2000 + 15 × 200 = **₹5,000**', 'S₁₆ = {16|2}(2000 + 5000)', '= **₹56,000**', 'Left to pay: 60,000 − 56,000 = **₹4,000**']]
    ],
    lesson: {
        steps: [
            {
                title: 'The same step, again and again',
                say: [
                    'Climb a staircase and every step lifts you by the same amount. An **arithmetic progression** is a list like that: 3, 5, 7, 9, … You always add the **same number**, called the **common difference, d**.',
                    'Slide d below 0. Now you are walking downstairs. It is still an AP.'
                ],
                see: { kind: 'stairs', a: 3, d: 2 },
                ask: ['10, 6, 2, −2 is an AP. Its common difference is', '−4', 'Take each term from the next. Is it always the same?', 'Every step is −4.', [['4', 'sign', 'It goes down.']]]
            },
            {
                title: 'Count the steps, not the terms',
                say: [
                    'You are standing on the 1st term. How many steps to the 8th term? **Seven**, not eight. You were already on the first one.',
                    'So the nth term is the start plus **n − 1** steps: **aₙ = a + (n − 1)d**.'
                ],
                see: { kind: 'stairs', a: 4, d: 3 },
                ask: ['a = 3 and d = 5. The 20th term is', '98', 'How many steps from the 1st to the 20th?', '3 + 19 × 5 = 98.', [['103', 'calc', 'From the 1st to the 20th it\'s 19 steps.'], ['95', 'idea', 'Don\'t forget the first term.']]]
            },
            {
                title: 'Which term is it?',
                say: ['Now run it backwards. You know the term, and you want its **position**. Put it in the same formula and solve for n. If n isn\'t a whole number, that number isn\'t in the list.'],
                see: { kind: 'worked', q: 'Which term of 6, 13, 20, … is 97?', lines: [['a = 6, d = 7', '13 − 6 = 7.'], ['97 = 6 + (n − 1) × 7', 'Put 97 in place of aₙ.'], ['91 = (n − 1) × 7', 'Take away 6.'], ['n − 1 = 13', 'That is 13 steps.'], ['n = 14', '13 steps lands you on the 14th term.']] },
                ask: ['Is there a term number 8.5 in an AP? Yes or no', 'no/nope', 'Can there be an 8.5th term?', 'Positions are whole numbers, so the AP skips over that number.', [['yes', 'idea', 'You can be 8th or 9th in a line, but not 8.5th.']]]
            },
            {
                title: 'Two clues find everything',
                say: ['If you know any **two** terms, you can find the whole AP. The gap between them is a number of steps. Divide, and you have d.'],
                see: { kind: 'worked', q: 'The 3rd term is 12 and the 7th term is 28. Find the AP.', lines: [['a + 2d = 12', 'The 3rd term is 2 steps from the start.'], ['a + 6d = 28', 'The 7th term is 6 steps from the start.'], ['4d = 16, so d = 4', 'Subtract: 4 steps cost 16.'], ['a = 12 − 8 = 4', 'Walk back 2 steps from 12.'], ['4, 8, 12, 16, …', 'Check: the 7th term is 4 + 24 = 28 ✓']] },
                ask: ['The 2nd term is 9 and the 5th term is 21. d is', '4', 'How many steps between the 2nd and the 5th?', '3 steps make 12, so each is 4.', [['12', 'stop', 'That\'s all 3 steps.'], ['3', 'read', 'That\'s the number of steps.']]]
            },
            {
                title: 'Adding without adding',
                say: [
                    'How do you add a long AP quickly? Take a **copy**, turn it upside down, and put it on top. Suddenly every column is the same height!',
                    'Press the button and look. Then halve it, because you used two copies.'
                ],
                see: { kind: 'stairs', sum: true, a: 2, d: 2 },
                ask: ['1 + 2 + 3 + … + 10. Two copies make 10 columns, each 11 tall. So the sum is', '55', '10 × 11 = 110 is for two copies.', 'Half of 110 is 55.', [['110', 'stop', 'That\'s for two copies.']]]
            },
            {
                title: 'The sum formula',
                say: ['That picture **is** the formula. Number of columns × height ÷ 2: **Sₙ = {n|2}(first + last)**. If you don\'t know the last term, it is a + (n − 1)d, which gives **Sₙ = {n|2}[2a + (n − 1)d]**.'],
                see: { kind: 'worked', q: 'Find the sum of the first 20 terms of 3, 7, 11, …', lines: [['a = 3, d = 4, n = 20', 'List what you know.'], ['S₂₀ = {20|2}[2 × 3 + 19 × 4]', 'Use n − 1 = 19.'], ['= 10 × [6 + 76]', 'Work out the inside first.'], ['= 820', '10 × 82.']] },
                ask: ['An AP has 10 terms. The first is 4 and the last is 40. The sum is', '220', '{10|2}(4 + 40)', '5 × 44 = 220.', [['440', 'stop', 'Halve it.'], ['44', 'stop', 'That\'s one pair. There are 5.']]]
            },
            {
                title: 'From sums back to terms',
                say: ['Suppose you know the total after 5 terms and the total after 4 terms. What changed? Only the **5th term** was added. So **aₙ = Sₙ − Sₙ₋₁**.'],
                see: { kind: 'worked', q: 'The sum of n terms is 2n² + n. Find the 5th term.', lines: [['S₅ = 2 × 25 + 5 = 55', 'Put n = 5.'], ['S₄ = 2 × 16 + 4 = 36', 'Put n = 4.'], ['a₅ = 55 − 36 = 19', 'What was added between them?'], ['Check: S₁ = 3 and S₂ − S₁ = 7', 'The AP is 3, 7, 11, 15, 19 ✓']] },
                ask: ['S₁ is always equal to which term: the first or the last?', 'first/first term/first one', 'What is the sum of just one term?', 'One term added up is just that term, a.', [['last', 'idea', 'S₁ is the sum of just one term.']]]
            }
        ],
        recap: [
            'An AP adds the **same d** each time. d can be negative or 0.',
            'nth term: **a + (n − 1)d**. Count the steps, not the terms.',
            'Two known terms: subtract to get d.',
            'Sum: **{n|2}(a + l)** or **{n|2}[2a + (n − 1)d]**.',
            'aₙ = **Sₙ − Sₙ₋₁**.',
            'n must be a **positive whole number**.'
        ]
    }
});
