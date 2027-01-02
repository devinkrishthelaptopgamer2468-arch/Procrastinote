// Learn deeply, Maths chapter 11: Areas Related to Circles. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '11', [
    {
        title: "Sectors, segments and arcs",
        see: { kind: 'sector', start: 90, segment: true },
        read: [
            ["Words", ["Arc", "A piece of the **edge** of the circle"], ["Sector", "The region between **two radii** and the arc: a slice of pizza"], ["Segment", "The region between a **chord** and the arc: what's left of the slice when you cut off the triangle"], ["Angle of the sector", "The angle between the two radii, at the centre"], ["Subtends", "Makes an angle. \"An arc subtends 60° at the centre\" means: join its ends to the centre, and the angle there is 60°."]],
            ["Think", "You cut one slice out of a pizza. How many sectors do you have now?", "**Two**: the slice, and the whole rest. The small one is the **minor** sector, the big one the **major** sector."],
            ["Table", ["", "Small one", "Big one"], ["Sector", "Minor, angle θ", "Major, angle **360° − θ**"], ["Segment", "Minor", "Major"]],
            ["Careful", "If a question only says sector or segment, it means the **minor** one."],
            ["Sum", "The angle of the minor sector is 75°. What is the angle of the major sector, in degrees?", "285", "All the way round is 360°.", "360 − 75.", [["105", "idea", "A full turn is 360°, not 180°."]]],
            ["Check", "The region between a chord and its arc is a", ["Sector", "Segment", "Quadrant", "Semicircle"], 1, "Two radii make a sector, a chord makes a segment."]
        ],
        tell: ["What are a sector and a segment?", [
            "**Sector**: between **two radii** and the arc.",
            "**Segment**: between a **chord** and the arc.",
            "Each has a **minor** and a **major** one. The angle of the major sector is **360° − θ**.",
            "Without another word, the **minor** one is meant."
        ]]
    },
    {
        title: "The two formulas, and why they're true",
        see: 1,
        read: [
            ["Think", "A slice has an angle of 90°. What part of the whole pizza is it?", "{90|360} = **one quarter**. So a slice with the angle θ is always {θ|360} of the whole."],
            ["Equation", "Area of a sector = {θ|360} × πr²", "That part of the whole **area**."],
            ["Equation", "Length of an arc = {θ|360} × 2πr", "The same part of the whole **edge**."],
            ["Order", "The book finds them with the unitary method:", "360° has the area πr².", "1° has the area {πr²|360}.", "θ degrees have {πr²|360} × θ."],
            ["Worked", "In a circle with radius 21 cm, an arc makes 60° at the centre. Find its length and the area of the sector.", ["{60|360} = {1|6}", "Cancel this first. It makes everything easy."], ["Arc = {1|6} × 2 × {22|7} × 21 = **22 cm**", "2 × 22 × 3 = 132."], ["Area = {1|6} × {22|7} × 21 × 21 = **231 cm²**", "22 × 3 × 21 = 1386."]],
            ["Careful", "**r²** for the area, **2r** for the arc. The unit tells you: cm² or cm."],
            ["Sum", "Find the area of a sector with radius 7 cm and angle 90° (π = {22|7}), in cm².", "38.5", "A quarter of 154.", "{1|4} × {22|7} × 49.", [["11", "idea", "That's the arc. The area has r²."], ["154", "stop", "That's the whole circle."], ["77", "calc", "A quarter, not a half."]]],
            ["Sum", "Find the length of an arc with radius 14 cm and angle 45° (π = {22|7}), in cm.", "11", "{1|8} of 88.", "{1|8} × 2 × {22|7} × 14.", [["77", "idea", "That's the area. The arc uses 2πr."], ["5.5", "idea", "The whole edge is 2πr, not πr."]]]
        ],
        tell: ["Give the formulas for a sector and an arc, and where they come from.", [
            "**Area of a sector = {θ|360} × πr²**.",
            "**Length of an arc = {θ|360} × 2πr**.",
            "**Unitary method**: 360° is the whole, 1° is {1|360} of it, θ° is θ times that.",
            "Cancel **{θ|360}** first."
        ]]
    },
    {
        title: "Major sectors, quadrants and perimeters",
        see: 4,
        read: [
            ["Table", ["What", "How"], ["**Major sector**", "πr² − minor sector, or {360 − θ|360} × πr²"], ["**Quadrant** (90°)", "{1|4}πr²"], ["**Semicircle** (180°)", "{1|2}πr²"], ["**Perimeter of a sector**", "arc + r + r"]],
            ["Worked", "A sector has the radius 10 cm and the angle 36°. Find its area and the area of the major sector (π = 3.14).", ["{36|360} × 3.14 × 100 = **31.4 cm²**", "{1|10} of 314."], ["314 − 31.4 = **282.6 cm²**", "Take it from the whole circle."], ["Check: {324|360} × 314 = 282.6 ✓", "The other way gives the same."]],
            ["Worked", "The circumference of a circle is 44 cm. Find the area of a quadrant.", ["2 × {22|7} × r = 44, so r = 7 cm", "First the radius."], ["{1|4} × {22|7} × 49 = **38.5 cm²**", "A quarter."]],
            ["Careful", "The **perimeter** of a sector isn't just the arc. You walk around it: arc **plus two radii**."],
            ["Think", "You know the area and the radius. How do you find θ?", "θ = {area|πr²} × 360°. Ask: what part of the whole circle is it?"],
            ["Sum", "A sector has the radius 21 cm and the angle 60°. Find its perimeter in cm (π = {22|7}).", "64", "Arc 22, and two radii.", "22 + 21 + 21.", [["22", "stop", "That's the arc. Add two radii."], ["43", "calc", "Two radii, not one."]]],
            ["Sum", "A sector has the radius 14 cm and the area 77 cm². Find its angle in degrees (π = {22|7}).", "45", "The whole circle is 616 cm².", "{77|616} = {1|8} of 360°.", [["8", "stop", "It's an eighth of 360°."]]],
            ["Sum", "The circumference of a circle is 88 cm. Find the area of a quadrant in cm² (π = {22|7}).", "154", "r = 14", "{1|4} × 616.", [["616", "stop", "That's the whole circle."], ["14", "stop", "That's the radius."]]]
        ],
        tell: ["How do you find a major sector, a quadrant and the perimeter of a sector?", [
            "**Major sector = πr² − minor sector.**",
            "**Quadrant = {1|4}πr².**",
            "**Perimeter of a sector = arc + 2r.**",
            "If the circumference is given, find **r** first.",
            "**θ = {area of the sector|πr²} × 360°.**"
        ]]
    },
    {
        title: "Clocks, wipers and lighthouses",
        see: 3,
        read: [
            ["Table", ["Hand", "Turns"], ["**Minute hand**", "360° in 60 minutes, so **6° a minute**"], ["**Hour hand**", "360° in 12 hours, so **30° an hour**, or 0.5° a minute"]],
            ["Worked", "The minute hand of a clock is 21 cm long. What area does it sweep in 10 minutes?", ["θ = 10 × 6° = 60°", "First the angle."], ["Radius = 21 cm", "The length of the hand."], ["{1|6} × {22|7} × 441 = **231 cm²**", "A sector."]],
            ["Worked", "A car has two wipers that don't overlap. Each blade is 28 cm long and sweeps 90°. How much glass do they clean?", ["One: {1|4} × {22|7} × 784 = 616 cm²", "A quadrant."], ["Two: **1232 cm²**", "**Two** wipers. Don't forget."]],
            ["Worked", "A lighthouse warns ships with red light over 60°, up to 12 km. Over what area of the sea (π = 3.14)?", ["{1|6} × 3.14 × 144", "The distance is the radius."], ["= **75.36 km²**", "3.14 × 24."]],
            ["Think", "How far does the **tip** of a minute hand travel in an hour?", "Once around: the whole circumference, 2πr. In 15 minutes, a quarter of that."],
            ["Careful", "**Area swept**: use πr². **Distance moved by the tip**: use 2πr."],
            ["Sum", "A minute hand is 7 cm long. What area does it sweep in 15 minutes, in cm² (π = {22|7})?", "38.5", "15 minutes is 90°.", "{1|4} × 154.", [["154", "stop", "That's in a whole hour."], ["11", "read", "That's how far the tip moves."]]],
            ["Sum", "By how many degrees does the hour hand turn from 1 o'clock to 4 o'clock?", "90", "30° an hour", "3 × 30°.", [["18", "idea", "That's 6° each. The hour hand turns 30° an hour."], ["1080", "read", "That's the minute hand."]]]
        ],
        tell: ["How do you solve questions with clocks, wipers and lights?", [
            "**Minute hand**: **6°** a minute. **Hour hand**: **30°** an hour.",
            "The length of the hand, blade or beam is the **radius**.",
            "**Area swept** is a sector. The **tip** travels along an arc.",
            "Count **how many** there are: two wipers, twice the area."
        ]]
    },
    {
        title: "The triangle inside the sector",
        see: { kind: 'figure', label: 'Triangle OAB with an angle of 120° at O', at: { O: [210, 70], A: [71.4, 150], B: [348.6, 150], M: [210, 150] }, lines: 'OA OB AB', dashed: 'OM', rights: 'OMB', put: { O: [0, -14], A: [-12, 10], B: [12, 10], M: [0, 17] }, arcs: [['AOM', '60°', 40]], texts: [['OA', 'r'], ['OB', 'r']], steps: [['The triangle', 'OAB', 'OA and OB are radii, and ∠AOB = 120°.'], ['Cut it in half', 'OAM *OBM', 'OM ⊥ AB. The halves are congruent (RHS), so each has 60° at O, and M is the midpoint of AB.'], ['The sides', 'AM *OM', 'AM = r sin 60° and OM = r cos 60°.']] },
        read: [
            "To get a segment, you need the area of the triangle between the two radii and the chord.",
            ["Table", ["Angle θ", "Triangle", "Area"], ["**60°**", "Equilateral with side r", "**{√3|4}r²**"], ["**90°**", "Right triangle with the legs r and r", "**{1|2}r²**"], ["**120°**", "Cut it in half", "**{√3|4}r²**"]],
            ["Think", "Why is the triangle with 60° equilateral?", "OA = OB, so the other two angles are equal: (180 − 60) ÷ 2 = 60° each. All angles are 60°."],
            ["Worked", "Find the area of the triangle with radii of 21 cm and 120° between them.", ["Draw OM ⊥ AB. M is the midpoint, and ∠AOM = 60°.", "**RHS**: OA = OB, OM common."], ["OM = 21 × cos 60° = {21|2}", "Adjacent."], ["AM = 21 × sin 60° = {21√3|2}, so AB = 21√3", "Opposite, then doubled."], ["Area = {1|2} × 21√3 × {21|2} = **{441√3|4} cm²**", "{1|2} × base × height."]],
            ["Think", "60° and 120° give the same area. Is that a mistake?", "No. Cut the 120° triangle in half and put the two halves together the other way: you get the equilateral one."],
            ["Careful", "With 120° the triangle is **not** equilateral. Don't use side 21 for all three sides."],
            ["Sum", "The two radii are 10 cm and make a right angle. What is the area of the triangle, in cm²?", "50", "{1|2} × 10 × 10", "Half a square.", [["100", "stop", "Halve it."], ["25√3", "idea", "That's for 60°."]]],
            ["Sum", "The radius is 8 cm and the angle is 60°. Find the area of the triangle, in cm², as k√3.", "16√3", "{√3|4} × 64", "64 ÷ 4 = 16.", [["64√3", "stop", "Divide by 4."], ["32", "idea", "That's for 90°."]]]
        ],
        tell: ["How do you find the triangle inside a sector?", [
            "**60°**: equilateral, **{√3|4}r²**.",
            "**90°**: **{1|2}r²**.",
            "**120°**: draw the **perpendicular** from the centre. It halves the angle and the chord. Area **{√3|4}r²**.",
            "**OM = r cos {θ|2}** and **AB = 2r sin {θ|2}**."
        ]]
    },
    {
        title: "The area of a segment",
        see: 6,
        read: [
            ["Equation", "Segment = sector − triangle", "Cut the triangle off the slice. What's left is the segment."],
            ["Worked", "A chord of a circle with radius 20 cm makes a right angle at the centre. Find the minor and the major segment (π = 3.14).", ["Sector = {1|4} × 3.14 × 400 = 314 cm²", "{90|360}."], ["Triangle = {1|2} × 20 × 20 = 200 cm²", "Right-angled."], ["Minor segment = 314 − 200 = **114 cm²**", "Sector − triangle."], ["Major segment = 1256 − 114 = **1142 cm²**", "The whole circle − the minor segment."]],
            ["Worked", "Radius 6 cm, angle 120°. Find the segment (π = 3.14, √3 = 1.73).", ["Sector = {1|3} × 3.14 × 36 = 37.68", "{120|360}."], ["Triangle = {√3|4} × 36 = 9 × 1.73 = 15.57", "From the last part."], ["37.68 − 15.57 = **22.11 cm²**", "Done."]],
            ["Table", ["Major", "Is"], ["Major **sector**", "πr² − minor **sector**"], ["Major **segment**", "πr² − minor **segment**"]],
            ["Careful", "Major **sector** and major **segment** aren't the same. The major segment is bigger, by the triangle."],
            ["Think", "Two questions in one: \"minor segment and major sector\". What do you take away from what?", "Minor segment: sector − triangle. Major sector: circle − **sector** (not − segment)."],
            ["Sum", "Radius 14 cm, angle 90°, π = {22|7}. Find the area of the minor segment in cm².", "56", "Sector 154, triangle 98.", "154 − 98.", [["154", "stop", "That's the sector. Take the triangle away."], ["252", "sign", "Take the triangle away."]]],
            ["Sum", "So what is the area of the major segment of that circle, in cm²?", "560", "616 − 56", "Circle minus minor segment.", [["462", "read", "That's the major sector. Take the segment, 56, away."]]]
        ],
        tell: ["How do you find the area of a segment?", [
            "**Segment = sector − triangle** = {θ|360} × πr² − area of △OAB.",
            "**Major segment = πr² − minor segment.**",
            "**Major sector = πr² − minor sector.**",
            "Use the **π and √3** that the question gives you."
        ]]
    },
    {
        title: "Ropes, brooches and umbrellas",
        see: { kind: 'figure', label: 'An umbrella with 8 ribs', at: { O: [210, 115], A: [305, 115], B: [277.2, 47.8], C: [210, 20], D: [142.8, 47.8], E: [115, 115], F: [142.8, 182.2], G: [210, 210], H: [277.2, 182.2] }, circles: [['O', 95]], lines: 'OA OB OC OD OE OF OG OH', put: { O: [-5, 20], C: [15, -4], G: [15, 6] }, arcs: [['AOB', '45°', 48]], steps: [['Eight ribs', '', '8 ribs make 8 equal sectors.'], ['One of them', 'OA OB', '360° ÷ 8 = 45°. So each is an eighth of the circle.']] },
        read: [
            ["Worked", "A horse is tied to a corner of a square field with sides of 20 m, by a 7 m rope. Where can it graze? How much more with a 14 m rope?", ["The corner has 90°, so it's a **quadrant**", "The rope is the radius."], ["{1|4} × {22|7} × 49 = **38.5 m²**", "With 7 m."], ["{1|4} × {22|7} × 196 = 154 m²", "With 14 m."], ["154 − 38.5 = **115.5 m²** more", "The **increase** is the difference."]],
            ["Think", "The rope is twice as long. Why is the area four times as big?", "The area has **r²**. 2² = 4."],
            ["Worked", "A brooch is a wire circle with a diameter of 28 mm and 4 diameters inside. Find the length of the wire and the area of each sector.", ["Circle: {22|7} × 28 = 88 mm", "πd."], ["4 diameters: 4 × 28 = 112 mm", "They're wire too."], ["Wire: **200 mm**", "Add."], ["4 diameters make **8** sectors", "Each diameter is two radii."], ["{1|8} × {22|7} × 196 = **77 mm²**", "An eighth of 616."]],
            ["Worked", "An umbrella has 8 ribs and opens to a flat circle of radius 42 cm. Find the area between two neighbouring ribs.", ["{1|8} × {22|7} × 1764", "45° each."], ["= **693 cm²**", "5544 ÷ 8."]],
            ["Worked", "A round table cover of radius 14 cm has six equal designs around a hexagon. What do they cost at ₹0.50 per cm² (√3 = 1.7)?", ["Each design is a **segment** with 60°", "360° ÷ 6."], ["{1|6} × 616 − {1.7|4} × 196 = 102.67 − 83.3 = 19.37 cm²", "Sector − triangle."], ["Six: 116.2 cm²", "Times 6. Round only at the end."], ["116.2 × 0.50 = **₹58.10**", "Area × rate."]],
            ["Careful", "5 **diameters** make **10** sectors, but 8 **ribs** make **8**. A diameter counts twice."],
            ["Sum", "A goat is tied to the corner of a square field with a 14 m rope. Over how many m² can it graze (π = {22|7})?", "154", "A quadrant.", "{1|4} × 616.", [["616", "stop", "Only a quarter lies inside the field."]]],
            ["Sum", "A wheel has 6 spokes and a radius of 21 cm. What is the area between two neighbouring spokes, in cm² (π = {22|7})?", "231", "60° each", "1386 ÷ 6.", [["115.5", "idea", "6 spokes make 6 sectors, not 12."]]]
        ],
        tell: ["How do you solve questions with ropes, brooches and designs?", [
            "An animal at the **corner** of a square field grazes a **quadrant**. The rope is the radius.",
            "**n ribs** make n sectors. **n diameters** make **2n** sectors.",
            "**Wire** = circumference + all the diameters.",
            "Designs around a **hexagon**: six **segments** with 60°.",
            "**Cost = area × rate.** Double the radius, and the area is **four** times as big."
        ]]
    },
    {
        title: "Formulas in disguise, and mixed shapes",
        see: { kind: 'worked', q: 'Which of these is the area of a sector of angle p and radius R?', lines: [['{p|360} × πR²', 'This is the one you know.'], ['Times {2|2}: {p|720} × 2πR²', 'Nothing changes. So this is right too!'], ['{p|180} × 2πR', 'No: that has R, not R². It\'s a length.']] },
        read: [
            "In multiple-choice questions, the formula often comes in disguise. **{p|720} × 2πR²** is the same as {p|360} × πR².",
            ["Equation", "Area of a sector = {1|2} × l × r", "l is the length of the arc. Handy when you know the arc and not the angle."],
            ["Think", "Why is that true?", "l = {θ|360} × 2πr. So {1|2} × l × r = {θ|360} × πr². The same thing."],
            ["Order", "For a shaded figure:", "Which **simple shapes** is it made of?", "Write it in words: square − 4 quadrants, for example.", "Work out each shape.", "Add or take away."],
            ["Worked", "From each corner of a 14 cm square a quadrant of radius 7 cm is cut. What is left (π = {22|7})?", ["Square: 196 cm²", "14 × 14."], ["4 quadrants = 1 whole circle: 154 cm²", "4 × {1|4}."], ["196 − 154 = **42 cm²**", "What's left."]],
            ["Careful", "Use only **one** value of π in a question: the one that's given. If nothing is said, take **{22|7}**."],
            ["Sum", "An arc is 11 cm long and the radius is 8 cm. Find the area of the sector in cm².", "44", "{1|2} × l × r", "{1|2} × 88.", [["88", "stop", "Halve it."]]],
            ["Sum", "A circle with radius 7 cm is cut out of a square with sides of 14 cm. What is left, in cm² (π = {22|7})?", "42", "196 − 154", "The circle just fits.", [["154", "stop", "That's the circle. What is left?"], ["350", "sign", "Take it away."]]]
        ],
        tell: ["What else helps with circle areas?", [
            "**{p|720} × 2πR²** is the same as {p|360} × πR².",
            "**Sector = {1|2} × arc × radius.**",
            "**Shaded figures**: write them as sums and differences of simple shapes.",
            "Four quadrants make **one circle**.",
            "Take the π you're **given**, otherwise **{22|7}**."
        ]]
    }
]);
