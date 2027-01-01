// Fixing mistakes in Maths: sums that someone got wrong, for the "Fix mistakes" tab and the end of every lesson.
// slipKinds: kind -> [its name, what to do next time]. The same names are the choices after a wrong quiz answer.
// slips: chapter -> [question, [their lines], which line is the first wrong one (0 = the first), kind, why it's wrong,
//        [the right lines from there on]]. The lines above the wrong one are right, and the ones below follow from it.
LearnAdd('maths', {
    slipKinds: {
        sign: ['Sign slip', 'Circle every minus sign before you start, and put negative numbers in brackets. A minus in front of a bracket flips everything inside it.'],
        calc: ['Calculation slip', 'One small step on each line, and no sums in your head. At the end, put your answer back into the question and see if it fits.'],
        idea: ['Wrong rule', 'Write the rule on its own line first, then what each letter stands for. Only then put the numbers in.'],
        read: ['Misread the question', 'Underline what it asks for, and small words like "not", "diameter" or "depression". Read it once more before you write the answer.'],
        stop: ['Stopped too early', 'When you get x, go back to the question. Did it ask for x, or for something you make from x?'],
        guess: ['Not sure how', 'That\'s good to know. This idea needs another slow look, so go over the chapter and then come back to this question.']
    },
    slips: {
        1: [
            ['Find the HCF of 24 and 36.', ['24 = 2³ × 3', '36 = 2² × 3²', 'HCF = 2³ × 3² = 72'], 2, 'idea', 'The HCF takes the **smaller** power of each shared prime. The bigger powers give the LCM. Quick test: 72 can\'t divide 24.', ['HCF = 2² × 3 = 12']],
            ['The HCF of two numbers is 6, their LCM is 180 and one of them is 30. Find the other.', ['30 × other = 6 + 180', '30 × other = 186', 'Other = 6.2'], 0, 'idea', 'The rule **multiplies**: one number × the other = HCF × LCM. And 6.2 is a warning sign, because the answer should be a whole number.', ['30 × other = 6 × 180', '30 × other = 1080', 'Other = 36']],
            ['Two bells ring every 12 and 18 minutes. They ring together at 9:00. When do they next ring together?', ['12 = 2² × 3 and 18 = 2 × 3²', 'HCF = 2 × 3 = 6', 'They ring together at 9:06'], 1, 'read', '"Together again" needs a time that both 12 and 18 go into, so it is the **LCM**. Test it: at 9:06, neither bell rings.', ['LCM = 2² × 3² = 36', 'They ring together at 9:36']],
            ['Write 180 as a product of primes.', ['180 = 2 × 90', '= 2 × 2 × 45', '= 2 × 2 × 5 × 9', 'Answer: 2² × 5 × 9'], 3, 'stop', '**9 isn\'t prime**, so the job isn\'t finished. Keep splitting until every number is prime.', ['= 2 × 2 × 5 × 3 × 3', 'Answer: 2² × 3² × 5']]
        ],
        2: [
            ['Find the zeroes of x² − 5x + 6.', ['x² − 2x − 3x + 6 = 0', 'x(x − 2) − 3(x − 2) = 0', '(x − 2)(x − 3) = 0', 'x = −2 or x = −3'], 3, 'sign', 'x − 2 = 0 means x = **+2**. Put −2 back in and you get 4 + 10 + 6 = 20, not 0.', ['x = 2 or x = 3']],
            ['Find the sum of the zeroes of 2x² − 7x + 3.', ['a = 2, b = −7, c = 3', 'Sum = −{b|a}', 'Sum = −{7|2}'], 2, 'sign', 'There are **two** minus signs: one in the rule and one on the 7. −(−7) is +7.', ['Sum = {−(−7)|2} = {7|2}']],
            ['Make a quadratic whose zeroes add to 4 and multiply to −5.', ['x² + (sum)x + product', 'x² + 4x − 5'], 0, 'idea', 'The rule is x² **−** (sum)x + product. Check theirs: x² + 4x − 5 has zeroes 1 and −5, and those add to −4.', ['x² − (sum)x + product', 'x² − 4x − 5']],
            ['One zero of x² − 6x + k is 2. Find k.', ['Put x = 2: 2² − 6 × 2 + k = 0', '4 − 12 + k = 0', '8 + k = 0', 'k = −8'], 2, 'calc', '4 − 12 is **−8**, not 8. Start at 4 and go down 12.', ['−8 + k = 0', 'k = 8']]
        ],
        3: [
            ['Solve 3x + 2y = 13 and 3x − y = 7.', ['Subtract: (3x + 2y) − (3x − y) = 13 − 7', '2y − y = 6', 'y = 6'], 1, 'sign', 'Taking away −y is the same as **adding** y.', ['2y + y = 6, so y = 2', '3x − 2 = 7, so x = 3']],
            ['Solve y = x − 2 and 3x − 2y = 9.', ['3x − 2(x − 2) = 9', '3x − 2x − 4 = 9', 'x = 13'], 1, 'sign', 'The −2 multiplies **both** parts of the bracket, and −2 × −2 = +4.', ['3x − 2x + 4 = 9', 'x = 5', 'y = 5 − 2 = 3']],
            ['The digits of a two-digit number add to 8. Reversing them makes it 18 more. Find the number.', ['Tens digit x, units digit y: x + y = 8', '10y + x = 10x + y + 18', 'y − x = 2', 'So y = 5 and x = 3', 'The number is 53'], 4, 'read', 'x is the **tens** digit, so the 3 comes first. Check with the story: 53 reversed is 35, which is less, not more.', ['The number is 35']],
            ['Are 2x + 3y = 5 and 4x + 6y = 12 parallel, or the same line?', ['{a₁|a₂} = {2|4} = {1|2}', '{b₁|b₂} = {3|6} = {1|2}', 'The ratios match, so it is the same line'], 2, 'stop', 'That\'s one ratio too early. Always check the **third** one as well.', ['{c₁|c₂} = {5|12}, which is different', 'The lines are parallel']]
        ],
        4: [
            ['Solve x² = 5x.', ['Divide both sides by x', 'x = 5'], 0, 'idea', 'Dividing by x throws an answer away, because x could be **0**. Bring everything to one side instead.', ['x² − 5x = 0', 'x(x − 5) = 0', 'x = 0 or x = 5']],
            ['Solve x² − 4x − 12 = 0 with the formula.', ['a = 1, b = −4, c = −12', 'b² − 4ac = 16 − 48 = −32', 'It is negative, so there are no real roots'], 1, 'sign', '−4 × 1 × −12 is **+48**. Two minus signs make a plus.', ['b² − 4ac = 16 + 48 = 64', 'x = {4 ± 8|2}', 'x = 6 or x = −2']],
            ['Solve 2x² + 3x − 2 = 0 with the formula.', ['a = 2, b = 3, c = −2', 'b² − 4ac = 9 + 16 = 25', 'x = −3 ± {5|4}', 'x = −{7|4} or x = −{17|4}'], 2, 'idea', 'The **whole top** goes over 2a, not just the root. Draw the fraction line under all of it.', ['x = {−3 ± 5|4}', 'x = {1|2} or x = −2']],
            ['A rectangle is 3 m longer than it is wide. Its area is 40 m². Find its length.', ['Width x, so length x + 3', 'x(x + 3) = 40', 'x² + 3x − 40 = 0', '(x + 8)(x − 5) = 0, so x = 5', 'The length is 5 m'], 4, 'stop', 'x was the **width**. Look back at what the question asked for.', ['Length = 5 + 3 = 8 m']]
        ],
        5: [
            ['Find the 10th term of 3, 7, 11, …', ['a = 3 and d = 4', 'a₁₀ = 3 + 10 × 4', 'a₁₀ = 43'], 1, 'idea', 'To get to the 10th term you take only **9** steps, because you already start on the first. That is why it is n − 1.', ['a₁₀ = 3 + 9 × 4', 'a₁₀ = 39']],
            ['Find d in the AP 20, 17, 14, …', ['d = 20 − 17', 'd = 3'], 0, 'sign', 'It is **later term − earlier term**. These numbers go down, so d must be negative.', ['d = 17 − 20', 'd = −3']],
            ['Find the sum of the first 20 terms of 2, 5, 8, …', ['a = 2, d = 3, n = 20', 'S₂₀ = {20|2}[2 × 2 + 19 × 3]', '= 10[4 + 57]', '= 40 + 57 = 97'], 3, 'calc', 'The 10 multiplies **everything** in the bracket, not just the 4. Finish the bracket first.', ['= 10 × 61', '= 610']],
            ['Which term of 5, 9, 13, … is 81?', ['81 = 5 + (n − 1) × 4', '76 = (n − 1) × 4', 'n − 1 = 19', 'It is the 19th term'], 3, 'stop', 'n **− 1** is 19. There is one tiny step left.', ['n = 20, so it is the 20th term']]
        ],
        6: [
            ['In triangle ABC, DE is parallel to BC. AD = 3, DB = 4 and AE = 6. Find EC.', ['{AD|AB} = {AE|EC}', '{3|7} = {6|EC}', 'EC = 14'], 0, 'idea', 'Don\'t mix a **part** with a **whole**. DB goes with EC, and AB goes with AC.', ['{AD|DB} = {AE|EC}', '{3|4} = {6|EC}', 'EC = 8']],
            ['Triangles ABC and PQR are similar. AB = 4, PQ = 6 and BC = 10. Find QR.', ['{AB|PQ} = {QR|BC}', '{4|6} = {QR|10}', 'QR = 6.7 (about)'], 0, 'idea', 'Keep the same triangle **on top** both times. Also, PQR is the bigger one, so QR must be more than 10.', ['{AB|PQ} = {BC|QR}', '{4|6} = {10|QR}', 'QR = 15']],
            ['A 6 m pole has a 4 m shadow. At the same time, a tower has a 28 m shadow. How tall is the tower?', ['{6|4} = {h|28}', 'h = {6 × 28|4}', 'h = 168 ÷ 4 = 32 m'], 2, 'calc', '168 ÷ 4 isn\'t 32. Go backwards to check: 4 × 32 is only **128**.', ['h = 168 ÷ 4 = 42 m']],
            ['AB = 3, DE = 6, AC = 5, DF = 10 and angle B = angle E. Are triangles ABC and DEF similar by SAS?', ['{AB|DE} = {3|6} = {1|2}', '{AC|DF} = {5|10} = {1|2}', 'Angle B = angle E', 'Yes, they are similar by SAS'], 3, 'idea', 'For SAS the equal angle must be **between** the two sides. AB and AC meet at A, not at B.', ['SAS needs angle A = angle D', 'We aren\'t told that, so SAS can\'t be used']]
        ],
        7: [
            ['Find the distance between (2, −3) and (5, 1).', ['x part: 5 − 2 = 3', 'y part: 1 − 3 = −2', 'Distance = √(9 + 4) = √13'], 1, 'sign', 'The y you take away is **−3**, so it is 1 − (−3). Put brackets round every negative number.', ['y part: 1 − (−3) = 4', 'Distance = √(9 + 16) = 5']],
            ['Find the midpoint of (4, 7) and (10, −1).', ['x = {10 − 4|2} = 3', 'y = {−1 − 7|2} = −4', 'Midpoint (3, −4)'], 0, 'idea', 'The midpoint is an **average**, so add and then halve. 3 isn\'t even between 4 and 10.', ['x = {4 + 10|2} = 7', 'y = {7 + (−1)|2} = 3', 'Midpoint (7, 3)']],
            ['Find the point that divides the line from (1, 2) to (7, 5) in the ratio 2 : 1.', ['x = {2 × 1 + 1 × 7|2 + 1} = 3', 'y = {2 × 2 + 1 × 5|2 + 1} = 3', 'The point is (3, 3)'], 0, 'idea', 'Cross over: the **first** ratio number goes with the **second** point. With 2 : 1, the point should be nearer to (7, 5).', ['x = {2 × 7 + 1 × 1|2 + 1} = 5', 'y = {2 × 5 + 1 × 2|2 + 1} = 4', 'The point is (5, 4)']],
            ['Which point on the x-axis is the same distance from (2, 3) and (6, 5)?', ['Let it be (x, 0)', '(x − 2)² + 9 = (x − 6)² + 25', 'x² + 4 + 9 = x² + 36 + 25', '13 = 61, so there is no such point'], 2, 'idea', 'The middle term is missing. (x − 2)² = x² **− 4x** + 4.', ['x² − 4x + 13 = x² − 12x + 61', '8x = 48, so x = 6', 'The point is (6, 0)']]
        ],
        8: [
            ['sin A = {3|5}. Find tan A.', ['Opposite = 3 and hypotenuse = 5', 'Adjacent = √(25 + 9) = √34', 'tan A = {3|√34}'], 1, 'idea', 'The hypotenuse is the longest side, so to find another side you **subtract**. You only add to find the hypotenuse itself.', ['Adjacent = √(25 − 9) = 4', 'tan A = {3|4}']],
            ['Find 2 tan² 45° + cos² 60°.', ['tan 45° = 1 and cos 60° = {1|2}', '2 × 1² + ({1|2})²', '= 2 + 1 = 3'], 2, 'calc', 'Half squared is half **of** a half, which is {1|4}.', ['= 2 + {1|4}', '= {9|4}']],
            ['Find sin 60°.', ['sin 30° = {1|2}', '60° is double 30°', 'sin 60° = 2 × {1|2} = 1'], 2, 'idea', 'Doubling the angle **doesn\'t** double its sin. Only sin 90° is 1. Take it from the table.', ['sin 60° = {√3|2}, about 0.87']],
            ['Show that (1 − cos² A) × cosec² A = 1.', ['1 − cos² A = sin² A', 'cosec A = {1|cos A}', 'sin² A × {1|cos² A} = tan² A, so it isn\'t 1'], 1, 'idea', 'cosec goes with **sin**, and sec goes with cos. The first letters don\'t match, so learn them as odd pairs.', ['cosec A = {1|sin A}', 'sin² A × {1|sin² A} = 1']]
        ],
        9: [
            ['From 30 m away, the top of a tower is at an angle of elevation of 60°. Find its height.', ['The height is opposite, and 30 m is adjacent', 'sin 60° = {h|30}', 'h = 15√3 m'], 1, 'idea', 'Opposite and adjacent go with **tan**. sin needs the hypotenuse, the slanted line.', ['tan 60° = {h|30}', 'h = 30√3 m']],
            ['A kite\'s 50 m string makes an angle of 30° with the ground. How high is the kite?', ['The string is the hypotenuse', 'sin 30° = {h|50}', '{1|2} = {h|50}', 'h = 100 m'], 3, 'calc', 'h is **half** of 50. And a kite can\'t be higher than its string is long!', ['h = 50 × {1|2} = 25 m']],
            ['A student whose eyes are 1.5 m above the ground sees the top of a pole at 45°, from 20 m away. How tall is the pole?', ['tan 45° = {h|20}', 'h = 20 m', 'The pole is 20 m tall'], 2, 'stop', 'h starts at the student\'s **eyes**, not at the ground.', ['Pole = 20 + 1.5 = 21.5 m']],
            ['From the top of a 60 m cliff, a boat is at an angle of depression of 30°. How far is it from the cliff?', ['The angle at the boat is 90° − 30° = 60°', 'tan 60° = {60|d}', 'd = {60|√3} = 20√3 m'], 0, 'read', 'Depression is measured **down from the horizontal**, so the angle at the boat is 30° too.', ['The angle at the boat is 30°', 'tan 30° = {60|d}', 'd = 60√3 m']]
        ],
        10: [
            ['PT is a tangent at T. OP = 13 cm and the radius OT = 5 cm. Find PT.', ['Angle OTP = 90°', 'PT² = 13² + 5²', 'PT = √194 cm'], 1, 'idea', 'The right angle is at T, so **OP is the hypotenuse**. To find a shorter side, subtract.', ['PT² = 13² − 5² = 144', 'PT = 12 cm']],
            ['Tangents PA and PB make an angle of 70° at P. Find angle AOB.', ['The angles of OAPB add to 360°', 'Angle AOB = 360° − 70°', 'Angle AOB = 290°'], 1, 'read', 'The **two right angles** at A and B are missing. Mark them on your figure first.', ['Angle AOB = 360° − 90° − 90° − 70°', 'Angle AOB = 110°']],
            ['PA and PB are tangents, PA = 8 cm and angle APB = 60°. Find AB.', ['PA = PB = 8 cm', 'So angle PAB = angle PBA = 60°', 'All three angles are 60°', 'AB = 8√3 cm'], 3, 'idea', 'Three equal angles mean three **equal sides**. Their own third line already had the answer.', ['AB = PA = 8 cm']],
            ['A circle touches all four sides of ABCD. AB = 6, BC = 7 and CD = 4. Find AD.', ['Tangents from a point are equal', 'AB + BC = CD + AD', '6 + 7 = 4 + AD', 'AD = 9'], 1, 'idea', 'It is the **opposite** sides that add to the same total.', ['AB + CD = BC + AD', '6 + 4 = 7 + AD', 'AD = 3']]
        ],
        11: [
            ['Find the area of a sector with radius 6 cm and angle 60°. Keep π in your answer.', ['Area = {60|360} × 2πr', '= {1|6} × 2 × π × 6', '= 2π cm²'], 0, 'idea', '2πr gives the **arc**, which is a length. Area needs πr². The unit is the clue: cm² needs r × r.', ['Area = {60|360} × πr²', '= {1|6} × π × 36', '= 6π cm²']],
            ['A circle has a diameter of 14 cm. Find its area. (π = {22|7})', ['Area = πr²', '= {22|7} × 14 × 14', '= 616 cm²'], 1, 'read', '14 cm is the **diameter**. Halve it first.', ['r = 7 cm, so area = {22|7} × 7 × 7', '= 154 cm²']],
            ['A 90° angle cuts a minor segment off a circle of radius 10 cm. Find its area. (π = 3.14)', ['Sector = {90|360} × 3.14 × 100 = 78.5 cm²', 'Triangle = {1|2} × 10 × 10 = 50 cm²', 'Segment = 78.5 + 50 = 128.5 cm²'], 2, 'idea', 'The segment is what is **left** when the triangle is cut off, so it must be smaller than the sector.', ['Segment = 78.5 − 50 = 28.5 cm²']],
            ['A minute hand is 7 cm long. What area does it sweep in 10 minutes? (π = {22|7})', ['In 10 minutes it turns 10°', 'Area = {10|360} × {22|7} × 49', '= 4.3 cm² (about)'], 0, 'idea', 'The minute hand turns 360° in 60 minutes. That is **6° every minute**.', ['In 10 minutes it turns 60°', 'Area = {60|360} × {22|7} × 49', '= 25.7 cm² (about)']]
        ],
        12: [
            ['A hemisphere sits on a cylinder. Both have radius 7 cm, and the cylinder is 10 cm tall. Find the total surface area. (π = {22|7})', ['Hemisphere, curved part = 2πr²', 'Cylinder = 2πrh + 2πr²', 'Total = 4πr² + 2πrh', '= 616 + 440 = 1056 cm²'], 1, 'idea', 'You can\'t touch the top of the cylinder, because the hemisphere covers it. Only **one** flat circle is left.', ['Cylinder = 2πrh + πr²', 'Total = 3πr² + 2πrh', '= 462 + 440 = 902 cm²']],
            ['Find the volume of a cone with radius 3 cm and height 7 cm. (π = {22|7})', ['Volume = πr²h', '= {22|7} × 9 × 7', '= 198 cm³'], 0, 'idea', 'That is the cylinder. A cone holds only **a third** of it.', ['Volume = {1|3} × πr²h', '= {1|3} × 198', '= 66 cm³']],
            ['A cone is 12 cm tall with radius 5 cm. Find its curved surface area. Keep π in your answer.', ['Curved surface = πrl', '= π × 5 × 12', '= 60π cm²'], 1, 'read', 'l is the **slant** height, and 12 cm is the straight-up height. Find l first.', ['l = √(12² + 5²) = 13 cm', '= π × 5 × 13 = 65π cm²']],
            ['A ball of radius 3 cm is melted to make balls of radius 1 cm. How many are made?', ['The big radius is 3 times the small one', 'So 3 balls are made'], 1, 'idea', 'Volume uses **r³**, so 3 times the radius holds 3 × 3 × 3 times as much.', ['Number = 3³ ÷ 1³', '= 27 balls']]
        ],
        13: [
            ['Classes 0-10, 10-20 and 20-30 have 5, 12 and 7 students. Find the mode.', ['The modal class is 10-20, because 12 is the most', 'Mode = 10 + {12 − 5|2 × 12 − 5 − 7} × 10', '= 10 + {7|12} × 10', '= 10.58 × 10 = 105.8'], 3, 'calc', 'Multiply **before** you add. And 105.8 can\'t be right, because the mode is somewhere in 10-20.', ['= 10 + 5.83', '= 15.83']],
            ['Classes 0-10, 10-20, 20-30 and 30-40 have 4, 6, 9 and 11 students. Find the median class.', ['n = 4 + 6 + 9 + 11 = 30', '{n|2} = 15', '11 is the most, so the median class is 30-40'], 2, 'idea', 'That finds the **modal** class. For the median, keep a running total until you pass {n|2}.', ['Running totals: 4, 10, 19, 30', '19 is the first past 15, so it is 20-30']],
            ['Classes 0-10, 10-20 and 20-30 have 3, 5 and 2 students. Find the mean.', ['Σf = 3 + 5 + 2 = 10', 'Use the top of each class: 10, 20, 30', 'Σfx = 30 + 100 + 60 = 190', 'Mean = 19'], 1, 'idea', 'We don\'t know each exact mark, so we use the **middle** of each class.', ['Use the middle of each class: 5, 15, 25', 'Σfx = 15 + 75 + 50 = 140', 'Mean = 14']],
            ['The mean is 20 and the median is 22. Use the rule to find the mode.', ['3 × median = mode + 2 × mean', '66 = mode + 40', 'Mode = 66 + 40 = 106'], 2, 'sign', 'To move +40 to the other side, **subtract** it. The three averages are usually close together, so 106 should ring a bell.', ['Mode = 66 − 40 = 26']]
        ],
        14: [
            ['Two coins are tossed. Find the probability of exactly one head.', ['You can get 0 heads, 1 head or 2 heads', 'These 3 are equally likely', 'P = {1|3}'], 1, 'idea', 'They **aren\'t** equally likely. One head can happen in two ways, HT and TH. Write out every outcome.', ['Equally likely: HH, HT, TH, TT', 'P = {2|4} = {1|2}']],
            ['A card is picked from 52. Find the probability that it is a king or a heart.', ['There are 4 kings and 13 hearts', '4 + 13 = 17 cards', 'P = {17|52}'], 1, 'read', 'The **king of hearts** was counted twice.', ['4 + 13 − 1 = 16 cards', 'P = {16|52} = {4|13}']],
            ['A bag has 4 red and 6 blue balls. Find the probability of picking red.', ['There are 4 red balls and 6 blue balls', 'P = {4|6}', '= {2|3}'], 1, 'idea', 'The bottom number is **all** the balls, not just the other ones.', ['P = {4|10}', '= {2|5}']],
            ['Two dice are rolled. Find the probability that the total is not 12.', ['There are 36 outcomes', 'Only (6, 6) makes 12', 'The answer is {1|36}'], 2, 'read', 'The question said **not** 12. Underline small words like "not" and "at least".', ['P(not 12) = 1 − {1|36}', '= {35|36}']]
        ]
    }
});
