// Learn deeply, Maths chapter 1: Real Numbers. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '1', [
    {
        title: "Primes build every number",
        see: 1,
        read: [
            "A **prime** has exactly two factors: 1 and itself. A **composite** number has more than two. And 1 is neither.",
            "Multiply some primes and you build a new number: 2 × 3 × 7 = 42. You may use a prime more than once: 2 × 2 × 3 × 7 = 84.",
            ["Think", "There are endlessly many primes. What can you build if you may use any of them, as often as you like?", "**Every composite number.** Nobody has to be left out. That is the big idea of this chapter."],
            "Going the other way, from the number back to its primes, is called **prime factorisation**. A **factor tree** does it: keep splitting until only primes are left.",
            ["Worked", "Write 2520 as a product of primes.", ["2520 = 2 × 2 × 2 × 315", "Divide by 2 for as long as it's even."], ["315 = 3 × 3 × 35", "3 + 1 + 5 = 9, so 3 divides it."], ["35 = 5 × 7", "Both are primes, so stop."], ["**2520 = 2³ × 3² × 5 × 7**", "Smallest prime first, and powers for repeated primes."]],
            ["Careful", "For a big odd number, don't give up after 3 and 5. Try 7, 11, 13, 17, 19… in order. You can stop at the **square root** of the number."],
            ["Sum", "2431 = 11 × 13 × p. Which prime is p?", "17", "11 × 13 = 143. Divide 2431 by it.", "143 × 17 = 2431.", [["187", "stop", "187 is 11 × 17. Divide by 11 too."]]],
            ["Sum", "In 4725 = 3ᵃ × 5² × 7, what is a?", "3", "Divide 4725 by 25, then by 7.", "4725 ÷ 25 ÷ 7 = 27 = 3³.", [["27", "stop", "27 is the whole power. How many 3s make it?"], ["9", "idea", "27 is 3 × 3 × 3. Count the 3s."]]]
        ],
        tell: ["What is prime factorisation, and how do you do it?", [
            "A **prime** has exactly two factors. A **composite** number has more. **1 is neither.**",
            "There are **infinitely many** primes, and they build every composite number.",
            "**Prime factorisation** means writing a number as a product of primes, with a **factor tree** or by dividing.",
            "Write the primes from **small to large**, with **powers** for repeated ones.",
            "For hard ones, try 7, 11, 13, 17… up to the **square root**."
        ]]
    },
    {
        title: "The Fundamental Theorem of Arithmetic",
        see: { kind: 'worked', q: 'Two people factorise 180. Do they get the same primes?', lines: [['180 = 18 × 10 = (2 × 3 × 3) × (2 × 5)', 'One starts with 18 × 10.'], ['180 = 4 × 45 = (2 × 2) × (3 × 3 × 5)', 'The other starts with 4 × 45.'], ['Both: 2² × 3² × 5', 'A different path, the same primes.']] },
        read: [
            ["Think", "You split 180 as 18 × 10. Your friend splits it as 4 × 45. Will you end with different primes?", "No. Both of you end with two 2s, two 3s and one 5. It happens every single time."],
            "**Fundamental Theorem of Arithmetic:** every composite number can be written as a product of primes, and this way is **unique**, apart from the **order** of the primes.",
            ["List", "It says two things:", "You **can** always do it.", "There is **only one** answer. 2 × 3 × 5 and 5 × 2 × 3 count as the same."],
            "If we agree to write the primes in rising order, even the order is fixed: x = p₁ × p₂ × … × pₙ, with p₁ ≤ p₂ ≤ … ≤ pₙ.",
            "**Unique** is the word that does all the work. If 180 = 2² × 3² × 5, then 7 can **never** appear in it, however you split it.",
            ["Words", ["Euclid", "Wrote an early form of it in his book, the Elements"], ["Carl Friedrich Gauss", "Gave the first correct proof. He's called the Prince of Mathematicians."]],
            ["Sum", "A number is 2³ × 7. Does 5 divide it? Yes or no", "no/nope/it does not/never", "Is 5 one of its primes?", "The primes are only 2 and 7, and the factorisation is unique.", [["yes", "idea", "Look at its primes: 2 and 7 only."]]],
            ["Sum", "What number is 2² × 3 × 11?", "132", "Do the power first: 2² = 4.", "4 × 3 × 11 = 132.", [["66", "calc", "2² is 4, not 2."]]]
        ],
        tell: ["State the Fundamental Theorem of Arithmetic and say what unique means.", [
            "**Every composite number can be written as a product of primes.**",
            "This factorisation is **unique**, **apart from the order** of the primes.",
            "So a prime that isn't in the factorisation can **never divide** the number.",
            "**Gauss** gave the first correct proof. An early form is in **Euclid's Elements**."
        ]]
    },
    {
        title: "Can it ever end in 0?",
        see: { kind: 'sort', groups: ['Can end in 0', 'Never ends in 0'], items: [['20ⁿ', 0, '20 = 2² × 5. It has both 2 and 5.'], ['8ⁿ', 1, 'Only 2s. There is no 5.'], ['15ⁿ', 1, '3 and 5. There is no 2.'], ['10ⁿ', 0, '10 = 2 × 5.'], ['6ⁿ', 1, '2 and 3. There is no 5.'], ['14ⁿ', 1, '2 and 7. There is no 5.']], done: 'You need a 2 and a 5 to make a 10.' },
        read: [
            ["Think", "What must be true of a number that ends in 0?", "10 divides it. So **both 2 and 5** are in its prime factorisation."],
            ["Proof", "Show that 8ⁿ can never end in 0, for any natural number n.", ["If 8ⁿ ended in 0, then 5 would divide it.", "Ending in 0 means 10 divides it, and 10 = 2 × 5."], ["But 8ⁿ = (2³)ⁿ = 2³ⁿ", "Break 8 into primes."], ["The only prime in 8ⁿ is 2.", "By the **uniqueness** in the Fundamental Theorem of Arithmetic, no other prime can be there."], ["So 5 doesn't divide 8ⁿ, and **8ⁿ never ends in 0**.", "That's the whole proof."]],
            ["Example", "The same idea works for 6ⁿ = 2ⁿ × 3ⁿ (no 5) and for 15ⁿ = 3ⁿ × 5ⁿ (no 2)."],
            ["Careful", "Trying n = 1, 2, 3, 4 is **not** a proof. You can't try them all. Write the word **unique**, because that's where the marks are."],
            ["Sum", "Which prime is missing from 21ⁿ × 2, so that it can't end in 0?", "5", "Ending in 0 needs a 2 and one more prime.", "The primes are 2, 3 and 7. There's no 5.", [["2", "read", "There is a 2 already."]]],
            ["Sum", "Can 12ⁿ end in 5? Yes or no", "no/nope/never", "Which prime must it have?", "12 = 2² × 3, so 5 never divides 12ⁿ.", [["yes", "idea", "Ending in 5 needs the prime 5. Is it in 12?"]]]
        ],
        tell: ["Prove that 6ⁿ can't end in the digit 0.", [
            "A number that ends in 0 is divisible by 10, so it has **both 2 and 5** as primes.",
            "**6ⁿ = 2ⁿ × 3ⁿ**. Its only primes are 2 and 3.",
            "By the **uniqueness** in the Fundamental Theorem of Arithmetic, there is **no 5**.",
            "So 6ⁿ **never ends in 0**, for any natural number n."
        ]]
    },
    {
        title: "Show that it's composite",
        see: { kind: 'worked', q: 'Is 3 × 5 × 11 + 11 prime or composite?', lines: [['3 × 5 × 11 + 11', 'Both parts have an 11.'], ['= 11 × (3 × 5 + 1)', 'Take it out.'], ['= 11 × 16', 'Two factors, both bigger than 1.'], ['Composite', '11 and 16 divide it.']] },
        read: [
            "A number is **composite** if you can write it as a product of two numbers that are **both bigger than 1**.",
            ["Think", "3 × 5 × 11 + 11 looks long. Do you need to work it out?", "No. Take out the 11 that both parts share: 11 × (15 + 1) = 11 × 16. Done."],
            ["Worked", "Explain why 6 × 5 × 4 × 3 × 2 × 1 + 4 is composite.", ["Both parts contain a 4.", "Look for what they share."], ["= 4 × (6 × 5 × 3 × 2 × 1 + 1)", "Divide each part by 4."], ["= 4 × 181", "6 × 5 × 3 × 2 = 180."], ["It has factors other than 1 and itself, so it is **composite**.", "Write this sentence. It carries a mark."]],
            ["Careful", "When you take a factor out of itself, **1** is left behind, not 0. 11 = 11 × **1**."],
            ["Sum", "7 × 13 × 2 + 13 = 13 × ?", "15", "Divide each part by 13.", "7 × 2 + 1 = 15.", [["14", "calc", "13 ÷ 13 leaves 1. Add it."]]]
        ],
        tell: ["How do you show that a long sum is composite without working it out?", [
            "**Composite** means it's a product of two numbers **bigger than 1**.",
            "Find the **factor both parts share** and take it out.",
            "What's left in the bracket is **+ 1**, not + 0, when you take a number out of itself.",
            "End with: it has factors **other than 1 and itself**, so it's composite."
        ]]
    },
    {
        title: "HCF and LCM from primes",
        see: 2,
        read: [
            ["Words", ["HCF", "**Highest common factor**: the biggest number that divides both"], ["LCM", "**Lowest common multiple**: the smallest number that both divide"]],
            ["Table", ["", "Which primes?", "Which power?"], ["**HCF**", "Only the ones they **share**", "The **smallest** power"], ["**LCM**", "**Every** prime you can see", "The **greatest** power"]],
            ["Worked", "Find the HCF and LCM of 72 and 120.", ["72 = 2³ × 3² and 120 = 2³ × 3 × 5", "Factorise both first."], ["HCF: 2³ × 3 = **24**", "They share 2 and 3. Take the smaller powers."], ["LCM: 2³ × 3² × 5 = **360**", "Take every prime, with its greatest power."], ["24 × 360 = 8640 = 72 × 120 ✓", "A good way to check."]],
            ["Think", "Why does the HCF take the smallest power?", "It has to fit **inside both** numbers. If one has only one 3, you can't take two."],
            ["Careful", "The HCF is never bigger than the smaller number. The LCM is never smaller than the bigger one. If yours is, you swapped them."],
            ["Sum", "Find the HCF of 84 and 90.", "6", "84 = 2² × 3 × 7 and 90 = 2 × 3² × 5.", "They share one 2 and one 3.", [["36", "idea", "You took the greatest powers. The HCF takes the smallest."], ["1260", "read", "That's the LCM."], ["3", "calc", "They share a 2 as well."]]],
            ["Sum", "Find the LCM of 84 and 90.", "1260", "Take every prime with its greatest power.", "2² × 3² × 5 × 7 = 1260.", [["6", "read", "That's the HCF."], ["7560", "idea", "That's just 84 × 90. Divide by the HCF, 6."], ["630", "calc", "You need 2², not 2."]]]
        ],
        tell: ["How do you find the HCF and LCM with prime factorisation?", [
            "**Factorise** both numbers into primes, with powers.",
            "**HCF** = product of the **smallest** power of each **common** prime.",
            "**LCM** = product of the **greatest** power of **every** prime that appears.",
            "HCF ≤ the smaller number. LCM ≥ the bigger number."
        ]]
    },
    {
        title: "The shortcut for two numbers",
        see: 5,
        read: [
            ["Equation", "HCF(a, b) × LCM(a, b) = a × b", "True for **any two** positive integers."],
            ["Think", "Why is it true?", "For each prime, the HCF takes one of the two powers and the LCM takes the other. Together they use up **everything** in a and b, once each."],
            ["Worked", "HCF(210, 462) = 42. Find the LCM.", ["LCM = {210 × 462|42}", "Product of the numbers, divided by the HCF."], ["= 5 × 462", "210 ÷ 42 = 5. Cancel before you multiply."], ["= **2310**", "Much easier than 97020 ÷ 42."]],
            ["Example", "It also finds a missing number: other number = HCF × LCM ÷ the one you know."],
            ["Sum", "The HCF of two numbers is 13 and their LCM is 455. One of them is 65. Find the other.", "91", "{13 × 455|65}", "455 ÷ 65 = 7, and 13 × 7 = 91.", [["7", "stop", "455 ÷ 65 = 7. Now multiply by 13."], ["35", "idea", "Multiply HCF and LCM, then divide by 65."]]],
            ["Sum", "HCF(96, 404) = 4. Find the LCM.", "9696", "{96 × 404|4}", "96 × 101 = 9696.", [["38784", "stop", "Now divide by the HCF."], ["2424", "calc", "404 ÷ 4 = 101. Then 96 × 101."]]]
        ],
        tell: ["What is the link between HCF, LCM and the two numbers?", [
            "**HCF × LCM = product of the two numbers.**",
            "So **LCM = {a × b|HCF}**.",
            "A missing number = **{HCF × LCM|the other number}**.",
            "Cancel first, multiply after. Use it to **verify** your answers."
        ]]
    },
    {
        title: "Three numbers, and a trap",
        see: { kind: 'worked', q: 'Find the HCF and LCM of 12, 18 and 30.', lines: [['12 = 2² × 3, 18 = 2 × 3², 30 = 2 × 3 × 5', 'Factorise all three.'], ['HCF = 2 × 3 = 6', '2 and 3 are in all three. Smallest powers.'], ['LCM = 2² × 3² × 5 = 180', 'Every prime, greatest powers.'], ['6 × 180 = 1080, but 12 × 18 × 30 = 6480', 'The shortcut breaks!']] },
        read: [
            "With three numbers, the method stays the same. A prime counts for the **HCF** only if it's in **all three**.",
            ["Careful", "**HCF × LCM = product works for two numbers only.** For three numbers it usually fails: with 12, 18 and 30 you get 1080, but the product is 6480."],
            ["Think", "8, 15 and 7 share no prime at all. What is their HCF?", "**1**, never 0. And then the LCM is simply 8 × 15 × 7 = 840."],
            ["Example", "For three numbers there is a longer rule at the end of the book's chapter: LCM(p, q, r) = {p × q × r × HCF(p, q, r)|HCF(p, q) × HCF(q, r) × HCF(p, r)}. For 12, 18, 30 that is {6480 × 6|6 × 6 × 6} = 180. You don't need it if you use primes."],
            ["Sum", "Find the HCF of 24, 36 and 60.", "12", "24 = 2³ × 3, 36 = 2² × 3², 60 = 2² × 3 × 5", "2² × 3 = 12.", [["6", "calc", "All three have 2², not just 2."], ["360", "read", "That's the LCM."], ["72", "idea", "Take the smallest powers."]]],
            ["Sum", "Find the LCM of 24, 36 and 60.", "360", "Greatest powers: 2³, 3² and 5.", "8 × 9 × 5 = 360.", [["12", "read", "That's the HCF."], ["180", "calc", "24 has 2³. Take the greatest power."]]]
        ],
        tell: ["What changes when there are three numbers?", [
            "**HCF**: primes that are in **all three**, smallest powers.",
            "**LCM**: **every** prime, greatest powers.",
            "**HCF × LCM is not equal to the product** of three numbers.",
            "If they share no prime, the **HCF is 1**."
        ]]
    },
    {
        title: "Which one does the story want?",
        see: 4,
        read: [
            ["Table", ["If the story says", "Use"], ["Meet **again**, ring **together**, **next time**", "**LCM**"], ["**Smallest** number that can be divided by all", "**LCM**"], ["**Largest** tile, **longest** tape, **greatest** number that divides", "**HCF**"], ["**Maximum** number of equal groups", "**HCF**"]],
            ["Worked", "Two cyclists start together on a round track. One takes 12 minutes for a round and the other 16. When do they next meet at the start?", ["They meet at a time both 12 and 16 divide.", "So it's a multiple of both."], ["12 = 2² × 3 and 16 = 2⁴", "The **first** such time is the LCM."], ["LCM = 2⁴ × 3 = **48 minutes**", "By then they've done 4 and 3 rounds."]],
            ["Worked", "A floor is 360 cm by 480 cm. What is the largest square tile that covers it with no cutting?", ["The side must divide both 360 and 480.", "Dividing both means a common factor."], ["360 = 2³ × 3² × 5 and 480 = 2⁵ × 3 × 5", "We want the **largest**, so the HCF."], ["HCF = 2³ × 3 × 5 = **120 cm**", "That's 3 × 4 = 12 tiles."]],
            ["Careful", "Ask yourself: should the answer be **bigger** than the numbers (LCM) or **smaller** (HCF)? The cyclists can't meet after 4 minutes."],
            ["Sum", "Three bells ring every 6, 8 and 12 minutes. They ring together now. After how many minutes do they next ring together?", "24", "You want a time that 6, 8 and 12 all divide.", "LCM = 2³ × 3 = 24.", [["2", "idea", "That's the HCF. They must all ring again, so the time is longer."], ["576", "idea", "That's the product. Use the greatest powers of 2 and 3."], ["48", "calc", "Is there a smaller one? Try 24."]]],
            ["Sum", "48 pens and 60 pencils go into equal packets, each the same, with none left. What is the greatest number of packets?", "12", "The number must divide both 48 and 60.", "HCF(48, 60) = 12. Each has 4 pens and 5 pencils.", [["240", "idea", "That's the LCM. You can't make more packets than pens."], ["6", "calc", "It works, but is it the greatest?"]]]
        ],
        tell: ["How do you know if a story needs the HCF or the LCM?", [
            "**LCM**: when things happen **together again**, or the **smallest** number they all divide.",
            "**HCF**: **largest** size or **greatest** number of **equal groups**.",
            "Check: an LCM answer is **bigger** than the numbers, an HCF answer is **smaller**."
        ]]
    },
    {
        title: "Numbers that are never fractions",
        see: 6,
        read: [
            "A **rational** number can be written as {p|q}, where p and q are **integers** and **q is not 0**. An **irrational** number can't be written that way, whatever you try.",
            ["List", "Some irrational numbers:", "√2, √3, √(15)", "π", "0.10110111011110… (it never stops and never repeats)"],
            "Rational and irrational numbers together make the **real numbers**.",
            ["Think", "√(49) has a root sign. Is it irrational?", "No. It's 7, which is {7|1}. Only roots of numbers that **aren't perfect squares** are irrational."],
            ["Careful", "{22|7} is rational, but **π isn't**. {22|7} is only close to π."],
            ["Example", "The primes of q even tell you about decimals. In lowest terms, {p|q} stops if q has **only 2s and 5s**, like {3|8} = 0.375. Otherwise it repeats, like {1|3}."],
            ["Sum", "Is 0.363636… rational or irrational?", "rational/a rational/rational number", "Does it repeat?", "It repeats, so it's rational: {4|11}.", [["irrational", "idea", "An irrational decimal never repeats. This one does."]]],
            ["Sum", "Is √(20) rational or irrational?", "irrational/an irrational/irrational number", "Is 20 a perfect square?", "20 isn't a perfect square. √(20) = 2√5.", [["rational", "idea", "4 × 4 = 16 and 5 × 5 = 25. 20 isn't a perfect square."]]]
        ],
        tell: ["What is the difference between rational and irrational numbers?", [
            "**Rational**: can be written as **{p|q}**, p and q integers, **q ≠ 0**.",
            "**Irrational**: **can't** be written as {p|q}.",
            "Examples of irrational: **√2, √3, √(15), π, 0.1011011101111…**",
            "The root of a **perfect square** is rational.",
            "Together they make the **real numbers**."
        ]]
    },
    {
        title: "If a prime divides a², it divides a",
        see: { kind: 'worked', q: 'Why must 3 divide a if 3 divides a²?', lines: [['a = p₁ × p₂ × … × pₙ', 'Write a with its primes.'], ['a² = p₁² × p₂² × … × pₙ²', 'Squaring only repeats them. No new prime comes in.'], ['3 is one of the primes of a²', 'It divides a².'], ['So 3 was already a prime of a', 'There was nowhere else for it to come from.']] },
        read: [
            "This small theorem is the key to the big proofs that come next.",
            ["Equation", "If a prime p divides a², then p divides a.", "Here a is a positive integer."],
            ["Think", "12² = 144. Which primes divide 144? Which divide 12?", "2 and 3, both times. Squaring **repeats** the primes of a number, but it never adds new ones."],
            ["Proof", "Let p be a prime that divides a². Show that p divides a.", ["a = p₁p₂…pₙ, where these are primes.", "Write a as a product of primes. They may repeat."], ["a² = p₁²p₂²…pₙ²", "Square it. The same primes, each twice."], ["p is a prime factor of a².", "That's what we were given."], ["So p is one of p₁, p₂, …, pₙ.", "By **uniqueness**, a² has no other primes."], ["So **p divides a**.", "Because p is in the list for a. (The book says this proof isn't for the exam, but you must know the result.)"]],
            ["Careful", "It only works for **primes**. 4 divides 6² = 36, but 4 doesn't divide 6."],
            ["Sum", "5 divides a². Which is the smallest positive number that must divide a?", "5", "Use the theorem with p = 5.", "5 is a prime, so 5 divides a.", [["25", "idea", "25 divides a². The question is about a."]]]
        ],
        tell: ["State the theorem about a prime that divides a², and say why it's true.", [
            "**If p is a prime and p divides a², then p divides a** (a is a positive integer).",
            "Squaring a number **repeats its primes** but adds **no new ones**.",
            "It uses the **uniqueness** in the Fundamental Theorem of Arithmetic.",
            "It works **only for primes**: 4 divides 36, but 4 doesn't divide 6."
        ]]
    },
    {
        title: "Proof: √2 is irrational",
        see: 7,
        read: [
            "We use **proof by contradiction**: pretend the opposite is true, follow it step by step, and run into something impossible. So the opposite was false.",
            ["Words", ["Coprime", "Two numbers with **no common factor except 1**, like 8 and 15"]],
            ["Proof", "√2 is irrational.", ["Suppose √2 is rational.", "Pretend the opposite. This is the sentence you must write first."], ["√2 = {a|b}, where a and b are **coprime** and b ≠ 0", "Any fraction can be cut down until nothing more cancels."], ["b√2 = a, so 2b² = a²", "Multiply by b, then square both sides."], ["2 divides a², so **2 divides a**", "By the theorem: 2 is a prime."], ["Let a = 2c. Then 2b² = 4c², so b² = 2c²", "Put it in and divide by 2."], ["2 divides b², so **2 divides b**", "The same theorem again."], ["a and b both have the factor 2. **Contradiction!**", "We said they were coprime."], ["So our assumption was wrong, and **√2 is irrational**.", "Always finish with this line."]],
            ["Think", "Why do we say a and b are coprime at the start?", "So that there is something to break. Without that word, finding a common factor 2 would be no surprise."],
            ["Order", "Remember it in five moves:", "**Suppose** it's rational: {a|b}, coprime.", "**Square** it.", "2 divides **a**.", "Put in **a = 2c**, so 2 divides **b**.", "**Contradiction**."],
            ["Sum", "If 2b² = a² and a = 2c, then b² =", "2c²", "Put 2c in place of a and square it.", "2b² = 4c², so b² = 2c².", [["4c²", "stop", "That's 2b². Divide by 2."], ["c²", "calc", "(2c)² is 4c², not 2c²."]]]
        ],
        tell: ["Prove that √2 is irrational.", [
            "**Suppose** √2 is rational: √2 = **{a|b}**, a and b **coprime**, b ≠ 0.",
            "Square: **2b² = a²**, so 2 divides a², so **2 divides a**.",
            "Put **a = 2c**: b² = 2c², so **2 divides b** too.",
            "a and b share the factor 2. That **contradicts** coprime.",
            "So the assumption is **wrong**, and √2 is **irrational**."
        ]]
    },
    {
        title: "√3, √5 and every other prime",
        see: { kind: 'worked', q: 'Prove that √5 is irrational.', start: 'The same five moves, with 5.', lines: [['√5 = {a|b}, a and b coprime', 'Suppose it is rational.'], ['5b² = a², so 5 divides a', 'Square it. 5 is a prime.'], ['a = 5c gives b² = 5c²', '5b² = 25c². Divide by 5.'], ['So 5 divides b', 'Same theorem.'], ['5 divides both: contradiction', 'So √5 is irrational.']] },
        read: [
            "The same proof works for √p, whenever **p is a prime**. Only the number changes.",
            ["Proof", "√3 is irrational.", ["Suppose √3 = {a|b}, where a and b are coprime and b ≠ 0.", "Assume the opposite."], ["3b² = a², so 3 divides a², so 3 divides a.", "Square, then use the theorem with p = 3."], ["Let a = 3c. Then 3b² = 9c², so b² = 3c².", "(3c)² = 9c²."], ["So 3 divides b², and 3 divides b.", "The theorem again."], ["3 divides both a and b. This contradicts that they are coprime.", "There's the clash."], ["So **√3 is irrational**.", "Done."]],
            ["Think", "Try this proof on √4. Where does it break?", "At the theorem. 4b² = a² gives \"4 divides a²\", but 4 isn't a prime, so 4 doesn't have to divide a. (With a = 2 it doesn't.) Good: √4 = 2 **is** rational."],
            ["Careful", "Write **why** p divides a: \"because p is a prime and p divides a²\". Skipping that line loses a mark."],
            ["Sum", "In the proof for √7, you put a = 7c into 7b² = a². Then b² =", "7c²", "(7c)² = 49c²", "7b² = 49c², so b² = 7c².", [["49c²", "stop", "That's 7b². Divide by 7."], ["c²", "calc", "(7c)² is 49c²."]]]
        ],
        tell: ["Prove that √5 is irrational.", [
            "Suppose **√5 = {a|b}**, with a and b **coprime**.",
            "**5b² = a²**. 5 is a prime and divides a², so **5 divides a**.",
            "**a = 5c** gives **b² = 5c²**, so **5 divides b**.",
            "Both have the factor 5: **contradiction**. So √5 is irrational.",
            "The same proof works for **√p for every prime p**."
        ]]
    },
    {
        title: "Mixing rational and irrational",
        see: 8,
        read: [
            ["Table", ["Mix", "What you get"], ["Rational **+ or −** irrational", "**Irrational**"], ["Rational (**not 0**) **× or ÷** irrational", "**Irrational**"]],
            "To prove it for one number, you don't repeat the long proof. Get the root **alone** on one side.",
            ["Proof", "4 − √5 is irrational (you may use that √5 is irrational).", ["Suppose 4 − √5 is rational: 4 − √5 = {a|b}, with a, b coprime integers, b ≠ 0.", "Assume the opposite."], ["√5 = 4 − {a|b} = {4b − a|b}", "Leave the root alone on one side."], ["a and b are integers, so {4b − a|b} is **rational**.", "Integers over an integer."], ["So √5 would be rational. But √5 is irrational. **Contradiction.**", "There's the clash."], ["So **4 − √5 is irrational**.", "Done."]],
            ["Proof", "7√2 is irrational.", ["Suppose 7√2 = {a|b}, with a, b coprime and b ≠ 0.", "Assume the opposite."], ["√2 = {a|7b}", "Divide by 7."], ["7, a and b are integers, so {a|7b} is rational.", "But √2 isn't."], ["Contradiction, so **7√2 is irrational**.", "Short and complete."]],
            ["Example", "{1|√3} = {√3|3}. Suppose it's {a|b}: then √3 = {3a|b}, which is rational. Contradiction again."],
            ["Think", "Is irrational + irrational always irrational?", "No! √2 + (−√2) = 0, and √3 × √3 = 3. The rule is only for a **rational mixed with an irrational**."],
            ["Sum", "If 3 + 2√5 = {a|b}, then √5 = {a − 3b|?}. What goes in the box?", "2b", "Take 3 away first: 2√5 = {a − 3b|b}", "Then divide by 2, so the bottom becomes 2b.", [["b", "stop", "That's 2√5. Divide by 2 as well."], ["2", "calc", "The b stays at the bottom too."]]]
        ],
        tell: ["How do you prove that numbers like 3 + 2√5 are irrational?", [
            "Rational **±** irrational is **irrational**. Non-zero rational **× or ÷** irrational is **irrational**.",
            "Suppose it's **{a|b}** and get the **root alone** on one side.",
            "The other side is made of **integers**, so it's rational.",
            "So the root would be rational. That's a **contradiction**.",
            "Irrational with irrational can be **either**: √3 × √3 = 3."
        ]]
    }
]);
