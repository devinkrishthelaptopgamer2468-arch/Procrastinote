// Learn deeply, Maths chapter 7: Coordinate Geometry. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '7', [
    {
        title: "Where is a point?",
        see: { kind: 'sort', groups: ['On the x-axis', 'On the y-axis', 'On neither'], items: [['(5, 0)', 0, 'Its height is 0.'], ['(0, −4)', 1, 'It hasn\'t moved sideways.'], ['(−3, 0)', 0, 'y is 0.'], ['(2, 2)', 2, 'Neither number is 0.'], ['(0, 7)', 1, 'x is 0.'], ['(−1, 6)', 2, 'One step left, six up.']], done: 'On the x-axis y is 0. On the y-axis x is 0.' },
        read: [
            "A point on a plane needs **two** numbers, (x, y). First how far sideways, then how far up.",
            ["Words", ["x-coordinate, or abscissa", "The distance from the **y-axis**"], ["y-coordinate, or ordinate", "The distance from the **x-axis**"], ["Origin", "The point (0, 0)"]],
            ["Table", ["Where", "Looks like"], ["On the **x-axis**", "**(x, 0)**"], ["On the **y-axis**", "**(0, y)**"]],
            ["Careful", "It sounds the wrong way round, but it's right: the **x**-coordinate is the distance from the **y**-axis."],
            ["Do", "Draw a face", "On graph paper join (4, 8), (3, 9), (3, 8), (1, 6), (1, 5), (3, 3), (6, 3), (8, 5), (8, 6), (6, 8), (6, 9), (5, 8) and back to (4, 8). Make little triangles with (3.5, 7), (3, 6), (4, 6), then (5.5, 7), (5, 6), (6, 6), then (4, 5), (4.5, 4), (5, 5). Join (4, 5) to (0, 5) and (0, 6), and (5, 5) to (9, 5) and (9, 6).", "You get the face of a cat, with eyes, a nose and whiskers.", "Just pairs of numbers can describe a whole picture. That's how computers draw."],
            "Coordinate geometry does **geometry with algebra**. Engineers, sailors, earthquake scientists and artists use it.",
            ["Sum", "How far is the point (−5, 3) from the y-axis?", "5", "Look at x.", "A distance is never negative.", [["3", "read", "That's the distance from the x-axis."], ["−5", "sign", "A distance is never negative."]]]
        ],
        tell: ["What do the two coordinates of a point mean?", [
            "**x-coordinate (abscissa)**: distance from the **y-axis**.",
            "**y-coordinate (ordinate)**: distance from the **x-axis**.",
            "A point on the **x-axis** is **(x, 0)**, on the **y-axis** **(0, y)**.",
            "Coordinate geometry studies figures **with algebra**."
        ]]
    },
    {
        title: "The distance formula",
        see: 1,
        read: [
            ["Think", "How far is (4, 0) from (6, 0)? And (0, 3) from (0, 8)?", "**2** and **5**. On an axis you just take one number from the other."],
            "For points that aren't on one axis, walk **across**, then **up**. That makes a right triangle, and the distance is its hypotenuse.",
            ["Proof", "The distance between P(x₁, y₁) and Q(x₂, y₂).", ["Draw a line across from P and a line down from Q. They meet at T.", "Triangle PTQ has a right angle at T."], ["PT = x₂ − x₁", "How far across."], ["QT = y₂ − y₁", "How far up."], ["PQ² = PT² + QT²", "**Pythagoras.**"], ["**PQ = √((x₂ − x₁)² + (y₂ − y₁)²)**", "We take only the positive root, because a distance is never negative."]],
            ["Worked", "Find the distance between (−5, 7) and (−1, 3).", ["Across: −1 − (−5) = 4", "Two minuses make a plus."], ["Up: 3 − 7 = −4", "Negative is fine. It will be squared."], ["√(16 + 16) = √(32)", "Square, then add."], ["= **4√2**", "√(32) = √(16 × 2)."]],
            ["Think", "Does it matter which point you call the first?", "No. (x₂ − x₁)² and (x₁ − x₂)² are the same, because squaring kills the sign."],
            ["Careful", "√(16 + 16) is **not** 4 + 4. Add first, take the root last."],
            ["Sum", "Find the distance between (2, 3) and (5, 7).", "5", "Across 3, up 4.", "√(9 + 16) = 5.", [["7", "idea", "Square them first: √(9 + 16)."], ["25", "stop", "Take the root."]]],
            ["Sum", "Town B is 36 km east and 15 km north of town A. How far apart are they, in km?", "39", "√(36² + 15²)", "√(1296 + 225) = √(1521) = 39.", [["51", "idea", "That's the walk around the corner. The straight way is shorter."], ["1521", "stop", "Take the root."]]]
        ],
        tell: ["State the distance formula and say where it comes from.", [
            "**PQ = √((x₂ − x₁)² + (y₂ − y₁)²)**",
            "It's **Pythagoras** on a right triangle: across **x₂ − x₁**, up **y₂ − y₁**.",
            "Only the **positive** root, because a distance isn't negative.",
            "The **order** of the points doesn't matter."
        ]]
    },
    {
        title: "From the origin, and finding a missing number",
        see: { kind: 'points', from: [0, 0], to: [3, 4] },
        read: [
            ["Equation", "Distance of (x, y) from the origin = √(x² + y²)", "Just put 0 and 0 for the other point."],
            ["Example", "(3, 4) is 5 away from the origin. (−6, 8) is 10 away. The distance between (a, b) and (−a, −b) is √((2a)² + (2b)²) = **2√(a² + b²)**."],
            ["Worked", "The distance between P(2, −3) and Q(10, y) is 10. Find y.", ["(10 − 2)² + (y + 3)² = 10²", "Square the formula straight away. y − (−3) = y + 3."], ["64 + (y + 3)² = 100", "8² = 64."], ["(y + 3)² = 36", "Take 64 away."], ["y + 3 = 6 or y + 3 = −6", "**Both** squares are 36."], ["**y = 3 or y = −9**", "Two points, one above and one below."]],
            ["Think", "Why are there two answers?", "All points 10 away from P lie on a circle. The line x = 10 cuts that circle **twice**."],
            ["Careful", "From (y + 3)² = 36, don't forget y + 3 = **−6**. Most people lose the second answer."],
            ["Sum", "How far is (−5, 12) from the origin?", "13", "√(25 + 144)", "√(169) = 13.", [["7", "idea", "Square them first."], ["√(119)", "sign", "(−5)² is +25."]]],
            ["Sum", "The distance between (x, 2) and (3, −6) is 10. Find both values of x.", "9 and −3", "(x − 3)² + 64 = 100", "x − 3 = ±6.", [["9", "stop", "There's a second one: x − 3 = −6."], ["3 and −9", "sign", "x − 3 = 6 gives x = 9."]]]
        ],
        tell: ["How far is a point from the origin, and how do you find a missing coordinate?", [
            "From the origin: **√(x² + y²)**.",
            "Missing coordinate: write the formula **squared**, so there's no root.",
            "A square has **two** roots, so there are usually **two answers**.",
            "Take care with **y − (−3) = y + 3**."
        ]]
    },
    {
        title: "Which triangle is it?",
        see: 3,
        read: [
            ["Order", "For three points:", "Work out **all three** distances.", "Do any two add up to the third? Then there's **no triangle**.", "Two sides equal: **isosceles**. Three equal: **equilateral**.", "Does a² + b² = c² hold for the longest side? Then it's a **right** triangle."],
            ["Worked", "Do (3, 2), (−2, −3) and (2, 3) form a triangle? Which kind?", ["PQ² = 25 + 25 = 50", "P(3, 2), Q(−2, −3)."], ["QR² = 16 + 36 = 52", "R(2, 3)."], ["PR² = 1 + 1 = 2", "The short one."], ["7.07 + 1.41 > 7.21, so it's a triangle", "Two sides together are longer than the third."], ["50 + 2 = 52, so PQ² + PR² = QR²", "**Converse of Pythagoras.**"], ["A **right triangle**, with the right angle at P", "P is where the two shorter sides meet."]],
            ["Think", "Do you need the square roots at all?", "For equal sides and for right angles, **no**. Compare the **squares**. It's faster, and you can't make a rounding mistake."],
            ["Worked", "Are (5, −2), (6, 4) and (7, −2) the corners of an isosceles triangle?", ["AB² = 1 + 36 = 37", "Keep the squares."], ["BC² = 1 + 36 = 37", "The same."], ["AC² = 4", "Different."], ["**Yes**, AB = BC", "Say which two sides are equal."]],
            ["Sum", "A(0, 0), B(4, 0) and C(0, 3). How long is BC?", "5", "√(16 + 9)", "It's the 3, 4, 5 right triangle.", [["7", "idea", "Square first, then add, then the root."]]],
            ["Sum", "The squares of the sides of a triangle are 20, 45 and 65. Is it right-angled? Yes or no", "yes/yeah/it is", "Do the two small ones add to the big one?", "20 + 45 = 65.", [["no", "calc", "20 + 45 = 65."]]]
        ],
        tell: ["How do you find out which triangle three points make?", [
            "Find **all three sides** with the distance formula.",
            "**Two equal**: isosceles. **Three equal**: equilateral.",
            "**a² + b² = c²**: right triangle, by the **converse of Pythagoras**.",
            "If two sides **add up to the third**, the points are on a line."
        ]]
    },
    {
        title: "Which quadrilateral is it?",
        see: { kind: 'sort', groups: ['Square', 'Rhombus', 'Rectangle', 'Parallelogram'], items: [['4 equal sides, equal diagonals', 0, 'Both together make a square.'], ['4 equal sides, different diagonals', 1, 'A pushed-over square.'], ['Opposite sides equal, equal diagonals', 2, 'Equal diagonals make the corners 90°.'], ['Opposite sides equal, different diagonals', 3, 'Only that much.']], done: 'Four sides and two diagonals: six distances tell you everything.' },
        read: [
            ["Table", ["Sides", "Diagonals", "It's a"], ["All 4 equal", "Equal", "**Square**"], ["All 4 equal", "Not equal", "**Rhombus**"], ["Opposite sides equal", "Equal", "**Rectangle**"], ["Opposite sides equal", "Not equal", "**Parallelogram**"]],
            ["Worked", "Show that A(1, 7), B(4, 2), C(−1, −1) and D(−4, 4) make a square.", ["AB² = 9 + 25 = 34 and BC² = 25 + 9 = 34", "The sides, in order."], ["CD² = 9 + 25 = 34 and DA² = 25 + 9 = 34", "All four are equal."], ["AC² = 4 + 64 = 68 and BD² = 64 + 4 = 68", "The diagonals are equal too."], ["4 equal sides **and** equal diagonals: a **square**", "Write the reason."]],
            ["Think", "Four equal sides. Why isn't that enough for a square?", "It could be a **rhombus**. You need the diagonals, or one 90° angle: AD² + DC² = 34 + 34 = 68 = AC² shows it too."],
            ["Careful", "**Vertices** is the book's word for corners. Go **around** the figure: AB, BC, CD, DA. The diagonals are AC and BD, the points that **aren't** neighbours."],
            ["Example", "(−1, −2), (1, 0), (−1, 2), (−3, 0): all sides √8 and both diagonals 4, so a **square**. (4, 5), (7, 6), (4, 3), (1, 2): opposite sides equal and diagonals different, so a **parallelogram**."],
            ["Example", "(−3, 5), (3, 1), (0, 3), (−1, −4): three of them, (−3, 5), (0, 3) and (3, 1), lie on **one line**. So they make **no quadrilateral** at all. Always check for that."],
            ["Check", "A figure has four sides of √(10), and diagonals of 2 and 6. It's a", ["Square", "Rectangle", "Rhombus", "Parallelogram only"], 2, "Four equal sides, but the diagonals are different."],
            ["Sum", "In a square ABCD, AB² = 18. What is the length of the diagonal AC?", "6", "AC² = AB² + BC²", "18 + 18 = 36.", [["36", "stop", "That's AC². Take the root."], ["√(18)", "read", "That's the side."]]]
        ],
        tell: ["How do you name a quadrilateral from its four corners?", [
            "Find **four sides and two diagonals**.",
            "**4 equal sides + equal diagonals**: square. **4 equal sides**, diagonals different: rhombus.",
            "**Opposite sides equal + equal diagonals**: rectangle. Otherwise a parallelogram.",
            "Check first that no three points are **on one line**."
        ]]
    },
    {
        title: "Three points in a line",
        see: { kind: 'figure', label: 'Three desks A, B and C in a line', at: { A: [90, 190], B: [240, 110], C: [330, 62] }, lines: 'AC', texts: [[150, 132, '3√2'], [270, 70, '2√2'], [300, 176, 'AC = 5√2']], put: { A: [-8, 16], B: [10, 16], C: [12, 12] }, steps: [['The three points', 'AC', 'A(3, 1), B(6, 4) and C(8, 6). Are they in one line?'], ['The short ones', 'AB *BC', 'AB = 3√2 and BC = 2√2.'], ['The long one', 'AC', '3√2 + 2√2 = 5√2 = AC. So B lies on the way from A to C.']] },
        read: [
            "Points on one straight line are called **collinear**.",
            ["Equation", "A, B, C are collinear if AB + BC = AC", "The two short distances add up to the longest one."],
            ["Think", "Why does that work?", "If B is on the way from A to C, stopping there makes the trip no longer. If B is off the line, it's a **detour**, and AB + BC is bigger than AC."],
            ["Worked", "Are A(3, 1), B(6, 4) and C(8, 6) collinear?", ["AB = √(9 + 9) = √(18) = 3√2", "Keep the roots."], ["BC = √(4 + 4) = √8 = 2√2", "Simplify."], ["AC = √(25 + 25) = √(50) = 5√2", "The longest."], ["3√2 + 2√2 = 5√2, so **yes**", "AB + BC = AC."]],
            ["Worked", "Are (1, 5), (2, 3) and (−2, −11) collinear?", ["√(1 + 4) = √5", "First two."], ["√(16 + 196) = √(212) = 2√(53)", "Last two."], ["√(9 + 256) = √(265)", "First and last."], ["√5 + 2√(53) ≠ √(265), so **no**", "2.24 + 14.56 = 16.80, but √(265) is 16.28."]],
            ["Careful", "Here you **do** need the roots. 18 + 8 isn't 50, but 3√2 + 2√2 is 5√2."],
            ["Sum", "AB = 2√5, BC = 3√5 and A, B, C lie in a line in this order. How long is AC? Write it as k√5", "5√5", "Add them.", "2√5 + 3√5 = 5√5.", [["6√5", "calc", "Add 2 and 3."], ["5√10", "idea", "The roots stay. Only the numbers in front are added."]]]
        ],
        tell: ["How do you check if three points are collinear?", [
            "**Collinear**: on **one straight line**.",
            "Find the three distances. If **the two shorter ones add up to the longest**, they're collinear.",
            "Simplify the **roots** so that you can add them: √(18) = 3√2.",
            "If they **don't** add up, the points make a triangle."
        ]]
    },
    {
        title: "Equally far from two points",
        see: { kind: 'figure', label: 'P is equally far from A and B', at: { A: [110, 170], B: [310, 170], P: [210, 50], M: [210, 170] }, lines: 'AB', dashed: 'PM PA PB', rights: 'PMB', put: { A: [-12, 12], B: [12, 12], P: [0, -14], M: [0, 17] }, steps: [['Two points', 'AB', 'Which points are equally far from A and B?'], ['Equal distances', 'PA *PB', 'P is one of them: PA = PB.'], ['All of them', 'PM', 'They all lie on the perpendicular bisector of AB.']] },
        read: [
            "**Equidistant** means equally far. If P is equidistant from A and B, then **PA = PB**, so **PA² = PB²**. Start with the squares, and there are no roots at all.",
            ["Worked", "Find a link between x and y so that (x, y) is equidistant from (7, 1) and (3, 5).", ["(x − 7)² + (y − 1)² = (x − 3)² + (y − 5)²", "PA² = PB²."], ["−14x + 49 − 2y + 1 = −6x + 9 − 10y + 25", "x² and y² are on both sides and **cancel**."], ["−8x + 8y = −16", "Collect."], ["**x − y = 2**", "Divide by −8."]],
            ["Think", "x − y = 2 is a straight line. Which line is it in the picture?", "The **perpendicular bisector** of AB. Every point on it is equally far from both ends."],
            ["Worked", "Find the point on the **y-axis** that is equidistant from (6, 5) and (−4, 3).", ["Call it (0, y)", "On the y-axis, x = 0. That's the key."], ["36 + (y − 5)² = 16 + (y − 3)²", "PA² = PB²."], ["36 + 25 − 10y = 16 + 9 − 6y", "y² cancels."], ["36 = 4y, so y = 9", "Collect."], ["The point is **(0, 9)**", "Check: both distances are √(52)."]],
            ["Worked", "Q(0, 1) is equidistant from P(5, −3) and R(x, 6). Find x.", ["25 + 16 = x² + 25", "QP² = QR²."], ["x² = 16", "Tidy."], ["**x = 4 or x = −4**", "Both signs."]],
            ["Sum", "Find the x-coordinate of the point on the x-axis that is equidistant from (2, −5) and (−2, 9).", "−7", "(x − 2)² + 25 = (x + 2)² + 81", "−4x + 29 = 4x + 85, so −8x = 56.", [["7", "sign", "−8x = 56."], ["(−7, 0)", "read", "That's the point. The question wants only x."]]],
            ["Sum", "(x, 0) is equidistant from (1, 0) and (9, 0). Find x.", "5", "It's halfway.", "{1 + 9|2} = 5.", [["4", "calc", "Halfway between 1 and 9."], ["8", "idea", "That's the distance between them."]]]
        ],
        tell: ["How do you find points that are equidistant from two others?", [
            "Write **PA² = PB²**. x² and y² **cancel**.",
            "The answer is a **line**: the **perpendicular bisector** of AB.",
            "On the **x-axis** use **(x, 0)**. On the **y-axis** use **(0, y)**.",
            "**Check** by working out both distances."
        ]]
    },
    {
        title: "The section formula",
        see: 4,
        read: [
            "A tower P is to stand on the line segment between towns A and B, so that AP : PB = 1 : 2. Where exactly?",
            ["Equation", "P = ({m₁x₂ + m₂x₁|m₁ + m₂}, {m₁y₂ + m₂y₁|m₁ + m₂})", "P divides the line from A(x₁, y₁) to B(x₂, y₂) **internally** in the ratio m₁ : m₂, so AP : PB = m₁ : m₂."],
            ["Proof", "Show where it comes from.", ["Draw lines from A, P and B down to the x-axis, and lines across from A and P.", "You get two right triangles: one from A to P, one from P to B."], ["They're similar.", "**AA**: 90° each, and corresponding angles."], ["{AP|PB} = {x − x₁|x₂ − x} = {y − y₁|y₂ − y}", "Across with across, up with up."], ["m₁(x₂ − x) = m₂(x − x₁)", "{AP|PB} = {m₁|m₂}. Cross multiply."], ["x(m₁ + m₂) = m₁x₂ + m₂x₁", "Collect x."], ["**x = {m₁x₂ + m₂x₁|m₁ + m₂}**", "And the same for y."]],
            ["Worked", "A is (0, 0) and B is (36, 15). Find P with AP : PB = 1 : 2.", ["x = {1 × 36 + 2 × 0|3} = 12", "m₁ = 1 goes with **B**."], ["y = {1 × 15 + 2 × 0|3} = 5", "The same again."], ["P is **(12, 5)**", "A third of the way, as it should be."]],
            ["Careful", "**Cross over**: m₁ goes with x₂, and m₂ with x₁. Check with the picture: if m₁ is small, P is **near A**."],
            ["Think", "Why does m₁ go with the far point B?", "The more of the line lies behind you (m₁ big), the closer you are to B. So m₁ pulls towards B."],
            ["Sum", "P divides the line from (4, −3) to (8, 5) in the ratio 3 : 1. What is the x-coordinate of P?", "7", "{3 × 8 + 1 × 4|4}", "28 ÷ 4.", [["5", "idea", "You swapped them. m₁ = 3 goes with x₂ = 8."], ["28", "stop", "Divide by 3 + 1."]]],
            ["Sum", "And the y-coordinate of P?", "3", "{3 × 5 + 1 × (−3)|4}", "12 ÷ 4.", [["4.5", "sign", "1 × (−3) is −3."], ["−1", "idea", "3 goes with y₂ = 5."]]]
        ],
        tell: ["State the section formula and say how it's proved.", [
            "P divides AB in the ratio m₁ : m₂: **({m₁x₂ + m₂x₁|m₁ + m₂}, {m₁y₂ + m₂y₁|m₁ + m₂})**.",
            "**Cross over**: m₁ with the second point, m₂ with the first.",
            "Proof: two **similar right triangles** (AA), so {m₁|m₂} = {x − x₁|x₂ − x}.",
            "**Internally** means that P is between A and B."
        ]]
    },
    {
        title: "Midpoints, thirds and quarters",
        see: 6,
        read: [
            ["Equation", "Midpoint = ({x₁ + x₂|2}, {y₁ + y₂|2})", "The section formula with 1 : 1. It's just the **average** of the two points."],
            ["Worked", "AB is a diameter of a circle with centre (2, −3), and B is (1, 4). Find A.", ["The centre is the **midpoint** of a diameter.", "That's the idea."], ["{x + 1|2} = 2, so x = 3", "Times 2, then take 1 away."], ["{y + 4|2} = −3, so y = −10", "−6 − 4."], ["A is **(3, −10)**", "Check: halfway between 1 and 3 is 2 ✓"]],
            ["Words", ["Points of trisection", "The **two** points that cut a line into **three equal parts**"]],
            ["Worked", "Find the points of trisection of the line from A(2, −2) to B(−7, 4).", ["P: ratio 1 : 2. x = {−7 + 4|3} = −1, y = {4 − 4|3} = 0", "One part behind, two ahead."], ["Q: ratio 2 : 1. x = {−14 + 2|3} = −4, y = {8 − 2|3} = 2", "Two behind, one ahead. Or take the midpoint of PB."], ["**(−1, 0) and (−4, 2)**", "The steps are equal: −3 across, +2 up, every time ✓"]],
            ["Think", "How would you cut a line into **four** equal parts?", "Halve it, then halve each half. Three points: the midpoint, and the midpoints of the two halves. The ratios are 1 : 3, 1 : 1 and 3 : 1."],
            ["Worked", "A(−2, −2), B(2, −4), and P is on AB with AP = {3|7}AB. Find P.", ["PB = {4|7}AB, so AP : PB = **3 : 4**", "{3|7} of the **whole**, so 4 parts are left."], ["x = {3 × 2 + 4 × (−2)|7} = −{2|7}", "Section formula."], ["y = {3 × (−4) + 4 × (−2)|7} = −{20|7}", "P is **(−{2|7}, −{20|7})**."]],
            ["Careful", "AP = {3|7}AB is **not** the ratio 3 : 7. It's 3 : **4**."],
            ["Sum", "Find the midpoint of (−3, 5) and (7, −1).", "(2, 2)", "Average of x, average of y.", "{4|2} and {4|2}.", [["(4, 4)", "stop", "Divide by 2."], ["(5, 3)", "sign", "Add them, don't take away."]]],
            ["Sum", "AP = {2|5}AB. In what ratio does P divide AB?", "2 : 3", "How much is left?", "5 − 2 = 3 parts are left.", [["2 : 5", "idea", "5 is the whole. How much is left after P?"], ["3 : 2", "read", "AP comes first."]]]
        ],
        tell: ["State the midpoint formula. How do you find the points of trisection?", [
            "**Midpoint = ({x₁ + x₂|2}, {y₁ + y₂|2})**.",
            "The **centre** of a circle is the midpoint of a diameter.",
            "**Trisection**: two points, in the ratios **1 : 2 and 2 : 1**.",
            "**Four equal parts**: 1 : 3, 1 : 1 and 3 : 1.",
            "**AP = {3|7}AB** means the ratio **3 : 4**."
        ]]
    },
    {
        title: "Finding the ratio",
        see: 7,
        read: [
            "Now the point is known and the ratio isn't. Call it **k : 1**. That way there's only one unknown.",
            ["Equation", "P = ({kx₂ + x₁|k + 1}, {ky₂ + y₁|k + 1})", "The section formula with m₁ = k and m₂ = 1."],
            ["Worked", "In what ratio does (−4, 6) divide the line from (−6, 10) to (3, −8)?", ["−4 = {3k − 6|k + 1}", "Use the x-coordinates."], ["−4k − 4 = 3k − 6", "Cross multiply."], ["7k = 2, so k = {2|7}", "Collect."], ["The ratio is **2 : 7**", "{2|7} : 1. Check with y: {2 × (−8) + 7 × 10|9} = {54|9} = 6 ✓"]],
            ["Table", ["Cut by the", "Then", "So use"], ["**x-axis**", "y = 0", "the **y**-coordinates"], ["**y-axis**", "x = 0", "the **x**-coordinates"]],
            ["Worked", "In what ratio does the y-axis divide the line from (5, −6) to (−1, −4), and where?", ["{−k + 5|k + 1} = 0", "On the y-axis, x = 0."], ["−k + 5 = 0, so k = 5: **5 : 1**", "Only the top has to be 0."], ["y = {5 × (−4) − 6|6} = −{26|6} = −{13|3}", "Put k = 5 into y."], ["The point is **(0, −{13|3})**", "Two answers: the ratio **and** the point."]],
            ["Think", "You get a negative k. What does it mean?", "The point isn't between A and B. It divides the line **externally**. That comes in higher classes. Here, check your signs."],
            ["Sum", "In what ratio does the x-axis divide the line from (1, −5) to (−4, 5)?", "1 : 1", "{5k − 5|k + 1} = 0", "k = 1, so it's the midpoint: (−{3|2}, 0).", [["1 : 4", "read", "On the x-axis y = 0. Use the y-coordinates."]]],
            ["Sum", "In what ratio does (−1, 6) divide the line from (−3, 10) to (6, −8)?", "2 : 7", "−1 = {6k − 3|k + 1}", "−k − 1 = 6k − 3, so 7k = 2.", [["7 : 2", "read", "k = {2|7}, so it's 2 : 7."], ["2/5", "sign", "−k − 1 = 6k − 3 gives 7k = 2."]]]
        ],
        tell: ["How do you find the ratio in which a point divides a line?", [
            "Call it **k : 1** and use **one** coordinate to find k.",
            "**Check** it with the other coordinate.",
            "Cut by the **x-axis**: **y = 0**. Cut by the **y-axis**: **x = 0**.",
            "k = {2|7} means the ratio **2 : 7**.",
            "Put k back in to get the **point**."
        ]]
    },
    {
        title: "Parallelograms and rhombuses",
        see: { kind: 'figure', label: 'The diagonals of a parallelogram bisect each other', at: { A: [80, 180], B: [270, 180], C: [350, 50], D: [160, 50], O: [215, 115] }, lines: 'AB BC CD DA', dashed: 'AC BD', put: { O: [0, 20] }, steps: [['In order', 'AB *BC', 'The corners are named in order: A, B, C, D, around the figure.'], ['One diagonal', 'AC', 'O is the midpoint of AC.'], ['The other', '*BD', 'And the midpoint of BD. The same point!']] },
        read: [
            ["Equation", "The diagonals of a parallelogram bisect each other", "So **midpoint of AC = midpoint of BD**."],
            ["Worked", "A(6, 1), B(8, 2), C(9, 4) and D(p, 3) are the corners of a parallelogram, in order. Find p.", ["Midpoint of AC: ({15|2}, {5|2})", "A and C are opposite corners."], ["Midpoint of BD: ({8 + p|2}, {5|2})", "B and D are opposite."], ["{15|2} = {8 + p|2}", "The same point."], ["p = **7**", "15 − 8."]],
            ["Careful", "**Taken in order** means going around: A, B, C, D. So the diagonals are **AC and BD**, not AB and CD."],
            ["Equation", "Area of a rhombus = {1|2} × d₁ × d₂", "Half of the product of its **diagonals**."],
            ["Worked", "Find the area of the rhombus (3, 0), (4, 5), (−1, 4), (−2, −1).", ["d₁ = √(16 + 16) = 4√2", "From (3, 0) to (−1, 4)."], ["d₂ = √(36 + 36) = 6√2", "From (4, 5) to (−2, −1)."], ["{1|2} × 4√2 × 6√2 = **24**", "√2 × √2 = 2."]],
            ["Worked", "On a sports field AD is 100 m long, with lines 1 m apart. A green flag is {1|4} of AD up the 2nd line and a red one {1|5} of AD up the 8th. How far apart are they, and where is the middle?", ["Green (2, 25) and red (8, 20)", "{1|4} of 100 and {1|5} of 100."], ["√(36 + 25) = **√(61) m**", "The distance."], ["Middle: **(5, 22.5)**", "On the 5th line, 22.5 m up."]],
            ["Sum", "(1, 2), (4, y), (x, 6) and (3, 5) are the corners of a parallelogram, in order. Find x.", "6", "{1 + x|2} = {4 + 3|2}", "1 + x = 7. And 2 + 6 = y + 5 gives y = 3.", [["8", "sign", "x = 7 − 1."], ["3", "read", "That's y."]]],
            ["Sum", "The diagonals of a rhombus are 6√2 and 8√2. Find its area.", "48", "{1|2} × 6√2 × 8√2", "{1|2} × 48 × 2.", [["96", "stop", "Halve it."], ["24", "calc", "√2 × √2 = 2."]]]
        ],
        tell: ["How do coordinates help with parallelograms and rhombuses?", [
            "In a parallelogram the **diagonals bisect each other**: midpoint of AC = midpoint of BD.",
            "\"**Taken in order**\" means A and C are opposite, and B and D.",
            "**Area of a rhombus = {1|2} × product of the diagonals.**",
            "Turn a story into **points first**, then use the formulas."
        ]]
    }
]);
