// Maths chapter 9: Some Applications of Trigonometry. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '9',
    notes: [
        { heading: 'The words' },
        { point: '**Line of sight**: the line from your eye to the thing you are looking at.' },
        { point: '**Angle of elevation**: looking **up**, the angle between the **horizontal** and the line of sight.' },
        { point: '**Angle of depression**: looking **down**, the angle between the **horizontal** and the line of sight.' },
        { point: 'The angle of depression from A to B **equals** the angle of elevation from B to A (alternate angles).' },
        { heading: 'How to solve any of them' },
        { point: '1. **Draw** it and mark the right angle. 2. Name the unknown. 3. Pick the ratio. 4. Solve, and write the **unit**.' },
        { table: [['You have, or want', 'Use'], ['Height and distance along the ground', '**tan**'], ['Height and a ladder, wire or string', '**sin**'], ['Distance along the ground and a ladder, wire or string', '**cos**']] },
        { example: 'From a point 24 m from the foot of a tower, the angle of elevation of its top is 30°. Find its height.', steps: ['Height and ground distance, so use tan.', 'tan 30° = {h|24}', 'h = {24|√3} = {24√3|3}'], answer: '8√3 m' },
        { heading: 'Two triangles' },
        { point: 'If the angle changes, or there are two things to look at, write **one equation for each triangle** and join them through the side they **share**.' },
        { point: '{a|√3} = {a√3|3}. Keep √3 to the end, and use √3 = 1.732 only if the question says so.' },
        { trap: 'The angle of depression is measured from the horizontal, not from the wall or tower.' },
        { trap: 'If the observer is 1.5 m tall, the triangle starts at their eyes. Add 1.5 m at the end.' },
        { remember: 'Closer means a bigger angle. If your closer point has the smaller angle, check the drawing.' }
    ],
    cards: [
        ['Line of sight', 'The line from the eye to the object'],
        ['Angle of elevation', 'The angle above the horizontal when you look up'],
        ['Angle of depression', 'The angle below the horizontal when you look down'],
        ['Elevation from the ground and depression from the top', 'They are equal (alternate angles)'],
        ['Ratio for height and ground distance', 'tan'],
        ['Ratio for height and a ladder', 'sin'],
        ['Ratio for ground distance and a ladder', 'cos'],
        ['Shadow as long as the object', 'The Sun\'s elevation is 45°'],
        ['When the Sun gets lower', 'The shadow gets longer'],
        ['{a|√3} without a root below', '{a√3|3}'],
        ['Observer with a height', 'Work from eye level, then add the eye height'],
        ['Walking towards a tower', 'The angle of elevation gets bigger']
    ],
    questions: [
        ['Is the angle of elevation measured from the horizontal or the vertical?', 'horizontal', 'You start by looking straight ahead, then raise your eyes.', [['vertical', 'idea', 'You start by looking straight ahead.']]],
        ['From a point 20 m from the foot of a tower, the angle of elevation of the top is 45°. The tower is', '20', 'tan 45° = 1, so the height equals the distance.', [['20√3', 'idea', 'That\'s for 60°. tan 45° is 1.']]],
        ['A 12 m pole has a shadow 4√3 m long. The Sun\'s elevation is', '60', 'tan θ = {12|4√3} = √3.', [['30', 'idea', 'tan 30° is {1|√3}. Here it\'s {12|4√3} = √3.'], ['45', 'calc', 'The height and the shadow aren\'t equal.']]],
        ['A kite is on a straight string 80 m long, which makes 30° with the ground. The kite\'s height is', '40', 'sin 30° = {h|80}, so h = 40.', [['40√3', 'idea', 'That\'s with cos. The height is opposite, so use sin.'], ['80/√3', 'idea', '80 is the string, the hypotenuse, so use sin and not tan.'], ['160', 'idea', 'The kite can\'t be higher than its string is long.']]],
        ['From the top of a 60 m cliff, the angle of depression of a boat is 30°. The boat is this far from the foot of the cliff:', '60√3', 'tan 30° = {60|d}, so d = 60√3.', [['20√3', 'idea', 'Upside down. A low angle means the boat is far away.'], ['120', 'idea', 'That\'s the line of sight. You need the distance along the sea.']]],
        ['A 10 m ladder makes 60° with the ground. It reaches up the wall', '5√3', 'sin 60° = {h|10}, so h = 10 × {√3|2}.', [['5', 'idea', 'That\'s how far the foot is from the wall. Use sin for the height.'], ['10√3', 'idea', 'The ladder is the hypotenuse, so it\'s sin and not tan.']]],
        ['A tower\'s shadow is exactly as long as the tower. The Sun\'s elevation is', '45', 'tan θ = 1.'],
        ['A 12 m ladder makes 60° with the wall. It reaches up the wall', '6', 'The angle is with the wall, so the height is adjacent: 12 × cos 60° = 6.', [['6√3', 'read', 'The angle is with the wall, not the ground. The height is next to it, so use cos.']]],
        ['As you walk towards a tower, does the angle of elevation of its top get bigger or smaller?', 'bigger/gets bigger/larger/increases/grows', 'The height is fixed but the distance shrinks, so tan θ grows.', [['smaller', 'idea', 'Think of looking up at it from right beneath.']]],
        ['The Sun\'s elevation changes from 60° to 30°. A pole\'s shadow becomes how many times as long?', '3', 'A lower Sun makes longer shadows. Here it becomes 3 times as long.', [['√3', 'calc', 'It goes from {h|√3} to √3h. Divide them.'], ['1/3', 'idea', 'A lower Sun makes longer shadows.'], ['2', 'idea', 'Half the angle isn\'t double the shadow. Use tan.']]],
        ['From a point 18 m from the foot of a tower, the angle of elevation is 30°. The height is', '6√3', '{18|√3} = {18√3|3} = 6√3.', [['18√3', 'idea', 'tan 30° is {1|√3}. That\'s for 60°.'], ['9', 'idea', 'That\'s with sin. 18 m is next to the angle, so use tan.'], ['9√3', 'idea', 'That\'s with cos. Use tan.']]],
        ['A person\'s eyes are 1.6 m above the ground. They stand 20 m from a building, and the elevation of its top is 45°. The building is', '21.6', '20 m above eye level, plus 1.6 m.', [['20', 'stop', 'Add the height of their eyes.'], ['18.4', 'sign', 'The eyes are above the ground, so add.']]],
        ['From the top of a 50 m tower, the angle of depression of a car is 45°. The car is this far from the foot of the tower:', '50', 'tan 45° = 1.'],
        ['The top of a slide is 3 m high. The slide makes 30° with the ground. Its length is', '6', 'sin 30° = {3|l}, so l = 6.', [['1.5', 'idea', 'The slide is longer than it is high. 3 = l × sin 30°.'], ['3√3', 'idea', 'That\'s the distance along the ground. The slide is the hypotenuse.'], ['2√3', 'idea', 'That\'s with cos. 3 m is opposite, so use sin.']]],
        ['A tree breaks 4 m above the ground. Its top bends over and touches the ground at 30°. How tall was the tree?', '12', 'The broken part is {4|sin 30°} = 8 m, and 4 + 8 = 12.', [['8', 'stop', 'That\'s only the broken part. Add the 4 m still standing.'], ['4√3', 'read', 'That\'s how far away the top touches the ground.']]],
        ['A tower is 30√3 m high. From a point 30 m from its foot, the elevation of the top is', '60', 'tan θ = {30√3|30} = √3.', [['30', 'idea', 'tan 30° is {1|√3}. Here it\'s √3.']]],
        ['The angle of elevation of B from A is 35°. The angle of depression of A from B is', '35', 'They are alternate angles between two horizontal lines.', [['55', 'idea', 'Both are measured from a horizontal, and those are parallel.'], ['145', 'idea', 'They\'re alternate angles.']]],
        ['A 10 m tower has a shadow of 10√3 m. The Sun\'s elevation is', '30', 'tan θ = {10|10√3} = {1|√3}, so the elevation is 30°, not 60°.', [['60', 'idea', 'tan θ = {10|10√3}, not the other way up.']]]
    ],
    written: [
        [2, 'A 9 m pole is held up by a wire from its top to the ground. The wire makes 60° with the ground. Find its length.', ['**sin 60° = {9|l}**', 'l = {18|√3} = **6√3 m**']],
        [2, 'From the top of a 45 m building, the angle of depression of a parked car is 30°. How far is the car from the building?', ['The elevation from the car is also 30°: **tan 30° = {45|d}**', 'd = **45√3 m**']],
        [3, 'You walk 40 m straight towards a tower, and the angle of elevation of its top changes from 30° to 60°. Find the height of the tower.', ['Let the height be h and the remaining distance x. tan 60° = {h|x}, so **h = √3x**.', 'tan 30° = {h|x + 40}, so **√3h = x + 40**', '3x = x + 40, so x = 20 and h = **20√3 m**']],
        [3, 'A flagstaff stands on top of an 18 m building. From a point on the ground, the angles of elevation of the bottom and top of the flagstaff are 30° and 45°. Find the length of the flagstaff. (Use √3 = 1.732)', ['Distance to the building: tan 30° = {18|d}, so **d = 18√3 m**', 'tan 45° = 1, so the total height is also **18√3 m**', 'Flagstaff = 18√3 − 18 = 18 × 0.732 = **13.18 m** (about)']],
        [3, 'A tree breaks in a storm. Its top bends over and touches the ground 9 m from the foot, making 30° with the ground. How tall was the tree?', ['Part still standing: 9 × tan 30° = **3√3 m**', 'Broken part: {9|cos 30°} = {18|√3} = **6√3 m**', 'Height = **9√3 m**']],
        [4, 'Case study: A drone hovers 30√3 m above a point C on the ground. Two friends stand on opposite sides of C, in line with it. From A its angle of elevation is 60°, and from B it is 30°. (i) How far is A from C? (ii) How far is B from C? (iii) How far apart are the friends? (iv) How far is A from the drone?', ['(i) tan 60° = {30√3|AC}, so AC = **30 m**', '(ii) tan 30° = {30√3|BC}, so BC = **90 m**', '(iii) 30 + 90 = **120 m**', '(iv) cos 60° = {30|AD}, so AD = **60 m**']],
        [5, 'From the top of a 60 m building, the angles of depression of the top and the bottom of a pole are 30° and 60°. Find the distance between them and the height of the pole.', ['The figure has **two right triangles** with the same width d.', 'Bottom of the pole: tan 60° = {60|d}, so d = {60|√3} = **20√3 m**', 'Top of the pole is y below the roof: **tan 30° = {y|20√3}**', 'y = **20 m**', 'Height of the pole = 60 − 20 = **40 m**']],
        [5, 'From the top of a lighthouse 90 m above the sea, the angles of depression of two ships on the same side are 30° and 45°, one straight behind the other. Find the distance between them. (Use √3 = 1.732)', ['Depression equals elevation: **45° for the nearer ship and 30° for the farther one**.', 'Nearer ship: tan 45° = {90|x}, so **x = 90 m**', 'Farther ship: tan 30° = {90|y}, so **y = 90√3 m**', 'Distance = 90√3 − 90 = **90(√3 − 1)**', '= 90 × 0.732 = **65.88 m**']],
        [5, 'From a window 12 m above the ground, the angle of elevation of the top of a tower is 60°, and the angle of depression of its foot is 45°. Find the height of the tower. (Use √3 = 1.732)', ['Draw a **horizontal line from the window** to the tower. It makes two triangles.', 'Lower triangle: tan 45° = {12|d}, so **d = 12 m**', 'Upper triangle: **tan 60° = {y|12}**, so y = 12√3 m', 'Height = 12 + 12√3 = **12(1 + √3)**', '= 12 × 2.732 = **32.78 m** (about)']]
    ],
    lesson: {
        steps: [
            {
                title: 'Look up, look down',
                say: [
                    'Look straight ahead. That is the **horizontal**. Now raise your eyes to the top of a tower. The angle your eyes turned through is the **angle of elevation**. If you look **down** from the top instead, it is the **angle of depression**.',
                    'Try both buttons. Look closely at the two angles.'
                ],
                see: { kind: 'tower', angle: 30, far: 30 },
                ask: ['From the top of a cliff, the angle of depression of a boat is 40°. From the boat, the angle of elevation of the top is', '40', 'Two horizontal lines and one line of sight crossing them.', 'They are alternate angles, so they are equal.', [['50', 'idea', 'Both are measured from a horizontal line.']]]
            },
            {
                title: 'Which ratio do I need?',
                say: ['Draw the triangle, then ask: which two sides are in the story? The one you **know** and the one you **want**. That decides the ratio.'],
                see: { kind: 'sort', groups: ['sin', 'cos', 'tan'], items: [['Tower height, from the distance on the ground', 2, 'Opposite and adjacent.'], ['How high a ladder reaches', 0, 'Opposite and hypotenuse.'], ['How far a ladder\'s foot is from the wall', 1, 'Adjacent and hypotenuse.'], ['Length of a shadow, from the height', 2, 'Opposite and adjacent.'], ['Height of a kite, from its string', 0, 'The string is the hypotenuse.']], done: 'A ladder, wire or string is the hypotenuse. Without one, it is tan.' },
                ask: ['You know the length of a wire and want how far along the ground it is tied. Is it sin, cos or tan?', 'cos/cosine', 'The wire is the hypotenuse, and the ground is next to the angle.', 'cos = adjacent over hypotenuse.', [['sin', 'idea', 'That\'s for the height.'], ['tan', 'idea', 'tan doesn\'t use the wire.']]]
            },
            {
                title: 'A tower without climbing it',
                say: ['This is the most useful trick in the chapter. Measure how far you are, measure the angle, and tan does the climbing for you.'],
                see: { kind: 'worked', q: 'You are 30 m from a tower. The angle of elevation is 60°. How tall is it?', lines: [['tan 60° = {height|30}', 'Opposite over adjacent.'], ['√3 = {height|30}', 'tan 60° is √3.'], ['height = 30√3 m', 'Multiply by 30.'], ['About 52 m', '30 × 1.732 = 51.96.']] },
                ask: ['You are 50 m away and the angle is 45°. The height is', '50', 'What is tan 45°?', 'tan 45° = 1, so the height equals the distance.', [['50√3', 'idea', 'That\'s for 60°.']]]
            },
            {
                title: 'Don\'t forget your own height',
                say: ['Your eyes aren\'t on the ground. The triangle starts at **eye level**, so it only measures the part of the tower above your eyes. Add your eye height at the end.'],
                see: { kind: 'worked', q: 'Eyes 1.5 m high, 28.5 m from a chimney, elevation 45°. How tall is the chimney?', lines: [['tan 45° = {h|28.5}', 'h is only the part above eye level.'], ['h = 28.5 m', 'tan 45° = 1.'], ['28.5 + 1.5', 'Now add the part below eye level.'], ['30 m', 'That is the whole chimney.']] },
                ask: ['The part of a tree above eye level is 10 m. Your eyes are 1.4 m up. The tree is', '11.4', 'Add or take away?', '10 + 1.4 = 11.4.', [['8.6', 'sign', 'The eyes are above the ground, so add.']]]
            },
            {
                title: 'Walk closer: two triangles',
                say: ['Sometimes you can\'t measure the distance to the tower, because there is a river in the way. So measure the angle **twice**, from two places. You get two triangles that **share the same height**.'],
                see: { kind: 'worked', q: 'Elevation is 30°. After walking 20 m closer it is 60°. Find the height.', start: 'Let the remaining distance be x and the height h.', lines: [['tan 60° = {h|x}, so h = √3x', 'The closer triangle.'], ['tan 30° = {h|x + 20}, so √3h = x + 20', 'The farther triangle has 20 m more ground.'], ['√3 × √3x = x + 20', 'Put h = √3x into the second one.'], ['3x = x + 20, so x = 10', 'One unknown left, so it is easy.'], ['h = 10√3 m', 'About 17.3 m.']] },
                ask: ['Two triangles are drawn to one tower from two places. Which side do they share?', 'height/tower/height of tower/vertical', 'What didn\'t change when you walked?', 'You moved, but the tower stayed the same height.', [['distance', 'idea', 'You moved, so that changed.']]]
            },
            {
                title: 'Up and down at the same time',
                say: ['You look out of a window. The top of a tower is **above** you and its foot is **below** you. Draw one horizontal line from your eyes, and you have two triangles, one on top of the other, sharing the same **distance**.'],
                see: { kind: 'worked', q: 'From a window 10 m up, a tower\'s top is at 30° elevation and its foot at 45° depression. How tall is it?', lines: [['tan 45° = {10|d}, so d = 10 m', 'The lower triangle is 10 m tall, the same as the window.'], ['tan 30° = {y|10}', 'The upper triangle has the same width.'], ['y = {10|√3} = {10√3|3}', 'About 5.77 m above the window.'], ['Height = 10 + {10√3|3}', 'Lower part + upper part: about 15.77 m.']] },
                ask: ['Your window is 7 m above the ground. How far below your eyes is the foot of the tower across the road?', '7', 'How far below your eyes is the foot of the tower?', 'It is exactly as far down as you are up.']
            }
        ],
        recap: [
            'Both angles are measured from the **horizontal**.',
            'Depression from the top = **elevation** from the ground.',
            'Ground and height: **tan**. Ladder and height: **sin**. Ladder and ground: **cos**.',
            'Two triangles: one equation each, joined by the side they **share**.',
            'Add the **eye height** if there is one.',
            'Draw it first. **Closer = bigger angle**.'
        ]
    }
});
