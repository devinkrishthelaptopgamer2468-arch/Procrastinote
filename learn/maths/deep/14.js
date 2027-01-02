// Learn deeply, Maths chapter 14: Probability. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '14', [
    {
        title: "Fair, random and equally likely",
        see: 1,
        read: [
            ["Words", ["Experiment", "Something you do whose result you can't know before, like throwing a die"], ["Outcome", "One possible result"], ["Fair, or unbiased", "No side has a better chance than another"], ["At random", "Without looking, choosing or cheating"]],
            "A coin can land on head or tail. Both have the same chance, so we say they're **equally likely**. The same goes for the numbers 1 to 6 on a die.",
            ["Think", "A bag has 4 red balls and 1 blue one. There are two colours. Are red and blue equally likely?", "No. Red is much more likely. But every single **ball** is equally likely. So count **balls**, not colours."],
            ["Table", ["Experiment", "Equally likely?"], ["A car starts or doesn't", "**No**. It nearly always starts."], ["A player hits the basket or misses", "**No**. It depends on the player."], ["Guessing a true or false question", "**Yes**"], ["A baby is a boy or a girl", "**Yes**, we take it so"]],
            ["Example", "Why does a football match begin with a coin toss? Because head and tail are equally likely, nobody can know the result, and so it's **fair** to both teams."],
            ["Careful", "Two possible results doesn't mean {1|2} each. Only if they're **equally likely**."],
            ["Check", "Which one has equally likely outcomes?", ["Throwing a fair die", "A bus is late or on time", "It rains tomorrow or it doesn't", "A bag with 3 red and 1 green ball: red or green"], 0, "All six numbers have the same chance."],
            ["Sum", "A bag has 4 red balls and 1 blue one. How many equally likely outcomes are there when you take one ball?", "5", "Count balls.", "4 + 1.", [["2", "idea", "Those are the colours. Count the balls."]]]
        ],
        tell: ["What does equally likely mean?", [
            "Each outcome has the **same chance**.",
            "**Fair (unbiased)**: no side is preferred. **At random**: without choosing.",
            "A fair **coin** and a fair **die** have equally likely outcomes. A car that starts or doesn't has **not**.",
            "With balls in a bag, count the **balls**, not the colours."
        ]]
    },
    {
        title: "What probability is",
        see: { kind: 'chance', what: 'coin' },
        read: [
            ["Equation", "P(E) = {number of outcomes favourable to E|number of all possible outcomes}", "If all outcomes are **equally likely**. E is the **event** you want. **Favourable** means: it counts for you."],
            ["Worked", "A die is thrown. What is the probability of a number greater than 4?", ["All outcomes: 1, 2, 3, 4, 5, 6, so 6", "Write them down."], ["Favourable: 5, 6, so 2", "**Greater** than 4, so 4 itself doesn't count."], ["P = {2|6} = **{1|3}**", "Cancel."]],
            ["Table", ["", "Experimental (empirical)", "Theoretical (classical)"], ["How", "You **do** it many times and count", "You **think**: which outcomes are possible?"], ["Formula", "{times it happened|number of trials}", "{favourable outcomes|all outcomes}"], ["Good for", "Anything you can repeat", "Equally likely outcomes"]],
            ["Think", "Can you find the probability that a satellite launch fails by launching it 1000 times?", "No, much too expensive. And nobody can repeat an earthquake. That's why it's useful to **work it out**."],
            ["Do", "Toss it yourself", "Toss a coin 10 times and count the heads. Then do it 100 times.", "After 10 tosses you may have 3 or 7 heads. After 100 you're much closer to half.", "The more trials, the closer the **experimental** probability comes to the **theoretical** one."],
            ["List", "People who built it:", "**Cardan**, an Italian doctor, wrote the first book about it, on games of chance, in the 16th century.", "**Laplace** gave the formula above in 1795, and his book of 1812 is the greatest of all.", "**Bernoulli** and **de Moivre** added to it.", "Today it's used in biology, genetics, economics, physics and sociology."],
            ["Careful", "**Less than 5** isn't the same as **less than or equal to 5**. Read the words slowly."],
            ["Sum", "A die is thrown. Find the probability of an even number.", "{1|2}", "2, 4, 6", "{3|6}.", [["3", "stop", "That's the number of favourable outcomes. Divide by 6."], ["2", "idea", "A probability is never more than 1."]]],
            ["Sum", "A die is thrown. Find the probability of a prime number.", "{1|2}", "2, 3 and 5. Not 1!", "{3|6}.", [["2/3", "idea", "1 isn't a prime."], ["1/3", "calc", "2 is a prime too."]]]
        ],
        tell: ["Define probability. How do experimental and theoretical probability differ?", [
            "**P(E) = {favourable outcomes|all possible outcomes}**, if they're **equally likely**.",
            "**Experimental**: {times it happened|number of trials}, from really doing it.",
            "**Theoretical**: worked out without doing it. **Laplace** defined it.",
            "With **more trials** the two come closer together.",
            "**Cardan** wrote the first book about it."
        ]]
    },
    {
        title: "Never, always, and in between",
        see: 2,
        read: [
            ["Think", "You throw a die. What is the probability of an 8? And of a number less than 7?", "8 isn't on the die: {0|6} = **0**. Less than 7 always happens: {6|6} = **1**."],
            ["Words", ["Impossible event", "It **can't** happen. Its probability is **0**."], ["Sure, or certain, event", "It **must** happen. Its probability is **1**."]],
            ["Equation", "0 ≤ P(E) ≤ 1", "The favourable outcomes are at most **all** outcomes. So the top is never bigger than the bottom."],
            ["List", "Can this be a probability?", "{2|3}: yes", "−1.5: **no**, never negative", "15% = 0.15: yes", "0.7: yes", "{5|4}: **no**, it's more than 1"],
            ["Careful", "If you get a negative number or something over 1, there's a mistake. This check costs nothing."],
            ["Sum", "A bag has only lemon sweets. What is the probability of taking an orange sweet?", "0", "How many orange sweets are there?", "It's impossible.", [["1", "idea", "That's for a lemon sweet."]]],
            ["Sum", "And the probability of taking a lemon sweet out of that bag?", "1", "All of them are favourable.", "It's certain.", [["0", "idea", "That's for an orange one."], ["1/2", "idea", "Every sweet is a lemon sweet."]]],
            ["Check", "Which one can't be a probability?", ["{7|8}", "1.01", "0%", "0.999"], 1, "It's more than 1."]
        ],
        tell: ["How big can a probability be?", [
            "**0 ≤ P(E) ≤ 1**, always.",
            "**Impossible event**: P = **0**.",
            "**Sure (certain) event**: P = **1**.",
            "Never **negative**, never **more than 1** or 100%."
        ]]
    },
    {
        title: "Not E: the other side",
        see: 3,
        read: [
            ["Equation", "P(E) + P(not E) = 1", "So **P(not E) = 1 − P(E)**. We write **Ē** for not E."],
            ["Words", ["Complementary events", "E and not E. Exactly **one** of them happens."], ["Elementary event", "An event with only **one** outcome, like throwing a 3"]],
            ["Think", "Add up the probabilities of all the elementary events of a die. What do you get?", "{1|6} six times: **1**. It's always like that, for every experiment."],
            ["Worked", "The chance that Asha wins a match is 0.62. What is the chance that her opponent wins?", ["There's no draw in this game.", "So it's Asha or not Asha."], ["1 − 0.62 = **0.38**", "Complementary events."]],
            ["Worked", "Two friends. What is the probability that they have different birthdays? And the same one? (No leap year.)", ["First friend: any day.", "It doesn't matter which."], ["Different: {364|365}", "364 of the 365 days are not that day."], ["Same: 1 − {364|365} = **{1|365}**", "The other side."]],
            ["Example", "\"Not greater than 4\" is the same as \"less than **or equal to** 4\"."],
            ["Careful", "A number greater than 4 is **not** an elementary event. It has two outcomes, 5 and 6."],
            ["Sum", "P(E) = 0.05. What is P(not E)?", "0.95", "1 − 0.05", "They add to 1.", [["0.5", "calc", "1 − 0.05 = 0.95."], ["−0.05", "idea", "Take it from 1."]]],
            ["Sum", "The probability that it rains is {3|8}. What is the probability that it doesn't?", "{5|8}", "1 − {3|8}", "{8|8} − {3|8}.", [["8/3", "idea", "Take it from 1. Don't turn it upside down."]]]
        ],
        tell: ["What are complementary and elementary events?", [
            "**E and not E (Ē)** are **complementary**: exactly one happens.",
            "**P(E) + P(Ē) = 1**, so **P(Ē) = 1 − P(E)**.",
            "**Elementary event**: only **one** outcome.",
            "The probabilities of **all elementary events** add up to **1**."
        ]]
    },
    {
        title: "Bags, boxes and piggy banks",
        see: { kind: 'worked', q: 'A box has 4 green, 6 yellow and 5 white balls. One is taken at random. Find P(yellow) and P(not white).', lines: [['All: 4 + 6 + 5 = 15', 'Always first.'], ['P(yellow) = {6|15} = {2|5}', 'Cancel.'], ['P(not white) = {4 + 6|15} = {2|3}', 'Green or yellow.'], ['Or 1 − {5|15} = {2|3}', 'The same.']] },
        read: [
            ["Order", "For every bag, box or tank:", "Add up **everything** in it. That's the bottom.", "Count the **favourable** ones. That's the top.", "**Cancel** the fraction."],
            ["Worked", "A class has 25 girls and 15 boys. The names go into a bag, and one is drawn. What is the probability of a girl? Of a boy?", ["All: 40", "25 + 15."], ["Girl: {25|40} = **{5|8}**", "Cancel by 5."], ["Boy: {15|40} = **{3|8}**", "Or 1 − {5|8}."]],
            ["Worked", "A piggy bank has 100 coins of 50p, 50 of ₹1, 20 of ₹2 and 10 of ₹5. One falls out. Find P(50p) and P(not ₹5).", ["All: 180 coins", "Count **coins**, not money."], ["P(50p) = {100|180} = **{5|9}**", "Cancel."], ["P(not ₹5) = {170|180} = **{17|18}**", "1 − {10|180}."]],
            ["Worked", "A carton has 100 shirts: 88 good, 8 with small faults and 4 with big faults. One trader takes only good ones. The other refuses only those with big faults. What are their chances of taking a shirt?", ["First trader: {88|100} = **0.88**", "Only the good ones."], ["Second trader: {88 + 8|100} = **0.96**", "Good **and** small faults."]],
            ["Think", "You add 5 more white balls to a bag. Does the probability of a green one change?", "Yes, it gets smaller. The green balls are the same, but the **bottom** has grown."],
            ["Careful", "The bottom is **all** the balls, not \"the others\". With 3 red and 5 black, P(red) is {3|8}, not {3|5}."],
            ["Sum", "A bag has 3 red balls and 5 black ones. What is P(red)?", "{3|8}", "All: 8", "3 out of 8.", [["3/5", "idea", "The bottom is all the balls: 8."], ["5/8", "read", "That's black."]]],
            ["Sum", "A tank has 5 male fish and 8 female fish. One is taken out at random. What is P(male)?", "{5|13}", "All: 13", "5 out of 13.", [["5/8", "idea", "The bottom is all the fish."], ["8/13", "read", "That's female."]]],
            ["Sum", "A bag has 20 balls, and P(red) = {1|4}. How many red balls are there?", "5", "{1|4} of 20", "20 ÷ 4.", [["4", "idea", "A quarter of 20 is 5."], ["15", "read", "Those aren't red."]]]
        ],
        tell: ["How do you find a probability with a bag or a box?", [
            "**Bottom**: **all** the things in it.",
            "**Top**: the ones that count.",
            "**Not white** = everything else, or **1 − P(white)**.",
            "Count **things**, not their value.",
            "**Cancel** at the end."
        ]]
    },
    {
        title: "A pack of cards",
        see: 6,
        read: [
            ["Table", ["Suit", "Colour", "Cards"], ["♠ **Spades**", "Black", "13"], ["♣ **Clubs**", "Black", "13"], ["♥ **Hearts**", "Red", "13"], ["♦ **Diamonds**", "Red", "13"]],
            "**52** cards in all. Each suit has: ace, king, queen, jack, 10, 9, 8, 7, 6, 5, 4, 3, 2.",
            ["Words", ["Face cards", "King, queen and jack. 3 in each suit, so **12** in all."], ["Well-shuffled", "So mixed that all cards are **equally likely**"]],
            ["Think", "Is the ace a face card?", "**No.** It has no face. Only king, queen and jack."],
            ["Worked", "One card is drawn. Find P(ace), P(not an ace), P(red king) and P(queen of diamonds).", ["P(ace) = {4|52} = **{1|13}**", "One in each suit."], ["P(not an ace) = 1 − {1|13} = **{12|13}**", "Or {48|52}."], ["P(red king) = {2|52} = **{1|26}**", "Hearts and diamonds."], ["P(queen of diamonds) = **{1|52}**", "There's only one."]],
            ["Worked", "The ten, jack, queen, king and ace of diamonds lie face down. What is P(queen)? The queen is drawn and put **aside**. Now P(ace)? P(queen)?", ["P(queen) = **{1|5}**", "Five cards."], ["P(ace) = **{1|4}**", "Only **four** are left."], ["P(queen) = **0**", "She's gone."]],
            ["Careful", "\"A red face card\": both conditions. 3 in hearts and 3 in diamonds make **6**, so {6|52} = {3|26}."],
            ["Sum", "One card is drawn from 52. What is P(face card)?", "{3|13}", "{12|52}", "Cancel by 4.", [["4/13", "idea", "The ace isn't a face card. There are 12."], ["1/13", "idea", "There are three kinds: king, queen, jack."]]],
            ["Sum", "One card is drawn from 52. What is P(spade)?", "{1|4}", "{13|52}", "One of four suits.", [["1/2", "idea", "That's P(black)."], ["1/52", "idea", "There are 13 spades."]]],
            ["Sum", "All the kings are taken out of the pack. One card is drawn. What is P(queen)?", "{1|12}", "48 cards are left.", "{4|48}.", [["1/13", "read", "4 cards are gone. The bottom is 48."]]]
        ],
        tell: ["What do you need to know about a pack of cards?", [
            "**52 cards, 4 suits with 13 each.** Spades and clubs are **black**, hearts and diamonds **red**.",
            "**Face cards**: king, queen, jack. **12** in all. The ace isn't one.",
            "**4** of each kind, **2** of them red.",
            "If cards are taken out, the **bottom** changes."
        ]]
    },
    {
        title: "Two coins, three coins",
        see: 4,
        read: [
            ["Think", "You toss two coins. Your friend says: two heads, two tails, or one of each, so {1|3} each. Right?", "No. \"One of each\" can happen in **two** ways: HT and TH. So it's twice as likely."],
            ["Table", ["Coins", "Outcomes", "How many"], ["1", "H, T", "2"], ["2", "HH, HT, TH, TT", "**4**"], ["3", "HHH, HHT, HTH, THH, HTT, THT, TTH, TTT", "**8**"]],
            ["Worked", "Two coins are tossed. Find P(at least one head).", ["Favourable: HH, HT, TH", "**At least one** means one or more."], ["P = **{3|4}**", "3 out of 4."], ["Or: 1 − P(no head) = 1 − {1|4}", "Only TT has no head. Much quicker!"]],
            ["Equation", "P(at least one) = 1 − P(none)", "Remember this one. It saves a lot of counting."],
            ["Worked", "A coin is tossed 3 times. You win if all three are the same, otherwise you lose. Find P(lose).", ["All the same: HHH, TTT", "2 of 8."], ["P(win) = {2|8} = {1|4}", "Cancel."], ["P(lose) = **{3|4}**", "1 − {1|4}."]],
            ["Table", ["Words", "With 3 coins"], ["**At least** 2 heads", "2 or 3 heads: 4 outcomes"], ["**At most** 1 head", "0 or 1 head: 4 outcomes"], ["**Exactly** 2 heads", "HHT, HTH, THH: 3 outcomes"]],
            ["Careful", "HT and TH are **different**. Think of a ₹1 coin and a ₹2 coin."],
            ["Sum", "Two coins are tossed. What is P(exactly one head)?", "{1|2}", "HT and TH", "{2|4}.", [["1/3", "idea", "HT and TH are two outcomes, and there are 4 in all."], ["3/4", "read", "That's at least one head."], ["1/4", "calc", "HT and TH: that's two."]]],
            ["Sum", "Three coins are tossed. What is P(at least one tail)?", "{7|8}", "1 − P(no tail)", "Only HHH has no tail.", [["1/8", "stop", "That's no tail. Take it from 1."], ["3/8", "read", "That's exactly one tail."]]]
        ],
        tell: ["How do you work with two or three coins?", [
            "Two coins: **4** outcomes. Three coins: **8**.",
            "**HT and TH are different** outcomes.",
            "**At least one = 1 − none.**",
            "**At least 2**: 2 or more. **At most 1**: 1 or none."
        ]]
    },
    {
        title: "Two dice",
        see: 5,
        read: [
            "Two dice thrown **simultaneously** means at the same time. The first die shows one of 6 numbers, and for each of them the second shows one of 6. So there are **6 × 6 = 36** outcomes. We write them as pairs, like (2, 5).",
            ["Table", ["Sum", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"], ["Ways", "1", "2", "3", "4", "5", "**6**", "5", "4", "3", "2", "1"]],
            ["Think", "Why is 7 the easiest sum to get?", "Whatever the first die shows, there's **always** one number on the second that makes 7. That gives 6 ways."],
            ["Worked", "Two dice are thrown. Find P(sum 9), P(sum 13) and P(sum 12 or less).", ["Sum 9: (3, 6), (4, 5), (5, 4), (6, 3)", "4 pairs."], ["P = {4|36} = **{1|9}**", "Cancel."], ["P(sum 13) = **0**", "The most you can get is 12."], ["P(sum 12 or less) = **1**", "Always."]],
            ["Worked", "A die is thrown twice. Find P(5 never comes) and P(5 comes at least once).", ["No 5 on the first: 5 numbers. No 5 on the second: 5 numbers", "5 × 5 = 25 pairs."], ["P(never) = **{25|36}**", "Out of 36."], ["P(at least once) = 1 − {25|36} = **{11|36}**", "The other side."]],
            ["Example", "Throwing one die **twice** is the same as throwing **two** dice together."],
            ["Careful", "There are 11 possible sums, but they're **not** equally likely. So P(sum 2) isn't {1|11}. It's {1|36}."],
            ["Sum", "Two dice are thrown. What is P(sum 8)?", "{5|36}", "(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)", "5 pairs.", [["1/11", "idea", "The sums aren't equally likely. Count pairs out of 36."], ["1/12", "calc", "(5, 3) and (6, 2) count too, so there are 5 pairs."], ["1/6", "calc", "(4, 4) counts only once."]]],
            ["Sum", "Two dice are thrown. What is P(the same number on both)?", "{1|6}", "(1, 1), (2, 2), …", "{6|36}.", [["1/36", "calc", "There are six such pairs."]]]
        ],
        tell: ["What do you know about throwing two dice?", [
            "**36** equally likely outcomes, written as **pairs**. (1, 4) and (4, 1) are different.",
            "**7** is the most likely sum (6 ways). 2 and 12 are the rarest (1 way each).",
            "The **sums** aren't equally likely.",
            "**No 5**: 5 × 5 = 25 pairs. **At least one 5**: {11|36}.",
            "One die twice = two dice once."
        ]]
    },
    {
        title: "Numbers, spinners and faulty bulbs",
        see: { kind: 'worked', q: 'Discs are numbered 1 to 60. One is drawn. Find P(two-digit number), P(perfect square) and P(divisible by 5).', lines: [['Two digits: 10 to 60, that is 60 − 9 = 51', '{51|60} = {17|20}'], ['Squares: 1, 4, 9, 16, 25, 36, 49, that is 7', '{7|60}. Don\'t forget 1.'], ['By 5: 60 ÷ 5 = 12', '{12|60} = {1|5}']] },
        read: [
            ["Careful", "From 10 to 60 there are **51** numbers, not 50. Last − first **+ 1**."],
            ["Worked", "A spinner points at one of 1 to 8. Find P(odd), P(more than 2) and P(less than 9).", ["Odd: 1, 3, 5, 7. {4|8} = **{1|2}**", "Count."], ["More than 2: 3 to 8. {6|8} = **{3|4}**", "Six numbers."], ["Less than 9: all. **1**", "A sure event."]],
            ["Worked", "A lot has 25 bulbs, and 5 are faulty. One is taken out. What is P(faulty)? It's a good one, and it isn't put back. Now P(good)?", ["P(faulty) = {5|25} = **{1|5}**", "First draw."], ["Left: 24 bulbs, and 19 of them good", "One good one is gone. **Both numbers change.**"], ["P(good) = **{19|24}**", "Second draw."]],
            ["Words", ["Not replaced", "It's **not put back**. So there's one less for the next draw."], ["Defective", "Faulty"]],
            ["Worked", "12 faulty pens got mixed with 132 good ones. Find P(good).", ["All: 132 + 12 = 144", "132 is **not** the total."], ["{132|144} = **{11|12}**", "Cancel by 12."]],
            ["Worked", "A die has the letters A, B, C, D, E, A. Find P(A) and P(D).", ["P(A) = {2|6} = **{1|3}**", "A is there **twice**."], ["P(D) = **{1|6}**", "Once."]],
            ["Think", "A lot has 144 pens, 20 of them faulty. Nuri buys only a good one. What is P(she buys it)?", "{124|144} = **{31|36}**. And P(she doesn't) = {20|144} = **{5|36}**. Together they make 1."],
            ["Sum", "Cards are numbered 11 to 40. One is drawn. How many cards are there?", "30", "40 − 11 + 1", "Count both ends.", [["29", "calc", "Both ends count: add 1."]]],
            ["Sum", "So what is P(a multiple of 7) with those cards?", "{2|15}", "14, 21, 28, 35", "{4|30}.", [["1/6", "calc", "14, 21, 28, 35: that's 4. 7 is too small and 42 too big."]]]
        ],
        tell: ["How do you count outcomes with numbered cards and faulty things?", [
            "From a to b there are **b − a + 1** numbers.",
            "**1 is a perfect square**, but it isn't a prime.",
            "**Mixed with**: add the two for the total.",
            "**Not replaced**: the total (and maybe the good ones) goes down by 1.",
            "If a face or letter comes **twice**, count it twice."
        ]]
    },
    {
        title: "When you can't count: lengths and areas",
        see: { kind: 'figure', label: 'A region with a lake in it', at: { A: [60, 30], B: [360, 30], C: [360, 200], D: [60, 200], E: [210, 30], F: [360, 98], G: [210, 98] }, lines: 'AB BC CD DA', put: { E: [0, -12], F: [14, 0], G: [-12, 12] }, texts: [[210, 218, '8 km'], [40, 118, '5 km'], [286, 66, 'lake']], steps: [['The region', 'ABCD', 'Something fell down somewhere in here. Every place is equally likely.'], ['The lake', '*EBFG', 'The favourable part: 4 km by 2 km.']] },
        read: [
            "Sometimes there are **infinitely many** outcomes: every moment in two minutes, every point in a field. You can't count them. But you can **measure** them.",
            ["Equation", "P(E) = {favourable length or area|total length or area}", "The same idea, with measuring instead of counting."],
            ["Worked", "The music stops at any moment within 2 minutes. What is P(it stops in the first half minute)?", ["All: from 0 to 2, a length of 2", "On the number line."], ["Favourable: from 0 to {1|2}", "A length of {1|2}."], ["P = {1|2} ÷ 2 = **{1|4}**", "30 seconds out of 120."]],
            ["Worked", "A helicopter came down somewhere in a region 8 km by 5 km. A lake in it is 4 km by 2 km. What is P(it's in the lake)?", ["Region: 40 km². Lake: 8 km²", "Areas."], ["P = {8|40} = **{1|5}**", "Cancel."]],
            ["Worked", "A die is dropped on a mat 3 m by 2 m that has a circle with a diameter of 1 m on it. What is P(it lands in the circle)?", ["Mat: 6 m²", "3 × 2."], ["Circle: π × ({1|2})² = {π|4} m²", "The **radius** is {1|2}."], ["P = {π|4} ÷ 6 = **{π|24}**", "About 0.13."]],
            "The book marks these as not for the exam, but they're the same idea and quite quick.",
            ["Think", "Why can't we use the ordinary formula here?", "There are infinitely many points, so both the top and the bottom would be infinite."],
            ["Sum", "A bus comes at any moment in the next 20 minutes. What is P(it comes in the first 5)?", "{1|4}", "{5|20}", "Cancel.", [["1/5", "calc", "{5|20} is a quarter."], ["3/4", "read", "That's after the first 5 minutes."]]],
            ["Sum", "A square field is 10 m by 10 m. A pond in it is 5 m by 4 m. A ball lands in the field. What is P(pond)?", "{1|5}", "{20|100}", "Cancel.", [["4/5", "read", "That's P(not in the pond)."]]]
        ],
        tell: ["What do you do when there are infinitely many outcomes?", [
            "**Measure** instead of counting.",
            "On a line: **{favourable length|total length}**.",
            "In a region: **{favourable area|total area}**.",
            "Every point must be **equally likely**."
        ]]
    },
    {
        title: "Right or wrong? Judging an argument",
        see: { kind: 'sort', groups: ['Right', 'Wrong'], items: [['Two coins: 2 heads, 2 tails or one of each, so {1|3} each', 1, 'One of each comes in two ways: HT and TH.'], ['A die: odd or even, so {1|2} each', 0, '3 odd and 3 even. Equally likely.'], ['Two dice: 11 sums, so {1|11} each', 1, 'The sums have different numbers of ways.'], ['P(E) = 0.3, so P(not E) = 0.7', 0, 'They add to 1.'], ['A coin showed 5 heads, so tail must come now', 1, 'The coin has no memory. It\'s still {1|2}.'], ['After many trials, the experiment comes close to the theory', 0, 'That\'s what we expect.']], done: 'The first question is always: are the outcomes equally likely?' },
        read: [
            "Exam questions love this: \"Do you agree? Give a reason.\" The answer is nearly always in the two words **equally likely**.",
            ["Order", "To judge an argument:", "List the **real** outcomes.", "Are they **equally likely**?", "Count the ways for each one.", "Say **yes or no**, and give the reason."],
            ["Worked", "\"A die shows an odd or an even number, so P(odd) = {1|2}.\" Right?", ["Odd: 1, 3, 5. Even: 2, 4, 6", "Three each."], ["The two are equally likely.", "That's the reason."], ["**Right.**", "And it's {3|6}."]],
            ["Worked", "\"Two coins give two heads, two tails or one of each, so {1|3} each.\" Right?", ["HH, TT, and HT **or** TH", "The real outcomes: 4."], ["One of each has probability {2|4} = {1|2}", "Not {1|3}."], ["**Wrong.** The three aren't equally likely.", "Give the reason."]],
            ["Think", "You got 5 heads in a row. What is P(head) on the next toss?", "Still **{1|2}**. The coin doesn't remember what happened before."],
            ["Sum", "In a group of 3 students, the probability that 2 of them don't share a birthday is 0.992. What is the probability that 2 do share one?", "0.008", "1 − 0.992", "Complementary events.", [["0.08", "calc", "1 − 0.992 = 0.008."], ["0.8", "calc", "1 − 0.992 = 0.008."]]],
            ["Sum", "A fair coin is tossed 400 times. About how many heads do you expect?", "200", "Half of them.", "P(head) = {1|2}.", [["100", "calc", "Half of 400."], ["400", "idea", "Only about half will be heads."]]]
        ],
        tell: ["How do you decide if a probability argument is correct?", [
            "Write down the **real outcomes**.",
            "Ask: are they **equally likely**?",
            "\"{1|3} each\" for two coins is **wrong**: HT and TH make **two** ways.",
            "Odd or even on a die, {1|2} each, is **right**: 3 and 3.",
            "Each toss is **new**. The coin has no memory."
        ]]
    }
]);
