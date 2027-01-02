// Learn deeply, Maths chapter 2: Polynomials. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '2', [
    {
        title: "What counts as a polynomial?",
        see: { kind: 'sort', groups: ['Polynomial', 'Not a polynomial'], items: [['3x² − 5x + 1', 0, 'Powers 2, 1 and 0. All whole numbers.'], ['√x + 2', 1, '√x is x to the power {1|2}.'], ['{1|x − 1}', 1, 'x is at the bottom.'], ['√2x + 7', 0, 'Only the 2 is under the root. The power of x is 1.'], ['x³ − {x|4}', 0, '{1|4} is just a number in front of x.'], ['{1|x² + 2x + 3}', 1, 'x is at the bottom.'], ['9', 0, 'A number on its own is a polynomial of degree 0.']], done: 'Look only at the powers of x. They must be 0, 1, 2, 3…' },
        read: [
            "A **polynomial in x** is a sum of terms like 4x³, −2x and 7. Every power of x must be a **whole number**: 0, 1, 2, 3…",
            ["List", "These are **not** polynomials:", "{1|x − 1}, because x is at the bottom", "√x + 2, because √x isn't a whole power", "{1|x² + 2x + 3}, for the same reason as the first"],
            ["Think", "Is √3 x² + {1|5}x − π a polynomial?", "Yes. The **numbers in front** can be anything real: roots, fractions, π. Only the powers of x matter."],
            ["Words", ["Coefficient", "The number in front of a term. In −5x² it's −5."], ["Constant term", "The term with no x"], ["Degree", "The **highest power** of x"]],
            ["Example", "5x³ − 4x² + x − 2 has degree 3. 2y² − 3y + 4 is a polynomial in y, of degree 2. 7u⁶ − {3|2}u⁴ + 4u² + u − 8 has degree 6."],
            ["Sum", "What is the degree of 4x − 7x⁵ + 2x³?", "5", "Look for the highest power, not the first one.", "The highest power is x⁵.", [["1", "read", "That's the first term. Find the highest power."], ["−7", "read", "That's the coefficient of x⁵."]]],
            ["Sum", "In 2x² − 9x + 4, what is the coefficient of x?", "−9", "Take the sign with it.", "The term is −9x.", [["9", "sign", "The minus belongs to it."], ["2", "read", "That's for x²."]]]
        ],
        tell: ["What is a polynomial, and what is its degree?", [
            "A sum of terms where every power of x is a **whole number**.",
            "**Not** polynomials: x at the **bottom** or **under a root**.",
            "The **coefficients** can be any real numbers, like √3 or {1|5}.",
            "**Degree** = the **highest power** of x."
        ]]
    },
    {
        title: "Linear, quadratic, cubic",
        see: { kind: 'curves', cases: [['Linear', [2, 3], [-1.5], 'Degree 1: a straight line.'], ['Quadratic', [1, -1, -2], [-1, 2], 'Degree 2: a curve with one bend, called a parabola.'], ['Cubic', [1, 0, -4, 0], [-2, 0, 2], 'Degree 3: it can bend twice.']] },
        read: [
            ["Table", ["Degree", "Name", "General form", "Examples"], ["1", "**Linear**", "ax + b", "2x − 3, 3z + 4"], ["2", "**Quadratic**", "ax² + bx + c", "y² − 2, 5x² − x + {1|3}"], ["3", "**Cubic**", "ax³ + bx² + cx + d", "2 − x³, x³"]],
            "In each one, a, b, c and d are **real numbers** and **a is not 0**.",
            ["Think", "Why must a not be 0?", "If a = 0, the highest power disappears. 0x² + 3x + 1 isn't quadratic any more. It's linear."],
            "The word quadratic comes from **quadrate**, which means **square**. Think of x².",
            ["Careful", "Tidy up before you name it. 2x + 5 − x² is **quadratic**, even though 2x is written first."],
            ["Sum", "For which value of k is (k − 2)x² + 3x + 1 not quadratic?", "2", "The coefficient of x² must become 0.", "k − 2 = 0, so k = 2.", [["−2", "sign", "k − 2 = 0 gives +2."], ["0", "idea", "With k = 0 you get −2x², which is still quadratic."]]],
            ["Sum", "Is 3 − x² + x³ linear, quadratic or cubic?", "cubic/a cubic/cubic polynomial", "Find the highest power.", "The highest power is 3.", [["quadratic", "read", "There's an x³ at the end."]]]
        ],
        tell: ["Name the polynomials of degree 1, 2 and 3 with their general forms.", [
            "**Linear**, degree 1: **ax + b**.",
            "**Quadratic**, degree 2: **ax² + bx + c**.",
            "**Cubic**, degree 3: **ax³ + bx² + cx + d**.",
            "a, b, c, d are real and **a ≠ 0**.",
            "Quadratic comes from **quadrate**, a **square**."
        ]]
    },
    {
        title: "Values and zeroes",
        see: 1,
        read: [
            "**p(k)** means: put k in place of x and work it out. The answer is the **value** of p(x) at x = k.",
            ["Example", "p(x) = x² − 2x − 8. Then p(3) = 9 − 6 − 8 = **−5**, and p(0) = **−8**."],
            "If the value comes out as **0**, that k is called a **zero** of the polynomial.",
            ["Worked", "Is −2 a zero of x² − 2x − 8?", ["p(−2) = (−2)² − 2(−2) − 8", "Put brackets around the −2."], ["= 4 + 4 − 8", "(−2)² = 4, and −2 × −2 = +4."], ["= 0, so **yes**", "The other zero is 4: 16 − 8 − 8 = 0."]],
            ["Worked", "Find the zero of 5x + 3.", ["5k + 3 = 0", "Call the zero k and make it 0."], ["k = **−{3|5}**", "Move 3, then divide by 5."]],
            ["Equation", "Zero of ax + b = −{b|a}", "That's −(constant term) ÷ (coefficient of x). So the zero is tied to the coefficients. We'll soon see the same for quadratics."],
            ["Careful", "A **zero** isn't the number 0. It's the value of x that **makes** the polynomial 0."],
            ["Sum", "p(x) = 2x² − 3x + 1. Find p(−1).", "6", "2(−1)² − 3(−1) + 1", "2 + 3 + 1 = 6.", [["0", "sign", "−3 × −1 is +3."], ["−4", "sign", "(−1)² is +1."], ["2", "sign", "−3 × −1 is +3, and 2 × 1 is 2."]]],
            ["Sum", "Find the zero of 4x − 7.", "{7|4}", "4x = 7", "x = 7 ÷ 4.", [["−7/4", "sign", "4x = +7."], ["4/7", "idea", "Divide by 4, not by 7."], ["7", "stop", "That's 4x. Divide by 4."]]]
        ],
        tell: ["What is the value of a polynomial, and what is a zero?", [
            "**p(k)** is the **value** of p(x) when x = k.",
            "k is a **zero** of p(x) if **p(k) = 0**.",
            "The zero of **ax + b** is **−{b|a}**.",
            "Put **brackets** around negative numbers: (−2)² = 4."
        ]]
    },
    {
        title: "Lines: one zero",
        see: { kind: 'curves', cases: [['y = 2x + 3', [2, 3], [-1.5], 'It crosses the x-axis at −1.5, halfway between −1 and −2. So −{3|2} is the zero.'], ['y = −x + 4', [-1, 4], [4], 'It crosses at 4. Put in x = 4: −4 + 4 = 0.'], ['y = 3', [3], [], 'This isn\'t linear (there is no x), and it never meets the x-axis.']] },
        read: [
            "Draw y = p(x). On the **x-axis**, the height y is **0**. So where the graph meets the x-axis, p(x) = 0. Those x-values are the **zeroes**.",
            "For a linear polynomial, the graph of y = ax + b is a **straight line**. It crosses the x-axis at **exactly one** point, ({−b|a}, 0).",
            ["Example", "y = 2x + 3 goes through (−2, −1) and (2, 7). It crosses the x-axis at (−{3|2}, 0). And the zero of 2x + 3 is −{3|2}. They match."],
            ["Think", "Can a slanted line cross the x-axis twice?", "No. A straight line never turns back. So a linear polynomial has **exactly one** zero."],
            ["Careful", "The zero is only the **x-coordinate**. Write −{3|2}, not the whole point (−{3|2}, 0)."],
            ["Sum", "Where does y = 3x − 12 cross the x-axis? Give the point.", "(4, 0)", "Put y = 0.", "3x = 12, so x = 4. On the x-axis, y is 0.", [["(0, −12)", "read", "That's where it crosses the y-axis."], ["(0, 4)", "read", "x comes first: (x, y)."], ["4", "stop", "That's x. Write the whole point."]]]
        ],
        tell: ["What does the zero of a linear polynomial look like on its graph?", [
            "**Zeroes are the x-coordinates of the points where y = p(x) meets the x-axis.**",
            "y = ax + b is a **straight line**.",
            "It meets the x-axis at **exactly one** point, **(−{b|a}, 0)**.",
            "So a linear polynomial has **exactly one zero**."
        ]]
    },
    {
        title: "Parabolas",
        see: 3,
        read: [
            "The graph of y = ax² + bx + c is a smooth curve called a **parabola**.",
            ["Table", ["a", "Opens", "Looks like"], ["**Positive** (a > 0)", "**Upwards**", "A smile"], ["**Negative** (a < 0)", "**Downwards**", "A frown"]],
            ["Do", "Make one from a table", "For y = x² − 2x − 3, work out y at x = −2, −1, 0, 1, 2, 3, 4. Plot the points and join them smoothly.", "You get 5, 0, −3, −4, −3, 0, 5. It goes down, turns, and comes back up, the same on both sides.", "y is 0 at **x = −1 and x = 3**. Those are the zeroes, and that's where the curve cuts the x-axis."],
            ["Equation", "Zeroes of ax² + bx + c = x-coordinates of the points where its parabola meets the x-axis", "The same idea as for lines."],
            ["Think", "Where does y = ax² + bx + c cross the **y**-axis?", "Where x = 0. That gives y = **c**."],
            ["Sum", "Does y = 4 + 3x − 2x² open up or down?", "down/downwards/downward/opens down/it opens down", "Look at the number in front of x².", "a = −2, which is negative.", [["up", "read", "Find the x² term. It's −2x²."]]],
            ["Sum", "At what height does y = x² − 5x + 6 cross the y-axis?", "6", "Put x = 0.", "0 − 0 + 6 = 6.", [["2 and 3", "read", "Those are on the x-axis."], ["0", "read", "x is 0 there, not y."]]]
        ],
        tell: ["Describe the graph of a quadratic polynomial.", [
            "It's a curve called a **parabola**.",
            "**a > 0**: opens **upwards**. **a < 0**: opens **downwards**.",
            "The **zeroes** are the **x-coordinates** of the points where it meets the **x-axis**.",
            "It crosses the y-axis at **c**."
        ]]
    },
    {
        title: "Two zeroes, one, or none",
        see: { kind: 'curves', cases: [['Cuts twice', [1, -1, -2], [-1, 2], 'Two different points, so two distinct zeroes: −1 and 2.'], ['Just touches', [1, -4, 4], [2], 'x² − 4x + 4 = (x − 2)². Two equal zeroes, both 2. It counts as one zero.'], ['Never meets (above)', [1, 0, 2], [], 'x² + 2 is always at least 2. No zero.'], ['Never meets (below)', [-1, 2, -3], [], 'Completely under the x-axis. No zero either.']] },
        read: [
            ["Think", "A parabola can sit anywhere on the paper. In how many points can it meet the x-axis?", "**Two, one or none.** Never three."],
            ["Table", ["The parabola", "Zeroes"], ["**Cuts** the x-axis at two points", "**Two distinct** zeroes"], ["**Touches** it at one point", "**Two equal** zeroes (so, one zero)"], ["Stays completely **above** or completely **below** it", "**No** zero"]],
            "In the middle case, think of the two points sliding together until they **coincide**.",
            "So a quadratic polynomial has **at most two** zeroes.",
            ["Careful", "Count where the graph meets the **x-axis**. Crossing the y-axis tells you nothing about zeroes."],
            ["Sum", "How many zeroes does x² + 5 have?", "0", "Can x² + 5 ever be 0?", "x² is never negative, so x² + 5 is at least 5.", [["2", "idea", "x² = −5 has no real answer."], ["1", "idea", "The curve stays 5 above the axis at its lowest."]]],
            ["Sum", "A parabola touches the x-axis only at x = −3. What is its zero?", "−3", "The zero is where it meets the x-axis.", "It touches at −3, so both zeroes are −3.", [["3", "sign", "Read the sign again."], ["0", "read", "y is 0 there. The zero is the x-value."]]]
        ],
        tell: ["How many zeroes can a quadratic have? Explain with graphs.", [
            "**Cuts the x-axis twice**: two **distinct** zeroes.",
            "**Touches it once**: two **equal** zeroes, which means one zero.",
            "**Completely above or below**: **no** zero.",
            "So a quadratic has **at most 2 zeroes**."
        ]]
    },
    {
        title: "Cubics, and counting from a graph",
        see: { kind: 'curves', cases: [['x³ − 4x', [1, 0, -4, 0], [-2, 0, 2], 'It meets the x-axis at −2, 0 and 2: three zeroes.'], ['x³', [1, 0, 0, 0], [0], 'Only at 0: one zero.'], ['x³ − x²', [1, -1, 0, 0], [0, 1], 'x²(x − 1): it touches at 0 and crosses at 1. Two zeroes.'], ['Degree 4', [1, 0, -5, 0, 4], [-2, -1, 1, 2], 'x⁴ − 5x² + 4 meets the axis four times.']] },
        read: [
            ["Worked", "Find the zeroes of x³ − 9x.", ["x³ − 9x = x(x² − 9)", "Take out x."], ["= x(x − 3)(x + 3)", "Difference of two squares."], ["Zeroes: **0, 3 and −3**", "Each bracket can be 0. The graph meets the x-axis at exactly these three."]],
            ["List", "A cubic can have:", "**three** zeroes, like x³ − 4x", "**two**, like x³ − x² = x²(x − 1)", "**one**, like x³"],
            ["Equation", "A polynomial of degree n has at most n zeroes", "Its graph meets the x-axis in **at most n** points."],
            ["Think", "Nobody tells you the polynomial. You only see its graph. Can you still count the zeroes?", "Yes. Count the points where it meets the **x-axis**, including places where it only **touches**."],
            ["Careful", "**At most** means it can be fewer. A cubic doesn't have to have three."],
            ["Sum", "A graph crosses the x-axis 3 times, touches it once more, and crosses the y-axis once. How many zeroes?", "4", "Only the x-axis counts.", "3 + 1 = 4.", [["5", "read", "The y-axis doesn't count."], ["3", "idea", "Touching counts as well."]]],
            ["Sum", "What is the greatest number of zeroes a polynomial of degree 5 can have?", "5", "At most the degree.", "Degree n, at most n zeroes.", [["4", "idea", "It's the degree itself."]]]
        ],
        tell: ["What do you know about the zeroes of a cubic and of any polynomial?", [
            "A cubic has **at most 3 zeroes**. It can have fewer.",
            "x³ − 4x has **3**, x³ − x² has **2**, x³ has **1**.",
            "A polynomial of **degree n** has **at most n** zeroes.",
            "From a graph: count the points on the **x-axis**, **touching ones too**."
        ]]
    },
    {
        title: "Finding zeroes by splitting the middle",
        see: 4,
        read: [
            ["Order", "To find the zeroes of ax² + bx + c:", "Multiply **a × c**.", "Find two numbers that **multiply to ac** and **add to b**.", "Split bx with them.", "Group in pairs and take out what each pair shares.", "Put each bracket equal to 0."],
            ["Worked", "Find the zeroes of 2x² + 5x − 3.", ["a × c = −6. Two numbers: 6 and −1", "6 × (−1) = −6 and 6 + (−1) = 5."], ["2x² + 6x − x − 3", "Split 5x."], ["= 2x(x + 3) − 1(x + 3)", "Both groups must show the **same bracket**."], ["= (2x − 1)(x + 3)", "Take the bracket out."], ["Zeroes: **{1|2} and −3**", "2x − 1 = 0 or x + 3 = 0."]],
            ["Think", "The constant is negative. What does that tell you about the two numbers?", "They have **different signs**. If ac is positive, they have the **same** sign, the sign of b."],
            ["Careful", "Put it in order first. 6x² − 3 − 7x is **6x² − 7x − 3**."],
            ["Worked", "Find the zeroes of 6x² − 3 − 7x.", ["6x² − 7x − 3, and ac = −18", "Tidy up first."], ["−9 and 2", "−9 × 2 = −18 and −9 + 2 = −7."], ["6x² − 9x + 2x − 3 = 3x(2x − 3) + 1(2x − 3)", "Split and group."], ["(3x + 1)(2x − 3)", "So the zeroes are **−{1|3} and {3|2}**."]],
            ["Sum", "Find the zeroes of x² + 7x + 10.", "−2 and −5", "Two numbers that multiply to 10 and add to 7.", "(x + 2)(x + 5).", [["2 and 5", "sign", "x + 2 = 0 gives −2."], ["−1 and −10", "calc", "1 + 10 is 11."]]],
            ["Sum", "Find the zeroes of 3x² − x − 4.", "{4|3} and −1", "ac = −12. Two numbers: −4 and 3.", "3x² − 4x + 3x − 4 = (x + 1)(3x − 4).", [["−4/3 and 1", "sign", "x + 1 = 0 gives −1, and 3x − 4 = 0 gives +{4|3}."], ["4 and −3", "stop", "Those split the middle. Now make the brackets."]]]
        ],
        tell: ["How do you find the zeroes of a quadratic by splitting the middle term?", [
            "Write it in order: **ax² + bx + c**.",
            "Find two numbers with product **ac** and sum **b**.",
            "**Split** bx, **group**, and take out the **same bracket**.",
            "Put **each bracket = 0**.",
            "ac negative: **different signs**. ac positive: **same sign** as b."
        ]]
    },
    {
        title: "Special ones: missing terms and squares",
        see: { kind: 'sort', groups: ['Difference of squares', 'Take out x', 'Perfect square'], items: [['x² − 5', 0, '(x − √5)(x + √5)'], ['4u² + 8u', 1, '4u(u + 2)'], ['4s² − 4s + 1', 2, '(2s − 1)²'], ['9x² − 16', 0, '(3x − 4)(3x + 4)'], ['x² − 7x', 1, 'x(x − 7)'], ['x² + 6x + 9', 2, '(x + 3)²']], done: 'Look for these first. They take one line.' },
        read: [
            ["Table", ["What's missing", "What to do", "Example"], ["No **x** term", "a² − b² = (a − b)(a + b)", "x² − 5 = (x − √5)(x + √5)"], ["No **constant**", "Take out x", "4u² + 8u = 4u(u + 2)"], ["Nothing, but it's a **perfect square**", "(a − b)² = a² − 2ab + b²", "4s² − 4s + 1 = (2s − 1)²"]],
            ["Example", "x² − 5 has the zeroes **√5 and −√5**. 4u² + 8u has **0 and −2**. 4s² − 4s + 1 has **{1|2} and {1|2}**."],
            ["Think", "Why is √5 allowed as a zero?", "A zero can be any **real number**. It doesn't have to be whole, or even rational."],
            ["Careful", "x² − 5 has **two** zeroes. Don't forget **−√5**. And when you take out x, don't forget the zero **0**."],
            ["Sum", "Find the zeroes of t² − 11.", "√(11) and −√(11)", "t² = 11", "(t − √(11))(t + √(11)).", [["√(11)", "stop", "There's a negative one too."], ["11 and −11", "calc", "Take the square root of 11."]]],
            ["Sum", "Find the zeroes of 3x² − 12x.", "0 and 4", "Take out 3x.", "3x(x − 4) = 0.", [["4", "stop", "3x = 0 gives another one."], ["0 and −4", "sign", "x − 4 = 0 gives +4."]]]
        ],
        tell: ["Which quadratics have a shortcut?", [
            "No x term: **difference of squares**. x² − 3 has zeroes **√3 and −√3**.",
            "No constant: **take out x**. One zero is **0**.",
            "**Perfect square**: both zeroes are **equal**.",
            "Zeroes can be **irrational**."
        ]]
    },
    {
        title: "Sum and product of the zeroes",
        see: 5,
        read: [
            "We call the two zeroes **α** (alpha) and **β** (beta).",
            ["Think", "x² − 7x + 12 = (x − 3)(x − 4). Add the zeroes and multiply them. Do you see those numbers somewhere?", "3 + 4 = **7** and 3 × 4 = **12**. The sum is the middle number with its sign changed, and the product is the last number."],
            ["Equation", "α + β = −{b|a} and αβ = {c|a}", "In words: −(coefficient of x) ÷ (coefficient of x²), and (constant term) ÷ (coefficient of x²)."],
            ["Proof", "Show why, for ax² + bx + c with zeroes α and β.", ["ax² + bx + c = k(x − α)(x − β)", "α and β are zeroes, so x − α and x − β are factors. k is some constant."], ["= k[x² − (α + β)x + αβ]", "Open the brackets."], ["= kx² − k(α + β)x + kαβ", "Multiply by k."], ["a = k, b = −k(α + β), c = kαβ", "Match the x², x and constant terms."], ["**α + β = −{b|a}** and **αβ = {c|a}**", "Divide b and c by a."]],
            ["Worked", "Find the zeroes of 3x² + 5x − 2 and verify the link.", ["(3x − 1)(x + 2), so {1|3} and −2", "Split 5x as 6x − x."], ["Sum: {1|3} + (−2) = −{5|3}, and −{b|a} = −{5|3} ✓", "Work out **both sides** separately."], ["Product: {1|3} × (−2) = −{2|3}, and {c|a} = −{2|3} ✓", "Verified."]],
            ["Careful", "The sum has a **minus**: −{b|a}. The product doesn't: {c|a}."],
            ["Sum", "What is the sum of the zeroes of 2x² − 9x + 4?", "{9|2}", "−{b|a}, and b = −9.", "−(−9) ÷ 2.", [["−9/2", "sign", "b is −9, so −b is +9."], ["9", "stop", "Divide by a = 2."], ["2", "read", "That's the product, {c|a}."]]],
            ["Sum", "What is the product of the zeroes of 4x² + x − 20?", "−5", "{c|a}", "−20 ÷ 4 = −5.", [["5", "sign", "c is −20."], ["−20", "stop", "Divide by a = 4."], ["−1/4", "read", "That's the sum."]]]
        ],
        tell: ["How are the zeroes of a quadratic linked to its coefficients? Prove it.", [
            "**α + β = −{b|a}** = −(coefficient of x) ÷ (coefficient of x²).",
            "**αβ = {c|a}** = constant term ÷ (coefficient of x²).",
            "Proof: **ax² + bx + c = k(x − α)(x − β)**, open it, and **compare the coefficients**.",
            "To **verify**, work out both sides separately and show they're equal."
        ]]
    },
    {
        title: "Building a polynomial from its zeroes",
        see: 6,
        read: [
            ["Equation", "x² − (sum)x + (product)", "Give it the sum and the product of the zeroes, and you have the polynomial."],
            ["Worked", "Find a quadratic whose zeroes have sum −3 and product 2.", ["x² − (−3)x + 2", "Put them in, with brackets."], ["= **x² + 3x + 2**", "Minus a minus is a plus."], ["k(x² + 3x + 2) works too, for any real k ≠ 0", "Multiplying by k doesn't move the zeroes. That's why we say **a** polynomial, not **the** polynomial."]],
            ["Worked", "Sum {1|4}, product −1.", ["x² − {1|4}x − 1", "Put them in."], ["= {1|4}(4x² − x − 4)", "Take out {1|4} to clear the fraction."], ["So **4x² − x − 4**", "Same zeroes, no fractions."]],
            ["Worked", "Sum √2, product {1|3}.", ["x² − √2x + {1|3}", "Put them in."], ["**3x² − 3√2x + 1**", "Multiply everything by 3, the √2 term too."]],
            ["Example", "α² + β² = (α + β)² − 2αβ, and {1|α} + {1|β} = {α + β|αβ}. So you can answer such questions **without finding** the zeroes."],
            ["Sum", "Write a quadratic whose zeroes have sum 4 and product 1.", "~x² − 4x + 1", "x² − (sum)x + (product)", "x² − 4x + 1, or any multiple of it.", [["x²+4x+1", "sign", "It's **minus** the sum."], ["x²−x+4", "read", "You swapped the sum and the product."]]],
            ["Sum", "Write a quadratic whose zeroes are 5 and −2.", "~x² − 3x − 10", "Find the sum and the product first.", "Sum 3, product −10.", [["x²+3x−10", "sign", "It's minus the sum, and the sum is +3."], ["x²−3x+10", "sign", "5 × (−2) is −10."], ["x²−7x+10", "sign", "The second zero is −2, not 2."]]],
            ["Sum", "α and β are the zeroes of x² − 5x + 3. Find α² + β².", "19", "(α + β)² − 2αβ", "25 − 6 = 19.", [["25", "stop", "Take away 2αβ."], ["31", "sign", "Take 2αβ away, don't add it."], ["22", "calc", "It's 2 × 3 = 6."]]]
        ],
        tell: ["How do you make a quadratic polynomial from its zeroes?", [
            "**x² − (sum of zeroes)x + (product of zeroes)**.",
            "Any **k times** it has the same zeroes, so the answer isn't unique.",
            "Multiply through to **clear fractions**.",
            "**α² + β² = (α + β)² − 2αβ**. **{1|α} + {1|β} = {α + β|αβ}**."
        ]]
    },
    {
        title: "The same idea for cubics",
        see: { kind: 'worked', q: 'x³ − 2x² − 5x + 6 has the zeroes 1, 3 and −2. Check the links.', lines: [['a = 1, b = −2, c = −5, d = 6', 'Read off the coefficients.'], ['1 + 3 + (−2) = 2 = −{b|a}', 'The sum.'], ['1 × 3 + 3 × (−2) + (−2) × 1 = −5 = {c|a}', 'Two at a time.'], ['1 × 3 × (−2) = −6 = −{d|a}', 'All three together.']] },
        read: [
            "A cubic ax³ + bx² + cx + d has up to three zeroes: α, β and **γ** (gamma).",
            ["Table", ["What you take", "Equals"], ["α + β + γ", "**−{b|a}**"], ["αβ + βγ + γα (two at a time)", "**{c|a}**"], ["αβγ", "**−{d|a}**"]],
            ["Think", "Do you see a pattern in the signs?", "**Minus, plus, minus.** They take turns."],
            ["Worked", "Verify that 2, −1 and {1|2} are zeroes of 2x³ − 3x² − 3x + 2.", ["p(2) = 16 − 12 − 6 + 2 = 0 ✓", "Put each one in."], ["p(−1) = −2 − 3 + 3 + 2 = 0 ✓", "(−1)³ = −1."], ["p({1|2}) = {1|4} − {3|4} − {3|2} + 2 = 0 ✓", "All three work."], ["Sum: 2 − 1 + {1|2} = {3|2} = −{b|a} ✓", "−(−3) ÷ 2."], ["Product: 2 × (−1) × {1|2} = −1 = −{d|a} ✓", "−2 ÷ 2."]],
            "The book marks this as **not for the exam**, but it's printed in the summary, and it's good to have seen it.",
            ["Sum", "What is the sum of the zeroes of x³ − 6x² + 11x − 6?", "6", "−{b|a}, and b = −6.", "The zeroes are 1, 2 and 3.", [["−6", "sign", "−b is +6."], ["11", "read", "That's two at a time."]]]
        ],
        tell: ["What are the three links for a cubic ax³ + bx² + cx + d?", [
            "**α + β + γ = −{b|a}**",
            "**αβ + βγ + γα = {c|a}**",
            "**αβγ = −{d|a}**",
            "The signs go **minus, plus, minus**."
        ]]
    }
]);
