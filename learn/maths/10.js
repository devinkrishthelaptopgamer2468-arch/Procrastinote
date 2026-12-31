// Maths chapter 10: Circles. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '10',
    notes: [
        { heading: 'Lines and circles' },
        { table: [['Line', 'Meets the circle'], ['**Secant**', 'At **two** points'], ['**Tangent**', 'At exactly **one** point, the **point of contact**']] },
        { point: 'From a point **inside**: no tangent. **On** the circle: one. **Outside**: exactly **two**.' },
        { heading: 'The two theorems' },
        { point: '**Theorem 1**: a tangent is **perpendicular to the radius** at the point of contact.' },
        { point: '**Theorem 2**: the two tangents from an outside point are **equal in length**.' },
        { example: 'P is 17 cm from the centre of a circle of radius 8 cm. Find the length of the tangent from P.', steps: ['The radius meets the tangent at 90° (Theorem 1), so OP is the hypotenuse.', 'PA = √(17² − 8²) = √(225)'], answer: '15 cm' },
        { heading: 'What follows from them' },
        { point: 'If PA and PB are tangents: **angle APB + angle AOB = 180°**, and OP cuts both angles in half.' },
        { point: '**Angle OAB = half of angle APB**.' },
        { point: 'A quadrilateral drawn around a circle: **AB + CD = AD + BC**.' },
        { point: 'A parallelogram drawn around a circle is a **rhombus**.' },
        { point: 'Two circles with one centre: a chord of the big one that touches the small one is **cut in half** there.' },
        { point: 'Circle inside a right triangle: radius = **{sum of the short sides − hypotenuse|2}**.' },
        { trap: 'The right angle is at the point of contact, not at P and not at O.' },
        { trap: 'OP is the hypotenuse, so it is the longest. Take away the squares, don\'t add them.' },
        { remember: 'First move in nearly every question: join the centre to the point of contact and mark 90°.' }
    ],
    cards: [
        ['Tangent', 'A line that touches a circle at exactly one point'],
        ['Secant', 'A line that cuts a circle at two points'],
        ['Point of contact', 'The point where a tangent touches the circle'],
        ['Tangent and radius', 'They meet at 90° at the point of contact'],
        ['Tangents from an outside point', 'There are two, and they are equal in length'],
        ['Length of a tangent from P', '√(OP² − r²)'],
        ['Angle APB + angle AOB', '180°, when PA and PB are tangents'],
        ['Angle OAB', 'Half of angle APB'],
        ['Quadrilateral around a circle', 'AB + CD = AD + BC'],
        ['Parallelogram around a circle', 'It must be a rhombus'],
        ['Tangents at the two ends of a diameter', 'They are parallel'],
        ['Concentric circles', 'Circles with the same centre']
    ],
    questions: [
        ['From a point outside a circle, the number of tangents you can draw is', ['2', '1', '0', 'Infinitely many'], 0, 'One on each side, and they are equal.'],
        ['The radius is 8 cm, and P is 17 cm from the centre. The tangent from P is', ['9 cm', '15 cm', '25 cm', '18.8 cm'], 1, '√(289 − 64) = √(225).'],
        ['PA and PB are tangents, and angle APB = 70°. Angle AOB is', ['70°', '140°', '110°', '35°'], 2, 'They add up to 180°.'],
        ['Two circles with the same centre have radii 13 cm and 5 cm. A chord of the bigger one touches the smaller one. Its length is', ['12 cm', '18 cm', '8 cm', '24 cm'], 3, 'Half of it is √(169 − 25) = 12.'],
        ['The angle between a tangent and the radius at the point of contact is', ['90°', '45°', '180°', '60°'], 0, 'This is Theorem 1.'],
        ['PA and PB are tangents, and angle APB = 50°. Angle OAB is', ['50°', '25°', '65°', '40°'], 1, 'Angle PAB = 65° and angle OAP = 90°, so angle OAB = 25°.'],
        ['ABCD is drawn around a circle. AB = 9 cm, BC = 7 cm and CD = 5 cm. AD is', ['11 cm', '3 cm', '7 cm', '21 cm'], 2, 'AB + CD = AD + BC, so 14 = AD + 7.'],
        ['Two parallel tangents touch a circle of radius 4.5 cm. The distance between them is', ['4.5 cm', '18 cm', '2.25 cm', '9 cm'], 3, 'It is the diameter.'],
        ['PA and PB are tangents, PA = 12 cm and angle APB = 60°. AB is', ['12 cm', '6 cm', '12√3 cm', '24 cm'], 0, 'PA = PB and the angle between them is 60°, so the triangle is equilateral.'],
        ['The short sides of a right triangle are 9 cm and 12 cm. The radius of the circle that touches all three sides is', ['4 cm', '3 cm', '6 cm', '7.5 cm'], 1, 'The hypotenuse is 15, and {9 + 12 − 15|2} = 3.'],
        ['The tangent from P is 24 cm, and the radius is 7 cm. P is this far from the centre:', ['17 cm', '31 cm', '25 cm', '23 cm'], 2, 'OP is the hypotenuse: √(576 + 49) = 25.'],
        ['A parallelogram drawn around a circle must be a', ['Rectangle', 'Trapezium', 'Kite', 'Rhombus'], 3, 'AB + CD = AD + BC, and opposite sides are equal, so all four sides are equal.'],
        ['A tangent meets a circle at', ['One point', 'Two points', 'No points', 'The centre'], 0, 'That is what makes it a tangent.'],
        ['PA is a tangent, and angle OPA = 35°. Angle AOP is', ['35°', '55°', '145°', '90°'], 1, '180° − 90° − 35° = 55°.'],
        ['A line that cuts a circle at two points is called a', ['Tangent', 'Radius', 'Secant', 'Diameter'], 2, 'The part inside the circle is a chord.'],
        ['A circle has a tangent. How many other tangents of the circle are parallel to it?', ['0', '2', 'Infinitely many', '1'], 3, 'Only the one at the other end of the diameter.'],
        ['A circle touches side BC of triangle ABC at D, and the other two sides at E and F. BD = 4 cm, DC = 5 cm, and the perimeter is 30 cm. The tangent from A is', ['6 cm', '9 cm', '12 cm', '10.5 cm'], 0, 'Perimeter = 2(4 + 5 + x) = 30, so x = 6.'],
        ['Assertion (A): No tangent can be drawn from a point inside a circle. Reason (R): Every line through a point inside a circle cuts it at two points.', ['Both are true, and R explains A', 'Both are true, but R doesn\'t explain A', 'A is true, but R is false', 'A is false, but R is true'], 0, 'A tangent meets the circle only once, so no line through that point can be one.']
    ],
    written: [
        [2, 'The tangent from Q to a circle is 20 cm long, and Q is 29 cm from the centre. Find the radius.', ['Tangent and radius meet at **90°**: r² = 29² − 20² = 441', '**r = 21 cm**']],
        [2, 'Two circles have the same centre and radii 10 cm and 6 cm. A chord of the bigger circle touches the smaller one. Find its length.', ['Half the chord = √(10² − 6²) = **8 cm**', 'The radius cuts it in half, so the chord is **16 cm**.']],
        [2, 'Prove that the tangents at the two ends of a diameter are parallel.', ['Each tangent is **perpendicular to the diameter** (tangent ⟂ radius).', 'The alternate angles are both 90°, so they are equal and the tangents are **parallel**.'], 'Based on a textbook question'],
        [3, 'Prove that the two tangents from an outside point are equal.', ['PA and PB are tangents from P. Join OA, OB and OP. Angle OAP = angle OBP = **90°**.', '**OA = OB** (radii) and **OP is common**.', 'So triangles OAP and OBP are congruent (**RHS**), and PA = PB.'], 'Based on a textbook question'],
        [3, 'ABCD is a quadrilateral drawn around a circle. Prove that AB + CD = AD + BC.', ['Let it touch AB, BC, CD and DA at P, Q, R and S. Tangents from a point are equal: **AP = AS, BP = BQ, CR = CQ, DR = DS**.', 'Add them: **(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)**', 'So AB + CD = AD + BC.'], 'Based on a textbook question'],
        [3, 'PA and PB are tangents to a circle with centre O. Prove that angle APB = 2 × angle OAB.', ['Let angle APB = x. PA = PB, so angle PAB = **{180° − x|2} = 90° − {x|2}**.', 'Angle OAP = **90°**', 'Angle OAB = 90° − (90° − {x|2}) = **{x|2}**, so angle APB = 2 × angle OAB.'], 'Based on a textbook question'],
        [4, 'Case study: A round pond has a radius of 9 m and centre O. From a gate P, 15 m from O, two straight paths just touch the pond at A and B. (i) What is angle OAP? Why? (ii) How long is path PA? (iii) How long are the two paths together? (iv) Angle APB is about 74°. Find angle AOB.', ['(i) **90°**, because a tangent is perpendicular to the radius at the point of contact.', '(ii) √(15² − 9²) = **12 m**', '(iii) PA = PB, so 2 × 12 = **24 m**', '(iv) 180° − 74° = about **106°**']],
        [5, 'A circle of radius 4 cm touches the sides of triangle ABC. It touches BC at D, with BD = 7 cm and DC = 8 cm. Find AB and AC.', ['Let the tangents from A be x. The sides are **x + 7, x + 8 and 15**, and half the perimeter is x + 15.', 'Area by Heron\'s formula: **√((x + 15) × x × 8 × 7)**', 'Area from the three small triangles: **4(x + 15)**', 'Square both: 56x(x + 15) = 16(x + 15)², so 56x = 16x + 240 and **x = 6**', '**AB = 13 cm and AC = 14 cm**']],
        [5, 'Prove that a tangent to a circle is perpendicular to the radius at the point of contact. Use it to find the tangent from a point 26 cm from the centre of a circle of radius 10 cm.', ['XY is a tangent at P. Take **any other point Q** on XY and join OQ.', 'Q is **outside the circle**, because XY meets it only at P. So OQ > OP.', 'So OP is the **shortest distance** from O to the line XY.', 'The shortest distance to a line is the perpendicular one, so **OP ⟂ XY**.', 'Tangent = √(26² − 10²) = **24 cm**'], 'Based on a textbook question']
    ],
    lesson: {
        steps: [
            {
                title: 'Touching without cutting',
                say: [
                    'Roll a coin along a ruler. The ruler touches the coin at just **one point**. That is a **tangent**. If a line goes in and comes out again, it cuts the circle at two points, and it is a **secant**.',
                    'Move P from inside the circle to outside it. How many tangents can you see?'
                ],
                see: { kind: 'tangent' },
                ask: ['P is inside the circle. How many tangents go through P?', ['1', '0', '2', 'Infinitely many'], 1, 'Can a line through P touch the circle just once?', 'Any line through an inside point cuts the circle twice.']
            },
            {
                title: 'Always 90°',
                say: ['Draw a radius to the point where the tangent touches. They always meet at a **right angle**. Why? The point of contact is the **closest** the line ever gets to the centre, and the shortest way to a line is straight across.'],
                see: { kind: 'worked', q: 'The radius is 5 cm and OP is 13 cm. How long is the tangent PA?', start: 'Where is the right angle?', lines: [['Angle OAP = 90°', 'The tangent meets the radius at A.'], ['OP is the hypotenuse', 'It is across from the right angle.'], ['PA² = 13² − 5² = 144', 'Pythagoras. Take away, because we want a short side.'], ['PA = 12 cm', '√(144).']] },
                ask: ['The radius is 3 cm and the tangent is 4 cm. OP is', ['7 cm', '1 cm', '√7 cm', '5 cm'], 3, 'OP is the hypotenuse this time.', '√(9 + 16) = 5.']
            },
            {
                title: 'Two tangents, one length',
                say: [
                    'From a point outside, there are two tangents, one on each side. Fold the picture along OP and they land exactly on top of each other. So they are **equal**.',
                    'Slide P away. Watch the angle at P shrink while the one at the centre grows.'
                ],
                see: { kind: 'tangent' },
                ask: ['PA = 2x + 1 and PB = 9 are tangents from P. Then x is', ['4', '5', '9', '3.5'], 0, 'The two tangents are equal.', '2x + 1 = 9, so x = 4.']
            },
            {
                title: 'The kite of angles',
                say: ['O, A, P and B make a kite. It has two right angles, at A and B. All four add up to 360°, so the other two share the remaining 180°.'],
                see: { kind: 'worked', q: 'Angle APB = 80°. Find angle AOB and angle OAB.', lines: [['Angle AOB = 180° − 80° = 100°', 'The angles at P and O add up to 180°.'], ['PA = PB, so angle PAB = {180° − 80°|2} = 50°', 'Triangle PAB has two equal sides.'], ['Angle OAB = 90° − 50° = 40°', 'The whole angle at A is 90°.'], ['40° is half of 80°', 'It always is: angle OAB = half of angle APB.']] },
                ask: ['Angle AOB = 120°. Angle APB is', ['120°', '30°', '60°', '240°'], 2, 'Together they make 180°.', '180° − 120° = 60°.']
            },
            {
                title: 'Chasing lengths around',
                say: ['When a circle sits inside a triangle, each corner sends out **two equal tangents**. Give each pair the same letter and walk around the triangle.'],
                see: { kind: 'worked', q: 'AB = 10, BC = 8, CA = 12. The circle inside touches all the sides. How long is the tangent from A?', lines: [['From A: x, x. From B: y, y. From C: z, z.', 'Two equal tangents from each corner.'], ['x + y = 10, y + z = 8, z + x = 12', 'Each side is made of two pieces.'], ['2(x + y + z) = 30', 'Add all three.'], ['x + y + z = 15', 'This is half the perimeter.'], ['x = 15 − 8 = 7', 'Take away y + z, which is side BC.']] },
                ask: ['A quadrilateral ABCD fits around a circle. AB = 6, CD = 8, AD = 5. BC is', ['7', '9', '3', '19'], 1, 'AB + CD = AD + BC.', '14 = 5 + BC, so BC = 9.']
            },
            {
                title: 'The proof you should know',
                say: ['This proof is short and neat. All you need is **two right triangles** and three facts about them.'],
                see: { kind: 'worked', q: 'PA and PB are tangents. Prove that PA = PB.', start: 'Join OA, OB and OP.', lines: [['Angle OAP = angle OBP = 90°', 'A tangent is perpendicular to the radius.'], ['OA = OB', 'Both are radii.'], ['OP = OP', 'It belongs to both triangles.'], ['OAP and OBP are congruent (RHS)', 'Right angle, hypotenuse, side.'], ['So PA = PB', 'Matching parts of congruent triangles are equal.']] },
                ask: ['Which rule makes the two triangles congruent?', ['SSS', 'AAA', 'ASA', 'RHS'], 3, 'What do we know? A right angle, the hypotenuse OP and one more side.', 'Right angle, Hypotenuse, Side.']
            }
        ],
        recap: [
            'Inside: **0** tangents. On: **1**. Outside: **2**.',
            'Tangent ⟂ radius at the point of contact. Mark that **90°** first.',
            'Tangents from one point are **equal**.',
            '**Angle APB + angle AOB = 180°**.',
            'Around a circle: **AB + CD = AD + BC**.',
            'Learn both proofs, with their reasons.'
        ]
    }
});
