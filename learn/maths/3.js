// Maths chapter 3: Pair of Linear Equations in Two Variables. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '3',
    notes: [
        { heading: 'Two lines' },
        { point: 'General form: **a₁x + b₁y + c₁ = 0** and **a₂x + b₂y + c₂ = 0**. Each one is a straight line, and a **solution** is a point on **both**.' },
        { table: [['Compare the ratios', 'Lines', 'Solutions'], ['{a₁|a₂} ≠ {b₁|b₂}', '**Cross**', '**One** (consistent)'], ['{a₁|a₂} = {b₁|b₂} = {c₁|c₂}', '**Same line** (coincident)', '**Infinitely many** (consistent)'], ['{a₁|a₂} = {b₁|b₂} ≠ {c₁|c₂}', '**Parallel**', '**None** (inconsistent)']] },
        { heading: 'Solving without a graph' },
        { point: '**Substitution**: get x or y alone in one equation, then put it in the other.' },
        { point: '**Elimination**: make the x or y numbers match, then add or subtract to remove one letter.' },
        { example: 'Solve 3x + 2y = 12 and 5x − 2y = 4.', steps: ['The y numbers match (+2 and −2), so **add**: 8x = 16', '**x = 2**', 'Put it back: 6 + 2y = 12, so **y = 3**', 'Check in the other one: 10 − 6 = 4 ✓'], answer: 'x = 2, y = 3' },
        { heading: 'Turning words into equations' },
        { table: [['Story', 'Write'], ['Two-digit number, tens digit x, units digit y', '**10x + y**. Reversed: **10y + x**'], ['Age n years ago, or after n years', '**x − n**, or **x + n**'], ['Fixed charge x, then y for each extra day or km', '**x + (number) × y**'], ['Fraction', '**{x|y}**'], ['Supplementary angles, complementary angles', '**x + y = 180**, **x + y = 90**']] },
        { point: 'If the numbers swap (such as 47x + 31y and 31x + 47y), **add** the equations, then **subtract** them. It gives x + y and x − y.' },
        { trap: 'For "infinitely many solutions" you must check all three ratios, not just two.' },
        { trap: 'Move everything to the same side before you compare the ratios, so the signs are right.' },
        { remember: 'Always put your answer back into both equations. It takes 10 seconds.' }
    ],
    cards: [
        ['Solution of a pair of equations', 'Values of x and y that make both equations true'],
        ['Consistent', 'Has at least one solution'],
        ['Inconsistent', 'Has no solution'],
        ['{a₁|a₂} ≠ {b₁|b₂}', 'The lines cross: one solution'],
        ['{a₁|a₂} = {b₁|b₂} = {c₁|c₂}', 'The same line: infinitely many solutions'],
        ['{a₁|a₂} = {b₁|b₂} ≠ {c₁|c₂}', 'Parallel lines: no solution'],
        ['Substitution', 'Get one letter alone, and put it into the other equation'],
        ['Elimination', 'Make the numbers match, then add or subtract to remove a letter'],
        ['Two-digit number with digits x and y', '10x + y'],
        ['The same number reversed', '10y + x'],
        ['Coincident lines', 'Two equations for the same line'],
        ['Where a line cuts the y-axis', 'Put x = 0'],
        ['Where a line cuts the x-axis', 'Put y = 0']
    ],
    questions: [
        ['If x + y = 10 and x − y = 4, then x is', ['7', '3', '6', '14'], 0, 'Add them: 2x = 14.'],
        ['The pair 2x + 3y = 7 and 4x + 6y = 14 has', ['No solution', 'Infinitely many solutions', 'One solution', 'Two solutions'], 1, 'The second is the first multiplied by 2, so it is the same line.'],
        ['The pair 3x − 2y = 5 and 6x − 4y = 9 has', ['One solution', 'Infinitely many solutions', 'No solution', 'Two solutions'], 2, '{3|6} = {−2|−4}, but {5|9} is different. The lines are parallel.'],
        ['The pair x + 2y = 3 and 5x + ky = 7 has no solution. Then k is', ['2', '5', '7', '10'], 3, '{1|5} = {2|k} gives k = 10, and {3|7} isn\'t {1|5}.'],
        ['The pair 2x + 3y = 5 and 4x + ky = 10 has infinitely many solutions. Then k is', ['6', '3', '5', '10'], 0, 'Everything must be doubled, so k = 6.'],
        ['A pair of equations that has at least one solution is called', ['Parallel', 'Consistent', 'Inconsistent', 'Unequal'], 1, 'One solution or infinitely many are both consistent.'],
        ['The lines x = 3 and y = −2 meet at', ['(−2, 3)', '(3, 2)', '(3, −2)', '(0, 0)'], 2, 'x comes first, then y.'],
        ['The line 3x + 4y = 12 cuts the y-axis at', ['(4, 0)', '(3, 0)', '(0, 4)', '(0, 3)'], 3, 'On the y-axis x = 0, so 4y = 12.'],
        ['If 3x + 2y = 16 and 2x + 3y = 14, then x + y is', ['6', '30', '5', '2'], 0, 'Add them: 5x + 5y = 30.'],
        ['If 5x + 4y = 23 and 4x + 5y = 22, then x − y is', ['45', '1', '9', '5'], 1, 'Subtract them: x − y = 1.'],
        ['x = 2, y = −1 is a solution of', ['x + y = 3', '2x + y = 5', '3x + 2y = 4', 'x − 2y = 0'], 2, '3 × 2 + 2 × (−1) = 4.'],
        ['A father is 3 times as old as his child. Their ages add to 48. The child\'s age is', ['16', '24', '36', '12'], 3, 'x + 3x = 48, so x = 12.'],
        ['Two lines are coincident when', ['{a₁|a₂} = {b₁|b₂} = {c₁|c₂}', '{a₁|a₂} ≠ {b₁|b₂}', '{a₁|a₂} = {b₁|b₂} ≠ {c₁|c₂}', '{a₁|a₂} ≠ {c₁|c₂}'], 0, 'All three ratios match, so one equation is a multiple of the other.'],
        ['The sum of two numbers is 35 and their difference is 13. The bigger one is', ['22', '24', '11', '48'], 1, '(35 + 13) ÷ 2 = 24.'],
        ['2 pens and 3 pencils cost ₹32. 1 pen and 1 pencil cost ₹13. One pen costs', ['₹6', '₹8', '₹7', '₹13'], 2, 'Double the second: 2 pens and 2 pencils cost ₹26. So a pencil is ₹6 and a pen is ₹7.'],
        ['The lines x − 2y = 0 and 3x + 4y = 20 meet at', ['(2, 4)', '(−4, −2)', '(0, 5)', '(4, 2)'], 3, 'x = 2y, so 6y + 4y = 20 and y = 2.'],
        ['A two-digit number has tens digit x and units digit y. The number is', ['10x + y', 'x + y', 'xy', '10y + x'], 0, 'For example, 47 = 10 × 4 + 7.'],
        ['Assertion (A): x + y = 4 and x − y = 2 have exactly one solution. Reason (R): Parallel lines never meet.', ['Both are true, and R explains A', 'Both are true, but R doesn\'t explain A', 'A is true, but R is false', 'A is false, but R is true'], 1, 'Both are true, but these lines aren\'t parallel. They cross at (3, 1).']
    ],
    written: [
        [2, 'Solve: 2x + y = 11 and x − y = 1.', ['Add them: 3x = 12, so **x = 4**.', 'Then **y = 3**.']],
        [2, 'For which value of k do kx + 2y = 5 and 3x + y = 1 have no solution?', ['No solution needs **{k|3} = {2|1}**, so **k = 6**.', 'Check: {5|1} isn\'t 2, so the lines are parallel and not the same.']],
        [2, 'Are x − 3y = 4 and 2x − 6y = 9 consistent? Give a reason.', ['**{1|2} = {−3|−6}**, but **{4|9}** is different.', 'The lines are parallel, so the pair is **inconsistent**.']],
        [3, 'Solve by elimination: 3x + 4y = 17 and 5x − 2y = 11.', ['Multiply the second by 2: **10x − 4y = 22**', 'Add: 13x = 39, so **x = 3**', '9 + 4y = 17, so **y = 2**']],
        [3, 'The digits of a two-digit number add to 11. If the digits are reversed, the number goes down by 27. Find the number.', ['Let it be 10x + y. **x + y = 11**', '(10x + y) − (10y + x) = 27, so 9x − 9y = 27 and **x − y = 3**', 'x = 7 and y = 4. The number is **74**.']],
        [3, 'A taxi has a fixed charge plus a charge for each km. A 10 km trip costs ₹150 and a 16 km trip costs ₹222. Find both charges, and the cost of 25 km.', ['Fixed ₹x, and ₹y per km: **x + 10y = 150** and **x + 16y = 222**', 'Subtract: 6y = 72, so **y = ₹12** and **x = ₹30**', '25 km costs 30 + 25 × 12 = **₹330**']],
        [3, 'Six years ago, Meena was four times as old as her niece. Four years from now, she will be twice as old. Find their ages now.', ['**M − 6 = 4(n − 6)** and **M + 4 = 2(n + 4)**', 'So M = 4n − 18 and M = 2n + 4, which gives 2n = 22', 'The niece is **11** and Meena is **26**.']],
        [3, 'A fraction becomes {1|2} if 1 is added to both its top and bottom. It becomes {1|3} if 1 is taken from the top only. Find the fraction.', ['{x + 1|y + 1} = {1|2} gives **2x − y = −1**', '{x − 1|y} = {1|3} gives **3x − y = 3**', 'Subtract: x = 4 and y = 9. The fraction is **{4|9}**.']],
        [4, 'Case study: At a canteen, 3 sandwiches and 2 juices cost ₹170. 2 sandwiches and 5 juices cost ₹205. (i) Write the two equations. (ii) Without solving, show that there is one solution. (iii) Find the price of each. (iv) What do 4 sandwiches and 4 juices cost?', ['(i) **3x + 2y = 170** and **2x + 5y = 205**', '(ii) **{3|2} ≠ {2|5}**, so the lines cross once.', '(iii) 6x + 4y = 340 and 6x + 15y = 615, so 11y = 275. Juice **₹25**, sandwich **₹40**.', '(iv) 4 × 40 + 4 × 25 = **₹260**']],
        [5, 'Solve x + y = 5 and 2x − y = 4 by drawing their graphs. Find the area of the triangle the lines make with the x-axis.', ['x + y = 5 goes through **(0, 5), (5, 0)** and (3, 2).', '2x − y = 4 goes through **(0, −4), (2, 0)** and (3, 2).', 'They cross at **(3, 2)**, so x = 3 and y = 2.', 'The triangle has corners **(2, 0), (5, 0) and (3, 2)**: base 3, height 2.', 'Area = {1|2} × 3 × 2 = **3 square units**']],
        [5, 'Two people\'s incomes are in the ratio 5 : 4 and their spending is in the ratio 7 : 5. Each saves ₹3,000 a month. Find their incomes.', ['Incomes 5x and 4x, spending 7y and 5y.', '**5x − 7y = 3000** and **4x − 5y = 3000**', 'Multiply by 4 and 5: 20x − 28y = 12,000 and 20x − 25y = 15,000', 'Subtract: 3y = 3000, so y = 1000 and **x = 2000**', 'Their incomes are **₹10,000 and ₹8,000**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'One clue isn\'t enough',
                say: [
                    '"Two numbers add to 5." What are they? 1 and 4? 2 and 3? 2.5 and 2.5? There are endless answers, and together they make a **straight line**.',
                    'Add a second clue, "their difference is 1", and you get another line. Only **one point** is on both.'
                ],
                see: { kind: 'lines', cases: [['Difference is 1', [1, 1, 5], [1, -1, 1]], ['Difference is 3', [1, 1, 5], [1, -1, 3]]] },
                ask: ['Two numbers add to 8 and their difference is 2. They are', ['6 and 2', '7 and 1', '5 and 3', '4 and 4'], 2, 'Both clues must be true.', '5 + 3 = 8 and 5 − 3 = 2.']
            },
            {
                title: 'Three things two lines can do',
                say: ['Two lines on a page can **cross**, run **side by side** forever, or be **the same line** drawn twice. That is all. So a pair of equations has one solution, none, or infinitely many.'],
                see: { kind: 'lines', cases: [['They cross', [1, 1, 4], [1, -1, 2]], ['Side by side', [1, 2, 6], [2, 4, -4]], ['Same line', [1, -1, 2], [2, -2, 4]]] },
                ask: ['Two parallel lines have how many solutions?', ['None', 'One', 'Two', 'Infinitely many'], 0, 'Do they ever share a point?', 'They never meet, so nothing works for both. We call that inconsistent.']
            },
            {
                title: 'Know it without drawing',
                say: [
                    'Compare the numbers in front of x, y and the ones at the end. If the first two ratios are **different**, the lines cross.',
                    'If they are the **same**, look at the third. Same again: one line. Different: parallel.'
                ],
                see: { kind: 'sort', groups: ['One solution', 'None', 'Infinitely many'], items: [['x + y = 3, 2x + 2y = 6', 2, 'Everything is doubled.'], ['x + y = 3, 2x + 2y = 7', 1, 'x and y are doubled, but 7 isn\'t double 3.'], ['x + 2y = 5, 2x + y = 4', 0, '{1|2} and {2|1} are different.'], ['3x − y = 2, 6x − 2y = 4', 2, 'Everything is doubled.'], ['x − y = 1, x + y = 9', 0, '{1|1} and {−1|1} are different.'], ['2x + 3y = 1, 4x + 6y = 5', 1, 'x and y are doubled, but 5 isn\'t double 1.']], done: 'Different from the start: cross. Same, same, same: one line. Same, same, different: parallel.' },
                ask: ['x + 3y = 2 and 4x + 12y = k are the same line. Then k is', ['2', '6', '4', '8'], 3, 'What was the first equation multiplied by?', 'Everything is multiplied by 4, so k = 8.']
            },
            {
                title: 'Swap one letter away',
                say: ['**Substitution** is a swap. If y is the same as x − 1, then wherever you see y, you can write x − 1 instead. Now there is only one letter, and you know how to solve that.'],
                see: { kind: 'worked', q: 'Solve x − y = 1 and 2x + 3y = 12.', lines: [['y = x − 1', 'Get y alone in the easier equation.'], ['2x + 3(x − 1) = 12', 'Put it in place of y in the other one. Keep the bracket!'], ['5x − 3 = 12', 'Open the bracket: 2x + 3x − 3.'], ['x = 3', '5x = 15.'], ['y = 3 − 1 = 2', 'Go back to the first line. Check: 6 + 6 = 12 ✓']] },
                ask: ['If x = 2y and x + y = 9, then y is', ['3', '6', '9', '4.5'], 0, 'Put 2y in place of x.', '2y + y = 9, so y = 3.']
            },
            {
                title: 'Make one letter cancel',
                say: ['**Elimination** makes one letter disappear. Multiply the equations until the x numbers (or the y numbers) match. If their signs are the **same, subtract**. If they are **different, add**.'],
                see: { kind: 'worked', q: 'Solve 2x + 3y = 13 and 3x − 2y = 0.', lines: [['4x + 6y = 26 and 9x − 6y = 0', 'Multiply the first by 2 and the second by 3. Now both have 6y.'], ['13x = 26', 'The signs of 6y are different, so add.'], ['x = 2', 'Divide by 13.'], ['4 + 3y = 13, so y = 3', 'Put x = 2 in the first equation. Check: 6 − 6 = 0 ✓']] },
                ask: ['To remove y from 5x + 2y = 9 and 3x + 2y = 7, you should', ['Add', 'Multiply by 2', 'Subtract', 'Divide by y'], 2, 'Are the signs of 2y the same or different?', 'They are the same, so subtracting gives 2x = 2.']
            },
            {
                title: 'From a story to equations',
                say: [
                    'Give each unknown a letter, then translate each sentence into one equation. **Two unknowns need two sentences.**',
                    'A favourite: the two-digit number. 47 isn\'t 4 + 7, it is **10 × 4 + 7**.'
                ],
                see: { kind: 'worked', q: 'The digits of a two-digit number add to 9. The reversed number is 45 more. Find it.', lines: [['Number = 10x + y, reversed = 10y + x', 'x is the tens digit and y is the units digit.'], ['x + y = 9', 'The first sentence.'], ['10y + x = 10x + y + 45', 'The second sentence.'], ['9y − 9x = 45, so y − x = 5', 'Collect the letters, then divide by 9.'], ['2y = 14, so y = 7 and x = 2', 'Add it to x + y = 9.'], ['The number is 27', 'Check: 72 − 27 = 45 ✓']] },
                ask: ['A number has tens digit a and units digit 3. It is', ['a + 3', '10a + 3', '3a', '30 + a'], 1, 'Try it with 53.', '53 = 10 × 5 + 3, so it is 10a + 3.']
            }
        ],
        recap: [
            'Each equation is a **line**. The solution is where they **meet**.',
            'Ratios of x and y different: **one solution**.',
            'All three ratios the same: **infinitely many**. Only the last one different: **none**.',
            '**Substitution**: get a letter alone and swap it in.',
            '**Elimination**: match the numbers, then same signs subtract, different signs add.',
            'Two-digit number: **10x + y**.'
        ]
    }
});
