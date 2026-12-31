// Maths chapter 12: Surface Areas and Volumes. How this is written is explained in learn-data.js.
LearnAdd('maths', {
    id: '12',
    notes: [
        { heading: 'The formulas' },
        { table: [['Solid', 'Curved surface', 'Total surface', 'Volume'], ['Cuboid', 'none', '**2(lb + bh + hl)**', '**lbh**'], ['Cube', 'none', '**6a²**', '**a³**'], ['Cylinder', '**2πrh**', '**2πr(r + h)**', '**πr²h**'], ['Cone', '**πrl**', '**πr(r + l)**', '**{1|3}πr²h**'], ['Sphere', '**4πr²**', '**4πr²**', '**{4|3}πr³**'], ['Hemisphere', '**2πr²**', '**3πr²**', '**{2|3}πr³**']] },
        { point: 'Slant height of a cone: **l = √(r² + h²)**.' },
        { heading: 'Joined solids' },
        { point: '**Volume**: just **add** the volumes.' },
        { point: '**Surface area**: add only the surfaces you can **still see**. The faces that touch are hidden.' },
        { point: 'If a shape is **scooped out**: volumes **subtract**, but the inside of the hole **adds** to the surface.' },
        { example: 'A toy is a cone on a hemisphere, both of radius 7 cm. The cone is 24 cm high. Find its surface area.', steps: ['Slant height l = √(7² + 24²) = 25 cm', 'Cone: πrl = {22|7} × 7 × 25 = 550 cm²', 'Hemisphere: 2πr² = 2 × {22|7} × 49 = 308 cm²', 'The flat circles are hidden, so don\'t count them.'], answer: '858 cm²' },
        { heading: 'Good to know' },
        { point: 'If a solid is **melted** and made into another, the **volume stays the same**.' },
        { point: '**Canvas** for a tent = curved wall + sloping roof. There is no canvas on the floor.' },
        { point: '1 m³ = **1000 litres** and 1000 cm³ = **1 litre**.' },
        { trap: 'πrl uses the slant height l. {1|3}πr²h uses the upright height h.' },
        { trap: 'If you are given the total height, take away the radius of the hemisphere first.' },
        { remember: 'Add up in terms of π and put in {22|7} only once, at the end.' }
    ],
    cards: [
        ['Curved surface of a cylinder', '2πrh'],
        ['Volume of a cylinder', 'πr²h'],
        ['Curved surface of a cone', 'πrl'],
        ['Volume of a cone', '{1|3}πr²h'],
        ['Slant height of a cone', '√(r² + h²)'],
        ['Surface of a sphere', '4πr²'],
        ['Volume of a sphere', '{4|3}πr³'],
        ['Curved surface of a hemisphere', '2πr²'],
        ['Total surface of a solid hemisphere', '3πr²'],
        ['Volume of a hemisphere', '{2|3}πr³'],
        ['Surface of two joined solids', 'Only the parts you can still see'],
        ['A solid is melted and recast', 'Its volume stays the same'],
        ['Canvas for a tent (cylinder and cone)', '2πrh + πrl']
    ],
    questions: [
        ['The curved surface of a cone of radius 7 cm and slant height 10 cm is', ['220 cm²', '440 cm²', '154 cm²', '70 cm²'], 0, 'πrl = {22|7} × 7 × 10.'],
        ['Two cubes of edge 6 cm are joined face to face. The surface area of the new cuboid is', ['432 cm²', '360 cm²', '396 cm²', '216 cm²'], 1, 'It is 12 × 6 × 6: 2(72 + 36 + 72) = 360. Two faces are hidden.'],
        ['A cone and a cylinder have the same radius and height. Their volumes are in the ratio', ['3 : 1', '1 : 2', '1 : 3', '1 : 1'], 2, 'A cone is {1|3}πr²h.'],
        ['The total surface area of a solid hemisphere of radius r is', ['2πr²', '4πr²', 'πr²', '3πr²'], 3, 'The curved part is 2πr² and the flat circle is πr².'],
        ['A cone has a radius of 5 cm and a height of 12 cm. Its slant height is', ['13 cm', '17 cm', '7 cm', '60 cm'], 0, '√(25 + 144) = 13.'],
        ['The volume of a hemisphere of radius 3 cm is', ['36π cm³', '18π cm³', '9π cm³', '27π cm³'], 1, '{2|3}π × 27 = 18π.'],
        ['A cone stands on a hemisphere. Both have radius r, and the cone\'s height is also r. The volume is', ['{1|3}πr³', '{2|3}πr³', 'πr³', '2πr³'], 2, '{1|3}πr³ + {2|3}πr³ = πr³.'],
        ['A sharpened pencil is a combination of', ['A cone and a hemisphere', 'Two cones', 'A sphere and a cylinder', 'A cylinder and a cone'], 3, 'The body is a cylinder and the point is a cone.'],
        ['The biggest sphere that can be cut out of a cube of side 10 cm has a radius of', ['5 cm', '10 cm', '5√2 cm', '2.5 cm'], 0, 'Its diameter is the side of the cube.'],
        ['The volumes of two spheres are in the ratio 8 : 27. Their surface areas are in the ratio', ['8 : 27', '4 : 9', '2 : 3', '16 : 81'], 1, 'The radii are in the ratio 2 : 3, and area goes with r².'],
        ['When two solids are joined together, the new surface area is', ['The sum of both total surface areas', 'More than the sum', 'Less than the sum', 'Always double'], 2, 'The faces that touch are hidden.'],
        ['A medicine capsule is usually made of', ['A cylinder and two cones', 'Two hemispheres', 'A cylinder and a cone', 'A cylinder and two hemispheres'], 3, 'It has a rounded end on each side.'],
        ['A metal sphere of radius 6 cm is melted and made into a cylinder of radius 4 cm. The height of the cylinder is', ['18 cm', '12 cm', '9 cm', '27 cm'], 0, '{4|3}π × 216 = 288π, and 288π ÷ 16π = 18.'],
        ['The inside of a hemispherical bowl of radius 7 cm has an area of', ['154 cm²', '308 cm²', '462 cm²', '616 cm²'], 1, '2πr² = 2 × {22|7} × 49.'],
        ['The volume of a cylinder of radius 7 cm and height 10 cm is', ['440 cm³', '770 cm³', '1540 cm³', '3080 cm³'], 2, '{22|7} × 49 × 10.'],
        ['The radius of a cone is doubled, and its height stays the same. Its volume becomes', ['2 times as big', '8 times as big', '6 times as big', '4 times as big'], 3, 'The volume depends on r², and 2² = 4.'],
        ['A tent is a cylinder with a cone on top. The canvas needed is', ['2πrh + πrl', '2πrh + πrl + πr²', 'πr²h + πrl', '2πr(r + h) + πrl'], 0, 'The wall and the roof. There is no canvas on the floor or between the two parts.'],
        ['Assertion (A): When two equal cubes are joined face to face, the surface area is the sum of their two surface areas. Reason (R): The two faces that touch are hidden.', ['Both are true, and R explains A', 'Both are true, but R doesn\'t explain A', 'A is true, but R is false', 'A is false, but R is true'], 3, 'It is 10a², not 12a², exactly because two faces are hidden.']
    ],
    written: [
        [2, 'Two cubes, each with a volume of 125 cm³, are joined end to end. Find the surface area of the cuboid.', ['Each edge is **5 cm**, so the cuboid is 10 × 5 × 5.', '2(50 + 25 + 50) = **250 cm²**']],
        [2, 'A solid is a cone standing on a hemisphere, both of radius 3 cm. The cone is 7 cm high. Find the volume in terms of π.', ['Cone: {1|3}π × 9 × 7 = **21π cm³**', 'Hemisphere: {2|3}π × 27 = 18π cm³. Total = **39π cm³**']],
        [3, 'A toy is a cone on a hemisphere of the same radius, 5 cm. The whole toy is 17 cm high. Find its surface area. (Use π = 3.14)', ['Height of the cone = 17 − 5 = **12 cm**, so l = √(25 + 144) = **13 cm**', 'Surface = πrl + 2πr² = 65π + 50π = **115π**', '= **361.1 cm²**']],
        [3, 'A capsule is a cylinder with a hemisphere at each end. It is 20 mm long and 6 mm across. Find its surface area and volume in terms of π.', ['r = 3 mm, so the cylinder is 20 − 6 = **14 mm** long.', 'Surface = 2π × 3 × 14 + 4π × 9 = **120π mm²**', 'Volume = π × 9 × 14 + {4|3}π × 27 = **162π mm³**']],
        [3, 'From a solid cylinder of radius 5 cm and height 12 cm, a cone of the same radius and height is scooped out. Find the volume and the total surface area that are left, in terms of π.', ['Volume = 300π − 100π = **200π cm³**', 'Slant height = √(25 + 144) = **13 cm**', 'Surface = wall + base + inside of the cone = 120π + 25π + 65π = **210π cm²**']],
        [3, 'A hemisphere of diameter 14 cm is scooped out of one face of a cube of side 14 cm. Find the surface area of the solid that is left.', ['Cube: 6 × 14² = **1176 cm²**', 'A circle **πr²** is lost, but the curved **2πr²** is gained. So add πr² = 154 cm².', '1176 + 154 = **1330 cm²**']],
        [4, 'Case study: A water tank is a cylinder with a hemisphere at the bottom. Both have a radius of 3 m, and the cylinder is 10 m high. Give answers in terms of π. (i) Find the volume of the cylinder. (ii) How much water can the whole tank hold? (iii) The outside is painted, but not the flat lid. What area is painted? (iv) How many times as much water does the cylinder hold as the hemisphere?', ['(i) π × 9 × 10 = **90π m³**', '(ii) 90π + {2|3}π × 27 = **108π m³**', '(iii) 2π × 3 × 10 + 2π × 9 = **78π m²**', '(iv) 90π ÷ 18π = **5**']],
        [5, 'A tent is a cylinder with a cone on top. Its diameter is 14 m, the cylinder is 4 m high, and the slant height of the cone is 10 m. Find the canvas needed, and its cost at ₹150 per m².', ['r = **7 m**, and the canvas covers only the **curved surfaces**.', 'Wall: 2πrh = 2 × {22|7} × 7 × 4 = **176 m²**', 'Roof: πrl = {22|7} × 7 × 10 = **220 m²**', 'Canvas = **396 m²**', 'Cost = 396 × 150 = **₹59,400**']],
        [5, 'A boiler is a cylinder 10 m long with a hemisphere at each end. Its radius is 3.5 m. Find its surface area and its volume.', ['The two hemispheres make **one whole sphere**.', 'Curved surface of the cylinder: 2 × {22|7} × 3.5 × 10 = **220 m²**', 'Sphere: 4 × {22|7} × 3.5² = 154 m². Total surface = **374 m²**', 'Volumes: cylinder = {22|7} × 3.5² × 10 = **385 m³**, sphere = {4|3} × {22|7} × 3.5³ = **179.67 m³**', 'Total volume = **564.67 m³** (about)']]
    ],
    lesson: {
        steps: [
            {
                title: 'Everything is made of simple shapes',
                say: ['An ice cream, a tent, a pencil, a medicine capsule. They look complicated, but each one is just two or three **simple solids** stuck together. If you can spot the pieces, you already know the formulas.'],
                see: { kind: 'sort', groups: ['Cone + hemisphere', 'Cylinder + cone', 'Cylinder + hemispheres'], items: [['A scoop of ice cream in a cone', 0, 'A rounded top on a cone.'], ['A circus tent', 1, 'A round wall with a pointed roof.'], ['A medicine capsule', 2, 'A tube with two rounded ends.'], ['A sharpened pencil', 1, 'A cylinder with a point.'], ['A spinning top', 0, 'Rounded on top and pointed below.'], ['A gas tanker', 2, 'A long cylinder with rounded ends.']], done: 'Always name the pieces first.' },
                ask: ['A rocket model has a round body and a pointed nose. It is a', ['Sphere and a cone', 'Cylinder and a hemisphere', 'Cube and a cone', 'Cylinder and a cone'], 3, 'Round body, pointed nose.', 'The body is a cylinder and the nose is a cone.']
            },
            {
                title: 'Surface: what can you touch?',
                say: [
                    'Imagine painting the solid. You paint only what your brush can **reach**. Where two pieces are stuck together, the flat faces are hidden inside, so they get no paint.',
                    'Pull them apart and see what was hiding.'
                ],
                see: { kind: 'solid', shapes: ['toy', 'tent', 'capsule'] },
                ask: ['A cone sits on a hemisphere of the same radius. The surface area is', ['πrl + 3πr²', 'πrl + 2πr²', 'πrl + πr² + 2πr²', 'πr²h + 2πr²'], 1, 'Two curved surfaces, and no flat circles.', 'The curved cone and the curved hemisphere.']
            },
            {
                title: 'Working out a surface',
                say: ['Three steps: find the **slant height** if there is a cone, write each curved surface **in terms of π**, then add. Put in the value of π at the very end.'],
                see: { kind: 'worked', q: 'A cone 8 cm high sits on a hemisphere. Both have a radius of 6 cm. Find the surface area.', lines: [['l = √(6² + 8²) = 10 cm', 'The slant height comes first.'], ['Cone: π × 6 × 10 = 60π', 'πrl, only the curved part.'], ['Hemisphere: 2π × 6² = 72π', '2πr², only the curved part.'], ['Total = 132π cm²', 'The two flat circles are hidden.']] },
                ask: ['The curved surface of a cone uses', ['The slant height', 'The upright height', 'Both heights', 'Neither'], 0, 'Is the surface sloping or upright?', 'πrl: l runs along the slope.']
            },
            {
                title: 'Volume is easier',
                say: ['How much clay is in the whole toy? The clay in the cone **plus** the clay in the hemisphere. Nothing is hidden, because all of it is still there. So volumes **just add**.'],
                see: { kind: 'worked', q: 'Find the volume of the same solid: r = 6 cm, cone height 8 cm.', lines: [['Cone: {1|3}π × 36 × 8 = 96π', 'Use the upright height here, not the slant.'], ['Hemisphere: {2|3}π × 216 = 144π', '6³ = 216.'], ['Total = 240π cm³', 'Just add.']] },
                ask: ['A cone has a volume of 30 cm³. A cylinder with the same radius and height has', ['10 cm³', '60 cm³', '90 cm³', '30 cm³'], 2, 'A cone is one third of the cylinder.', '3 × 30 = 90.']
            },
            {
                title: 'Scooping a piece out',
                say: [
                    'Now drill a cone out of a cylinder. There is less wood, so the **volume goes down**. But what about the surface? Lift the cone out and look inside. There is a **new wall** that you can touch!',
                    'So the surface area goes **up**.'
                ],
                see: { kind: 'solid', shapes: ['scoop'] },
                ask: ['A hemisphere is scooped out of a block. The surface area', ['Goes down', 'Becomes 0', 'Stays the same', 'Goes up'], 3, 'You lose a flat circle, πr², but gain a curved bowl, 2πr².', 'You gain more than you lose.']
            },
            {
                title: 'Watch out for the total height',
                say: ['Questions like to give you the height of the **whole** thing. A hemisphere is as tall as its **radius**, so take that away to get the height of the other piece. If there is one at each end, take it away twice.'],
                see: { kind: 'worked', q: 'A capsule is 14 mm long and 4 mm across. How long is its cylinder part?', lines: [['r = 2 mm', 'Half of 4.'], ['Each rounded end is 2 mm long', 'A hemisphere is as deep as its radius.'], ['14 − 2 − 2', 'Take away both ends.'], ['10 mm', 'Now use h = 10 for the cylinder.']] },
                ask: ['A cone stands on a hemisphere of radius 4 cm. The total height is 11 cm. The cone is', ['7 cm high', '11 cm high', '3 cm high', '15 cm high'], 0, 'How tall is the hemisphere?', '11 − 4 = 7.']
            }
        ],
        recap: [
            'Spot the **simple solids** first.',
            'Surface: only what you can **touch**.',
            'Volume: just **add**. Scooped out: **subtract**.',
            'A hole **adds** surface area.',
            'Cone: **l** for the surface, **h** for the volume.',
            'Total height given? Take away the **radius** of each rounded end.'
        ]
    }
});
