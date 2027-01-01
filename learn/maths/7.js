// Maths chapter 7: Coordinate Geometry. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '7',
    notes: [
        { heading: 'Points' },
        { point: '(x, y): x is the distance from the **y-axis**, and y is the distance from the **x-axis**.' },
        { point: 'A point on the **x-axis** is **(x, 0)**. A point on the **y-axis** is **(0, y)**.' },
        { heading: 'Formulas' },
        { table: [['To find', 'Use'], ['Distance between (x₁, y₁) and (x₂, y₂)', '**√((x₂ − x₁)² + (y₂ − y₁)²)**'], ['Distance from the origin', '**√(x² + y²)**'], ['Midpoint', '**({x₁ + x₂|2}, {y₁ + y₂|2})**'], ['Point dividing AB in the ratio m : n', '**({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n})**']] },
        { point: 'If the ratio is unknown, call it **k : 1**.' },
        { point: 'The **x-axis** cuts a line where **y = 0**. The **y-axis** cuts it where **x = 0**.' },
        { example: 'In what ratio does the y-axis divide the line joining (−4, 1) and (6, 6)? Where does it cut?', steps: ['Let the ratio be k : 1. On the y-axis, x = 0.', '{6k − 4|k + 1} = 0, so k = {2|3}. The ratio is **2 : 3**.', 'y = {2 × 6 + 3 × 1|5} = 3'], answer: '2 : 3, at (0, 3)' },
        { heading: 'Which shape is it?' },
        { table: [['Shape', 'Show that'], ['Isosceles triangle', '**Two** sides are equal'], ['Right triangle', 'The squares of two sides **add** to the square of the third'], ['Parallelogram', 'Both diagonals have the **same midpoint**'], ['Rectangle', 'Parallelogram with **equal diagonals**'], ['Rhombus', '**Four equal sides**'], ['Square', '**Four equal sides** and **equal diagonals**']] },
        { point: 'Three points are on one line if the **two shorter distances add up to the longest**.' },
        { trap: 'In the section formula the parts cross over: m goes with the second point, n with the first.' },
        { trap: 'Distance is never negative. (5, −8) is 8 units from the x-axis.' },
        { remember: 'Often you don\'t need the root. Compare the squares of the distances.' }
    ],
    cards: [
        ['Distance formula', '√((x₂ − x₁)² + (y₂ − y₁)²)'],
        ['Distance of (x, y) from the origin', '√(x² + y²)'],
        ['Midpoint formula', '({x₁ + x₂|2}, {y₁ + y₂|2})'],
        ['Section formula, ratio m : n', '({mx₂ + nx₁|m + n}, {my₂ + ny₁|m + n})'],
        ['A point on the x-axis', '(x, 0)'],
        ['A point on the y-axis', '(0, y)'],
        ['How to show a quadrilateral is a parallelogram', 'Its diagonals have the same midpoint'],
        ['How to show a quadrilateral is a square', 'Four equal sides and equal diagonals'],
        ['Points of trisection', 'They cut a line into three equal parts: ratios 1 : 2 and 2 : 1'],
        ['Equidistant', 'At the same distance'],
        ['Centre of a circle from its diameter', 'The midpoint of the diameter'],
        ['Distance of (a, b) from the x-axis', 'b, without its sign']
    ],
    questions: [
        ['The distance of (−6, 8) from the origin is', '10', '√(36 + 64) = √(100) = 10.', [['14', 'idea', 'You added them. Square, add, then take the root.'], ['100', 'stop', 'Take the square root.'], ['2', 'sign', 'Squares are always added here.']]],
        ['The distance between (2, 3) and (7, 15) is', '13', '√(5² + 12²) = √(169) = 13.', [['17', 'idea', 'You added 5 and 12. Square, add, then take the root.'], ['169', 'stop', 'Take the square root.']]],
        ['The midpoint of (−3, 7) and (9, −1) is', '(3, 3)', '{−3 + 9|2} = 3 and {7 − 1|2} = 3.', [['(6,3)', 'calc', 'Halve both.'], ['(6,4)', 'sign', 'Add them, don\'t subtract.'], ['(6,6)', 'stop', 'Halve both.'], ['(12,-8)', 'idea', 'Add and halve. You subtracted.']]],
        ['The distance of (5, −8) from the x-axis is', '8', 'Go straight up or down to the axis: 8 units.', [['−8', 'sign', 'A distance is never negative.'], ['5', 'read', 'That\'s how far it is from the y-axis.'], ['√89', 'read', 'That\'s how far it is from the origin.']]],
        ['(2, p) is the midpoint of (6, −5) and (−2, 11). Then p is', '3', '{−5 + 11|2} = 3.', [['6', 'stop', 'Halve it.'], ['8', 'sign', '−5 + 11 is 6.'], ['−3', 'sign', '−5 + 11 is +6.']]],
        ['The point that divides A(1, −3) and B(10, 6) in the ratio 2 : 1 is', '(7, 3)', '{20 + 1|3} = 7 and {12 − 3|3} = 3.', [['(4,0)', 'read', 'That\'s for 1 : 2. The 2 goes with B.'], ['(5.5,1.5)', 'read', 'That\'s the midpoint.'], ['(21,9)', 'stop', 'Divide by 2 + 1.']]],
        ['AB is a diameter of a circle with centre (2, −1). A is (5, 3). Then B is', '(−1, −5)', 'The centre is the midpoint: 2 × 2 − 5 = −1 and 2 × (−1) − 3 = −5.', [['(3.5,1)', 'read', 'That\'s between A and the centre. The centre is the midpoint.'], ['(−1,5)', 'sign', '2 × (−1) − 3 = −5.'], ['(1,-5)', 'sign', '4 − 5 is −1.']]],
        ['The point on the x-axis that is equidistant from (1, 4) and (7, 2) is', '(3, 0)', '(x − 1)² + 16 = (x − 7)² + 4 gives 12x = 36.', [['(0,3)', 'read', 'On the x-axis, y is 0.']]],
        ['The x-axis divides the line joining (2, 3) and (5, −6) in the ratio', '1 : 2', '−6k + 3 = 0, so k = {1|2}.'],
        ['The perimeter of the triangle with corners (0, 0), (6, 0) and (0, 8) is', '24', 'The sides are 6, 8 and √(36 + 64) = 10.', [['14', 'stop', 'Don\'t forget the third side.'], ['48', 'read', 'That\'s 6 × 8. Perimeter means go around.'], ['28', 'calc', 'The third side is √(36 + 64) = 10, not 14.']]],
        ['The distance between (2, k) and (8, 1) is 10. The two values of k are', '9 and −7', '36 + (k − 1)² = 100, so k − 1 = 8 or −8.', [['9', 'stop', 'k − 1 can be −8 too.'], ['8 and −8', 'stop', 'That\'s k − 1. Add 1.'], ['−9 and 7', 'sign', 'k − 1 = 8, so k = 8 + 1.']]],
        ['The corners of a triangle are (−3, 0), (3, 0) and (0, 3√3). Every side is the same length. It is', '6', '√(9 + 27) = 6, and the bottom is 6 too. So it\'s equilateral.', [['3', 'calc', 'From −3 to 3 is 6.'], ['36', 'stop', 'Take the square root.']]],
        ['The line 2x + 3y = 12 meets the axes at P and Q. The midpoint of PQ is', '(3, 2)', 'P is (6, 0) and Q is (0, 4).', [['(6,4)', 'stop', 'Those are where it meets the axes. Halve them.']]],
        ['The ends of a diameter are (−2, 3) and (4, −5). The radius is', '5', 'The diameter is √(36 + 64) = 10.', [['10', 'read', 'That\'s the diameter.']]],
        ['A(1, 1), B(5, 2), C(7, 6) and D are the corners of a parallelogram, in order. D is', '(3, 5)', 'The diagonals share a midpoint, so D = (1 + 7 − 5, 1 + 6 − 2).', [['(11,7)', 'idea', 'D is opposite B, so A + C − B.']]],
        ['A point on the y-axis has which x-coordinate?', '0', 'On the y-axis, x = 0.'],
        ['P divides AB in the ratio 3 : 2, starting from A. Then {AP|AB} is', '{3|5}', 'AP is 3 of the 5 equal parts.', [['3/2', 'read', 'That\'s {AP|PB}. AB is all 5 parts.'], ['2/5', 'read', 'That\'s {PB|AB}.']]],
        ['The distance between (1, 2) and (4, 6) is', '5', '√(9 + 16) = √(25) = 5.', [['7', 'idea', 'Square, add, then take the root.'], ['25', 'stop', 'Take the square root.']]]
    ],
    written: [
        [2, 'Find the point on the y-axis that is equidistant from (5, −2) and (−3, 2).', ['Let it be (0, y): **25 + (y + 2)² = 9 + (y − 2)²**', '8y = −16, so y = −2. The point is **(0, −2)**.']],
        [2, 'The midpoint of (2a, 5) and (4, 3b) is (5, 4). Find a and b.', ['{2a + 4|2} = 5, so **a = 3**', '{5 + 3b|2} = 4, so **b = 1**']],
        [3, 'Find the points that cut the line joining A(−2, 5) and B(7, −1) into three equal parts.', ['P divides AB in the ratio **1 : 2**, and Q in the ratio **2 : 1**.', 'P = ({7 − 4|3}, {−1 + 10|3}) = **(1, 3)**', 'Q = ({14 − 2|3}, {−2 + 5|3}) = **(4, 1)**']],
        [3, 'In what ratio does P(4, m) divide the line joining A(1, 1) and B(6, 11)? Find m.', ['Let the ratio be k : 1. {6k + 1|k + 1} = 4', '2k = 3, so the ratio is **3 : 2**', 'm = {3 × 11 + 2 × 1|5} = **7**']],
        [3, 'Show that (1, 2), (5, 4) and (−1, 6) are the corners of an isosceles right triangle.', ['Call them A, B, C. AB² = 16 + 4 = **20** and AC² = 4 + 16 = **20**', 'BC² = 36 + 4 = **40**', 'AB = AC, and AB² + AC² = BC², so it is **isosceles and right-angled** (at A).']],
        [4, 'Case study: On the map of a park, the fountain is at F(2, 3) and the gate is at G(10, 9). One unit is 10 m. (i) How far is the gate from the fountain, in metres? (ii) A lamp is halfway between them. Where is it? (iii) A tap divides FG in the ratio 1 : 3, starting from F. Where is it? (iv) A swing is at S(8, −5). Is it the same distance from the fountain as the gate is?', ['(i) √(64 + 36) = 10 units, which is **100 m**', '(ii) **(6, 6)**', '(iii) ({10 + 6|4}, {9 + 9|4}) = **(4, 4.5)**', '(iv) FS = √(36 + 64) = **10 units**, so **yes**.']],
        [5, 'Show that A(2, 1), B(5, 2), C(4, 5) and D(1, 4) are the corners of a square. Find its area.', ['AB² = 9 + 1 = **10** and BC² = 1 + 9 = 10', 'CD² = 9 + 1 = 10 and DA² = 1 + 9 = 10. All four sides are **equal**.', 'Diagonals: AC² = 4 + 16 = **20** and BD² = 16 + 4 = 20. They are **equal** too.', 'Four equal sides and equal diagonals, so ABCD is a **square**.', 'Area = AB² = **10 square units**']]
    ],
    lesson: {
        steps: [
            {
                title: 'The shortcut across',
                say: [
                    'You want to go from A to B. You could walk **across**, then **up**. Or you could cut straight over. The three paths make a **right triangle**, so Pythagoras gives you the shortcut.',
                    'Move B around. The two dashed lines are the sides, and the solid one is the distance.'
                ],
                see: { kind: 'points', from: [-3, -2], to: [1, 1] },
                ask: ['From A, B is 6 across and 8 up. The straight distance is', '10', 'Square, add, then take the root.', '√(36 + 64) = √(100) = 10.', [['14', 'idea', 'That\'s walking along the sides. Square, add, then take the root.'], ['100', 'stop', 'Take the square root.']]]
            },
            {
                title: 'Writing it as a formula',
                say: ['"How far across" is **x₂ − x₁**. "How far up" is **y₂ − y₁**. Square them, add them, take the root. Negative numbers don\'t matter, because squaring makes them positive.'],
                see: { kind: 'worked', q: 'Find the distance between (−2, 3) and (4, −5).', lines: [['Across: 4 − (−2) = 6', 'Taking away a negative adds.'], ['Down: −5 − 3 = −8', 'It is negative, but that is fine.'], ['√(6² + (−8)²)', 'Put them in the formula.'], ['√(36 + 64) = √(100)', '(−8)² is +64.'], ['10 units', 'A distance is never negative.']] },
                ask: ['The distance between (3, 5) and (3, −2) is', '7', 'The x values are the same, so the line goes straight up.', '5 − (−2) = 7.', [['−7', 'sign', 'A distance is never negative.'], ['3', 'sign', '5 − (−2) is 5 + 2.']]]
            },
            {
                title: 'What shape is hiding here?',
                say: ['Find the sides and the points will tell you their shape. **Two equal sides**: isosceles. **Squares that add up**: a right angle. For a quadrilateral, look at the sides **and** the diagonals.'],
                see: { kind: 'worked', q: 'What kind of triangle is A(1, 1), B(4, 5), C(5, −2)?', lines: [['AB² = 3² + 4² = 25', 'Leave it squared. It is easier.'], ['AC² = 4² + (−3)² = 25', 'Equal to AB²!'], ['BC² = 1² + (−7)² = 50', 'And 25 + 25 = 50.'], ['Isosceles, with a right angle at A', 'Two sides are equal, and Pythagoras works.']] },
                ask: ['All four sides of a quadrilateral are 5, but its diagonals are 6 and 8. What shape is it?', 'rhombus/rhombuses/diamond', 'A square would need equal diagonals.', 'Four equal sides with different diagonals makes a rhombus.', [['square', 'idea', 'A square has equal diagonals.']]]
            },
            {
                title: 'Cutting a line into parts',
                say: [
                    'P divides AB in the ratio **1 : 2**. That means the line has 3 equal parts, and P is after the first one.',
                    'Change the parts and watch P slide. When is it closer to B?'
                ],
                see: { kind: 'section', from: [-6, -3], to: [6, 3], m: 1, n: 2 },
                ask: ['P divides AB in the ratio 3 : 1, and AB = 12. AP is', '9', 'How many parts are on A\'s side?', 'AP is 3 parts and PB is only 1.', [['3', 'read', 'That\'s PB.'], ['4', 'idea', 'There are 3 + 1 = 4 parts, and AP has 3 of them.']]]
            },
            {
                title: 'The section formula',
                say: ['The formula is an **average with weights**. The parts **cross over**: m goes with B\'s number and n goes with A\'s. If P is close to B, then m is big, so B counts more.'],
                see: { kind: 'worked', q: 'P divides A(−1, 2) and B(9, 7) in the ratio 2 : 3. Find P.', lines: [['m = 2, n = 3, total 5', 'P is 2 parts from A, out of 5.'], ['x = {2 × 9 + 3 × (−1)|5}', 'm goes with B, and n goes with A.'], ['x = {15|5} = 3', '18 − 3 = 15.'], ['y = {2 × 7 + 3 × 2|5} = {20|5} = 4', 'The same again with the y values.'], ['P is (3, 4)', 'Check: it lies between A and B, and closer to A ✓']] },
                ask: ['P divides AB in the ratio 2 : 3, starting from A. Which of the two numbers multiplies the coordinates of B?', '2', 'The parts cross over.', 'm goes with B, the far end.', [['3', 'idea', 'The parts cross over. The first number goes with the far end.']]]
            },
            {
                title: 'Halfway there',
                say: [
                    'If the parts are **equal**, everything gets simpler: just add and halve. That is the **midpoint**.',
                    'It is a powerful tool. The centre of a circle is the midpoint of its diameter. And the diagonals of a parallelogram share one midpoint.'
                ],
                see: { kind: 'section', from: [-5, 4], to: [3, -2], m: 1, n: 1 },
                ask: ['The midpoint of (2, 7) and (6, 1) is', '(4, 4)', 'Add and halve, x with x and y with y.', '{2 + 6|2} = 4 and {7 + 1|2} = 4.', [['(8,8)', 'stop', 'Halve both.'], ['(2,3)', 'sign', 'Add them, don\'t subtract.']]]
            },
            {
                title: 'When you don\'t know the ratio',
                say: ['Call it **k : 1**. You then have only one unknown. Use the coordinate you already know. On the y-axis that is **x = 0**, and on the x-axis it is **y = 0**.'],
                see: { kind: 'worked', q: 'In what ratio does the y-axis cut the line joining (−2, 4) and (6, 8)?', lines: [['Ratio k : 1, and x = 0', 'Every point on the y-axis has x = 0.'], ['{6k − 2|k + 1} = 0', 'Use the section formula for x only.'], ['6k = 2, so k = {1|3}', 'A fraction is 0 when its top is 0.'], ['The ratio is 1 : 3', '{1|3} : 1 is the same as 1 : 3.'], ['y = {1 × 8 + 3 × 4|4} = 5', 'So it crosses at (0, 5).']] },
                ask: ['At the point where a line is cut by the x-axis, what is y?', '0', 'What do all points on the x-axis share?', 'They are all at height 0.']
            }
        ],
        recap: [
            'Distance: across², up², add, **root**.',
            'Midpoint: **add and halve**.',
            'Section formula: **m with B, n with A**, divided by m + n.',
            'Unknown ratio: use **k : 1**.',
            'x-axis: **y = 0**. y-axis: **x = 0**.',
            'Square: **four equal sides and equal diagonals**. Rhombus: only the sides.'
        ]
    }
});
