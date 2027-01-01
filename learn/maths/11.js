// Maths chapter 11: Areas Related to Circles. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '11',
    notes: [
        { heading: 'Parts of a circle' },
        { point: '**Sector**: a slice, between two radii and an arc. **Segment**: the part between a **chord** and its arc.' },
        { point: '**Minor** = the smaller part, **major** = the bigger one. Use π = {22|7} unless the question says something else.' },
        { heading: 'Formulas' },
        { table: [['To find', 'Use'], ['Area of a sector', '**{θ|360} × πr²**'], ['Length of an arc', '**{θ|360} × 2πr**'], ['Area of a sector, if you know the arc l', '**{1|2}lr**'], ['Perimeter of a sector', '**arc + 2r**'], ['Area of a segment', '**sector − triangle**'], ['Major sector or segment', '**whole circle − minor one**']] },
        { heading: 'The triangle inside' },
        { table: [['Angle at the centre', 'Area of the triangle'], ['90°', '**{1|2}r²**'], ['60°', '**{√3|4}r²** (it is equilateral)'], ['120°', '**{√3|4}r²**']] },
        { example: 'A chord of a circle of radius 28 cm makes 90° at the centre. Find the area of the minor segment.', steps: ['Sector = {90|360} × {22|7} × 28² = 616 cm²', 'Triangle = {1|2} × 28 × 28 = 392 cm²', 'Segment = 616 − 392'], answer: '224 cm²' },
        { heading: 'Clocks and wheels' },
        { point: 'Minute hand: **6° every minute** (30° in 5 minutes). Hour hand: **30° every hour**.' },
        { point: 'One turn of a wheel moves it forward by one **circumference**.' },
        { trap: 'The perimeter of a sector is not just the arc. Add the two radii.' },
        { trap: 'Check whether you were given the radius or the diameter.' },
        { remember: 'Everything here is "what fraction of the circle?" That fraction is {θ|360}.' }
    ],
    cards: [
        ['Sector', 'The slice between two radii and an arc'],
        ['Segment', 'The part between a chord and its arc'],
        ['Area of a sector', '{θ|360} × πr²'],
        ['Length of an arc', '{θ|360} × 2πr'],
        ['Perimeter of a sector', 'Arc + 2r'],
        ['Area of a segment', 'Area of the sector − area of the triangle'],
        ['Area of a sector from its arc', '{1|2} × arc × radius'],
        ['Angle turned by a minute hand in 1 minute', '6°'],
        ['Angle turned by an hour hand in 1 hour', '30°'],
        ['Area of the triangle when θ = 60°', '{√3|4}r²'],
        ['Area of the triangle when θ = 90°', '{1|2}r²'],
        ['Quadrant', 'A quarter of a circle, with an angle of 90°']
    ],
    questions: [
        ['The area of a sector of radius 7 cm and angle 90° is', '38.5 cm²', 'A quarter of 154 cm².', [['154', 'stop', 'That\'s the whole circle. Take a quarter.'], ['11', 'read', 'That\'s the arc. You need the area.'], ['77', 'calc', '90° is a quarter, not a half.']]],
        ['The length of an arc of radius 21 cm and angle 60° is', '22', 'One sixth of 132 cm.', [['132', 'stop', 'That\'s the whole circle. Take a sixth.'], ['231', 'read', 'That\'s the area. You need the arc.'], ['11', 'idea', 'The whole way round is 2πr.']]],
        ['A minute hand is 14 cm long. The area it sweeps in 15 minutes is', '154 cm²', 'It turns 90°: a quarter of 616 cm².', [['616', 'stop', 'That\'s the whole circle. 15 minutes is a quarter.'], ['22', 'read', 'That\'s how far the tip moves. You need the area.'], ['308', 'calc', '15 minutes is a quarter of an hour.']]],
        ['In 5 minutes, a minute hand turns through', '30', '360° in 60 minutes is 6° every minute.', [['6', 'read', 'That\'s in 1 minute.'], ['60', 'calc', '5 minutes is {1|12} of 360°.']]],
        ['The perimeter of a sector of radius 10.5 cm and angle 60° is', '32', 'The arc is 11 cm, and the two radii add 21 cm.', [['11', 'stop', 'That\'s the arc. Add the two straight edges.'], ['21.5', 'calc', 'There are two straight edges.'], ['57.75', 'read', 'That\'s the area.']]],
        ['The circumference of a circle is 44 cm. Its area is', '154 cm²', '2πr = 44 gives r = 7.', [['616', 'calc', 'r is 7, not 14.']]],
        ['A sector is 77 cm² and the triangle in it is 49 cm². The minor segment is', '28 cm²', 'Cut the triangle off the slice and the segment is left.', [['126', 'idea', 'Cut the triangle off. Don\'t add it.']]],
        ['A wheel has a diameter of 70 cm. How many times does it turn to roll 220 m?', '100', 'One turn is {22|7} × 70 = 220 cm = 2.2 m.', [['1', 'calc', '220 m is 22000 cm. Use the same unit.'], ['50', 'calc', '70 cm is the diameter. One turn is πd.']]],
        ['An arc of a circle of radius 7 cm is 11 cm long. The angle at the centre is', '90', '{11|44} = {1|4} of 360°.', [['1/4', 'stop', 'Take that much of 360°.'], ['45', 'calc', 'The whole way round is 2πr = 44, not 22 × 4.']]],
        ['The areas of two circles are in the ratio 4 : 9. Their circumferences are in the ratio (type it like 1 : 5)', '2 : 3', 'Area goes with r², so the radii are in the ratio 2 : 3.', [['4:9', 'idea', 'Area goes with r², so take the roots.'], ['16:81', 'idea', 'Take the root. Don\'t square.']]],
        ['A sector has a radius of 5 cm and an arc of 8 cm. Its area is', '20 cm²', '{1|2} × 8 × 5.', [['40', 'stop', 'Halve it: {1|2} × arc × radius.'], ['18', 'read', 'That\'s the perimeter.']]],
        ['The area of a sector is {1|6} of its circle. Its angle is', '60', '{1|6} × 360° = 60°.', [['1/6', 'read', 'Take that much of 360°.']]],
        ['The perimeter of a quadrant of radius 14 cm is', '50', 'The arc is 22 cm, and the two radii add 28 cm.', [['22', 'stop', 'Add the two straight edges.'], ['36', 'calc', 'There are two straight edges.'], ['154', 'read', 'That\'s the area.']]],
        ['Two circles with the same centre have radii 7 cm and 14 cm. The area of the ring between them is', '462 cm²', '616 − 154 = 462.', [['154', 'idea', 'Square first, then subtract: 14² − 7².'], ['770', 'sign', 'Take the small circle away.'], ['22', 'idea', 'Subtract the areas, not the radii.']]],
        ['In 2 hours, the hour hand of a clock turns through', '60', 'It turns 30° each hour.', [['30', 'read', 'That\'s 1 hour.'], ['720', 'read', 'That\'s the minute hand.']]],
        ['The perimeter of a semicircle of radius 7 cm (with its diameter) is', '36', 'The curve is 22 cm and the diameter is 14 cm.', [['22', 'stop', 'Add the straight edge.'], ['29', 'calc', 'The straight edge is the diameter, 14.'], ['58', 'calc', 'It\'s only half of the circle.']]],
        ['A cow is tied to a corner of a square field, side 30 m, with a 14 m rope. The area it can graze is', '154 m²', 'The corner is 90°, so it is a quarter of a circle.', [['616', 'idea', 'The fence cuts it to a quarter of a circle.'], ['308', 'idea', 'A square\'s corner is a quarter turn, not a half.']]],
        ['A sector\'s radius is doubled and its angle stays the same. Its area becomes how many times as big?', '4', 'The area depends on r², so it becomes 4 times as big.', [['2', 'idea', 'The area has r², so it\'s 2 × 2.']]]
    ],
    written: [
        [2, 'Find the area of a sector of radius 12 cm and angle 60°. (Use π = 3.14)', ['**{60|360} × 3.14 × 12²**', '= 3.14 × 24 = **75.36 cm²**']],
        [2, 'An arc of a circle of radius 21 cm is 44 cm long. Find the angle it makes at the centre.', ['**{θ|360} × 2 × {22|7} × 21 = 44**', '{θ|360} × 132 = 44, so θ = **120°**']],
        [2, 'The minute hand of a clock is 10.5 cm long. Find the area it sweeps in 20 minutes.', ['It turns 20 × 6° = **120°**', 'Area = {1|3} × {22|7} × 10.5² = **115.5 cm²**']],
        [3, 'A chord of a circle of radius 6 cm makes 60° at the centre. Find the area of the minor segment. (Use π = 3.14 and √3 = 1.73)', ['Sector = {1|6} × 3.14 × 36 = **18.84 cm²**', 'Triangle is equilateral: {1.73|4} × 36 = **15.57 cm²**', 'Segment = 18.84 − 15.57 = **3.27 cm²**']],
        [3, 'The perimeter of a sector of radius 6 cm is 21 cm. Find its area.', ['Arc = 21 − 2 × 6 = **9 cm**', 'Area = **{1|2} × arc × radius**', '= {1|2} × 9 × 6 = **27 cm²**']],
        [3, 'A chord of a circle of radius 28 cm makes a right angle at the centre. Find the areas of the minor and major segments.', ['Sector = 616 cm² and triangle = {1|2} × 28² = **392 cm²**', 'Minor segment = 616 − 392 = **224 cm²**', 'Circle = 2464 cm², so the major segment = **2240 cm²**']],
        [4, 'Case study: A round pizza has a diameter of 42 cm. It is cut into 8 equal slices. (i) What is the angle of each slice? (ii) How long is the crust (the curved edge) of a slice? (iii) What is the area of a slice? (iv) What is the perimeter of a slice?', ['(i) 360° ÷ 8 = **45°**', '(ii) {1|8} × 2 × {22|7} × 21 = **16.5 cm**', '(iii) {1|8} × {22|7} × 21² = **173.25 cm²**', '(iv) 16.5 + 21 + 21 = **58.5 cm**']],
        [5, 'A horse is tied to a corner of a square field of side 20 m with a 7 m rope. Find the area it can graze. How much more can it graze with a 14 m rope? How much of the field is then left ungrazed?', ['The corner is **90°**, so it grazes a quarter of a circle.', '7 m rope: {1|4} × {22|7} × 7² = **38.5 m²**', '14 m rope: {1|4} × {22|7} × 14² = **154 m²**', 'Extra = 154 − 38.5 = **115.5 m²**', 'Ungrazed = 400 − 154 = **246 m²**']],
        [5, 'A car has two wipers that don\'t overlap. Each has a blade 42 cm long and sweeps through 100°. Find the total area they clean, and the distance the tip of one blade moves in one sweep.', ['Each wiper cleans a **sector** of radius 42 cm and angle 100°.', 'Area of one = {100|360} × {22|7} × 42² = **1540 cm²**', 'Total area = 2 × 1540 = **3080 cm²**', 'The tip moves along an arc: **{100|360} × 2 × {22|7} × 42**', '= **73.3 cm** (about)']]
    ],
    lesson: {
        steps: [
            {
                title: 'What fraction of the circle?',
                say: [
                    'A slice of pizza with an angle of 90° is a **quarter** of the pizza, because 90 is a quarter of 360. That is the only idea in this chapter: the fraction is always **{θ|360}**.',
                    'Open the slice and watch the area and the arc grow together.'
                ],
                see: { kind: 'sector', start: 90 },
                ask: ['A slice has an angle of 60°. What fraction of the circle is it?', '{1|6}', '60 out of 360.', '{60|360} = {1|6}.', [['6', 'idea', 'It\'s 1 piece of 6.'], ['1/60', 'idea', 'It\'s 60 out of 360.']]]
            },
            {
                title: 'Area and arc',
                say: ['Work out the **whole circle** first, then take the fraction. For the area, the whole is **πr²**. For the curved edge, the whole is **2πr**.'],
                see: { kind: 'worked', q: 'Find the area and the arc of a sector of radius 14 cm and angle 45°.', lines: [['Fraction = {45|360} = {1|8}', 'Always start here.'], ['Whole area = {22|7} × 14² = 616 cm²', 'πr².'], ['Sector = {1|8} × 616 = 77 cm²', 'Take one eighth.'], ['Whole circumference = 2 × {22|7} × 14 = 88 cm', '2πr.'], ['Arc = {1|8} × 88 = 11 cm', 'The same fraction again.']] },
                ask: ['A whole circle has an area of 120 cm². A sector of 30° has an area of', '10 cm²', '{30|360} = {1|12}', '120 ÷ 12 = 10.', [['4', 'calc', '120 isn\'t divided by 30. Take {30|360} of it.'], ['30', 'idea', 'Take {30|360} of 120.']]]
            },
            {
                title: 'Hands of a clock',
                say: ['A minute hand goes all the way round, 360°, in 60 minutes. That is **6° each minute**. An hour hand is much slower: 360° in 12 hours, so **30° each hour**.'],
                see: { kind: 'sort', groups: ['30°', '90°', '120°'], items: [['Minute hand, 5 minutes', 0, '5 × 6° = 30°.'], ['Minute hand, 15 minutes', 1, '15 × 6° = 90°.'], ['Hour hand, 1 hour', 0, 'One twelfth of a turn.'], ['Minute hand, 20 minutes', 2, '20 × 6° = 120°.'], ['Hour hand, 3 hours', 1, '3 × 30° = 90°.'], ['Hour hand, 4 hours', 2, '4 × 30° = 120°.']], done: 'Once you have the angle, it is an ordinary sector.' },
                ask: ['In 35 minutes, a minute hand turns through', '210', '6° for every minute.', '35 × 6 = 210.', [['175', 'calc', 'It\'s 6° a minute, not 5°.']]]
            },
            {
                title: 'Don\'t lose the straight sides',
                say: ['You want to put a ribbon all the way around a slice of pizza. It has to go along the crust **and** down both cut edges. So the perimeter is the **arc plus two radii**.'],
                see: { kind: 'worked', q: 'Find the perimeter of a sector of radius 21 cm and angle 120°.', lines: [['Arc = {120|360} × 2 × {22|7} × 21', 'The fraction is {1|3}.'], ['Arc = {1|3} × 132 = 44 cm', 'That is only the curved part.'], ['Two radii = 42 cm', 'The two straight edges.'], ['Perimeter = 44 + 42 = 86 cm', 'All the way around.']] },
                ask: ['A sector has a radius of 5 cm and an arc of 6 cm. Its perimeter is', '16', 'How many straight edges are there?', '6 + 5 + 5 = 16.', [['11', 'calc', 'There are two straight edges.'], ['15', 'read', 'That\'s the area.']]]
            },
            {
                title: 'The bit left over: a segment',
                say: [
                    'Draw a straight line across the end of the slice. It cuts the slice into a **triangle** and a thin curved piece. That curved piece is the **segment**.',
                    'So segment = sector − triangle. Slide the angle and watch both parts.'
                ],
                see: { kind: 'sector', segment: true, start: 90 },
                ask: ['A sector is 50 cm² and its triangle is 32 cm². The minor segment is', '18 cm²', 'Take the triangle away.', '50 − 32 = 18.', [['82', 'sign', 'Take the triangle away.']]]
            },
            {
                title: 'A segment from start to finish',
                say: ['The only new part is the area of the **triangle**. If the angle is **90°**, it is a right triangle. If it is **60°**, it is equilateral, because the two radii are equal.'],
                see: { kind: 'worked', q: 'Find the minor segment when r = 14 cm and the angle is 90°.', lines: [['Sector = {1|4} × {22|7} × 14² = 154 cm²', 'A quarter of 616.'], ['Triangle = {1|2} × 14 × 14 = 98 cm²', 'The two radii are its base and height.'], ['Segment = 154 − 98 = 56 cm²', 'Sector minus triangle.'], ['Major segment = 616 − 56 = 560 cm²', 'The rest of the circle.']] },
                ask: ['The angle at the centre is 60°, and the radius is 10 cm. The chord is', '10', 'What kind of triangle has two equal sides and 60° between them?', 'It is equilateral, so the chord is as long as the radius.', [['20', 'read', 'That\'s the diameter.']]]
            }
        ],
        recap: [
            'The fraction is always **{θ|360}**.',
            'Sector: fraction × **πr²**. Arc: fraction × **2πr**.',
            'Perimeter of a sector = **arc + 2r**.',
            'Segment = **sector − triangle**.',
            'Minute hand: **6° a minute**. Hour hand: **30° an hour**.',
            'Check: radius or diameter?'
        ]
    }
});
