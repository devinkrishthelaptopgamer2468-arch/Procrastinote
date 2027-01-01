// Maths chapter 8: Introduction to Trigonometry. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '8',
    notes: [
        { heading: 'The six ratios' },
        { point: 'In a **right triangle**, for an acute angle θ: **sin θ = {opposite|hypotenuse}**, **cos θ = {adjacent|hypotenuse}**, **tan θ = {opposite|adjacent}**.' },
        { point: 'The upside-down ones: **cosec θ = {1|sin θ}**, **sec θ = {1|cos θ}**, **cot θ = {1|tan θ}**.' },
        { point: 'Also **tan θ = {sin θ|cos θ}** and **cot θ = {cos θ|sin θ}**.' },
        { heading: 'Values to know by heart' },
        { table: [['Angle', '0°', '30°', '45°', '60°', '90°'], ['sin', '**0**', '**{1|2}**', '**{1|√2}**', '**{√3|2}**', '**1**'], ['cos', '**1**', '**{√3|2}**', '**{1|√2}**', '**{1|2}**', '**0**'], ['tan', '**0**', '**{1|√3}**', '**1**', '**√3**', '**not defined**']] },
        { heading: 'The three identities' },
        { point: '**sin² θ + cos² θ = 1**' },
        { point: '**1 + tan² θ = sec² θ**, so sec² θ − tan² θ = 1' },
        { point: '**1 + cot² θ = cosec² θ**, so cosec² θ − cot² θ = 1' },
        { example: 'If sin A = {5|13}, find cos A and tan A.', steps: ['Draw a right triangle: opposite 5, hypotenuse 13.', 'Adjacent = √(13² − 5²) = √(144) = 12'], answer: 'cos A = {12|13} and tan A = {5|12}' },
        { heading: 'Proving an identity' },
        { point: 'Start with the **harder side**. Stuck? Change everything to **sin and cos**.' },
        { point: 'Two fractions: make one with a **common denominator**. For 1 ± sin θ, multiply the top and bottom by its partner (1 − sin θ goes with 1 + sin θ).' },
        { trap: 'sin² θ means (sin θ)². And sin θ isn\'t "sin times θ".' },
        { trap: 'sin θ and cos θ can never be more than 1, because the hypotenuse is the longest side.' },
        { remember: 'sin goes up: 0, {1|2}, {1|√2}, {√3|2}, 1. cos is the same list backwards. tan is sin ÷ cos.' }
    ],
    cards: [
        ['sin θ', '{opposite|hypotenuse}'],
        ['cos θ', '{adjacent|hypotenuse}'],
        ['tan θ', '{opposite|adjacent}, or {sin θ|cos θ}'],
        ['cosec θ', '{1|sin θ}'],
        ['sec θ', '{1|cos θ}'],
        ['cot θ', '{1|tan θ}, or {cos θ|sin θ}'],
        ['sin 30° and cos 60°', '{1|2}'],
        ['sin 60° and cos 30°', '{√3|2}'],
        ['sin 45° and cos 45°', '{1|√2}'],
        ['tan 30°, tan 45°, tan 60°', '{1|√3}, 1, √3'],
        ['tan 90°', 'Not defined, because cos 90° = 0'],
        ['sin² θ + cos² θ', '1'],
        ['sec² θ − tan² θ', '1'],
        ['cosec² θ − cot² θ', '1']
    ],
    questions: [
        ['Triangle ABC is right-angled at B. AB = 8 cm, BC = 15 cm and AC = 17 cm. sin A is', '{15|17}', 'BC is opposite A, and AC is the hypotenuse.', [['8/17', 'idea', 'That\'s cos A. Opposite A is BC.'], ['15/8', 'idea', 'That\'s tan A. sin needs the hypotenuse below.']]],
        ['sec θ is the reciprocal of which ratio of θ?', 'cos/cosine/cos theta', 'sec θ = {1|cos θ}.', [['sin', 'idea', 'That\'s cosec. The S of sec doesn\'t go with sin.'], ['tan', 'idea', 'That\'s cot.']]],
        ['The value of sin 30° + cos 60° is', '1', '{1|2} + {1|2} = 1.', [['√3', 'idea', 'cos 60° is {1|2}, not {√3|2}.'], ['1/2', 'stop', 'That\'s only one of them.']]],
        ['If tan θ = {8|15}, then sin θ is', '{8|17}', 'The hypotenuse is √(64 + 225) = 17.', [['15/17', 'idea', 'That\'s cos θ.'], ['8/23', 'idea', 'The hypotenuse is √(64 + 225), not 8 + 15.'], ['17/8', 'idea', 'Upside down.']]],
        ['7 cosec² θ − 7 cot² θ is equal to', '7', 'Take out 7: 7(cosec² θ − cot² θ) = 7 × 1.', [['0', 'idea', 'cosec² θ − cot² θ is 1, not 0.'], ['14', 'calc', 'Take out 7 first.'], ['1', 'stop', 'Multiply by the 7.']]],
        ['The value of tan² 60° + 2 sin² 45° is', '4', '3 + 2 × {1|2} = 4.', [['3', 'stop', 'Add 2 sin² 45°.'], ['3+√2', 'calc', 'Square sin 45° first: {1|2}.'], ['5', 'calc', '2 × sin² 45° is 2 × {1|2}.']]],
        ['If √3 tan θ = 1 and θ is acute, then θ is', '30', 'tan θ = {1|√3}.', [['60', 'idea', 'tan 60° is √3. Here tan θ is {1|√3}.']]],
        ['(1 − sin² θ) sec² θ is equal to', '1', '1 − sin² θ = cos² θ, and cos² θ × sec² θ = 1.', [['0', 'idea', '1 − sin² θ is cos² θ. What is that times sec² θ?']]],
        ['If sec θ + tan θ = 4, then sec θ − tan θ is', '{1|4}', 'They multiply to sec² θ − tan² θ = 1.', [['4', 'idea', 'They multiply to 1.'], ['−4', 'idea', 'They multiply to 1. They aren\'t opposites.']]],
        ['If sin θ = cos θ and θ is acute, then θ is', '45', 'Then tan θ = 1.'],
        ['If cos A = {4|5}, then tan A is', '{3|4}', 'The sides are 3, 4, 5, with 3 opposite A.', [['4/3', 'idea', 'Upside down. cos gives you adjacent 4, so opposite is 3.'], ['3/5', 'idea', 'That\'s sin A.']]],
        ['For which angle from 0° to 90° is tan θ not defined?', '90', 'tan 90° would be {1|0}, and you can\'t divide by 0.', [['0', 'idea', 'tan 0° is 0, which is fine. When is the bottom, cos θ, 0?'], ['45', 'idea', 'tan 45° is 1.']]],
        ['If 3 tan θ = 2, then {3 sin θ + cos θ|6 sin θ − cos θ} is', '1', 'Divide the top and bottom by cos θ: {3 tan θ + 1|6 tan θ − 1} = {2 + 1|4 − 1}.', [['3', 'stop', 'That\'s the top, and the bottom is 3 too.'], ['3/5', 'sign', 'The bottom has a minus: 4 − 1.']]],
        ['As θ goes from 0° to 90°, does cos θ get bigger or smaller?', 'smaller/gets smaller/shrinks', 'cos 0° = 1 and cos 90° = 0.', [['bigger', 'idea', 'That\'s sin θ. cos 0° = 1 and cos 90° = 0.']]],
        ['{cos² θ|1 − sin θ} is equal to', '1 + sin θ', 'cos² θ = 1 − sin² θ = (1 − sin θ)(1 + sin θ).', [['1−sinθ', 'idea', 'That\'s what cancels. The other one is left.'], ['cosθ', 'idea', 'You can\'t cancel like that. Split the top: 1 − sin² θ.']]],
        ['If sin (A + B) = 1 and sin (A − B) = {1|2}, with A and B acute, then B is', '30', 'A + B = 90° and A − B = 30°, so A = 60° and B = 30°.', [['60', 'read', 'That\'s A.'], ['90', 'stop', 'That\'s A + B.']]],
        ['The two short sides of a right triangle are equal. The tangent of its acute angle is', '1', 'Opposite and adjacent are equal, so tan is 1 and the angle is 45°.', [['√2', 'idea', 'That\'s the hypotenuse, if each side is 1.'], ['1/√2', 'idea', 'That\'s sin.']]],
        ['tan 45° + sin² 20° + cos² 20° is', '2', 'tan 45° = 1, and sin² θ + cos² θ = 1 for every angle.', [['1', 'stop', 'Both tan 45° and sin² 20° + cos² 20° are 1. Add them.']]]
    ],
    written: [
        [2, 'Evaluate 2 sin 30° + 3 tan 45° − 4 cos² 30°.', ['= 2 × {1|2} + 3 × 1 − **4 × {3|4}**', '= 1 + 3 − 3 = **1**']],
        [2, 'If cos θ = {7|25}, find sin θ and tan θ.', ['Opposite side = √(25² − 7²) = **24**', '**sin θ = {24|25}** and **tan θ = {24|7}**']],
        [2, 'If cos (A + B) = 0 and tan (A − B) = {1|√3}, with A and B acute, find A and B.', ['**A + B = 90°** and **A − B = 30°**', 'A = **60°** and B = **30°**']],
        [3, 'Evaluate {4 sin² 60° + tan² 45°|cosec² 30° − cot² 45°}.', ['Top: 4 × {3|4} + 1 = **4**', 'Bottom: 2² − 1 = **3**', 'Answer: **{4|3}**']],
        [3, 'Triangle PQR is right-angled at Q. PQ = 7 cm and PR + QR = 49 cm. Find sin P, cos P and tan P.', ['PR² − QR² = 49, so (PR − QR) × 49 = 49 and **PR − QR = 1**', 'PR = **25 cm** and QR = **24 cm**', 'sin P = **{24|25}**, cos P = **{7|25}**, tan P = **{24|7}**']],
        [3, 'Prove that (1 + cot² θ)(1 − cos θ)(1 + cos θ) = 1.', ['(1 − cos θ)(1 + cos θ) = 1 − cos² θ = **sin² θ**', '1 + cot² θ = **cosec² θ**', 'cosec² θ × sin² θ = **1**, as needed.']],
        [3, 'Prove that {cos θ|1 + sin θ} + {1 + sin θ|cos θ} = 2 sec θ.', ['Common denominator: **{cos² θ + (1 + sin θ)²|(1 + sin θ) cos θ}**', 'Top = cos² θ + 1 + 2 sin θ + sin² θ = **2 + 2 sin θ**', '= {2(1 + sin θ)|(1 + sin θ) cos θ} = {2|cos θ} = **2 sec θ**'], 'Based on a textbook question'],
        [4, 'Case study: A ramp for wheelchairs is 13 m long and rises 5 m. It makes an angle θ with the ground. (i) How much ground does it cover? (ii) Find sin θ and tan θ. (iii) Check that sin² θ + cos² θ = 1 for this ramp. (iv) Another ramp has tan θ = {1|√3}. What angle does it make?', ['(i) √(13² − 5²) = **12 m**', '(ii) sin θ = **{5|13}** and tan θ = **{5|12}**', '(iii) {25|169} + {144|169} = {169|169} = **1**', '(iv) **30°**']],
        [5, 'Prove that (sin θ + cosec θ)² + (cos θ + sec θ)² = 7 + tan² θ + cot² θ.', ['First square: **sin² θ + cosec² θ + 2**, since sin θ × cosec θ = 1.', 'Second square: **cos² θ + sec² θ + 2**', 'Add: (sin² θ + cos² θ) + 4 + cosec² θ + sec² θ = **5 + cosec² θ + sec² θ**', 'Use **cosec² θ = 1 + cot² θ** and **sec² θ = 1 + tan² θ**.', '= 5 + 1 + cot² θ + 1 + tan² θ = **7 + tan² θ + cot² θ**'], 'Based on a textbook question'],
        [5, 'Prove that {tan θ|1 − cot θ} + {cot θ|1 − tan θ} = 1 + sec θ cosec θ.', ['Write t for tan θ, so **cot θ = {1|t}**. The first part is {t|1 − {1|t}} = **{t²|t − 1}**.', 'The second part is {1|t(1 − t)} = **−{1|t(t − 1)}**.', 'Together: {t³ − 1|t(t − 1)} = **{t² + t + 1|t}**', '= **1 + tan θ + cot θ**', 'tan θ + cot θ = {sin² θ + cos² θ|sin θ cos θ} = **sec θ cosec θ**, which finishes the proof.'], 'Based on a textbook question']
    ],
    lesson: {
        steps: [
            {
                title: 'The sides get their names from the angle',
                say: [
                    'Stand at the angle θ in a right triangle. The side straight across from you is the **opposite**. The one beside you is the **adjacent**. The longest one, across from the right angle, is the **hypotenuse**.',
                    'Open the angle and watch which side grows.'
                ],
                see: { kind: 'ratios', start: 30 },
                ask: ['You move to the other acute angle. The old opposite side is now the', 'adjacent/adjacent side', 'The names depend on where you stand.', 'What was across from you is now beside you. The hypotenuse stays the same.', [['hypotenuse', 'idea', 'The hypotenuse never moves.']]]
            },
            {
                title: 'Three fractions',
                say: [
                    '**sin** = opposite ÷ hypotenuse. **cos** = adjacent ÷ hypotenuse. **tan** = opposite ÷ adjacent. People remember it as **SOH CAH TOA**.',
                    'Look at the picture again: which bar can go past 1?'
                ],
                see: { kind: 'ratios', start: 50 },
                ask: ['A right triangle has opposite 3, adjacent 4 and hypotenuse 5. tan θ is', '{3|4}', 'TOA: tan is opposite over adjacent.', '3 over 4.', [['4/3', 'idea', 'Upside down.'], ['3/5', 'idea', 'That\'s sin θ.'], ['4/5', 'idea', 'That\'s cos θ.']]]
            },
            {
                title: 'Why size doesn\'t matter',
                say: ['Make a triangle twice as big. Every side doubles, so when you **divide** two of them, the 2s cancel. That is why sin 30° is the same in a tiny triangle and in a huge one. It depends only on the **angle**.'],
                see: { kind: 'similar', sides: [3, 4, 5] },
                ask: ['In a triangle, sin θ = 0.6. All its sides are made 10 times longer. Now sin θ is', '0.6', 'Did the angle change?', 'The angle is the same, so sin θ is the same.', [['6', 'idea', 'Both sides of the fraction grow, so it stays the same.'], ['0.06', 'idea', 'Both sides of the fraction grow, so it stays the same.']]]
            },
            {
                title: 'Where do the special values come from?',
                say: ['You don\'t have to believe the table. Cut an **equilateral triangle** in half and you can read off sin 30°, sin 60° and all the rest.'],
                see: { kind: 'worked', q: 'Find sin 30° and sin 60° from a triangle with every side 2.', start: 'Cut it down the middle. What are the angles now?', lines: [['The angles are now 30°, 60° and 90°', 'The top angle of 60° was cut in half.'], ['The base is 1 and the hypotenuse is 2', 'The bottom side was cut in half too.'], ['Height = √(2² − 1²) = √3', 'Pythagoras.'], ['sin 30° = {1|2}', 'Across from 30° is the short base, 1.'], ['sin 60° = {√3|2}', 'Across from 60° is the height, √3.']] },
                ask: ['From the same triangle, tan 60° is', '√3', 'Opposite is √3 and adjacent is 1.', '√3 ÷ 1 = √3.', [['1/√3', 'idea', 'That\'s tan 30°.']]]
            },
            {
                title: 'One ratio gives you all of them',
                say: ['If you know just **one** ratio, you know two sides. **Pythagoras** gives you the third, and then you have everything. Always draw the triangle.'],
                see: { kind: 'worked', q: 'tan θ = {5|12}. Find sin θ and cos θ.', lines: [['Opposite 5, adjacent 12', 'tan is opposite over adjacent.'], ['Hypotenuse = √(25 + 144) = 13', '√(169) = 13.'], ['sin θ = {5|13}', 'Opposite over hypotenuse.'], ['cos θ = {12|13}', 'Adjacent over hypotenuse.']] },
                ask: ['If sin θ = {3|5}, then cos θ is', '{4|5}', 'The third side is √(25 − 9).', 'The third side is 4, so cos θ = {4|5}.', [['3/4', 'idea', 'That\'s tan θ.'], ['5/4', 'idea', 'Upside down.']]]
            },
            {
                title: 'The identity that never breaks',
                say: [
                    'Watch the bar: one part is sin² θ and the other is cos² θ. Slide the angle. One shrinks exactly as much as the other grows, so together they are **always 1**.',
                    'It is just Pythagoras: opposite² + adjacent² = hypotenuse², divided by hypotenuse².'
                ],
                see: { kind: 'ratios', squares: true, start: 40 },
                ask: ['sin² 23° + cos² 23° is', '1', 'Does it depend on the angle?', 'It is 1 for every angle.', [['23', 'idea', 'The angle doesn\'t matter.'], ['46', 'idea', 'The angle doesn\'t matter.']]]
            },
            {
                title: 'Two more, for free',
                say: ['Take sin² θ + cos² θ = 1 and divide everything by cos² θ. A new identity falls out. Divide by sin² θ instead, and you get the third one. So you only need to remember **one**.'],
                see: { kind: 'worked', q: 'Turn sin² θ + cos² θ = 1 into the identity with tan and sec.', lines: [['{sin² θ|cos² θ} + {cos² θ|cos² θ} = {1|cos² θ}', 'Divide every part by cos² θ.'], ['tan² θ + 1 = {1|cos² θ}', 'sin over cos is tan.'], ['tan² θ + 1 = sec² θ', 'And 1 over cos is sec.']] },
                ask: ['sec² θ − tan² θ is always', '1', 'Move tan² θ across in tan² θ + 1 = sec² θ.', 'sec² θ − tan² θ = 1.', [['0', 'idea', 'Look at tan² θ + 1 = sec² θ.'], ['−1', 'sign', 'sec² θ is the bigger one.']]]
            },
            {
                title: 'Proving things',
                say: ['Start with the **messier side** and make it look like the other one. If you don\'t know what to do, write everything in **sin and cos**. It almost always opens up.'],
                see: { kind: 'worked', q: 'Prove that (sec θ + tan θ)(1 − sin θ) = cos θ.', lines: [['= ({1|cos θ} + {sin θ|cos θ})(1 − sin θ)', 'Change to sin and cos.'], ['= {(1 + sin θ)(1 − sin θ)|cos θ}', 'Same denominator, so add the tops.'], ['= {1 − sin² θ|cos θ}', '(a + b)(a − b) = a² − b².'], ['= {cos² θ|cos θ}', 'The first identity again.'], ['= cos θ ✓', 'One cos θ cancels. That is the right side.']] },
                ask: ['Write tan θ with sin θ and cos θ.', '{sin θ|cos θ}', 'Which one goes on top: opposite or adjacent?', 'Changing everything to sin and cos like this is a good first move in most proofs.', [['cosθ/sinθ', 'idea', 'That\'s cot θ.']]]
            }
        ],
        recap: [
            '**SOH CAH TOA**. The names of the sides depend on the angle.',
            'Ratios depend on the **angle**, not on the size of the triangle.',
            'One ratio + **Pythagoras** = all the ratios.',
            '**sin² θ + cos² θ = 1**. Divide it to get the other two.',
            'sin and cos are never more than **1**.',
            'Proofs: start with the messy side and change to **sin and cos**.'
        ]
    }
});
