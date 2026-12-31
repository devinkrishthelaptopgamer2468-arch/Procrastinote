// Maths chapter 4: Quadratic Equations. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '4',
    notes: [
        { heading: 'The equation and its roots' },
        { point: 'Standard form: **ax² + bx + c = 0**, where **a is not 0**.' },
        { point: 'A **root** is a value of x that makes it true. There are **at most two**.' },
        { heading: 'Two ways to solve it' },
        { point: '**Factorise**: split the middle term, make two brackets, and put each bracket equal to 0.' },
        { point: '**Quadratic formula**: x = {−b ± √(b² − 4ac)|2a}. It works for every quadratic that has real roots.' },
        { example: 'Solve 2x² + x − 6 = 0.', steps: ['Two numbers that multiply to 2 × (−6) = −12 and add to 1: **4 and −3**', '2x² + 4x − 3x − 6 = 2x(x + 2) − 3(x + 2) = (x + 2)(2x − 3)', 'x + 2 = 0 or 2x − 3 = 0'], answer: 'x = −2 or x = {3|2}' },
        { heading: 'The discriminant' },
        { point: '**D = b² − 4ac** tells you about the roots before you find them.' },
        { table: [['D = b² − 4ac', 'Roots'], ['**More than 0**', '**Two different** real roots'], ['**Equal to 0**', '**Two equal** real roots, both −{b|2a}'], ['**Less than 0**', '**No real roots**']] },
        { point: '"Equal roots" in a question means **b² − 4ac = 0**. "Real roots" means **b² − 4ac ≥ 0**.' },
        { heading: 'Word problems' },
        { table: [['Story', 'Write'], ['Consecutive numbers', '**x and x + 1**'], ['Consecutive odd or even numbers', '**x and x + 2**'], ['Journey', 'time = **{distance|speed}**'], ['Boat (speed b) in a stream (speed s)', 'upstream **b − s**, downstream **b + s**'], ['Right triangle', '**Pythagoras**']] },
        { trap: 'Move everything to one side first. In x² = 5x, don\'t divide by x: you would lose the root 0.' },
        { trap: 'Reject answers that make no sense, such as a negative length, age or speed, and say why.' },
        { remember: 'When b is negative, −b is positive. Write the bracket: −(−7) = 7.' }
    ],
    cards: [
        ['Standard form of a quadratic equation', 'ax² + bx + c = 0, where a is not 0'],
        ['Root of an equation', 'A value of x that makes it true'],
        ['Quadratic formula', 'x = {−b ± √(b² − 4ac)|2a}'],
        ['Discriminant', 'b² − 4ac'],
        ['Discriminant more than 0', 'Two different real roots'],
        ['Discriminant equal to 0', 'Two equal real roots'],
        ['Discriminant less than 0', 'No real roots'],
        ['Each root when they are equal', '−{b|2a}'],
        ['Two consecutive odd numbers', 'x and x + 2'],
        ['Speed of a boat upstream', 'Speed of the boat − speed of the stream'],
        ['Time for a journey', '{distance|speed}'],
        ['If (x − 3)(x + 5) = 0', 'x = 3 or x = −5']
    ],
    questions: [
        ['The roots of x² − 3x − 18 = 0 are', ['6 and −3', '−6 and 3', '9 and −2', '6 and 3'], 0, 'x² − 6x + 3x − 18 = (x − 6)(x + 3).'],
        ['The discriminant of 2x² − 7x + 3 = 0 is', ['73', '25', '−25', '5'], 1, 'b² − 4ac = 49 − 24 = 25.'],
        ['3x² − 12x + k = 0 has equal roots. Then k is', ['4', '36', '12', '−12'], 2, '144 − 12k = 0.'],
        ['The equation x² + 4x + 7 = 0 has', ['Two different real roots', 'Two equal roots', 'One root equal to 0', 'No real roots'], 3, 'The discriminant is 16 − 28 = −12, which is negative.'],
        ['If 3 is a root of x² − kx + 6 = 0, then k is', ['5', '−5', '1', '3'], 0, '9 − 3k + 6 = 0, so 3k = 15.'],
        ['Which of these is a quadratic equation?', ['(x + 1)² = x² + 5', 'x² + 3x = 2x² − 1', 'x³ − x = 4', '√x + x = 2'], 1, 'It becomes x² − 3x − 1 = 0. In the first one, x² cancels out.'],
        ['x² + kx + 25 = 0 has equal roots when k is', ['5 or −5', '10 only', '10 or −10', '100'], 2, 'k² = 100, so k can be positive or negative.'],
        ['The quadratic equation with roots 4 and −7 is', ['x² − 3x − 28 = 0', 'x² + 11x + 28 = 0', 'x² − 11x − 28 = 0', 'x² + 3x − 28 = 0'], 3, 'The sum is −3 and the product is −28. Use x² − (sum)x + (product).'],
        ['The roots of 2x² − 5x = 0 are', ['0 and {5|2}', '{5|2} only', '0 and −{5|2}', '2 and 5'], 0, 'x(2x − 5) = 0. Don\'t lose the root 0.'],
        ['One root of 4x² − 17x + k = 0 is the reciprocal of the other. Then k is', ['17', '4', '1', '−4'], 1, 'The product of the roots is 1, so {k|4} = 1.'],
        ['The product of two consecutive positive integers is 182. The smaller one is', ['12', '14', '13', '91'], 2, 'x² + x − 182 = (x + 14)(x − 13), and 13 × 14 = 182.'],
        ['Two numbers add to 15 and multiply to 54. They are', ['5 and 10', '3 and 18', '7 and 8', '6 and 9'], 3, 'x² − 15x + 54 = (x − 6)(x − 9).'],
        ['The roots of ax² + bx + c = 0 are given by', ['{−b ± √(b² − 4ac)|2a}', '{b ± √(b² − 4ac)|2a}', '{−b ± √(b² + 4ac)|2a}', '{−b ± √(b² − 4ac)|a}'], 0, 'Watch the signs, and divide everything by 2a.'],
        ['The roots of x² − 2√2x + 2 = 0 are', ['√2 and −√2', '√2 and √2', '2 and √2', 'Not real'], 1, 'It is (x − √2)² = 0. The discriminant is 8 − 8 = 0.'],
        ['kx² − 6x + 1 = 0 has two different real roots when', ['k > 9', 'k = 9', 'k < 9, and k isn\'t 0', 'k is any number'], 2, '36 − 4k > 0 gives k < 9. If k = 0 it isn\'t quadratic.'],
        ['A rectangle is 3 cm longer than it is wide. Its area is 70 cm². Its width is', ['10 cm', '5 cm', '14 cm', '7 cm'], 3, 'x(x + 3) = 70, and 7 × 10 = 70.'],
        ['If the discriminant is 0, each root is', ['−{b|2a}', '{b|2a}', '−{c|a}', '−{b|a}'], 0, 'The ± part of the formula becomes 0.'],
        ['Assertion (A): x² + x + 1 = 0 has no real roots. Reason (R): Every quadratic equation has two different real roots.', ['Both are true, and R explains A', 'Both are true, but R doesn\'t explain A', 'A is true, but R is false', 'A is false, but R is true'], 2, 'The discriminant is 1 − 4 = −3, so A is true. That also shows R is false.']
    ],
    written: [
        [2, 'Solve 3x² − 10x + 8 = 0 by factorisation.', ['3x² − 6x − 4x + 8 = 3x(x − 2) − 4(x − 2) = **(x − 2)(3x − 4)**', '**x = 2 or x = {4|3}**']],
        [2, 'Without solving, find the nature of the roots of 2x² − 4x + 5 = 0.', ['b² − 4ac = 16 − 40 = **−24**', 'It is less than 0, so there are **no real roots**.']],
        [2, 'For which value of k does kx² − 8x + 2 = 0 have equal roots?', ['Equal roots: **64 − 8k = 0**', '**k = 8**']],
        [3, 'Solve 2x² − 6x + 3 = 0 with the quadratic formula.', ['a = 2, b = −6, c = 3, so b² − 4ac = 36 − 24 = **12**', 'x = {6 ± √(12)|4} = {6 ± 2√3|4}', '**x = {3 + √3|2} or x = {3 − √3|2}**']],
        [3, 'Solve {1|x} − {1|x + 3} = {1|6}, where x is not 0 or −3.', ['Left side: {3|x(x + 3)} = {1|6}', 'So **x² + 3x − 18 = 0**, which is (x + 6)(x − 3) = 0', '**x = 3 or x = −6**']],
        [3, 'The squares of two consecutive odd positive integers add to 202. Find the integers.', ['Let them be **x and x + 2**: x² + (x + 2)² = 202', 'x² + 2x − 99 = 0, so (x + 11)(x − 9) = 0', 'x is positive, so the integers are **9 and 11**.']],
        [3, 'The longest side of a right triangle is 25 cm. One of the other sides is 17 cm longer than the last side. Find both.', ['**x² + (x + 17)² = 25²**', 'x² + 17x − 168 = 0, so (x + 24)(x − 7) = 0', 'A length can\'t be negative, so the sides are **7 cm and 24 cm**.']],
        [4, 'Case study: A garden is 12 m long and 8 m wide. A path of the same width, x metres, goes all the way around the outside. (i) Write the length and width of the garden with its path. (ii) The garden and path together cover 192 m². Form a quadratic equation. (iii) How wide is the path? (iv) What is the area of the path alone?', ['(i) **12 + 2x** and **8 + 2x**', '(ii) (12 + 2x)(8 + 2x) = 192 gives **x² + 10x − 24 = 0**', '(iii) (x + 12)(x − 2) = 0, so the path is **2 m** wide.', '(iv) 192 − 96 = **96 m²**']],
        [5, 'A train covers 300 km at a steady speed. If it went 10 km/h faster, it would take 1 hour less. Find its speed.', ['Let the speed be x km/h. **{300|x} − {300|x + 10} = 1**', '3000 = x(x + 10)', '**x² + 10x − 3000 = 0**', '(x + 60)(x − 50) = 0', 'Speed can\'t be negative, so it is **50 km/h**. Check: 6 hours and 5 hours. ✓']],
        [5, 'A boat goes at 15 km/h in still water. It travels 36 km upstream and comes back in 5 hours altogether. Find the speed of the stream.', ['Upstream speed 15 − x, downstream speed **15 + x**', '**{36|15 − x} + {36|15 + x} = 5**', '36 × 30 = 5(225 − x²)', '1080 = 1125 − 5x², so **x² = 9**', 'The stream flows at **3 km/h**. Check: 3 hours up and 2 hours back. ✓']]
    ],
    lesson: {
        steps: [
            {
                title: 'What makes it quadratic?',
                say: ['A quadratic equation has **x²** as its highest power. But don\'t judge too fast. Tidy it up first, because sometimes the x² **cancels out**, and sometimes one is hiding inside brackets.'],
                see: { kind: 'sort', groups: ['Quadratic', 'Not quadratic'], items: [['x² + 2x = 5', 0, 'The highest power is 2.'], ['x(x + 1) = 6', 0, 'Open the bracket: x² + x = 6.'], ['x² + 3 = x² + x', 1, 'x² cancels. Only x = 3 is left.'], ['x³ + x² = 0', 1, 'The highest power is 3.'], ['(x − 2)(x + 2) = 0', 0, 'It is x² − 4 = 0.'], ['4x − 7 = 0', 1, 'There is no x² at all.']], done: 'Tidy up first, then look for the highest power.' },
                ask: ['Is (x + 2)² = x² + 10 quadratic?', ['Yes, it has x²', 'Yes, it has a bracket', 'No, the x² cancels', 'No, it has no x'], 2, 'Open the bracket: x² + 4x + 4.', 'x² + 4x + 4 = x² + 10 leaves 4x = 6, which is linear.']
            },
            {
                title: 'Roots are where the curve lands',
                say: [
                    'x² − x − 6 = 0 asks: where is the curve y = x² − x − 6 at height 0? On the **x-axis**. Look at the red dots.',
                    'The solutions of a quadratic equation are called its **roots**. They are the same as the zeroes you met in Polynomials.'
                ],
                see: { kind: 'parabola', roots: true, a: 1, b: -1, c: -6 },
                ask: ['The curve y = x² − 9 meets the x-axis at −3 and 3. So the roots of x² − 9 = 0 are', ['3 only', '9 and −9', '0 and 9', '−3 and 3'], 3, 'The roots are where the curve meets the axis.', 'Both work: (−3)² = 9 and 3² = 9.']
            },
            {
                title: 'If a product is 0…',
                say: [
                    'Think of two numbers that multiply to give 0. One of them **must** be 0. That is the whole secret of factorising.',
                    'Turn the equation into (something) × (something) = 0, and each bracket gives you a root.'
                ],
                see: { kind: 'worked', q: 'Solve x² + 2x − 15 = 0.', start: 'Which two numbers multiply to −15 and add to 2?', lines: [['5 and −3', '5 × (−3) = −15 and 5 + (−3) = 2.'], ['x² + 5x − 3x − 15 = 0', 'Split the middle term.'], ['x(x + 5) − 3(x + 5) = 0', 'Take out what each pair shares.'], ['(x + 5)(x − 3) = 0', 'Two brackets with a product of 0.'], ['x = −5 or x = 3', 'Either bracket can be 0. Check: 9 + 6 − 15 = 0 ✓']] },
                ask: ['If (x − 4)(x + 1) = 0, then x is', ['4 or −1', '−4 or 1', '4 only', '0'], 0, 'What makes each bracket 0?', 'x − 4 = 0 gives 4, and x + 1 = 0 gives −1.']
            },
            {
                title: 'A formula that never gives up',
                say: ['Some quadratics won\'t split nicely. The **quadratic formula** doesn\'t care. Find a, b and c, put them in, and work slowly through the signs.'],
                see: { kind: 'worked', q: 'Solve x² − 4x + 1 = 0.', start: 'First, find a, b and c.', lines: [['a = 1, b = −4, c = 1', 'Read them off, with their signs.'], ['b² − 4ac = 16 − 4 = 12', 'Do the part under the root first.'], ['x = {4 ± √(12)|2}', '−b is −(−4) = 4, and 2a is 2.'], ['x = {4 ± 2√3|2}', '√(12) = √(4 × 3) = 2√3.'], ['x = 2 + √3 or x = 2 − √3', 'Divide both parts by 2.']] },
                ask: ['For 3x² − 5x + 1 = 0, the value of −b is', ['−5', '5', '3', '1'], 1, 'b is −5.', '−(−5) = 5.']
            },
            {
                title: 'The part that decides everything',
                say: [
                    'Look at what is under the root: **b² − 4ac**. If it is positive, ± gives two answers. If it is 0, ± changes nothing, so both answers are the same. If it is negative, there is no real root.',
                    'Slide **c** upwards and watch the curve lift off the axis.'
                ],
                see: { kind: 'parabola', roots: true, a: 1, b: -4, c: 3 },
                ask: ['b² − 4ac = 0. The curve', ['Misses the x-axis', 'Cuts it twice', 'Just touches the x-axis', 'Is a straight line'], 2, 'How many different roots are there?', 'The two roots are equal, so there is only one meeting point.']
            },
            {
                title: 'Hunting for k',
                say: ['Exams love this one: "Find k so that the roots are equal." Every time, it means the same thing: put **b² − 4ac = 0** and solve for k.'],
                see: { kind: 'worked', q: 'Find k if 2x² + kx + 8 = 0 has equal roots.', lines: [['a = 2, b = k, c = 8', 'The unknown k is simply b here.'], ['b² − 4ac = 0', 'This is what "equal roots" means.'], ['k² − 4 × 2 × 8 = 0', 'Put in the values.'], ['k² = 64', '4 × 2 × 8 = 64.'], ['k = 8 or k = −8', 'Don\'t forget the negative one!']] },
                ask: ['x² + 6x + k = 0 has equal roots. So k is', ['6', '36', '12', '9'], 3, '36 − 4k = 0', '4k = 36, so k = 9. The equation is (x + 3)² = 0.']
            },
            {
                title: 'From a story to an equation',
                say: ['Call the unknown **x**, write everything else using x, and look for the sentence that gives you the equation. When you finish, throw away answers that can\'t happen in real life.'],
                see: { kind: 'worked', q: 'A garden is 5 m longer than it is wide. Its area is 84 m². Find its sides.', lines: [['Width x, length x + 5', 'Name the unknown, then use it.'], ['x(x + 5) = 84', 'Area = length × width.'], ['x² + 5x − 84 = 0', 'Open the bracket and bring everything to one side.'], ['(x + 12)(x − 7) = 0', '12 × (−7) = −84 and 12 − 7 = 5.'], ['x = 7 (−12 is rejected)', 'A width can\'t be negative.'], ['7 m by 12 m', 'Check: 7 × 12 = 84 ✓']] },
                ask: ['You find that a person\'s age is 14 or −3. You should', ['Give both', 'Give 14, and say an age can\'t be negative', 'Add them', 'Start again'], 1, 'Which one makes sense?', 'Rejecting an answer with a reason is part of the working.']
            }
        ],
        recap: [
            'Standard form: **ax² + bx + c = 0**. Tidy first.',
            'Factorise: if a product is 0, **one bracket is 0**.',
            'Formula: **x = {−b ± √(b² − 4ac)|2a}**.',
            'b² − 4ac: positive gives **two**, zero gives **equal**, negative gives **none**.',
            '"Equal roots" means **b² − 4ac = 0**.',
            'Throw out answers that can\'t happen, and **say why**.'
        ]
    }
});
