// Learn deeply, Maths chapter 10: Circles. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '10', [
    {
        title: "A line meets a circle",
        see: { kind: 'figure', label: 'Three lines and a circle', at: { O: [210, 115], P: [60, 22], Q: [360, 22], C: [60, 95], D: [360, 95], X: [60, 180], Y: [360, 180], A: [148.2, 95], B: [271.8, 95], T: [210, 180] }, circles: [['O', 65]], lines: 'PQ CD XY', put: { O: [0, 16], A: [-10, -13], B: [10, -13], T: [0, 17], P: [-13, 0], Q: [13, 0], C: [-13, 0], D: [13, 0], X: [-13, 0], Y: [13, 0] }, steps: [['No point', 'PQ', 'PQ misses the circle. It\'s a non-intersecting line.'], ['Two points', '*CD', 'CD cuts the circle at A and B. It\'s a secant.'], ['One point', 'XY', 'XY touches the circle at T only. It\'s a tangent.']] },
        read: [
            "A **circle** is all the points that are equally far from one fixed point. The fixed point is the **centre**, the distance is the **radius**.",
            ["Think", "Draw a circle and throw a straw on it. In how many points can they meet?", "**None, two or one.** There's no fourth possibility."],
            ["Table", ["Common points", "The line is called"], ["**0**", "**Non-intersecting** line"], ["**2**", "**Secant**"], ["**1**", "**Tangent**"]],
            ["Words", ["Point of contact", "The one point where the tangent touches the circle"], ["Chord", "The piece of a secant that lies inside the circle"]],
            ["Example", "The rope on each side of a well's **pulley** is a tangent to the wheel. So is the **road** under a bicycle wheel."],
            ["Sum", "How many points does a secant share with the circle?", "2", "It cuts through.", "In and out again.", [["1", "idea", "That's a tangent."]]],
            ["Sum", "What is the one common point of a tangent and a circle called?", "point of contact/the point of contact/contact point/point of tangency", "The line touches there. Touching is also called contact.", "It's the point of contact.", [["centre", "read", "The tangent never goes through the centre."]]]
        ],
        tell: ["What are the three positions of a line and a circle?", [
            "**Non-intersecting** line: **no** common point.",
            "**Secant**: **two** common points.",
            "**Tangent**: exactly **one** common point, the **point of contact**.",
            "There is **no other** possibility."
        ]]
    },
    {
        title: "How a secant becomes a tangent",
        see: { kind: 'figure', label: 'Lines through P, turning into a tangent', at: { O: [190, 115], P: [190, 190], Q: [263.3, 99.4], R: [246.3, 165.1], U: [120, 190], V: [330, 190] }, circles: [['O', 75]], lines: 'UV', dashed: 'PQ PR', put: { O: [0, -14], P: [0, 17], Q: [14, -4], R: [15, 2], U: [-12, 0], V: [13, 0] }, steps: [['A secant', 'PQ', 'The line through P cuts the circle again at Q.'], ['Turn it', 'PR', 'Turn the line around P. The second point comes closer to P.'], ['Now it touches', '*UV', 'The second point has reached P. Only one point is left: a tangent.']] },
        read: [
            ["Do", "Turn a wire", "Bend a wire into a circle. Pin a straight wire to it at a point P so that it can turn. Turn it slowly.", "It always cuts the circle at P and at one more point. The second point creeps towards P, and in exactly **one** position it's gone.", "There is **only one tangent** at each point of a circle."],
            ["Equation", "A tangent is a secant whose two points have become one", "The book says: the two ends of its chord **coincide**."],
            ["Do", "Slide a line", "Draw a circle and a secant. Draw more lines **parallel** to it, on both sides.", "The chords get shorter and shorter, and on each side there's a place where the chord has length 0.", "So there are **exactly two** tangents parallel to a given secant, one on each side."],
            ["Think", "How many tangents does a circle have altogether?", "**Infinitely many**: one at every point of the circle. But only **two** that are parallel to each other."],
            ["Words", ["Tangent", "From the Latin **tangere**, to touch. The Danish mathematician Thomas Fincke brought in the word in 1583."]],
            ["Sum", "How many tangents can you draw at one point of a circle?", "1", "Think of the wire.", "One and only one.", [["2", "idea", "That's from a point outside the circle."]]],
            ["Sum", "At most how many tangents of a circle can be parallel to each other?", "2", "One on each side.", "They're at the two ends of a diameter.", [["1", "idea", "There's one on the other side too."]]]
        ],
        tell: ["How is a tangent related to a secant?", [
            "A tangent is a **special secant**: the two end points of its chord **coincide**.",
            "At each point there is **one and only one** tangent.",
            "A circle has **infinitely many** tangents.",
            "At most **two** tangents are **parallel** to a given line.",
            "Tangent comes from **tangere**, to touch."
        ]]
    },
    {
        title: "The tangent is perpendicular to the radius",
        see: { kind: 'figure', label: 'The tangent XY at P and the radius OP', at: { O: [200, 85], P: [200, 160], Q: [300, 160], X: [70, 160], Y: [370, 160] }, circles: [['O', 75]], lines: 'XY OP', dashed: 'OQ', rights: 'OPY', put: { O: [0, -14], P: [0, 18], Q: [0, 18], X: [-12, 0], Y: [12, 0] }, steps: [['The radius', 'OP', 'P is the point of contact. OP is a radius.'], ['Any other point', '*OQ', 'Q is another point on the tangent. It lies outside the circle, so OQ is longer than OP.'], ['The right angle', 'OP *XY', 'OP is the shortest way from O to the line. So it\'s perpendicular.']] },
        read: [
            "Look at a bicycle wheel. The spoke that points to the ground stands **straight up** on the road, in every position.",
            ["Equation", "The tangent at any point of a circle is perpendicular to the radius through the point of contact", "**Theorem 1.** Almost every question in this chapter starts with it."],
            ["Proof", "XY touches the circle with centre O at P. Show that OP ⊥ XY.", ["Take any other point Q on XY, and join OQ.", "Construction."], ["Q lies **outside** the circle.", "If it were inside, XY would cut the circle twice and wouldn't be a tangent."], ["So OQ > OP.", "OP is a radius, and OQ goes further."], ["This is true for **every** point on XY except P.", "Q was any point."], ["OP is the **shortest** distance from O to XY.", "The shortest way to a line is the perpendicular one."], ["So **OP ⊥ XY**.", "Done."]],
            ["Words", ["Normal", "The line through the radius at the point of contact. It's perpendicular to the tangent."]],
            ["Example", "It works backwards too: the perpendicular to a tangent **at the point of contact** passes through the **centre**."],
            ["Think", "Why is that?", "The radius is already perpendicular to the tangent at P. And at one point of a line there's only **one** perpendicular. So they're the same line."],
            ["Sum", "PT is a tangent at T and O is the centre. ∠TPO = 35°. Find ∠TOP in degrees.", "55", "∠OTP = 90°", "180 − 90 − 35 = 55.", [["35", "idea", "The right angle is at T. Add the angles up to 180°."], ["145", "stop", "Take away the 90° as well."]]]
        ],
        tell: ["State and prove the theorem about the tangent and the radius.", [
            "**The tangent at any point of a circle is perpendicular to the radius through the point of contact.**",
            "Take any other point **Q** on the tangent. It's **outside** the circle.",
            "So **OQ > OP** for every such Q.",
            "**OP is the shortest distance** from O to the line, so **OP ⊥ XY**."
        ]]
    },
    {
        title: "Tangent, radius and Pythagoras",
        see: 2,
        read: [
            "From a point P outside, the **tangent**, the **radius** and the line to the **centre** make a right triangle. The right angle is at the point of contact.",
            ["Equation", "OP² = r² + PT²", "OP is the **hypotenuse**: the distance from the centre."],
            ["Worked", "A point is 25 cm from the centre, and the tangent from it is 24 cm long. Find the radius.", ["r² = 25² − 24²", "The distance from the centre is the longest side."], ["= 625 − 576 = 49", "Or (25 − 24)(25 + 24) = 49."], ["r = **7 cm**", "Done."]],
            ["Worked", "The radius is 5 cm and OQ = 12 cm, where Q is on the tangent at P. Find PQ.", ["PQ² = 144 − 25 = 119", "OQ is the hypotenuse, **not** a short side."], ["PQ = **√(119) cm**", "119 isn't a perfect square. Leave it."]],
            ["Careful", "Seeing 5 and 12, many people write 13. That would be true only if 12 were the **tangent**. Mark the right angle first."],
            ["Think", "Which side of this triangle is always the longest?", "**OP**, because it faces the right angle at the point of contact."],
            ["Sum", "A point is 5 cm from the centre and its tangent is 4 cm long. Find the radius in cm.", "3", "r² = 25 − 16", "√9.", [["√(41)", "idea", "5 is the hypotenuse, so take away."], ["9", "stop", "Take the root."], ["1", "idea", "Square them first."]]],
            ["Sum", "The radius is 8 cm and the tangent from P is 15 cm. How far is P from the centre, in cm?", "17", "OP² = 64 + 225", "√(289).", [["23", "idea", "Square them first."], ["√(161)", "idea", "15 is the tangent, not the hypotenuse. Add."]]]
        ],
        tell: ["How do you find lengths with a tangent?", [
            "Join the centre to the **point of contact**: there's the **90°**.",
            "**OP² = r² + PT²**, with OP as the hypotenuse.",
            "Looking for r or the tangent: **subtract**. Looking for OP: **add**."
        ]]
    },
    {
        title: "How many tangents from a point?",
        see: { kind: 'figure', label: 'Points inside, on and outside a circle', at: { O: [150, 115], A: [130, 90], B: [150, 185], P: [360, 115], S: [173.3, 49], T: [173.3, 181], U: [70, 185], V: [250, 185] }, circles: [['O', 70]], lines: '', dashed: '', put: { O: [14, 4], A: [-12, -6], B: [0, 17], P: [14, 0], S: [4, -14], T: [10, 14], U: [-12, 0], V: [12, 0] }, steps: [['Inside', '', 'A is inside. Every line through A cuts the circle twice. So there are 0 tangents.'], ['On the circle', 'UV', 'B is on the circle. There is exactly 1 tangent.'], ['Outside', '*PS *PT', 'P is outside. There are exactly 2 tangents, PS and PT.']] },
        read: [
            ["Table", ["The point is", "Tangents"], ["**Inside** the circle", "**0**"], ["**On** the circle", "**1**"], ["**Outside** the circle", "**2**"]],
            ["Think", "Why can't there be a tangent through a point inside?", "A line that is inside the circle has to come **in** and go **out**. That's two points, so it's always a secant."],
            ["Words", ["Length of the tangent", "The piece from the outside point to the **point of contact**. Not the whole line, because a line has no length."]],
            ["Do", "Measure them", "Draw a circle and a point P outside. Draw both tangents and measure from P to the two points of contact.", "The two lengths are the same.", "That's the next theorem."],
            ["Check", "A point is 4 cm from the centre of a circle with radius 4 cm. How many tangents can be drawn through it?", ["0", "1", "2", "Infinitely many"], 1, "4 cm is exactly the radius, so the point is on the circle."],
            ["Sum", "A point is 9 cm from the centre of a circle with diameter 10 cm. How many tangents can be drawn from it?", "2", "Is it inside or outside? The radius is 5 cm.", "9 > 5, so it's outside.", [["0", "read", "10 is the diameter. The radius is 5."], ["1", "idea", "That's for a point on the circle."]]]
        ],
        tell: ["How many tangents are there from a point to a circle?", [
            "From **inside: none**. From a point **on** the circle: **one**. From **outside: two**.",
            "The **length of the tangent** is from the outside point to the **point of contact**.",
            "From outside, the two lengths are **equal**."
        ]]
    },
    {
        title: "Two tangents from a point are equal",
        see: { kind: 'figure', label: 'Tangents PQ and PR from a point P', at: { O: [130, 115], P: [345, 115], Q: [152.8, 48.8], R: [152.8, 181.2] }, circles: [['O', 70]], lines: 'PQ PR', dashed: 'OQ OR OP', rights: 'OQP ORP', put: { O: [-14, 0], P: [14, 0], Q: [4, -14], R: [4, 15] }, steps: [['What we want', 'PQ *PR', 'The two tangents from P. Are they equal?'], ['Two triangles', 'OQP *ORP', 'Right angles at Q and R, OQ = OR, and OP belongs to both.'], ['The middle line', 'OP', 'The triangles are congruent, so OP also cuts the angles at P and at O in half.']] },
        read: [
            ["Equation", "The lengths of tangents drawn from an external point to a circle are equal", "**Theorem 2.** PQ = PR."],
            ["Proof", "PQ and PR are tangents from P to a circle with centre O. Show that PQ = PR.", ["Join OP, OQ and OR.", "Construction."], ["∠OQP = ∠ORP = 90°", "Tangent ⊥ radius."], ["OQ = OR", "Radii of the same circle."], ["OP = OP", "Common."], ["△OQP ≅ △ORP", "**RHS**."], ["So **PQ = PR**", "CPCT: corresponding parts of congruent triangles."]],
            ["Example", "Or with Pythagoras: PQ² = OP² − OQ² = OP² − OR² = PR². So PQ = PR."],
            ["Think", "What else do the congruent triangles tell you?", "∠OPQ = ∠OPR. So **OP bisects the angle** between the tangents. The centre lies on that bisector. And ∠POQ = ∠POR as well."],
            ["Careful", "The right angle is at **Q**, not at O. Write the reason **RHS**, not SAS."],
            ["Sum", "PA and PB are tangents from P. PA = 3x − 1 and PB = x + 7. How long is PA?", "11", "PA = PB", "2x = 8, so x = 4 and PA = 11.", [["4", "stop", "That's x. Put it into 3x − 1."]]],
            ["Sum", "PA and PB are tangents with ∠APB = 50°. Find ∠APO in degrees.", "25", "OP bisects the angle.", "Half of 50°.", [["50", "stop", "OP cuts it in half."], ["65", "read", "That's ∠POA."]]]
        ],
        tell: ["State and prove the theorem about two tangents from a point.", [
            "**The lengths of tangents from an external point to a circle are equal.**",
            "**∠OQP = ∠ORP = 90°** (tangent ⊥ radius), **OQ = OR** (radii), **OP = OP**.",
            "So **△OQP ≅ △ORP by RHS**, and **PQ = PR** (CPCT).",
            "**OP bisects** the angle between the tangents."
        ]]
    },
    {
        title: "Angles between the tangents",
        see: 4,
        read: [
            "The two tangents and the two radii make a **quadrilateral** OAPB. Two of its angles are 90°.",
            ["Equation", "∠APB + ∠AOB = 180°", "The angle between the tangents and the angle between the radii are **supplementary**."],
            ["Proof", "Show it.", ["∠OAP = ∠OBP = 90°", "Tangent ⊥ radius."], ["∠OAP + ∠APB + ∠PBO + ∠BOA = 360°", "Angles of a quadrilateral."], ["∠APB + ∠AOB = 360° − 180° = **180°**", "Done."]],
            ["Proof", "TP and TQ are tangents. Show that ∠PTQ = 2∠OPQ.", ["Let ∠PTQ = θ. TP = TQ", "Two tangents from T."], ["∠TPQ = ∠TQP = {180° − θ|2} = 90° − {θ|2}", "An isosceles triangle."], ["∠OPT = 90°", "Tangent ⊥ radius."], ["∠OPQ = 90° − (90° − {θ|2}) = {θ|2}", "Take away the part inside the triangle."], ["So **∠PTQ = 2∠OPQ**", "Double it."]],
            ["Worked", "PA and PB are tangents and the angle between them is 80°. Find ∠POA.", ["∠AOB = 180° − 80° = 100°", "Supplementary."], ["∠POA = **50°**", "OP cuts it in half. Or: 180 − 90 − 40."]],
            ["Think", "The angle between the tangents is 60°. What kind of triangle is PAB?", "PA = PB, so the other two angles are equal: 60° each. It's **equilateral**."],
            ["Sum", "TP and TQ are tangents and ∠POQ = 110°. Find ∠PTQ in degrees.", "70", "They add to 180°.", "180 − 110.", [["110", "idea", "They're supplementary, not equal."], ["55", "idea", "Take it from 180°."], ["250", "idea", "They add to 180°, because two right angles are gone."]]],
            ["Sum", "TP and TQ are tangents and ∠PTQ = 70°. Find ∠OPQ in degrees.", "35", "∠PTQ = 2∠OPQ", "70 ÷ 2.", [["140", "idea", "∠OPQ is the half."], ["55", "read", "That's ∠TPQ."]]]
        ],
        tell: ["What do you know about the angles of two tangents?", [
            "**∠APB + ∠AOB = 180°**, because OAPB has two right angles.",
            "**OP** cuts both angles in half.",
            "**∠PTQ = 2∠OPQ.**",
            "PA = PB makes △PAB **isosceles**. With 60° it's **equilateral**."
        ]]
    },
    {
        title: "Two circles with one centre",
        see: { kind: 'figure', label: 'A chord of the big circle touches the small one', at: { O: [210, 115], A: [134, 172], B: [286, 172], P: [210, 172] }, circles: [['O', 95], ['O', 57]], lines: 'AB OP', dashed: 'OA', rights: 'OPB', put: { O: [12, -8], A: [-12, 8], B: [12, 8], P: [0, 15] }, steps: [['The chord', 'AB', 'AB is a chord of the big circle and a tangent to the small one.'], ['The right angle', '*OP', 'OP is a radius of the small circle, so OP ⊥ AB.'], ['The triangle', 'OPA', 'OA is the big radius. Pythagoras gives AP, and AB is twice that.']] },
        read: [
            ["Words", ["Concentric circles", "Circles with the **same centre**, like the rings on a target"]],
            ["Proof", "A chord AB of the bigger circle touches the smaller one at P. Show that AP = PB.", ["Join OP.", "P is the point of contact."], ["OP ⊥ AB", "For the **small** circle: AB is a tangent, OP a radius."], ["AB is a **chord** of the big circle.", "Now look at the big one."], ["The perpendicular from the centre **bisects** a chord.", "From Class 9."], ["So **AP = PB**", "Done."]],
            ["Worked", "The radii are 5 cm and 3 cm. How long is that chord?", ["OA = 5 and OP = 3", "Big radius, small radius."], ["AP² = 25 − 9 = 16, so AP = 4", "Right angle at P."], ["AB = 2 × 4 = **8 cm**", "Don't forget to double it."]],
            ["Think", "What does AB do in the two circles?", "In the big one it's a **chord**, in the small one a **tangent**. You need both facts."],
            ["Worked", "PQ is an 8 cm chord of a circle with radius 5 cm. The tangents at P and Q meet at T. Find TP.", ["OT meets PQ at R. PR = 4 and OR = √(25 − 16) = 3", "OT is the perpendicular bisector of PQ."], ["∠RPO = ∠PTR", "Both make 90° with ∠TPR."], ["△TRP ~ △PRO", "**AA**."], ["{TP|PO} = {RP|RO}, so {TP|5} = {4|3}", "Matching sides."], ["TP = **{20|3} cm**", "About 6.7 cm."]],
            ["Sum", "Two concentric circles have radii of 13 cm and 5 cm. How long is a chord of the big one that touches the small one, in cm?", "24", "Half of it is √(169 − 25).", "2 × 12.", [["12", "stop", "That's half of the chord."], ["18", "idea", "Use Pythagoras."]]],
            ["Sum", "A 16 cm chord of a big circle touches a small concentric circle of radius 6 cm. Find the big radius in cm.", "10", "Half the chord is 8.", "√(64 + 36).", [["√(292)", "idea", "Use half of the chord: 8."], ["14", "idea", "Square them first."]]]
        ],
        tell: ["What happens when a chord of the big circle touches the small one?", [
            "**Concentric** circles have the **same centre**.",
            "**OP ⊥ AB** (tangent ⊥ radius), and the perpendicular from the centre **bisects** the chord. So **AP = PB**.",
            "**AB = 2√(R² − r²)**.",
            "Chord PQ with tangents meeting at T: **△TRP ~ △PRO**."
        ]]
    },
    {
        title: "Figures drawn around a circle",
        see: { kind: 'figure', label: 'A quadrilateral ABCD around a circle', at: { A: [142.1, 34], B: [306.5, 34], C: [275.7, 208.8], D: [116.2, 180.7], P: [210, 34], Q: [289.8, 129.1], R: [195.9, 194.8], S: [130.2, 100.9], O: [210, 115] }, circles: [['O', 81]], lines: 'AB BC CD DA', put: { P: [0, -14], Q: [15, 2], R: [-3, 17], S: [-15, 0] }, steps: [['From A', 'AP *AS', 'Two tangents from A: AP = AS.'], ['From B', 'BP *BQ', 'BP = BQ.'], ['From C', 'CR *CQ', 'CR = CQ.'], ['From D', 'DR *DS', 'DR = DS. Now add all four.']] },
        read: [
            "A figure **circumscribes** a circle if every side touches it. Then each corner sends out **two equal tangents**.",
            ["Proof", "ABCD circumscribes a circle. Show that AB + CD = AD + BC.", ["AP = AS, BP = BQ, CR = CQ, DR = DS", "Tangents from A, B, C and D."], ["AP + BP + CR + DR = AS + BQ + CQ + DS", "Add them all."], ["(AP + BP) + (CR + DR) = (AS + DS) + (BQ + CQ)", "Sort them into sides."], ["**AB + CD = AD + BC**", "Done."]],
            ["Proof", "A parallelogram that circumscribes a circle is a rhombus.", ["AB + CD = AD + BC", "What we just proved."], ["AB = CD and AD = BC", "Opposite sides of a parallelogram."], ["2AB = 2AD, so AB = AD", "Put them in."], ["Neighbouring sides are equal, so it's a **rhombus**", "Done."]],
            ["Worked", "△ABC circumscribes a circle of radius 4 cm. It touches BC at D, with BD = 8 cm and DC = 6 cm. Find AB and AC.", ["BF = 8, CE = 6, AE = AF = x", "Equal tangents from each corner."], ["Sides: 14, 6 + x, 8 + x. So s = 14 + x", "Half the perimeter."], ["Area = √(s(s − a)(s − b)(s − c)) = √((14 + x) × x × 8 × 6)", "Heron's formula."], ["Area = {1|2} × 4 × (14 + 6 + x + 8 + x) = 4(14 + x)", "Three small triangles with the height 4."], ["48x(14 + x) = 16(14 + x)², so 48x = 16(14 + x)", "Square both and cancel."], ["x = 7, so **AB = 15 cm** and **AC = 13 cm**", "8 + 7 and 6 + 7."]],
            ["Think", "Why is the area of a triangle {1|2} × r × perimeter?", "Join the centre to the corners. You get three triangles. Each has a **side** as its base and the **radius** as its height."],
            ["Sum", "ABCD circumscribes a circle. AB = 6, BC = 7 and CD = 4. Find AD.", "3", "AB + CD = AD + BC", "10 − 7.", [["9", "sign", "6 + 4 = AD + 7."], ["5", "idea", "Opposite sides go together: AB with CD."]]],
            ["Sum", "△ABC circumscribes a circle that touches AB at 5 cm from A, BC at 4 cm from B and CA at 3 cm from C. Find the perimeter in cm.", "24", "Each length comes twice.", "2 × (5 + 4 + 3).", [["12", "stop", "Every tangent has an equal partner."]]]
        ],
        tell: ["What is true for a quadrilateral, a parallelogram and a triangle around a circle?", [
            "From each corner the **two tangents are equal**.",
            "Quadrilateral: **AB + CD = AD + BC**.",
            "**Parallelogram** around a circle: it's a **rhombus**.",
            "Triangle: **area = {1|2} × r × perimeter**. Compare it with **Heron's formula**."
        ]]
    },
    {
        title: "Parallel tangents, and more to prove",
        see: { kind: 'figure', label: 'Two parallel tangents and a third one', at: { O: [190, 115], X: [60, 35], Y: [360, 35], M: [60, 195], N: [380, 195], P: [190, 35], Q: [190, 195], C: [265.2, 87.6], A: [246, 35], B: [304.3, 195] }, circles: [['O', 80]], lines: 'XY MN AB PQ', dashed: 'OA OB OC', put: { O: [-14, 0], X: [-12, 0], Y: [12, 0], M: [-13, 0], N: [13, 0], P: [0, -14], Q: [0, 17], C: [15, 2], A: [4, -14], B: [4, 17] }, steps: [['The tangents', 'XY *MN', 'XY and MN are parallel. PQ is a diameter.'], ['At the top', 'OPA *OCA', 'These triangles are congruent, so OA cuts ∠POC in half.'], ['At the bottom', 'OQB *OCB', 'These too, so OB cuts ∠QOC in half.'], ['Together', 'OA *OB', 'Half of 180° is 90°. So ∠AOB = 90°.']] },
        read: [
            ["Proof", "The tangents at the ends of a diameter are parallel.", ["PQ is a diameter, with tangents at P and Q.", "Given."], ["Each tangent makes 90° with PQ", "Tangent ⊥ radius, twice."], ["The alternate angles are equal", "90° and 90°."], ["So the tangents are **parallel**", "Done."]],
            ["Proof", "XY and MN are parallel tangents. A third tangent, at C, meets them at A and B. Show that ∠AOB = 90°.", ["△OPA ≅ △OCA", "OP = OC, PA = CA, OA common: SSS."], ["∠POA = ∠COA", "CPCT."], ["In the same way, ∠QOB = ∠COB", "At the other tangent."], ["2∠COA + 2∠COB = 180°", "POQ is a **straight line**."], ["So ∠AOB = **90°**", "Halve it."]],
            ["Proof", "ABCD circumscribes a circle. Show that opposite sides make supplementary angles at the centre.", ["Join O to the corners and to the points of contact: 8 small triangles.", "Two at each corner."], ["The two at each corner are congruent, so the 8 angles at O are a, a, b, b, c, c, d, d", "Equal pairs."], ["2(a + b + c + d) = 360°, so a + b + c + d = 180°", "All the way round O."], ["**∠AOB + ∠COD = 180°**", "∠AOB = a + b and ∠COD = c + d."]],
            ["Order", "When you're stuck in this chapter:", "Join the **centre** to every **point of contact**: 90°.", "Mark **equal tangents** from each outside point.", "Join the centre to the **outside point**: it halves the angles.", "Look for **congruent** or **similar** triangles."],
            ["Think", "How far apart are two parallel tangents of a circle with radius r?", "They're at the ends of a diameter, so **2r**."],
            ["Sum", "Two parallel tangents are 14 cm apart. What is the radius, in cm?", "7", "The distance is the diameter.", "14 ÷ 2.", [["14", "stop", "That's the diameter."], ["28", "idea", "Halve it."]]],
            ["Sum", "ABCD circumscribes a circle with centre O. ∠AOB = 115°. Find ∠COD in degrees.", "65", "Opposite sides: supplementary.", "180 − 115.", [["115", "idea", "They add to 180°. They aren't equal."], ["245", "idea", "They add to 180°, not 360°."]]]
        ],
        tell: ["What can you prove about parallel tangents and figures around a circle?", [
            "Tangents at the **ends of a diameter** are **parallel**, and **2r** apart.",
            "A third tangent between them makes **∠AOB = 90°** at the centre.",
            "Opposite sides of a quadrilateral around a circle make **supplementary** angles at the centre.",
            "Always join the **centre** to the **points of contact** first."
        ]]
    }
]);
