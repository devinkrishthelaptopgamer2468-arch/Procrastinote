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
        ['From a point outside a circle, the number of tangents you can draw is', '2', 'One on each side, and they are equal.', [['1', 'idea', 'There\'s one on each side.']]],
        ['The radius is 8 cm, and P is 17 cm from the centre. The tangent from P is', '15', '√(289 − 64) = √(225).', [['√353', 'idea', '17 is the hypotenuse, so subtract the squares.'], ['9', 'idea', 'Square them first, then subtract.'], ['225', 'stop', 'Take the square root.']]],
        ['PA and PB are tangents, and angle APB = 70°. Angle AOB is', '110', 'They add up to 180°.', [['70', 'idea', 'They add to 180°.'], ['290', 'idea', 'The two right angles are in there too: 360 − 90 − 90 − 70.'], ['35', 'read', 'That\'s half of angle APB.']]],
        ['Two circles with the same centre have radii 13 cm and 5 cm. A chord of the bigger one touches the smaller one. Its length is', '24', 'Half of it is √(169 − 25) = 12.', [['12', 'stop', 'That\'s half of the chord.'], ['8', 'idea', 'Square them first, then subtract.']]],
        ['The angle between a tangent and the radius at the point of contact is', '90', 'This is Theorem 1.'],
        ['PA and PB are tangents, and angle APB = 50°. Angle OAB is', '25', 'Angle PAB = 65° and angle OAP = 90°, so angle OAB = 25°.', [['65', 'read', 'That\'s angle PAB. Take it from 90°.'], ['50', 'read', 'That\'s angle APB.'], ['130', 'read', 'That\'s angle AOB.']]],
        ['ABCD is drawn around a circle. AB = 9 cm, BC = 7 cm and CD = 5 cm. AD is', '7', 'AB + CD = AD + BC, so 14 = AD + 7.', [['11', 'idea', 'Opposite sides go together: AB + CD = AD + BC.'], ['3', 'idea', 'Opposite sides go together: AB + CD = AD + BC.'], ['21', 'stop', 'Take BC away from 14.']]],
        ['Two parallel tangents touch a circle of radius 4.5 cm. The distance between them is', '9', 'It is the diameter.', [['4.5', 'read', 'That\'s the radius. They\'re at the two ends of a diameter.']]],
        ['PA and PB are tangents, PA = 12 cm and angle APB = 60°. AB is', '12', 'PA = PB and the angle between them is 60°, so the triangle is equilateral.', [['6', 'stop', 'That\'s half of it.']]],
        ['The short sides of a right triangle are 9 cm and 12 cm. The radius of the circle that touches all three sides is', '3', 'The hypotenuse is 15, and {9 + 12 − 15|2} = 3.', [['6', 'stop', 'Halve it.'], ['7.5', 'idea', 'That\'s the radius of the circle around it. This one is inside.']]],
        ['The tangent from P is 24 cm, and the radius is 7 cm. P is this far from the centre:', '25', 'OP is the hypotenuse: √(576 + 49) = 25.', [['√527', 'idea', 'OP is the hypotenuse, so add the squares.'], ['31', 'idea', 'Square them first, then add.'], ['17', 'idea', 'Square them first, then add.']]],
        ['A parallelogram drawn around a circle must be a', 'rhombus', 'AB + CD = AD + BC, and opposite sides are equal, so all four sides are equal.', [['rectangle', 'idea', 'The sides are equal, but the angles can be anything.'], ['square', 'idea', 'Only if its angles are 90° too.'], ['parallelogram', 'read', 'It\'s more than that: all four sides are equal.']]],
        ['A tangent meets a circle at how many points?', '1', 'That is what makes it a tangent.', [['2', 'idea', 'That\'s a secant.']]],
        ['PA is a tangent, and angle OPA = 35°. Angle AOP is', '55', '180° − 90° − 35° = 55°.', [['145', 'stop', 'Take away the right angle too.'], ['35', 'idea', 'The angles in the triangle add to 180°, with a 90° at A.']]],
        ['A line that cuts a circle at two points is called a', 'secant', 'The part inside the circle is a chord.', [['tangent', 'idea', 'A tangent touches it once.'], ['chord', 'idea', 'That\'s only the part inside. The whole line has another name.'], ['diameter', 'idea', 'A line that goes on past the circle has another name.']]],
        ['A circle has a tangent. How many other tangents of the circle are parallel to it?', '1', 'Only the one at the other end of the diameter.', [['2', 'calc', 'One is the tangent itself. How many others?']]],
        ['A circle touches side BC of triangle ABC at D, and the other two sides at E and F. BD = 4 cm, DC = 5 cm, and the perimeter is 30 cm. The tangent from A is', '6', 'Perimeter = 2(4 + 5 + x) = 30, so x = 6.', [['12', 'stop', 'That\'s both tangents from A.'], ['21', 'idea', 'Each part counts twice: 2(4 + 5 + x) = 30.']]],
        ['How many tangents can you draw to a circle from a point inside it?', '0', 'A tangent meets the circle only once, so no line through that point can be one.', [['1', 'idea', 'Every line through an inside point cuts the circle twice.'], ['2', 'idea', 'That\'s from outside.']]]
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
                ask: ['P is inside the circle. How many tangents go through P?', '0', 'Can a line through P touch the circle just once?', 'Any line through an inside point cuts the circle twice.', [['1', 'idea', 'That\'s from a point on the circle.'], ['2', 'idea', 'That\'s from outside.']]]
            },
            {
                title: 'Always 90°',
                say: ['Draw a radius to the point where the tangent touches. They always meet at a **right angle**. Why? The point of contact is the **closest** the line ever gets to the centre, and the shortest way to a line is straight across.'],
                see: { kind: 'worked', q: 'The radius is 5 cm and OP is 13 cm. How long is the tangent PA?', start: 'Where is the right angle?', lines: [['Angle OAP = 90°', 'The tangent meets the radius at A.'], ['OP is the hypotenuse', 'It is across from the right angle.'], ['PA² = 13² − 5² = 144', 'Pythagoras. Take away, because we want a short side.'], ['PA = 12 cm', '√(144).']] },
                ask: ['The radius is 3 cm and the tangent is 4 cm. OP is', '5', 'OP is the hypotenuse this time.', '√(9 + 16) = 5.', [['√7', 'idea', 'OP is the hypotenuse, so add the squares.'], ['7', 'idea', 'Square them first.']]]
            },
            {
                title: 'Two tangents, one length',
                say: [
                    'From a point outside, there are two tangents, one on each side. Fold the picture along OP and they land exactly on top of each other. So they are **equal**.',
                    'Slide P away. Watch the angle at P shrink while the one at the centre grows.'
                ],
                see: { kind: 'tangent' },
                ask: ['PA = 2x + 1 and PB = 9 are tangents from P. Then x is', '4', 'The two tangents are equal.', '2x + 1 = 9, so x = 4.', [['5', 'sign', 'Take 1 away from 9, don\'t add it.'], ['8', 'stop', 'That\'s 2x.']]]
            },
            {
                title: 'The kite of angles',
                say: ['O, A, P and B make a kite. It has two right angles, at A and B. All four add up to 360°, so the other two share the remaining 180°.'],
                see: { kind: 'worked', q: 'Angle APB = 80°. Find angle AOB and angle OAB.', lines: [['Angle AOB = 180° − 80° = 100°', 'The angles at P and O add up to 180°.'], ['PA = PB, so angle PAB = {180° − 80°|2} = 50°', 'Triangle PAB has two equal sides.'], ['Angle OAB = 90° − 50° = 40°', 'The whole angle at A is 90°.'], ['40° is half of 80°', 'It always is: angle OAB = half of angle APB.']] },
                ask: ['Angle AOB = 120°. Angle APB is', '60', 'Together they make 180°.', '180° − 120° = 60°.', [['120', 'idea', 'They add to 180°.']]]
            },
            {
                title: 'Chasing lengths around',
                say: ['When a circle sits inside a triangle, each corner sends out **two equal tangents**. Give each pair the same letter and walk around the triangle.'],
                see: { kind: 'worked', q: 'AB = 10, BC = 8, CA = 12. The circle inside touches all the sides. How long is the tangent from A?', lines: [['From A: x, x. From B: y, y. From C: z, z.', 'Two equal tangents from each corner.'], ['x + y = 10, y + z = 8, z + x = 12', 'Each side is made of two pieces.'], ['2(x + y + z) = 30', 'Add all three.'], ['x + y + z = 15', 'This is half the perimeter.'], ['x = 15 − 8 = 7', 'Take away y + z, which is side BC.']] },
                ask: ['A quadrilateral ABCD fits around a circle. AB = 6, CD = 8, AD = 5. BC is', '9', 'AB + CD = AD + BC.', '14 = 5 + BC, so BC = 9.', [['7', 'idea', 'AB and CD go together.'], ['14', 'stop', 'Take AD away.']]]
            },
            {
                title: 'The proof you should know',
                say: ['This proof is short and neat. All you need is **two right triangles** and three facts about them.'],
                see: { kind: 'worked', q: 'PA and PB are tangents. Prove that PA = PB.', start: 'Join OA, OB and OP.', lines: [['Angle OAP = angle OBP = 90°', 'A tangent is perpendicular to the radius.'], ['OA = OB', 'Both are radii.'], ['OP = OP', 'It belongs to both triangles.'], ['OAP and OBP are congruent (RHS)', 'Right angle, hypotenuse, side.'], ['So PA = PB', 'Matching parts of congruent triangles are equal.']] },
                ask: ['The tangents from P are equal because two triangles are congruent. By which rule? (3 letters)', 'RHS', 'What do we know? A right angle, the hypotenuse OP and one more side.', 'Right angle, Hypotenuse, Side.', [['SSS', 'idea', 'We don\'t know all three sides before we prove it.'], ['AAA', 'idea', 'That only makes them similar.'], ['SAS', 'idea', 'The right angle isn\'t between the sides we know.']]]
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
