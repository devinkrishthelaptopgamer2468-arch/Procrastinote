// Learn deeply, Maths chapter 3: Pair of Linear Equations in Two Variables. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '3', [
    {
        title: "Two unknowns need two clues",
        see: 1,
        read: [
            "Meera goes to a fair. She rides the wheel some times and plays ring toss some times. There are **two** things you don't know.",
            ["Worked", "Each ride costs ₹3 and each game ₹4. She spent ₹20, and played half as many games as rides. Write this as equations.", ["Let x = rides and y = games.", "**Say what each letter means.** Always the first line."], ["y = {1|2}x", "Half as many games as rides."], ["3x + 4y = 20", "The money she spent."]],
            "An equation like 3x + 4y = 20 is **linear in two variables**. Its graph is a straight line, and **every point** on the line is a solution.",
            ["Think", "So how many solutions does 3x + 4y = 20 have on its own?", "**Infinitely many.** One clue leaves a whole line. The second clue cuts it down to one point."],
            "Two such equations together are a **pair of linear equations**. A solution must fit **both**. Here it's x = 4, y = 2: 2 is half of 4, and 12 + 8 = 20.",
            ["Equation", "a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0", "The **general form**. Everything is on one side."],
            ["Sum", "5 pens and 2 books cost ₹90. A book costs ₹10 more than a pen. If a pen costs ₹x, the book costs ₹x + 10. Find x.", "10", "5x + 2(x + 10) = 90", "7x = 70.", [["20", "read", "That's the book."], ["90/7", "calc", "Don't forget 2 × 10 = 20."]]],
            ["Sum", "Does x = 2, y = 3 fit both x + y = 5 and 2x − y = 2? Yes or no", "no/nope", "Put them into **both**.", "4 − 3 = 1, not 2. It fits only the first.", [["yes", "calc", "Check the second one: 4 − 3."]]]
        ],
        tell: ["What is a pair of linear equations, and what is its solution?", [
            "First write **what x and y stand for**.",
            "General form: **a₁x + b₁y + c₁ = 0** and **a₂x + b₂y + c₂ = 0**.",
            "One equation is a **line** with **infinitely many** solutions.",
            "A solution of the **pair** must fit **both** equations."
        ]]
    },
    {
        title: "Solving by drawing",
        see: { kind: 'lines', cases: [['x + y = 5, x − y = 1', [1, 1, 5], [1, -1, 1]], ['x + 3y = 6, 2x − 3y = 12', [1, 3, 6], [2, -3, 12]], ['y = 2x − 2, y = 4x − 4', [2, -1, 2], [4, -1, 4]]] },
        read: [
            ["Order", "The graphical method:", "For each equation, find **two** points (three is safer).", "x = 0 and y = 0 are the easy choices.", "Plot them and draw each line with a ruler. Label the lines.", "Read the point where they **cross**.", "**Check** it in both equations."],
            ["Worked", "Solve 2x + y = 6 and x − y = 3 with a graph.", ["2x + y = 6: (0, 6) and (3, 0)", "Put x = 0, then y = 0."], ["x − y = 3: (0, −3) and (3, 0)", "The same again."], ["Both lines go through **(3, 0)**", "That's where they cross."], ["x = 3, y = 0", "Check: 6 + 0 = 6 ✓ and 3 − 0 = 3 ✓"]],
            ["Think", "A shopper buys y skirts and x pants. The lines cross at (1, 0). What does the 0 mean?", "She bought 1 pair of pants and **no** skirts. 0 is a perfectly good answer."],
            ["Example", "Half the perimeter of a garden is 36 m, and its length is 4 m more than its width: x + y = 36 and x = y + 4. The lines cross at (20, 16)."],
            ["Careful", "Reading a graph is hard when the answer isn't whole, like ({4|13}, {1|19}). That's why we also need the **algebraic methods**."],
            ["Sum", "Where does 3x + 2y = 12 cross the x-axis? Give the point.", "(4, 0)", "On the x-axis, y = 0.", "3x = 12.", [["(0, 6)", "read", "That's on the y-axis."], ["(0, 4)", "read", "x comes first."]]],
            ["Sum", "10 students took part in a quiz. There were 4 more girls than boys. How many girls?", "7", "x + y = 10 and y = x + 4", "3 boys and 7 girls.", [["3", "read", "That's the boys."], ["6", "calc", "6 and 4 differ by 2, not 4."]]]
        ],
        tell: ["Explain the graphical method.", [
            "Find **two or three points** on each line. x = 0 and y = 0 are easy.",
            "**Draw** both lines on the same axes and label them.",
            "The **crossing point** is the solution.",
            "**Check** it in both equations.",
            "It's not exact when the answers aren't whole numbers."
        ]]
    },
    {
        title: "Cross, side by side, or the same",
        see: 2,
        read: [
            ["Think", "Two straight lines on a page. What can happen?", "They **cross** once, they're **parallel**, or they're **the same line**. Nothing else is possible."],
            ["Table", ["The lines", "Solutions", "The pair is called"], ["**Intersect** at one point", "**Exactly one** (unique)", "**Consistent**"], ["**Parallel**", "**None**", "**Inconsistent**"], ["**Coincident** (on top of each other)", "**Infinitely many**", "**Dependent**, and **consistent**"]],
            ["Words", ["Consistent", "It has a solution: one or many"], ["Inconsistent", "It has no solution"], ["Dependent", "The two equations say the same thing"]],
            ["Careful", "A **dependent pair is always consistent**, because it does have solutions. Many people forget that."],
            ["Example", "2x + 3y = 9 and 4x + 6y = 18: the second is just double the first. Same line, infinitely many solutions."],
            ["Check", "Two parallel rails are drawn as two lines. The pair of equations is", ["Consistent", "Inconsistent", "Dependent", "Both consistent and dependent"], 1, "They never meet, so there is no solution."],
            ["Sum", "How many solutions does x + y = 4 and 3x + 3y = 15 have?", "0", "Divide the second by 3.", "x + y can't be 4 and 5 at once.", [["1", "idea", "The second is x + y = 5. Can x + y be 4 and 5?"]]]
        ],
        tell: ["What are the three cases for two lines, and their names?", [
            "**Intersecting**: one solution, **consistent**.",
            "**Parallel**: no solution, **inconsistent**.",
            "**Coincident**: infinitely many solutions, **dependent and consistent**."
        ]]
    },
    {
        title: "Knowing without drawing",
        see: 3,
        read: [
            "Put both equations in the form a₁x + b₁y + c₁ = 0 and a₂x + b₂y + c₂ = 0. Then compare three ratios.",
            ["Table", ["Ratios", "Lines", "Solutions"], ["{a₁|a₂} ≠ {b₁|b₂}", "Intersect", "**One**"], ["{a₁|a₂} = {b₁|b₂} = {c₁|c₂}", "Coincide", "**Infinitely many**"], ["{a₁|a₂} = {b₁|b₂} ≠ {c₁|c₂}", "Parallel", "**None**"]],
            ["Worked", "What kind of pair is 9x + 3y + 12 = 0 and 18x + 6y + 26 = 0?", ["{a₁|a₂} = {9|18} = {1|2}", "Compare the x numbers."], ["{b₁|b₂} = {3|6} = {1|2}", "And the y numbers. Equal so far."], ["{c₁|c₂} = {12|26} = {6|13}", "This one is different."], ["Parallel, so **no solution: inconsistent**", "First two equal, last one different."]],
            ["Think", "{a₁|a₂} and {b₁|b₂} are different. Do you need the third ratio?", "No. You can stop. The lines cross once."],
            ["Worked", "Write a second line so that it goes with 2x + 3y − 8 = 0 as (i) crossing, (ii) parallel, (iii) the same line.", ["(i) 3x + 2y − 7 = 0", "Change the ratio of x and y."], ["(ii) 4x + 6y − 5 = 0", "Double x and y, but **not** the constant."], ["(iii) 4x + 6y − 16 = 0", "Double **everything**."]],
            ["Careful", "Take the signs with you, and bring fractions or swapped terms into order first. 9x = 2y + 7 is 9x **− 2y** − 7 = 0."],
            ["Sum", "For which k do 2x + 3y = 7 and 4x + ky = 20 have no solution?", "6", "Parallel: {2|4} = {3|k}", "k = 6. And {7|20} isn't {1|2}, so they're parallel, not the same.", [["3/2", "idea", "{2|4} = {3|k}. Cross multiply."], ["5", "idea", "The ratios are equal, not the differences."]]],
            ["Sum", "For which k do x + 2y = 3 and 5x + ky = 15 have infinitely many solutions?", "10", "All three ratios must be equal: {1|5} = {2|k} = {3|15}", "Everything is 5 times bigger.", [["2", "idea", "y must be 5 times bigger too."], ["5", "calc", "2 × 5 = 10."]]]
        ],
        tell: ["How do the ratios tell you what two lines do?", [
            "**{a₁|a₂} ≠ {b₁|b₂}**: they **cross**, one solution, consistent.",
            "**{a₁|a₂} = {b₁|b₂} = {c₁|c₂}**: **same line**, infinitely many solutions.",
            "**{a₁|a₂} = {b₁|b₂} ≠ {c₁|c₂}**: **parallel**, no solution, inconsistent.",
            "First bring both into the **form ax + by + c = 0**, with signs."
        ]]
    },
    {
        title: "A triangle on graph paper",
        see: { kind: 'figure', label: 'Two lines and the x-axis make a triangle', at: { A: [60, 190], B: [360, 190], C: [210, 40] }, lines: 'AB BC CA', put: { A: [-16, -2], B: [16, -2], C: [0, -16] }, texts: [[60, 212, '(−1, 0)'], [360, 212, '(4, 0)'], [285, 30, '(2, 3)']], steps: [['The two lines', 'CA *CB', 'x − y + 1 = 0 in blue and 3x + 2y − 12 = 0 in orange. They cross at (2, 3).'], ['The base', 'AB', 'The x-axis. Put y = 0 in each line to get the two corners.'], ['The triangle', 'ABC', 'Base 5, height 3. Area = {1|2} × 5 × 3 = 7.5 square units.']] },
        read: [
            "A favourite question: two lines and the **x-axis** make a triangle. Find its corners (the **vertices**) and its area.",
            ["Worked", "Find the corners of the triangle made by x − y + 1 = 0, 3x + 2y − 12 = 0 and the x-axis.", ["Corner 1: where the two lines cross.", "x = 2, y = 3 fits both. So **(2, 3)**."], ["Corner 2: y = 0 in x − y + 1 = 0", "x = −1. So **(−1, 0)**."], ["Corner 3: y = 0 in 3x + 2y − 12 = 0", "3x = 12. So **(4, 0)**."], ["Shade the triangle between them.", "The question asks for the shading."]],
            ["Think", "What is its area?", "The base on the x-axis goes from −1 to 4: **5** units. The height is the y of the top corner: **3**. Area = {1|2} × 5 × 3 = **7.5** square units."],
            ["Careful", "From −1 to 4 is **5**, not 3. With the **y-axis** instead, put x = 0 in each line."],
            ["Sum", "2x − y = 4 and x + y = 5 cross at (3, 2). They meet the x-axis at 2 and 5. Find the area of the triangle.", "3", "Base from 2 to 5, height 2.", "{1|2} × 3 × 2 = 3.", [["6", "calc", "Don't forget the half."], ["5", "calc", "The base goes from 2 to 5. That's 3."]]]
        ],
        tell: ["How do you find a triangle made by two lines and the x-axis?", [
            "**Top corner**: where the two lines cross.",
            "**Base corners**: put **y = 0** in each line.",
            "**Shade** the region between the lines and the axis.",
            "Area = **{1|2} × base × height**. The height is the **y** of the crossing point."
        ]]
    },
    {
        title: "Substitution",
        see: 4,
        read: [
            ["Order", "The substitution method:", "From the **easier** equation, get one letter alone.", "**Put it into the other** equation. Now there's only one letter. Solve it.", "Put the value **back** to find the other letter.", "Check in both."],
            ["Worked", "Solve 3x − 5y = 4 and x + 2y = 5.", ["x = 5 − 2y", "The second equation is easier, because x has no number."], ["3(5 − 2y) − 5y = 4", "Put it into the **first**, with brackets."], ["15 − 6y − 5y = 4, so 11y = 11 and y = 1", "Open the bracket."], ["x = 5 − 2 = **3**, y = **1**", "Check: 9 − 5 = 4 ✓"]],
            ["Think", "Why not put x = 5 − 2y back into x + 2y = 5?", "You'd get 5 = 5. It came from that equation, so it can't tell you anything new. Always use the **other** one."],
            ["Example", "Decimals? Clear them first. 0.2x + 0.3y = 1.3 becomes 2x + 3y = 13, and 0.4x + 0.5y = 2.3 becomes 4x + 5y = 23. Then x = 2, y = 3."],
            ["Example", "Roots? The same steps. √2x + √3y = 0 and √3x − √8y = 0 give x = 0 and y = 0."],
            ["Careful", "3(5 − 2y) is 15 **− 6y**. The 3 multiplies both parts."],
            ["Sum", "Solve y = 2x − 3 and 3x + y = 12. What is x?", "3", "3x + (2x − 3) = 12", "5x = 15. Then y = 3.", [["9/5", "sign", "5x = 12 + 3."], ["15", "stop", "That's 5x."]]],
            ["Sum", "x = 4 − 3y and 2x + y = 3. What is y?", "1", "2(4 − 3y) + y = 3", "8 − 5y = 3, so 5y = 5. Then x = 1.", [["11/5", "sign", "8 − 5y = 3 gives 5y = 5."], ["5", "stop", "That's 5y."]]]
        ],
        tell: ["Explain the substitution method in steps.", [
            "Get **one letter alone** in the easier equation.",
            "**Substitute** it in the **other** equation, with **brackets**.",
            "**Solve** for the one letter that's left.",
            "Put it **back** to find the other. **Check** in both.",
            "Clear **decimals and fractions** first."
        ]]
    },
    {
        title: "When the letters disappear",
        see: { kind: 'worked', q: 'Solve x + 2y = 4 and 2x + 4y = 12.', lines: [['x = 4 − 2y', 'From the first.'], ['2(4 − 2y) + 4y = 12', 'Put it in the second.'], ['8 = 12', 'The y cancelled, and this is false.'], ['No solution', 'The lines are parallel.']] },
        read: [
            "Sometimes both letters cancel and you're left with only numbers. That isn't a mistake. It's an answer.",
            ["Table", ["What's left", "It means"], ["Something **true**, like 18 = 18", "**Infinitely many** solutions (same line)"], ["Something **false**, like 8 = 12", "**No** solution (parallel lines)"]],
            ["Worked", "2 pencils and 3 erasers cost ₹9. 4 pencils and 6 erasers cost ₹18. Find each price.", ["2x + 3y = 9, so x = {9 − 3y|2}", "Get x alone."], ["4 × {9 − 3y|2} + 6y = 18", "Put it in the second."], ["18 − 6y + 6y = 18, so 18 = 18", "True, whatever y is."], ["**Infinitely many solutions.** You can't find one price.", "The second clue only doubles the first. It tells you nothing new."]],
            ["Think", "Two rails are x + 2y = 4 and 2x + 4y = 12. Will they ever cross?", "You get 8 = 12, which is false. So **no**, and that's how rails should be."],
            ["Careful", "Don't write y = 0 when the letters cancel. Say **true or false**, then what it means."],
            ["Sum", "While solving you get 0 = 9. How many solutions?", "0", "Is 0 = 9 true?", "It's false, so there is no solution.", [["9", "idea", "0 = 9 isn't a value. It's a false sentence."], ["1", "idea", "A false sentence means there's none."]]]
        ],
        tell: ["What does it mean when both letters cancel?", [
            "A **true** statement (18 = 18): **infinitely many** solutions, dependent pair.",
            "A **false** statement (0 = 9): **no** solution, inconsistent pair.",
            "It happens in **substitution and in elimination**."
        ]]
    },
    {
        title: "Elimination",
        see: 5,
        read: [
            "Elimination means **making one letter disappear** by adding or subtracting the equations.",
            ["Order", "The elimination method:", "Multiply the equations so that one letter has the **same number** in both.", "**Same signs: subtract. Different signs: add.** That letter is gone.", "Solve for the letter that's left.", "Put it into one of the first equations to find the other."],
            ["Worked", "Solve 3x + 4y = 10 and 2x − 2y = 2.", ["3x + 4y = 10 and 4x − 4y = 4", "Multiply the second by 2, so both have a 4y."], ["7x = 14, so x = 2", "Different signs, so **add**."], ["6 + 4y = 10, so y = **1**", "Put x = 2 into the first."], ["x = **2**, y = **1**", "Check: 4 − 2 = 2 ✓"]],
            ["Worked", "Solve 5x + 3y = 9 and 2x − 4y = 14.", ["20x + 12y = 36 and 6x − 12y = 42", "Times 4 and times 3: the LCM of 3 and 4 is 12."], ["26x = 78, so x = 3", "Add."], ["15 + 3y = 9, so y = **−2**", "Put it back."]],
            ["Example", "Fractions? Multiply by the LCM first. {x|2} + {2y|3} = −1 becomes 3x + 4y = −6, and x − {y|3} = 3 becomes 3x − y = 9. Subtract: 5y = −15, so y = −3 and x = 2."],
            ["Think", "Substitution or elimination: which one should you use?", "If a letter stands alone (like x + 2y), **substitution** is quick. If every letter has a number, **elimination** is easier. Both give the same answer."],
            ["Careful", "When you **subtract**, change **every** sign of the second line, the last number too."],
            ["Sum", "Solve x + y = 7 and 3x − y = 5. What is x?", "3", "+y and −y: add the two.", "4x = 12. Then y = 4.", [["4", "read", "That's y."], ["12", "stop", "That's 4x."], ["1", "calc", "Add them: 7 + 5 = 12."]]],
            ["Sum", "Solve 2x + 3y = 12 and 2x − y = 4. What is y?", "2", "2x and 2x: subtract.", "4y = 8. Then x = 3.", [["4", "sign", "3y − (−y) = 4y."], ["3", "read", "That's x."], ["8", "stop", "That's 4y."]]]
        ],
        tell: ["Explain the elimination method in steps.", [
            "**Multiply** to make the numbers of one letter **equal**.",
            "**Same signs: subtract. Different signs: add.**",
            "**Solve** for the letter that's left.",
            "**Put it back** to get the other one, and check.",
            "Clear **fractions** first with the LCM."
        ]]
    },
    {
        title: "Stories about ages",
        see: { kind: 'worked', q: '5 years ago Ravi was 3 times as old as Anu. In 10 years he will be twice as old. Find their ages.', lines: [['Now: Ravi x, Anu y', 'Always use the ages now.'], ['x − 5 = 3(y − 5), so x − 3y = −10', 'Take 5 from both.'], ['x + 10 = 2(y + 10), so x − 2y = 10', 'Add 10 to both.'], ['y = 20 and x = 50', 'Subtract the two.'], ['Check: 45 = 3 × 15 ✓ and 60 = 2 × 30 ✓', 'Ravi is 50 and Anu is 20.']] },
        read: [
            ["Order", "For ages:", "Let the ages **now** be x and y.", "**Years ago**: take away from **both**. **In some years**: add to **both**.", "Write one equation for each sentence."],
            ["Think", "\"Three times as old as his son\" is which one: father = 3 × son, or son = 3 × father?", "**Father = 3 × son.** The bigger person is on one side alone. Test it with easy numbers, like 30 and 10."],
            ["Worked", "Seven years ago a father was 7 times as old as his daughter. In 3 years he'll be 3 times as old. Find their ages.", ["s − 7 = 7(t − 7), so s − 7t = −42", "s is the father, t the daughter."], ["s + 3 = 3(t + 3), so s − 3t = 6", "Both get 3 years older."], ["4t = 48, so t = 12", "Subtract the first from the second."], ["s = 3 × 12 + 6 = **42**, t = **12**", "Check: 35 = 7 × 5 ✓ and 45 = 3 × 15 ✓"]],
            ["Careful", "Change **both** ages. The daughter gets older too."],
            ["Sum", "In 5 years a mother will be 3 times as old as her son. 5 years ago she was 7 times as old. How old is the son now?", "10", "m + 5 = 3(s + 5) and m − 5 = 7(s − 5)", "m − 3s = 10 and m − 7s = −30, so 4s = 40.", [["40", "read", "That's the mother."], ["5", "read", "That's 5 years ago. How old is he now?"], ["15", "read", "That's in 5 years."]]]
        ],
        tell: ["How do you set up an age problem?", [
            "Let **x and y be the ages now**.",
            "**n years ago**: x − n **and** y − n. **After n years**: x + n **and** y + n.",
            "\"3 times as old as\" goes on the **older** person: **older = 3 × younger**.",
            "**Check** the answer in the story."
        ]]
    },
    {
        title: "Stories about digits and fractions",
        see: 6,
        read: [
            ["Equation", "Number = 10x + y. Reversed = 10y + x", "x is the **tens** digit and y the **units** digit. 56 = 10 × 5 + 6."],
            ["Worked", "A two-digit number and its reverse add to 66. The digits differ by 2. Find the number.", ["(10x + y) + (10y + x) = 66", "The number plus its reverse."], ["11(x + y) = 66, so x + y = 6", "Divide by 11."], ["x − y = 2 or y − x = 2", "We don't know which digit is bigger. **Two cases.**"], ["First: x = 4, y = 2. Second: x = 2, y = 4", "Solve each with x + y = 6."], ["**42 and 24**", "There are two such numbers."]],
            ["Careful", "The number isn't xy. That would mean x **times** y."],
            ["Worked", "A fraction becomes 1 if you add 1 to the top and take 1 from the bottom. It becomes {1|2} if you only add 1 to the bottom. Find it.", ["{x + 1|y − 1} = 1, so x − y = −2", "Cross multiply."], ["{x|y + 1} = {1|2}, so 2x − y = 1", "Cross multiply."], ["x = 3 and y = 5: **{3|5}**", "Subtract. Check: {4|4} = 1 ✓ and {3|6} = {1|2} ✓"]],
            ["Sum", "The digits of a two-digit number add to 9. 9 times the number is twice its reverse. Find the number.", "18", "9(10x + y) = 2(10y + x)", "88x = 11y, so y = 8x. With x + y = 9: x = 1, y = 8.", [["81", "read", "That's the reverse. 9 × 81 isn't 2 × 18."], ["1 and 8", "stop", "Put the digits together."], ["8", "stop", "That's only one digit."]]],
            ["Sum", "Add 2 to the top and bottom of a fraction and it becomes {9|11}. Add 3 to both and it becomes {5|6}. What is the top number?", "7", "11(x + 2) = 9(y + 2) and 6(x + 3) = 5(y + 3)", "11x − 9y = −4 and 6x − 5y = −3 give x = 7, y = 9.", [["9", "read", "That's the bottom."], ["7/9", "read", "That's the whole fraction. The question wants the top."]]]
        ],
        tell: ["How do you write digit and fraction problems as equations?", [
            "Two-digit number: **10x + y**. Reversed: **10y + x**.",
            "Number + reverse = **11(x + y)**.",
            "\"The digits differ by 2\" gives **two cases**.",
            "Fraction **{x|y}**: change the top and bottom as told, then **cross multiply**."
        ]]
    },
    {
        title: "Stories about money, angles and ratios",
        see: { kind: 'worked', q: 'A library charges a fixed amount for 3 days, then extra for each day. 7 days cost ₹27 and 5 days cost ₹21.', lines: [['Fixed ₹x, each extra day ₹y', 'Say what the letters mean.'], ['x + 4y = 27', '7 days: 3 fixed, 4 extra.'], ['x + 2y = 21', '5 days: 3 fixed, 2 extra.'], ['2y = 6, so y = 3 and x = 15', 'Subtract.'], ['₹15 fixed and ₹3 a day', 'Check: 15 + 12 = 27 ✓']] },
        read: [
            ["Table", ["Story", "Equations"], ["**Fixed charge + per km**", "x + 10y = 105 and x + 15y = 155"], ["**Notes**: 25 notes of ₹50 and ₹100 make ₹2000", "x + y = 25 and 50x + 100y = 2000"], ["**Supplementary angles**, one 18° bigger", "x + y = 180 and x − y = 18"], ["One number is **3 times** the other, difference 26", "x = 3y and x − y = 26"]],
            ["Worked", "Two people's incomes are in the ratio 9 : 7 and their spending is 4 : 3. Each saves ₹2000 a month. Find their incomes.", ["Incomes 9x and 7x, spending 4y and 3y", "Use the **ratio** to name them."], ["9x − 4y = 2000 and 7x − 3y = 2000", "Income − spending = saving."], ["27x − 12y = 6000 and 28x − 12y = 8000", "Times 3 and times 4."], ["x = 2000", "Subtract."], ["Incomes: **₹18,000 and ₹14,000**", "9 × 2000 and 7 × 2000. Don't stop at x."]],
            ["Think", "In the taxi story, what does the y = 10 in x + 10y = 105 stand for, and how do you get the fare for 25 km?", "Subtract the two: 5y = 50, so y = **₹10 per km** and x = **₹5**. For 25 km: 5 + 250 = **₹255**."],
            ["Example", "Some equations aren't linear at first, like {2|x} + {3|y} = 13. Put p = {1|x} and q = {1|y}, and it becomes **2p + 3q = 13**. The book only mentions this in its summary."],
            ["Sum", "25 notes, all ₹50 or ₹100, make ₹2000. How many ₹100 notes?", "15", "x + y = 25 and x + 2y = 40", "y = 15 and x = 10.", [["10", "read", "Those are the ₹50 notes."], ["20", "calc", "20 × 100 is already 2000, but there are 25 notes."]]],
            ["Sum", "7 bats and 6 balls cost ₹3800. 3 bats and 5 balls cost ₹1750. What does one bat cost?", "500", "Times 5 and times 6 to make the balls equal.", "35x − 18x = 19000 − 10500, so 17x = 8500. A ball costs ₹50.", [["50", "read", "That's a ball."], ["8500", "stop", "That's 17x."]]],
            ["Sum", "Two supplementary angles differ by 18°. How big is the larger one?", "99", "Supplementary angles add to 180°.", "2x = 198.", [["81", "read", "That's the smaller one."], ["54", "idea", "Supplementary is 180°, not 90°."]]]
        ],
        tell: ["How do you set up problems with charges, notes, angles and ratios?", [
            "**Fixed + per unit**: x + (number) × y.",
            "**Notes or coins**: one equation for **how many**, one for the **value**.",
            "**Supplementary** angles add to **180°**.",
            "**Ratio 9 : 7**: call them **9x and 7x**. At the end multiply back.",
            "**Income − spending = saving.**",
            "{1|x} and {1|y}: put **p = {1|x}, q = {1|y}**."
        ]]
    }
]);
