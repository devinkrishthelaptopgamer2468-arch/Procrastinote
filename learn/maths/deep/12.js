// Learn deeply, Maths chapter 12: Surface Areas and Volumes. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('maths', '12', [
    {
        title: "The solids you already know",
        see: { kind: 'sort', groups: ['An area (cm²)', 'A volume (cm³)'], items: [['πr²h', 1, 'Three lengths multiplied: r, r and h.'], ['2πrh', 0, 'Two lengths: r and h.'], ['{2|3}πr³', 1, 'r three times.'], ['πrl', 0, 'r and l.'], ['4πr²', 0, 'r twice.'], ['{1|3}πr²h', 1, 'r, r and h.']], done: 'Count the lengths. Two make an area, three make a volume.' },
        read: [
            ["Table", ["Solid", "Curved surface (CSA)", "Total surface (TSA)", "Volume"], ["**Cuboid**", "2h(l + b)", "2(lb + bh + hl)", "l × b × h"], ["**Cube**", "4a²", "6a²", "a³"], ["**Cylinder**", "2πrh", "2πr(r + h)", "πr²h"], ["**Cone**", "πrl", "πr(r + l)", "{1|3}πr²h"], ["**Sphere**", "4πr²", "4πr²", "{4|3}πr³"], ["**Hemisphere**", "2πr²", "3πr²", "{2|3}πr³"]],
            ["Equation", "l = √(r² + h²)", "The **slant height** of a cone. Pythagoras on the radius and the height."],
            ["Think", "Why is a hemisphere's total surface 3πr² and not 2πr²?", "The curved part is half a sphere: 2πr². The flat circle on top adds **πr²**."],
            ["Example", "How a cone and a cylinder belong together: with the same base and height, three cones of sand fill one cylinder. That's the **{1|3}**."],
            ["Careful", "**Curved** surface needs the **slant** height l. **Volume** needs the **upright** height h."],
            ["Sum", "A cone has the radius 7 cm and the height 24 cm. Find its slant height in cm.", "25", "√(49 + 576)", "√(625).", [["31", "idea", "Square them first."], ["√(527)", "sign", "Add: l is the longest side."]]],
            ["Sum", "Find the curved surface of that cone in cm² (π = {22|7}).", "550", "πrl", "{22|7} × 7 × 25.", [["528", "idea", "Use the slant height 25, not 24."], ["704", "read", "That's the total surface."]]]
        ],
        tell: ["Give the surface areas and volumes of the basic solids.", [
            "**Cylinder**: CSA 2πrh, volume πr²h.",
            "**Cone**: CSA πrl with **l = √(r² + h²)**, volume {1|3}πr²h.",
            "**Sphere**: 4πr², {4|3}πr³. **Hemisphere**: CSA 2πr², TSA 3πr², volume {2|3}πr³.",
            "**Cube**: 6a², a³. **Cuboid**: 2(lb + bh + hl), lbh.",
            "Areas have **two** lengths, volumes **three**."
        ]]
    },
    {
        title: "Joining solids: what you can still touch",
        see: 2,
        read: [
            ["List", "Most real things are two solids stuck together:", "an oil **tanker**: a cylinder with two hemispheres", "a **test tube**: a cylinder and a hemisphere", "a **tent**: a cylinder and a cone", "a round-bottomed **toy**: a cone and a hemisphere"],
            ["Words", ["Surmounted by", "With this on **top**. A cylinder surmounted by a cone has the cone on top."], ["Mounted on", "Standing on"], ["Depression or cavity", "A hollow that was cut out"], ["Inverted cone", "A cone with its tip **down**, like an ice cream cone"]],
            ["Think", "You glue a cone onto a hemisphere. Which part of their surfaces disappears?", "The **two flat circles**. They're inside now, and nobody can paint them."],
            ["Equation", "Surface of the toy = CSA of the cone + CSA of the hemisphere", "**Not** the sum of the two total surfaces."],
            ["Example", "The tanker: CSA of one hemisphere + CSA of the cylinder + CSA of the other hemisphere."],
            ["Order", "For every surface question:", "Imagine painting the solid. Or dip it in paint.", "List the parts that get **wet**.", "Write them in words, then in formulas.", "Take out what they share, like πr."],
            ["Worked", "Two cubes with 5 cm edges are glued together. Find the surface of the cuboid.", ["It's 10 cm by 5 cm by 5 cm", "Only the length has doubled."], ["2(10 × 5 + 5 × 5 + 5 × 10) = **250 cm²**", "2 × 125."], ["Not 2 × 150 = 300", "Two faces of 25 cm² have disappeared."]],
            ["Sum", "Two cubes have a volume of 27 cm³ each and are joined end to end. Find the surface area of the cuboid in cm².", "90", "Each edge is 3 cm. So 6 by 3 by 3.", "2(18 + 9 + 18).", [["108", "idea", "That's 2 × 54. Two faces disappear inside."], ["54", "read", "That's one cube."]]],
            ["Check", "A hemisphere stands on a cylinder with the same radius, and the cylinder's base is on the ground. Which parts can be painted from the outside (not the ground)?", ["TSA of both", "CSA of both", "TSA of the hemisphere + CSA of the cylinder", "Only the cylinder"], 1, "The circle between them is hidden, and the base stands on the ground."]
        ],
        tell: ["How do you find the surface area of a combined solid?", [
            "Break it into **solids you know**.",
            "Add only the surfaces you can **still see or touch**. The joined faces **disappear**.",
            "**Cone + hemisphere**: CSA + CSA.",
            "**Tanker or capsule**: CSA of the cylinder + two CSAs of hemispheres.",
            "It is **not** the sum of the total surface areas."
        ]]
    },
    {
        title: "Toys, tops and tents",
        see: 3,
        read: [
            ["Worked", "A toy is a cone on a hemisphere, both with a radius of 7 cm. The whole toy is 31 cm high. Find its surface area (π = {22|7}).", ["Height of the cone: 31 − 7 = 24 cm", "The hemisphere is exactly **r** high. This is where most marks are lost."], ["l = √(49 + 576) = 25 cm", "Slant height."], ["Cone: {22|7} × 7 × 25 = 550 cm²", "πrl."], ["Hemisphere: 2 × {22|7} × 49 = 308 cm²", "2πr²."], ["Together: **858 cm²**", "Add the two curved surfaces."]],
            ["Worked", "A tent is a cylinder 3 m high with a cone on top. The radius is 7 m and the slant height 10 m. How much canvas, and what does it cost at ₹400 per m²?", ["Cylinder: 2 × {22|7} × 7 × 3 = 132 m²", "Only the wall."], ["Cone: {22|7} × 7 × 10 = 220 m²", "l is given."], ["Canvas: **352 m²**", "**No floor**: the base isn't covered with canvas."], ["352 × 400 = **₹1,40,800**", "Area × rate."]],
            ["Think", "A spinning top has a diameter of 3.5 cm and is 5 cm high. How high is its cone?", "The radius is 1.75, and the hemisphere is as high as its radius. So 5 − 1.75 = **3.25 cm**."],
            ["Careful", "**Diameter or radius?** Underline it. Halve the diameter before you do anything else."],
            ["Sum", "A toy is a cone on a hemisphere of radius 3.5 cm. It's 15.5 cm high in all. How high is the cone, in cm?", "12", "The hemisphere is 3.5 cm high.", "15.5 − 3.5.", [["8.5", "idea", "Take away the radius, not the diameter."], ["15.5", "stop", "Take away the hemisphere."]]],
            ["Sum", "So what is that toy's surface area, in cm² (π = {22|7})?", "214.5", "l = √(144 + 12.25) = 12.5", "137.5 + 77.", [["137.5", "stop", "That's the cone. Add the hemisphere."], ["77", "stop", "That's the hemisphere. Add the cone."], ["253", "idea", "Leave out the circle between them."]]]
        ],
        tell: ["How do you find the surface of a toy or a tent?", [
            "**Height of the cone = total height − radius** of the hemisphere.",
            "**l = √(r² + h²)**.",
            "Toy: **πrl + 2πr²**.",
            "Tent: **2πrh + πrl**, without the floor.",
            "**Cost = area × rate.** Watch **diameter and radius**."
        ]]
    },
    {
        title: "A hemisphere on a cube",
        see: { kind: 'worked', q: 'A cube with 10 cm edges has a hemisphere of diameter 7 cm on top. Find the surface.', lines: [['Cube: 6 × 100 = 600 cm²', 'All six faces.'], ['− πr²', 'The circle under the hemisphere is covered.'], ['+ 2πr²', 'The dome is new.'], ['600 + πr² = 600 + 38.5 = 638.5 cm²', '−1 + 2 = +1.']] },
        read: [
            ["Equation", "Surface = 6a² − πr² + 2πr² = 6a² + πr²", "Cube, minus the covered circle, plus the dome."],
            ["Think", "You **scoop out** a hemisphere instead of putting one on. Does the surface get smaller?", "No! It's the **same**: 6a² − πr² + 2πr². You lose the circle, and you get the inside of the bowl."],
            ["Worked", "A hemisphere as big as possible stands on a cube with 14 cm edges. Find its diameter and the surface.", ["The greatest diameter is **14 cm**", "It can't be wider than the face."], ["6 × 196 + {22|7} × 49", "6a² + πr², with r = 7."], ["1176 + 154 = **1330 cm²**", "Done."]],
            ["Worked", "A hemisphere of diameter l is cut out of a cube with edge l. Find the surface in terms of l.", ["r = {l|2}", "The diameter is the edge."], ["6l² + π × {l²|4}", "6a² + πr²."], ["= **{l²|4}(24 + π)**", "Take out {l²|4}."]],
            ["Careful", "Don't add 3πr² for the hemisphere. Its flat face is glued on."],
            ["Sum", "A cube with 7 cm edges has the largest possible hemisphere on top. Find the surface in cm² (π = {22|7}).", "332.5", "6 × 49 + {22|7} × 3.5²", "294 + 38.5.", [["371", "idea", "Take the covered circle away: + πr², not + 2πr²."], ["294", "stop", "That's the cube alone."], ["255.5", "sign", "The surface grows by πr²."]]]
        ],
        tell: ["What is the surface of a cube with a hemisphere on it or in it?", [
            "**6a² − πr² + 2πr² = 6a² + πr²**.",
            "It's the **same** if the hemisphere is **scooped out**.",
            "The **greatest diameter** of the hemisphere is the **edge** of the cube."
        ]]
    },
    {
        title: "When the edges don't match: a rocket",
        see: { kind: 'figure', label: 'A cone on a narrower cylinder', at: { A: [210, 20], B: [160, 95], C: [260, 95], D: [180, 95], E: [240, 95], F: [180, 210], G: [240, 210] }, lines: 'AB AC BC DF EG FG', put: { A: [0, -12], B: [-13, 0], C: [13, 0], D: [11, 14], E: [-11, 14], F: [-13, 4], G: [13, 4] }, steps: [['The rocket', '', 'A cone on a cylinder, and the cone is wider.'], ['Orange', '*ABC', 'The cone: its curved surface, and the ring that sticks out underneath.'], ['The ring', '*BD *EC', 'Base of the cone − base of the cylinder.'], ['Yellow', 'DF EG FG', 'The cylinder: its curved surface and the circle at the bottom.']] },
        read: [
            "If the cone is **wider** than the cylinder, a **ring** of its base stays visible.",
            ["Equation", "Ring = πR² − πr²", "Big circle − small circle."],
            ["Worked", "A toy rocket is a cone (radius 5 cm, height 12 cm) on a cylinder (radius 3 cm, height 20 cm). The cone is painted orange and the cylinder yellow. Find both areas (π = 3.14).", ["l = √(25 + 144) = 13 cm", "The slant height of the cone."], ["Orange = πRl + πR² − πr²", "Curved surface + the ring."], ["= 3.14 × (65 + 25 − 9) = **254.34 cm²**", "3.14 × 81."], ["Yellow = 2πrh + πr²", "Curved surface + **one** circle, at the bottom."], ["= 3.14 × (120 + 9) = **405.06 cm²**", "3.14 × 129."]],
            ["Think", "Why does the cylinder get only one circle?", "Its upper circle is hidden under the cone. Only the bottom one shows."],
            ["Careful", "If the whole rocket is 32 cm high and the cone 12 cm, the cylinder is **20 cm**. Take it away first."],
            ["Sum", "A cone with radius 4 cm stands on a cylinder with radius 3 cm. What is the area of the ring, in cm² (π = {22|7})?", "22", "π(16 − 9)", "{22|7} × 7.", [["22/7", "idea", "(4 − 3)² isn't 4² − 3²."], ["78.57", "sign", "Take the small circle away."]]]
        ],
        tell: ["How do you find the surface if the two solids have different radii?", [
            "A **ring** stays visible: **πR² − πr²**.",
            "**Cone part**: πRl + ring.",
            "**Cylinder part**: 2πrh + **one** circle.",
            "Height of the cylinder = total height − height of the cone."
        ]]
    },
    {
        title: "Hollowed-out solids",
        see: 5,
        read: [
            ["Think", "You drill a cone-shaped hole into a cylinder. Does the solid have more surface than before, or less?", "**More**, usually. You lose a circle, but you gain the whole inside of the cone."],
            ["Worked", "A cone of the same height and radius is hollowed out of a cylinder 24 cm high with a radius of 7 cm. Find the surface of what's left (π = {22|7}).", ["l = √(49 + 576) = 25 cm", "The cavity is a cone."], ["Outside wall: 2 × {22|7} × 7 × 24 = 1056 cm²", "2πrh."], ["Bottom: 154 cm²", "πr². The top circle is gone."], ["Inside of the cone: {22|7} × 7 × 25 = 550 cm²", "πrl."], ["Together: **1760 cm²**", "Three parts."]],
            ["Worked", "A hemisphere is scooped out of each end of a cylinder 20 cm high with a radius of 7 cm. Find the surface.", ["Wall: 2 × {22|7} × 7 × 20 = 880 cm²", "**No** flat circles are left."], ["Two bowls: 2 × 2 × {22|7} × 49 = 616 cm²", "Together a sphere: 4πr²."], ["**1496 cm²**", "Add."]],
            ["Worked", "A bird bath is a cylinder 1 m high with a radius of 35 cm and a hemispherical bowl in the top. Find its surface.", ["h = 100 cm", "**One unit** for everything."], ["2πrh + 2πr² = 2πr(h + r)", "Wall + bowl. It stands on the ground."], ["2 × {22|7} × 35 × 135 = 29700 cm² = **2.97 m²**", "1 m² = 10,000 cm²."]],
            ["Example", "A bowl-shaped vessel, hemisphere below and cylinder above, 17 cm high with a radius of 7 cm: the **inner** surface is 2πr² + 2πr × 10 = 308 + 440 = **748 cm²**."],
            ["Careful", "**1 m² = 10,000 cm²**, not 100. Change the lengths first, and it can't go wrong."],
            ["Sum", "A cylinder 10 cm high with a radius of 3.5 cm has a hemisphere scooped out of each end. Find its surface in cm² (π = {22|7}).", "374", "220 + 154", "2πrh + 4πr².", [["220", "stop", "That's the wall. Add the two bowls."], ["297", "calc", "There are two bowls."], ["66", "sign", "Add the bowls. They're surface too."]]]
        ],
        tell: ["How do you find the surface of a hollowed-out solid?", [
            "The **inside** of the hole **counts**.",
            "Cylinder with a cone cut out: **2πrh + πr² + πrl**.",
            "Hemispheres scooped out of both ends: **2πrh + 4πr²**.",
            "Bird bath: **2πr(h + r)**.",
            "Use **one unit**. 1 m² = 10,000 cm²."
        ]]
    },
    {
        title: "Volumes: simply add",
        see: 6,
        read: [
            ["Think", "When you join solids, some surface disappears. Does any **volume** disappear?", "No. Both pieces are still completely there. So for volumes you simply **add**, and for holes you take away."],
            ["Worked", "A solid is a cone standing on a hemisphere, both with a radius of 1 cm. The cone is 1 cm high. Find the volume in terms of π.", ["Cone: {1|3}π × 1 × 1 = {π|3}", "{1|3}πr²h."], ["Hemisphere: {2|3}π × 1 = {2π|3}", "{2|3}πr³."], ["Together: **π cm³**", "\"In terms of π\" means: leave π as it is."]],
            ["Worked", "A capsule-shaped sweet is 7 cm long with a diameter of 4.2 cm. 30% of it is syrup. How much syrup is in 10 of them?", ["r = 2.1, cylinder: 7 − 2 × 2.1 = 2.8 cm", "**Two** hemispheres, so take r away twice."], ["Cylinder: {22|7} × 4.41 × 2.8 = 38.81 cm³", "πr²h."], ["Two hemispheres = a sphere: {4|3} × {22|7} × 9.261 = 38.81 cm³", "{4|3}πr³."], ["One: 77.62. Ten: 776.2 cm³", "Add, then times 10."], ["30% of it: about **233 cm³**", "× 0.3."]],
            ["Worked", "A model is a cylinder with a cone at each end. It's 26 cm long with a diameter of 7 cm, and each cone is 6 cm high. Find the volume.", ["Cylinder: 26 − 12 = 14 cm", "Take away both cones."], ["{22|7} × 12.25 × 14 = 539 cm³", "The cylinder."], ["2 × {1|3} × {22|7} × 12.25 × 6 = 154 cm³", "Both cones."], ["**693 cm³**", "Add."]],
            ["Careful", "Work out the **length of the cylinder** first: total length minus **two** radii, or two cones."],
            ["Sum", "A toy is a cone on a hemisphere. The radius and the height of the cone are both 3 cm. Its volume is kπ cm³. Find k.", "27", "{1|3} × 9 × 3 + {2|3} × 27", "9 + 18.", [["9", "stop", "That's the cone. Add the hemisphere."], ["18", "stop", "That's the hemisphere. Add the cone."], ["45", "idea", "A hemisphere is {2|3}πr³, not {4|3}πr³."]]],
            ["Sum", "A capsule is 20 mm long with a diameter of 7 mm. How long is its cylinder part, in mm?", "13", "Two hemispheres, each 3.5 mm.", "20 − 7.", [["16.5", "calc", "There are two hemispheres."], ["6", "idea", "Each is 3.5 mm long, not 7."]]]
        ],
        tell: ["How do you find the volume of a combined solid?", [
            "**Add** the volumes. Nothing disappears.",
            "For **holes**, subtract.",
            "**Cone + hemisphere = {1|3}πr²h + {2|3}πr³**.",
            "**Two hemispheres = one sphere**.",
            "Cylinder in a capsule: **total length − 2r**.",
            "**In terms of π**: don't put in a number for π."
        ]]
    },
    {
        title: "Sheds, glasses and pen stands",
        see: { kind: 'worked', q: 'A glass has a diameter of 6 cm and is 10 cm high, but its bottom is raised like a hemisphere. What does it really hold? (π = 3.14)', lines: [['It looks like π × 9 × 10 = 282.6 cm³', 'The apparent capacity.'], ['The bump: {2|3} × 3.14 × 27 = 56.52 cm³', 'A hemisphere of radius 3.'], ['282.6 − 56.52 = 226.08 cm³', 'The actual capacity.']] },
        read: [
            ["Words", ["Apparent capacity", "What it **seems** to hold"], ["Actual capacity", "What it **really** holds: apparent − the bump"]],
            ["Worked", "A shed is a cuboid 14 m wide, 20 m long and 6 m high, with a half cylinder on top. How much air does it hold? The machines take 500 m³, and there are 30 workers with 0.1 m³ each.", ["Cuboid: 14 × 20 × 6 = 1680 m³", "l × b × h."], ["Half cylinder: {1|2} × {22|7} × 49 × 20 = 1540 m³", "Its **diameter** is the width, and its length is 20 m."], ["Empty: **3220 m³**", "Add."], ["Machines and workers: 500 + 30 × 0.1 = 503 m³", "They take up space."], ["Air left: **2717 m³**", "Take it away."]],
            ["Worked", "A wooden pen stand is 12 cm by 8 cm by 5 cm, with three cone-shaped holes of radius 0.7 cm, 3 cm deep. How much wood is in it?", ["Block: 480 cm³", "12 × 8 × 5."], ["One hole: {1|3} × {22|7} × 0.49 × 3 = 1.54 cm³", "A cone."], ["480 − 3 × 1.54 = **475.38 cm³**", "Take away **all** the holes."]],
            ["Worked", "A toy is a cone (height 3 cm) on a hemisphere, both with radius 3 cm. A cylinder just fits around it. How much bigger is the cylinder?", ["Toy: 9π + 18π = 27π", "As before."], ["Cylinder: radius 3, height 3 + 3 = 6, so 54π", "**Circumscribes** means it fits exactly around."], ["54π − 27π = **27π cm³**", "Here it's exactly twice the toy."]],
            ["Think", "Which part of the shed is the height of the half cylinder?", "Its **length**, 20 m. The cylinder is lying on its side."],
            ["Sum", "A glass would hold 300 cm³ if its bottom were flat. The bump takes {2|3}π × 2³ cm³ = 16.75 cm³. What does it really hold, in cm³?", "283.25", "Take the bump away.", "300 − 16.75.", [["316.75", "sign", "The bump makes it smaller."]]],
            ["Sum", "A half cylinder has a diameter of 7 m and a length of 10 m. Find its volume in m³ (π = {22|7}).", "192.5", "{1|2} × {22|7} × 3.5² × 10", "Half of 385.", [["385", "stop", "It's only half a cylinder."], ["770", "idea", "7 is the diameter. The radius is 3.5."]]]
        ],
        tell: ["How do you solve questions about sheds, glasses and holes?", [
            "**Actual capacity = apparent capacity − raised part.**",
            "A **half cylinder** roof: **{1|2}πr²h**. h is the length of the shed.",
            "Air left = volume − machines − people.",
            "**Holes**: subtract all of them.",
            "A cylinder that **circumscribes** a solid has the same radius and the same total height."
        ]]
    },
    {
        title: "Water that flows out, and heavy poles",
        see: { kind: 'worked', q: 'A cone full of water is 9 cm deep with a radius of 6 cm. Small balls of radius 0.5 cm are dropped in, and a quarter of the water flows out. How many balls?', lines: [['Water: {1|3}π × 36 × 9 = 108π', 'The cone.'], ['Flowed out: {1|4} × 108π = 27π', 'That is the space the balls take.'], ['One ball: {4|3}π × {1|8} = {π|6}', '0.5³ = {1|8}.'], ['27π ÷ {π|6} = 162 balls', 'π cancels.']] },
        read: [
            ["Equation", "Water that flows out = volume of what you put in", "If the vessel was full to the brim."],
            ["Equation", "Number of pieces = {total volume|volume of one piece}", "π nearly always cancels, so keep it as π."],
            ["Worked", "A solid of a cone (height 12 cm) on a hemisphere, both with radius 6 cm, is put into a cylinder full of water. The cylinder has the radius 6 cm and the height 18 cm. How much water is left?", ["Cylinder: π × 36 × 18 = 648π", "Full."], ["Solid: {1|3}π × 36 × 12 + {2|3}π × 216 = 144π + 144π = 288π", "It pushes out that much."], ["Left: **360π cm³**", "About 1131 cm³."]],
            ["Worked", "An iron pole is a cylinder 200 cm high with a radius of 10 cm, with a second cylinder on top, 50 cm high with a radius of 6 cm. 1 cm³ of iron weighs 8 g. Find the mass (π = 3.14).", ["3.14 × (100 × 200 + 36 × 50)", "Take out π."], ["= 3.14 × 21800 = 68452 cm³", "The volume."], ["68452 × 8 = 547616 g", "Mass = volume × mass of 1 cm³."], ["= **547.6 kg**", "1 kg = 1000 g."]],
            ["Worked", "A glass flask is a sphere of radius 6 cm with a neck 7 cm long and 2 cm wide. A child says it holds 926 cm³. Right? (π = 3.14)", ["Sphere: {4|3} × 3.14 × 216 = 904.32 cm³", "{4|3}πr³."], ["Neck: 3.14 × 1 × 7 = 21.98 cm³", "2 cm is the diameter."], ["Together: 926.3 cm³, so **yes**, nearly", "Say your own value in the answer."]],
            ["Table", ["To change", "Do"], ["1 litre", "= **1000 cm³**"], ["1 m³", "= **1000 litres**"], ["g to kg", "÷ 1000"]],
            ["Think", "Do the balls have to be round for the water trick?", "No. Anything that goes under pushes out exactly its own volume. That's how you can measure the volume of a stone."],
            ["Sum", "How many balls of radius 1 cm can be made from a ball of radius 3 cm?", "27", "{4|3}π × 27 ÷ ({4|3}π × 1)", "3³.", [["3", "idea", "Cube the radius: 3³."], ["9", "idea", "That's 3². Volumes need r³."]]],
            ["Sum", "A solid of volume 288π cm³ goes into a full cylinder of volume 648π cm³. The water left is kπ cm³. Find k.", "360", "648 − 288", "The solid pushes its own volume out.", [["288", "read", "That's what flowed out."]]]
        ],
        tell: ["How do you solve questions with water, pieces and mass?", [
            "**Water that flows out = volume of the solid** put in.",
            "**Number of pieces = {total volume|volume of one}**. Keep **π** and cancel it.",
            "**Mass = volume × mass of 1 cm³.**",
            "**1 litre = 1000 cm³**, 1 m³ = 1000 litres.",
            "Flask = sphere + cylinder neck."
        ]]
    }
]);
