// Learn deeply, Maths chapter 4: Quadratic Equations. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '4', [
    {
        title: "From a hall to an equation",
        see: { kind: 'figure', label: 'A rectangular hall, x by 2x + 1', at: { A: [70, 60], B: [350, 60], C: [350, 180], D: [70, 180] }, lines: 'AB BC CD DA', rights: 'DAB ABC BCD CDA', texts: [['AB', '2x + 1'], ['BC', 'x', 14]], steps: [['The hall', 'ABCD', 'The length is 1 m more than twice the breadth.'], ['Its area', '*ABCD', 'x(2x + 1) = 300, so 2x² + x − 300 = 0.']] },
        read: [
            ["Think", "A hall has an area of 300 m². Its length is 1 m more than twice its breadth. How would you write that?", "Breadth **x**, length **2x + 1**. Area: x(2x + 1) = 300. Tidy it up: **2x² + x − 300 = 0**."],
            ["Equation", "ax² + bx + c = 0, a ≠ 0", "The **standard form** of a quadratic equation. a, b and c are real numbers."],
            "So a quadratic **equation** is a quadratic **polynomial** put equal to 0. In standard form the powers go **down**: x², then x, then the number.",
            ["Example", "4x − 3x² + 2 = 0 is quadratic. In standard form it's −3x² + 4x + 2 = 0, so a = −3, b = 4, c = 2."],
            ["List", "People have worked on these for thousands of years:", "The **Babylonians** found two numbers from their sum and product.", "**Euclid** used lengths and figures.", "**Brahmagupta** gave a formula for ax² + bx = c.", "**Sridharacharya** found the quadratic formula by completing the square.", "**Al-Khwarizmi** and **Abraham bar Hiyya** studied them too."],
            ["Careful", "Read a, b and c **with their signs**, and only after everything is on one side."],
            ["Sum", "Write 3x² = 5x − 2 in standard form. What is b?", "−5", "Bring 5x to the left.", "3x² − 5x + 2 = 0.", [["5", "sign", "5x changes its sign when it moves."], ["2", "read", "That's c."]]],
            ["Sum", "x(x + 4) = 21 in standard form is x² + 4x + c = 0. What is c?", "−21", "Move 21 to the left.", "x² + 4x − 21 = 0.", [["21", "sign", "It changes sign when it moves."]]]
        ],
        tell: ["What is a quadratic equation? Give its standard form.", [
            "An equation of the form **ax² + bx + c = 0**, a, b, c real, **a ≠ 0**.",
            "**Standard form**: terms in **falling** powers, 0 on the other side.",
            "It's a **degree 2 polynomial = 0**.",
            "**Sridharacharya** gave the formula. **Brahmagupta**, the **Babylonians** and **Euclid** worked on them too."
        ]]
    },
    {
        title: "Is it really quadratic?",
        see: 1,
        read: [
            "Don't judge by how it looks. **Open the brackets and bring everything to one side first.**",
            ["Worked", "Is x(x + 1) + 8 = (x + 2)(x − 2) quadratic?", ["x² + x + 8 = x² − 4", "Open both sides."], ["x + 12 = 0", "The x² **cancels**."], ["**Not quadratic.** It's linear.", "It only looked quadratic."]],
            ["Worked", "Is (x + 2)³ = x³ − 4 quadratic?", ["x³ + 6x² + 12x + 8 = x³ − 4", "(a + b)³ = a³ + 3a²b + 3ab² + b³."], ["6x² + 12x + 12 = 0", "The x³ **cancels**."], ["x² + 2x + 2 = 0. **Quadratic!**", "It only looked cubic."]],
            ["Think", "What is the quickest thing to look at?", "Only the **highest powers** on both sides. Do they cancel? What's left on top?"],
            ["Table", ["Useful to remember", ""], ["(a + b)²", "a² + 2ab + b²"], ["(a − b)²", "a² − 2ab + b²"], ["(a − b)³", "a³ − 3a²b + 3ab² − b³"]],
            ["Sum", "Is (x − 2)(x + 1) = (x − 1)(x + 3) quadratic? Yes or no", "no/nope/not quadratic", "Open both sides.", "x² − x − 2 = x² + 2x − 3. The x² cancels.", [["yes", "idea", "Open the brackets. What happens to x²?"]]],
            ["Sum", "Is (x + 1)³ = x³ + 5x quadratic? Yes or no", "yes/yeah/it is", "Open the bracket. What happens to x³?", "3x² + 3x + 1 − 5x = 0 is left.", [["no", "idea", "x³ cancels, and 3x² stays."]]]
        ],
        tell: ["How do you check if an equation is quadratic?", [
            "**Open the brackets** and move everything to **one side**.",
            "If the highest power left is **2**, it's quadratic.",
            "x² can **cancel**: it looked quadratic but is **linear**.",
            "x³ can **cancel**: it looked cubic but is **quadratic**."
        ]]
    },
    {
        title: "Turning stories into quadratics",
        see: { kind: 'worked', q: 'A train goes 480 km. If it were 8 km/h slower, it would take 3 hours more. Form the equation.', lines: [['Speed x km/h, time {480|x} h', 'time = distance ÷ speed'], ['{480|x − 8} − {480|x} = 3', 'Slower takes longer, by 3 hours.'], ['480 × 8 = 3x(x − 8)', 'Multiply by x(x − 8).'], ['x² − 8x − 1280 = 0', 'Divide by 3 and tidy.']] },
        read: [
            ["Order", "Every time:", "Name one thing **x**. Say what it is, with its unit.", "Write **everything else** with x.", "Find the sentence that gives an **equation**.", "Bring it to standard form."],
            ["Worked", "Two friends have 45 marbles together. Each loses 5. Now the product of their marbles is 124. Form an equation.", ["One has x, the other has 45 − x", "Together they have 45."], ["After losing: x − 5 and 40 − x", "45 − x − 5 = 40 − x. **Both** lose 5."], ["(x − 5)(40 − x) = 124", "The product."], ["−x² + 45x − 200 = 124", "Open it."], ["**x² − 45x + 324 = 0**", "Move 124 and change all signs."]],
            ["Example", "A workshop makes x toys a day. Each costs 55 − x rupees to make, and the day's cost is ₹750: x(55 − x) = 750, so **x² − 55x + 750 = 0**."],
            ["Table", ["Words", "With x"], ["Two consecutive positive integers", "x and x + 1"], ["Length is 1 more than twice the breadth", "x and 2x + 1"], ["Mother is 26 years older. In 3 years…", "x + 3 and x + 29"], ["8 km/h less", "x − 8"]],
            ["Sum", "The product of two consecutive positive integers is 306. So x² + x + c = 0. What is c?", "−306", "x(x + 1) = 306", "x² + x − 306 = 0.", [["306", "sign", "Move it to the left."]]],
            ["Sum", "A plot's length is 1 m more than twice its breadth x. Its area is 528 m². So 2x² + x − 528 = 0. What is the coefficient of x²?", "2", "x(2x + 1)", "x × 2x = 2x².", [["1", "read", "That's for x."]]]
        ],
        tell: ["How do you turn a story into a quadratic equation?", [
            "Let **x** be one unknown and **say what it is**.",
            "Write the **other things with x**.",
            "Use the sentence about the **product, area, cost or time**.",
            "**time = {distance|speed}**, and slower means **more** time.",
            "Tidy it into **ax² + bx + c = 0**."
        ]]
    },
    {
        title: "Roots",
        see: 2,
        read: [
            "A **root** of ax² + bx + c = 0 is a real number α that makes it true: **aα² + bα + c = 0**. We also say α is a **solution**, or that α **satisfies** the equation.",
            ["Example", "For 2x² − 3x + 1 = 0, try x = 1: 2 − 3 + 1 = 0. So 1 is a root."],
            ["Think", "How are the roots of ax² + bx + c = 0 and the zeroes of ax² + bx + c related?", "They're **the same numbers**. We say **zeroes** of a polynomial and **roots** of an equation."],
            "A quadratic polynomial has at most two zeroes. So a quadratic equation has **at most two roots**.",
            ["Worked", "x = {2|3} is a root of kx² − x − 2 = 0. Find k.", ["k × {4|9} − {2|3} − 2 = 0", "Put the root in."], ["{4k|9} = {8|3}", "{2|3} + 2 = {8|3}."], ["k = **6**", "Times 9, then divide by 4."]],
            ["Sum", "Is −3 a root of x² + x − 6 = 0? Yes or no", "yes/yeah/it is", "(−3)² + (−3) − 6", "9 − 3 − 6 = 0.", [["no", "sign", "(−3)² is +9."]]],
            ["Sum", "2 is a root of x² + px − 10 = 0. Find p.", "3", "4 + 2p − 10 = 0", "2p = 6.", [["−3", "sign", "2p = 10 − 4."], ["6", "stop", "That's 2p."]]]
        ],
        tell: ["What is a root of a quadratic equation?", [
            "A real number **α** with **aα² + bα + c = 0**.",
            "**Roots of the equation = zeroes of the polynomial.**",
            "**At most two** roots.",
            "To check a root, **put it in**. To find a missing k, put the root in and solve."
        ]]
    },
    {
        title: "Solving by factorisation",
        see: 3,
        read: [
            ["Think", "Two numbers multiply to 0. What do you know about them?", "**At least one of them is 0.** That's why factorising solves equations."],
            ["Order", "To solve by factorisation:", "Standard form, with **0 on one side**.", "Split the middle term: product **ac**, sum **b**.", "Make two brackets.", "Put **each** bracket equal to 0."],
            ["Worked", "Solve 2x² − 7x + 3 = 0.", ["ac = 6. The numbers: −6 and −1", "They multiply to 6 and add to −7."], ["2x² − 6x − x + 3 = 0", "Split."], ["2x(x − 3) − 1(x − 3) = 0", "The −1 turns +3 into −1 × −3."], ["(2x − 1)(x − 3) = 0", "Same bracket."], ["**x = {1|2} or x = 3**", "Each bracket equal to 0."]],
            ["Worked", "Solve 6x² − x − 2 = 0.", ["ac = −12. The numbers: −4 and 3", "Different signs."], ["6x² + 3x − 4x − 2 = 3x(2x + 1) − 2(2x + 1)", "Group."], ["(3x − 2)(2x + 1) = 0", "So **x = {2|3} or x = −{1|2}**."]],
            ["Careful", "The other side must be **0**. From (x − 1)(x − 2) = 6 you may **not** say x − 1 = 6. Open it and bring the 6 over."],
            ["Sum", "Solve x² − 3x − 10 = 0.", "5 and −2", "Two numbers: product −10, sum −3.", "(x − 5)(x + 2) = 0.", [["−5 and 2", "sign", "x − 5 = 0 gives +5."], ["5 and 2", "sign", "5 × 2 is +10."]]],
            ["Sum", "Solve 2x² + x − 6 = 0.", "{3|2} and −2", "ac = −12. The numbers: 4 and −3.", "(2x − 3)(x + 2) = 0.", [["−3/2 and 2", "sign", "2x − 3 = 0 gives +{3|2}."], ["3 and −2", "stop", "2x = 3. Divide by 2."]]]
        ],
        tell: ["How do you solve a quadratic equation by factorisation?", [
            "Bring it to **ax² + bx + c = 0**.",
            "**Split** bx with two numbers: product **ac**, sum **b**.",
            "Write it as **two brackets = 0**.",
            "If a product is 0, **one of the factors is 0**. So put each bracket = 0.",
            "**Verify** by putting the roots back."
        ]]
    },
    {
        title: "Harder ones: fractions and roots",
        see: { kind: 'worked', q: 'Solve √3x² + 10x + 7√3 = 0.', start: 'What is a × c?', lines: [['ac = √3 × 7√3 = 21', 'The roots multiply to a whole number.'], ['7 and 3', '7 × 3 = 21 and 7 + 3 = 10.'], ['√3x² + 3x + 7x + 7√3 = 0', 'Split the middle.'], ['√3x(x + √3) + 7(x + √3) = 0', '3 = √3 × √3.'], ['x = −√3 or x = −{7|√3}', '(√3x + 7)(x + √3) = 0']] },
        read: [
            ["Worked", "Solve 2x² − x + {1|8} = 0.", ["16x² − 8x + 1 = 0", "Multiply by 8 to lose the fraction."], ["(4x − 1)² = 0", "A perfect square: 16x² = (4x)² and 8x = 2 × 4x × 1."], ["x = **{1|4} and {1|4}**", "The same root, twice."]],
            "When a factor comes **twice**, we say the root is **repeated**, and we write it twice.",
            ["Worked", "Solve 3x² − 2√6x + 2 = 0.", ["ac = 6, and −√6 × −√6 = 6", "They add to −2√6."], ["3x² − √6x − √6x + 2", "Split."], ["√3x(√3x − √2) − √2(√3x − √2)", "3 = √3 × √3 and √6 = √3 × √2."], ["(√3x − √2)² = 0", "The same bracket twice."], ["x = **√({2|3}) and √({2|3})**", "√2 ÷ √3."]],
            ["Careful", "Break whole numbers into roots to see the shared factor: **2 = √2 × √2**, **5 = √5 × √5**, **3√2 = √3 × √3 × √2**."],
            ["Think", "How do you choose the split when there are roots?", "Work out **ac** first. The roots usually disappear. Then it's an ordinary search."],
            ["Sum", "Solve 100x² − 20x + 1 = 0. Both roots are", "{1|10}", "(10x − 1)² = 0", "10x = 1.", [["−1/10", "sign", "10x − 1 = 0."], ["10", "idea", "10x = 1, so divide by 10."]]],
            ["Sum", "In √2x² + 7x + 5√2 = 0, which two numbers split the 7? Write both.", "2 and 5", "ac = √2 × 5√2 = 10", "2 × 5 = 10 and 2 + 5 = 7.", [["1 and 10", "calc", "They add to 11."], ["1 and 6", "calc", "They must multiply to 10."]]]
        ],
        tell: ["How do you factorise when there are fractions or roots?", [
            "**Fractions**: multiply the whole equation to clear them.",
            "**Roots**: work out **ac**. It's usually a whole number.",
            "Write numbers as **√a × √a** to find the shared factor.",
            "If the same bracket comes twice, the root is **repeated**. Write it twice."
        ]]
    },
    {
        title: "The quadratic formula",
        see: 4,
        read: [
            ["Equation", "x = {−b ± √(b² − 4ac)|2a}", "The **quadratic formula**. It works when b² − 4ac ≥ 0."],
            ["Order", "To use it:", "Standard form. Write **a, b, c** with their signs.", "Work out **b² − 4ac** on its own line.", "Put it in and take the root.", "**±** gives two answers. Write both."],
            ["Worked", "Solve 2x² − 6x + 3 = 0.", ["a = 2, b = −6, c = 3", "Signs included."], ["b² − 4ac = 36 − 24 = 12", "(−6)² = +36."], ["x = {6 ± √(12)|4}", "−b = +6, and 2a = 4."], ["x = {6 ± 2√3|4}", "√(12) = √(4 × 3) = 2√3."], ["**x = {3 + √3|2} or x = {3 − √3|2}**", "Divide top and bottom by 2."]],
            ["Think", "Where does the formula come from?", "From **completing the square** on ax² + bx + c = 0, once and for all. **Sridharacharya** did it about a thousand years ago."],
            ["Careful", "**All** of the top is divided by 2a, not only the root. And −4ac turns into **plus** when a or c is negative."],
            ["Sum", "x² + 7x − 60 = 0. Work out b² − 4ac.", "289", "49 − 4 × 1 × (−60)", "49 + 240 = 289 = 17².", [["−191", "sign", "−4 × −60 is +240."], ["17", "stop", "That's the root. The question is before the root."]]],
            ["Sum", "So what are the roots of x² + 7x − 60 = 0?", "5 and −12", "{−7 ± 17|2}", "{10|2} = 5 and {−24|2} = −12.", [["−5 and 12", "sign", "−b is −7."], ["10 and −24", "stop", "Divide by 2a = 2."]]]
        ],
        tell: ["State the quadratic formula and how to use it.", [
            "**x = {−b ± √(b² − 4ac)|2a}**, if **b² − 4ac ≥ 0**.",
            "Write **a, b, c with signs** first.",
            "Work out **b² − 4ac** on its own line.",
            "**Everything** on top is over 2a. **±** gives **two** roots.",
            "It comes from **completing the square**."
        ]]
    },
    {
        title: "The discriminant",
        see: 5,
        read: [
            ["Equation", "Discriminant D = b² − 4ac", "It decides what kind of roots there are, **before** you solve."],
            ["Table", ["b² − 4ac", "Roots", "The curve"], ["**> 0**", "**Two distinct real** roots", "Cuts the x-axis twice"], ["**= 0**", "**Two equal real** roots, each −{b|2a}", "Touches it once"], ["**< 0**", "**No real** roots", "Never meets it"]],
            ["Think", "Why are there no real roots when it's negative?", "The formula needs √(b² − 4ac). **No real number has a negative square.**"],
            ["Worked", "Find the nature of the roots of 3x² − 4√3x + 4 = 0. If they're real, find them.", ["D = (−4√3)² − 4 × 3 × 4", "a = 3, b = −4√3, c = 4."], ["= 48 − 48 = 0", "(4√3)² = 16 × 3."], ["Two equal real roots", "D = 0."], ["Each is −{b|2a} = {4√3|6} = **{2√3|3}**", "Write it twice: {2√3|3}, {2√3|3}."]],
            ["Careful", "\"Nature of the roots\" wants the **words**: two distinct real roots, two equal real roots, or no real roots. The number D alone isn't the answer."],
            ["Sum", "What is the discriminant of 2x² − 4x + 3 = 0?", "−8", "16 − 4 × 2 × 3", "16 − 24. So there are no real roots.", [["40", "sign", "4ac is taken away."], ["8", "sign", "16 − 24 is negative."], ["−40", "sign", "(−4)² is +16."]]],
            ["Sum", "How many different real roots does 9x² + 6x + 1 = 0 have?", "1", "36 − 36", "D = 0, so the two roots are equal: −{1|3}.", [["2", "idea", "D = 0, so the two are the same."], ["0", "idea", "That's when D is negative."]]]
        ],
        tell: ["What is the discriminant and what does it tell you?", [
            "**D = b² − 4ac.**",
            "**D > 0**: two **distinct** real roots.",
            "**D = 0**: two **equal** real roots, each **−{b|2a}**.",
            "**D < 0**: **no real** roots, because you can't take the root of a negative number."
        ]]
    },
    {
        title: "Find k, and is it possible?",
        see: 6,
        read: [
            ["Table", ["The question says", "You write"], ["**Equal** roots", "b² − 4ac **= 0**"], ["**Real** roots", "b² − 4ac **≥ 0**"], ["**No real** roots", "b² − 4ac **< 0**"]],
            ["Worked", "For which k does kx(x − 2) + 6 = 0 have equal roots?", ["kx² − 2kx + 6 = 0", "Open the bracket first. a = k, b = −2k, c = 6."], ["4k² − 24k = 0", "b² − 4ac = 0."], ["4k(k − 6) = 0, so k = 0 or k = 6", "Take out 4k."], ["**k = 6**", "k = 0 would leave 6 = 0, with no x² at all. Reject it."]],
            ["Worked", "Is a rectangular park with perimeter 80 m and area 400 m² possible?", ["Length + breadth = 40, so x and 40 − x", "Half the perimeter."], ["x(40 − x) = 400, so x² − 40x + 400 = 0", "The area."], ["D = 1600 − 1600 = 0", "Real, so it's **possible**."], ["x = 20 m and 40 − x = 20 m", "It's a **square**."]],
            ["Worked", "Two friends' ages add to 20. Four years ago the product was 48. Possible?", ["x and 20 − x now, x − 4 and 16 − x then", "Both were 4 years younger."], ["(x − 4)(16 − x) = 48, so x² − 20x + 112 = 0", "Open and tidy."], ["D = 400 − 448 = −48", "Negative."], ["**Not possible**", "No real roots, so no such ages exist."]],
            ["Sum", "2x² + kx + 2 = 0 has equal roots. Find the positive value of k.", "4", "k² − 16 = 0", "k = 4 or −4.", [["16", "stop", "That's k²."], ["−4", "read", "The question wants the positive one."]]],
            ["Sum", "x² − 6x + k = 0 has real roots. What is the greatest value of k?", "9", "36 − 4k ≥ 0", "4k ≤ 36.", [["36", "stop", "4k ≤ 36. Divide by 4."]]]
        ],
        tell: ["How do you use the discriminant in k questions and \"is it possible\" questions?", [
            "**Equal roots: D = 0. Real roots: D ≥ 0. No real roots: D < 0.**",
            "Get **standard form first**, then read a, b, c.",
            "**Reject k = 0** if it kills the x² term.",
            "**Is it possible?** Form the equation. **D ≥ 0: yes**, then solve it. **D < 0: no.**"
        ]]
    },
    {
        title: "Solving the stories",
        see: 7,
        read: [
            ["Worked", "Solve the hall: 2x² + x − 300 = 0.", ["ac = −600. The numbers: 25 and −24", "They add to 1."], ["2x² − 24x + 25x − 300 = (x − 12)(2x + 25)", "Group."], ["x = 12 or x = −12.5", "Both solve the equation."], ["Breadth **12 m**, length 2 × 12 + 1 = **25 m**", "A breadth **can't be negative**, so −12.5 is rejected. Check: 12 × 25 = 300 ✓"]],
            ["Worked", "A right triangle's height is 7 cm less than its base. The hypotenuse is 13 cm. Find the sides.", ["x² + (x − 7)² = 13²", "Pythagoras, with base x."], ["2x² − 14x − 120 = 0, so x² − 7x − 60 = 0", "Divide by 2."], ["(x − 12)(x + 5) = 0", "−12 and 5."], ["Base **12 cm**, height **5 cm**", "x = −5 is rejected."]],
            ["Worked", "A pole stands on the edge of a round park 13 m across. Its distances from two opposite gates differ by 7 m. Find them.", ["BP = x and AP = x + 7", "P is the pole, A and B the gates."], ["Angle APB = 90°", "**An angle in a semicircle** is a right angle."], ["(x + 7)² + x² = 169, so x² + 7x − 60 = 0", "Pythagoras again."], ["x = 5 (−12 is rejected)", "D = 289, so it is possible."], ["**5 m and 12 m**", "From gates B and A."]],
            ["Think", "Both roots are positive. Which one do you keep?", "Maybe **both**. With 45 marbles you get 9 and 36: one friend had 9 and the other 36. Test each in the story."],
            ["Sum", "Two numbers add to 27 and multiply to 182. What is the smaller one?", "13", "x(27 − x) = 182", "x² − 27x + 182 = (x − 13)(x − 14).", [["14", "read", "That's the bigger one."], ["13 and 14", "read", "Give only the smaller."]]],
            ["Sum", "The squares of two consecutive positive integers add to 365. What is the smaller one?", "13", "x² + (x + 1)² = 365", "x² + x − 182 = (x + 14)(x − 13). And 169 + 196 = 365 ✓", [["14", "read", "That's the bigger one."], ["−14", "read", "They're positive."]]],
            ["Sum", "On one day each pot cost ₹3 more than twice the number of pots, and all of them cost ₹90. How many pots?", "6", "x(2x + 3) = 90", "2x² + 3x − 90 = (x − 6)(2x + 15). Each cost ₹15.", [["15", "read", "That's the cost of one pot."], ["−15/2", "read", "A number of pots can't be negative."]]]
        ],
        tell: ["What do you do after you've found the roots in a word problem?", [
            "**Test both roots** in the story.",
            "**Reject** negative lengths, ages, speeds or numbers of things, and **say why**.",
            "**Answer the question**: find the other quantity too, with **units**.",
            "For right triangles use **Pythagoras**. The **angle in a semicircle is 90°**.",
            "Check at the end."
        ]]
    },
    {
        title: "Speed, distance and time",
        see: { kind: 'worked', q: 'Finish it: x² − 8x − 1280 = 0.', lines: [['D = 64 + 5120 = 5184', '5184 = 72².'], ['x = {8 ± 72|2}', 'The formula.'], ['x = 40 or x = −32', '−32 is rejected.'], ['40 km/h', 'Check: 480 ÷ 40 = 12 h and 480 ÷ 32 = 15 h ✓']] },
        read: [
            ["Equation", "time = {distance|speed}", "**Slower** speed: smaller bottom, **longer** time."],
            ["Order", "Every train, bus or boat question:", "Let the speed be **x**.", "Write both times as fractions.", "**Longer time − shorter time = the difference.**", "Multiply by both bottoms.", "Solve, and reject the negative speed."],
            ["Worked", "A bus goes 360 km. At 5 km/h more it would take 1 hour less. Find its speed.", ["{360|x} − {360|x + 5} = 1", "The usual time is longer."], ["360(x + 5) − 360x = x(x + 5)", "Multiply by x(x + 5)."], ["1800 = x² + 5x, so x² + 5x − 1800 = 0", "360x cancels."], ["(x + 45)(x − 40) = 0", "45 × 40 = 1800."], ["**40 km/h**", "Check: 9 h and 8 h ✓"]],
            ["Table", ["Boat", "Speed"], ["**Upstream** (against the water)", "boat − stream"], ["**Downstream** (with the water)", "boat + stream"]],
            ["Careful", "If the difference is in **minutes**, change it to hours: 30 minutes = {1|2} hour."],
            ["Sum", "A boat goes 18 km/h in still water. The stream flows at x km/h. It takes 1 hour more to go 24 km up than to come back down. Find x.", "6", "{24|18 − x} − {24|18 + x} = 1", "48x = 324 − x², so x² + 48x − 324 = (x + 54)(x − 6).", [["54", "sign", "The positive root is 6."], ["−54", "read", "A speed can't be negative."]]],
            ["Sum", "A car covers 300 km at x km/h. Write the time in hours.", "{300|x}", "time = distance ÷ speed", "300 ÷ x.", [["300x", "idea", "Divide by the speed."], ["x/300", "idea", "Distance goes on top."]]]
        ],
        tell: ["How do you solve speed problems with quadratics?", [
            "**time = {distance|speed}**.",
            "**Longer time − shorter time = difference**, in the **same unit**.",
            "Multiply by **both denominators**, then solve the quadratic.",
            "**Upstream = boat − stream. Downstream = boat + stream.**",
            "**Reject** the negative speed."
        ]]
    }
]);
