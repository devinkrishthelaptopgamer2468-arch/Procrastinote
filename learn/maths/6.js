// Maths chapter 6: Triangles. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '6',
    notes: [
        { heading: 'Similar shapes' },
        { point: '**Similar** = same shape. Matching **angles are equal** and matching **sides are in the same ratio**. The sign is **~**.' },
        { point: '**Congruent** = same shape **and** size. Congruent shapes are always similar.' },
        { heading: 'Basic Proportionality Theorem (Thales)' },
        { point: 'If a line is **parallel to one side** of a triangle, it cuts the other two sides in the **same ratio**: if DE ∥ BC, then **{AD|DB} = {AE|EC}**.' },
        { point: '**Converse**: if {AD|DB} = {AE|EC}, then **DE ∥ BC**.' },
        { example: 'In triangle ABC, DE ∥ BC. AD = 4 cm, DB = 6 cm and AE = 5 cm. Find EC.', steps: ['{AD|DB} = {AE|EC} (Basic Proportionality Theorem)', '{4|6} = {5|EC}', 'EC = {5 × 6|4}'], answer: '7.5 cm' },
        { heading: 'Proving that triangles are similar' },
        { table: [['Rule', 'What you need'], ['**AA** (or AAA)', '**Two** pairs of equal angles'], ['**SSS**', 'All three pairs of sides in the **same ratio**'], ['**SAS**', 'Two pairs of sides in the same ratio, and the angle **between** them equal']] },
        { point: 'Then: matching sides, **perimeters, heights and medians** are all in the same ratio.' },
        { heading: 'Where to find equal angles' },
        { point: 'A **common** angle, **vertically opposite** angles, angles made by **parallel lines**, and **right angles**.' },
        { trap: 'The order of letters matters. ABC ~ PQR means A matches P, B matches Q and C matches R.' },
        { trap: 'If {AD|DB} = {2|3}, then {DE|BC} is {2|5}, not {2|3}. DE matches AD out of the whole of AB.' },
        { remember: 'Write the reason beside every line of a proof. The reasons carry marks.' }
    ],
    cards: [
        ['Similar triangles', 'Equal angles, and sides in the same ratio'],
        ['Congruent triangles', 'Same shape and same size'],
        ['Basic Proportionality Theorem', 'A line parallel to one side of a triangle cuts the other two sides in the same ratio'],
        ['Converse of the Basic Proportionality Theorem', 'If a line cuts two sides in the same ratio, it is parallel to the third side'],
        ['AA similarity', 'Two angles of one triangle equal two angles of the other'],
        ['SSS similarity', 'All three pairs of sides are in the same ratio'],
        ['SAS similarity', 'Two pairs of sides in the same ratio, with the angle between them equal'],
        ['ABC ~ PQR: which side matches BC?', 'QR'],
        ['Ratio of perimeters of similar triangles', 'The same as the ratio of their sides'],
        ['Line joining the midpoints of two sides', 'Parallel to the third side, and half as long'],
        ['Two shapes that are always similar', 'Any two circles, squares or equilateral triangles'],
        ['Another name for the Basic Proportionality Theorem', 'Thales theorem']
    ],
    questions: [
        ['In triangle ABC, DE ∥ BC. AD = 3 cm, DB = 5 cm and AE = 4.5 cm. EC is', '7.5', '{3|5} = {4.5|EC}, so EC = 7.5.', [['2.7', 'idea', 'Upside down: {AD|DB} = {AE|EC}.'], ['6.5', 'idea', 'The sides are in a ratio. You can\'t just add 2.']]],
        ['Two angles of a triangle are 50° and 60°. The third angle of any triangle similar to it is', '70', '180° − 50° − 60° = 70°, and similar triangles have equal angles.', [['60', 'read', 'That one is given. The three angles make 180°.'], ['110', 'stop', 'That\'s the two of them together. Take it from 180°.']]],
        ['ABC ~ PQR. AB = 6 cm, PQ = 9 cm and BC = 8 cm. QR is', '12', 'The scale is {9|6} = 1.5, and 8 × 1.5 = 12.', [['11', 'idea', 'Multiply by the scale. Don\'t add 3.'], ['16/3', 'idea', 'PQR is the bigger one, so multiply by {9|6}.'], ['6.75', 'idea', 'Match the sides: AB goes with PQ, and BC goes with QR.']]],
        ['In triangle ABC, DE ∥ BC. AD = x, DB = 6, AE = x + 3 and EC = 9. Then x is', '6', '9x = 6(x + 3), so 3x = 18.', [['9', 'read', 'That\'s AE.'], ['3', 'stop', '3x = 18, so divide by 3.']]],
        ['Any two equilateral triangles are similar, because every angle is how many degrees?', '60', 'Every angle in them is 60°.', [['90', 'idea', 'Three right angles would make 270°.']]],
        ['ABC ~ DEF. Angle A = 47° and angle E = 83°. Angle C is', '50', 'Angle B = angle E = 83°, so angle C = 180° − 47° − 83° = 50°.', [['47', 'read', 'That\'s angle A.'], ['83', 'read', 'That\'s angle B, which matches E.']]],
        ['The perimeters of two similar triangles are 30 cm and 45 cm. A side of the first is 8 cm. The matching side of the second is', '12', 'The scale is {45|30} = 1.5.', [['16/3', 'idea', 'The second one is bigger. Multiply by {45|30}.'], ['23', 'idea', 'Multiply by the scale. Don\'t add 15.']]],
        ['A 5 m pole has a 3 m shadow. At the same time, a tower has a 24 m shadow. The tower\'s height is', '40', '{5|3} = {h|24}, so h = 40.', [['14.4', 'idea', 'Upside down: the pole is taller than its shadow.'], ['26', 'idea', 'Use the ratio. Don\'t add 2.']]],
        ['ABC ~ DEF, with A = 40° and B = 75°. Angle F is', '65', 'F = C = 180° − 40° − 75° = 65°.', [['40', 'read', 'F matches C, the third letter.'], ['75', 'read', 'F matches C, the third letter.']]],
        ['A triangle has sides 3 cm, 4 cm and 6 cm. A similar one has a shortest side of 4.5 cm. Its longest side is', '9', 'The scale is 1.5, and 6 × 1.5 = 9.', [['7.5', 'idea', 'Multiply by the scale. Don\'t add 1.5.'], ['6', 'read', 'That\'s the one that matches 4, or the old one. The longest was 6.']]],
        ['D is on AB and E is on AC. AD = 2, DB = 4 and AE = 3. For DE ∥ BC, EC must be', '6', 'This is the converse of the Basic Proportionality Theorem.', [['1.5', 'idea', 'Upside down. {2|4} = {3|EC}.'], ['5', 'idea', 'It\'s a ratio. Don\'t add 2.']]],
        ['Two rhombuses have angles of 60° and 90°. Are they similar? Yes or no', 'no/nope/not similar', 'All rhombuses have four equal sides, but their angles can be different.', [['yes', 'idea', 'Equal sides aren\'t enough. The angles must match too.']]],
        ['In triangle ABC, DE ∥ BC and {AD|DB} = {2|3}. Then {DE|BC} is', '{2|5}', 'ADE ~ ABC, so {DE|BC} = {AD|AB} = {2|2 + 3}.', [['2/3', 'idea', 'BC goes with all of AB, which is 2 + 3.'], ['3/5', 'read', 'That\'s {DB|AB}.']]],
        ['In trapezium ABCD, AB ∥ DC, and the diagonals meet at O. OA = 3 cm, OC = 5 cm and OB = 4.5 cm. OD is', '7.5', '{OA|OC} = {OB|OD}, so OD = {5 × 4.5|3} = 7.5.', [['2.7', 'idea', 'Upside down: {OA|OC} = {OB|OD}.'], ['6.5', 'idea', 'It\'s a ratio. Don\'t add 2.']]],
        ['Two congruent triangles are also similar. Their sides are in the ratio 1 :', '1', 'Their angles are equal and their sides are in the ratio 1 : 1.', [['2', 'idea', 'Congruent means the same size.']]],
        ['The line joining the midpoints of two sides of a triangle is parallel to the third side, which is 14 cm. The line is', '7', 'The scale is {1|2}.', [['28', 'idea', 'The middle line is shorter.'], ['14', 'idea', 'It\'s parallel to BC, but not as long.']]],
        ['Two angles of one triangle equal two angles of another. Which rule makes them similar? (2 letters)', 'AA', 'The third angles must be equal too, since each triangle adds to 180°.', [['SAS', 'idea', 'That one needs sides.'], ['AAA', 'calc', 'Right idea. Two angles are enough, so it\'s called AA.']]],
        ['A right triangle has an angle of 30° and another has one of 45°. Are they similar? Yes or no', 'no/nope/not similar', 'One equal angle isn\'t enough. You need another pair.', [['yes', 'idea', 'The right angle isn\'t enough. The other angles are 60° and 45°.']]]
    ],
    written: [
        [2, 'State the Basic Proportionality Theorem and its converse.', ['If a line is drawn **parallel to one side** of a triangle to meet the other two sides, it divides those sides in the **same ratio**.', 'Converse: if a line divides two sides of a triangle in the **same ratio**, it is **parallel** to the third side.']],
        [2, 'S and T are on sides PQ and PR of triangle PQR. PS = 3.6 cm, SQ = 2.4 cm, PT = 4.5 cm and TR = 3 cm. Is ST ∥ QR?', ['{PS|SQ} = {3.6|2.4} = **1.5** and {PT|TR} = {4.5|3} = **1.5**', 'The ratios are equal, so **yes**, ST ∥ QR (converse of the Basic Proportionality Theorem).']],
        [2, 'ABC ~ PQR. AB = 8 cm and PQ = 12 cm. The perimeter of ABC is 26 cm. Find the perimeter of PQR.', ['Perimeters are in the same ratio as sides: **{8|12} = {26|P}**', 'P = **39 cm**']],
        [3, 'A person 1.5 m tall stands 6 m from the foot of a lamp post that is 4.5 m high. Find the length of their shadow.', ['The person and the lamp post are both vertical, and the two triangles share the angle at the tip of the shadow, so they are **similar (AA)**.', '**{s|1.5} = {s + 6|4.5}**', '3s = s + 6, so the shadow is **3 m** long.']],
        [3, 'In trapezium ABCD, AB ∥ DC, and the diagonals AC and BD meet at O. Show that {OA|OC} = {OB|OD}.', ['In triangles OAB and OCD, angle OAB = angle OCD (**alternate angles**, AB ∥ DC).', 'Angle AOB = angle COD (**vertically opposite**).', 'So OAB ~ OCD by **AA**, and matching sides give {OA|OC} = {OB|OD}.'], 'Based on a textbook question'],
        [3, 'D is on side BC of triangle ABC, and angle ADC = angle BAC. Prove that CA² = CB × CD. If CA = 12 cm and CB = 18 cm, find CD.', ['In triangles ADC and BAC: angle ADC = angle BAC (given) and **angle C is common**. So ADC ~ BAC (**AA**).', '**{CA|CB} = {CD|CA}**, so CA² = CB × CD', '144 = 18 × CD, so CD = **8 cm**']],
        [4, 'Case study: To find the height of a tree, a student puts a small mirror flat on the ground, 12 m from the tree, and steps back until they can see the top of the tree in it. Their eyes are 1.5 m above the ground and they are 2 m from the mirror. (i) Why are the two triangles similar? (ii) How tall is the tree? (iii) Another tree is also 12 m from the mirror, but 15 m tall. How far from the mirror should the student stand? (iv) What is the scale between the two triangles in part (ii)?', ['(i) Both have a **right angle**, and light leaves a mirror at the same angle as it arrives. So they are similar by **AA**.', '(ii) {h|12} = {1.5|2}, so h = **9 m**', '(iii) {d|1.5} = {12|15}, so d = **1.2 m**', '(iv) {12|2} = **6**']],
        [5, 'Prove that if a line is drawn parallel to one side of a triangle, it divides the other two sides in the same ratio.', ['In triangle ABC, **DE ∥ BC**. Join BE and CD. Draw EN perpendicular to AB, and DM perpendicular to AC.', 'Area ADE = {1|2} × AD × EN and area BDE = {1|2} × DB × EN, so **{area ADE|area BDE} = {AD|DB}**.', 'In the same way, with height DM, **{area ADE|area CDE} = {AE|EC}**.', 'Triangles BDE and CDE have the **same base DE** and lie **between the same parallels**, so their areas are equal.', 'So **{AD|DB} = {AE|EC}**.'], 'Based on a textbook question'],
        [5, 'ABC ~ PQR. CM and RN are medians, so M is the midpoint of AB and N is the midpoint of PQ. Prove that AMC ~ PNR and that {CM|RN} = {AB|PQ}.', ['ABC ~ PQR gives **{AB|PQ} = {AC|PR}** and **angle A = angle P**.', 'M and N are midpoints, so AB = 2AM and PQ = 2PN.', 'So **{AM|PN} = {AC|PR}**.', 'With angle A = angle P between these sides, AMC ~ PNR (**SAS**).', 'So {CM|RN} = {AC|PR} = **{AB|PQ}**.'], 'Based on a textbook question']
    ],
    lesson: {
        steps: [
            {
                title: 'Same shape, any size',
                say: [
                    'Zoom in on a photo and everything grows, but nobody\'s face changes shape. That is what **similar** means: every length is multiplied by the **same number**, and the **angles stay the same**.',
                    'Slide the scale and watch both.'
                ],
                see: { kind: 'similar', sides: [3, 4, 5] },
                ask: ['A 3, 4, 5 triangle is made 3 times bigger. Its longest side is now', '15', 'Multiply, don\'t add.', 'Every side is multiplied by 3.', [['8', 'idea', 'Multiply, don\'t add.'], ['25', 'calc', 'Multiply by 3, don\'t square.']]]
            },
            {
                title: 'A line across a triangle',
                say: [
                    'Draw a line DE across a triangle, **parallel** to the bottom. It cuts the left side into two pieces and the right side into two pieces.',
                    'Slide it up and down. The two ratios change, but they are **always equal to each other**. This is the **Basic Proportionality Theorem**. Now try tilting the line.'
                ],
                see: { kind: 'thales' },
                ask: ['In the theorem, DE must be what to BC?', 'parallel/parallel to bc', 'What broke it when you pressed Tilt?', 'The line can be at any height, but it has to be parallel.', [['perpendicular', 'idea', 'What broke it when you pressed Tilt?']]]
            },
            {
                title: 'Finding a missing piece',
                say: ['Put top over bottom on both sides, and make them equal. Then there is only one unknown left.'],
                see: { kind: 'worked', q: 'DE ∥ BC. AD = 2 cm, DB = 3 cm, AC = 10 cm. Find AE.', lines: [['{AD|DB} = {2|3}', 'The left side: top over bottom.'], ['{AE|EC} = {2|3}', 'The right side must have the same ratio.'], ['AC is 2 + 3 = 5 equal parts', 'AE is 2 of them and EC is 3.'], ['AE = {2|5} × 10 = 4 cm', 'So EC is 6 cm. Check: {4|6} = {2|3} ✓']] },
                ask: ['DE ∥ BC. AD = 5, DB = 10, AE = 4. EC is', '8', 'DB is twice AD.', 'So EC is twice AE: 8.', [['2', 'idea', 'DB is bigger than AD, so EC is bigger than AE.'], ['9', 'idea', 'Multiply, don\'t add 5.']]]
            },
            {
                title: 'Is it parallel?',
                say: ['The theorem runs backwards too. If the two ratios are **equal**, the line **must** be parallel. If they aren\'t, it isn\'t. You can test a line without measuring any angle.'],
                see: { kind: 'sort', groups: ['Parallel', 'Not parallel'], items: [['AD 2, DB 4, AE 3, EC 6', 0, 'Both ratios are {1|2}.'], ['AD 3, DB 5, AE 6, EC 9', 1, '{3|5} isn\'t {6|9}.'], ['AD 4, DB 4, AE 7, EC 7', 0, 'Both ratios are 1.'], ['AD 6, DB 9, AE 8, EC 12', 0, 'Both ratios are {2|3}.'], ['AD 1, DB 3, AE 2, EC 5', 1, '{1|3} isn\'t {2|5}.']], done: 'Equal ratios: parallel. This is the converse.' },
                ask: ['D and E are the midpoints of AB and AC, and BC = 10. DE is', '5', 'DE is parallel to BC, and the small triangle is half the size.', 'DE is parallel to BC and half as long.', [['10', 'idea', 'It\'s parallel to BC, but shorter.'], ['20', 'idea', 'The middle line is shorter.']]]
            },
            {
                title: 'How little do you need to check?',
                say: [
                    'To show two triangles are similar, you don\'t have to check three angles and three sides. **Two angles** are enough (AA). Or **three sides** in the same ratio (SSS). Or **two sides** in the same ratio with the angle **between** them equal (SAS).',
                    'Which rule fits each one?'
                ],
                see: { kind: 'sort', groups: ['AA', 'SSS', 'SAS'], items: [['Both have angles of 50° and 60°', 0, 'Two pairs of angles.'], ['Sides 2, 3, 4 and 6, 9, 12', 1, 'Every side is 3 times as long.'], ['Sides 4 and 6 around 40°, and 6 and 9 around 40°', 2, 'Both sides are 1.5 times as long, and the angle is between them.'], ['Both share one angle, and both have a right angle', 0, 'That is two pairs of angles.'], ['Sides 5, 5, 8 and 10, 10, 16', 1, 'Every side is doubled.']], done: 'AA is the one you will use most.' },
                ask: ['For SAS, the equal angle must be where: between the two sides or opposite one?', 'between/between them/between the sides/between the two sides/between two sides', 'Where must the angle be for SAS?', 'SAS needs the angle between the two sides. Otherwise the shape can change.', [['opposite', 'idea', 'Then the shape can still change.']]]
            },
            {
                title: 'Measuring with shadows',
                say: ['The Sun is so far away that its rays reach a pole and a tower at the **same angle**. Both stand upright. So the pole with its shadow and the tower with its shadow are **similar by AA**, and you can measure a tower without climbing it.'],
                see: { kind: 'worked', q: 'A 2 m stick has a 1.5 m shadow. A tree has a 9 m shadow. How tall is the tree?', lines: [['Same Sun angle, both have a right angle', 'So the triangles are similar by AA.'], ['{h|2} = {9|1.5}', 'Height matches height, and shadow matches shadow.'], ['{h|2} = 6', 'The tree\'s shadow is 6 times as long.'], ['h = 12 m', 'So the tree is 6 times as tall.']] },
                ask: ['A 1 m stick has a 2 m shadow. A wall has an 8 m shadow. The wall is', '4', 'The shadow is twice the height.', 'Half of 8 is 4.', [['16', 'idea', 'The stick is shorter than its shadow, so the wall is too.'], ['7', 'idea', 'Use the ratio. Don\'t take away 1.']]]
            },
            {
                title: 'Writing it as a proof',
                say: ['A proof is just a list of facts with their **reasons**. Look for equal angles first: parallel lines, crossing lines, shared angles, right angles. Two pairs and you are done.'],
                see: { kind: 'worked', q: 'PQ ∥ RS, and PS and QR cross at O. Prove that POQ ~ SOR.', start: 'Where can you see equal angles?', lines: [['Angle P = angle S', 'Alternate angles, because PQ ∥ RS.'], ['Angle Q = angle R', 'Alternate angles again.'], ['Angle POQ = angle SOR', 'Vertically opposite. (You only need two pairs, but it is nice to see all three.)'], ['So POQ ~ SOR (AA)', 'P matches S, O matches O, and Q matches R. Keep that order.']] },
                ask: ['ABC ~ XYZ. Which side of XYZ matches BC?', 'YZ/zy', 'Match the letters by their places.', 'AB is 1st and 2nd, like XY. BC is 2nd and 3rd, like YZ.', [['XY', 'read', 'B is the 2nd letter and C is the 3rd.'], ['XZ', 'read', 'B is the 2nd letter and C is the 3rd.']]]
            }
        ],
        recap: [
            'Similar: **equal angles** and **sides in the same ratio**.',
            'DE ∥ BC gives **{AD|DB} = {AE|EC}**, and it works backwards too.',
            'Rules: **AA**, **SSS**, **SAS** (with the angle between).',
            'Perimeters, heights and medians follow the **same ratio** as the sides.',
            'Keep the letters in **matching order**.',
            'Every line of a proof needs its **reason**.'
        ]
    }
});
