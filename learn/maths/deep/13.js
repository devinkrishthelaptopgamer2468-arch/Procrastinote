// Learn deeply, Maths chapter 13: Statistics. How a part is written is explained in learn.js ("Learn deeply").
// One set of marks runs through the whole chapter: 0-10: 2, 10-20: 6, 20-30: 10, 30-40: 8, 40-50: 4 (30 students). Mean 27, median 27, mode 26.67.
LearnDeep('maths', '13', [
    {
        title: "One number for a whole list",
        see: 6,
        read: [
            ["Words", ["Mean", "The **average**: add everything, divide by how many"], ["Median", "The **middle** value when they're in order"], ["Mode", "The value that comes **most often**"]],
            "All three are **measures of central tendency**: each tries to say with one number where the middle of the data is.",
            ["Worked", "A bowler took 2, 6, 4, 5, 0, 2, 1, 3, 2, 3 wickets in 10 matches. Find all three.", ["Mean: {28|10} = **2.8**", "Add and divide."], ["In order: 0, 1, 2, 2, 2, 3, 3, 4, 5, 6", "For the median."], ["Median: {2 + 3|2} = **2.5**", "10 is even, so take the average of the 5th and 6th."], ["Mode: **2**", "It comes three times."]],
            ["Words", ["Frequency, f", "How many times a value comes"], ["Σ (sigma)", "A Greek capital letter that means **add them all up**"]],
            ["Equation", "Mean x̄ = {Σfx|Σf}", "If a value x comes f times, count it f times. x̄ is read **x bar**."],
            ["Think", "Mark 10 comes once, mark 20 comes 3 times. Is the mean 15?", "No. {10 + 20 + 20 + 20|4} = **17.5**. The 20 counts three times."],
            ["Example", "If two values come equally often, there can be **more than one** mode. Such data is called **multimodal**."],
            ["Sum", "The value 4 comes 3 times and the value 9 comes 2 times. Find the mean.", "6", "{4 × 3 + 9 × 2|5}", "30 ÷ 5.", [["6.5", "idea", "Each value counts as often as it comes."], ["30", "stop", "Divide by how many there are: 5."], ["15", "calc", "There are 5 numbers, not 2."]]],
            ["Sum", "Find the median of 7, 3, 9, 1, 5.", "5", "Put them in order first.", "1, 3, 5, 7, 9.", [["9", "read", "Put them in order before you take the middle one."]]]
        ],
        tell: ["What are mean, median and mode?", [
            "**Mean**: sum ÷ number. With frequencies **x̄ = {Σfx|Σf}**.",
            "**Median**: the **middle** value in order. For an even number, the average of the two in the middle.",
            "**Mode**: the value with the **highest frequency**. There can be more than one.",
            "They're **measures of central tendency**. **Σ** means add up."
        ]]
    },
    {
        title: "Grouped data and the class mark",
        see: 1,
        read: [
            "A plain list of numbers is **ungrouped** data. With hundreds of numbers you don't list them all. You put them in **classes**: 0–10, 10–20, 20–30… That's **grouped** data.",
            ["Table", ["Marks", "Students (f)"], ["0–10", "2"], ["10–20", "6"], ["20–30", "10"], ["30–40", "8"], ["40–50", "4"]],
            ["Words", ["Class interval", "One group, like 20–30"], ["Lower and upper limit", "20 and 30"], ["Class size, h", "upper − lower = 10"]],
            ["Think", "Someone got exactly 20. Do they belong in 10–20 or in 20–30?", "In **20–30**. The **upper limit** always goes to the **next** class."],
            "In a class you no longer know the exact marks. So we pretend that they all sit at the **middle**: the class mark.",
            ["Equation", "Class mark = {upper limit + lower limit|2}", "The midpoint of the class. This is our x."],
            ["Careful", "Because of that, the mean of grouped data is only **approximate**. For the marks in the book the exact mean is 59.3, and the grouped one gives 62."],
            ["Sum", "What is the class mark of 35–45?", "40", "{35 + 45|2}", "80 ÷ 2.", [["10", "read", "That's the class size."], ["80", "stop", "Halve it."]]],
            ["Sum", "The class marks are 15, 25, 35. What is the class size?", "10", "How far apart are they?", "25 − 15.", [["5", "calc", "They're 10 apart."], ["20", "calc", "Take two neighbours."]]]
        ],
        tell: ["What are class intervals and class marks?", [
            "Data in groups like 20–30: **class intervals** with a **lower and an upper limit**.",
            "An observation at the **upper limit** goes into the **next class**.",
            "**Class mark = {upper + lower|2}**. It stands for the whole class.",
            "**Class size h = upper − lower.**",
            "So the mean of grouped data is **approximate**."
        ]]
    },
    {
        title: "The mean: direct method",
        see: 2,
        read: [
            ["Order", "Three columns:", "Write the **class mark x** of each class.", "Multiply: **f × x**.", "Add up f and fx.", "**x̄ = {Σfx|Σf}**"],
            ["Table", ["Class", "f", "x", "fx"], ["0–10", "2", "5", "10"], ["10–20", "6", "15", "90"], ["20–30", "10", "25", "250"], ["30–40", "8", "35", "280"], ["40–50", "4", "45", "180"], ["**Total**", "**30**", "", "**810**"]],
            ["Equation", "x̄ = {810|30} = 27", "On average, a student got 27 marks."],
            ["Think", "Your mean comes out as 62, but the highest class is 40–50. What does that tell you?", "There's a mistake. The mean always lies **between** the smallest and the largest value."],
            ["Careful", "Divide by **Σf** (30 students), not by the number of classes (5)."],
            ["Sum", "Classes 0–10, 10–20, 20–30, 30–40 have the frequencies 5, 6, 7, 2. Find Σfx.", "360", "5 × 5 + 6 × 15 + 7 × 25 + 2 × 35", "25 + 90 + 175 + 70.", [["460", "idea", "Use the class marks 5, 15, 25, 35, not the upper limits."], ["260", "idea", "Use the class marks, not the lower limits."], ["18", "read", "That's the mean already. Give Σfx."]]],
            ["Sum", "And the mean of that data?", "18", "360 ÷ Σf", "360 ÷ 20.", [["90", "idea", "Divide by the 20 observations, not by 4 classes."]]]
        ],
        tell: ["How do you find the mean with the direct method?", [
            "Find the **class mark x** of each class.",
            "Make a column **fx** and add it up.",
            "**x̄ = {Σfx|Σf}**.",
            "Divide by the **sum of the frequencies**, not by the number of classes.",
            "The mean lies **between** the smallest and largest value."
        ]]
    },
    {
        title: "The mean: assumed mean method",
        see: { kind: 'worked', q: 'The same marks, with a = 25.', lines: [['d = x − 25: −20, −10, 0, 10, 20', 'How far is each class mark from a?'], ['fd: −40, −60, 0, 80, 80', 'Times the frequency.'], ['Σfd = 60', 'Small numbers!'], ['x̄ = 25 + {60|30} = 27', 'The same mean as before.']] },
        read: [
            ["Think", "The class marks are 1525, 1575, 1625… Would you like to multiply those? What could you do first?", "Take the **same number** away from all of them. The numbers get small. Put it back at the end."],
            ["Order", "The assumed mean method:", "Choose one class mark near the middle. Call it **a**.", "**d = x − a** for each class. These are the **deviations**.", "Find fd and Σfd.", "**x̄ = a + {Σfd|Σf}**"],
            ["Equation", "x̄ = a + {Σfd|Σf}", "a is your guess, and {Σfd|Σf} is how far off it was."],
            ["Proof", "Why does it work?", ["d̄ = {Σfd|Σf} = {Σf(x − a)|Σf}", "The mean of the deviations."], ["= {Σfx|Σf} − {a × Σf|Σf}", "Split it. a is the same everywhere."], ["= x̄ − a", "Σf cancels."], ["So **x̄ = a + d̄**", "Move a across."]],
            ["Think", "What if you choose another a?", "The mean is **the same**. Only your numbers get a bit bigger or smaller. Try it with a = 35."],
            ["Careful", "Deviations can be **negative**. Above a they're plus, below a they're minus."],
            ["Sum", "a = 50, Σfd = −120 and Σf = 40. Find the mean.", "47", "50 + {−120|40}", "50 − 3.", [["53", "sign", "Σfd is negative."], ["−3", "stop", "Add a."], ["−70", "calc", "Divide by 40 first."]]]
        ],
        tell: ["Explain the assumed mean method.", [
            "Choose a class mark near the middle: the **assumed mean a**.",
            "Find the **deviations d = x − a**, then **fd**.",
            "**x̄ = a + {Σfd|Σf}**.",
            "The mean **doesn't depend** on which a you choose.",
            "It makes the numbers **smaller**."
        ]]
    },
    {
        title: "The mean: step-deviation method",
        see: 3,
        read: [
            "Look at the deviations: −20, −10, 0, 10, 20. All of them can be divided by 10. So divide, and the numbers get tiny.",
            ["Equation", "u = {x − a|h} and x̄ = a + h × {Σfu|Σf}", "h is usually the class size."],
            ["Table", ["Class", "f", "x", "u", "fu"], ["0–10", "2", "5", "−2", "−4"], ["10–20", "6", "15", "−1", "−6"], ["20–30", "10", "**25 = a**", "0", "0"], ["30–40", "8", "35", "1", "8"], ["40–50", "4", "45", "2", "8"], ["**Total**", "**30**", "", "", "**6**"]],
            ["Worked", "Finish it.", ["{Σfu|Σf} = {6|30} = 0.2", "From the table."], ["h × 0.2 = 10 × 0.2 = 2", "Put the 10 back. **Don't forget it.**"], ["x̄ = 25 + 2 = **27**", "And put a back."]],
            ["Table", ["Method", "Best if"], ["**Direct**", "x and f are small"], ["**Assumed mean**", "x and f are large"], ["**Step-deviation**", "they're large and all d share a factor"]],
            ["Think", "Do the three methods give different means?", "No, **always the same**. The last two are just shorter ways to do the direct method."],
            ["Example", "Classes of different sizes, like 20–60, 60–100, 100–150? It still works. Take h as any number that divides the deviations nicely."],
            ["Careful", "x̄ = a + h × {Σfu|Σf}. Multiply by h **before** you add a."],
            ["Sum", "a = 75, h = 10, Σfu = 12 and Σf = 30. Find the mean.", "79", "75 + 10 × 0.4", "75 + 4.", [["75.4", "stop", "Multiply by h = 10."], ["340", "calc", "Multiply before you add: 10 × 0.4 = 4."], ["71", "sign", "Σfu is positive."]]],
            ["Sum", "x = 130, a = 150 and h = 5. What is u?", "−4", "{130 − 150|5}", "−20 ÷ 5.", [["4", "sign", "x is smaller than a."], ["−20", "stop", "Divide by h."]]]
        ],
        tell: ["Explain the step-deviation method.", [
            "**u = {x − a|h}**, with h the class size or a common factor of the deviations.",
            "**x̄ = a + h × {Σfu|Σf}**.",
            "All three methods give **the same mean**.",
            "**Small** numbers: direct. **Large** numbers: assumed mean or step-deviation.",
            "It works for **unequal** classes too, with a suitable h."
        ]]
    },
    {
        title: "A frequency is missing",
        see: { kind: 'worked', q: 'Classes 0–10, 10–20, 20–30, 30–40 have the frequencies 4, 6, f, 5. The mean is 20. Find f.', lines: [['Σfx = 20 + 90 + 25f + 175 = 285 + 25f', 'Class marks 5, 15, 25, 35.'], ['Σf = 15 + f', 'f is in here too.'], ['{285 + 25f|15 + f} = 20', 'The mean is given.'], ['285 + 25f = 300 + 20f', 'Cross multiply.'], ['5f = 15, so f = 3', 'Done.']] },
        read: [
            "Sometimes the mean is given and one frequency isn't. Do everything as usual, with the letter f in the table.",
            ["Think", "In which two sums does the missing f appear?", "In **Σfx** and in **Σf**. Most people forget the second one."],
            ["Order", "To find it:", "Make the table with f as a letter.", "Write Σfx and Σf.", "Put them into the formula with the given mean.", "**Cross multiply** and solve."],
            ["Example", "With the assumed mean it's even shorter. Choose a = the class mark of the row with f. Then d = 0 there, and f disappears from Σfd."],
            ["Careful", "f is a **number of people or things**. If you get a fraction or a negative number, look for the slip."],
            ["Sum", "Σfx = 120 + 30f, Σf = 10 + f and the mean is 20. Find f.", "8", "120 + 30f = 200 + 20f", "10f = 80.", [["80", "stop", "That's 10f."], ["4", "calc", "30f − 20f = 10f."], ["32", "sign", "10f = 200 − 120."]]]
        ],
        tell: ["How do you find a missing frequency if the mean is known?", [
            "Write the table with **f** as a letter.",
            "f is in **Σfx and in Σf**.",
            "Put both into **x̄ = {Σfx|Σf}** and **cross multiply**.",
            "f must be a **positive whole number**."
        ]]
    },
    {
        title: "The mode",
        see: 4,
        read: [
            "In grouped data you can't see the mode. You only see the class with the **highest frequency**: the **modal class**. The mode is somewhere inside it.",
            ["Equation", "Mode = l + {f₁ − f₀|2f₁ − f₀ − f₂} × h", "It leans to the side of the bigger neighbour."],
            ["Words", ["l", "**Lower limit** of the modal class"], ["f₁", "Frequency of the **modal class**"], ["f₀", "Frequency of the class **before** it. Books say **preceding**."], ["f₂", "Frequency of the class **after** it, the **succeeding** one"], ["h", "Class size"]],
            ["Worked", "Find the mode of our marks: 2, 6, 10, 8, 4.", ["Highest frequency 10, so the modal class is 20–30", "l = 20, h = 10."], ["f₁ = 10, f₀ = 6, f₂ = 8", "The one before and the one after."], ["{10 − 6|20 − 6 − 8} = {4|6}", "Top and bottom separately."], ["20 + {4|6} × 10 = **26.67**", "It's nearer to 30, because 8 is more than 6."]],
            ["Think", "The modal class is the **first** class. What is f₀?", "**0**, because there is nothing before it. And if it's the last class, f₂ = 0."],
            ["Careful", "The mode is **not** the highest frequency. It's a value on the marks scale: 26.67 marks, not 10 students."],
            ["Example", "The mean is 27 and the mode 26.67. So on average a student got 27 marks, and **most** students got about 26.67. Mode and mean can be equal, and either one can be bigger."],
            ["Sum", "Modal class 20–30 with f₁ = 12, f₀ = 8 and f₂ = 6. Find the mode.", "24", "20 + {4|24 − 14} × 10", "20 + 4.", [["12", "read", "That's the frequency. The mode is a value between 20 and 30."], ["26", "idea", "On top it's f₁ − f₀ = 4, not f₁ − f₂."], ["4", "stop", "Add l = 20."]]],
            ["Sum", "The frequencies are 7, 8, 2, 2, 1 for the classes 1–3, 3–5, 5–7, 7–9, 9–11. What is the lower limit of the modal class?", "3", "Where is the highest frequency?", "8 is the highest, in 3–5.", [["8", "read", "That's the frequency."], ["5", "read", "That's the upper limit."]]]
        ],
        tell: ["How do you find the mode of grouped data?", [
            "**Modal class**: the class with the **highest frequency**.",
            "**Mode = l + {f₁ − f₀|2f₁ − f₀ − f₂} × h**.",
            "**f₀** is before, **f₂** is after. If there's none, it's **0**.",
            "The mode is a **value** in that class, not a frequency.",
            "The formula is for classes of **equal size**."
        ]]
    },
    {
        title: "Cumulative frequency",
        see: { kind: 'figure', label: 'A cumulative frequency curve, called an ogive', at: { O: [50, 200], A: [120, 189], B: [190, 156], C: [260, 101], D: [330, 57], E: [400, 35], K: [50, 117.5], M: [239, 117.5], N: [239, 200] }, lines: 'OA AB BC CD DE', dashed: 'KM MN', put: { O: [-12, 12], A: [0, 16], B: [14, 10], C: [14, 10], D: [10, 14], E: [0, -13], K: [-14, 0], M: [-4, -14], N: [0, 16] }, steps: [['The curve', 'OA AB BC CD DE', 'The points are (0, 0), (10, 2), (20, 8), (30, 18), (40, 26), (50, 30). This curve is called an ogive.'], ['Half way up', '*KM', 'K is at 15, half of the 30 students.'], ['Down to the marks', '*MN', 'N is at about 27 marks: the median.']] },
        read: [
            "**Cumulative** means: add up as you go. How many students got **less than** 30? All who are in the first three classes.",
            ["Table", ["Marks", "f", "Less than", "cf"], ["0–10", "2", "10", "**2**"], ["10–20", "6", "20", "2 + 6 = **8**"], ["20–30", "10", "30", "8 + 10 = **18**"], ["30–40", "8", "40", "18 + 8 = **26**"], ["40–50", "4", "50", "26 + 4 = **30**"]],
            ["Table", ["Type", "Uses the", "Starts"], ["**Less than**", "**upper** limits", "small and grows to n"], ["**More than or equal to**", "**lower** limits", "at n and shrinks"]],
            ["Example", "More than or equal to 0: 30. To 10: 30 − 2 = 28. To 20: 28 − 6 = 22. To 30: 12. To 40: 4."],
            ["Think", "What must the last \"less than\" cf be?", "**n**, the number of all students. If it isn't, you added wrong somewhere."],
            ["Words", ["Ogive", "The curve you get when you plot the cumulative frequencies. You say it **oh-jive**."]],
            ["Careful", "If a question gives you a \"less than\" table, **undo** it first: the frequency of a class is its cf **minus** the cf before."],
            ["Sum", "The frequencies are 5, 3, 4, 7. What is the cumulative frequency of the third class?", "12", "Add up the first three.", "5 + 3 + 4.", [["4", "read", "That's its own frequency."], ["19", "calc", "That's all four."]]],
            ["Sum", "Less than 30: 18 students. Less than 40: 26 students. How many are in 30–40?", "8", "Take one from the other.", "26 − 18.", [["26", "read", "That's everyone below 40."], ["44", "sign", "Take away."]]]
        ],
        tell: ["What is cumulative frequency? Which two types are there?", [
            "**Cumulative frequency**: the frequency of a class **plus all before it**.",
            "**Less than** type: with the **upper** limits, it grows up to n.",
            "**More than or equal to** type: with the **lower** limits, it falls from n.",
            "To get the frequencies back: **cf − the cf before**.",
            "Its curve is called an **ogive**."
        ]]
    },
    {
        title: "The median",
        see: 5,
        read: [
            "The median cuts the data in two halves: as many below it as above it.",
            ["Equation", "Median = l + {n/2 − cf|f} × h", "Walk into the median class just as far as you need to reach the half."],
            ["Words", ["n", "The number of **all** observations"], ["Median class", "The **first** class whose cf is **greater than {n|2}**"], ["l, f, h", "Lower limit, frequency and size of the median class"], ["cf", "Cumulative frequency of the class **before** it"]],
            ["Worked", "Find the median of our marks.", ["n = 30, so {n|2} = 15", "Half of them."], ["cf: 2, 8, **18**, 26, 30", "18 is the first that's over 15."], ["Median class 20–30: l = 20, f = 10, cf = **8**", "The cf from the class **before**."], ["20 + {15 − 8|10} × 10 = 20 + 7 = **27**", "So half of them got less than 27, half got more."]],
            ["Think", "Why do we take away the cf before?", "8 students are already behind us when we enter the class. We need 15, so **7 more**, out of the 10 in this class. That's {7|10} of its width."],
            ["Careful", "Three cf traps: take the cf of the class **before**, not of the median class. Take **{n|2}**, not n. And the median class isn't always the modal class."],
            ["Sum", "The median class is 40–50, n = 60, cf = 22 and f = 16. Find the median.", "45", "40 + {30 − 22|16} × 10", "40 + 5.", [["5", "stop", "Add l = 40."], ["63.75", "idea", "Use {n|2} = 30, not 60."]]],
            ["Sum", "The cumulative frequencies are 4, 11, 29, 40, 46, 51. What is the frequency of the median class?", "18", "{n|2} = 25.5, so it's the class with cf 29.", "29 − 11.", [["29", "stop", "That's the cf. Take 11 away."], ["25.5", "read", "That's half of n."], ["11", "read", "That's the cf before it, or the frequency of the next class."]]]
        ],
        tell: ["How do you find the median of grouped data?", [
            "Make a **cf** column and find **{n|2}**.",
            "**Median class**: the first class with **cf greater than {n|2}**.",
            "**Median = l + {n/2 − cf|f} × h**.",
            "**cf** is from the class **before**. **f** is its own frequency.",
            "Half of the data is below the median and half above."
        ]]
    },
    {
        title: "Tables that need fixing first",
        see: { kind: 'worked', q: 'Lengths 118–126, 127–135, 136–144… What are the real classes?', lines: [['Between 126 and 127 there is a gap of 1', 'The classes aren\'t continuous.'], ['Half the gap: 0.5', 'Share it.'], ['117.5–126.5, 126.5–135.5, 135.5–144.5', 'Lower limits − 0.5, upper limits + 0.5.'], ['h = 9, not 8', '126.5 − 117.5.']] },
        read: [
            "The median and mode formulas need **continuous** classes: each has to start where the last one ended.",
            ["Worked", "Less than 10: 3, less than 20: 10, less than 30: 25, less than 40: 34, less than 50: 40. Find the median.", ["Frequencies: 3, 7, 15, 9, 6", "Undo the adding: 10 − 3, 25 − 10, …"], ["{n|2} = 20, so the class is 20–30", "cf 25 is the first over 20."], ["l = 20, cf = 10, f = 15, h = 10", "Read them off."], ["20 + {20 − 10|15} × 10 = **26.67**", "Done."]],
            ["Worked", "Where does the median class 145–153 really start, if the next class is 154–162?", ["Gap between 153 and 154: 1", "Half of it is 0.5."], ["Real class: **144.5–153.5**", "Widen it on both sides."], ["So l = **144.5** and h = **9**", "These go into the formula."]],
            ["Think", "For the **mean**, do you have to fix the gaps too?", "No. The class mark stays the same: {145 + 153|2} = {144.5 + 153.5|2} = 149. Only the **median and the mode** need it."],
            ["Example", "\"Below 20\" in a table of ages from 18 to 60 is the class 18–20. Read what the question says about the ends."],
            ["Sum", "The classes are 11–20, 21–30, 31–40. What is the real lower limit of 21–30?", "20.5", "Half the gap: 0.5", "21 − 0.5.", [["21", "stop", "There's a gap between 20 and 21. Share it."], ["21.5", "sign", "The lower limit goes down."]]],
            ["Sum", "And what is the class size h of those classes?", "10", "30.5 − 20.5", "With the real limits.", [["9", "idea", "Use the real limits: 20.5 to 30.5."]]]
        ],
        tell: ["What do you do if the classes have gaps, or if the table is cumulative?", [
            "**Gaps**: take **half the gap** off each lower limit and add it to each upper one.",
            "Then **l and h change**: 145–153 becomes 144.5–153.5, h = 9.",
            "**Mean**: the class marks don't change, so you needn't fix anything.",
            "**Less than** table: subtract to get the **frequencies** first."
        ]]
    },
    {
        title: "Missing numbers and the median",
        see: { kind: 'worked', q: 'Classes 0–10 to 40–50 have the frequencies 4, x, 16, y, 6. There are 50 in all, and the median is 25. Find x and y.', lines: [['4 + x + 16 + y + 6 = 50, so x + y = 24', 'The first equation.'], ['The median 25 lies in 20–30', 'l = 20, f = 16, h = 10, cf = 4 + x.'], ['25 = 20 + {25 − 4 − x|16} × 10', 'The second.'], ['8 = 21 − x, so x = 13', '5 × 16 ÷ 10 = 8.'], ['y = 24 − 13 = 11', 'Back into the first.']] },
        read: [
            "Two frequencies are missing, and the median and the total are given. That's two clues for two unknowns.",
            ["Order", "Every time:", "Add all frequencies: **x + y = …**", "The **median itself** tells you the median class.", "Write cf of the class before, with x in it.", "Put everything into the median formula and find x.", "Get y from the first equation."],
            ["Think", "How do you know the median class without working out {n|2}?", "The median is 25, and it lies **inside** its class. So it's 20–30."],
            ["Careful", "cf is the sum **before** the median class: 4 + x. In the formula it's {n|2} − **(4 + x)** = 25 − 4 **− x**. Both signs change."],
            ["Sum", "The frequencies add up to 100, and 76 + x + y = 100. x is 9. Find y.", "15", "x + y = 24", "24 − 9.", [["24", "stop", "That's x + y."], ["33", "sign", "Take 9 away."]]],
            ["Sum", "525 = 500 + {50 − (36 + x)|20} × 100. Find x.", "9", "25 = (14 − x) × 5", "14 − x = 5.", [["5", "stop", "That's 14 − x."], ["19", "sign", "14 − x = 5."]]]
        ],
        tell: ["How do you find two missing frequencies when the median is given?", [
            "**First equation**: all frequencies add up to **n**.",
            "The **median lies in the median class**, so you know l, f and h.",
            "**cf before** contains x.",
            "**Second equation**: the median formula. Solve it for x, then get y."
        ]]
    },
    {
        title: "Which average should you use?",
        see: { kind: 'sort', groups: ['Mean', 'Median', 'Mode'], items: [['Which shoe size should a shop order most?', 2, 'The most popular one.'], ['Comparing the results of two schools', 0, 'Every mark counts.'], ['A typical wage, when a few people are very rich', 1, 'The very rich would pull the mean up.'], ['The most watched TV programme', 2, 'The most popular.'], ['The average rainfall in a month', 0, 'You add and share out.'], ['The typical output of workers, with a few extremes', 1, 'Extremes don\'t move the middle.']], done: 'Ask what the question is really about.' },
        read: [
            ["Table", ["", "Good for", "Weak point"], ["**Mean**", "Uses **every** value. Best for comparing.", "**Extreme** values pull it"], ["**Median**", "A **typical** value, even with extremes", "Ignores how big the others are"], ["**Mode**", "The **most popular** thing", "Ignores the rest"]],
            ["Think", "Five people earn 10, 10, 11, 12 and 200 thousand rupees. Is the mean a fair picture?", "The mean is {243|5} = **48.6**, and nobody earns anything like that. The median, **11**, tells you much more."],
            ["Equation", "3 Median = Mode + 2 Mean", "The **empirical relationship**. It's only roughly true, but it gives you the third when you know two."],
            ["Worked", "The mean is 27 and the median 27. What should the mode be?", ["3 × 27 = Mode + 2 × 27", "Put them in."], ["Mode = 81 − 54 = **27**", "Our formula gave 26.67. Close!"]],
            ["Careful", "The **3** goes with the **median**. Remember it as 3 M**ed**ian = M**o**de + 2 M**ea**n."],
            ["Do", "Ask your class", "Collect one thing from everyone in your class: height, marks, or the day's highest temperature for 30 days. Make classes, then find the mean, the median and the mode.", "You get three numbers that are usually close together.", "If they're far apart, look for extreme values or for a lopsided table."],
            ["Sum", "The mode is 40 and the mean is 46. Use the empirical relationship to find the median.", "44", "3 Median = 40 + 92", "132 ÷ 3.", [["132", "stop", "Divide by 3."], ["43", "idea", "It isn't the halfway point. Use 3 Median = Mode + 2 Mean."]]],
            ["Sum", "The median is 20 and the mean is 21. Find the mode.", "18", "Mode = 3 × 20 − 2 × 21", "60 − 42.", [["22", "idea", "Mode = 3 Median − 2 Mean."], ["102", "sign", "Take 2 Mean away."]]]
        ],
        tell: ["When do you use the mean, the median or the mode?", [
            "**Mean**: uses all values, good for **comparing**. But **extreme values** spoil it.",
            "**Median**: a **typical** value if there are extremes (wages).",
            "**Mode**: the **most popular** item.",
            "**3 Median = Mode + 2 Mean** (empirical relationship, roughly true)."
        ]]
    }
]);
