// Science chapter 10: The Human Eye and the Colourful World. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '10',
    notes: [
        { heading: 'Parts of the eye' },
        { table: [['Part', 'Job'], ['**Cornea**', 'Clear front. **Most of the bending** of light happens here'], ['**Iris**', 'Coloured ring that controls the size of the pupil'], ['**Pupil**', 'The opening that lets light in. Small in bright light, large in the dark'], ['**Eye lens**', 'Fine focusing. Its shape can change'], ['**Ciliary muscles**', 'Change the thickness of the lens'], ['**Retina**', 'The screen. Has light-sensitive cells that send signals'], ['**Optic nerve**', 'Carries signals to the brain']] },
        { point: 'The image on the retina is **real and inverted**. The brain turns it the right way up.' },
        { point: '**Accommodation**: the eye lens changes its focal length. **Far**: muscles relax, lens thin. **Near**: muscles contract, lens thick.' },
        { point: '**Near point** = 25 cm. **Far point** = infinity, for a normal eye.' },
        { heading: 'Defects and correction' },
        { table: [['Defect', 'Problem', 'Image falls', 'Lens'], ['**Myopia** (near-sighted)', 'Far things blur', 'In **front** of the retina', '**Concave**'], ['**Hypermetropia** (far-sighted)', 'Near things blur', '**Behind** the retina', '**Convex**'], ['**Presbyopia** (old age)', 'Near things blur, sometimes far too', '', 'Convex or **bifocal**']] },
        { point: 'Causes. Myopia: lens too curved or eyeball too **long**. Hypermetropia: focal length too long or eyeball too **short**. Presbyopia: weak ciliary muscles and a stiff lens.' },
        { point: '**Cataract**: the lens turns milky. It is treated by surgery.' },
        { heading: 'Prism and colours' },
        { point: '**Dispersion**: white light splits into **VIBGYOR**. **Red bends least, violet bends most**.' },
        { point: 'A second, inverted prism joins the colours back into white light (Newton).' },
        { point: '**Rainbow**: water drops act like tiny prisms: **refraction and dispersion → internal reflection → refraction** again. It is always seen **opposite the Sun**.' },
        { heading: 'Light in the atmosphere' },
        { point: '**Atmospheric refraction**: air layers of different densities bend light.' },
        { point: '**Stars twinkle** because they are point-like and the bending keeps changing. **Planets don\'t**, as they are nearer and act as many points that average out.' },
        { point: 'The Sun is seen about **2 minutes before** sunrise and **2 minutes after** sunset.' },
        { heading: 'Scattering' },
        { point: '**Tyndall effect**: light\'s path becomes visible when tiny particles scatter it, as in a dusty room or a misty forest.' },
        { point: 'Very small particles scatter **blue** most, larger ones scatter longer wavelengths, and big ones scatter all, which looks white.' },
        { point: '**Blue sky**: fine air particles scatter blue (short wavelength) more than red. In space, there is no air to scatter light, so the sky looks **black**.' },
        { point: '**Danger lights are red**, because red is scattered least and can be seen from far away in fog.' },
        { trap: 'The cornea bends light the most, not the lens. The lens does the fine adjustment.' },
        { remember: 'MyoPIA needs conCAVE. Short sight, so the lens "caves in".' }
    ],
    cards: [
        ['Cornea', 'The clear front of the eye, where most of the bending happens'],
        ['Iris', 'The coloured part that controls the size of the pupil'],
        ['Retina', 'The light-sensitive screen at the back of the eye'],
        ['Ciliary muscles', 'They change the shape of the eye lens'],
        ['Accommodation', 'The eye\'s ability to focus on near and far things by changing its focal length'],
        ['Near point', '25 cm, the closest distance for clear vision without strain'],
        ['Myopia', 'Far things look blurred. Corrected with a concave lens'],
        ['Hypermetropia', 'Near things look blurred. Corrected with a convex lens'],
        ['Presbyopia', 'Loss of focusing power in old age. Bifocal lenses can help'],
        ['Cataract', 'The eye lens turns milky. It needs surgery'],
        ['Dispersion', 'White light splitting into its colours'],
        ['VIBGYOR', 'Violet, indigo, blue, green, yellow, orange, red'],
        ['Colour that bends the most in a prism', 'Violet'],
        ['Why stars twinkle', 'Their light is bent by moving layers of air, so its brightness keeps changing'],
        ['Tyndall effect', 'A beam becomes visible because tiny particles scatter it'],
        ['Why the sky is blue', 'Fine particles in air scatter blue light more than red'],
        ['Why danger signals are red', 'Red is scattered the least, so it is seen from far away'],
        ['Early sunrise', 'Refraction shows the Sun about 2 minutes before it really rises']
    ],
    questions: [
        ['The eye focuses at different distances by changing the focal length of its lens. This is', ['Presbyopia', 'Accommodation', 'Near-sightedness', 'Far-sightedness'], 1, 'The ciliary muscles do the work.', 'Based on a textbook question'],
        ['The image of an object is formed on the', ['Cornea', 'Iris', 'Pupil', 'Retina'], 3, 'It acts as the screen.', 'Based on a textbook question'],
        ['The least distance of distinct vision for a young adult is about', ['25 cm', '25 m', '2.5 cm', '2.5 m'], 0, 'Closer than this and the image blurs.', 'Based on a textbook question'],
        ['The focal length of the eye lens is changed by the', ['Pupil', 'Retina', 'Ciliary muscles', 'Iris'], 2, 'They make the lens thicker or thinner.', 'Based on a textbook question'],
        ['A student at the back can\'t read the board but reads books easily. The student has', ['Hypermetropia', 'Myopia', 'Presbyopia', 'Cataract'], 1, 'Near things are clear and far things blur.', 'Based on a textbook question'],
        ['Myopia is corrected with a', ['Convex lens', 'Plane glass', 'Bifocal lens only', 'Concave lens'], 3, 'It spreads the rays so the image moves back to the retina.'],
        ['In hypermetropia, the image of a near object forms', ['Behind the retina', 'In front of the retina', 'On the cornea', 'On the retina'], 0, 'A convex lens brings it forward.'],
        ['Which colour bends the least in a prism?', ['Violet', 'Blue', 'Red', 'Green'], 2, 'So it is at the top of the band.'],
        ['A rainbow is always seen', ['Next to the Sun', 'At noon only', 'Under the Sun', 'With the Sun behind you'], 3, 'It forms on the side opposite the Sun.'],
        ['Stars twinkle because of', ['Reflection', 'Atmospheric refraction', 'Dispersion', 'Their own flickering'], 1, 'The air\'s layers keep changing, so the light\'s path keeps changing.', 'Based on a textbook question'],
        ['To an astronaut in space, the sky looks', ['Dark', 'Blue', 'Red', 'White'], 0, 'There is no air to scatter light.', 'Based on a textbook question'],
        ['Sunlight through a dusty window shows a visible beam because of', ['Dispersion', 'Refraction', 'The Tyndall effect', 'Accommodation'], 2, 'Dust scatters the light into your eyes.'],
        ['Danger signals are red because red light is', ['Scattered the least', 'Scattered the most', 'The brightest', 'The slowest'], 0, 'So it goes furthest through fog and smoke.'],
        ['When you go from sunlight into a dark room, the pupil', ['Closes', 'Stays the same', 'Changes colour', 'Gets bigger'], 3, 'To let more light in.'],
        ['The far point of a person is 80 cm. The lens needed is', ['+1.25 D', '−1.25 D', '−0.8 D', '+0.8 D'], 1, 'f = −80 cm = −0.8 m, and 1 ÷ −0.8 = −1.25 D.', 'Based on a textbook question'],
        ['When you look at something further away, the image distance in the eye', ['Increases', 'Decreases', 'Stays the same', 'Becomes zero'], 2, 'The retina doesn\'t move. Only the focal length changes.', 'Based on a textbook question'],
        ['Which combination makes a rainbow?', ['Refraction, dispersion and internal reflection', 'Only reflection', 'Only scattering', 'Only refraction'], 0, 'All three happen inside each water drop.']
    ],
    written: [
        [2, 'Why can\'t a normal eye see clearly objects closer than 25 cm?', ['The ciliary muscles **can\'t make the lens any thicker**, so the focal length can\'t get shorter.', 'So the image can\'t be focused **on the retina**, and it looks blurred.'], 'Based on a textbook question'],
        [2, 'Why do planets not twinkle?', ['They are **much nearer** and look like a **collection of points**, not one point.', 'The changes from all the points **average out** to zero.'], 'Based on a textbook question'],
        [2, 'Why does the sky look dark to an astronaut?', ['There is **no atmosphere** in space.', 'So there are **no particles to scatter light**.'], 'Based on a textbook question'],
        [2, 'What is presbyopia? How is it corrected?', ['The loss of the power of accommodation with **age**: the **ciliary muscles weaken** and the lens becomes less flexible.', 'It is corrected with **convex** or **bifocal** lenses.']],
        [3, 'The far point of a myopic person is 80 cm. What type and power of lens is needed?', ['A **concave** lens, so that far objects seem to be at 80 cm.', 'u = infinity, v = −80 cm, so **f = −80 cm = −0.8 m**.', 'P = 1/f = 1 ÷ −0.8 = **−1.25 D**'], 'Based on a textbook question'],
        [3, 'The near point of a hypermetropic eye is 1 m. What power of lens is needed to read at 25 cm?', ['The lens must form an image at 1 m of an object at 25 cm: u = −25 cm, v = −100 cm.', '**1/f = 1/v − 1/u = −1/100 + 1/25 = 3/100**, so f = 33.3 cm = 0.333 m.', 'P = 1 ÷ 0.333 = **+3 D**, a convex lens.'], 'Based on a textbook question'],
        [3, 'Why is the colour of the clear sky blue?', ['Air molecules and fine particles are **smaller than the wavelength** of visible light.', 'They scatter **short wavelengths (blue)** more strongly than red.', 'This **scattered blue light** enters our eyes from every direction.']],
        [3, 'Why does the Sun seem to rise about 2 minutes early?', ['The atmosphere is **denser near the ground**, so sunlight **bends** as it comes down.', 'We see light from the Sun while it is still **just below the horizon**.', 'The same happens at **sunset**, so the day is about 4 minutes longer.']],
        [5, 'What is myopia? Give two causes and explain how it is corrected.', ['A person with myopia sees **near things clearly** but **far things are blurred**.', 'The image of a far object forms **in front of the retina**.', 'Cause 1: the **eye lens is too curved**.', 'Cause 2: the **eyeball is too long**.', 'It is corrected with a **concave lens** of suitable power, which spreads the rays so that they meet **on the retina**.']],
        [5, 'What is dispersion? How does a rainbow form?', ['**Dispersion** is the splitting of white light into its seven colours, because each colour bends by a **different amount**.', '**Red** bends least and **violet** bends most.', 'After rain, tiny **water drops act like prisms**.', 'Light is **refracted and dispersed** on entering a drop, then **reflected inside** it.', 'It is **refracted again** on coming out, and we see the colours with the **Sun behind us**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'A camera you were born with',
                say: [
                    'Light enters at the front of the eye, gets focused, and lands on a screen at the back. The screen is the **retina**, and it sends the picture to your brain.',
                    'The picture lands **upside down**, and your brain quietly flips it. Follow the light in.'
                ],
                see: { kind: 'cycle', once: true, centre: 'The path of light', button: 'Let light in', items: [{ name: 'Cornea', about: 'the clear front. Most of the bending happens here.' }, { name: 'Pupil', about: 'a hole. The coloured iris around it makes it bigger in the dark.' }, { name: 'Lens', about: 'does the fine focusing.' }, { name: 'Retina', about: 'the screen. Light-sensitive cells turn the image into signals.' }, { name: 'Optic nerve', about: 'takes the signals to your brain, which turns the picture up the right way.' }] },
                ask: ['In bright sunlight, the iris makes the pupil', ['Smaller', 'Bigger', 'Blue', 'Disappear'], 0, 'Do you need more light or less?', 'A smaller pupil lets in less light and protects the eye.']
            },
            {
                title: 'Changing focus without moving',
                say: [
                    'A camera moves its lens to focus. Your eye can\'t, so it changes the lens\'s **shape** instead. The **ciliary muscles** do this, and it is called **accommodation**.',
                    'Look far away, then at a book. Watch the lens.'
                ],
                see: { kind: 'eye', show: ['far', 'near'] },
                ask: ['Why do your eyes get tired from reading for a long time?', ['The retina gets hot', 'The pupil closes', 'The ciliary muscles stay tight', 'The cornea bends'], 2, 'What has to work hard to keep the lens thick?', 'For near things the muscles have to keep contracting. Looking far away lets them rest.']
            },
            {
                title: 'Short sight',
                say: [
                    'In **myopia** you see a book clearly but the board is a blur. The eyeball is too long, or the lens is too strong, so the rays meet **too early**, in front of the retina.',
                    'We need something that spreads the rays a little first. Which lens does that?'
                ],
                see: { kind: 'eye', show: ['myopia', 'myopiaFixed'] },
                ask: ['Glasses for myopia have', ['Convex lenses, plus power', 'Concave lenses, minus power', 'Plane glass', 'Prisms'], 1, 'Which lens spreads light out?', 'A concave lens spreads the rays, and its power is negative.']
            },
            {
                title: 'Long sight',
                say: [
                    '**Hypermetropia** is the opposite. Far things are clear, but a book is a blur. The eyeball is too short or the lens is too weak, so the rays would meet **behind** the retina.',
                    'Now we need extra help bringing them together.'
                ],
                see: { kind: 'eye', show: ['hyper', 'hyperFixed'] },
                ask: ['A person\'s glasses are +2 D. They probably have trouble seeing', ['Far things', 'Colours', 'In the dark', 'Near things'], 3, 'Plus means convex. Which defect needs that?', 'Convex lenses correct hypermetropia, where near things are blurred.']
            },
            {
                title: 'White light has a secret',
                say: [
                    'Send white light through a glass **prism** and out come seven colours. The glass didn\'t add them. They were **in the white light all along**.',
                    'Each colour bends a little differently: red least, violet most. This splitting is **dispersion**. Newton proved it with a second prism.'
                ],
                see: { kind: 'prism' },
                ask: ['What did Newton\'s second, upside-down prism show?', ['White light is made of all the colours', 'Prisms add colour', 'Red is the strongest', 'Glass is coloured'], 0, 'What came out at the end?', 'The colours joined back into white, so white must contain them all.']
            },
            {
                title: 'A sky full of tiny prisms',
                say: [
                    'After rain, millions of water drops hang in the air. Each one does what the prism did, with one extra trick: the light **bounces inside** and comes back towards you.',
                    'That is why you only see a rainbow with the **Sun behind you**.'
                ],
                see: { kind: 'cycle', once: true, centre: 'Inside one raindrop', button: 'Send in sunlight', items: [{ name: 'Goes in', about: 'light slows down and bends: refraction.' }, { name: 'Splits', about: 'each colour bends by a different amount: dispersion.' }, { name: 'Bounces', about: 'it reflects off the back of the drop: internal reflection.' }, { name: 'Comes out', about: 'it bends once more and travels to your eye.' }] },
                ask: ['It is evening and the Sun is in the west. Where do you look for a rainbow?', ['West', 'Straight up', 'East', 'Down'], 2, 'The Sun must be behind you.', 'With your back to the Sun in the west, you face east.']
            },
            {
                title: 'Why stars twinkle',
                say: [
                    'A star is so far away that it is just a **point** of light. On its way down, moving layers of warm and cool air keep bending that point, so its brightness flickers.',
                    'A planet is closer, so it is like many points together. While one dims another brightens, and it all **averages out**.',
                    'The same bending lets us see the Sun about 2 minutes before it has really risen.'
                ],
                ask: ['On the Moon, which has no air, stars would', ['Twinkle more', 'Not twinkle', 'Look red', 'Disappear'], 1, 'What causes the bending on Earth?', 'No air means no bending, so they shine steadily.']
            },
            {
                title: 'Why the sky is blue',
                say: [
                    'Sunlight has every colour. As it passes through air, tiny particles knock some of it sideways: **scattering**. Small particles scatter **blue** far more than red.',
                    'So blue light reaches your eye from all over the sky, while red goes nearly straight through.'
                ],
                see: { kind: 'scene', label: 'Blue light scattered by air while red goes straight', button: 'Shine through air', before: 'Sunlight arrives with all its colours together.', after: 'Blue was scattered all over the sky. Red went almost straight on. That is why red is used for danger lights.', atoms: [{ s: 'Sun', x: 100, y: 110, x2: 100, y2: 110, r: 36, c: '#FFD84D' }, ...[[165, 80, 250, 45], [185, 104, 330, 178], [165, 128, 400, 40], [205, 84, 470, 172], [205, 136, 240, 165]].map(([x, y, x2, y2]) => ({ s: '', x, y, x2, y2, r: 12, c: '#4F8FF0' })), ...[[185, 78, 440, 96], [185, 130, 485, 112], [210, 110, 510, 100]].map(([x, y, x2, y2]) => ({ s: '', x, y, x2, y2, r: 12, c: '#E5484D' }))] },
                ask: ['Why are danger lights red?', ['Red is cheap', 'Red is scattered most', 'Red looks scary', 'Red is scattered least, so it is seen from far'], 3, 'Which colour went straight on?', 'It gets through fog and smoke without being scattered away.']
            }
        ],
        recap: [
            'Light path: **cornea, pupil, lens, retina, optic nerve**. The image is real and inverted.',
            '**Accommodation**: thin lens for far, thick lens for near. The near point is **25 cm**.',
            '**Myopia**: far is blurred, use concave. **Hypermetropia**: near is blurred, use convex.',
            'A prism splits white light. **Red bends least, violet most**.',
            'Rainbow: refract, disperse, reflect inside, refract. **Sun behind you**.',
            'Stars **twinkle** because the air bends their light.',
            'The sky is **blue** because small particles scatter blue the most.'
        ]
    }
});
