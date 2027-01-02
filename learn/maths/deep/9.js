// Learn deeply, Maths chapter 9: Some Applications of Trigonometry. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '9', [
    {
        title: "Looking up, looking down",
        see: { kind: 'figure', label: 'An eye, the horizontal line, and two lines of sight', at: { O: [70, 115], H: [350, 115], T: [350, 30], L: [350, 200] }, lines: '', dashed: 'OH', arcs: [['HOT', '', 60], ['HOL', '', 60]], put: { O: [-14, 0], H: [14, 0], T: [14, 0], L: [14, 0] }, steps: [['The horizontal', 'OH', 'Your eye is at O. Look straight ahead: that\'s the horizontal line.'], ['Look up', 'OT', 'T is higher than your eye. The angle between the horizontal and your line of sight is the angle of elevation.'], ['Look down', '*OL', 'L is lower than your eye. Now it\'s the angle of depression.']] },
        read: [
            ["Words", ["Line of sight", "The line from your **eye** to the point you look at"], ["Angle of elevation", "The angle between the line of sight and the **horizontal**, when the point is **above** you. You raise your head."], ["Angle of depression", "The same, when the point is **below** you. You lower your head."]],
            ["Careful", "Both angles are measured from the **horizontal**, never from the wall or the tower."],
            ["Think", "You're on a balcony and look down at a friend at an angle of depression of 40°. At what angle does your friend look up at you?", "**40°** too. The two horizontal lines are parallel, and these are **alternate angles**."],
            ["Equation", "Angle of depression from the top = angle of elevation from the bottom", "So you can always move the angle down into the triangle. Do that first."],
            ["Sum", "From a lighthouse, a ship is seen at an angle of depression of 35°. What is the angle of elevation of the lamp from the ship, in degrees?", "35", "Alternate angles.", "The horizontals are parallel.", [["55", "idea", "Measure from the horizontal, not from the lighthouse."]]],
            ["Check", "A girl on a balcony looks at a flower pot on the other bank, lower than she is. The angle is one of", ["Elevation", "Depression", "Neither", "Both"], 1, "The pot is below the horizontal through her eyes."]
        ],
        tell: ["Explain line of sight, angle of elevation and angle of depression.", [
            "**Line of sight**: from the **eye** of the observer to the point.",
            "**Angle of elevation**: between the line of sight and the **horizontal**, point **above** the eye.",
            "**Angle of depression**: the same, point **below** the eye.",
            "**Depression from the top = elevation from the bottom** (alternate angles)."
        ]]
    },
    {
        title: "Which ratio do I take?",
        see: 2,
        read: [
            ["Order", "Every question in this chapter:", "**Draw** it. Upright things are straight lines up, the ground is flat.", "Mark the **right angle**, the **angle** you know and the **numbers**.", "Name the side you **know** and the side you **want**.", "Pick the ratio that has both. Solve it."],
            ["Table", ["You have or want", "Take"], ["Height and ground", "**tan**"], ["Height and slanted side", "**sin**"], ["Ground and slanted side", "**cos**"]],
            ["Worked", "A tower stands on level ground. From a point 18 m from its foot, the top is at an elevation of 60°. How high is it?", ["Know the ground (18), want the height", "So it's tan."], ["tan 60° = {h|18}", "Opposite over adjacent."], ["√3 = {h|18}", "From the table."], ["h = **18√3 m**", "About 31.1 m."]],
            ["Think", "The tower is the same. You walk further away. What happens to the angle of elevation?", "It gets **smaller**. Close up you bend your head far back."],
            ["Example", "To find the height of a minar you need three things: how far away you **stand**, the **angle**, and your own **height** (up to your eyes)."],
            ["Careful", "Keep **√3** until the last line. Put in 1.73 only if the question tells you to."],
            ["Sum", "From a point 30 m from the foot of a tower, the top is at 30°. How high is the tower, in m?", "10√3", "tan 30° = {h|30}", "{30|√3} = 10√3.", [["30√3", "idea", "tan 30° is {1|√3}, not √3."], ["15", "idea", "You took sin 30°. The ground and the height need tan."]]],
            ["Sum", "A 10 m tree is seen at 45°. How far away is it, in m?", "10", "tan 45° = 1", "The height and the ground are equal.", [["10√2", "read", "That's the line of sight."]]]
        ],
        tell: ["What are the steps in a heights and distances question?", [
            "**Draw** the figure, mark the right angle and the given angle.",
            "Name the **known** side and the **wanted** side.",
            "**tan** for height and ground, **sin** for height and slant, **cos** for ground and slant.",
            "Put in the value from the table and **solve**. Keep **√3**."
        ]]
    },
    {
        title: "Ladders, ropes, slides and kites",
        see: { kind: 'figure', label: 'A ladder against a pole', at: { A: [300, 30], B: [300, 75], C: [227.8, 200], D: [300, 200] }, lines: 'AD CD CB', rights: 'CDA', arcs: [['BCD', '60°', 40]], put: { A: [14, 0], B: [14, 0], C: [-10, 14], D: [12, 14] }, steps: [['The pole', 'AD', 'The pole is 5 m high. The repair is at B, 1.3 m below the top. So BD = 3.7 m.'], ['The ladder', 'CB', 'The ladder is the slanted side. It makes 60° with the ground.'], ['Its foot', '*CD', 'This is how far the foot stands from the pole.']] },
        read: [
            "Here something **slanted** is the hypotenuse. So it's usually **sin**.",
            ["Worked", "A pole is 5 m high. A ladder has to reach a point 1.3 m below the top, at 60° to the ground. How long is it, and how far from the pole does it stand? (√3 = 1.73)", ["BD = 5 − 1.3 = 3.7 m", "**Not** 5. Read carefully."], ["sin 60° = {3.7|BC}", "Height and slant."], ["BC = {3.7 × 2|√3} = **4.28 m**", "About."], ["CD = {3.7|√3} = **2.14 m**", "From tan 60° = {3.7|CD}."]],
            ["Worked", "A kite is 60 m high. Its string makes 60° with the ground, and has no slack. How long is the string?", ["sin 60° = {60|L}", "**No slack** means it's a straight line."], ["L = {120|√3} = **40√3 m**", "{120|√3} × {√3|√3} = {120√3|3}."]],
            ["Worked", "One slide is 1.5 m high at 30°, another is 3 m high at 60°. How long is each?", ["sin 30° = {1.5|x}, so x = **3 m**", "Twice the height."], ["sin 60° = {3|y}, so y = {6|√3} = **2√3 m**", "About 3.46 m."]],
            ["Think", "Which is longer for the same height: a slide at 30° or one at 60°?", "The one at **30°**. The flatter it is, the longer the way down."],
            ["Careful", "To clean up {a|√3}, multiply top and bottom by √3: **{a√3|3}**."],
            ["Sum", "A 20 m rope is stretched from the top of a pole to the ground, at 30° to the ground. How high is the pole, in m?", "10", "sin 30° = {h|20}", "Half of 20.", [["40", "idea", "The rope is the longest side."], ["10√3", "idea", "You took cos 30°. The height needs sin."]]],
            ["Sum", "A ladder leans on a wall at 60° to the ground. Its foot is 2.5 m from the wall. How long is it, in m?", "5", "cos 60° = {2.5|L}", "2.5 × 2.", [["1.25", "idea", "The ladder is the longest side."], ["2.5√3", "read", "That's how high it reaches."]]]
        ],
        tell: ["How do you solve questions with something slanted?", [
            "The ladder, rope, slide or string is the **hypotenuse**.",
            "**sin = {height|slant}** and **cos = {ground|slant}**.",
            "**No slack, tightly stretched**: a straight line.",
            "Check the **real** height: a point 1.3 m below the top of 5 m is at 3.7 m.",
            "**{a|√3} = {a√3|3}**."
        ]]
    },
    {
        title: "The broken tree",
        see: { kind: 'figure', label: 'A tree broken at C, its top touches the ground at B', at: { A: [320, 200], B: [80, 200], C: [320, 61.4] }, lines: 'AB AC BC', rights: 'CAB', arcs: [['CBA', '30°', 48]], texts: [[200, 216, '8 m']], put: { A: [10, 14], B: [-10, 14], C: [14, 0] }, steps: [['What\'s left standing', 'AC', 'AC is the part that still stands.'], ['What fell over', '*BC', 'BC is the broken part. Its top touches the ground at B.'], ['The whole tree', 'AC *BC', 'The tree was AC + BC high.']] },
        read: [
            "A storm breaks a tree. The top bends over and touches the ground at 30°, 8 m from the foot. How high was the tree?",
            ["Think", "What was the height of the tree **before**?", "The part that stands **plus** the part that fell: AC + BC. The broken piece didn't vanish."],
            ["Worked", "Find it.", ["tan 30° = {AC|8}, so AC = {8|√3}", "Height and ground."], ["cos 30° = {8|BC}, so BC = {16|√3}", "Ground and slant."], ["AC + BC = {24|√3}", "Same bottom, so just add."], ["= **8√3 m**", "{24√3|3}. About 13.9 m."]],
            ["Careful", "Most people stop at AC. That's only the stump."],
            ["Sum", "The top of a broken tree touches the ground 6√3 m from its foot, at 30°. How high was the whole tree, in m?", "18", "Stump: 6√3 × {1|√3} = 6. Broken part: 6 × 2.", "6 + 12.", [["6", "stop", "That's the stump. Add the broken part."], ["12", "stop", "That's the broken part. Add the stump."]]]
        ],
        tell: ["How do you find the height of a broken tree?", [
            "Height = **standing part + broken part**.",
            "Standing part: **tan**. Broken part (hypotenuse): **cos or sin**.",
            "**Add** the two and clean up the root."
        ]]
    },
    {
        title: "Don't forget the person's height",
        see: 4,
        read: [
            "The angle is measured at the **eye**, not at the feet. So the triangle starts at the height of the eyes.",
            ["Equation", "Height of the tower = part above the eyes + height of the eyes", "Two pieces. Trigonometry gives only the upper one."],
            ["Worked", "A person 1.5 m tall stands 28.5 m from a chimney and sees its top at 45°. How high is the chimney?", ["tan 45° = {AE|28.5}", "AE is the part above the eyes."], ["AE = 28.5 m", "tan 45° = 1."], ["28.5 + 1.5 = **30 m**", "Add the person."]],
            ["Worked", "A boy 1.5 m tall looks at a 30 m building. Walking towards it, he sees the angle grow from 30° to 60°. How far did he walk?", ["Above his eyes: 30 − 1.5 = 28.5 m", "**Take away** this time: the whole height is known."], ["First distance: {28.5|tan 30°} = 28.5√3", "Far away."], ["Second distance: {28.5|tan 60°} = {28.5|√3}", "Closer."], ["Walked: 28.5√3 − {28.5|√3} = {57|√3}", "{28.5 × 3 − 28.5|√3}."], ["= **19√3 m**", "{57√3|3}."]],
            ["Think", "When do you add the person's height, and when do you take it away?", "**Add** it if you look for the height of the building. **Take it away** at the start if the building's height is given."],
            ["Sum", "A girl 1.2 m tall stands 20 m from a pole and sees its top at 45°. How high is the pole, in m?", "21.2", "20 + her height", "20 + 1.2.", [["20", "stop", "That's only the part above her eyes."], ["18.8", "sign", "Add her height."]]],
            ["Sum", "A 1.6 m person looks at the top of a 31.6 m tower at 60°. How far away are they? In m, as k√3", "10√3", "31.6 − 1.6 = 30, and tan 60° = {30|d}", "{30|√3}.", [["30√3", "idea", "d = 30 ÷ √3, not times."], ["30", "stop", "That's the height above the eyes."]]]
        ],
        tell: ["How do you deal with the observer's height?", [
            "The angle is at the **eye**, so the triangle starts there.",
            "Looking for the height: find the upper part with tan, then **add** the person.",
            "Height is given: **take the person away** first.",
            "Walking closer: **first distance − second distance**."
        ]]
    },
    {
        title: "Something on top of something",
        see: { kind: 'figure', label: 'A flagstaff on a building, seen from P', at: { P: [110, 200], A: [280, 200], B: [280, 102], D: [280, 30] }, lines: 'PA AD', dashed: 'PB PD', rights: 'PAD', put: { P: [-12, 12], A: [10, 14], B: [14, 0], D: [14, 0] }, steps: [['The building', 'AB', 'Its top B is seen at 30°.'], ['The flag on top', '*BD', 'The top of the flagstaff D is seen at 45°.'], ['Triangle 1', 'PAB', 'Use this one first. It gives the distance PA.'], ['Triangle 2', '*PAD', 'Then this one. Its height is the building plus the flagstaff.']] },
        read: [
            "A flagstaff on a building, a statue on a pedestal, a mast on a roof: you get **two triangles with the same ground**.",
            ["Worked", "From P, the top of a 10 m building is at 30°, and the top of the flagstaff on it is at 45°. Find the flagstaff and the distance. (√3 = 1.732)", ["tan 30° = {10|AP}, so AP = **10√3 = 17.32 m**", "Start with the triangle where you know a side."], ["tan 45° = {10 + x|AP} = 1", "The flagstaff is x. Its top is 10 + x high."], ["10 + x = 17.32", "So they're equal."], ["x = **7.32 m**", "10(√3 − 1)."]],
            ["Worked", "A 1.6 m statue stands on a pedestal. From a point on the ground the top of the statue is at 60° and the top of the pedestal at 45°. How high is the pedestal?", ["Pedestal h, distance d. tan 45° = {h|d}, so d = h", "45° makes them equal."], ["tan 60° = {h + 1.6|h} = √3", "The top of the statue."], ["h(√3 − 1) = 1.6", "Collect h."], ["h = {1.6|√3 − 1} = **0.8(√3 + 1) m**", "Multiply top and bottom by √3 + 1: the bottom becomes 2."]],
            ["Think", "{1|√3 − 1} looks ugly. How do you clean it?", "Multiply by {√3 + 1|√3 + 1}. The bottom is (√3)² − 1² = **2**."],
            ["Careful", "The bigger angle goes to the **top of everything**: building **plus** flagstaff."],
            ["Sum", "From a point on the ground, the bottom of a mast on a 20 m building is at 45° and its top at 60°. How high is the mast? (√3 = 1.732, in m)", "14.64", "The distance is 20. tan 60° = {20 + x|20}", "20√3 − 20 = 34.64 − 20.", [["34.64", "stop", "That's the whole height. Take the building away."], ["20", "calc", "20√3 − 20."]]]
        ],
        tell: ["How do you solve a question with something standing on a building?", [
            "Two right triangles with the **same ground**.",
            "First use the one where **a side is known** to get the **distance**.",
            "The second has the height **building + flagstaff**.",
            "**45°**: height = distance.",
            "**{1|√3 − 1} = {√3 + 1|2}**."
        ]]
    },
    {
        title: "Two angles, one tower",
        see: { kind: 'figure', label: 'A tower AB, seen from C and from D', at: { A: [330, 50], B: [330, 200], C: [243.4, 200], D: [70.2, 200] }, lines: 'AB DB', dashed: 'AC AD', rights: 'ABC', put: { A: [14, 0], B: [10, 14], C: [0, 17], D: [-8, 15] }, arcs: [['ACB', '60°', 38], ['ADB', '30°', 50]], texts: [[157, 217, '40 m']], steps: [['The tower', 'AB', 'We want its height h.'], ['Close', 'ABC', 'From C the angle is 60°. Call BC x.'], ['Far', '*ABD', 'From D, 40 m further away, it\'s 30°. So BD = x + 40.']] },
        read: [
            "You often can't walk up to the foot of a tower, because there's a river in front. So you measure **two** angles from two places.",
            ["Worked", "A tower's shadow is 40 m longer when the Sun is at 30° than when it's at 60°. How high is the tower?", ["Short shadow x, long shadow x + 40", "Say what x is."], ["tan 60° = {h|x}, so h = √3x", "First triangle."], ["tan 30° = {h|x + 40}, so √3h = x + 40", "Second triangle."], ["√3 × √3x = x + 40, so 3x = x + 40", "Put the first into the second."], ["x = 20 and h = **20√3 m**", "About 34.6 m."]],
            ["Think", "Why is the shadow longer when the Sun is lower?", "The rays come in **flatter**, so they pass over the tower and reach further."],
            ["Worked", "A TV tower stands on the bank of a canal. From the other bank, its top is at 60°. 20 m further back it's at 30°. Find the height and the width.", ["h = √3x and √3h = x + 20", "x is the width."], ["3x = x + 20, so x = **10 m**", "The canal."], ["h = **10√3 m**", "The tower."]],
            ["Example", "So for **30° and 60°** there's a pattern: the near distance is always **half** of the piece in between."],
            ["Careful", "The far distance is **x + 40**, not 40. The 40 m is only the piece **between** the two points."],
            ["Sum", "The angle of a tower's top grows from 30° to 60° when you walk 60 m towards it. How far away are you now, in m?", "30", "3x = x + 60", "2x = 60. The tower is 30√3 m high.", [["60", "read", "That's how far you walked."], ["20", "calc", "3x − x = 2x."], ["90", "read", "That's how far away you were at first."]]],
            ["Sum", "How high is that tower? In m, as k√3", "30√3", "h = √3x", "x = 30.", [["60√3", "calc", "x is 30."], ["10√3", "idea", "h is x **times** √3."]]]
        ],
        tell: ["How do you solve a question with two angles for one tower?", [
            "Call the **near** distance x. The far one is **x + the given piece**.",
            "Write **tan for both** triangles. Both have the **same height h**.",
            "Get h from one, **put it into the other**, and solve for x.",
            "With 60° and 30°: **h = √3x** and **3x = x + d**."
        ]]
    },
    {
        title: "Looking down from the top",
        see: { kind: 'figure', label: 'From the top P, the top and the foot of a small building', at: { P: [100, 20], Q: [330, 20], C: [100, 200], A: [280, 200], B: [280, 123.9], D: [100, 123.9] }, lines: 'PC CA AB', dashed: 'PQ DB PB PA', rights: 'PCA PDB', put: { P: [-14, 0], Q: [14, 0], C: [-12, 12], A: [12, 12], B: [14, 0], D: [-14, 0] }, steps: [['The two buildings', 'PC *AB', 'A tall one and an 8 m one.'], ['Two angles of depression', 'PB *PA', 'Measured from the horizontal PQ: 30° to the top B and 45° to the foot A.'], ['Upper triangle', 'PDB', 'The 30° goes to ∠PBD (alternate angles).'], ['Big triangle', '*PCA', 'And the 45° goes to ∠PAC. So PC = AC.']] },
        read: [
            "First move: turn every angle of **depression** into the equal angle of **elevation** at the bottom.",
            ["Worked", "From the top of a building, the top and the foot of an 8 m building are at depressions of 30° and 45°. Find the height of the tall one and the distance.", ["∠PBD = 30° and ∠PAC = 45°", "Alternate angles."], ["PC = AC", "tan 45° = 1."], ["tan 30° = {PD|BD}, so BD = √3PD", "The upper triangle."], ["PD + 8 = √3PD", "AC = BD and DC = AB = 8."], ["PD = {8|√3 − 1} = 4(√3 + 1)", "Clean it up."], ["Height = 4√3 + 4 + 8 = **4(3 + √3) m**", "And the distance is the same, because of the 45°."]],
            ["Worked", "From the top of a 75 m lighthouse, two ships on the same side, one behind the other, are at depressions of 45° and 30°. How far apart are they?", ["Near ship: 75 m away", "tan 45° = 1. **Bigger angle, nearer ship.**"], ["Far ship: 75√3 m away", "tan 30° = {75|d}."], ["75√3 − 75 = **75(√3 − 1) m**", "Same side, so take away."]],
            ["Worked", "From a bridge 3 m above the water, the two banks are at depressions of 30° and 45°, on opposite sides. How wide is the river?", ["3√3 m to one side, 3 m to the other", "The same triangles."], ["3√3 + 3 = **3(√3 + 1) m**", "**Opposite** sides, so add."]],
            ["Worked", "From the top of a 7 m building, a cable tower's top is at an elevation of 60° and its foot at a depression of 45°. How high is the tower?", ["Distance = 7 m", "From the 45°."], ["Above the building: 7√3 m", "tan 60° = {y|7}."], ["7 + 7√3 = **7(1 + √3) m**", "Add both parts."]],
            ["Careful", "**Same side: take away. Opposite sides: add.** Draw it, and you'll see which."],
            ["Sum", "From the top of a 50 m cliff, a boat is at a depression of 30°. How far is it from the cliff? In m, as k√3", "50√3", "tan 30° = {50|d}", "d = 50 × √3.", [["50/√3", "idea", "tan 30° = {1|√3}, so d = 50√3."], ["100", "read", "That's the line of sight."]]],
            ["Sum", "From a 20 m high bridge, the two banks are at 45° and 45°. How wide is the river, in m?", "40", "20 on each side.", "20 + 20.", [["20", "stop", "That's only one side."]]]
        ],
        tell: ["How do you solve questions with angles of depression?", [
            "Move the angle down: **depression = elevation** (alternate angles).",
            "**Bigger** angle of depression: **nearer** object.",
            "Two objects on the **same side: subtract**. On **opposite sides: add**.",
            "Two buildings: draw a **horizontal** line from the top of the small one. It makes the second triangle."
        ]]
    },
    {
        title: "Two towers and a road",
        see: { kind: 'figure', label: 'Two equal poles on both sides of a road', at: { A: [50, 61.4], B: [50, 200], C: [370, 61.4], D: [370, 200], O: [130, 200] }, lines: 'AB CD BD', dashed: 'OA OC', rights: 'ABO CDO', arcs: [['AOB', '60°', 36], ['COD', '30°', 54]], put: { A: [-14, 0], B: [-10, 14], C: [14, 0], D: [10, 14], O: [0, 17] }, steps: [['The poles', 'AB *CD', 'Equal heights, 80 m apart.'], ['Left triangle', 'ABO', 'Angle 60°. Call OB x. Then h = √3x.'], ['Right triangle', '*CDO', 'Angle 30°. OD = 80 − x. Then √3h = 80 − x.']] },
        read: [
            ["Worked", "Two equal poles stand on both sides of an 80 m wide road. From a point between them, their tops are at 60° and 30°. Find the height and the point.", ["Distances x and 80 − x", "Together they're the road."], ["h = √3x and √3h = 80 − x", "tan 60° and tan 30°."], ["3x = 80 − x, so x = **20 m**", "Put the first into the second."], ["The other one: **60 m**", "80 − 20."], ["h = **20√3 m**", "Check: 60 × {1|√3} = 20√3 ✓"]],
            ["Think", "Which pole is nearer: the one seen at 60° or at 30°?", "The one at **60°**. Equal heights, so a bigger angle means it's closer."],
            ["Worked", "From the foot of a 50 m tower, the top of a building is at 30°. From the foot of the building, the top of the tower is at 60°. How high is the building?", ["tan 60° = {50|d}, so d = {50|√3}", "The tower's triangle first. Its height is known."], ["tan 30° = {b|d}, so b = {d|√3}", "The building has the **same distance** d."], ["b = {50|√3 × √3} = **{50|3} m**", "16{2|3} m."]],
            ["Careful", "Between two poles the distances **add** to the road: x and 80 − x. Don't write x + 80."],
            ["Sum", "Two equal poles stand 40 m apart. From a point on the road the tops are at 60° and 30°. How far is the point from the nearer pole, in m?", "10", "3x = 40 − x", "4x = 40.", [["20", "calc", "3x + x = 4x."], ["30", "read", "That's the farther pole."]]],
            ["Sum", "A tower is 60 m high. Its top is at 60° from the foot of a building, and the top of the building is at 30° from the foot of the tower. How high is the building, in m?", "20", "d = {60|√3}, then b = {d|√3}", "60 ÷ 3.", [["30", "idea", "It's a third, because √3 × √3 = 3."], ["60/√3", "stop", "That's the distance."]]]
        ],
        tell: ["How do you solve questions with two towers or poles?", [
            "**Equal poles**: distances **x and (road − x)**, same height h.",
            "Write **tan for both** and put one into the other.",
            "**Tower and building** that see each other: they share the **distance**.",
            "Start with the triangle where the **height is known**."
        ]]
    },
    {
        title: "Things that move",
        see: { kind: 'figure', label: 'A balloon moving from B to C, seen from A', at: { A: [50, 200], B: [130, 61.4], C: [290, 61.4], D: [130, 200], E: [290, 200] }, lines: 'AE BD CE', dashed: 'AB AC', rights: 'BDE CEA', put: { A: [-12, 12], B: [0, -14], C: [0, -14], D: [0, 17], E: [0, 17] }, arcs: [['BAD', '', 40]], steps: [['The first look', 'ABD', 'The balloon is at B, at 60°.'], ['The second look', '*ACE', 'A little later it\'s at C, at 30°. The height is the same.'], ['How far it flew', 'BC', 'BC = DE: the difference of the two ground distances.']] },
        read: [
            ["Worked", "A 1.2 m tall girl sees a balloon at 60°. It flies level at 88.2 m, and after a while she sees it at 30°. How far did it fly?", ["Above her eyes: 88.2 − 1.2 = 87 m", "Take her height away."], ["First ground distance: {87|√3} = 29√3", "60°."], ["Second: 87√3", "30°."], ["87√3 − 29√3 = **58√3 m**", "It flew the difference."]],
            ["Worked", "From a tower, a car coming closer at a steady speed is at a depression of 30°. 6 seconds later it's at 60°. How much longer until it reaches the tower?", ["Far distance √3h, near distance {h|√3}", "From tan 30° and tan 60°."], ["In 6 s it covered √3h − {h|√3} = {2h|√3}", "{3h − h|√3}."], ["Left: {h|√3}, **half** of that", "Compare the two."], ["Half the way, half the time: **3 seconds**", "The speed is steady. You never need h or the speed."]],
            ["Think", "Why doesn't the answer depend on how high the tower is?", "Both distances have the same h in them. It **cancels** when you compare them."],
            ["Equation", "speed = {distance|time}", "With a **steady** (uniform) speed, double the way takes double the time."],
            ["Careful", "Watch the units: km/h and seconds don't mix. **1 km/h = {5|18} m/s.**"],
            ["Sum", "A car approaches a tower at a steady speed. Its angle of depression goes from 30° to 60° in 10 seconds. How many more seconds to the tower?", "5", "The rest is half of what it covered.", "10 ÷ 2.", [["10", "idea", "The piece that's left is half as long."], ["20", "idea", "The piece that's left is shorter."]]],
            ["Sum", "A plane flies level at 1500√3 m. Its elevation changes from 60° to 30° in 15 seconds. How fast is it, in m/s?", "200", "Ground: 1500 m, then 4500 m.", "3000 m in 15 s.", [["300", "calc", "It flew 4500 − 1500 = 3000 m."], ["3000", "stop", "That's the distance. Divide by 15 s."]]]
        ],
        tell: ["How do you solve questions with moving objects?", [
            "The **height stays the same**. Find both **ground distances**.",
            "Distance moved = **difference** of the two.",
            "Take the **observer's height** away first.",
            "**Uniform speed**: time is in the same ratio as distance. From 30° to 60° in t seconds, then **{t|2}** more.",
            "**1 km/h = {5|18} m/s.**"
        ]]
    }
]);
