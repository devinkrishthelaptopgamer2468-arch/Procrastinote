// Science chapter 9: Light - Reflection and Refraction. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '9',
    notes: [
        { heading: 'Reflection' },
        { point: '**Laws**: angle of incidence = angle of reflection. The incident ray, the normal and the reflected ray are in the **same plane**.' },
        { point: '**Plane mirror**: virtual, upright, same size, as far behind as the object is in front, and left and right are swapped.' },
        { heading: 'Spherical mirrors' },
        { point: '**Concave** curves inwards (converging). **Convex** bulges outwards (diverging).' },
        { point: '**P** = pole, **C** = centre of curvature, **F** = focus. **R = 2f**.' },
        { table: [['Object (concave mirror)', 'Image', 'Kind'], ['At infinity', 'At F', 'Real, inverted, a point'], ['Beyond C', 'Between F and C', 'Real, inverted, **smaller**'], ['At C', 'At C', 'Real, inverted, **same size**'], ['Between C and F', 'Beyond C', 'Real, inverted, **bigger**'], ['At F', 'At infinity', 'Real, inverted, huge'], ['Between F and P', 'Behind the mirror', '**Virtual, upright, bigger**']] },
        { point: '**Convex mirror**: always virtual, upright and smaller, between P and F.' },
        { point: 'Uses of concave: torches, headlights, shaving and dentist\'s mirrors, solar furnaces. Uses of convex: **rear-view mirrors** (upright image and a **wider view**).' },
        { heading: 'Signs and formulas' },
        { point: 'Measure from the pole or optical centre. **Along the light = +**, against it = **−**. Up = +, down = −. So the object distance **u is always negative**.' },
        { table: [['', 'Mirror', 'Lens'], ['Formula', '**1/v + 1/u = 1/f**', '**1/v − 1/u = 1/f**'], ['Magnification', '**m = h′/h = −v/u**', '**m = h′/h = v/u**'], ['Concave', 'f is **−**', 'f is **−**'], ['Convex', 'f is **+**', 'f is **+**']] },
        { point: 'm negative = real and inverted. m positive = virtual and upright.' },
        { heading: 'Refraction' },
        { point: 'Light bends because its **speed changes** in a new medium. Rarer → denser: **towards** the normal. Denser → rarer: **away**.' },
        { point: '**Snell\'s law**: sin i ÷ sin r = constant = the **refractive index**.' },
        { point: '**n = speed of light in vacuum ÷ speed in the medium** = c/v, with c = 3 × 10⁸ m/s.' },
        { point: 'Water 1.33, crown glass 1.52, **diamond 2.42** (the highest here, so light is slowest in it).' },
        { point: 'Glass slab: the ray that comes out is **parallel** to the one that went in, only shifted sideways.' },
        { heading: 'Lenses' },
        { table: [['Object (convex lens)', 'Image', 'Kind'], ['At infinity', 'At F₂', 'Real, inverted, a point'], ['Beyond 2F₁', 'Between F₂ and 2F₂', 'Real, inverted, **smaller**'], ['At 2F₁', 'At 2F₂', 'Real, inverted, **same size**'], ['Between F₁ and 2F₁', 'Beyond 2F₂', 'Real, inverted, **bigger**'], ['At F₁', 'At infinity', 'Real, inverted, huge'], ['Between F₁ and the lens', 'Same side as the object', '**Virtual, upright, bigger**']] },
        { point: '**Concave lens**: always virtual, upright and smaller.' },
        { point: '**Power P = 1/f** with f in **metres**. Unit: **dioptre (D)**. Convex is +, concave is −. Powers of lenses in contact **add up**.' },
        { trap: 'Change cm to m before finding power. f = 50 cm gives 1/0.5 = 2 D, not 0.02 D.' },
        { trap: 'The mirror formula has a plus and the lens formula has a minus. Check which one you need before you start.' },
        { remember: 'Both concave ones have a negative f, and both convex ones have a positive f.' }
    ],
    cards: [
        ['Laws of reflection', 'Angle i = angle r, and both rays and the normal are in one plane'],
        ['Concave mirror', 'Its reflecting surface curves inwards. It brings rays together'],
        ['Convex mirror', 'Its reflecting surface bulges outwards. It spreads rays out'],
        ['R and f', 'R = 2f'],
        ['Mirror formula', '1/v + 1/u = 1/f'],
        ['Lens formula', '1/v − 1/u = 1/f'],
        ['Magnification of a mirror', 'm = h′/h = −v/u'],
        ['Magnification of a lens', 'm = h′/h = v/u'],
        ['Real image', 'Rays really meet there, so it can be caught on a screen'],
        ['Virtual image', 'Rays only seem to come from there. It can\'t be caught on a screen'],
        ['Why cars use convex rear-view mirrors', 'The image is upright and they show a wider area'],
        ['Refraction', 'Bending of light when it enters a new medium at an angle'],
        ['Refractive index', 'Speed of light in vacuum ÷ speed in the medium'],
        ['Rarer to denser', 'The ray bends towards the normal'],
        ['Denser to rarer', 'The ray bends away from the normal'],
        ['Optical centre', 'The centre of a lens. A ray through it goes straight on'],
        ['Power of a lens', 'P = 1/f, with f in metres'],
        ['Dioptre', 'The unit of power. 1 D is the power of a lens with f = 1 m'],
        ['Sign of u', 'Always negative, because the object is on the left'],
        ['Speed of light in vacuum', '3 × 10⁸ m/s']
    ],
    questions: [
        ['Which material can NOT be used to make a lens?', ['Water', 'Glass', 'Plastic', 'Clay'], 3, 'Light can\'t pass through clay.', 'Based on a textbook question'],
        ['A concave mirror gives a virtual, upright, bigger image when the object is', ['Between the pole and F', 'At C', 'Beyond C', 'Between F and C'], 0, 'This is how a shaving mirror works.', 'Based on a textbook question'],
        ['Where should an object be kept to get a real image of the same size with a convex lens?', ['At F', 'At 2F', 'At infinity', 'Between F and the lens'], 1, 'The image is also at 2F, on the other side.', 'Based on a textbook question'],
        ['A mirror and a thin lens each have f = −15 cm. They are', ['Both convex', 'A convex mirror and a concave lens', 'Both concave', 'A concave mirror and a convex lens'], 2, 'Concave mirrors and concave lenses both have a negative f.', 'Based on a textbook question'],
        ['Your image is upright however far you stand from a mirror. The mirror is', ['Only plane', 'Only convex', 'Only concave', 'Plane or convex'], 3, 'Both always give an upright image.', 'Based on a textbook question'],
        ['To read tiny letters in a dictionary, use a', ['Convex lens with f = 5 cm', 'Convex lens with f = 50 cm', 'Concave lens with f = 5 cm', 'Concave lens with f = 50 cm'], 0, 'A short focal length magnifies more.', 'Based on a textbook question'],
        ['The radius of curvature of a mirror is 32 cm. Its focal length is', ['64 cm', '16 cm', '32 cm', '8 cm'], 1, 'f = R ÷ 2'],
        ['The magnification of a plane mirror is +1. This means the image is', ['Real and smaller', 'Inverted and same size', 'Upright and the same size', 'Upright and bigger'], 2, 'Plus means upright, and 1 means the same size.', 'Based on a textbook question'],
        ['Light goes from air into glass at an angle. It', ['Doesn\'t bend', 'Bends away from the normal', 'Goes back', 'Bends towards the normal'], 3, 'It slows down in glass, which is denser.'],
        ['Light travels slowest in', ['Diamond', 'Water', 'Air', 'Glass'], 0, 'Diamond has the highest refractive index, 2.42.'],
        ['The refractive index of glass is 1.5. The speed of light in it is', ['3 × 10⁸ m/s', '2 × 10⁸ m/s', '4.5 × 10⁸ m/s', '1.5 × 10⁸ m/s'], 1, '3 × 10⁸ ÷ 1.5 = 2 × 10⁸ m/s.', 'Based on a textbook question'],
        ['The power of a lens with f = −50 cm is', ['+2 D', '−0.02 D', '−2 D', '+0.5 D'], 2, 'f = −0.5 m, and 1 ÷ −0.5 = −2 D. It is a concave lens.', 'Based on a textbook question'],
        ['A lens has power +1.5 D. It is', ['Diverging, f = 67 cm', 'Converging, f = 150 cm', 'Diverging, f = 1.5 m', 'Converging, f = about 67 cm'], 3, 'f = 1 ÷ 1.5 = 0.67 m, and plus means convex.', 'Based on a textbook question'],
        ['Half of a convex lens is covered with black paper. The image is', ['Complete but dimmer', 'Half', 'Not formed', 'Upside down now'], 0, 'Every part of the lens forms the whole image. Less light gets through, so it is dimmer.', 'Based on a textbook question'],
        ['Which mirror is used in a solar furnace?', ['Convex', 'Concave', 'Plane', 'Any'], 1, 'It brings sunlight to one point, which gets very hot.', 'Based on a textbook question'],
        ['A ray through the optical centre of a lens', ['Bends towards F', 'Is reflected', 'Goes straight on', 'Stops'], 2, 'It passes without any noticeable bend.'],
        ['A ray along the principal axis direction hits a concave mirror. After reflection it passes through', ['C', 'P', 'Infinity', 'F'], 3, 'That is what the focus means.'],
        ['The ray that comes out of a glass slab is', ['Parallel to the ray that went in', 'At right angles to it', 'Bent to the normal', 'Lost'], 0, 'It bends in at one face and back by the same amount at the other.'],
        ['m = −2 for a mirror. The image is', ['Virtual, twice the size', 'Real, twice the size', 'Real, half the size', 'Virtual, half the size'], 1, 'Minus means real and inverted, and 2 means twice as big.']
    ],
    written: [
        [2, 'Why are convex mirrors used as rear-view mirrors in vehicles?', ['They always give an **upright** (though smaller) image.', 'They have a **wider field of view**, so the driver sees more of the road.'], 'Based on a textbook question'],
        [2, 'Light enters from air to glass with refractive index 1.50. What is its speed in the glass?', ['**n = c/v**, so v = c/n.', 'v = 3 × 10⁸ ÷ 1.50 = **2 × 10⁸ m/s**'], 'Based on a textbook question'],
        [2, 'Define 1 dioptre of power.', ['It is the unit of the power of a lens.', '**1 D** is the power of a lens whose focal length is **1 metre**.'], 'Based on a textbook question'],
        [2, 'State the two laws of refraction.', ['The incident ray, the refracted ray and the normal at the point are in the **same plane**.', '**sin i ÷ sin r is a constant** for light of one colour and a given pair of media. This is Snell\'s law.']],
        [3, 'An object 5 cm tall is 25 cm from a converging lens of focal length 10 cm. Find the position, size and nature of the image.', ['u = −25 cm, f = +10 cm. **1/v = 1/f + 1/u = 1/10 − 1/25 = 3/50**, so **v = +16.7 cm**.', 'm = v/u = 16.7 ÷ −25 = −0.67, so the height is **−3.3 cm**.', 'The image is **real, inverted and smaller**, on the other side.'], 'Based on a textbook question'],
        [3, 'An object is 10 cm from a convex mirror of focal length 15 cm. Find the position and nature of the image.', ['u = −10 cm, f = +15 cm.', '**1/v = 1/f − 1/u = 1/15 + 1/10 = 1/6**, so **v = +6 cm**.', 'The image is 6 cm **behind** the mirror: **virtual, upright and smaller**.'], 'Based on a textbook question'],
        [3, 'A concave lens of focal length 15 cm forms an image 10 cm from the lens. How far away is the object?', ['f = −15 cm, v = −10 cm (a concave lens forms its image on the same side).', '**1/u = 1/v − 1/f = −1/10 + 1/15 = −1/30**', 'So **u = −30 cm**: the object is 30 cm from the lens.'], 'Based on a textbook question'],
        [3, 'Name the type of mirror used in (a) car headlights, (b) a rear-view mirror, (c) a solar furnace, with a reason for each.', ['(a) **Concave**: a bulb at its focus gives a strong **parallel beam**.', '(b) **Convex**: upright image and a **wide view**.', '(c) **Concave**: it **brings sunlight to a point** and makes a lot of heat.'], 'Based on a textbook question'],
        [5, 'An object 7 cm tall is 27 cm in front of a concave mirror of focal length 18 cm. Where should a screen be placed for a sharp image? Find its size and nature.', ['u = −27 cm, f = −18 cm, h = 7 cm.', '**1/v = 1/f − 1/u = −1/18 + 1/27 = −1/54**', 'So **v = −54 cm**: put the screen **54 cm in front** of the mirror.', 'm = −v/u = −(−54) ÷ (−27) = **−2**, so h′ = **−14 cm**.', 'The image is **real, inverted and twice as big**.'], 'Based on a textbook question'],
        [5, 'A concave mirror has a focal length of 15 cm. Where must an object be for an upright image? Describe the image and the rays you would draw.', ['The object must be **between the pole and the focus**: less than **15 cm** from the mirror.', 'The image is **virtual and upright**.', 'It is **bigger** than the object and **behind** the mirror.', 'Ray 1: **parallel to the axis**, reflected through **F**.', 'Ray 2: towards the **centre of curvature** (or the pole). The two reflected rays spread out and seem to meet **behind** the mirror.'], 'Based on a textbook question']
    ],
    lesson: {
        steps: [
            {
                title: 'Light bounces fairly',
                say: [
                    'Throw a ball straight at a wall and it comes straight back. Throw it at a slant and it leaves at the same slant. Light does exactly this at a mirror.',
                    'We measure angles from the **normal**, an imaginary line standing straight up from the surface. Slide the angle.'
                ],
                see: { kind: 'bend', mode: 'reflect' },
                ask: ['A ray makes 30° with the normal. The angle between the incident and reflected rays is', ['30°', '60°', '90°', '15°'], 1, '30° on one side, and how much on the other?', '30° in and 30° out makes 60° between them.']
            },
            {
                title: 'Curving a mirror',
                say: [
                    'The inside of a shiny spoon is **concave**: it gathers light to a point called the **focus, F**. The back is **convex**: it spreads light out.',
                    'Here is a concave mirror. Slide the blue arrow (the object) **towards** it and watch the orange image grow, then do something strange.'
                ],
                see: { kind: 'rays', shape: 'concave mirror', f: 10 },
                ask: ['When does a concave mirror give an upright image?', ['When the object is beyond C', 'When the object is at C', 'When the object is closer than F', 'Never'], 2, 'Slide it all the way in. When did the image flip?', 'Inside F, the rays spread out and only seem to meet behind the mirror.']
            },
            {
                title: 'The mirror that shows more',
                say: [
                    'Now a convex mirror. Try as you like, the image is always **upright and small**.',
                    'That makes it perfect for a rear-view mirror: small images mean more of the road fits in.'
                ],
                see: { kind: 'rays', shape: 'convex mirror', f: 10, start: 20 },
                ask: ['The image in a convex mirror is always', ['Real and big', 'Inverted', 'On a screen', 'Virtual, upright and smaller'], 3, 'Did any slider position change its type?', 'The rays spread out, so they only seem to come from behind the mirror.']
            },
            {
                title: 'Real or virtual?',
                say: [
                    'A **real** image is where rays truly meet. You can put paper there and see it, like a cinema screen. A **virtual** image is where rays only **seem** to come from, like you in the bathroom mirror.',
                    'With one mirror or lens, real images are always upside down.'
                ],
                see: { kind: 'sort', groups: ['Real', 'Virtual'], items: [['Picture on a cinema screen', 0, 'It is on a screen, so the rays meet there.'], ['You in a bathroom mirror', 1, 'You can\'t put a screen behind the mirror and catch it.'], ['A car in a rear-view mirror', 1, 'Convex mirrors only give virtual images.'], ['Image on your retina', 0, 'Rays really meet there.'], ['Print seen through a magnifying glass', 1, 'It is upright and on the same side.']], done: 'Real: can be caught on a screen, and inverted. Virtual: can\'t be caught, and upright.' },
                ask: ['An image is caught on a sheet of paper. It must be', ['Real and inverted', 'Virtual and upright', 'Virtual and inverted', 'Behind the mirror'], 0, 'Can you catch a virtual image?', 'Only a real image can be caught, and it is upside down.']
            },
            {
                title: 'Signs, then the formula',
                say: [
                    'For numbers we need a rule for direction. Light travels to the right. Distances **along** the light are **+** and **against** it are **−**. The object is on the left, so **u is always negative**.',
                    'For a mirror: **1/v + 1/u = 1/f**. Try f = −10 cm (concave) and u = −30 cm: 1/v = −1/10 + 1/30 = −2/30, so **v = −15 cm**.',
                    'Minus means in front of the mirror, so it is real. Check it: put the object at 30 cm.'
                ],
                see: { kind: 'rays', shape: 'concave mirror', f: 10, start: 28 },
                ask: ['For a concave mirror with f = −10 cm and u = −20 cm, v is', ['+20 cm', '−20 cm', '−10 cm', '−30 cm'], 1, 'Put the slider at 20 cm and read the answer.', '1/v = −1/10 + 1/20 = −1/20. The object is at C, so the image is there too.']
            },
            {
                title: 'Why a straw looks broken',
                say: [
                    'Light travels at different speeds in different materials. Going from air into water it **slows down**, and if it goes in at a slant, it **bends**: **refraction**.',
                    'Slowing down bends it **towards** the normal, and speeding up bends it **away**. Try diamond.'
                ],
                see: { kind: 'bend', mode: 'refract' },
                ask: ['Light goes from glass out into air. It bends', ['Towards the normal', 'Not at all', 'Away from the normal', 'Back into the glass'], 2, 'Does it speed up or slow down? Test it.', 'It speeds up in air, so it bends away.']
            },
            {
                title: 'How much does it slow down?',
                say: [
                    'The **refractive index, n**, tells you how many times slower light is: **n = speed in vacuum ÷ speed in the material**.',
                    'Slide through some materials. Bigger n means slower light and more bending.'
                ],
                see: { kind: 'scale', label: 'Refractive index', from: 1, to: 2.42, step: 0.01, stops: [[1, 'Vacuum and air', 'Light goes at 3 × 10⁸ m/s, the fastest anything can go.', '#7FB8F0'], [1.33, 'Water', '3 × 10⁸ ÷ 1.33 = about 2.26 × 10⁸ m/s.', '#7FD1C7'], [1.52, 'Crown glass', 'About 2 × 10⁸ m/s.', '#FFD84D'], [2.42, 'Diamond', 'Only about 1.24 × 10⁸ m/s. Strong bending is why it sparkles.', '#F58A2E']] },
                ask: ['Medium A has n = 1.3 and medium B has n = 1.7. Light is faster in', ['B', 'Both the same', 'It depends on colour only', 'A'], 3, 'Bigger n means slower.', 'A slows light less, so light is faster there.']
            },
            {
                title: 'The lens that brings light together',
                say: [
                    'A **convex lens** is thick in the middle and bends rays inwards. It behaves a lot like a concave mirror, but the light goes **through**.',
                    'Find the spot where the image is the **same size**. Then go closer than F to make a magnifying glass.'
                ],
                see: { kind: 'rays', shape: 'convex lens', f: 10 },
                ask: ['To use a convex lens as a magnifying glass, hold the object', ['Closer than F', 'At 2F', 'Beyond 2F', 'At infinity'], 0, 'When was the image upright and big?', 'Closer than F, the image is virtual, upright and bigger.']
            },
            {
                title: 'The lens that spreads light',
                say: [
                    'A **concave lens** is thin in the middle and spreads rays out. Like a convex mirror, it always gives a small, upright, virtual image.',
                    'For lenses the formula has a **minus**: **1/v − 1/u = 1/f**.'
                ],
                see: { kind: 'rays', shape: 'concave lens', f: 10, start: 20 },
                ask: ['Which pair always gives small, upright, virtual images?', ['Concave mirror and convex lens', 'Convex mirror and concave lens', 'Plane mirror and convex lens', 'Both concave ones'], 1, 'Which ones spread light out?', 'Both of these spread rays, so the rays never really meet.']
            },
            {
                title: 'Power: how strongly it bends',
                say: [
                    'A lens that bends light more brings it together sooner, so its focal length is **shorter**. So **power = 1 ÷ f**, with f in **metres**. The unit is the **dioptre, D**.',
                    'An optician\'s +2 D means convex with f = 0.5 m. A −2 D lens is concave.'
                ],
                see: { kind: 'sort', groups: ['Convex', 'Concave'], items: [['+1.5 D', 0, 'Plus is convex.'], ['−2 D', 1, 'Minus is concave.'], ['f = +25 cm', 0, 'That is 1 ÷ 0.25 = +4 D.'], ['f = −50 cm', 1, 'That is 1 ÷ −0.5 = −2 D.'], ['Magnifying glass', 0, 'It makes things look bigger.']], done: 'Put lenses together and their powers simply add: +2 D and −0.5 D make +1.5 D.' },
                ask: ['What is the power of a convex lens with f = 20 cm?', ['+0.05 D', '+20 D', '+5 D', '−5 D'], 2, 'Turn 20 cm into metres first.', '20 cm is 0.2 m, and 1 ÷ 0.2 = +5 D.']
            }
        ],
        recap: [
            'Reflection: **angle in = angle out**, measured from the normal.',
            '**Concave mirror** and **convex lens** bring light together. Closer than F they give a big upright virtual image.',
            '**Convex mirror** and **concave lens** always give a small, upright, virtual image.',
            'Mirror: **1/v + 1/u = 1/f**. Lens: **1/v − 1/u = 1/f**. u is always negative.',
            'Light bends **towards** the normal when it slows down.',
            '**n = c ÷ v**. Bigger n, slower light.',
            '**P = 1/f** in metres. Plus is convex, minus is concave.'
        ]
    }
});
