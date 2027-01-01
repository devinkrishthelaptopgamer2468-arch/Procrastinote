// Maths chapter 14: Probability. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '14',
    notes: [
        { heading: 'The one formula' },
        { point: '**P(E) = {number of outcomes you want|number of all possible outcomes}**, when all the outcomes are **equally likely**.' },
        { point: 'A probability is always **from 0 to 1**. Impossible = **0**, certain = **1**.' },
        { point: '**P(E) + P(not E) = 1**, so P(not E) = 1 − P(E).' },
        { heading: 'Outcomes to know' },
        { table: [['Experiment', 'Number of outcomes'], ['1 coin, 2 coins, 3 coins', '**2, 4, 8**'], ['1 die, 2 dice', '**6, 36**'], ['A pack of cards', '**52**'], ['Numbers from a to b', '**b − a + 1**']] },
        { heading: 'A pack of cards' },
        { point: '4 suits of **13**: hearts and diamonds are **red**, spades and clubs are **black**.' },
        { point: '**Face cards**: king, queen, jack, so there are **12**. An **ace is not** a face card.' },
        { example: 'Two dice are thrown. Find the probability that the sum is 5.', steps: ['There are 6 × 6 = 36 outcomes.', 'Sum 5: (1, 4), (2, 3), (3, 2), (4, 1). That is 4.', '{4|36}'], answer: '{1|9}' },
        { heading: 'What the words mean' },
        { table: [['Words', 'Mean'], ['At least 2', '**2 or more**'], ['At most 2', '**2 or fewer**'], ['Doublet', '**Same number** on both dice'], ['Leap year', '**52 weeks + 2 days**'], ['Ordinary year', '**52 weeks + 1 day**']] },
        { trap: '(1, 4) and (4, 1) are two different outcomes. Count both.' },
        { trap: 'For numbers 11 to 60 there are 50 cards, not 49.' },
        { remember: '"At least one" is quickest as 1 − P(none).' }
    ],
    cards: [
        ['Probability of an event', '{outcomes you want|all possible outcomes}'],
        ['Probability of an impossible event', '0'],
        ['Probability of a sure event', '1'],
        ['P(not E)', '1 − P(E)'],
        ['Outcomes when 2 coins are tossed', '4: HH, HT, TH, TT'],
        ['Outcomes when 3 coins are tossed', '8'],
        ['Outcomes when 2 dice are thrown', '36'],
        ['Face cards in a pack', '12: kings, queens and jacks'],
        ['Red cards in a pack', '26: hearts and diamonds'],
        ['At least one', '1 − P(none)'],
        ['Doublet', 'The same number on both dice: 6 out of 36'],
        ['Extra days in a leap year, after 52 weeks', '2'],
        ['Most likely sum of two dice', '7, with 6 ways']
    ],
    questions: [
        ['A die is thrown once. The probability of a number greater than 4 is', '{1|3}', '5 and 6: 2 out of 6.', [['1/2', 'read', 'Greater than 4 leaves out the 4.'], ['2/3', 'read', 'That\'s 4 or less.'], ['2', 'stop', 'Divide by 6.']]],
        ['The probability of an event that is certain to happen is', '1', 'Every possible outcome is one you want.', [['100', 'idea', 'It\'s from 0 to 1.']]],
        ['If P(E) = 0.37, then P(not E) is', '0.63', '1 − 0.37 = 0.63.', [['1.37', 'sign', 'Take it away from 1.']]],
        ['Two coins are tossed. The probability of exactly one head is', '{1|2}', 'HT and TH: 2 out of 4.', [['1/4', 'idea', 'HT and TH both count.'], ['1/3', 'idea', 'HT and TH are two different outcomes, so there are 4.'], ['3/4', 'read', 'That\'s at least one head.']]],
        ['One card is drawn from a pack of 52. The probability of an ace is', '{1|13}', '4 aces out of 52.', [['1/52', 'idea', 'There are 4 aces.'], ['1/4', 'read', 'That\'s for a suit.']]],
        ['A bag has 4 red, 5 blue and 6 green balls. The probability of not drawing a red one is', '{11|15}', '1 − {4|15}, or 11 balls that aren\'t red.', [['4/15', 'read', 'That\'s red. You need not red.'], ['2/5', 'read', 'That\'s green only.'], ['1/3', 'read', 'That\'s blue only.']]],
        ['Two dice are thrown. The probability that the sum is 7 is', '{1|6}', 'There are 6 ways: (1, 6), (2, 5), (3, 4) and their reverses.', [['7/36', 'calc', 'Count the pairs again. There are 6.'], ['1/12', 'idea', '(1, 6) and (6, 1) are different. Count both.'], ['1/11', 'idea', 'The sums from 2 to 12 aren\'t equally likely. Count pairs out of 36.']]],
        ['0.07, {3|8}, 100%, 1.2: one of these can\'t be a probability. Which one?', '1.2', 'A probability is never more than 1.', [['100%', 'idea', '100% is 1, which is certain.'], ['0.07', 'idea', 'It\'s small, but it\'s between 0 and 1.'], ['3/8', 'idea', 'It\'s between 0 and 1.']]],
        ['The probability that a leap year has 53 Fridays is', '{2|7}', 'There are 2 extra days, which make 7 equally likely pairs. Friday is in 2 of them.', [['1/7', 'read', 'That\'s an ordinary year. A leap year has 2 extra days.'], ['53/366', 'idea', 'Look at the days left over after 52 weeks.'], ['2/366', 'idea', 'The 2 extra days can be 7 different pairs.']]],
        ['A number is chosen from 1 to 30. The probability that it is prime is', '{1|3}', 'There are 10 primes: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.', [['11/30', 'idea', '1 isn\'t prime.'], ['3/10', 'calc', 'You missed one. They are 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.']]],
        ['One card is drawn from a pack. The probability of a face card is', '{3|13}', '12 out of 52. Aces don\'t count.', [['4/13', 'idea', 'Aces aren\'t face cards.'], ['1/13', 'stop', 'That\'s only one of J, Q, K.']]],
        ['A letter is chosen from the word PROBABILITY. The probability that it is a vowel is', '{4|11}', 'O, A, I, I: 4 of the 11 letters.', [['3/11', 'calc', 'I is there twice.'], ['4/9', 'idea', 'Count every letter, the repeated ones too: 11.']]],
        ['Two dice are thrown. The probability of a doublet (the same number twice) is', '{1|6}', '(1, 1) to (6, 6): 6 out of 36.', [['1/36', 'idea', 'That\'s only one of them. There are 6 doublets.']]],
        ['The probability of getting a 7 on an ordinary die is', '0', 'It is impossible.', [['1/6', 'idea', 'There\'s no 7 on it.'], ['1/7', 'idea', 'There\'s no 7 on it.']]],
        ['Two dice are thrown. The probability that the product is 12 is', '{1|9}', '(2, 6), (6, 2), (3, 4), (4, 3): 4 out of 36.', [['1/18', 'idea', '(2, 6) and (6, 2) are different. Count both.'], ['1/36', 'idea', 'There are 4 ways.'], ['1/12', 'calc', 'There are 4 ways, not 3.']]],
        ['A bag has 6 red balls and some blue ones. The probability of red is {1|3}. The number of blue balls is', '12', '6 is a third of 18, and 18 − 6 = 12.', [['18', 'stop', 'That\'s all of them. Take the red ones away.']]],
        ['One card is drawn from a pack. The probability of a red face card is', '{3|26}', '6 out of 52: 3 hearts and 3 diamonds.', [['3/13', 'read', 'That\'s every face card. Only half are red.'], ['1/2', 'read', 'That\'s every red card.']]],
        ['Two coins are tossed. The probability of two heads is', '{1|4}', 'Two heads is 1 of the 4 outcomes, so it is {1|4}.', [['1/3', 'idea', 'HT and TH are two different outcomes, so there are 4.']]]
    ],
    written: [
        [2, 'A box has 7 red, 8 white and 5 black marbles. One is taken out at random. Find the probability that it is (i) white, (ii) not black.', ['(i) {8|20} = **{2|5}**', '(ii) {15|20} = **{3|4}**']],
        [2, 'Out of 600 bulbs, 18 are faulty. One is picked at random. Find the probability that it works.', ['Working bulbs = 600 − 18 = **582**', '{582|600} = **0.97**']],
        [2, 'Two coins are tossed together. Find the probability of (i) at least one head, (ii) no heads.', ['Outcomes: HH, HT, TH, TT. (i) **{3|4}**', '(ii) **{1|4}**']],
        [3, 'Two dice are thrown together. Find the probability that (i) the sum is 9, (ii) the sum is at least 10, (iii) both numbers are even.', ['(i) (3, 6), (4, 5), (5, 4), (6, 3): {4|36} = **{1|9}**', '(ii) Sums 10, 11 and 12 have 3 + 2 + 1 = 6 ways: **{1|6}**', '(iii) 3 × 3 = 9 ways: {9|36} = **{1|4}**']],
        [3, 'One card is drawn from a well-shuffled pack of 52. Find the probability that it is (i) a red king, (ii) not a heart, (iii) a queen or a jack.', ['(i) {2|52} = **{1|26}**', '(ii) {39|52} = **{3|4}**', '(iii) {8|52} = **{2|13}**']],
        [3, 'Cards numbered 11 to 60 are mixed in a box, and one is drawn. Find the probability that its number is (i) a multiple of 7, (ii) a perfect square, (iii) less than 25.', ['There are **50** cards. (i) 14, 21, 28, 35, 42, 49, 56: **{7|50}**', '(ii) 16, 25, 36, 49: {4|50} = **{2|25}**', '(iii) 11 to 24 is 14 numbers: {14|50} = **{7|25}**']],
        [3, 'A bag has 15 balls, and x of them are red. When 5 more red balls are put in, the probability of drawing a red one doubles. Find x.', ['Before: **{x|15}**. After: **{x + 5|20}**.', '{x + 5|20} = 2 × {x|15}', '15x + 75 = 40x, so **x = 3**']],
        [4, 'Case study: A spinner at a school fair has 10 equal parts, numbered 1 to 10. You win a prize if it stops on a number greater than 8. Find the probability of getting (i) a multiple of 3, (ii) a prime number, (iii) a prize. (iv) About how many prizes should be ready for 200 spins?', ['(i) 3, 6, 9: **{3|10}**', '(ii) 2, 3, 5, 7: {4|10} = **{2|5}**', '(iii) 9 and 10: {2|10} = **{1|5}**', '(iv) {1|5} × 200 = about **40**']],
        [5, 'The king, queen and jack of clubs are removed from a pack of 52 cards. One card is drawn from the rest. Find the probability of getting (i) a heart, (ii) a king, (iii) a club, (iv) a red card.', ['**49 cards** are left.', '(i) All 13 hearts are there: **{13|49}**', '(ii) 3 kings are left: **{3|49}**', '(iii) 13 − 3 = 10 clubs are left: **{10|49}**', '(iv) All 26 red cards are there: **{26|49}**']],
        [5, 'Three coins are tossed together. List all the outcomes. Find the probability of (i) exactly two heads, (ii) at least two heads, (iii) all three the same, (iv) at least one tail.', ['**HHH, HHT, HTH, THH, HTT, THT, TTH, TTT**: 8 outcomes', '(i) HHT, HTH, THH: **{3|8}**', '(ii) Add HHH: {4|8} = **{1|2}**', '(iii) HHH and TTT: {2|8} = **{1|4}**', '(iv) Everything except HHH: **{7|8}**']]
    ],
    lesson: {
        steps: [
            {
                title: 'Count what you want, over everything',
                say: [
                    'A die has six faces, and each is **equally likely**. What is the chance of a 1? One face out of six: **{1|6}**. That is the whole idea. Count what you want and divide by everything that could happen.',
                    'Now roll it. Do a few rolls match {1|6}? What about a few hundred?'
                ],
                see: { kind: 'chance', what: 'die' },
                ask: ['A die is thrown. What is the probability of an even number?', '{1|2}', 'Which faces are even?', '2, 4 and 6: three out of six.', [['1/3', 'calc', '2, 4 and 6 are three faces.'], ['3', 'stop', 'Divide by 6.']]]
            },
            {
                title: 'From impossible to certain',
                say: ['Every probability sits on a line from **0** to **1**. If you ever get 1.4 or −0.2, something went wrong. Slide along it.'],
                see: { kind: 'scale', label: 'Probability', from: 0, to: 1, step: 0.25, stops: [[0, 'Impossible', 'Rolling a 7 on an ordinary die.', '#7FB8F0'], [0.25, 'Unlikely', 'Drawing a heart from a pack of cards.', '#7FD1C7'], [0.5, 'Even chance', 'Getting heads with a fair coin.', '#FFD84D'], [0.75, 'Likely', 'At least one head when you toss two coins.', '#F9A23B'], [1, 'Certain', 'Rolling a number less than 7.', '#F0623A']] },
                ask: ['0, {5|4}, 1, 0.01: one of these can\'t be a probability. Which one?', '{5|4}', 'Which one is off the line?', '{5|4} is more than 1. You can\'t want more outcomes than there are.', [['0', 'idea', '0 means impossible.'], ['1', 'idea', '1 means certain.']]]
            },
            {
                title: 'The other side: not E',
                say: ['Either it happens or it doesn\'t. So the two chances share the whole **1** between them. Often it is much easier to count what you **don\'t** want, and take it away.'],
                see: { kind: 'worked', q: 'A bag has 3 red, 4 blue and 5 green balls. Find the probability of not blue.', lines: [['Total = 12', '3 + 4 + 5.'], ['P(blue) = {4|12} = {1|3}', 'Count the ones you don\'t want.'], ['P(not blue) = 1 − {1|3}', 'The rest of the 1.'], ['= {2|3}', 'Check: 3 + 5 = 8, and {8|12} = {2|3} ✓']] },
                ask: ['The chance of rain is 0.3. The chance of no rain is', '0.7', 'Together they make 1.', '1 − 0.3 = 0.7.', [['0.3', 'read', 'That\'s the chance of rain.']]]
            },
            {
                title: 'The two coins trap',
                say: ['Toss two coins. You could get two heads, two tails, or one of each. So is each one {1|3}? **No!** "One of each" can happen in **two ways**. Always list the outcomes, one coin at a time.'],
                see: { kind: 'worked', q: 'Two coins are tossed. Find the probability of one of each.', lines: [['First coin H: then H or T', 'That gives HH and HT.'], ['First coin T: then H or T', 'That gives TH and TT.'], ['HH, HT, TH, TT: 4 outcomes', 'These four are equally likely.'], ['One of each: HT and TH', 'Two of the four.'], ['P = {2|4} = {1|2}', 'Twice as likely as two heads.']] },
                ask: ['How many outcomes are there when 3 coins are tossed?', '8', 'Each coin doubles the list.', '2 × 2 × 2 = 8.', [['6', 'idea', 'Each coin doubles the list. Don\'t add.'], ['9', 'idea', 'It\'s 2 × 2 × 2, not 3 × 3.']]]
            },
            {
                title: 'Two dice: not all sums are equal',
                say: [
                    'Two dice give 6 × 6 = **36** outcomes. A sum of 2 can happen in only one way, 1 + 1. But a 7 can happen in **six** ways. So 7 is the most likely.',
                    'Roll a few hundred times and watch the hill appear.'
                ],
                see: { kind: 'chance', what: 'dice' },
                ask: ['In how many ways can two dice add to 4?', '3', 'Write them as pairs: (1, 3), …', '(1, 3), (2, 2) and (3, 1). The pair (2, 2) counts once.', [['2', 'idea', '(1, 3) and (3, 1) are different.'], ['4', 'idea', '(2, 2) counts only once.']]]
            },
            {
                title: 'Know your pack of cards',
                say: ['52 cards. **26 red** (hearts, diamonds) and **26 black** (spades, clubs). Each suit has **13**. Kings, queens and jacks are the **face cards**. Match each one with its chance.'],
                see: { kind: 'sort', groups: ['{1|13}', '{1|4}', '{1|2}', '{3|13}'], items: [['A king', 0, '4 out of 52.'], ['A heart', 1, '13 out of 52.'], ['A red card', 2, '26 out of 52.'], ['A face card', 3, '12 out of 52.'], ['A spade', 1, '13 out of 52.'], ['A 7', 0, 'There is a 7 in every suit: 4 out of 52.'], ['A black card', 2, '26 out of 52.']], done: 'Simplify at the end: {4|52} = {1|13}.' },
                ask: ['How many black face cards are there?', '6', 'Three in each suit. How many black suits?', '3 spades and 3 clubs.', [['12', 'read', 'That\'s in all four suits.'], ['3', 'stop', 'There are two black suits.'], ['26', 'read', 'That\'s every black card.']]]
            },
            {
                title: '"At least one"',
                say: ['Counting everything that has at least one head can take a while. Turn it around. The **only** way to fail is to get **no heads at all**. So find that, and take it away from 1.'],
                see: { kind: 'worked', q: 'Three coins are tossed. Find the probability of at least one head.', lines: [['8 outcomes', '2 × 2 × 2.'], ['No heads: only TTT', 'That is the one way to fail.'], ['P(no heads) = {1|8}', 'One out of eight.'], ['P(at least one head) = 1 − {1|8} = {7|8}', 'Much faster than counting seven of them.']] },
                ask: ['"At most one head" with two coins: how many of HH, HT, TH, TT is that?', '3', 'At most 1 means 1 or fewer.', 'TT, HT and TH.', [['2', 'idea', 'No heads counts too.'], ['1', 'idea', 'HT and TH count, and so does TT.']]]
            }
        ],
        recap: [
            '**P(E) = what you want ÷ everything**, if all outcomes are equally likely.',
            'Always **from 0 to 1**.',
            '**P(not E) = 1 − P(E)**.',
            '**List** the outcomes. HT and TH are different.',
            '2 dice: **36**. Pack: **52**, with **12** face cards.',
            'At least one = **1 − P(none)**.'
        ]
    }
});
