// Maths chapter 2: Polynomials. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '2',
    notes: [
        { heading: 'Zeroes' },
        { point: '**Degree** = the highest power. Linear: 1, **quadratic: 2**, cubic: 3.' },
        { point: 'A **zero** of p(x) is a value of x that makes **p(x) = 0**.' },
        { point: 'On a graph, the zeroes are where the curve **meets the x-axis**. A polynomial of degree n has **at most n** zeroes.' },
        { point: 'y = ax² + bx + c is a **parabola**. It opens **up** if a > 0 and **down** if a < 0.' },
        { heading: 'Zeroes and coefficients' },
        { point: 'If α and β are the zeroes of ax² + bx + c: **α + β = −{b|a}** and **αβ = {c|a}**.' },
        { point: 'Build a quadratic from its zeroes: **x² − (sum)x + (product)**. Any number times this works too.' },
        { example: 'Find the zeroes of 6x² − x − 2, and check the relationships.', steps: ['Split the middle: the two numbers multiply to 6 × (−2) = −12 and add to −1. They are **−4 and 3**.', '6x² − 4x + 3x − 2 = 2x(3x − 2) + 1(3x − 2) = (3x − 2)(2x + 1)', 'Zeroes: x = **{2|3}** and x = **−{1|2}**', 'Sum: {2|3} − {1|2} = {1|6}, and −{b|a} = {1|6}. Product: −{1|3}, and {c|a} = −{2|6} = −{1|3}.'], answer: '{2|3} and −{1|2}' },
        { heading: 'Useful combinations' },
        { table: [['You need', 'Write it as'], ['α² + β²', '**(α + β)² − 2αβ**'], ['{1|α} + {1|β}', '**{α + β|αβ}**'], ['(α − β)²', '**(α + β)² − 4αβ**']] },
        { point: 'Zeroes are **reciprocals** of each other: product = 1, so **c = a**.' },
        { point: 'Zeroes are **equal and opposite**: sum = 0, so **b = 0**.' },
        { trap: 'Put the polynomial in order first (x², x, number). In 5x − 2x² + 3, a is −2, not 5.' },
        { trap: 'The sum has a minus sign (−{b|a}), but the product doesn\'t ({c|a}).' },
        { remember: 'To check your zeroes, put them back in. You must get 0.' }
    ],
    cards: [
        ['Zero of a polynomial', 'A value of x that makes the polynomial equal to 0'],
        ['Degree', 'The highest power of the variable'],
        ['Zeroes on a graph', 'The x-values where the graph meets the x-axis'],
        ['Most zeroes a quadratic can have', 'Two'],
        ['Shape of a quadratic graph', 'A parabola'],
        ['When the parabola opens downwards', 'When a is negative'],
        ['Sum of zeroes', '−{b|a}'],
        ['Product of zeroes', '{c|a}'],
        ['Quadratic from its zeroes', 'x² − (sum)x + (product)'],
        ['α² + β²', '(α + β)² − 2αβ'],
        ['{1|α} + {1|β}', '{α + β|αβ}'],
        ['(α − β)²', '(α + β)² − 4αβ'],
        ['Zeroes that are reciprocals', 'The product is 1, so c = a'],
        ['Zeroes that are equal and opposite', 'The sum is 0, so b = 0']
    ],
    questions: [
        ['The zeroes of x² − 9x + 20 are', '4 and 5', 'They multiply to 20 and add to 9.', [['−4 and −5', 'sign', '(x − 4)(x − 5) = 0 gives x = +4 and +5.']]],
        ['The sum of the zeroes of 3x² + 12x − 5 is', '−4', '−{b|a} = −{12|3} = −4.', [['4', 'sign', 'The sum is −{b|a}. Don\'t lose that minus.'], ['12', 'stop', 'Divide by a, which is 3.'], ['−12', 'stop', 'Divide by a, which is 3.']]],
        ['The product of the zeroes of 2x² − 7x + 6 is', '3', '{c|a} = {6|2} = 3.', [['−3', 'sign', 'The product is {c|a}, with no minus.'], ['6', 'stop', 'Divide c by a.'], ['7/2', 'read', 'That\'s the sum. The product is {c|a}.']]],
        ['A quadratic polynomial with zeroes −3 and 5 is', '~x² − 2x − 15', 'The sum is 2 and the product is −15, so it is x² − 2x − 15.', [['x²+2x−15', 'sign', 'It\'s x² **minus** (sum)x + product.'], ['x²−2x+15', 'sign', '−3 × 5 is negative.']]],
        ['If 2 is a zero of x² − 5x + k, then k is', '6', 'Put x = 2: 4 − 10 + k = 0.', [['−6', 'sign', '4 − 10 is −6, so k is what brings it back to 0.'], ['14', 'sign', '−5 × 2 is −10, not +10.']]],
        ['The graph of a polynomial meets the x-axis at three points. How many zeroes does it have?', '3', 'Each meeting point is a zero.'],
        ['One zero of 5x² + 13x + k is the reciprocal of the other. Then k is', '5', 'The product of reciprocals is 1, so {k|5} = 1.', [['1/5', 'idea', 'k ÷ 5 = 1. Multiply, don\'t divide.'], ['1', 'stop', 'That\'s the product of the zeroes. Now find k.']]],
        ['α and β are the zeroes of x² − 6x + 4. The value of {1|α} + {1|β} is', '{3|2}', '{α + β|αβ} = {6|4} = {3|2}.', [['2/3', 'idea', 'Upside down. {1|α} + {1|β} = {α + β|αβ}.'], ['6', 'stop', 'That\'s α + β. Divide it by αβ.'], ['1/6', 'idea', 'You can\'t add the bottoms. Make them the same first.'], ['−3/2', 'sign', 'α + β = −(−6) = 6.']]],
        ['α and β are the zeroes of x² − 5x + 3. The value of α² + β² is', '19', '(α + β)² − 2αβ = 25 − 6 = 19.', [['25', 'stop', 'That\'s (α + β)². Take away 2αβ.'], ['31', 'sign', 'Take 2αβ away. Don\'t add it.'], ['22', 'calc', 'Take away 2αβ, not αβ.']]],
        ['y = ax² + bx + c opens downwards. Is a positive or negative?', 'negative', 'Only the sign of a decides which way it opens.', [['positive', 'idea', 'A positive a makes a smile. This one is a frown.']]],
        ['The zeroes of x² − 7 are', '√7 and −√7', 'x² = 7 has two answers.', [['7 and −7', 'calc', 'Put 7 in: 49 − 7 isn\'t 0. Take the square root.'], ['√7', 'stop', 'x² = 7 has two answers.']]],
        ['A quadratic polynomial with sum of zeroes √2 and product −3 is', '~x² − √2x − 3', 'Use x² − (sum)x + (product).', [['x²+√2x−3', 'sign', 'It\'s x² **minus** (sum)x + product.'], ['x²−3x+√2', 'read', 'You swapped them. The sum goes with x.']]],
        ['The zeroes of x² + (k − 4)x − 9 are equal in size but opposite in sign. Then k is', '4', 'The sum is 0, so k − 4 = 0.', [['−4', 'sign', 'k − 4 = 0, so k is +4.'], ['0', 'idea', 'It\'s the whole middle number, k − 4, that is 0.']]],
        ['x² − x − 2 has the zeroes 2 and −1. So does 5x² − 5x + c. Then c is', '−10', 'Multiply by any number except 0 and the zeroes stay the same. So infinitely many polynomials have these zeroes.', [['−2', 'calc', 'Everything is multiplied by 5.'], ['10', 'sign', '5 × −2 is negative.']]],
        ['The degree of 4x³ − 2x + 7 is', '3', 'It is the highest power of x.', [['4', 'read', 'That\'s the number in front. The degree is the highest power.'], ['7', 'read', 'That\'s the constant.']]],
        ['α and β are the zeroes of 2x² + 3x − 4. The value of α + β + αβ is', '−{7|2}', '−{3|2} + (−2) = −{7|2}.', [['−3/2', 'stop', 'That\'s α + β. Add αβ.'], ['1/2', 'sign', 'αβ is −2.'], ['−1/2', 'sign', 'α + β is −{3|2}, and αβ is −2. Both are negative.'], ['7/2', 'sign', 'α + β and αβ are both negative here.']]],
        ['The graph of a quadratic never meets the x-axis. How many real zeroes does it have?', '0', 'Zeroes are exactly the points on the x-axis.'],
        ['x² − 4x + 4 has two equal zeroes. Each of them is', '2', 'It is (x − 2)², so both zeroes are 2. The graph touches the x-axis there.', [['−2', 'sign', 'It\'s (x − 2)², and x − 2 = 0 gives x = +2.'], ['4', 'calc', '4 is their sum.']]]
    ],
    written: [
        [2, 'Find the zeroes of 4x² − 4x − 3.', ['4x² − 6x + 2x − 3 = 2x(2x − 3) + 1(2x − 3) = **(2x − 3)(2x + 1)**', 'Zeroes: **{3|2} and −{1|2}**']],
        [2, 'Find a quadratic polynomial whose zeroes have the sum {2|3} and the product −{1|3}.', ['x² − (sum)x + (product) = **x² − {2|3}x − {1|3}**', 'Multiply by 3: **3x² − 2x − 1**']],
        [2, 'One zero of x² − 8x + k is three times the other. Find k.', ['Let them be α and 3α. The sum is 4α = 8, so **α = 2** and the zeroes are 2 and 6.', 'k = product = **12**']],
        [3, 'Find the zeroes of 2x² − x − 6, and check the relationship between the zeroes and the coefficients.', ['2x² − 4x + 3x − 6 = (x − 2)(2x + 3), so the zeroes are **2 and −{3|2}**.', 'Sum: 2 − {3|2} = **{1|2}**, and −{b|a} = {1|2}. ✓', 'Product: 2 × (−{3|2}) = **−3**, and {c|a} = −{6|2} = −3. ✓']],
        [3, 'α and β are the zeroes of x² − 4x + 1. Find a quadratic polynomial whose zeroes are 2α and 2β.', ['**α + β = 4** and **αβ = 1**', 'New sum = 2(α + β) = **8** and new product = 4αβ = **4**', 'The polynomial is **x² − 8x + 4**.']],
        [3, 'α and β are the zeroes of x² − 6x + k, and α² + β² = 20. Find k.', ['α + β = 6 and αβ = k', '**(α + β)² − 2αβ = 20**, so 36 − 2k = 20', '**k = 8**']],
        [3, 'The sum of the zeroes of kx² − 4x + 3k is equal to their product. Find k.', ['Sum = −{b|a} = **{4|k}**', 'Product = {3k|k} = **3**', '{4|k} = 3, so **k = {4|3}**']],
        [4, 'Case study: A ball is thrown straight up. Its height after t seconds is h = 20t − 5t² metres. (i) Find the zeroes of the polynomial. (ii) When does the ball land? (iii) What is its greatest height, if it is highest at t = 2? (iv) When is it 15 m high?', ['(i) 5t(4 − t) = 0, so **t = 0 and t = 4**.', '(ii) It lands after **4 seconds**. (t = 0 is when it was thrown.)', '(iii) h = 20 × 2 − 5 × 4 = **20 m**', '(iv) 20t − 5t² = 15 gives t² − 4t + 3 = 0, so **t = 1 and t = 3** seconds: once going up, once coming down.']],
        [5, 'Find the zeroes of 3x² + x − 10 and check the relationships. Then find a quadratic polynomial whose zeroes are the reciprocals of these.', ['3x² + 6x − 5x − 10 = 3x(x + 2) − 5(x + 2) = **(x + 2)(3x − 5)**', 'Zeroes: **−2 and {5|3}**', 'Sum: −{1|3} = −{b|a}. Product: −{10|3} = {c|a}. ✓', 'Reciprocals: −{1|2} and {3|5}. Their sum is **{1|10}** and their product is **−{3|10}**.', 'x² − {1|10}x − {3|10}, or **10x² − x − 3**']]
    ],
    lesson: {
        steps: [
            {
                title: 'What is a zero?',
                say: [
                    'A polynomial is a machine: you put in x and get a number out. Sometimes the number that comes out is **0**. The x that did it is called a **zero** of the polynomial.',
                    'Feed some numbers into x² − 5x + 6.'
                ],
                see: { kind: 'scale', label: 'Value of x', from: 0, to: 6, stops: [[0, 'gives 6', '0 − 0 + 6 = 6. Not zero.', '#7FB8F0'], [1, 'gives 2', '1 − 5 + 6 = 2. Closer.', '#7FD1C7'], [2, 'gives 0', '4 − 10 + 6 = 0. So 2 is a zero!', '#FFD84D'], [3, 'gives 0 again', '9 − 15 + 6 = 0. So 3 is a zero too!', '#FFD84D'], [4, 'gives 2', '16 − 20 + 6 = 2.', '#F9A23B'], [5, 'gives 6', '25 − 25 + 6 = 6. It is climbing again.', '#F0623A'], [6, 'gives 12', '36 − 30 + 6 = 12.', '#D7263D']] },
                ask: ['The zero of x − 7 is', '7', 'What must x be to make it 0?', '7 − 7 = 0.', [['−7', 'sign', 'Put −7 in: −7 − 7 isn\'t 0.']]]
            },
            {
                title: 'Zeroes you can see',
                say: [
                    'Draw y = ax² + bx + c and you get a U-shaped curve, a **parabola**. When y is 0, the curve is **on the x-axis**. So the red dots are the zeroes.',
                    'Slide **c** up slowly. Watch the two zeroes come together, become one, and then disappear.'
                ],
                see: { kind: 'parabola', a: 1, b: -2, c: -3 },
                ask: ['A curve crosses the x-axis at −4 and 1. The zeroes are', '−4 and 1', 'Read them straight off the axis.', 'The zeroes are the x-values where the curve meets the axis.', [['4 and −1', 'sign', 'Read them straight off the axis. Don\'t flip them.']]]
            },
            {
                title: 'Smile or frown',
                say: [
                    'The number in front of x² decides which way it opens. If **a** is positive, it smiles. If **a** is negative, it frowns.',
                    'Slide **a** from 2 to −2. What happens at 0?'
                ],
                see: { kind: 'parabola', a: 1, b: 0, c: -4 },
                ask: ['The path of a ball thrown up is a parabola that opens downwards. Is a positive or negative?', 'negative', 'Is it a smile or a frown?', 'It opens down, so a is negative.', [['positive', 'idea', 'Positive makes a smile.']]]
            },
            {
                title: 'Finding them: split the middle',
                say: ['To find zeroes exactly, turn the polynomial into **two brackets**. Look for two numbers that **multiply** to the last number (times a) and **add** to the middle one.'],
                see: { kind: 'worked', q: 'Find the zeroes of x² − 2x − 8.', start: 'Which two numbers multiply to −8 and add to −2?', lines: [['−4 and 2', '−4 × 2 = −8 and −4 + 2 = −2. Both work.'], ['x² − 4x + 2x − 8', 'Split the middle term with them.'], ['x(x − 4) + 2(x − 4)', 'Take out what each pair shares.'], ['(x − 4)(x + 2)', 'The bracket (x − 4) is in both.'], ['x = 4 or x = −2', 'If two things multiply to 0, one of them is 0.']] },
                ask: ['For x² + 7x + 12, which two numbers add to 7 and multiply to 12?', '3 and 4', 'Multiply to 12, add to 7.', '3 × 4 = 12 and 3 + 4 = 7. The zeroes are −3 and −4.', [['−3 and −4', 'read', 'Those are the zeroes. These two numbers add to +7.'], ['2 and 6', 'calc', '2 + 6 is 8.'], ['1 and 12', 'calc', '1 + 12 is 13.']]]
            },
            {
                title: 'Sum and product, for free',
                say: [
                    'Here is a surprise. You can find the **sum** and **product** of the zeroes without finding the zeroes. Sum = **−{b|a}** and product = **{c|a}**.',
                    'Try any curve that crosses the axis and check it in the words below.'
                ],
                see: { kind: 'parabola', a: 1, b: -1, c: -6 },
                ask: ['For 2x² − 10x + 7, the sum of the zeroes is', '5', 'Be careful with the two minus signs.', '−{b|a} = −{−10|2} = 5.', [['−5', 'sign', 'There are two minuses: one in the rule and one on the 10.'], ['10', 'stop', 'Divide by a.']]]
            },
            {
                title: 'Going backwards',
                say: ['If you know the zeroes, you can build the polynomial. Add them, multiply them, and put them in **x² − (sum)x + (product)**.'],
                see: { kind: 'worked', q: 'Find a quadratic whose zeroes are 4 and −1.', lines: [['Sum = 4 + (−1) = 3', 'Add the zeroes.'], ['Product = 4 × (−1) = −4', 'Multiply the zeroes.'], ['x² − (3)x + (−4)', 'Put them in x² − (sum)x + (product).'], ['x² − 3x − 4', 'Tidy the signs. Check: 16 − 12 − 4 = 0. ✓']] },
                ask: ['The zeroes add to −6 and multiply to 8. The quadratic is', '~x² + 6x + 8', 'Minus a minus makes…', 'x² − (−6)x + 8 = x² + 6x + 8.', [['x²−6x+8', 'sign', 'Minus a minus makes a plus.']]]
            },
            {
                title: 'Clever combinations',
                say: [
                    'Exams love to ask for things like α² + β² without wanting the zeroes. The trick is to rewrite it using only the **sum** and the **product**.',
                    'Remember that (α + β)² = α² + 2αβ + β².'
                ],
                see: { kind: 'worked', q: 'α and β are the zeroes of x² − 7x + 10. Find α² + β².', lines: [['α + β = 7 and αβ = 10', 'From −{b|a} and {c|a}.'], ['α² + β² = (α + β)² − 2αβ', 'The square has an extra 2αβ, so take it away.'], ['= 7² − 2 × 10', 'Put in the numbers.'], ['= 29', 'Check: the zeroes are 5 and 2, and 25 + 4 = 29. ✓']] },
                ask: ['If α + β = 3 and αβ = 1, then α² + β² is', '7', '3² − 2 × 1', '9 − 2 = 7.', [['9', 'stop', 'That\'s (α + β)². Take away 2αβ.'], ['8', 'calc', 'Take away 2αβ, not αβ.'], ['11', 'sign', 'Take 2αβ away, don\'t add it.']]]
            }
        ],
        recap: [
            'A **zero** makes the polynomial 0. On a graph it is where the curve **meets the x-axis**.',
            'a > 0 opens **up**, a < 0 opens **down**.',
            'Find zeroes by **splitting the middle term**.',
            'Sum = **−{b|a}**, product = **{c|a}**.',
            'Build it back: **x² − (sum)x + (product)**.',
            'α² + β² = **(α + β)² − 2αβ**.'
        ]
    }
});
