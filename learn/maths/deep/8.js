// Learn deeply, Maths chapter 8: Introduction to Trigonometry. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '8', [
    {
        title: "Three sides, and where you stand",
        see: { kind: 'figure', label: 'A right triangle ABC with the right angle at B', at: { A: [80, 190], B: [330, 190], C: [330, 45] }, lines: 'AB BC CA', rights: 'ABC', arcs: [['BAC', '', 40], ['BCA', '', 40]], steps: [['The hypotenuse', 'CA', 'Opposite the right angle. It\'s the longest side, and it never changes its name.'], ['Standing at A', 'BC *AB', 'BC faces A, so it\'s opposite (blue). AB is next to A, so it\'s adjacent (orange).'], ['Standing at C', 'AB *BC', 'Now AB faces you: opposite. And BC is adjacent. They swapped!']] },
        read: [
            "**Trigonometry** comes from Greek: tri (three), gon (sides) and metron (measure). It's about how the **sides** and **angles** of a triangle belong together.",
            ["List", "People use it when they can't measure directly:", "the height of a tower", "the width of a river", "how high a balloon flies", "how far away stars and planets are. Astronomers in Egypt and Babylon already did this."],
            ["Words", ["Hypotenuse", "The side opposite the **right angle**. The longest one."], ["Opposite side", "The side that **faces** your angle"], ["Adjacent side", "The side **next to** your angle that isn't the hypotenuse"]],
            ["Think", "You move from angle A to angle C. What happens to the names?", "Opposite and adjacent **swap**. The hypotenuse stays."],
            ["Careful", "Always ask first: **which angle am I standing at?** In this chapter it's always one of the two **acute** angles."],
            ["Sum", "In △ABC the right angle is at B. Which side is opposite angle A? Write its letters", "BC/CB", "Which side doesn't touch A?", "BC faces A.", [["AB", "read", "AB touches A, so it's adjacent."], ["AC", "read", "That's the hypotenuse."]]],
            ["Sum", "In △PQR the right angle is at Q. Which side is adjacent to angle R? Write its letters", "QR/RQ", "It touches R, and it isn't the hypotenuse.", "RQ. PR is the hypotenuse.", [["PR", "read", "That's the hypotenuse."], ["PQ", "read", "PQ faces R."]]]
        ],
        tell: ["Name the sides of a right triangle as seen from an acute angle.", [
            "**Hypotenuse**: opposite the right angle, the longest side.",
            "**Opposite**: the side that faces the angle.",
            "**Adjacent**: next to the angle, but not the hypotenuse.",
            "Change the angle, and **opposite and adjacent swap**.",
            "Trigonometry means **measuring triangles**."
        ]]
    },
    {
        title: "Six ratios",
        see: { kind: 'worked', q: 'A right triangle has the sides 5, 12 and 13. Find the ratios of the angle A that faces 5.', lines: [['sin A = {5|13}', 'Opposite over hypotenuse.'], ['cos A = {12|13}', 'Adjacent over hypotenuse.'], ['tan A = {5|12}', 'Opposite over adjacent.'], ['cosec A = {13|5}, sec A = {13|12}, cot A = {12|5}', 'Turn the first three upside down.']] },
        read: [
            ["Table", ["Ratio", "Is", "Upside down"], ["**sin A**", "{opposite|hypotenuse}", "**cosec A** = {1|sin A}"], ["**cos A**", "{adjacent|hypotenuse}", "**sec A** = {1|cos A}"], ["**tan A**", "{opposite|adjacent}", "**cot A** = {1|tan A}"]],
            "The long names are sine, cosine, tangent, cosecant, secant and cotangent.",
            ["Equation", "tan A = {sin A|cos A} and cot A = {cos A|sin A}", "Divide opposite over hypotenuse by adjacent over hypotenuse. The hypotenuse cancels."],
            ["Think", "Which is the partner of sin: sec or cosec?", "**cosec**. It feels wrong, because s goes with c. Every pair has exactly **one** \"co\": sin and **co**sec, **co**s and sec, tan and **co**t."],
            ["Worked", "In △ABC, right-angled at B, AB = 24 and BC = 7. Find sin A, cos A, sin C and cos C.", ["AC = √(576 + 49) = 25", "Pythagoras first."], ["sin A = {7|25} and cos A = {24|25}", "From A: BC is opposite, AB is adjacent."], ["sin C = {24|25} and cos C = {7|25}", "From C they swap. So sin C = cos A!"]],
            ["Careful", "sin A isn't \"sin times A\". **sin** alone means nothing, just like a √ with nothing under it."],
            ["Sum", "The side opposite A is 8, the adjacent side is 15 and the hypotenuse is 17. What is tan A?", "{8|15}", "Opposite over adjacent.", "8 over 15.", [["15/8", "idea", "That's cot A. Opposite goes on top."], ["8/17", "idea", "That's sin A."]]],
            ["Sum", "cos A = {3|5}. What is sec A?", "{5|3}", "Turn it upside down.", "sec A = {1|cos A}.", [["5/4", "idea", "That's cosec A."], ["3/5", "read", "That's cos A itself."]]]
        ],
        tell: ["Define the six trigonometric ratios.", [
            "**sin A = {opposite|hypotenuse}**, **cos A = {adjacent|hypotenuse}**, **tan A = {opposite|adjacent}**.",
            "**cosec A = {1|sin A}**, **sec A = {1|cos A}**, **cot A = {1|tan A}**.",
            "**tan A = {sin A|cos A}** and **cot A = {cos A|sin A}**."
        ]]
    },
    {
        title: "The size of the triangle doesn't matter",
        see: { kind: 'figure', label: 'Three right triangles that share the angle A', at: { A: [60, 190], M: [160, 190], P: [160, 130], B: [260, 190], C: [260, 70], N: [310, 190], Q: [310, 40] }, lines: 'AN AQ PM CB QN', rights: 'AMP ABC ANQ', put: { A: [-12, 12], M: [0, 17], P: [-8, -14], B: [0, 17], C: [-8, -14], N: [4, 17], Q: [6, -14] }, steps: [['Small', 'AMP', 'PM over AP is sin A.'], ['Middle', 'ABC', 'BC over AC is sin A too.'], ['Big', '*ANQ', 'And QN over AQ as well. The triangles are similar, so the ratios are equal.']] },
        read: [
            ["Think", "You draw a 35° angle in your book. Your teacher draws one on the board. Is sin 35° the same?", "Yes! The two right triangles are **similar** (AA: 90° and 35°). Their sides are in the same ratio, so {opposite|hypotenuse} is equal."],
            "So the ratios depend **only on the angle**, never on how long the sides are.",
            ["Proof", "If B and Q are acute angles and sin B = sin Q, then B = Q.", ["Take right triangles ABC (right angle at C) and PQR (right angle at R).", "Then sin B = {AC|AB} and sin Q = {PR|PQ}."], ["{AC|AB} = {PR|PQ}, so {AC|PR} = {AB|PQ} = k", "Call the ratio k. So AC = k × PR and AB = k × PQ."], ["BC = √(AB² − AC²) = k√(PQ² − PR²) = k × QR", "Pythagoras in both."], ["{AC|PR} = {AB|PQ} = {BC|QR}", "All three sides."], ["△ACB ~ △PRQ (SSS), so **∠B = ∠Q**", "The same works for cos."]],
            ["Words", ["sin² A", "Short for (sin A)². It is **not** sin of A²."], ["θ (theta)", "A Greek letter, often used for an angle"], ["sin⁻¹ A", "**Not** {1|sin A}. It means something else, and comes in higher classes."]],
            ["List", "Where the words come from:", "**Aryabhata** used the idea of sine in the Aryabhatiyam, about 500 CE. He called the half-chord ardha-jya, later **jya** or **jiva**.", "In Arabic it stayed jiva. In Latin it became **sinus**, a curve.", "**Edmund Gunter** first wrote **sin**. Cosine is the sine of the complementary angle. Aryabhata called it kotijya.", "**Jonas Moore** first wrote **cos**, in 1674."],
            ["Sum", "sin A = 0.6 in a small triangle. The triangle is drawn 4 times as big. What is sin A now?", "0.6", "Did the angle change?", "The angle is the same, so the ratio is the same.", [["2.4", "idea", "Both sides grow 4 times, so the ratio stays."]]],
            ["Sum", "sin A = {1|2}. What is sin² A?", "{1|4}", "(sin A)²", "{1|2} × {1|2}.", [["1", "calc", "Square it, don't double it."]]]
        ],
        tell: ["Why don't the ratios depend on the size of the triangle?", [
            "Right triangles with the **same acute angle** are **similar** (AA).",
            "Their sides are in the same ratio, so **sin, cos and tan are the same**.",
            "**sin² A = (sin A)²**. **sin⁻¹ A isn't {1|sin A}**.",
            "If **sin B = sin Q** for acute angles, then **B = Q**.",
            "**Aryabhata** used sine first. **Gunter** wrote sin and **Moore** wrote cos."
        ]]
    },
    {
        title: "One ratio gives all the others",
        see: 5,
        read: [
            ["Order", "From one ratio to all six:", "Draw a right triangle and mark the angle.", "Write the two sides with **k**: for tan A = {4|3}, opposite 4k and adjacent 3k.", "Find the third side with **Pythagoras**.", "Read off the rest."],
            ["Worked", "sin A = {3|4}. Find cos A and tan A.", ["Opposite 3k, hypotenuse 4k", "A ratio doesn't give the sides themselves, so use k."], ["Adjacent = √(16k² − 9k²) = √7k", "**Minus**, because the hypotenuse is known."], ["cos A = {√7|4}", "k cancels."], ["tan A = {3|√7}", "Opposite over adjacent."]],
            ["Think", "Why isn't the adjacent side −√7k?", "Because it's a **length**. Lengths are positive."],
            ["Worked", "15 cot A = 8. Find sin A and sec A.", ["cot A = {8|15}: adjacent 8k, opposite 15k", "Divide by 15 first."], ["Hypotenuse = √(64k² + 225k²) = 17k", "**Plus** this time."], ["sin A = {15|17} and sec A = {17|8}", "Done."]],
            ["Worked", "In △OPQ, right-angled at P, OP = 7 and OQ − PQ = 1. Find sin Q and cos Q.", ["OQ = 1 + PQ", "From the clue."], ["(1 + PQ)² = 49 + PQ²", "Pythagoras."], ["1 + 2PQ = 49, so PQ = 24 and OQ = 25", "PQ² cancels."], ["sin Q = **{7|25}** and cos Q = **{24|25}**", "OP is opposite Q."]],
            ["Careful", "tan A = {4|3} does **not** mean the sides are 4 and 3. They could be 8 and 6. That's why we write 4**k** and 3**k**."],
            ["Sum", "sec θ = {13|12}. Find sin θ.", "{5|13}", "Hypotenuse 13k, adjacent 12k.", "Opposite = √(169 − 144) = 5.", [["12/13", "read", "That's cos θ."], ["5/12", "read", "That's tan θ."]]],
            ["Sum", "cot θ = {7|8}. Find {(1 + sin θ)(1 − sin θ)|(1 + cos θ)(1 − cos θ)}.", "{49|64}", "Top: 1 − sin² θ = cos² θ. Bottom: sin² θ.", "It's cot² θ.", [["7/8", "stop", "It's cot² θ. Square it."], ["64/49", "idea", "Top is cos², bottom is sin². That's cot², not tan²."]]]
        ],
        tell: ["How do you get all ratios from one?", [
            "Draw the triangle and write the two sides with **k**.",
            "**Pythagoras** for the third side: **minus** if you know the hypotenuse, **plus** if you don't.",
            "Read off all six. **k always cancels.**",
            "If you know a **sum or difference** of two sides, write one with the other and use Pythagoras."
        ]]
    },
    {
        title: "The ratios of 45°",
        see: { kind: 'figure', label: 'A right triangle with two angles of 45°', at: { A: [120, 195], B: [280, 195], C: [280, 35] }, lines: 'AB BC CA', rights: 'ABC', arcs: [['BAC', '45°', 44], ['BCA', '45°', 44]], texts: [['AB', 'a'], ['BC', 'a', 14], ['AC', '√2 a', 20]], steps: [['Two equal angles', 'AB *BC', 'One angle is 90° and one 45°, so the third is 45° too. Equal angles, equal sides: AB = BC = a.'], ['The hypotenuse', 'CA', 'AC² = a² + a² = 2a². So AC = √2 a.']] },
        read: [
            ["Think", "A right triangle has one angle of 45°. What can you say about its two short sides?", "The other angle is 180 − 90 − 45 = **45°** too. Equal angles face equal sides, so the two short sides are **equal**."],
            ["Proof", "Find sin 45°, cos 45° and tan 45°.", ["AB = BC = a", "Sides opposite equal angles."], ["AC² = a² + a² = 2a², so AC = a√2", "Pythagoras."], ["sin 45° = {a|a√2} = {1|√2}", "Opposite over hypotenuse."], ["cos 45° = {a|a√2} = {1|√2}", "The same!"], ["tan 45° = {a|a} = 1", "Opposite over adjacent."]],
            ["Example", "Upside down: cosec 45° = √2, sec 45° = √2, cot 45° = 1."],
            ["Example", "If tan A = 1, then 2 sin A cos A = 2 × {1|√2} × {1|√2} = **1**."],
            ["Careful", "{1|√2} = {√2|2}. Both are right. The second one has no root at the bottom."],
            ["Sum", "What is sin² 45° + cos² 45°?", "1", "({1|√2})² = {1|2}", "{1|2} + {1|2}.", [["2", "calc", "({1|√2})² is {1|2}."], ["√2", "calc", "Square them first."]]],
            ["Sum", "A right triangle has a 45° angle and a hypotenuse of 10√2 cm. How long is each short side, in cm?", "10", "sin 45° = {side|10√2}", "10√2 ÷ √2.", [["20", "idea", "Divide by √2, don't multiply."], ["5√2", "idea", "Divide by √2, not by 2."]]]
        ],
        tell: ["Find the trigonometric ratios of 45°.", [
            "Right triangle with **two 45° angles**: the short sides are equal, **a and a**.",
            "Hypotenuse **a√2**, by Pythagoras.",
            "**sin 45° = cos 45° = {1|√2}** and **tan 45° = 1**.",
            "cosec 45° = sec 45° = **√2** and cot 45° = **1**."
        ]]
    },
    {
        title: "The ratios of 30° and 60°",
        see: { kind: 'figure', label: 'An equilateral triangle cut in half', at: { A: [210, 30], B: [112, 200], C: [308, 200], D: [210, 200] }, lines: 'AB BC CA AD', rights: 'ADC', arcs: [['ABD', '60°', 42], ['BAD', '30°', 76]], put: { D: [0, 17] }, texts: [[146, 104, '2a'], [160, 214, 'a'], [234, 140, '√3 a']], steps: [['Equilateral', 'ABC', 'All angles are 60° and all sides 2a.'], ['Cut it in half', 'ABD', 'AD ⊥ BC. The halves are congruent, so BD = a and ∠BAD = 30°.'], ['The height', '*AD', 'AD² = 4a² − a² = 3a². So AD = √3 a.']] },
        read: [
            "Take an **equilateral** triangle with sides 2a and cut it down the middle. Each half has the angles 30°, 60° and 90°.",
            ["Proof", "Find the ratios of 30° and 60°.", ["△ABD ≅ △ACD, so BD = DC = a and ∠BAD = 30°", "AD is perpendicular to BC."], ["AD² = (2a)² − a² = 3a², so AD = √3a", "Pythagoras."], ["sin 30° = {BD|AB} = {a|2a} = {1|2}", "From A: BD is opposite."], ["cos 30° = {AD|AB} = {√3|2} and tan 30° = {BD|AD} = {1|√3}", "AD is adjacent."], ["sin 60° = {√3|2}, cos 60° = {1|2}, tan 60° = √3", "From B, opposite and adjacent swap."]],
            ["Table", ["Side", "Facing", "Length"], ["Shortest", "30°", "**a**"], ["Middle", "60°", "**√3a**"], ["Longest", "90°", "**2a**"]],
            ["Think", "sin 30° and cos 60° are the same. Is that luck?", "No. 30° and 60° are in the **same** triangle. What's opposite one is adjacent to the other."],
            ["Careful", "sin 60° isn't 2 × sin 30°. Twice the angle does **not** give twice the sine. {√3|2} isn't 1."],
            ["Sum", "What is tan 60° × tan 30°?", "1", "√3 × {1|√3}", "They're upside-down partners.", [["3", "calc", "tan 30° is {1|√3}."]]],
            ["Sum", "A right triangle has an angle of 30°. The side facing it is 5 cm. How long is the hypotenuse, in cm?", "10", "sin 30° = {1|2}", "The hypotenuse is twice the side facing 30°.", [["2.5", "idea", "The hypotenuse is the longest side."], ["5√3", "read", "That's the third side."]]]
        ],
        tell: ["Find the trigonometric ratios of 30° and 60°.", [
            "Cut an **equilateral** triangle with side **2a** in half: sides **a, √3a, 2a**.",
            "**sin 30° = {1|2}, cos 30° = {√3|2}, tan 30° = {1|√3}**.",
            "**sin 60° = {√3|2}, cos 60° = {1|2}, tan 60° = √3**.",
            "sin 30° = cos 60°, because they're in the **same triangle**."
        ]]
    },
    {
        title: "0° and 90°",
        see: 1,
        read: [
            "There's no triangle with an angle of 0°. So we look at what happens when the angle gets **closer and closer** to 0°.",
            ["Table", ["Angle A gets", "Opposite side", "Adjacent side", "So"], ["close to **0°**", "shrinks to 0", "nearly the hypotenuse", "**sin 0° = 0, cos 0° = 1**"], ["close to **90°**", "nearly the hypotenuse", "shrinks to 0", "**sin 90° = 1, cos 90° = 0**"]],
            ["Think", "What is tan 90°?", "{sin 90°|cos 90°} = {1|0}. You can't divide by 0, so it's **not defined**."],
            ["List", "Not defined:", "**tan 90° and sec 90°**, because cos 90° = 0", "**cot 0° and cosec 0°**, because sin 0° = 0"],
            "From 0° to 90°, **sin grows** from 0 to 1 and **cos falls** from 1 to 0. They're equal only at **45°**.",
            ["Careful", "**Not defined** isn't the same as 0. cot 90° = 0 is a proper value. tan 90° has no value at all."],
            ["Sum", "What is cos 0° + sin 90°?", "2", "Both are at their biggest.", "1 + 1.", [["1", "calc", "cos 0° is 1, and sin 90° is 1."], ["0", "idea", "cos 0° is 1, not 0."]]],
            ["Check", "Which one is not defined?", ["tan 0°", "cot 90°", "sec 0°", "cosec 0°"], 3, "cosec 0° = {1|sin 0°} = {1|0}."]
        ],
        tell: ["What are the ratios of 0° and 90°, and why are some not defined?", [
            "**sin 0° = 0, cos 0° = 1, tan 0° = 0.**",
            "**sin 90° = 1, cos 90° = 0, cot 90° = 0.**",
            "**tan 90°, sec 90°, cot 0°, cosec 0°** aren't defined: you'd divide by **0**.",
            "From 0° to 90° **sin goes up** from 0 to 1, **cos goes down** from 1 to 0."
        ]]
    },
    {
        title: "The table, and how to use it",
        see: 2,
        read: [
            ["Table", ["A", "0°", "30°", "45°", "60°", "90°"], ["**sin**", "0", "{1|2}", "{1|√2}", "{√3|2}", "1"], ["**cos**", "1", "{√3|2}", "{1|√2}", "{1|2}", "0"], ["**tan**", "0", "{1|√3}", "1", "√3", "–"], ["**cosec**", "–", "2", "√2", "{2|√3}", "1"], ["**sec**", "1", "{2|√3}", "√2", "2", "–"], ["**cot**", "–", "√3", "1", "{1|√3}", "0"]],
            ["Think", "Do you really have to learn 30 values?", "Only the **sin** row. Write 0, 1, 2, 3, 4, divide by 4 and take the root: 0, {1|2}, {1|√2}, {√3|2}, 1. **cos** is the same row backwards. **tan** = {sin|cos}. The rest are upside down."],
            ["Worked", "Find 2 tan² 45° + cos² 30° − sin² 60°.", ["= 2 × 1² + ({√3|2})² − ({√3|2})²", "Put in the values, with brackets."], ["= 2 + {3|4} − {3|4}", "Square them."], ["= **2**", "The last two cancel."]],
            ["Worked", "Find {cos 45°|sec 30° + cosec 30°}.", ["= {1|√2} ÷ ({2|√3} + 2)", "Values."], ["{2|√3} + 2 = {2 + 2√3|√3}", "One fraction at the bottom."], ["= {√3|√2(2 + 2√3)} = {√3|2√2(1 + √3)}", "Flip and multiply."], ["= **{3√2 − √6|8}**", "Multiply top and bottom by √2(√3 − 1)."]],
            ["Careful", "sin² 60° means **(sin 60°)²**. Square the whole value: ({√3|2})² = {3|4}, not {3|2}."],
            ["Sum", "sin 60° cos 30° + sin 30° cos 60° =", "1", "{√3|2} × {√3|2} + {1|2} × {1|2}", "{3|4} + {1|4}.", [["√3/2", "calc", "{√3|2} × {√3|2} is {3|4}."], ["1/2", "sign", "Add them: {3|4} + {1|4}."]]],
            ["Sum", "{2 tan 30°|1 + tan² 30°} is the sine of which angle, in degrees?", "60", "{2|√3} ÷ {4|3}", "= {√3|2} = sin 60°.", [["30", "calc", "{2|√3} ÷ {4|3} = {√3|2}."]]]
        ],
        tell: ["Give the table of values and an easy way to remember it.", [
            "**sin**: 0, {1|2}, {1|√2}, {√3|2}, 1. That's the root of {0|4}, {1|4}, {2|4}, {3|4}, {4|4}.",
            "**cos**: the same row **backwards**.",
            "**tan = {sin|cos}**: 0, {1|√3}, 1, √3, not defined.",
            "**cosec, sec, cot**: turn sin, cos, tan **upside down**.",
            "Put values in with **brackets** before you square."
        ]]
    },
    {
        title: "Finding sides and angles",
        see: 4,
        read: [
            "If you know **one side and one more thing** (a side or an acute angle) of a right triangle, you can find everything else.",
            ["Worked", "△ABC has a right angle at B, AB = 5 cm and ∠C = 30°. Find BC and AC.", ["{AB|BC} = tan 30° = {1|√3}", "From C: AB is opposite, BC is adjacent."], ["BC = **5√3 cm**", "Cross multiply."], ["{AB|AC} = sin 30° = {1|2}", "For the hypotenuse use sin."], ["AC = **10 cm**", "Or Pythagoras: √(25 + 75)."]],
            ["Worked", "△PQR has a right angle at Q, PQ = 3 and PR = 6. Find the angles P and R.", ["sin R = {PQ|PR} = {3|6} = {1|2}", "PQ faces R."], ["R = **30°**", "Read the table **backwards**."], ["P = 90° − 30° = **60°**", "The two acute angles add to 90°."]],
            ["Worked", "sin(A − B) = {1|2} and cos(A + B) = {1|2}, with A + B ≤ 90° and A > B. Find A and B.", ["A − B = 30°", "sin 30° = {1|2}."], ["A + B = 60°", "cos 60° = {1|2}."], ["2A = 90°, so **A = 45°** and **B = 15°**", "Add the two."]],
            ["Think", "Why does the question say 0° < A + B ≤ 90°?", "So that there's only **one** possible angle for each value."],
            ["Sum", "tan(A + B) = √3 and tan(A − B) = {1|√3}, A > B. Find A in degrees.", "45", "A + B = 60 and A − B = 30", "2A = 90. And B = 15°.", [["15", "read", "That's B."], ["90", "stop", "That's 2A."]]],
            ["Sum", "△ABC has a right angle at B, AC = 12 cm and ∠A = 60°. How long is AB, in cm?", "6", "AB is adjacent to A: cos 60°", "12 × {1|2}.", [["6√3", "read", "That's BC, the opposite side."], ["24", "idea", "AB is shorter than the hypotenuse."]]]
        ],
        tell: ["How do you find sides and angles with the ratios?", [
            "Pick the ratio that has **the side you know and the side you want**.",
            "For an angle, work out a ratio and read the **table backwards**.",
            "The two acute angles add to **90°**.",
            "**sin(A − B) = {1|2}** gives A − B = 30°. Two such clues are a **pair of equations**."
        ]]
    },
    {
        title: "Always, sometimes or never?",
        see: { kind: 'sort', groups: ['True', 'False'], items: [['tan A is always less than 1', 1, 'tan 60° = √3, which is more than 1.'], ['sec A = {12|5} for some angle', 0, 'sec is 1 or more, so that\'s fine.'], ['sin θ = {4|3} for some angle', 1, 'sin is never more than 1.'], ['cos A is short for cosecant A', 1, 'It\'s short for cosine.'], ['sin θ grows as θ grows', 0, 'From 0 to 1.'], ['cos θ grows as θ grows', 1, 'It falls from 1 to 0.'], ['sin(A + B) = sin A + sin B', 1, 'sin 90° = 1, but sin 30° + sin 60° is 1.37.'], ['cot A isn\'t defined for A = 0°', 0, '{1|tan 0°} = {1|0}.']], done: 'One example is enough to show that something is false.' },
        read: [
            ["Think", "Can sin A be 1.2?", "Never. sin A = {opposite|hypotenuse}, and the hypotenuse is the **longest** side. So it's at most 1."],
            ["Table", ["Ratio", "How big can it be?"], ["**sin, cos**", "From 0 to **1**, never more"], ["**sec, cosec**", "**1 or more**, never less"], ["**tan, cot**", "Anything from 0 upwards"]],
            "To show that a statement is **false**, one example that breaks it is enough. To show that it's **true**, you need a reason for every angle.",
            ["Example", "Is sin(A + B) = sin A + sin B? Try 30° and 60°. Left: sin 90° = 1. Right: {1|2} + {√3|2} = 1.37. **False.**"],
            ["Example", "Is sin θ = cos θ for all angles? Only at **45°**. **False.**"],
            ["Careful", "sin 2A isn't 2 sin A. They're equal only for A = **0°**."],
            ["Check", "For which A is sin 2A = 2 sin A?", ["0°", "30°", "45°", "60°"], 0, "sin 0° = 0 and 2 × 0 = 0. For 30°: sin 60° = {√3|2}, but 2 sin 30° = 1."],
            ["Sum", "What is the greatest value that cos A can have?", "1", "When is the adjacent side longest?", "At A = 0°.", [["0", "idea", "That's the smallest, at 90°."]]]
        ],
        tell: ["How big can the ratios be, and how do you test a statement?", [
            "**sin A and cos A are never more than 1**, because the hypotenuse is the longest side.",
            "**sec A and cosec A are never less than 1.** tan A can be anything from 0 up.",
            "**False**: give one example. **sin(A + B) ≠ sin A + sin B**.",
            "sin A = cos A only at **45°**."
        ]]
    },
    {
        title: "sin² + cos² = 1, and its two brothers",
        see: { kind: 'worked', q: 'Where do the three identities come from?', start: 'Pythagoras: AB² + BC² = AC²', lines: [['Divide by AC²: cos² A + sin² A = 1', '{AB|AC} is cos A and {BC|AC} is sin A.'], ['Divide by AB²: 1 + tan² A = sec² A', '{BC|AB} is tan A and {AC|AB} is sec A.'], ['Divide by BC²: cot² A + 1 = cosec² A', '{AB|BC} is cot A and {AC|BC} is cosec A.']] },
        read: [
            "An **identity** is an equation that's true for **every** value you may put in. (x + 1)² = x² + 2x + 1 is one. x + 1 = 5 isn't.",
            ["Proof", "sin² A + cos² A = 1", ["AB² + BC² = AC²", "Pythagoras, with the right angle at B."], ["{AB²|AC²} + {BC²|AC²} = 1", "Divide everything by AC²."], ["({AB|AC})² + ({BC|AC})² = 1", "Put the squares outside."], ["**cos² A + sin² A = 1**", "For every A from 0° to 90°."]],
            ["Table", ["Identity", "Also as", "True for"], ["**sin² A + cos² A = 1**", "1 − sin² A = cos² A", "0° to 90°"], ["**1 + tan² A = sec² A**", "sec² A − tan² A = 1", "not for 90°"], ["**1 + cot² A = cosec² A**", "cosec² A − cot² A = 1", "not for 0°"]],
            ["Think", "Why isn't the second one true for 90°?", "tan 90° and sec 90° aren't **defined**, so there's nothing to put in."],
            ["Careful", "sin² A + cos² A = 1 doesn't mean sin A + cos A = 1. With 45° that would be √2."],
            ["Example", "sec² A − tan² A = (sec A − tan A)(sec A + tan A) = 1. So **sec A − tan A = {1|sec A + tan A}**. This trick opens the hardest questions."],
            ["Sum", "9 sec² A − 9 tan² A =", "9", "Take out 9.", "9 × 1.", [["0", "idea", "sec² A − tan² A is 1, not 0."], ["1", "stop", "There's a 9 in front."]]],
            ["Sum", "sec A + tan A = 4. What is sec A − tan A?", "{1|4}", "Their product is 1.", "1 ÷ 4.", [["−4", "idea", "(sec A − tan A)(sec A + tan A) = 1."], ["4", "idea", "They multiply to 1."]]]
        ],
        tell: ["State the three identities and prove the first.", [
            "**sin² A + cos² A = 1**",
            "**1 + tan² A = sec² A** (not for 90°)",
            "**1 + cot² A = cosec² A** (not for 0°)",
            "Proof: take **AB² + BC² = AC²** and **divide by AC²**. For the others divide by AB² or BC².",
            "An **identity** is true for **all** allowed values."
        ]]
    },
    {
        title: "Writing one ratio with another",
        see: { kind: 'worked', q: 'Write cos A, tan A and sec A using only sin A.', lines: [['cos² A = 1 − sin² A', 'From the first identity.'], ['cos A = √(1 − sin² A)', 'Positive, because A is acute.'], ['tan A = {sin A|√(1 − sin² A)}', 'tan = sin over cos.'], ['sec A = {1|√(1 − sin² A)}', 'sec = 1 over cos.']] },
        read: [
            "With the identities you can find all the ratios from one, **without a triangle**.",
            ["Worked", "tan A = {1|√3}. Find the others with identities.", ["cot A = √3", "Upside down."], ["sec² A = 1 + {1|3} = {4|3}, so sec A = {2|√3}", "Second identity."], ["cos A = {√3|2}", "Upside down."], ["sin A = √(1 − {3|4}) = {1|2}, so cosec A = 2", "First identity."]],
            ["Worked", "Write sin A, sec A and tan A using only cot A.", ["tan A = {1|cot A}", "The easy one."], ["cosec² A = 1 + cot² A, so sin A = {1|√(1 + cot² A)}", "Third identity, then upside down."], ["sec² A = 1 + tan² A = 1 + {1|cot² A} = {cot² A + 1|cot² A}", "Second identity."], ["sec A = {√(1 + cot² A)|cot A}", "Take the root."]],
            ["Example", "With sec A: cos A = {1|sec A}, sin A = {√(sec² A − 1)|sec A}, tan A = √(sec² A − 1)."],
            ["Think", "Why do we always take the positive root?", "A is an **acute** angle, so all its ratios are positive."],
            ["Sum", "sin A = {5|13}. Use an identity to find cos A.", "{12|13}", "cos² A = 1 − {25|169}", "{144|169}, and its root is {12|13}.", [["8/13", "idea", "Square first: 1 − {25|169}."], ["144/169", "stop", "Take the root."]]],
            ["Sum", "tan A = {3|4}. Use 1 + tan² A = sec² A to find sec A.", "{5|4}", "1 + {9|16} = {25|16}", "The root of {25|16}.", [["25/16", "stop", "Take the root."], ["7/4", "idea", "Square {3|4} first."]]]
        ],
        tell: ["How do you express one ratio in terms of another?", [
            "Use the identity that joins them, then take the **positive root**.",
            "**cos A = √(1 − sin² A)**. **sec A = √(1 + tan² A)**. **cosec A = √(1 + cot² A)**.",
            "The rest come from **upside down** and **tan = {sin|cos}**."
        ]]
    },
    {
        title: "Proving identities",
        see: 8,
        read: [
            ["Order", "How to prove LHS = RHS:", "Start with the **more complicated** side.", "No idea? Turn everything into **sin and cos**.", "Look for **1 − sin²**, **sec² − 1** and the like, and swap them.", "Put fractions over **one bottom**.", "Stop when it looks like the other side. Write **= RHS**."],
            ["Proof", "sec A (1 − sin A)(sec A + tan A) = 1", ["LHS = {1|cos A} (1 − sin A) ({1|cos A} + {sin A|cos A})", "Everything in sin and cos."], ["= {(1 − sin A)(1 + sin A)|cos² A}", "Put it over one bottom."], ["= {1 − sin² A|cos² A}", "(a − b)(a + b)."], ["= {cos² A|cos² A} = **1** = RHS", "First identity."]],
            ["Proof", "{cot A − cos A|cot A + cos A} = {cosec A − 1|cosec A + 1}", ["LHS: cot A = {cos A|sin A} = cos A × {1|sin A}", "Write cot with sin and cos."], ["= {cos A ({1|sin A} − 1)|cos A ({1|sin A} + 1)}", "Take out cos A, top and bottom."], ["= **{cosec A − 1|cosec A + 1}** = RHS", "cos A cancels, and {1|sin A} = cosec A."]],
            ["Proof", "√({1 + sin A|1 − sin A}) = sec A + tan A", ["Multiply top and bottom under the root by 1 + sin A", "This makes a square on top."], ["= √({(1 + sin A)²|1 − sin² A}) = {1 + sin A|cos A}", "The bottom is cos² A."], ["= {1|cos A} + {sin A|cos A} = **sec A + tan A**", "Split the fraction."]],
            ["Careful", "Don't move things across the = sign as if you already knew it was true. Work on **one side only**, or on each side separately until both give the same."],
            ["Think", "You see 1 − sin A at the bottom. What helps?", "Multiply top and bottom by **1 + sin A**. The bottom becomes 1 − sin² A = cos² A."],
            ["Sum", "Simplify (sec A + tan A)(1 − sin A). The answer is one ratio: which? Write it like sin A", "cos A/cos", "Put it in sin and cos.", "{(1 + sin A)(1 − sin A)|cos A} = {cos² A|cos A}.", [["1", "stop", "{cos² A|cos A} is cos A."], ["sec A", "idea", "{cos² A|cos A} is cos A."]]]
        ],
        tell: ["What are the steps for proving a trigonometric identity?", [
            "Start with the **harder side**.",
            "Change to **sin and cos** if nothing else helps.",
            "Use **sin² + cos² = 1** and the other two identities.",
            "**One common bottom**, factorise, cancel.",
            "**1 − sin A** at the bottom: multiply by **1 + sin A**.",
            "Finish with **= RHS**."
        ]]
    },
    {
        title: "The harder proofs",
        see: { kind: 'worked', q: 'Prove that (sin A + cosec A)² + (cos A + sec A)² = 7 + tan² A + cot² A.', lines: [['sin² A + cosec² A + 2 + cos² A + sec² A + 2', 'sin A × cosec A = 1, so the middle parts are 2.'], ['= 1 + 4 + cosec² A + sec² A', 'sin² + cos² = 1.'], ['= 5 + (1 + cot² A) + (1 + tan² A)', 'The other two identities.'], ['= 7 + tan² A + cot² A', 'Done.']] },
        read: [
            ["Proof", "(cosec θ − cot θ)² = {1 − cos θ|1 + cos θ}", ["LHS = ({1|sin θ} − {cos θ|sin θ})² = {(1 − cos θ)²|sin² θ}", "Into sin and cos."], ["= {(1 − cos θ)²|1 − cos² θ}", "sin² θ = 1 − cos² θ."], ["= {(1 − cos θ)²|(1 − cos θ)(1 + cos θ)}", "Factorise the bottom."], ["= **{1 − cos θ|1 + cos θ}** = RHS", "Cancel one bracket."]],
            ["Proof", "{sin θ − cos θ + 1|sin θ + cos θ − 1} = {1|sec θ − tan θ}", ["Divide top and bottom by cos θ: {tan θ − 1 + sec θ|tan θ + 1 − sec θ}", "The answer has sec and tan, so make them."], ["Write 1 at the bottom as sec² θ − tan² θ", "**The trick.** So the bottom is (tan θ − sec θ) + (sec θ − tan θ)(sec θ + tan θ)."], ["= (sec θ − tan θ)(sec θ + tan θ − 1)", "Take out sec θ − tan θ."], ["The top is also sec θ + tan θ − 1", "So it cancels."], ["= **{1|sec θ − tan θ}** = RHS", "Done."]],
            ["Proof", "{sin θ − 2 sin³ θ|2 cos³ θ − cos θ} = tan θ", ["= {sin θ (1 − 2 sin² θ)|cos θ (2 cos² θ − 1)}", "Take out what they share."], ["2 cos² θ − 1 = 2(1 − sin² θ) − 1 = 1 − 2 sin² θ", "The brackets are the same!"], ["= {sin θ|cos θ} = **tan θ**", "Cancel."]],
            ["Proof", "{tan θ|1 − cot θ} + {cot θ|1 − tan θ} = 1 + sec θ cosec θ", ["In sin and cos: {sin² θ|cos θ (sin θ − cos θ)} − {cos² θ|sin θ (sin θ − cos θ)}", "Turn the second bracket round. That gives the minus."], ["= {sin³ θ − cos³ θ|sin θ cos θ (sin θ − cos θ)}", "One bottom."], ["= {1 + sin θ cos θ|sin θ cos θ}", "a³ − b³ = (a − b)(a² + ab + b²), and sin² θ + cos² θ = 1."], ["= **sec θ cosec θ + 1** = RHS", "Split it."]],
            ["Example", "Sometimes both sides are hard. Simplify **each** one. (cosec A − sin A)(sec A − cos A) gives sin A cos A, and {1|tan A + cot A} gives sin A cos A too. So they're equal."],
            ["Think", "What do sin A × cosec A, cos A × sec A and tan A × cot A have in common?", "All of them are **1**. Look for them when you open brackets."],
            ["Sum", "(1 + tan θ + sec θ)(1 + cot θ − cosec θ) =", "2", "In sin and cos: {(cos θ + sin θ + 1)(sin θ + cos θ − 1)|sin θ cos θ}", "(s + c)² − 1 = 2sc, divided by sc.", [["0", "calc", "(s + c)² − 1 is 2sc."], ["1", "calc", "2sc ÷ sc = 2."]]],
            ["Sum", "{1 + tan² A|1 + cot² A} at A = 60° is", "3", "It's {sec² A|cosec² A} = tan² A", "(√3)².", [["√3", "stop", "It's tan² A. Square it."], ["1/3", "idea", "{sec²|cosec²} is {sin²|cos²}, which is tan²."]]]
        ],
        tell: ["Which tricks help with the harder identities?", [
            "**sin × cosec = cos × sec = tan × cot = 1**.",
            "Write **1 as sec² − tan²** or **cosec² − cot²**, then factorise.",
            "**Divide top and bottom** by cos θ or sin θ to make sec, tan, cosec, cot.",
            "**a³ − b³ = (a − b)(a² + ab + b²)**.",
            "If both sides are hard, simplify **each** until they match."
        ]]
    }
]);
