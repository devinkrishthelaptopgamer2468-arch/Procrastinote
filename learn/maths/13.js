// Maths chapter 13: Statistics. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '13',
    notes: [
        { heading: 'Mean of grouped data' },
        { point: '**Class mark** x = middle of the class = **{lower limit + upper limit|2}**. The **class size** is h.' },
        { table: [['Method', 'Formula'], ['Direct', '**mean = {Σfx|Σf}**'], ['Assumed mean a, with d = x − a', '**mean = a + {Σfd|Σf}**'], ['Step deviation, with u = {x − a|h}', '**mean = a + {Σfu|Σf} × h**']] },
        { point: 'All three give the **same answer**. Step deviation has the smallest numbers.' },
        { heading: 'Mode of grouped data' },
        { point: '**Modal class** = the class with the **highest frequency**.' },
        { point: '**Mode = l + {f₁ − f₀|2f₁ − f₀ − f₂} × h**, where f₁ is the modal class, f₀ the class before, f₂ the class after, and l its lower limit.' },
        { heading: 'Median of grouped data' },
        { point: 'Add the frequencies as you go: that is the **cumulative frequency**. The **median class** is the first one where it goes past **{n|2}**.' },
        { point: '**Median = l + {{n|2} − cf|f} × h**, where cf is the cumulative frequency **before** the median class.' },
        { example: 'Find the median. 0–20: 7, 20–40: 9, 40–60: 16, 60–80: 12, 80–100: 6.', steps: ['n = 50, so {n|2} = 25', 'Cumulative frequencies: 7, 16, 32, … so the median class is 40–60.', 'l = 40, cf = 16, f = 16, h = 20', '40 + {25 − 16|16} × 20'], answer: '51.25' },
        { heading: 'How they are linked' },
        { point: '**3 median = mode + 2 mean** (it is only approximate).' },
        { trap: 'cf is the total before the median class, not including it.' },
        { trap: 'If the classes have gaps (10–19, 20–29), make them join first: 9.5–19.5, 19.5–29.5.' },
        { remember: 'Your mode must be inside the modal class, and your median inside the median class. If not, look for a mistake.' }
    ],
    cards: [
        ['Class mark', '{lower limit + upper limit|2}'],
        ['Mean, direct method', '{Σfx|Σf}'],
        ['Mean, step deviation', 'a + {Σfu|Σf} × h, with u = {x − a|h}'],
        ['Modal class', 'The class with the highest frequency'],
        ['Mode formula', 'l + {f₁ − f₀|2f₁ − f₀ − f₂} × h'],
        ['f₀ and f₂ in the mode formula', 'The frequencies of the classes before and after the modal class'],
        ['Cumulative frequency', 'The running total of the frequencies'],
        ['Median class', 'The first class whose cumulative frequency goes past {n|2}'],
        ['Median formula', 'l + {{n|2} − cf|f} × h'],
        ['cf in the median formula', 'The cumulative frequency before the median class'],
        ['Link between the three averages', '3 median = mode + 2 mean'],
        ['Average most affected by one extreme value', 'The mean']
    ],
    questions: [
        ['The class mark of 20–30 is', ['25', '10', '50', '20'], 0, '{20 + 30|2} = 25.'],
        ['The mean is 27 and the median is 26. Using 3 median = mode + 2 mean, the mode is', ['25', '24', '26.5', '28'], 1, '78 − 54 = 24.'],
        ['0–10: 5, 10–20: 9, 20–30: 14, 30–40: 7. The modal class is', ['0–10', '10–20', '20–30', '30–40'], 2, 'It has the highest frequency, 14.'],
        ['0–10: 6, 10–20: 5, 20–30: 8, 30–40: 11. The median class is', ['30–40', '0–10', '10–20', '20–30'], 3, 'n = 30, so look for 15. The running totals are 6, 11, 19.'],
        ['In the mode formula l + {f₁ − f₀|2f₁ − f₀ − f₂} × h, f₁ is the frequency of', ['The modal class', 'The class before it', 'The class after it', 'The first class'], 0, 'f₀ is the one before and f₂ is the one after.'],
        ['If Σfx = 540 and Σf = 20, the mean is', ['20', '27', '54', '520'], 1, '540 ÷ 20 = 27.'],
        ['Which is the usual link between the three averages?', ['3 mean = mode + 2 median', 'mode = 3 mean − 2 median', '3 median = mode + 2 mean', 'median = mode + mean'], 2, 'So mode = 3 median − 2 mean.'],
        ['To find the mean of grouped data, we treat every value in a class as being at its', ['Lower limit', 'Upper limit', 'Highest value', 'Class mark'], 3, 'That is why the answer is an estimate.'],
        ['0–10: 3, 10–20: 7, 20–30: 12. The cumulative frequency of 20–30 is', ['22', '12', '10', '19'], 0, '3 + 7 + 12 = 22.'],
        ['A class has a class mark of 35 and a size of 10. Its lower limit is', ['25', '30', '35', '40'], 1, 'Go back half a class: 35 − 5.'],
        ['The mode is 18 and the mean is 24. Using 3 median = mode + 2 mean, the median is', ['21', '20', '22', '26'], 2, '{18 + 48|3} = 22.'],
        ['Which average needs the cumulative frequencies?', ['Mean', 'Mode', 'All of them', 'Median'], 3, 'You need the running total to find the middle person.'],
        ['The mean of some data is 6. Σfx = 90 + 3k and Σf = 20. Then k is', ['10', '30', '6', '120'], 0, '90 + 3k = 120.'],
        ['The mean of 5 numbers is 18. One is removed, and the mean of the rest is 16. The number removed was', ['2', '26', '18', '34'], 1, '5 × 18 − 4 × 16 = 90 − 64.'],
        ['In the step deviation method, u = {x − a|h}. Here h is', ['The highest value', 'The number of classes', 'The class size', 'The assumed mean'], 2, 'Dividing by the class size makes the numbers small.'],
        ['Every value in a set of data goes up by 3. The mean', ['Stays the same', 'Is multiplied by 3', 'Goes up by 1', 'Goes up by 3'], 3, 'The whole set slides along by 3, and the mean slides with it.'],
        ['One person in a village becomes a billionaire. Which average income changes the most?', ['Mean', 'Median', 'Mode', 'They all change equally'], 0, 'The mean uses every value, so one huge value pulls it up.'],
        ['Assertion (A): The median of 3, 5, 9, 4, 7 is 9. Reason (R): Numbers must be put in order before you find the median.', ['Both are true, and R explains A', 'Both are true, but R doesn\'t explain A', 'A is true, but R is false', 'A is false, but R is true'], 3, 'In order they are 3, 4, 5, 7, 9, so the median is 5.']
    ],
    written: [
        [2, 'Find the mode. 0–10: 5, 10–20: 8, 20–30: 12, 30–40: 6, 40–50: 4.', ['Modal class 20–30, so **l = 20, f₁ = 12, f₀ = 8, f₂ = 6, h = 10**', '20 + {12 − 8|24 − 8 − 6} × 10 = **24**']],
        [2, 'Find the mean by the direct method. 0–10: 4, 10–20: 6, 20–30: 10, 30–40: 5.', ['Class marks 5, 15, 25, 35: Σfx = 20 + 90 + 250 + 175 = **535**', '535 ÷ 25 = **21.4**']],
        [2, 'The mean of some data is 20 and the median is 22. Estimate the mode.', ['**3 median = mode + 2 mean**', 'mode = 66 − 40 = **26**']],
        [3, 'Find the median of the daily pocket money (in ₹) of 40 students. 0–20: 6, 20–40: 10, 40–60: 16, 60–80: 8.', ['{n|2} = **20**. Running totals: 6, 16, 32, 40, so the median class is **40–60**.', 'l = 40, cf = 16, f = 16, h = 20', '40 + {20 − 16|16} × 20 = **₹45**']],
        [3, 'The mean of this data is 18. Find p. 0–10: 5, 10–20: 8, 20–30: p, 30–40: 4.', ['Σf = **17 + p**', 'Σfx = 25 + 120 + 25p + 140 = **285 + 25p**', '285 + 25p = 18(17 + p), so 7p = 21 and **p = 3**']],
        [3, 'Find the mean by the step deviation method. 50–70: 6, 70–90: 10, 90–110: 15, 110–130: 12, 130–150: 7.', ['Take **a = 100 and h = 20**. Then u = −2, −1, 0, 1, 2.', 'Σfu = −12 − 10 + 0 + 12 + 14 = **4**, and Σf = 50', 'Mean = 100 + {4|50} × 20 = **101.6**']],
        [4, 'Case study: 40 students wrote down their screen time in hours. 0–2: 5, 2–4: 14, 4–6: 11, 6–8: 8, 8–10: 2. (i) Find the mode. (ii) Which is the median class? (iii) Find the mean. (iv) How many students had less than 6 hours?', ['(i) 2 + {14 − 5|28 − 5 − 11} × 2 = **3.5 hours**', '(ii) {n|2} = 20 and the running totals are 5, 19, 30, so it is **4–6**.', '(iii) {5 + 42 + 55 + 56 + 18|40} = {176|40} = **4.4 hours**', '(iv) 5 + 14 + 11 = **30**']],
        [5, 'The median of this data is 35 and the total frequency is 60. Find x and y. 0–10: 5, 10–20: x, 20–30: 12, 30–40: 16, 40–50: y, 50–60: 6.', ['Total: 39 + x + y = 60, so **x + y = 21**', 'The median 35 is in **30–40**, so l = 30, f = 16, h = 10.', 'cf before it = **17 + x**', '30 + {30 − (17 + x)|16} × 10 = 35, so 13 − x = 8 and **x = 5**', '**y = 16**']],
        [5, 'Find the mean, median and mode of these marks. 10–20: 4, 20–30: 8, 30–40: 10, 40–50: 12, 50–60: 10, 60–70: 4, 70–80: 2.', ['n = 50. With a = 45 and h = 10: Σfu = −12 − 16 − 10 + 0 + 10 + 8 + 6 = **−14**', 'Mean = 45 − {14|50} × 10 = **42.2**', 'Running totals: 4, 12, 22, 34, so the median class is **40–50**.', 'Median = 40 + {25 − 22|12} × 10 = **42.5**', 'Mode = 40 + {12 − 10|24 − 10 − 10} × 10 = **45**']]
    ],
    lesson: {
        steps: [
            {
                title: 'One number for a whole crowd',
                say: [
                    'A class of 35 students took a test. How did "the class" do? You need **one number** that stands for everyone. There are three ways to choose it: the **mean** (the balance point), the **mode** (the most common) and the **median** (the middle person).',
                    'Press each one and see where it lands.'
                ],
                see: { kind: 'histogram', from: 0, width: 10, counts: [5, 8, 12, 6, 4], of: 'marks' },
                ask: ['Which average is the value of the person in the middle of the line?', ['Mean', 'Median', 'Mode', 'Total'], 1, 'Everyone lines up from smallest to biggest.', 'The median splits the group in half.']
            },
            {
                title: 'The mean, when you only know groups',
                say: ['You know that 12 people scored **between 20 and 30**, but not their exact marks. So pretend they all got the **middle**, 25. Multiply each middle by how many people there are, add up, and divide by everyone.'],
                see: { kind: 'worked', q: 'Find the mean. 0–10: 3, 10–20: 5, 20–30: 2.', lines: [['Class marks: 5, 15, 25', 'The middle of each class.'], ['fx: 3 × 5 = 15, 5 × 15 = 75, 2 × 25 = 50', 'People × middle.'], ['Σfx = 140 and Σf = 10', 'Σ just means "add them all up".'], ['Mean = {140|10} = 14', 'Between 0 and 30, so it makes sense.']] },
                ask: ['The class mark of 40–60 is', ['20', '100', '45', '50'], 3, 'Halfway between 40 and 60.', '{40 + 60|2} = 50.']
            },
            {
                title: 'Make the numbers small',
                say: ['Big class marks make ugly multiplications. So **guess** the mean, call the guess a, and measure how many **class steps** each group is from it: −2, −1, 0, 1, 2. At the end, turn the steps back into the real thing.'],
                see: { kind: 'worked', q: 'Find the mean. 100–120: 4, 120–140: 6, 140–160: 5, 160–180: 5.', lines: [['a = 150, h = 20', 'Pick a class mark near the middle as your guess.'], ['Class marks 110, 130, 150, 170 give u = −2, −1, 0, 1', 'u is how many steps from the guess.'], ['Σfu = −8 − 6 + 0 + 5 = −9', 'Easy numbers now.'], ['Mean = 150 + {−9|20} × 20', 'Average step × step size.'], ['= 141', 'A little below the guess, because Σfu was negative.']] },
                ask: ['If Σfu comes out as 0, the mean is', ['Exactly a, your guess', '0', 'h', 'Impossible to find'], 0, 'a + 0 × h', 'Your guess was perfect.']
            },
            {
                title: 'The mode leans over',
                say: ['The mode is in the **tallest bar**. But where exactly? Look at its neighbours. If the bar on the left is taller than the one on the right, the peak **leans left**. That is what the formula measures.'],
                see: { kind: 'worked', q: 'Find the mode. 10–20: 6, 20–30: 10, 30–40: 8.', lines: [['Modal class: 20–30', 'The highest frequency, 10.'], ['l = 20, h = 10, f₁ = 10, f₀ = 6, f₂ = 8', 'f₀ is before it and f₂ is after it.'], ['20 + {10 − 6|20 − 6 − 8} × 10', 'Put them in the formula.'], ['= 20 + {4|6} × 10', 'Work out the top and the bottom separately.'], ['= 26.67', 'It leans right, towards the taller neighbour, 8.']] },
                ask: ['The frequencies before and after the modal class are equal. The mode is', ['At its lower limit', 'At its upper limit', 'Exactly in its middle', 'Outside the class'], 2, 'Does the peak lean to either side?', 'It is balanced, so it is in the middle.']
            },
            {
                title: 'Finding the middle person',
                say: ['Line everyone up and count. Keep a **running total** as you go through the classes. When it goes past half, stop: the middle person is in **that** class. The formula then works out how far inside.'],
                see: { kind: 'worked', q: 'Find the median. 0–10: 4, 10–20: 6, 20–30: 12, 30–40: 8.', lines: [['n = 30, so {n|2} = 15', 'We want the 15th person.'], ['Running totals: 4, 10, 22, 30', '10 is before 15, and 22 is past it.'], ['Median class: 20–30', 'The 15th person is in here.'], ['20 + {15 − 10|12} × 10', '5 more people are needed, out of the 12 in this class.'], ['= 24.17', 'Inside 20–30, as it should be.']] },
                ask: ['In the median formula, cf is the running total', ['Of the median class', 'Just before the median class', 'Of all the classes', 'Of the last class'], 1, 'How many people have you already counted?', 'You count up to the start of the median class, then step inside.']
            },
            {
                title: 'Which one should I use?',
                say: ['Each average answers a different question. Think about what you really want to know.'],
                see: { kind: 'sort', groups: ['Mean', 'Median', 'Mode'], items: [['Which shoe size should a shop buy most of?', 2, 'You want the most common size.'], ['Cricket: average runs in each match', 0, 'Total shared equally.'], ['A typical salary, when a few people earn crores', 1, 'The median isn\'t pulled up by them.'], ['The favourite ice cream flavour', 2, 'Flavours can\'t be added up.'], ['Average marks, to compare two sections', 0, 'It uses every mark.'], ['The person in the middle of a height line', 1, 'Half are taller and half are shorter.']], done: 'Most common: mode. Middle: median. Shared equally: mean.' },
                ask: ['One huge value was typed by mistake. Which average is hurt the most?', ['Mode', 'Median', 'All equally', 'Mean'], 3, 'Which one uses every value?', 'The mean adds up everything, so one wild number drags it along.']
            }
        ],
        recap: [
            'Mean = the **balance point**: {Σfx|Σf}, with class marks.',
            '**Step deviation** makes the numbers small.',
            'Mode: in the **tallest** class, leaning to its taller neighbour.',
            'Median: running total past **{n|2}**. cf is the total **before** that class.',
            '**3 median = mode + 2 mean**.',
            'Check that your answer is **inside** its class.'
        ]
    }
});
