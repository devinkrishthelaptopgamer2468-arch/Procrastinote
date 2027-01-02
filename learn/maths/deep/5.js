// Learn deeply, Maths chapter 5: Arithmetic Progressions. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '5', [
    {
        title: "Patterns all around you",
        see: { kind: 'sort', groups: ['Add the same each time', 'Multiply', 'Something else'], items: [['8000, 8500, 9000, …', 0, 'A salary that grows by 500.'], ['10000, 12500, 15625, …', 1, 'Each is {5|4} of the one before.'], ['1, 4, 9, 16, …', 2, 'Squares of 1, 2, 3, 4.'], ['45, 43, 41, 39, …', 0, 'Rungs of a ladder: −2 each time.'], ['1, 1, 2, 3, 5, 8, …', 2, 'Rabbit pairs: each is the sum of the last two.'], ['100, 150, 200, 250, …', 0, 'Money in a box: +50.']], done: 'The first kind is called an arithmetic progression.' },
        read: [
            "Nature loves patterns: the petals of a sunflower, the holes of a honeycomb, the spirals on a pineapple. Numbers have patterns too.",
            ["Table", ["Story", "Numbers", "Rule"], ["A salary of ₹8000 that goes up by ₹500 a year", "8000, 8500, 9000, …", "**Add** 500"], ["Ladder rungs, each 2 cm shorter", "45, 43, 41, …", "**Add** −2"], ["Savings that become {5|4} of themselves", "10000, 12500, 15625, …", "**Multiply** by {5|4}"], ["Small squares in a big square", "1, 4, 9, 16, …", "**Square** the position"], ["Pairs of rabbits", "1, 1, 2, 3, 5, 8, …", "**Add the last two**"]],
            ["Think", "Which two of these follow the same kind of rule?", "The salary and the ladder. Both **add a fixed number** each time. It doesn't matter that one goes down."],
            "This chapter is about exactly that kind: lists where you **add the same number** again and again.",
            ["Sum", "What comes next in 45, 43, 41, 39?", "37", "How much does it change each time?", "39 − 2 = 37.", [["41", "sign", "It's going down."], ["38", "calc", "It goes down by 2."]]],
            ["Sum", "What comes next in 1, 1, 2, 3, 5, 8?", "13", "Add the last two.", "5 + 8 = 13.", [["11", "idea", "It isn't +3 each time. Add the last two numbers."]]]
        ],
        tell: ["Give examples of number patterns and say which kind this chapter is about.", [
            "Some lists grow by **adding** a fixed number: a salary, a money box, ladder rungs.",
            "Some **multiply** (savings with interest), some are **squares**, some **add the last two** (rabbits).",
            "This chapter: lists where you **add a fixed number** to get the next one."
        ]]
    },
    {
        title: "What is an AP?",
        see: 1,
        read: [
            "An **arithmetic progression (AP)** is a list of numbers where each term comes from **adding a fixed number** to the term before it. Only the first term has nothing before it.",
            ["Words", ["Term", "Each number in the list: a₁, a₂, a₃, …, aₙ"], ["First term, a", "Where the list starts"], ["Common difference, d", "The fixed number you add. It can be **positive, negative or zero**."]],
            ["Equation", "a, a + d, a + 2d, a + 3d, …", "The **general form** of an AP."],
            ["Table", ["AP", "a", "d"], ["6, 9, 12, 15, …", "6", "3"], ["6, 3, 0, −3, …", "6", "−3"], ["−7, −9, −11, …", "−7", "−2"], ["2, 2, 2, 2, …", "2", "0"], ["1.0, 1.1, 1.2, …", "1.0", "0.1"]],
            ["Words", ["Finite AP", "It **ends**: 147, 148, …, 157. It has a **last term**."], ["Infinite AP", "It goes on for ever: 1, 2, 3, … There's no last term."]],
            ["Think", "How much do you need to know to write a whole AP?", "Just two numbers: **a and d**. Knowing only one of them isn't enough."],
            ["Sum", "a = 4 and d = −3. What is the 4th term?", "−5", "4, 1, −2, …", "4, 1, −2, −5.", [["−8", "calc", "From the 1st to the 4th there are 3 steps, not 4."], ["13", "sign", "d is negative, so it goes down."]]],
            ["Sum", "What is d in {3|2}, {1|2}, −{1|2}, −{3|2}, …?", "−1", "Second minus first.", "{1|2} − {3|2} = −1.", [["1", "sign", "It's going down: second **minus** first."]]]
        ],
        tell: ["What is an arithmetic progression?", [
            "A list where each term = **previous term + a fixed number**.",
            "The fixed number is the **common difference d**. It can be **positive, negative or zero**.",
            "General form: **a, a + d, a + 2d, a + 3d, …**",
            "**Finite** APs have a **last term**. **Infinite** ones don't.",
            "You need **a and d** to know an AP."
        ]]
    },
    {
        title: "Is this list an AP?",
        see: { kind: 'sort', groups: ['AP', 'Not an AP'], items: [['4, 10, 16, 22', 0, '+6 each time.'], ['2, 4, 8, 16', 1, '+2, then +4.'], ['√3, √(12), √(27)', 0, '√3, 2√3, 3√3. d = √3.'], ['1, 9, 25, 49', 1, '+8, then +16.'], ['−2, 2, −2, 2', 1, '+4, then −4.'], ['a, 2a, 3a, 4a', 0, 'd = a.'], ['0.2, 0.22, 0.222', 1, '+0.02, then +0.002.'], ['√3, √6, √9', 1, 'The roots don\'t grow evenly.']], done: 'Check the differences. All of them must be equal.' },
        read: [
            ["Equation", "d = aₖ₊₁ − aₖ", "Any term **minus the one before it** (the preceding term). If it's the same every time, the list is an AP."],
            ["Worked", "Is 1, −1, −3, −5, … an AP? Write the next two terms.", ["−1 − 1 = −2", "Second minus first."], ["−3 − (−1) = −2", "Careful with the double minus."], ["−5 − (−3) = −2", "All the same, so **yes**, d = −2."], ["Next: **−7 and −9**", "Keep adding −2."]],
            ["Careful", "Always **later minus earlier**, even when the later one is smaller. For 6, 3, 0: d = 3 − 6 = **−3**, not 3."],
            ["Example", "Tidy roots first. √2, √8, √(18), √(32) is √2, 2√2, 3√2, 4√2: an AP with d = √2."],
            ["Think", "1, 1, 1, 2, 2, 2, 3, 3, 3: the first two differences are both 0. So is it an AP?", "No. The third difference is 2 − 1 = **1**. **All** differences have to match."],
            ["Table", ["Situation", "AP?"], ["Taxi: ₹15 for the first km, ₹8 for each more: 15, 23, 31", "**Yes**, d = 8"], ["A pump takes out {1|4} of the **remaining** air each time", "**No**, it multiplies by {3|4}"], ["Digging a well: ₹150, then ₹50 more for each metre: 150, 200, 250", "**Yes**, d = 50"], ["Money at **compound** interest", "**No**, it multiplies"]],
            ["Sum", "What is d in √2, √8, √(18), …?", "√2", "√8 = 2√2", "2√2 − √2 = √2.", [["√6", "idea", "√8 − √2 isn't √6. Write √8 as 2√2."]]],
            ["Sum", "k, 10, 16 are in AP. What is k?", "4", "10 − k = 16 − 10", "The step is 6, so k = 4.", [["6", "stop", "That's d."], ["16", "sign", "k comes before 10, so it's smaller."]]]
        ],
        tell: ["How do you test if a list is an AP?", [
            "Work out **a₂ − a₁, a₃ − a₂, a₄ − a₃**. If they're **all equal**, it's an AP.",
            "**d = later term − earlier term**, and it can be negative.",
            "Simplify **roots** first: √8 = 2√2.",
            "**Compound interest** or a **fraction of what's left** is not an AP.",
            "A **fixed amount** added each time is an AP."
        ]]
    },
    {
        title: "The nth term",
        see: 2,
        read: [
            ["Think", "A salary starts at ₹8000 and grows by ₹500 every year. What is it in the 5th year? Did you add 500 five times?", "Only **four** times. In the 1st year nothing has been added yet. 8000 + 4 × 500 = **₹10,000**."],
            ["Table", ["Term", "Steps", "Value"], ["1st", "0", "a"], ["2nd", "1", "a + d"], ["3rd", "2", "a + 2d"], ["nth", "**n − 1**", "**a + (n − 1)d**"]],
            ["Equation", "aₙ = a + (n − 1)d", "The **nth term**, also called the **general term**. In an AP that ends, the last term is often called **l**."],
            ["Worked", "Find the 10th term of 2, 7, 12, …", ["a = 2, d = 5, n = 10", "List what you know."], ["a₁₀ = 2 + 9 × 5", "n − 1 = 9."], ["= **47**", "Done."]],
            ["Careful", "Multiply first, then add. 2 + 9 × 5 is 47, **not** 11 × 5 = 55."],
            ["Sum", "Find the 30th term of 10, 7, 4, …", "−77", "10 + 29 × (−3)", "10 − 87 = −77.", [["−80", "calc", "It's 29 steps, not 30."], ["97", "sign", "d is −3."], ["−87", "stop", "Add the first term, 10."]]],
            ["Sum", "Find the 11th term of −3, −{1|2}, 2, …", "22", "d = −{1|2} − (−3) = {5|2}", "−3 + 10 × {5|2} = −3 + 25.", [["25", "stop", "Add the first term, −3."], ["28", "sign", "a is −3, so take 3 away."]]]
        ],
        tell: ["What is the nth term of an AP, and why n − 1?", [
            "**aₙ = a + (n − 1)d**.",
            "To reach the nth term you take **n − 1 steps**, because the first term needs none.",
            "It's also called the **general term**. The last term is **l**.",
            "**Multiply before you add.**"
        ]]
    },
    {
        title: "Which term is it? Is it there at all?",
        see: 3,
        read: [
            "Now you know the value and want **n**. Use the same formula and solve it.",
            ["Worked", "Which term of 21, 18, 15, … is −81?", ["−81 = 21 + (n − 1)(−3)", "a = 21, d = −3."], ["−102 = −3(n − 1)", "Take 21 away from both sides."], ["n − 1 = 34, so **n = 35**", "The 35th term."]],
            ["Worked", "Is any term of it 0?", ["0 = 21 − 3(n − 1)", "Put aₙ = 0."], ["n − 1 = 7, so n = 8", "A whole number, so **yes: the 8th term**."]],
            ["Worked", "Is 301 a term of 5, 11, 17, 23, …?", ["301 = 5 + (n − 1) × 6", "Suppose it's the nth term."], ["n − 1 = {296|6} = {148|3}", "Not a whole number."], ["**No**, 301 isn't a term.", "n must be a **positive integer**. There's no 50⅓rd term."]],
            ["Example", "How many terms are in 18, 15{1|2}, 13, …, −47? d = −{5|2}, so −65 = −{5|2}(n − 1). n − 1 = 26, so there are **27** terms."],
            ["Think", "What does \"first negative term\" mean for 121, 117, 113, …?", "Find the first n with aₙ < 0: 121 − 4(n − 1) < 0 means n − 1 > 30.25. So n = **32**."],
            ["Sum", "Which term of 3, 8, 13, 18, … is 78?", "16", "78 = 3 + (n − 1) × 5", "75 ÷ 5 = 15, so n = 16.", [["15", "stop", "That's n − 1."], ["14", "sign", "n − 1 = 15, so add 1."]]],
            ["Sum", "Is −150 a term of 11, 8, 5, 2, …? Yes or no", "no/nope/it is not", "−161 = −3(n − 1)", "161 ÷ 3 isn't a whole number.", [["yes", "calc", "Divide 161 by 3. Is it whole?"]]]
        ],
        tell: ["How do you find which term a number is, or if it's a term at all?", [
            "Put the number in place of **aₙ** and solve **aₙ = a + (n − 1)d** for **n**.",
            "If **n is a positive whole number**, it's the nth term.",
            "If n is a **fraction or negative**, it's **not a term**.",
            "The same way counts **how many terms** there are, when you know the last one.",
            "First negative term: solve **aₙ < 0**."
        ]]
    },
    {
        title: "Two clues find a and d",
        see: 4,
        read: [
            "Every term you know is an equation in a and d. Two terms are **two equations**, like in chapter 3.",
            ["Worked", "The 11th term is 38 and the 16th term is 73. Find the 31st.", ["a + 10d = 38", "n − 1 = 10."], ["a + 15d = 73", "n − 1 = 15."], ["5d = 35, so d = 7", "Subtract."], ["a = 38 − 70 = −32", "Put it back."], ["a₃₁ = −32 + 30 × 7 = **178**", "Now any term is easy."]],
            ["Think", "The 17th term is 7 more than the 10th. What is d? Do you need a?", "From the 10th to the 17th there are 7 steps: 7d = 7, so **d = 1**. You never need a."],
            ["Worked", "The 4th and 8th terms add to 24. The 6th and 10th add to 44. Find the first three terms.", ["(a + 3d) + (a + 7d) = 24, so a + 5d = 12", "Divide by 2."], ["(a + 5d) + (a + 9d) = 44, so a + 7d = 22", "Divide by 2."], ["2d = 10, so d = 5 and a = −13", "Subtract."], ["**−13, −8, −3**", "Write the terms, because that's the question."]],
            ["Example", "Two APs with the **same d** stay the same distance apart. If their 100th terms differ by 100, their 1000th terms differ by 100 as well."],
            ["Sum", "The 3rd term is 16, and the 7th is 12 more than the 5th. What is the first term?", "4", "From the 5th to the 7th: 2d = 12", "d = 6, so a = 16 − 12.", [["6", "stop", "That's d."], ["−2", "calc", "The 3rd term is a + 2d, not a + 3d."]]],
            ["Sum", "The 3rd term is 4 and the 9th is −8. Which term is 0?", "5", "6d = −12", "d = −2 and a = 8, so 8 − 2(n − 1) = 0.", [["4", "stop", "n − 1 = 4."], ["−2", "stop", "That's d."]]]
        ],
        tell: ["How do you find an AP from two of its terms?", [
            "Write each as **a + (n − 1)d = value**.",
            "**Subtract** the two equations to get **d**.",
            "Put d back to get **a**.",
            "From the 10th to the 17th term there are **7 steps**, so the difference is **7d**.",
            "Then **answer the question**: a term, or the whole AP."
        ]]
    },
    {
        title: "Counting multiples, and counting from the end",
        see: { kind: 'worked', q: 'How many three-digit numbers can be divided by 7?', lines: [['First: 105. Last: 994', '98 is too small, 1001 is too big.'], ['105, 112, 119, …, 994', 'An AP with d = 7.'], ['994 = 105 + (n − 1) × 7', 'Use the nth term.'], ['n − 1 = 127, so n = 128', '889 ÷ 7 = 127.']] },
        read: [
            "Multiples of a number form an AP. Find the **first** and the **last** one in the range, then count.",
            ["Worked", "How many two-digit numbers can be divided by 3?", ["12, 15, 18, …, 99", "The first and last with two digits."], ["99 = 12 + (n − 1) × 3", "a = 12, d = 3."], ["n − 1 = 29, so **n = 30**", "Done."]],
            ["Careful", "**Between** 10 and 250 doesn't include 10 or 250. Check whether the ends count."],
            ["Worked", "Find the 11th term **from the end** of 10, 7, 4, …, −62.", ["Turn the list around: a = −62, d = +3", "Backwards, the sign of d **flips**."], ["−62 + 10 × 3 = **−32**", "Now it's an ordinary 11th term."]],
            ["Think", "There's another way: 25 terms in all, so the 11th from the end is number …?", "25 − 11 + 1 = the **15th**, not the 14th. Count on your fingers with a short list if you're unsure."],
            ["Sum", "How many multiples of 4 lie between 10 and 250?", "60", "The first is 12 and the last is 248.", "236 ÷ 4 = 59, and 59 + 1 = 60.", [["59", "stop", "That's n − 1."], ["61", "calc", "248 is the last one, not 252."]]],
            ["Sum", "Find the 20th term from the end of 3, 8, 13, …, 253.", "158", "Start at 253 with d = −5.", "253 − 19 × 5 = 158.", [["153", "calc", "It's 19 steps, not 20."], ["348", "sign", "Going backwards, d is −5."]]]
        ],
        tell: ["How do you count multiples, and how do you count from the end?", [
            "Write the **first and last multiple** in the range. They form an AP.",
            "Use **l = a + (n − 1)d** to find **n**.",
            "**From the end**: start with the last term and use **−d**.",
            "Or: rth from the end is the **(n − r + 1)th** from the start."
        ]]
    },
    {
        title: "APs in real life",
        see: { kind: 'stairs', a: 8, d: 2 },
        read: [
            ["Order", "Before you use a formula:", "Write the **first three numbers** of the story.", "Check that it's an AP, and say so.", "Decide: do they ask for a **term**, or for **n**?"],
            ["Worked", "₹1000 is put in at 8% **simple** interest. Is the interest after each year an AP? How much is it after 30 years?", ["Interest = {1000 × 8 × 1|100} = 80, then 160, then 240", "{P × R × T|100} with T = 1, 2, 3."], ["a = 80, d = 80", "An AP."], ["a₃₀ = 80 + 29 × 80 = **₹2400**", "After 30 years."]],
            ["Worked", "A flower bed has 23 plants in the first row, 21 in the second, 19 in the third, and 5 in the last. How many rows?", ["23, 21, 19, …, 5", "a = 23, d = −2."], ["5 = 23 − 2(n − 1)", "The last row."], ["n − 1 = 9, so **10 rows**", "−18 ÷ −2 = 9."]],
            ["Think", "Someone starts in 1995 at ₹5000 a year and gets ₹200 more every year. In which year do they reach ₹7000?", "7000 = 5000 + 200(n − 1), so n = 11, the **11th year**. 1995 is the 1st, so it's **2005**, not 2006."],
            ["Careful", "The number of the year and the date aren't the same. The nth year after starting in 1995 is 1995 + (n − 1)."],
            ["Sum", "Ramya saves ₹5 in the first week and ₹1.75 more every week. In which week does she save ₹20.75?", "10", "20.75 = 5 + 1.75(n − 1)", "15.75 ÷ 1.75 = 9.", [["9", "stop", "That's n − 1."]]],
            ["Sum", "The nth terms of 63, 65, 67, … and 3, 10, 17, … are equal. Find n.", "13", "63 + 2(n − 1) = 3 + 7(n − 1)", "60 = 5(n − 1).", [["12", "stop", "That's n − 1."], ["60", "stop", "60 = 5(n − 1). Carry on."]]]
        ],
        tell: ["How do you use an AP in a word problem?", [
            "Write the **first few numbers** and check that they form an AP.",
            "**Simple interest** each year gives an AP. Compound interest doesn't.",
            "Say what **a, d, n** and **aₙ** are in the story.",
            "The 1st year is the starting year, so the date is **start + (n − 1)**."
        ]]
    },
    {
        title: "Adding up: the trick of young Gauss",
        see: 5,
        read: [
            ["Think", "When Gauss was about ten, his teacher asked for 1 + 2 + 3 + … + 100. He answered at once. How?", "He added the list to **itself turned around**. Every pair makes **101**."],
            ["Worked", "Find S = 1 + 2 + 3 + … + 100.", ["S = 1 + 2 + … + 99 + 100", "Write it."], ["S = 100 + 99 + … + 2 + 1", "Write it backwards."], ["2S = 101 + 101 + … + 101 (100 times)", "Add them, column by column."], ["S = {100 × 101|2} = **5050**", "Half of it."]],
            ["Equation", "1 + 2 + 3 + … + n = {n(n + 1)|2}", "The sum of the **first n positive integers**."],
            ["Do", "Make stairs", "Cut steps out of squared paper: 1, 2, 3, 4, 5, 6 squares high. Cut a second one the same. Turn it upside down and fit it on top.", "You get a rectangle, 6 wide and 7 high: 42 squares.", "One staircase is half of it: 21. That's {6 × 7|2}."],
            ["Sum", "Find 1 + 2 + 3 + … + 40.", "820", "{40 × 41|2}", "20 × 41.", [["1640", "stop", "Halve it."], ["800", "calc", "It's 41, not 40."]]],
            ["Sum", "Find the sum of the first 1000 positive integers.", "500500", "{1000 × 1001|2}", "500 × 1001.", [["500000", "calc", "It's 1001, not 1000."], ["1001000", "stop", "Halve it."]]]
        ],
        tell: ["How did Gauss add the numbers from 1 to 100?", [
            "Write the sum **forwards and backwards** and add.",
            "Each pair makes **101**, and there are **100** pairs.",
            "So 2S = 100 × 101 and **S = 5050**.",
            "**1 + 2 + … + n = {n(n + 1)|2}**."
        ]]
    },
    {
        title: "The sum of any AP",
        see: 6,
        read: [
            ["Proof", "Sₙ = {n|2}[2a + (n − 1)d]", ["S = a + (a + d) + … + [a + (n − 1)d]", "The sum, forwards."], ["S = [a + (n − 1)d] + … + (a + d) + a", "The sum, backwards."], ["Each column adds to 2a + (n − 1)d", "The first column: a + a + (n − 1)d. The others are the same."], ["2S = n[2a + (n − 1)d]", "There are n columns."], ["**S = {n|2}[2a + (n − 1)d]**", "Halve it."]],
            ["Equation", "Sₙ = {n|2}(a + l)", "The short form, because a + (n − 1)d is the **last term l**. Use it when you know the first and the last term."],
            ["Worked", "Find the sum of the first 22 terms of 8, 3, −2, …", ["a = 8, d = −5, n = 22", "List them."], ["S = {22|2}[16 + 21 × (−5)]", "2a = 16."], ["= 11 × (16 − 105) = 11 × (−89)", "The bracket first."], ["= **−979**", "A sum can be negative."]],
            ["Worked", "Find 34 + 32 + 30 + … + 10.", ["10 = 34 − 2(n − 1), so n = 13", "First **count** the terms."], ["S = {13|2}(34 + 10) = **286**", "First and last are known, so use the short form."]],
            ["Careful", "n is the **number** of terms, not the last term. And it's **2a**, not a."],
            ["Sum", "Find the sum of the first 10 terms of 2, 7, 12, …", "245", "{10|2}[4 + 9 × 5]", "5 × 49.", [["490", "stop", "It's {n|2}, so 5 × 49."], ["235", "idea", "It's 2a = 4, not 2."], ["47", "read", "That's the 10th term."]]],
            ["Sum", "An AP has 15 terms. The first is 6 and the last is 62. Find the sum.", "510", "{15|2}(6 + 62)", "{15|2} × 68 = 15 × 34.", [["1020", "stop", "Halve it."], ["420", "sign", "Add the first and last."]]]
        ],
        tell: ["State and prove the formula for the sum of n terms of an AP.", [
            "**Sₙ = {n|2}[2a + (n − 1)d]**",
            "**Sₙ = {n|2}(a + l)**, when the last term is known.",
            "Proof: write S **forwards and backwards** and add. Every column is **2a + (n − 1)d**, and there are **n** of them.",
            "If you don't know n, **find n first** from the last term."
        ]]
    },
    {
        title: "Know three, find the fourth",
        see: { kind: 'worked', q: 'How many terms of 24, 21, 18, … add up to 78?', lines: [['78 = {n|2}[48 − 3(n − 1)]', 'a = 24, d = −3.'], ['156 = 51n − 3n²', 'Multiply by 2 and open it.'], ['n² − 17n + 52 = 0', 'Divide by 3 and tidy.'], ['n = 4 or n = 13', 'Both work!']] },
        read: [
            "The sum formula links **S, a, d and n**. If you know three of them, you can find the fourth.",
            ["Worked", "S₁₄ = 1050 and a = 10. Find the 20th term.", ["1050 = {14|2}[20 + 13d]", "Put in what you know."], ["150 = 20 + 13d, so d = 10", "Divide by 7 first."], ["a₂₀ = 10 + 19 × 10 = **200**", "Now the term."]],
            ["Think", "24, 21, 18, … adds to 78 after 4 terms, and again after 13 terms. How can that be?", "The terms go down past 0. From the 5th to the 13th they're 12, 9, 6, 3, 0, −3, −6, −9, −12, and they **cancel**. Both answers are right."],
            ["Careful", "n must be a **positive whole number**. If you get n = 6 and n = −{13|2}, throw out the second. But don't throw out a good one."],
            ["Worked", "First term 5, last term 45, sum 400. Find n and d.", ["400 = {n|2}(5 + 45) = 25n", "The short form."], ["n = **16**", "400 ÷ 25."], ["45 = 5 + 15d, so d = **{8|3}**", "The last term is the 16th."]],
            ["Sum", "a = 3, n = 8 and S = 192. Find d.", "6", "192 = 4[6 + 7d]", "48 = 6 + 7d.", [["42", "stop", "That's 7d."], ["54/7", "sign", "7d = 48 − 6."]]],
            ["Sum", "How many terms of 9, 17, 25, … add up to 636?", "12", "636 = {n|2}[18 + 8(n − 1)]", "4n² + 5n − 636 = 0 gives n = 12 (−{53|4} is rejected).", [["−53/4", "read", "n must be a positive whole number."]]]
        ],
        tell: ["How do you use the sum formula to find a missing quantity?", [
            "It links **S, a, d, n**. Know **three**, find the **fourth**.",
            "Looking for **n** gives a **quadratic equation**.",
            "**Two answers** for n can both be right, if the terms in between **cancel** to 0.",
            "Reject n if it's **negative or a fraction**."
        ]]
    },
    {
        title: "From sums back to terms",
        see: 7,
        read: [
            ["Equation", "aₙ = Sₙ − Sₙ₋₁", "The nth term is the sum up to n, minus the sum up to the one before."],
            ["Think", "S₄ = 50 and S₃ = 33. What is the 4th term?", "The only thing added between them: 50 − 33 = **17**."],
            ["Worked", "Sₙ = 4n − n². Find the first term, the second, and the nth.", ["S₁ = 4 − 1 = 3, so a₁ = **3**", "The sum of one term is that term."], ["S₂ = 8 − 4 = 4, so a₂ = 4 − 3 = **1**", "Not 4! That's the sum of two."], ["d = 1 − 3 = −2", "Now it's an ordinary AP."], ["aₙ = 3 − 2(n − 1) = **5 − 2n**", "So the 10th term is −15."]],
            ["Worked", "aₙ = 3 + 2n. Show it's an AP and add the first 24 terms.", ["5, 7, 9, 11, …", "Put n = 1, 2, 3, 4."], ["aₙ₊₁ − aₙ = [3 + 2(n + 1)] − [3 + 2n] = 2", "The same for every n, so it's an AP with d = 2."], ["S₂₄ = 12[10 + 23 × 2] = 12 × 56 = **672**", "a = 5."]],
            "If aₙ is **linear** in n, like 9 − 5n, the list is an AP, and the number in front of n is **d**.",
            ["Sum", "aₙ = 9 − 5n. What is d?", "−5", "Work out the 1st and 2nd terms.", "4, −1, −6, …", [["5", "sign", "It goes down."], ["4", "read", "That's the first term."]]],
            ["Sum", "Sₙ = 3n² + n. What is the 2nd term?", "10", "S₂ − S₁", "14 − 4 = 10.", [["14", "stop", "That's S₂, the sum of two terms."], ["4", "read", "That's the first term."]]]
        ],
        tell: ["How do you get the terms from the sum, and the sum from aₙ?", [
            "**aₙ = Sₙ − Sₙ₋₁**, and **a₁ = S₁**.",
            "S₂ is the sum of **two** terms. **a₂ = S₂ − S₁**.",
            "Given aₙ, put **n = 1, 2, 3** to see the list.",
            "To prove it's an AP, show that **aₙ₊₁ − aₙ is constant**."
        ]]
    },
    {
        title: "Stories that need a sum",
        see: { kind: 'worked', q: '200 logs are stacked: 20 at the bottom, then 19, 18, … How many rows?', lines: [['200 = {n|2}[40 − (n − 1)]', 'a = 20, d = −1.'], ['n² − 41n + 400 = 0', 'Open it and tidy.'], ['n = 16 or n = 25', '(n − 16)(n − 25) = 0.'], ['16 rows', 'Row 25 would have 20 − 24 = −4 logs!'], ['Top row: 20 − 15 = 5 logs', 'The 16th term.']] },
        read: [
            ["Think", "How do you know if a story wants a **term** or a **sum**?", "\"In the 10th year\" is a **term**. \"**In all**\", \"**total**\", \"altogether\" is a **sum**."],
            ["Worked", "A factory made 600 TVs in the 3rd year and 700 in the 7th. Find the 1st year, the 10th year, and the total for 7 years.", ["a + 2d = 600 and a + 6d = 700", "It grows by the same number each year."], ["d = 25, a = **550**", "Subtract. The 1st year."], ["a₁₀ = 550 + 225 = **775**", "The 10th year: a term."], ["S₇ = {7|2}(550 + 700) = **4375**", "The total: a sum."]],
            ["Worked", "In a potato race the bucket is 5 m from the first potato, and the next ones are 3 m apart. There are 10 potatoes, carried back one at a time. How far is the run?", ["There and back: 10, 16, 22, …", "2 × 5, 2 × 8, 2 × 11, …"], ["S₁₀ = 5[20 + 9 × 6]", "a = 10, d = 6."], ["= **370 m**", "5 × 74."]],
            ["Worked", "A spiral is made of 13 semicircles with radii 0.5, 1, 1.5, … cm. How long is it? (π = {22|7})", ["Lengths: 0.5π, 1π, 1.5π, …", "A semicircle is πr long."], ["S₁₃ = {13|2}[2 × 0.5 + 12 × 0.5]π", "a = 0.5π, d = 0.5π."], ["= 45.5 × {22|7} = **143 cm**", "6.5 × 7 = 45.5."]],
            ["Example", "Seven prizes add to ₹700, each ₹20 less than the one before: 700 = {7|2}[2a − 120], so a = 160. The prizes are 160, 140, 120, 100, 80, 60, 40."],
            ["Words", ["Arithmetic mean", "If a, b, c are in AP, then **b = {a + c|2}**. The middle one is the average."]],
            ["Sum", "A builder pays ₹200 for the first day of delay, ₹250 for the second, ₹300 for the third, and so on. How much for 30 days?", "27750", "{30|2}[400 + 29 × 50]", "15 × 1850.", [["1650", "read", "That's for the 30th day alone."], ["55500", "stop", "Halve it."]]],
            ["Sum", "Find the sum of the odd numbers between 0 and 50.", "625", "1, 3, 5, …, 49 is 25 numbers.", "{25|2}(1 + 49) = 625.", [["650", "calc", "There are 25 odd numbers, not 26."], ["1250", "stop", "Halve it."]]],
            ["Sum", "3 sections in each of Classes 1 to 12 plant as many trees as their class number. How many trees in all?", "234", "3 × (1 + 2 + … + 12)", "3 × 78.", [["78", "stop", "There are 3 sections in each class."]]]
        ],
        tell: ["How do you solve AP stories that need a sum?", [
            "\"**Total**\", \"in all\" means **Sₙ**. \"In the nth\" means **aₙ**.",
            "Write the first three numbers, then **a, d and n**.",
            "Two values of n? **Test them**: a row can't have −4 logs.",
            "There **and back** means twice the distance.",
            "If a, b, c are in AP, **b = {a + c|2}**, the **arithmetic mean**."
        ]]
    }
]);
