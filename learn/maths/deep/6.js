// Learn deeply, Maths chapter 6: Triangles. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '6', [
    {
        title: "Same shape, maybe another size",
        see: { kind: 'sort', groups: ['Always similar', 'Not always'], items: [['Any two circles', 0, 'One number, the radius, decides everything.'], ['Any two squares', 0, 'All angles 90°, all sides equal.'], ['Any two rectangles', 1, 'One can be long and thin, the other almost square.'], ['Any two equilateral triangles', 0, 'All angles are 60°.'], ['Any two rhombuses', 1, 'One can be much flatter.'], ['Any two congruent figures', 0, 'Same shape and same size, so surely the same shape.'], ['Any two isosceles triangles', 1, 'The angle at the top can be different.']], done: 'Similar means: one is an exact enlargement of the other.' },
        read: [
            ["Table", ["Word", "Same shape?", "Same size?"], ["**Congruent** (≅)", "Yes", "Yes"], ["**Similar** (~)", "Yes", "**Not needed**"]],
            "Print one photo in passport size and in postcard size. The pictures are **similar**: every length has grown by the same number, and no angle has changed.",
            ["Think", "Two photos of the same person have the same size. In one they're 10 years old, in the other 40. Are the photos similar?", "No. The size is the same, but the **shape** of the face isn't. Similar is about shape."],
            ["List", "These are always similar:", "All **circles**", "All **squares**", "All **equilateral triangles**"],
            "All congruent figures are similar. But similar figures don't have to be congruent.",
            ["Example", "Nobody climbed Everest with a tape, and nobody stretched one to the Moon. Such distances are measured **indirectly**, with similar triangles."],
            ["Sum", "All ____ triangles are similar. Is it isosceles or equilateral?", "equilateral", "In which kind are the angles always the same?", "All their angles are 60°.", [["isosceles", "idea", "The top angle of an isosceles triangle can be anything."]]]
        ],
        tell: ["What are similar figures? How are they different from congruent ones?", [
            "**Similar**: the **same shape**, not necessarily the same size.",
            "**Congruent**: the same shape **and** the same size.",
            "**All congruent figures are similar**, but not the other way round.",
            "Always similar: **circles, squares, equilateral triangles**."
        ]]
    },
    {
        title: "The two conditions",
        see: { kind: 'figure', label: 'A square, a rectangle and a rhombus', at: { A: [40, 70], B: [120, 70], C: [120, 150], D: [40, 150], E: [160, 70], F: [280, 70], G: [280, 150], H: [160, 150], K: [336, 75], L: [414, 75], M: [394, 150], N: [316, 150] }, lines: 'AB BC CD DA EF FG GH HE KL LM MN NK', put: { A: [-4, -13], B: [4, -13], C: [4, 15], D: [-4, 15], E: [-4, -13], F: [4, -13], G: [4, 15], H: [-4, 15], K: [-4, -13], L: [-2, -13], M: [4, 15], N: [0, 15] }, steps: [['Three figures', '', 'A square, a rectangle and a rhombus. Is the square similar to one of them?'], ['Square and rectangle', 'ABCD *EFGH', 'All angles are 90°, so the angles match. But the sides aren\'t in the same ratio. Not similar.'], ['Square and rhombus', 'ABCD *KLMN', 'All sides are in the same ratio. But the angles are different. Not similar.']] },
        read: [
            ["List", "Two polygons with the same number of sides are **similar** if **both** are true:", "Their corresponding **angles are equal**.", "Their corresponding **sides are in the same ratio** (proportional)."],
            ["Think", "Is one of the two enough?", "No. A square and a rectangle have equal angles, but different ratios. A square and a rhombus have matching ratios, but different angles. Neither pair is similar."],
            ["Words", ["Scale factor", "The same ratio for all the sides. Maps and building plans use one. It's also called the **representative fraction**."]],
            ["Example", "A photo is enlarged from a 35 mm film to 55 mm. Every length becomes {55|35} of what it was. Every **angle** stays the same."],
            ["Do", "Make a shadow", "Hold a cardboard quadrilateral flat between a small lamp and a table. Draw around its shadow. Measure the sides and angles of both.", "The shadow is bigger. Its angles are equal to the cardboard's angles, and all four sides have grown by the same number.", "Light travels in **straight lines**, so the shadow is **similar** to the cardboard."],
            "If one polygon is similar to a second, and the second to a third, then the first is similar to the third.",
            ["Sum", "Two similar quadrilaterals have the sides 4, 6, 8, 10 and 6, 9, 12, x. Find x.", "15", "4 became 6. What is the scale factor?", "The scale factor is {6|4} = 1.5.", [["12", "idea", "Multiply by 1.5. Don't add 2."], ["20/3", "idea", "That's 10 ÷ 1.5. The second one is bigger."]]],
            ["Sum", "One angle of a quadrilateral is 70°. It's enlarged 3 times. How big is that angle now, in degrees?", "70", "Do angles grow?", "Sides grow, angles don't.", [["210", "idea", "Only the lengths are multiplied. Angles stay."]]]
        ],
        tell: ["When are two polygons similar?", [
            "They have the **same number of sides**, and:",
            "**corresponding angles are equal**, and",
            "**corresponding sides are in the same ratio**, the **scale factor**.",
            "**Both** are needed: square and rectangle (angles only), square and rhombus (sides only) aren't similar."
        ]]
    },
    {
        title: "A line parallel to one side",
        see: 2,
        read: [
            ["Do", "See it on paper", "Draw any angle at A. On one arm mark 5 equal steps, and call the 3rd point D and the 5th B. Draw any line from B to the other arm, meeting it at C. Through D draw a line parallel to BC, meeting AC at E. Measure AE and EC.", "AD : DB is 3 : 2. And AE : EC comes out as 3 : 2 as well.", "The parallel line cuts **both** sides in the same ratio."],
            ["Equation", "If DE ∥ BC, then {AD|DB} = {AE|EC}", "**Basic Proportionality Theorem**, also called the **Thales Theorem**. Thales was a Greek mathematician."],
            "In words: a line drawn **parallel to one side** of a triangle, meeting the other two sides in different points, divides those two sides **in the same ratio**.",
            ["Worked", "DE ∥ BC, AD = 2 cm, DB = 5 cm and AE = 3 cm. Find EC.", ["{AD|DB} = {AE|EC}", "Name the theorem next to it: BPT."], ["{2|5} = {3|EC}", "Put in the numbers."], ["EC = {15|2} = **7.5 cm**", "Cross multiply."]],
            ["Example", "It also works for the whole side: **{AD|AB} = {AE|AC}**. Turn {AD|DB} = {AE|EC} upside down and add 1 to both sides: {DB|AD} + 1 = {AB|AD}."],
            ["Careful", "{AD|DB} is **part over part**. {AD|AB} is **part over whole**. Never mix them: {AD|DB} = {AE|AC} is wrong."],
            ["Sum", "DE ∥ BC, AD = 6 cm, DB = 4 cm and AE = 9 cm. Find EC in cm.", "6", "{6|4} = {9|EC}", "36 ÷ 6 = 6.", [["13.5", "idea", "That's {6|4} the wrong way round. {6|4} = {9|EC}."], ["7", "idea", "Ratios multiply. Don't add or take away."]]],
            ["Sum", "DE ∥ BC, AD = 3 cm, AB = 7.5 cm and AC = 10 cm. Find AE in cm.", "4", "AB and AC are whole sides: {3|7.5} = {AE|10}", "30 ÷ 7.5 = 4.", [["6", "stop", "That's EC. The question asks for AE."], ["20/3", "idea", "7.5 is the whole side AB, not DB."]]]
        ],
        tell: ["State the Basic Proportionality Theorem.", [
            "**If a line is drawn parallel to one side of a triangle to meet the other two sides in distinct points, those two sides are divided in the same ratio.**",
            "DE ∥ BC gives **{AD|DB} = {AE|EC}**.",
            "It also gives **{AD|AB} = {AE|AC}**.",
            "It's also called the **Thales Theorem**."
        ]]
    },
    {
        title: "Why it's true: the proof with areas",
        see: { kind: 'figure', label: 'Triangle ABC with DE parallel to BC', at: { A: [210, 30], B: [80, 200], C: [340, 200], D: [132, 132], E: [288, 132], M: [230.4, 56.7], N: [189.6, 56.7] }, lines: 'AB BC CA DE BE CD', dashed: 'DM EN', put: { D: [-16, 0], E: [16, 0], M: [16, -4], N: [-16, -4] }, steps: [['The figure', 'DE *BC', 'DE is parallel to BC. We join BE and CD, and draw EN ⊥ AB and DM ⊥ AC.'], ['Heights from E', 'ADE *BDE', 'Seen from E, triangles ADE and BDE both have the height EN. So their areas are in the ratio AD : DB.'], ['Heights from D', 'ADE *DEC', 'Seen from D, triangles ADE and DEC both have the height DM. So their areas are in the ratio AE : EC.'], ['The trick', 'BDE *DEC', 'These two stand on the same base DE, between the same parallels. So they have the same area!']] },
        read: [
            "This proof is asked again and again. It uses one old fact: the area of a triangle is **{1|2} × base × height**.",
            ["Proof", "In triangle ABC, DE ∥ BC. Show that {AD|DB} = {AE|EC}.", ["Join BE and CD. Draw DM ⊥ AC and EN ⊥ AB.", "**Construction.** Without this line you lose a mark."], ["ar(ADE) = {1|2} × AD × EN and ar(BDE) = {1|2} × DB × EN", "Both have the same height, EN."], ["So {ar(ADE)|ar(BDE)} = {AD|DB} … (1)", "{1|2} and EN cancel."], ["ar(ADE) = {1|2} × AE × DM and ar(DEC) = {1|2} × EC × DM", "Now from the other side. The height is DM."], ["So {ar(ADE)|ar(DEC)} = {AE|EC} … (2)", "{1|2} and DM cancel."], ["ar(BDE) = ar(DEC) … (3)", "Same base DE, between the same parallels DE and BC. **Write this reason.**"], ["From (1), (2) and (3): **{AD|DB} = {AE|EC}**", "The left sides are equal, so the right sides are too."]],
            ["Think", "Where did we use that DE is parallel to BC?", "Only in step (3). If DE weren't parallel, B and C wouldn't be equally far from DE, and the two areas wouldn't be equal."],
            ["Order", "Remember it in three moves:", "ADE and BDE share a height: gives AD : DB.", "ADE and DEC share a height: gives AE : EC.", "BDE and DEC are equal, because of the parallels."],
            ["Sum", "ar(ADE) = 12 cm² and AD : DB = 3 : 2. Find ar(BDE) in cm².", "8", "The areas are in the ratio AD : DB.", "12 ÷ 3 × 2 = 8.", [["18", "idea", "BDE is the smaller one: 12 : ? = 3 : 2."]]],
            ["Sum", "In that figure, how big is ar(DEC) in cm²?", "8", "Compare it with BDE.", "Same base DE, same parallels.", [["12", "read", "That's ADE. Compare DEC with BDE."]]]
        ],
        tell: ["Prove the Basic Proportionality Theorem.", [
            "Construction: join **BE and CD**, draw **DM ⊥ AC** and **EN ⊥ AB**.",
            "**{ar(ADE)|ar(BDE)} = {AD|DB}**, same height EN.",
            "**{ar(ADE)|ar(DEC)} = {AE|EC}**, same height DM.",
            "**ar(BDE) = ar(DEC)**: same base DE, between the same parallels.",
            "So **{AD|DB} = {AE|EC}**."
        ]]
    },
    {
        title: "The other way round",
        see: 4,
        read: [
            ["Equation", "If {AD|DB} = {AE|EC}, then DE ∥ BC", "The **converse** of the Basic Proportionality Theorem: a line that divides two sides of a triangle in the same ratio is parallel to the third side."],
            ["Proof", "In triangle ABC, {AD|DB} = {AE|EC}. Show that DE ∥ BC.", ["Suppose DE is **not** parallel to BC. Draw DF ∥ BC, with F on AC.", "Contradiction again, as in chapter 1."], ["Then {AD|DB} = {AF|FC}", "By the theorem we already know."], ["So {AE|EC} = {AF|FC}", "Both are equal to {AD|DB}."], ["{AC|EC} = {AC|FC}", "Add 1 to both sides: {AE|EC} + 1 = {AE + EC|EC}."], ["So EC = FC, and E and F are the **same point**.", "Same top, so the same bottom."], ["So DE is the line parallel to BC.", "**DE ∥ BC.**"]],
            ["Worked", "E and F are on the sides PQ and PR. PE = 3.9, EQ = 3, PF = 3.6, FR = 2.4. Is EF ∥ QR?", ["{PE|EQ} = {3.9|3} = 1.3", "One side."], ["{PF|FR} = {3.6|2.4} = 1.5", "The other side."], ["1.3 ≠ 1.5, so EF is **not** parallel to QR.", "The ratios must be equal."]],
            ["Careful", "If the question gives **whole** sides (PQ and PR), compare {PE|PQ} with {PF|PR}. Or work out EQ and FR first."],
            ["Worked", "In triangle PQR, {PS|SQ} = {PT|TR} and ∠PST = ∠PRQ. Show that the triangle is isosceles.", ["ST ∥ QR", "Converse of BPT, because the ratios are equal."], ["∠PST = ∠PQR", "Corresponding angles."], ["But ∠PST = ∠PRQ, so ∠PQR = ∠PRQ", "That was given."], ["PQ = PR: **isosceles**", "Sides opposite equal angles are equal."]],
            ["Sum", "PE = 4, QE = 4.5, PF = 8 and RF = 9. Is EF parallel to QR? Yes or no", "yes/yeah/it is", "Compare {4|4.5} with {8|9}.", "Both are {8|9}.", [["no", "calc", "{4|4.5} is the same as {8|9}."]]]
        ],
        tell: ["State and prove the converse of the Basic Proportionality Theorem.", [
            "**If a line divides any two sides of a triangle in the same ratio, it's parallel to the third side.**",
            "Proof: suppose not, and draw **DF ∥ BC**.",
            "Then {AE|EC} = {AF|FC}. **Add 1** to both sides: **EC = FC**.",
            "So **E and F are the same point**, and DE ∥ BC.",
            "To test numbers, compare **part : part** on both sides."
        ]]
    },
    {
        title: "Using it: midpoints and trapeziums",
        see: { kind: 'figure', label: 'A trapezium with EF parallel to AB and the diagonal AC', at: { A: [110, 40], B: [290, 40], C: [370, 190], D: [50, 190], E: [82, 110], F: [327.3, 110], G: [231.3, 110] }, lines: 'AB BC CD DA EF', dashed: 'AC', put: { G: [10, -13] }, steps: [['The trapezium', 'AB *EF DC', 'AB, EF and DC are all parallel. We want {AE|ED} = {BF|FC}.'], ['Triangle ADC', 'ADC', 'EG ∥ DC, so {AE|ED} = {AG|GC}.'], ['Triangle CAB', '*ABC', 'GF ∥ AB, so {AG|GC} = {BF|FC}.']] },
        read: [
            ["Proof", "A line through the midpoint of one side of a triangle, parallel to a second side, cuts the third side in half.", ["D is the midpoint of AB and DE ∥ BC.", "That's given."], ["{AD|DB} = {AE|EC}", "BPT."], ["{AD|DB} = 1, because AD = DB", "D is the midpoint."], ["So {AE|EC} = 1 and **AE = EC**", "E is the midpoint of AC."]],
            ["Think", "And the other way: D and E are both midpoints. What about DE?", "{AD|DB} = 1 and {AE|EC} = 1. Equal ratios, so by the **converse**, **DE ∥ BC**."],
            ["Proof", "ABCD is a trapezium with AB ∥ DC. EF ∥ AB, with E on AD and F on BC. Show that {AE|ED} = {BF|FC}.", ["Join AC. It meets EF at G.", "A diagonal makes two triangles."], ["EF ∥ DC", "Both are parallel to AB."], ["In triangle ADC: {AE|ED} = {AG|GC}", "BPT, because EG ∥ DC."], ["In triangle CAB: {AG|GC} = {BF|FC}", "BPT, because GF ∥ AB."], ["So **{AE|ED} = {BF|FC}**", "Both equal {AG|GC}."]],
            ["Example", "The diagonals of a trapezium ABCD (AB ∥ DC) meet at O. Draw a line through O parallel to DC, and the same idea gives **{AO|OC} = {BO|OD}**. The reverse works too: if {AO|OC} = {BO|OD}, the quadrilateral **is** a trapezium."],
            ["Careful", "BPT needs a **triangle**. If the figure has none, draw a **diagonal** or a parallel line to make one."],
            ["Sum", "In trapezium ABCD, AB ∥ DC and the diagonals meet at O. AO = 4, OC = 6 and BO = 5. Find OD.", "7.5", "{4|6} = {5|OD}", "30 ÷ 4 = 7.5.", [["7", "idea", "Ratios multiply. Don't add 2."], ["10/3", "idea", "OC is longer than AO, so OD is longer than BO."]]],
            ["Sum", "D and E are the midpoints of AB and AC, and DE = 4 cm. How long is BC in cm?", "8", "{DE|BC} = {AD|AB}", "AD is half of AB, so DE is half of BC.", [["4", "idea", "DE is half of BC."], ["2", "idea", "BC is the longer one."]]]
        ],
        tell: ["What can you show with BPT and its converse?", [
            "A line through a **midpoint**, parallel to a side, **bisects** the third side.",
            "A line joining **two midpoints** is **parallel** to the third side.",
            "Trapezium with EF ∥ AB: **{AE|ED} = {BF|FC}**. Join a **diagonal** first.",
            "Diagonals of a trapezium: **{AO|OC} = {BO|OD}**, and the converse is true too."
        ]]
    },
    {
        title: "Similar triangles: the order matters",
        see: { kind: 'figure', label: 'Two similar triangles ABC and DEF', at: { A: [80, 90], B: [45, 190], C: [135, 190], D: [290, 40], E: [237.5, 190], F: [372.5, 190] }, lines: 'AB BC CA DE EF FD', put: { A: [0, -14], B: [-10, 14], C: [10, 14], D: [0, -14], E: [-10, 14], F: [10, 14] }, steps: [['The two triangles', 'ABC *DEF', 'A matches D, B matches E and C matches F. So △ABC ~ △DEF.'], ['First pair', 'AB *DE', 'First and second letters: AB goes with DE.'], ['Second pair', 'BC *EF', 'Second and third letters: BC goes with EF.'], ['Third pair', 'CA *FD', 'Third and first letters: CA goes with FD.']] },
        read: [
            "Two triangles are similar if their **corresponding angles are equal** and their **corresponding sides are in the same ratio**.",
            ["Equation", "△ABC ~ △DEF means ∠A = ∠D, ∠B = ∠E, ∠C = ∠F and {AB|DE} = {BC|EF} = {CA|FD}", "Read ~ as **is similar to**."],
            ["Think", "If △ABC ~ △DEF, can you also write △ABC ~ △EDF?", "No. That would say A matches E. The letters must be in **matching order**. But △BAC ~ △EDF is fine: you changed both the same way."],
            "Once the order is right, you can read everything from it without looking at the figure.",
            ["Example", "△PQR ~ △XYZ. Then {PQ|XY} = {QR|YZ} = {PR|XZ}, and ∠Q = ∠Y."],
            ["Words", ["Equiangular triangles", "Triangles whose corresponding angles are equal. **Thales** found that their corresponding sides are then always in the same ratio."]],
            ["Sum", "△ABC ~ △DEF, ∠A = 47° and ∠E = 83°. Find ∠C in degrees.", "50", "∠E = ∠B", "180 − 47 − 83 = 50.", [["83", "read", "∠E matches ∠B, not ∠C."], ["47", "read", "That's ∠A."]]],
            ["Sum", "△ABC ~ △QRP. Which side of the second triangle matches BC? Write its letters", "RP/PR", "BC is the second and third letter.", "Second and third letters: R and P.", [["QR", "read", "That's first and second. It matches AB."], ["PQ", "read", "That matches AC."]]]
        ],
        tell: ["What does △ABC ~ △DEF tell you?", [
            "**∠A = ∠D, ∠B = ∠E, ∠C = ∠F.**",
            "**{AB|DE} = {BC|EF} = {CA|FD}.**",
            "The letters stand in **matching order**, so you may not swap only one side.",
            "**Equiangular** triangles have equal corresponding angles."
        ]]
    },
    {
        title: "AA: two angles are enough",
        see: { kind: 'figure', label: 'Triangle DEF with a copy of ABC cut off at the top', at: { A: [80, 90], B: [45, 190], C: [135, 190], D: [290, 40], E: [237.5, 190], F: [372.5, 190], P: [255, 140], Q: [345, 140] }, lines: 'AB BC CA DE EF FD', dashed: 'PQ', put: { A: [0, -14], B: [-10, 14], C: [10, 14], D: [0, -14], E: [-10, 14], F: [10, 14], P: [-15, 0], Q: [15, 0] }, steps: [['Equal angles', 'ABC *DEF', 'All the angles match. We want the sides to be in the same ratio.'], ['Make a copy', 'ABC *DPQ', 'Cut DP = AB and DQ = AC. Then △ABC ≅ △DPQ by SAS.'], ['The line PQ', 'PQ *EF', '∠P = ∠B = ∠E, so PQ ∥ EF. Now BPT can be used.']] },
        read: [
            "You don't have to check all six things. **Theorem (AAA):** if the corresponding angles of two triangles are equal, their sides are in the same ratio, so the triangles are similar.",
            ["Think", "You know that two angles match. Do you have to check the third?", "No. The three angles always add to **180°**, so the third pair matches by itself. That's why we call it **AA**."],
            ["Proof", "∠A = ∠D, ∠B = ∠E, ∠C = ∠F. Show that the sides are in the same ratio.", ["On DE and DF cut off DP = AB and DQ = AC. Join PQ.", "We put a copy of the small triangle into the big one."], ["△ABC ≅ △DPQ", "SAS: two sides and the angle between them."], ["∠P = ∠B = ∠E, so PQ ∥ EF", "Equal corresponding angles."], ["{DP|PE} = {DQ|QF}, so {DP|DE} = {DQ|DF}", "BPT."], ["{AB|DE} = {AC|DF}, and in the same way {AB|DE} = {BC|EF}", "DP = AB and DQ = AC."], ["So **{AB|DE} = {BC|EF} = {AC|DF}**", "The triangles are similar."]],
            ["Table", ["Where equal angles come from", "Look for"], ["**Alternate angles**", "Parallel lines and a Z"], ["**Corresponding angles**", "Parallel lines and an F"], ["**Vertically opposite**", "Two lines that cross"], ["**Common angle**", "Two triangles that share a corner"], ["**90° each**", "Heights, posts, walls"]],
            ["Worked", "PQ ∥ RS, and PS and QR cross at O. Show that △POQ ~ △SOR.", ["∠P = ∠S", "Alternate angles, PQ ∥ RS."], ["∠Q = ∠R", "Alternate angles too."], ["△POQ ~ △SOR", "**AA**. P matches S, Q matches R, and O matches O."]],
            ["Sum", "△ODC ~ △OBA, ∠BOC = 125° and ∠CDO = 70°, and DOB is a straight line. Find ∠OAB in degrees.", "55", "∠DOC = 180° − 125°. Then find ∠DCO. It equals ∠OAB.", "∠DOC = 55°, so ∠DCO = 180 − 70 − 55 = 55°.", [["70", "read", "That's ∠OBA. D matches B."], ["125", "read", "Take it from 180° first."]]]
        ],
        tell: ["State the AA criterion and say how AAA is proved.", [
            "**AA**: if **two angles** of one triangle equal two angles of another, the triangles are similar.",
            "The third pair matches because angles add to **180°**.",
            "Proof: cut **DP = AB, DQ = AC**. Then **△ABC ≅ △DPQ** (SAS), **PQ ∥ EF**, and **BPT** gives the ratios.",
            "Look for **parallel lines, crossing lines, shared corners and right angles**."
        ]]
    },
    {
        title: "SSS and SAS",
        see: 5,
        read: [
            ["Table", ["Criterion", "You need"], ["**SSS**", "**All three** pairs of sides in the same ratio"], ["**SAS**", "**Two** pairs of sides in the same ratio, and the angle **between** them equal"]],
            ["Do", "Draw SSS", "Draw a triangle with the sides 3, 6 and 8 cm, and one with 4.5, 9 and 12 cm. Measure the angles of both.", "The angles of the two triangles are equal.", "Sides in the same ratio force the angles to be equal."],
            "Both are proved like AAA: **cut** DP = AB and DQ = AC, join PQ, show **PQ ∥ EF** with the converse of BPT, and then **△ABC ≅ △DPQ**.",
            ["Think", "For two polygons you must check angles **and** sides. Why not for triangles?", "In a triangle, one gives you the other: equal angles force equal ratios, and equal ratios force equal angles. Only triangles are that **stiff**."],
            ["Worked", "AB = 3.8, BC = 6, CA = 3√3, and RQ = 7.6, QP = 12, PR = 6√3. ∠A = 80°, ∠B = 60°. Find ∠P.", ["{AB|RQ} = {BC|QP} = {CA|PR} = {1|2}", "Compare the smallest with the smallest, and so on."], ["△ABC ~ △RQP", "SSS. A matches R, B matches Q, C matches P."], ["∠P = ∠C = 180° − 80° − 60° = **40°**", "So P is the partner of C."]],
            ["Worked", "OA × OB = OC × OD, and AB and CD cross at O. Show that ∠A = ∠C.", ["{OA|OC} = {OD|OB}", "Divide both sides by OC × OB."], ["∠AOD = ∠COB", "Vertically opposite."], ["△AOD ~ △COB", "SAS: the angle is **between** the sides."], ["So **∠A = ∠C** and ∠D = ∠B", "Corresponding angles."]],
            ["Careful", "In SAS, the angle must be the one **between** the two sides. Compare sides in order: **shortest with shortest, longest with longest**."],
            ["Check", "Two triangles have the sides 2, 2.5, 3 and 4, 5, 6. Which criterion shows that they're similar?", ["AA", "SAS", "SSS", "They aren't similar"], 2, "{2|4} = {2.5|5} = {3|6} = {1|2}. Three pairs of sides, so SSS."],
            ["Sum", "△ABC has the sides 4, 5, 6. A similar triangle has 6 as its shortest side. How long is its longest side?", "9", "4 became 6.", "6 × 1.5 = 9.", [["8", "idea", "Multiply by 1.5. Don't add 2."], ["7.5", "read", "That's the middle side."]]]
        ],
        tell: ["State the SSS and SAS similarity criteria.", [
            "**SSS**: if the **three sides** of one triangle are proportional to the sides of another, they're similar.",
            "**SAS**: if **one angle** is equal and the sides **including** it are proportional, they're similar.",
            "Proofs use the cut **DP = AB, DQ = AC** and the **converse of BPT**.",
            "For triangles, equal angles and equal ratios **imply each other**."
        ]]
    },
    {
        title: "Shadows and heights",
        see: { kind: 'figure', label: 'A lamp post, a child and the shadow', at: { A: [60, 40], B: [60, 200], C: [273.3, 146.7], D: [273.3, 200], E: [380, 200] }, lines: 'AB BE CD', dashed: 'AE', rights: 'ABE CDE', put: { A: [-14, 0], B: [-6, 16], C: [6, -14], D: [0, 17], E: [12, 14] }, texts: [[38, 120, '4.5 m'], [246, 174, '1.5 m'], [166, 216, '6 m'], [326, 216, 'x']], steps: [['The scene', 'AB *CD', 'A lamp at A, a child CD, and the shadow DE.'], ['Big triangle', 'ABE', 'Lamp, ground, tip of the shadow.'], ['Small triangle', '*CDE', 'Child, shadow, tip. It shares the angle E with the big one.']] },
        read: [
            "The Sun's rays are parallel. So at the same moment, every upright thing and its shadow make **similar** triangles.",
            ["Worked", "A 6 m pole throws a 4 m shadow. At the same time a tower throws a 28 m shadow. How high is the tower?", ["Both stand upright: 90° each.", "First pair of angles."], ["The Sun has the same height for both.", "Second pair. So **AA**."], ["{h|6} = {28|4}", "Height with height, shadow with shadow."], ["h = **42 m**", "6 × 7."]],
            ["Worked", "A child 1.5 m tall walks away from a 4.5 m lamp post at 1.5 m/s. How long is the shadow after 4 seconds?", ["Distance from the post: 1.5 × 4 = 6 m", "First find BD."], ["Let the shadow DE be x. Then BE = 6 + x", "The big triangle reaches to the **tip** of the shadow."], ["△ABE ~ △CDE", "∠B = ∠D = 90° and ∠E is common: AA."], ["{6 + x|x} = {4.5|1.5} = 3", "Base with base, height with height."], ["6 + x = 3x, so x = **3 m**", "Done."]],
            ["Careful", "Use **one unit**. 90 cm is **0.9 m**. And the base of the big triangle is distance **+ shadow**."],
            ["Think", "Will the child's shadow get longer or shorter as they walk on?", "**Longer.** x is always half of the distance here: 6 m gives 3 m, 8 m gives 4 m."],
            ["Sum", "A 1.8 m person throws a 1.2 m shadow. A tree's shadow is 8 m at the same time. How high is the tree, in m?", "12", "{h|1.8} = {8|1.2}", "1.8 × 8 ÷ 1.2 = 12.", [["5.33", "idea", "The person is taller than their shadow, so the tree is too."], ["8.6", "idea", "Use the ratio. Don't add 0.6."]]],
            ["Sum", "A girl 1.2 m tall stands 4 m from a 3.6 m lamp post. How long is her shadow, in m?", "2", "{4 + x|x} = 3", "4 = 2x.", [["4/3", "idea", "The big base is 4 + x, not 4."], ["6", "read", "That's the distance from the post to the tip."]]]
        ],
        tell: ["How do you find heights with shadows?", [
            "Two right triangles: **90°** each, and the **same Sun angle** (or a **common** angle). So **AA**.",
            "**{height|height} = {shadow|shadow}** at the same time.",
            "With a **lamp post**: the big base is **distance + shadow**.",
            "Change everything to **one unit** first."
        ]]
    },
    {
        title: "Two triangles hiding in one figure",
        see: { kind: 'figure', label: 'Triangle ABC with the altitudes AD and CE meeting at P', at: { A: [180, 30], B: [70, 200], C: [350, 200], D: [180, 200], E: [152.6, 72.3], P: [180, 90] }, lines: 'AB BC CA AD CE', rights: 'ADC AEC', put: { E: [-15, -4], P: [14, 2], D: [0, 17] }, steps: [['The altitudes', 'AD *CE', 'AD ⊥ BC and CE ⊥ AB. They meet at P.'], ['First pair', 'AEP *CDP', '90° each, and vertically opposite angles at P. So △AEP ~ △CDP.'], ['Second pair', 'ABD', '△ABD ~ △CBE: 90° each, and they share the angle B.'], ['Its partner', '*CBE', 'The other triangle with the corner B.']] },
        read: [
            "In many questions the two triangles **overlap**. Draw them apart, and mark what's equal.",
            ["Worked", "D is on BC and ∠ADC = ∠BAC. Show that CA² = CB × CD.", ["Look at △ADC and △BAC.", "They share the corner C."], ["∠ADC = ∠BAC (given) and ∠C is common.", "Two angles."], ["△ADC ~ △BAC", "AA. A matches B, D matches A, C matches C."], ["{CA|CB} = {CD|CA}", "Third letter with first, third with second."], ["So **CA² = CB × CD**", "Cross multiply."]],
            ["Think", "How do you know which triangles to pick?", "Read what you have to **prove**. CA² = CB × CD needs {CA|CB} = {CD|CA}. So you want a triangle with CA and CD, and one with CB and CA."],
            ["Worked", "E is on AD extended beyond D in parallelogram ABCD, and BE meets CD at F. Show that △ABE ~ △CFB.", ["∠A = ∠C", "Opposite angles of a parallelogram."], ["∠AEB = ∠CBF", "Alternate angles, AE ∥ BC."], ["**△ABE ~ △CFB**", "AA. A–C, B–F, E–B."]],
            ["Worked", "△ABE ≅ △ACD, with D on AB and E on AC. Show that △ADE ~ △ABC.", ["AB = AC and AE = AD", "Congruent parts."], ["{AD|AB} = {AE|AC}", "Divide one by the other."], ["∠A is common, so **△ADE ~ △ABC**", "SAS."]],
            ["Sum", "In △ABC, D is on BC with ∠ADC = ∠BAC. CB = 12 and CD = 3. Find CA.", "6", "CA² = CB × CD", "CA² = 36.", [["36", "stop", "That's CA². Take the root."], ["18", "idea", "The square root isn't half."], ["7.5", "idea", "Multiply 12 and 3, then take the root."]]]
        ],
        tell: ["How do you find and use similar triangles in a bigger figure?", [
            "Start from what you have to **prove**: the sides tell you which triangles.",
            "**Common angle**, **vertically opposite**, **90°** or **parallel lines** give AA.",
            "Write the similarity in the **right order**, then read off the ratio.",
            "**Cross multiply** to get products like **CA² = CB × CD**."
        ]]
    },
    {
        title: "Medians, bisectors and RHS",
        see: { kind: 'figure', label: 'Two similar triangles with their medians', at: { A: [45, 190], B: [145, 190], C: [75, 90], M: [95, 190], P: [220, 190], Q: [380, 190], R: [268, 30], N: [300, 190] }, lines: 'AB BC CA CM PQ QR RP RN', put: { A: [-10, 14], B: [10, 14], C: [0, -14], M: [0, 17], P: [-10, 14], Q: [10, 14], R: [0, -14], N: [0, 17] }, steps: [['Similar triangles', 'ABC *PQR', '△ABC ~ △PQR. CM and RN are medians, so M and N are midpoints.'], ['The left halves', 'AMC *PNR', '△AMC ~ △PNR by SAS: ∠A = ∠P, and {AM|PN} = {AC|PR}.'], ['The medians', 'CM *RN', 'So {CM|RN} = {AB|PQ}. Medians grow like the sides.']] },
        read: [
            ["Proof", "△ABC ~ △PQR, and CM and RN are medians. Show that {CM|RN} = {AB|PQ}.", ["{AB|PQ} = {CA|RP} and ∠A = ∠P", "The triangles are similar."], ["AB = 2AM and PQ = 2PN", "M and N are midpoints."], ["{2AM|2PN} = {CA|RP}, so {AM|PN} = {CA|RP}", "The 2s cancel."], ["△AMC ~ △PNR", "SAS: ∠A = ∠P lies **between** those sides."], ["{CM|RN} = {CA|RP} = **{AB|PQ}**", "Done."]],
            "So in similar triangles **everything** grows with the same scale factor: sides, **medians**, **heights**, **angle bisectors** and the **perimeter**.",
            ["Example", "With angle bisectors CD and GH it's even shorter: half of equal angles are equal, so △DCA ~ △HGF by **AA**."],
            ["Think", "Now backwards: two sides and the median of one triangle are proportional to those of another. Are the triangles similar?", "**Yes.** Median to side BC: compare the halves. {AB|PQ} = {BD|QM} = {AD|PM} gives SSS for the halves, so ∠B = ∠Q, and then SAS for the whole triangles."],
            ["Words", ["RHS similarity", "In two **right** triangles, if the **hypotenuse and one side** are proportional, the triangles are similar. The book adds it as a note."]],
            ["Sum", "△ABC ~ △PQR, AB = 6 and PQ = 9. The median from C is 4. How long is the matching median from R?", "6", "Medians grow like the sides.", "4 × {9|6} = 6.", [["7", "idea", "Multiply by 1.5. Don't add 3."], ["8/3", "idea", "△PQR is the bigger one."]]],
            ["Sum", "Two similar triangles have perimeters of 30 cm and 20 cm. One side of the first is 9 cm. How long is the matching side of the second, in cm?", "6", "The perimeters are in the same ratio as the sides.", "9 × {20|30} = 6.", [["13.5", "idea", "The second triangle is smaller."], ["−1", "idea", "Use the ratio, not the difference."]]]
        ],
        tell: ["What else is in the same ratio in similar triangles?", [
            "**Medians, heights, angle bisectors and perimeters** are in the ratio of the sides.",
            "Proof for medians: **AB = 2AM, PQ = 2PN**, then **SAS** for △AMC ~ △PNR.",
            "Proof for bisectors: **AA**, because halves of equal angles are equal.",
            "**RHS similarity**: right triangles with the hypotenuse and one side in proportion."
        ]]
    }
]);
