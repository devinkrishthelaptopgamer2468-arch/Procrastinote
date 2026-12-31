// Food Production (CBSE Class 10, code 409): Learn it. How this is written is explained in learn-data.js.
LearnAdd('food-production', {
    lessons: {
        '2': {
            steps: [
                {
                    title: 'Heat has to travel',
                    say: [
                        'Cooking is really just moving **heat** from a flame or a wire into food. The question is how it gets there.',
                        'It can only travel in **four ways**. Every cooking method you will learn uses one or more of them, so look at each one.'
                    ],
                    see: { kind: 'heat' },
                    ask: ['You leave a steel spoon in hot dal and the handle gets hot. How did the heat get there?', ['Radiation', 'Conduction', 'Convection', 'Induction'], 1, 'The heat went along the metal itself.', 'Hot particles bumped the next ones, all the way up the metal.']
                },
                {
                    title: 'Three families of cooking',
                    say: [
                        'What carries the heat to the food? It is either **water or steam**, **hot dry air or a hot surface**, or **hot fat**.',
                        'That gives three families: **moist heat**, **dry heat** and **frying**. Put these dishes in the right one.'
                    ],
                    see: { kind: 'sort', groups: ['Moist heat', 'Dry heat', 'Hot fat'], items: [['Idli', 0, 'Steam cooks it.'], ['Bread', 1, 'It bakes in hot, dry air.'], ['French fries', 2, 'They cook inside hot oil.'], ['Stew', 0, 'It cooks slowly in liquid.'], ['Kebab', 1, 'It cooks over hot coals.'], ['Samosa', 2, 'It is dipped in hot oil.']], done: 'All sorted. Moist heat keeps food soft. Dry heat and fat make it brown and crisp.' },
                    ask: ['Why does an elderly person often prefer boiled or steamed food?', ['It is soft and easy to digest', 'It is crisp', 'It has more fat', 'It is always spicier'], 0, 'Think of idli compared with chips.', 'Water keeps food soft, and hardly any fat is added.']
                },
                {
                    title: 'One pan of water, three methods',
                    say: [
                        'Water on a stove changes how it moves as it gets hotter, and cooks have a name for each stage.',
                        'Slide the heat up. Watch for **poaching**, **simmering** and **boiling**.'
                    ],
                    see: { kind: 'scale', label: 'Water temperature', unit: '°C', from: 20, to: 121, stops: [[20, 'Just warm', 'Not hot enough to cook with yet.', '#7FB8F0'], [71, 'Poaching', '71 to 82°C. Hot, but no bubbles. Gentle enough for eggs and fish.', '#8FD6B8'], [85, 'Simmering', '85 to 96°C. Small, gentle bubbles. This is how stock is made.', '#FFD84D'], [100, 'Boiling', '100°C. Big, fast bubbles. Good for vegetables and chole.', '#F58A2E'], [106, 'Steaming', '106 to 121°C. Now it is steam under pressure, as in a cooker.', '#FF7A6B']] },
                    ask: ['An egg would break apart in fast bubbles. Which method suits it?', ['Boiling', 'Simmering stock', 'Poaching', 'Deep frying'], 2, 'Which stage has no bubbles at all?', 'Poaching stays at 71 to 82°C, so the water is still.']
                },
                {
                    title: 'Where the vitamins go',
                    say: [
                        'Vitamins **B and C** dissolve in water. So what happens to them when a vegetable sits in a pot of boiling water?',
                        'Try it. Then think about **steaming**, where the food sits above the water and never touches it.'
                    ],
                    see: { kind: 'scene', label: 'Vitamins leaving a vegetable', button: 'Boil it for a long time', before: 'A vegetable holding its vitamins B and C.', after: 'Many have moved out into the water. Throw the water away and they go with it.', atoms: [{ s: 'Veg', x: 300, y: 110, x2: 300, y2: 110, r: 52, c: '#9BD67D', c2: '#C9D3A0' }, { s: 'C', x: 268, y: 76, x2: 130, y2: 60, r: 16, c: '#FFB55A' }, { s: 'B', x: 332, y: 76, x2: 470, y2: 58, r: 16, c: '#FFE07A' }, { s: 'C', x: 262, y: 138, x2: 170, y2: 160, r: 16, c: '#FFB55A' }, { s: 'B', x: 338, y: 140, x2: 430, y2: 165, r: 16, c: '#FFE07A' }, { s: 'C', x: 300, y: 158, x2: 300, y2: 158, r: 16, c: '#FFB55A' }] },
                    ask: ['Which method loses the fewest nutrients?', ['Boiling', 'Deep frying', 'Stewing without the liquid', 'Steaming'], 3, 'Which one keeps food out of the water?', 'Steam cooks the food, so the vitamins have no water to escape into.']
                },
                {
                    title: 'Slow cooking: stew and braise',
                    say: [
                        'Tough food needs time. In **stewing** you cover it with liquid, cook it slowly, and **serve it with that liquid**. Nothing is thrown away.',
                        '**Braising** adds a step in front: brown the food in fat first. That browning is where the deep flavour comes from. Follow it along.'
                    ],
                    see: { kind: 'cycle', once: true, centre: 'Braising', button: 'Start braising', start: 'Press the button to follow a chicken curry.', items: [{ name: 'Brown it', about: 'fry the outside in a little hot fat. This is called searing.' }, { name: 'Add liquid', about: 'only a little, not enough to cover the food.' }, { name: 'Cover', about: 'put the lid on, so the steam stays in and cooks the top.' }, { name: 'Cook slowly', about: 'low heat for a long time until it is tender.' }, { name: 'Serve', about: 'the liquid has become a rich sauce, so it goes on the plate too.' }] },
                    ask: ['What does braising do that stewing doesn\'t?', ['It uses water', 'It browns the food in fat first', 'It takes a long time', 'It uses a lid'], 1, 'Look at the very first step in the ring.', 'Browning comes first. After that, both cook slowly in liquid.']
                },
                {
                    title: 'A quick dip: blanching',
                    say: [
                        '**Blanching** isn\'t full cooking. You dip the food in boiling water for a moment, then stop the heat with cold water.',
                        'Why bother? The skin of a tomato or almond **loosens and slips off**, and potatoes for fries get a head start.'
                    ],
                    see: { kind: 'scene', label: 'The skin coming off a tomato', button: 'Dip it, then cool it', before: 'A tomato with its skin holding tight.', after: 'The skin has come loose and slides off. Inside, the tomato is still nearly raw.', atoms: [{ s: '', x: 300, y: 110, x2: 445, y2: 125, r: 56, c: '#D7263D', c2: '#E9737F' }, { s: 'Tomato', x: 300, y: 110, x2: 230, y2: 110, r: 48, c: '#FF7A6B' }] },
                    ask: ['Blanched food is', ['Fully cooked', 'Fried', 'Partly cooked', 'Always eaten hot'], 2, 'It was in the hot water only for a moment.', 'A short dip cooks only the outside. Poaching is the one that cooks it right through.']
                },
                {
                    title: 'Dry heat: roast and bake',
                    say: [
                        'With no water around, food can get much hotter than 100°C. The surface dries, turns **brown** and smells wonderful.',
                        '**Roasting** is hot air around uncovered food, such as nuts or chicken. **Baking** is the same dry heat in an oven, but for bread, pastry and cake, where something has to **rise**.'
                    ],
                    see: { kind: 'scene', label: 'Dough rising in the oven', button: 'Bake it', before: 'Dough with baking powder inside. Each small circle is a tiny gas bubble.', after: 'Heat makes the bubbles grow and push the dough up. Then it sets, and stays light and airy.', atoms: [{ s: '', x: 300, y: 130, x2: 300, y2: 112, r: 46, k2: 1.8, c: '#F3DEB4', c2: '#D9A05B' }, { s: 'CO₂', x: 278, y: 120, x2: 246, y2: 100, r: 13, k2: 1.5, c: '#FFF6E0' }, { s: 'CO₂', x: 316, y: 114, x2: 334, y2: 76, r: 13, k2: 1.5, c: '#FFF6E0' }, { s: 'CO₂', x: 306, y: 146, x2: 316, y2: 146, r: 13, k2: 1.5, c: '#FFF6E0' }] },
                    ask: ['Which of these gives food a brown colour and a strong aroma?', ['Dry heat', 'Boiling', 'Poaching', 'Steaming'], 0, 'Would a boiled potato turn brown?', 'Only dry heat or fat gets the surface hot enough to brown.']
                },
                {
                    title: 'Grill, griddle, barbeque or broil?',
                    say: [
                        'These four sound alike, so look at **what is under the food**.',
                        '**Grilling**: open bars or grooves, and fat drips away. **Griddling**: a solid flat plate, like a tawa. **Barbeque**: hot coals and smoke. **Broiling**: a dry pan, which drives moisture out of spices.'
                    ],
                    see: { kind: 'sort', groups: ['Grill', 'Griddle', 'Barbeque', 'Broil'], items: [['Dosa on a flat tawa', 1, 'The surface is solid and flat.'], ['Paneer with dark stripes', 0, 'The stripes come from the grooves.'], ['Kebab with a smoky taste', 2, 'The smoke comes from coal or wood.'], ['Cumin in a dry pan', 3, 'No oil and no water, just a dry pan.'], ['Steak on a hot flat plate', 1, 'A flat plate again.'], ['Fat drips off as it cooks', 0, 'It can only drip through something open.']], done: 'That is the whole trick: check what the food is sitting on.' },
                    ask: ['Why are spices broiled before grinding?', ['To make them oily', 'To make them sweet', 'To remove moisture, so they grind easily', 'To make them soft'], 2, 'What does a dry, hot pan take away?', 'Dry spices powder easily and also keep for longer.']
                },
                {
                    title: 'Cooking in fat',
                    say: [
                        'Oil gets far hotter than water, so frying is quick. The three types differ in **how much oil** there is.',
                        'Tap each one.'
                    ],
                    see: { kind: 'flow', begin: 'Tap one to read about it.', rows: [{ items: [{ name: 'Sauté', formula: 'a spoonful', about: 'French for "to jump". Little fat, high flame, and you keep tossing so nothing burns. Cut the pieces evenly.' }] }, { arrow: 'more oil', items: [{ name: 'Shallow fry', formula: 'covers the base', about: 'one side cooks at a time, as with a paratha. Food often soaks up more oil this way.' }] }, { arrow: 'much more oil', items: [{ name: 'Deep fry', formula: '175 to 190°C', about: 'the food is completely under hot oil. A coating of batter or crumbs protects it.' }] }] },
                    ask: ['Deep frying has the most oil in the pan. Which one often leaves more oil in the food?', ['Sauté', 'Boiling', 'Deep frying', 'Shallow frying'], 3, 'Really hot oil seals the outside at once. Which one cooks more slowly, one side at a time?', 'Shallow-fried food sits longer in oil that isn\'t as hot, so it absorbs more.']
                },
                {
                    title: 'Looking after the oil',
                    say: [
                        'Used oil turns dark, smoky and bad-smelling. **Heat, air, moisture, salt and food bits** all break it down.',
                        'Once you know the enemies, the rules make sense. Sort these.'
                    ],
                    see: { kind: 'sort', groups: ['Saves the oil', 'Spoils the oil'], items: [['Strain out food bits', 0, 'Bits left behind burn and turn it dark.'], ['Add salt over the pan', 1, 'Salt falls in and breaks the oil down.'], ['Put wet potatoes in', 1, 'Moisture spoils oil, and it spits.'], ['Add some fresh oil often', 0, 'Replacing 15 to 20% keeps it good for longer.'], ['Heat it until it smokes', 1, 'Overheating breaks it down fastest.'], ['Cover it when it is cool', 0, 'Less air gets to it.']], done: 'Clean, dry, not too hot, and topped up with fresh oil.' },
                    ask: ['How much of the frying oil should be replaced with fresh oil regularly?', ['1 to 2%', '15 to 20%', '50 to 60%', 'All of it, every time'], 1, 'Enough to freshen it, without wasting most of it.', 'Replacing 15 to 20% regularly makes the oil last.']
                }
            ],
            recap: [
                'Heat travels by **conduction, convection, radiation and induction**.',
                'Moist heat: **poach 71 to 82°C, simmer 85 to 96°C, boil 100°C, steam 106 to 121°C**.',
                '**Steaming** loses the fewest nutrients, because the food never touches the water.',
                '**Stew** is served with its liquid. **Braise** is browned in fat first. **Blanch** is only partly cooked.',
                '**Dry heat** browns food. Grill is grooved, griddle is flat, barbeque uses coals.',
                '**Deep frying** is 175 to 190°C. Keep the oil clean and dry, and top it up.'
            ]
        },
        '3': {
            steps: [
                {
                    title: 'Which part of the plant is it?',
                    say: [
                        'A vegetable is just a **part of a plant** that we eat. Cooks group them by which part it is, because parts behave alike when cooked.',
                        'Leaves cook in a minute. Roots take much longer. Sort these.'
                    ],
                    see: { kind: 'sort', groups: ['Root', 'Stem', 'Leaf', 'Flower'], items: [['Carrot', 0, 'It grows down into the soil.'], ['Spinach', 2, 'You are eating the leaf itself.'], ['Cauliflower', 3, 'The white head is a bunch of flower buds.'], ['Celery', 1, 'Those long sticks hold up the leaves.'], ['Broccoli', 3, 'Leave it to grow and it opens yellow flowers.'], ['Beetroot', 0, 'The clue is in the name.'], ['Asparagus', 1, 'It is a young shoot.'], ['Cabbage', 2, 'Leaves wrapped tightly over each other.']], done: 'You will also meet bulbs (onion), tubers (potato), pods (peas), fruits (tomato) and fungi (mushroom).' },
                    ask: ['Tomato and brinjal belong to the fruit group of vegetables because they', ['Are sweet', 'Have seeds inside', 'Grow on trees', 'Are red'], 1, 'Cut a tomato open. What do you see?', 'In plant terms, the part that holds the seeds is the fruit.']
                },
                {
                    title: 'Potatoes: floury or waxy?',
                    say: [
                        'A potato is a **tuber**, an underground stem swollen with stored food. That food is **starch**, and the amount changes everything.',
                        '**Floury (mealy)** potatoes have lots of starch, so they fall apart: perfect for mashing. **Waxy** ones have little, so they hold their shape: right for salads and soups.'
                    ],
                    see: { kind: 'tube', label: 'Boil each potato', start: 'Which potato goes into the pot?', options: [{ label: 'Floury potato', colour: '#EFE6CC', solid: '#FFF6DC', bubbles: true, caption: 'It breaks up and clouds the water. Mash it.' }, { label: 'Waxy potato', colour: '#DDEFFB', solid: '#F2C14E', bubbles: true, caption: 'It stays whole and the water stays clear. Use it in a salad.' }] },
                    ask: ['Your potato salad has turned to mush. Which potato did you use?', ['Waxy', 'A baby one', 'Floury', 'A cold one'], 2, 'Which one is full of starch and falls apart?', 'High starch makes it fall apart, which is good for mash but bad for salad.']
                },
                {
                    title: 'A fruit has layers',
                    say: [
                        'Think of a mango: thin skin, juicy flesh, hard stone. Those three layers have names.',
                        '**Exo** means outside, **meso** means middle, **endo** means inside. Build it from the seed outwards.'
                    ],
                    see: { kind: 'layers', label: 'The layers of a mango', start: 'Start in the middle and work outwards.', items: [{ name: 'Seed', colour: '#E8D3A8', h: 24, w: 90, caption: 'The seed sits right in the centre.' }, { name: 'Endocarp', colour: '#C9A06B', h: 24, w: 130, caption: 'Endocarp: the inner layer. In a mango it is the hard stone.' }, { name: 'Mesocarp', colour: '#FFC53D', h: 48, w: 175, caption: 'Mesocarp: the middle layer. In a mango it is the part you eat.' }, { name: 'Exocarp', colour: '#8CCB5E', h: 20, w: 215, caption: 'Exocarp: the outer skin. All three together are called the pericarp.' }] },
                    ask: ['When you eat a mango, which layer are you enjoying?', ['Exocarp', 'Endocarp', 'Pericarp skin', 'Mesocarp'], 3, 'It is the thick one in the middle.', 'Meso means middle, and that is where the juicy flesh is.']
                },
                {
                    title: 'One flower or many?',
                    say: [
                        'Fruits come from flowers, and there are three ways it can happen.',
                        '**Simple**: one flower makes one fruit (apple). **Aggregate**: one flower makes many tiny fruits together (strawberry). **Multiple**: many flowers join into one fruit (pineapple). Watch that last one.'
                    ],
                    see: { kind: 'scene', label: 'Many flowers joining into one pineapple', button: 'Let them grow', before: 'Many separate flowers on one stalk.', after: 'They grew into each other and became one pineapple. Each "eye" on it was once a flower.', atoms: [[130, 60, 278, 74], [220, 150, 322, 74], [300, 55, 256, 106], [380, 150, 300, 106], [470, 60, 344, 106], [160, 160, 278, 138], [440, 160, 322, 138]].map(([x, y, x2, y2]) => ({ s: '✿', s2: '', x, y, x2, y2, r: 22, c: '#F7A8C4', c2: '#F2B84B' })) },
                    ask: ['A strawberry comes from one flower but is made of many tiny fruits. It is', ['Aggregate', 'Simple', 'Multiple', 'A drupe'], 0, 'One flower, many fruits. Which word was that?', 'Aggregate: one flower gives many small fruits packed together.']
                },
                {
                    title: 'Five simple fruit families',
                    say: [
                        'Simple fruits (one flower, one fruit) split into five families. Look for the **clue inside**.',
                        '**Berry**: soft all through. **Hesperidium**: citrus with an oily rind. **Pepo**: melons with a hard rind. **Drupe**: one stone. **Pome**: a core with seeds.'
                    ],
                    see: { kind: 'sort', groups: ['Berry', 'Hesperidium', 'Pepo', 'Drupe', 'Pome'], items: [['Orange', 1, 'Citrus, with an oily rind.'], ['Cherry', 3, 'It has a single stone.'], ['Watermelon', 2, 'A melon with a hard rind.'], ['Apple', 4, 'It has a core with seeds.'], ['Grapes', 0, 'Soft and juicy all through.'], ['Peach', 3, 'One big stone in the middle.'], ['Lemon', 1, 'Another citrus fruit.']], done: 'To remember them: Big Happy People Dance Proudly. Berry, Hesperidium, Pepo, Drupe, Pome.' },
                    ask: ['An apricot has one hard stone, so it is a', ['Pome', 'Drupe', 'Pepo', 'Berry'], 1, 'Same family as cherry and peach.', 'One stone means drupe.']
                },
                {
                    title: 'Red cabbage plays tricks',
                    say: [
                        'Colours in vegetables come from **pigments**. Some react to **acid** (lemon, vinegar) and **alkali** (baking soda), just like litmus.',
                        'Red cabbage has a pigment called **anthocyanin**. Test it.'
                    ],
                    see: { kind: 'tube', label: 'Red cabbage water', colour: '#8E5BB5', start: 'Purple water from boiled red cabbage.', options: [{ label: 'Add lemon', colour: '#E0355E', caption: 'Bright red. Acid keeps red vegetables red.' }, { label: 'Add baking soda', colour: '#3B6FD0', caption: 'Blue! Alkali turns anthocyanin blue, which looks odd on a plate.' }, { label: 'Add water', colour: '#9C74BD', caption: 'Only paler. Plain water is neutral.' }] },
                    ask: ['Your red cabbage is turning blue in the pan. What should you add?', ['Baking soda', 'Oil', 'A little lemon juice', 'More water'], 2, 'What turned the tube bright red?', 'A little acid brings the red back.']
                },
                {
                    title: 'Keeping greens green',
                    say: [
                        'Green comes from **chlorophyll**, and it is fussy. Vegetables give off a little acid as they cook, and acid turns green to a dull olive.',
                        'So cook greens for a **short time** with the lid **off**, and the acid floats away in the steam. What about a pinch of soda? Try all three.'
                    ],
                    see: { kind: 'tube', label: 'Beans in the pan', colour: '#6FBF4B', start: 'Fresh green beans. How will you cook them?', options: [{ label: 'Lid on, long time', colour: '#A3A24A', bubbles: true, caption: 'Dull olive green. The acid was trapped under the lid.' }, { label: 'Lid off, short time', colour: '#4FB83A', bubbles: true, caption: 'Fresh green, and still a little crunchy. Do this one.' }, { label: 'With soda', colour: '#1FC94B', bubbles: true, caption: 'Very bright green, but mushy, and vitamins are lost. Not worth it.' }] },
                    ask: ['Why leave the lid off for green vegetables?', ['So the acid can escape', 'So they cook slower', 'To add air', 'To keep them warm'], 0, 'What turned the beans dull?', 'The acid leaves with the steam, so it can\'t dull the chlorophyll.']
                },
                {
                    title: 'White, orange and beetroot',
                    say: [
                        'Three more pigments. **Flavones** make cauliflower white: acid keeps them white, and alkali turns them yellow.',
                        '**Carotenoids** make carrots orange. They are tough and hardly change, but they dissolve in **fat**, which is why oil turns orange.',
                        '**Betalains** make beetroot red, and they pour out of any cut. So boil it **whole, with its skin on**.'
                    ],
                    see: { kind: 'tube', label: 'What happens to the colour?', start: 'Pick one to test.', options: [{ label: 'Cauliflower + lemon', colour: '#FFFFFF', caption: 'Stays white. Lemon is right for white vegetables.' }, { label: 'Cauliflower + soda', colour: '#F1DE7E', caption: 'Turns yellowish. Alkali does this to flavones.' }, { label: 'Carrot + oil', colour: '#F9A23B', caption: 'The oil turns orange. Carotenoids dissolve in fat.' }, { label: 'Cut beetroot + water', colour: '#C2185B', caption: 'The red leaks out through every cut.' }] },
                    ask: ['Which pigment hardly changes with acid or alkali?', ['Flavones', 'Anthocyanin', 'Chlorophyll', 'Carotenoids'], 3, 'Think of a carrot. Does lemon change it?', 'Carotenoids are stable, but they do dissolve in fat.']
                },
                {
                    title: 'Firm or soft?',
                    say: [
                        'Plant cells are held together by **cellulose** and **pectin**, a kind of natural glue. Heat weakens the glue, so the vegetable softens.',
                        '**Acid and sugar** protect the glue, so food stays firm and takes longer to cook. **Baking soda** destroys it, and you get mush.'
                    ],
                    see: { kind: 'scene', label: 'Plant cells coming apart', button: 'Heat it', before: 'Raw: the cells are packed tightly, stuck together with pectin.', after: 'Cooked: the pectin has weakened and the cells slide apart. It feels soft.', atoms: [[262, 82, 215, 62], [300, 82, 305, 58], [338, 82, 395, 72], [262, 120, 200, 140], [300, 120, 290, 118], [338, 120, 375, 150], [281, 156, 265, 175], [319, 156, 335, 178]].map(([x, y, x2, y2]) => ({ s: 'cell', x, y, x2, y2, r: 20, c: '#BFE3A1', c2: '#DCE8B5' })) },
                    ask: ['You add tomatoes (acidic) to a pot of raw potatoes. The potatoes will', ['Cook faster', 'Take longer to soften', 'Turn blue', 'Dissolve'], 1, 'Does acid protect the glue or destroy it?', 'Acid keeps pectin firm, so soften the potatoes first and add tomato later.']
                },
                {
                    title: 'Saving the vitamins',
                    say: [
                        'You already know the enemies: **water, air, heat and time**. Vitamins escape through every cut surface.',
                        'With that one idea you can work out every exam tip yourself. Sort these.'
                    ],
                    see: { kind: 'sort', groups: ['Saves nutrients', 'Loses nutrients'], items: [['Wash whole, then cut', 0, 'No cut surfaces, so nothing leaks out while washing.'], ['Soak cut pieces', 1, 'Vitamins B and C drift into the water.'], ['Cut big pieces', 0, 'Fewer cut surfaces.'], ['Throw away the water', 1, 'Up to half of the vitamin C may be in it.'], ['Start in boiling water', 0, 'Less time in the pot.'], ['Use the water in soup', 0, 'You get the vitamins back.'], ['Peel thickly', 1, 'Many nutrients are just under the skin.']], done: 'Less cutting, less water, less time.' },
                    ask: ['Why use cooking water in a soup or gravy?', ['It is hotter', 'It has no taste', 'Vitamins have dissolved in it', 'It is cleaner'], 2, 'Where did vitamins B and C go?', 'They dissolved in the water, so using it brings them back.']
                },
                {
                    title: 'Cutting with a purpose',
                    say: [
                        'Pieces of the **same size** cook at the same speed and look neat. That is why cuts have names.',
                        'Tap each one.'
                    ],
                    see: { kind: 'flow', begin: 'Tap a cut to see what it looks like.', rows: [{ items: [{ name: 'Julienne', about: 'thin strips, like matchsticks. Used in noodles and salads.' }, { name: 'Baton', about: 'thick sticks, like French fries.' }, { name: 'Dice', about: 'neat cubes, all the same size.' }] }, { arrow: 'and these', items: [{ name: 'Chop', about: 'small, uneven pieces, for onions in a gravy.' }, { name: 'Scoop', about: 'round balls, made with a Parisian scoop. Pretty with melon.' }, { name: 'Turned', about: 'shaped like a small barrel.' }] }] },
                    ask: ['French fries are cut as', ['Batons', 'Julienne', 'Dice', 'Turned'], 0, 'Thick sticks, not thin ones.', 'A baton is a thick stick. Julienne is matchstick thin.']
                }
            ],
            recap: [
                'Vegetables are grouped by **plant part**: bulbs, roots, tubers, flowers, fruits, leaves, pods, stems and fungi.',
                'Fruit layers: **exocarp, mesocarp, endocarp**. Together they are the pericarp.',
                '**Simple** (one flower, one fruit), **aggregate** (one flower, many fruits), **multiple** (many flowers, one fruit).',
                '**Acid** keeps red and white vegetables bright. **Greens**: short time, lid off.',
                '**Acid and sugar** keep food firm. **Soda** makes it mushy.',
                'Save nutrients: **wash then cut, big pieces, little water, short time, use the water**.'
            ]
        },
        '4': {
            steps: [
                {
                    title: 'Why soup comes first',
                    say: [
                        'Soup is a **liquid food** made from vegetables, meat, fish or poultry with herbs and spices.',
                        'It is served at the **start** of a meal for good reason: the warm smell wakes up your **appetite**, it is easy to digest, and it doesn\'t fill you up.'
                    ],
                    ask: ['Which is NOT a reason to have soup?', ['It gives fluids', 'It is easy to digest', 'It wakes up the appetite', 'It replaces every other food'], 3, 'Would you get everything you need from soup alone?', 'Soup is a healthy start to a meal, not the whole diet.']
                },
                {
                    title: 'Thin, thick or cold',
                    say: [
                        'There are dozens of soups but only three families. **Thin** soups flow like water. **Thick** soups coat a spoon. **Cold** soups are served chilled.',
                        'Try sorting them. A wrong guess tells you more about the soup.'
                    ],
                    see: { kind: 'sort', groups: ['Thin', 'Thick', 'Cold'], items: [['Consommé', 0, 'It is perfectly clear.'], ['Gazpacho', 2, 'A chilled soup from Spain.'], ['Purée soup', 1, 'Blended pulses or potato make it thick.'], ['Broth', 0, 'Runny, with small pieces in it.'], ['Bisque', 1, 'A shellfish soup thickened with rice.'], ['Vichyssoise', 2, 'Leek and potato soup, served chilled.'], ['Chowder', 1, 'Almost a stew, made with milk.']], done: 'Thin: consommé and broth. Thick: cream, purée, bisque, velouté, chowder.' },
                    ask: ['Both are thin. How is a broth different from a consommé?', ['It has small pieces in it', 'It is cold', 'It has cream', 'It is made of shellfish'], 0, 'Which of the two is crystal clear?', 'Consommé is cleared until transparent. Broth keeps its little pieces.']
                },
                {
                    title: 'How to make a soup crystal clear',
                    say: [
                        'Stock starts out cloudy with tiny bits. How do you make it so clear that you can see the bottom of the bowl?',
                        'Stir in **egg white and minced meat**, then heat it slowly. The protein sets like a net, catches the bits, and floats to the top.'
                    ],
                    see: { kind: 'scene', label: 'Egg white clearing the stock', button: 'Heat it slowly', before: 'Cloudy stock with bits everywhere. E is egg white.', after: 'The egg set, trapped the bits, and floated up as a "raft". Strain it, and the soup below is clear.', atoms: [['E', 130, 60, 200, 48], ['·', 180, 120, 232, 62], ['E', 240, 160, 265, 46], ['·', 290, 90, 298, 62], ['E', 340, 140, 332, 48], ['·', 390, 70, 364, 62], ['E', 440, 120, 398, 46], ['·', 470, 170, 430, 58], ['·', 150, 170, 168, 58]].map(([s, x, y, x2, y2]) => (s === 'E' ? { s, x, y, x2, y2, r: 24, c: '#FFF6E0', c2: '#FFFFFF' } : { s: '', x, y, x2, y2, r: 10, c: '#A98B6A' })) },
                    ask: ['What clears a consommé?', ['Corn flour', 'Cream', 'Egg white and meat', 'Rice'], 2, 'What became the net in the picture?', 'The proteins set when heated and carry the bits up to the top.']
                },
                {
                    title: 'What makes a soup thick?',
                    say: [
                        'Most thickeners are **starch**. Tiny grains of it swell in hot liquid until they press against each other, so the soup can\'t flow as easily.',
                        'Watch the grains.'
                    ],
                    see: { kind: 'scene', label: 'Starch grains swelling in hot soup', button: 'Stir and heat', before: 'Small starch grains with plenty of water between them. Still runny.', after: 'Each grain soaked up water and swelled. They are crowded now, so the soup is thick.', atoms: [[150, 70], [240, 67], [330, 75], [430, 67], [190, 140], [285, 135], [375, 145], [460, 140]].map(([x, y]) => ({ s: '', x, y, x2: x, y2: y, r: 17, k2: 2.5, c: '#F5E6B8', c2: '#EED48A' })) },
                    ask: ['A purée soup needs no flour, because', ['It is cold', 'It has cream', 'It is strained', 'Potato and pulses have their own starch'], 3, 'What is in a potato that swells?', 'The vegetable brings its own starch.']
                },
                {
                    title: 'Match the soup to its thickener',
                    say: [
                        'Each thick soup has its own secret. Learn the secret and you know the soup.',
                        'Tap each box.'
                    ],
                    see: { kind: 'flow', begin: 'Tap a soup to find its secret.', rows: [{ items: [{ name: 'Cream', about: 'refined flour with milk or cream. Named after its main vegetable, like cream of mushroom.' }, { name: 'Purée', about: 'its own starch, from blended potato or pulses.' }, { name: 'Bisque', about: 'rice, with shellfish such as prawns.' }] }, { arrow: 'and two more', items: [{ name: 'Velouté', about: 'stock and cooked flour, finished with egg yolk and cream for a velvety feel.' }, { name: 'Chowder', about: 'chunks of seafood or vegetables with milk. Served with crackers.' }] }] },
                    ask: ['Velouté is finished with', ['Rice', 'Egg yolk and cream', 'Crackers', 'Cheese and croutons'], 1, 'Its name sounds like velvet. What feels velvety?', 'Egg yolk and cream make it smooth and rich.']
                },
                {
                    title: 'Making cream of vegetable soup',
                    say: [
                        'If you know **why** each step comes where it does, you never have to memorise the order.',
                        'Send it round once.'
                    ],
                    see: { kind: 'cycle', once: true, centre: 'Cream of vegetable soup', button: 'Start cooking', items: [{ name: 'Sauté', about: 'onion, garlic and bay leaf in butter, to bring out the smell first.' }, { name: 'Vegetables', about: 'add and stir them, so they pick up that flavour.' }, { name: 'Flour', about: 'cook it for one minute, or the soup tastes raw.' }, { name: 'Milk and water', about: 'pour in and cook until soft. The flour swells and thickens it.' }, { name: 'Blend, strain', about: 'blend until smooth, then strain out stringy bits.' }, { name: 'Cream', about: 'reheat, then add cream at the very end so it doesn\'t split.' }] },
                    ask: ['Why cook the flour for a minute before adding milk?', ['To take away its raw taste', 'To turn it black', 'To make it sweet', 'To cool it'], 0, 'Have you ever tasted uncooked flour?', 'A minute in the butter cooks away the raw taste.']
                },
                {
                    title: 'Soups around the world',
                    say: [
                        'Some soups are famous for where they come from. **Minestrone** has pasta. **French onion** has cheese on toast floating on top. **Mulligatawny** means "pepper water" in Tamil.',
                        'Send each one home.'
                    ],
                    see: { kind: 'sort', groups: ['Italy', 'France', 'India'], items: [['Minestrone', 0, 'Look for pasta.'], ['Mulligatawny', 2, 'The name comes from Tamil.'], ['French onion soup', 1, 'The name gives it away.'], ['Tamatar shorba', 2, 'Tamatar is Hindi for tomato.']], done: 'Tamatar shorba has no added starch, so it stays thin.' },
                    ask: ['A soup of vegetables, beans and pasta is', ['Mulligatawny', 'Bisque', 'Minestrone', 'Vichyssoise'], 2, 'Which country loves pasta?', 'Minestrone comes from Italy.']
                }
            ],
            recap: [
                'Soup is served **first**: it wakes up the appetite and is easy to digest.',
                '**Thin**: consommé (clear), broth (small pieces). **Cold**: gazpacho, vichyssoise.',
                '**Consommé** is cleared with egg and meat.',
                '**Thick**: cream, purée (own starch), bisque (shellfish and rice), velouté (egg yolk and cream), chowder (milk).',
                'Starch thickens because its grains **swell** in hot liquid.',
                'Minestrone is from Italy, French onion from France, mulligatawny from India.'
            ]
        },
        '5': {
            steps: [
                {
                    title: 'What counts as a salad?',
                    say: [
                        'A salad is a dish of raw or cooked ingredients, mostly served **cold**, with a **dressing**.',
                        'One vegetable with dressing is a **simple** salad. More than one ingredient makes it a **compound** salad.'
                    ],
                    ask: ['Cucumber, tomato, chickpeas and a dressing make a', ['Simple salad', 'Compound salad', 'Canapé', 'Garnish'], 1, 'Count the ingredients.', 'More than one main ingredient makes it compound.']
                },
                {
                    title: 'Build it from the plate up',
                    say: [
                        'Every good salad has **four parts**, and each one has a job.',
                        'Add them one at a time and see what each brings.'
                    ],
                    see: { kind: 'layers', label: 'A salad built in four parts', start: 'An empty plate. What goes down first?', items: [{ name: 'Base', colour: '#8CCB5E', h: 26, w: 220, caption: 'Base: leaves like lettuce. They hold the salad together and give a colour contrast.' }, { name: 'Body', colour: '#F6B26B', h: 48, w: 185, caption: 'Body: the main part, such as chicken or pasta. It gives the salad its name.' }, { name: 'Dressing', colour: '#FFE58A', h: 18, w: 155, caption: 'Dressing: a sauce that adds flavour, tartness and moisture.' }, { name: 'Garnish', colour: '#FF8FA3', h: 18, w: 80, caption: 'Garnish: a small touch to please the eye. It is the only optional part.' }] },
                    ask: ['A menu says "Chicken salad". Which part gave it that name?', ['Base', 'Dressing', 'Garnish', 'Body'], 3, 'Where in the salad is the chicken?', 'The body is the main part, so the salad is named after it.']
                },
                {
                    title: 'Who does what?',
                    say: ['Now without the picture. Which part of the salad is each of these?'],
                    see: { kind: 'sort', groups: ['Base', 'Body', 'Dressing', 'Garnish'], items: [['Iceberg lettuce', 0, 'A leafy layer underneath.'], ['Mayonnaise', 2, 'A sauce that adds moisture.'], ['Boiled pasta', 1, 'The main part of a pasta salad.'], ['Mint sprig', 3, 'Just for looks.'], ['Vinaigrette', 2, 'Oil and vinegar, for tartness.'], ['Radicchio leaves', 0, 'A red leaf that sits below.'], ['Grilled chicken', 1, 'The filling, main part.']], done: 'Base holds, body names, dressing flavours, garnish pleases the eye.' },
                    ask: ['Which part can you leave out?', ['Body', 'Base', 'Garnish', 'Dressing'], 2, 'Which one is there only for looks?', 'Garnish adds eye appeal, but the salad works without it.']
                },
                {
                    title: 'Why you shake the dressing',
                    say: [
                        'A **vinaigrette** is oil and vinegar. Shake it and it looks mixed, but leave it and something happens.',
                        '**Mayonnaise** is also mostly oil, yet it stays smooth. Its secret is **egg yolk**, which holds the oil and the sour liquid together.'
                    ],
                    see: { kind: 'scene', label: 'Oil drops in vinegar', button: 'Leave it to stand', before: 'Just shaken: oil drops are spread all through the vinegar.', after: 'Oil is lighter, so it floated up and joined together. Shake it again before serving.', atoms: [[140, 150, 200, 48], [210, 90, 236, 50], [270, 165, 272, 47], [330, 100, 308, 50], [390, 160, 344, 48], [450, 95, 380, 50], [240, 130, 418, 48], [360, 70, 164, 50]].map(([x, y, x2, y2]) => ({ s: 'oil', x, y, x2, y2, r: 21, c: '#FFE07A' })) },
                    ask: ['What keeps mayonnaise from separating?', ['Egg yolk', 'Salt', 'Ice', 'Lettuce'], 0, 'What does it have that a vinaigrette doesn\'t?', 'Egg yolk grips both the oil and the sour liquid.']
                },
                {
                    title: 'When does it reach the table?',
                    say: [
                        'What is in a salad decides **when** you eat it. Something light opens the meal. Something filling can be the meal.',
                        'Tap each type.'
                    ],
                    see: { kind: 'flow', begin: 'Tap a type to see when it is served.', rows: [{ items: [{ name: 'Vegetable', about: 'an appetiser, before the meal. Light, like coleslaw or a tossed salad.' }, { name: 'Fruit', about: 'an appetiser or a dessert, as it is sweet and fresh.' }] }, { arrow: 'more filling', items: [{ name: 'Pasta', about: 'a side dish or a light meal.' }, { name: 'Protein', about: 'a main course. Ham and chicken or a chef\'s salad fills you up.' }] }] },
                    ask: ['Which salad could be your whole lunch?', ['Tossed green salad', 'Ham and chicken salad', 'Fruit with honey', 'Coleslaw'], 1, 'Which one has the most protein?', 'Protein salads are filling, so they are served as a main course.']
                }
            ],
            recap: [
                'A salad is mostly served **cold**, with a **dressing**. Simple has one ingredient, compound has more.',
                'Four parts: **Base, Body, Dressing, Garnish**.',
                'The **body** gives the name. The **garnish** is optional.',
                'Vegetable is an appetiser, fruit an appetiser or dessert, pasta a side, **protein a main course**.'
            ]
        },
        '6': {
            steps: [
                {
                    title: 'More than bread and filling',
                    say: [
                        'A sandwich is food between slices of bread. A **good** one balances four things: **temperature, texture, flavour and appearance**.',
                        'Think of soft bread with crunchy cucumber. That contrast is what makes you want another bite.'
                    ],
                    ask: ['Crunchy cucumber in soft bread is a balance of', ['Temperature', 'Price', 'Texture', 'Colour'], 2, 'Crunchy and soft are about how it feels.', 'Texture is how food feels in your mouth.']
                },
                {
                    title: 'Build one',
                    say: ['Three parts: **bread, spread, filling**. But a sandwich has the spread twice. Build it, and you will see why.'],
                    see: { kind: 'layers', label: 'A sandwich built in layers', start: 'Start with the first slice.', items: [{ name: 'Bread', colour: '#E2B47A', h: 28, w: 200, caption: 'About 12 hours old and at room temperature. Very fresh bread turns soggy and tears.' }, { name: 'Spread', colour: '#FFE58A', h: 14, w: 190, caption: 'Butter right up to the edges. It is a raincoat for the bread.' }, { name: 'Filling', colour: '#8CCB5E', h: 34, w: 195, caption: 'Cheese, vegetables, egg or chicken. About one-third of the sandwich, and never any bones.' }, { name: 'Spread', colour: '#FFE58A', h: 14, w: 190, caption: 'The other slice needs its raincoat too.' }, { name: 'Bread', colour: '#E2B47A', h: 28, w: 200, caption: 'Done. BSF: Bread, Spread, Filling.' }] },
                    ask: ['How much of the sandwich should the filling be?', ['About one-third', 'All of it', 'About one-tenth', 'Nine-tenths'], 0, 'It shares the space with the bread and spread.', 'About one-third. Any more and it falls out.']
                },
                {
                    title: 'Why the spread matters',
                    say: [
                        'Tomato and cucumber are full of water, and bread soaks up water like a sponge. Leave them touching and lunch is soggy.',
                        'Butter and mayonnaise are mostly **fat**, and water can\'t get through fat.'
                    ],
                    see: { kind: 'scene', label: 'Water moving from the filling to the bread', button: 'Wait until lunch', before: 'No spread. Juicy tomato is right next to the bread.', after: 'The water moved into the bread, and now it is soggy. A layer of butter would have stopped it.', atoms: [{ s: 'Bread', s2: 'Soggy', x: 200, y: 110, x2: 200, y2: 110, r: 62, c: '#F0D3A2', c2: '#C9A97A' }, { s: 'Tomato', x: 400, y: 110, x2: 400, y2: 110, r: 62, c: '#FF7A6B', c2: '#F2A79E' }, { s: '', x: 372, y: 78, x2: 178, y2: 74, r: 10, c: '#7FC4FF' }, { s: '', x: 430, y: 82, x2: 226, y2: 82, r: 10, c: '#7FC4FF' }, { s: '', x: 378, y: 146, x2: 176, y2: 146, r: 10, c: '#7FC4FF' }, { s: '', x: 424, y: 148, x2: 222, y2: 150, r: 10, c: '#7FC4FF' }] },
                    ask: ['The main job of the spread is to', ['Make it heavier', 'Stop the bread going soggy', 'Hold bones', 'Cook the filling'], 1, 'It is a raincoat.', 'It keeps water out of the bread, and adds flavour too.']
                },
                {
                    title: 'Open, closed or neither?',
                    say: [
                        'Count the slices. **One slice** with a topping is an **open** sandwich. **Two or more** is **closed**.',
                        'A **canapé** is neither. It is a one-bite snack on crisp toast or a biscuit, served at cocktail time.'
                    ],
                    see: { kind: 'sort', groups: ['Open', 'Closed', 'Canapé'], items: [['One slice with toppings', 0, 'Only one slice.'], ['Club sandwich', 1, 'Three slices, so it is closed.'], ['Topped biscuit, one bite', 2, 'A crisp base and just one bite.'], ['Tea sandwich', 1, 'Small, but still two slices.'], ['Double decker', 1, 'Bread, filling, bread, filling, bread.'], ['Snack on a cocktail tray', 2, 'Served on a salver before dinner.']], done: 'Watch out in the exam: club is closed, and a canapé isn\'t a sandwich.' },
                    ask: ['A club sandwich has three slices of bread. It is', ['Open', 'A canapé', 'Neither', 'Closed'], 3, 'Two or more slices means...', 'Closed. It just has an extra layer.']
                },
                {
                    title: 'Building a canapé',
                    say: ['A canapé is small, so every part has to earn its place. Look at how it differs from a sandwich: the base is **crisp**, not soft.'],
                    see: { kind: 'layers', label: 'A canapé built in layers', start: 'It starts with something crisp.', items: [{ name: 'Crisp base', colour: '#D9A05B', h: 22, w: 130, caption: 'Toast or a biscuit. It must be firm enough to pick up.' }, { name: 'Spread', colour: '#FFE58A', h: 14, w: 122, caption: 'It adds flavour and glues the topping on.' }, { name: 'Topping', colour: '#FF9A9A', h: 26, w: 112, caption: 'Cheese, egg, fish or vegetables, cut neatly.' }, { name: 'Garnish', colour: '#8CCB5E', h: 16, w: 74, caption: 'A tiny decoration. The whole thing is one bite.' }] },
                    ask: ['The base of a canapé is', ['Soft fresh bread', 'Crisp toast or a biscuit', 'Lettuce', 'Pasta'], 1, 'You pick it up with two fingers.', 'A crisp base holds its shape and gives a crunch.']
                }
            ],
            recap: [
                'A good sandwich balances **temperature, texture, flavour and appearance**.',
                'Three parts: **Bread, Spread, Filling**. The filling is about one-third.',
                'Use bread about **12 hours old**. The spread stops it going **soggy**.',
                '**Open** has one slice. **Closed** has two or more, so a club is closed.',
                'A **canapé** is a one-bite snack on a **crisp** base, and isn\'t a sandwich.'
            ]
        },
        '1': {
            steps: [
                {
                    title: 'Why do we cook at all?',
                    say: [
                        'We could eat many things raw. We cook because heat makes food **tasty**, **easier to digest** and nicer to look at, and lets us mix foods into a balanced meal.',
                        'The most important reason is one you can\'t see. Watch the germs.'
                    ],
                    see: { kind: 'scene', label: 'Germs on raw food', button: 'Cook it', before: 'Raw food can carry bacteria. You can\'t see or smell most of them.', after: 'Enough heat kills them. The food is safe, and it keeps for longer too.', atoms: [{ s: 'Food', x: 300, y: 110, x2: 300, y2: 110, r: 62, c: '#F2B8A0', c2: '#C98B5E' }, ...[[215, 60], [385, 62], [205, 140], [395, 150], [300, 40], [300, 182]].map(([x, y]) => ({ s: '', x, y, x2: x, y2: y, r: 13, k2: 0.01, c: '#8CD65E' }))] },
                    ask: ['Why does cooked food stay good for longer than raw food?', ['It is hotter', 'It has more colour', 'Heat kills bacteria', 'It has no water'], 2, 'What spoils food?', 'Bacteria spoil food, and heat kills them.']
                },
                {
                    title: 'Protein sets',
                    say: [
                        'Crack an egg into a hot pan and the clear part turns white and solid. Inside, long folded protein chains have opened up and tangled together.',
                        'This is **coagulation**. Heat it further and see what goes wrong.'
                    ],
                    see: { kind: 'tube', label: 'Heat an egg white', colour: '#EAF3E0', start: 'Raw egg white: clear and runny.', options: [{ label: 'A little heat', colour: '#FFFFFF', drop: false, temp: 'up', caption: 'White and just set. The protein has coagulated.' }, { label: 'Too much heat', colour: '#E9DFC8', solid: '#D2C09A', drop: false, temp: 'up', caption: 'Rubbery. The protein squeezed its water out.' }, { label: 'Raw again', colour: '#EAF3E0', drop: false, temp: 'down', caption: 'Clear and runny. In real life you can\'t go back: coagulation is permanent.' }] },
                    ask: ['Egg white turning solid and white is', ['Coagulation', 'Caramelisation', 'Gelatinisation', 'Evaporation'], 0, 'Egg white is protein. What does protein do?', 'Protein coagulates, which means it sets.']
                },
                {
                    title: 'Starch in water swells',
                    say: [
                        'Rice, wheat and potato are full of **starch** grains. In hot water they drink it up, **swell and burst**, and the liquid turns thick.',
                        'That is **gelatinisation**. You have seen it in thick rice water.'
                    ],
                    see: { kind: 'scene', label: 'Starch grains in hot water', button: 'Add hot water', before: 'Tiny, hard, dry grains of starch.', after: 'They soaked up water, swelled and began to burst. The water is now a thick gel.', energy: 'in', atoms: [[180, 70], [290, 67], [400, 75], [220, 150], [330, 145], [440, 150]].map(([x, y]) => ({ s: '', x, y, x2: x, y2: y, r: 18, k2: 2.4, c: '#F5E6B8', c2: '#EED48A' })) },
                    ask: ['Gelatinisation needs starch, heat and', ['Oil', 'Salt', 'Sugar', 'Water'], 3, 'What did the grains drink up?', 'No water, no swelling. That is why it happens in moist heat.']
                },
                {
                    title: 'Dry heat makes it brown',
                    say: [
                        'What if the starch and sugar get heat but **no water**? They turn brown and smell sweet. This is **caramelisation**.',
                        'Slide to toast the bread, and don\'t burn it.'
                    ],
                    see: { kind: 'scale', label: 'Minutes in the toaster', unit: ' min', from: 0, to: 5, stops: [[0, 'White bread', 'Soft and pale. Nothing has happened yet.', '#F7E9C8'], [1, 'Warm', 'It is drying out. It has to dry before it can brown.', '#F0D090'], [2, 'Golden', 'Caramelisation: browning in dry heat, with a sweet smell.', '#D9973F'], [4, 'Dark', 'It is getting bitter.', '#8A4B1F'], [5, 'Burnt', 'Black, bitter, and not good for you.', '#3A2318']] },
                    ask: ['Brown toast is an example of', ['Coagulation', 'Caramelisation', 'Gelatinisation', 'Boiling'], 1, 'Dry heat, and a brown colour.', 'Starch and sugar brown in dry heat. With water they would swell instead.']
                },
                {
                    title: 'When fat gets too hot',
                    say: [
                        'Fat is built from **glycerol** holding on to **fatty acids**. Normal cooking leaves it alone.',
                        'Overheat it and it breaks apart. The glycerol turns into **acrolein**: sharp smoke, bad flavour, and hard to digest.'
                    ],
                    see: { kind: 'scene', label: 'A fat breaking apart', button: 'Heat until it smokes', before: 'One fat: glycerol holding three fatty acids.', after: 'It split up. The glycerol became acrolein, which stings your eyes.', energy: 'in', atoms: [{ s: 'Glycerol', s2: 'Acrolein', x: 210, y: 110, x2: 150, y2: 110, r: 40, c: '#CDB4FF', c2: '#FF8A8A' }, { s: 'Fatty acid', x: 300, y: 56, x2: 410, y2: 56, r: 33, c: '#FFE07A' }, { s: 'Fatty acid', x: 306, y: 122, x2: 470, y2: 118, r: 33, c: '#FFE07A' }, { s: 'Fatty acid', x: 256, y: 170, x2: 380, y2: 166, r: 33, c: '#FFE07A' }] },
                    ask: ['The oil in a pan is smoking and smells sharp. What has formed?', ['Vitamin A', 'Starch', 'Acrolein', 'Glucose'], 2, 'It came from the glycerol.', 'Overheated glycerol turns into acrolein.']
                },
                {
                    title: 'Vitamins: oil lovers and water lovers',
                    say: [
                        'Vitamins A, D, E and K dissolve in **fat**. B and C dissolve in **water**.',
                        'This one fact tells you which ones you lose when you boil vegetables.'
                    ],
                    see: { kind: 'sort', groups: ['Dissolves in fat', 'Dissolves in water'], items: [['Vitamin C', 1, 'It drifts out into cooking water.'], ['Vitamin A', 0, 'Carrots cooked in oil give you more of it.'], ['Vitamin B', 1, 'Also lost in cooking water.'], ['Vitamin D', 0, 'One of A, D, E, K.'], ['Vitamin K', 0, 'One of A, D, E, K.'], ['Vitamin E', 0, 'One of A, D, E, K.']], done: 'ADEK for fat. B and C for water, so those two are lost most easily.' },
                    ask: ['You boil cabbage and pour the water away. Which vitamins have you lost?', ['B and C', 'A and D', 'E and K', 'None'], 0, 'Which ones dissolve in water?', 'B and C went into the water. The others need fat to dissolve.']
                },
                {
                    title: 'Name that change',
                    say: ['Three long words, one simple idea each. See if they have stuck.'],
                    see: { kind: 'sort', groups: ['Coagulation', 'Gelatinisation', 'Caramelisation'], items: [['Fried egg turns white', 0, 'Egg is protein, and protein sets.'], ['Corn flour thickens soup', 1, 'Starch swells in hot water.'], ['Sugar turns golden', 2, 'Browning in dry heat.'], ['Rice water gets thick', 1, 'Starch and water again.'], ['Bread crust turns brown', 2, 'Dry heat in the oven.'], ['Fish turns from clear to white', 0, 'Fish is protein.']], done: 'Protein coagulates. Starch in water gelatinises. Dry heat caramelises.' },
                    ask: ['A thick white sauce made with flour and milk is caused by', ['Coagulation', 'Acrolein', 'Caramelisation', 'Gelatinisation'], 3, 'Flour is starch, and milk is mostly water.', 'Starch swelling in hot liquid thickens the sauce.']
                }
            ],
            recap: [
                'We cook for **taste, digestion, safety, looks and balanced nutrition**.',
                'Protein **coagulates**: it sets and turns white. Too much heat makes it rubbery.',
                'Starch in moist heat **gelatinises**. In dry heat it **caramelises**.',
                'Fat is glycerol and fatty acids. Overheated, it gives **acrolein**.',
                '**A, D, E, K** dissolve in fat. **B and C** dissolve in water and are lost easily.'
            ]
        },
        'E': {
            steps: [
                {
                    title: 'Did they really get your message?',
                    say: [
                        'You say something. Is that communication? Not yet. You only know it worked when something **comes back**.',
                        'Send a message round and watch where it closes.'
                    ],
                    see: { kind: 'cycle', centre: 'The communication cycle', button: 'Send a message', items: [{ name: 'Sender', about: 'you have an idea to share.' }, { name: 'Message', about: 'you put it into words: "Practice is at 4."' }, { name: 'Channel', about: 'how it travels: speech, a call or a chat.' }, { name: 'Receiver', about: 'your friend reads it and works out the meaning.' }, { name: 'Feedback', about: '"OK, see you at 4!" Now you know they understood.' }] },
                    ask: ['What completes the communication cycle?', ['The channel', 'Feedback', 'A phone', 'A long message'], 1, 'How did you find out they understood?', 'Without feedback, the sender can\'t know the message arrived.']
                },
                {
                    title: 'Talking without words',
                    say: [
                        'Only part of what you say is in the words. **Verbal** is words, spoken or written. **Non-verbal** is your face, posture and gestures. **Visual** is signs and pictures.'
                    ],
                    see: { kind: 'sort', groups: ['Verbal', 'Non-verbal', 'Visual'], items: [['A phone call', 0, 'It uses spoken words.'], ['A nod', 1, 'A gesture says "yes" without words.'], ['A road sign', 2, 'It is a picture.'], ['An email', 0, 'Written words still count as verbal.'], ['Crossed arms', 1, 'Posture sends a message too.'], ['A poster', 2, 'It speaks through pictures.']], done: 'Good speakers make all three say the same thing.' },
                    ask: ['Your friend says "I\'m fine" but looks at the floor. The floor part is', ['Verbal', 'Visual', 'Non-verbal', 'Written'], 2, 'It is body language.', 'Expression and posture are non-verbal, and people often trust them more than words.']
                },
                {
                    title: 'The seven Cs',
                    say: [
                        '"Come fast there is a thing" is a terrible message. What thing? Where? When?',
                        'A good message passes seven checks. Tap each to see what it asks.'
                    ],
                    see: { kind: 'flow', begin: 'Tap a check to see its question.', rows: [{ items: [{ name: 'Clear', about: 'will they know what you mean straight away?' }, { name: 'Concise', about: 'is it short, without extra words?' }, { name: 'Concrete', about: 'does it have facts, such as the time and place?' }, { name: 'Correct', about: 'are the facts, spelling and grammar right?' }] }, { arrow: 'and', items: [{ name: 'Coherent', about: 'does one point lead to the next?' }, { name: 'Complete', about: 'is anything missing?' }, { name: 'Courteous', about: 'is it polite and friendly?' }] }] },
                    ask: ['"Meet me tomorrow" has no time or place. Which C is missing?', ['Courteous', 'Concise', 'Coherent', 'Complete'], 3, 'It leaves something out.', 'A complete message has everything the reader needs.']
                },
                {
                    title: 'What gets in the way',
                    say: ['Things that block a message are called **barriers**. Once you can name one, you usually know how to fix it.'],
                    see: { kind: 'sort', groups: ['Physical', 'Linguistic', 'Interpersonal', 'Cultural'], items: [['A noisy room', 0, 'It is in the space around you.'], ['Too many hard words', 1, 'It is about language.'], ['Being too shy to ask', 2, 'It is between people, and how they feel.'], ['A gesture that is rude elsewhere', 3, 'Different places have different customs.'], ['A closed door', 0, 'Something real is in the way.'], ['No shared language', 1, 'A translator would help.']], done: 'There is a fifth one, organisational: too many bosses to pass a message through.' },
                    ask: ['The best fix for a linguistic barrier is', ['Simple words or a translator', 'Speaking louder', 'A bigger room', 'Sending it twice'], 0, 'The problem is the language.', 'Simple words, pictures or a translator solve a language problem.']
                },
                {
                    title: 'The ABC of stress',
                    say: [
                        'Two students fail the same test. One gives up, and the other makes a plan. Same event, different result. Why?',
                        'Because something sits **between** the event and the result.'
                    ],
                    see: { kind: 'flow', begin: 'Tap each one, from the top.', rows: [{ items: [{ name: 'Adversity', formula: 'A: the event', about: 'you fail a test. You can\'t change this now.' }] }, { arrow: 'you think about it', items: [{ name: 'Beliefs', formula: 'B: how you respond', about: '"I\'m useless" or "I need a better plan". This is the part you control.' }] }, { arrow: 'and that leads to', items: [{ name: 'Consequences', formula: 'C: the outcome', about: 'you give up, or you do better next time. It depends on B.' }] }] },
                    ask: ['Which part of ABC can you change?', ['A, the event', 'B, your beliefs', 'None of them', 'Only the weather'], 1, 'The event has already happened.', 'Changing how you think about it changes the consequence.']
                },
                {
                    title: 'What pushes you?',
                    say: [
                        '**Self-motivation** is the drive inside you. **Internal** motivation is doing it because you enjoy it. **External** motivation is doing it for a reward, respect or recognition.'
                    ],
                    see: { kind: 'sort', groups: ['Internal', 'External'], items: [['You draw because you love it', 0, 'It feels good by itself.'], ['You study to win a prize', 1, 'The prize comes from outside.'], ['You help because it feels right', 0, 'Nobody is paying you.'], ['You work for a certificate', 1, 'That is recognition from others.'], ['You read for fun', 0, 'You would do it anyway.']], done: 'Both help. Internal motivation usually lasts longer, because nobody can take it away.' },
                    ask: ['Practising guitar to get applause is', ['Internal motivation', 'Stress', 'External motivation', 'Feedback'], 2, 'Where does applause come from?', 'Recognition comes from other people, so it is external.']
                },
                {
                    title: 'From a wish to a SMART goal',
                    say: [
                        '"I want to do better in Maths" is a wish. You can\'t tell when you have done it.',
                        'Add one letter at a time and it turns into a plan.'
                    ],
                    see: { kind: 'layers', label: 'A wish becoming a SMART goal', start: 'The wish: "I want to do better in Maths."', items: [{ name: 'Specific', colour: '#9CC4FF', h: 24, w: 215, caption: 'Specific: "I will get better at algebra."' }, { name: 'Measurable', colour: '#8FD6B8', h: 24, w: 200, caption: 'Measurable: "I will solve 10 algebra questions a day."' }, { name: 'Achievable', colour: '#FFE07A', h: 24, w: 185, caption: 'Achievable: 10 a day is possible. 200 a day isn\'t.' }, { name: 'Realistic', colour: '#F6B26B', h: 24, w: 170, caption: 'Realistic: it fits around school, dinner and sleep.' }, { name: 'Time-bound', colour: '#FF9A9A', h: 24, w: 155, caption: 'Time-bound: "...until the unit test on the 20th." Now it is a goal.' }] },
                    ask: ['"I will read 20 pages every day until 31 March." Which part makes it time-bound?', ['Read', '20 pages', 'I will', 'Until 31 March'], 3, 'Look for the date.', 'A date tells you when to check whether you did it.']
                },
                {
                    title: 'Taking charge of your time',
                    say: ['Everyone gets 24 hours. Four habits, going round and round, decide what you do with them.'],
                    see: { kind: 'cycle', centre: 'Time management', button: 'Go through a week', items: [{ name: 'Organise', about: 'make a timetable, so you know what the week looks like.' }, { name: 'Prioritise', about: 'make a to-do list and put the most important thing first.' }, { name: 'Control', about: 'keep time wasters away, such as your phone.' }, { name: 'Track', about: 'look back. What worked? Use that to organise the next week.' }] },
                    ask: ['Putting your phone in another room while you study is', ['Control', 'Organise', 'Prioritise', 'Track'], 0, 'You are keeping a time waster away.', 'Control means not letting other things eat your time.']
                },
                {
                    title: 'What a computer does when it wakes up',
                    say: [
                        'Press the power button and it takes a moment. It isn\'t being slow. It is working through a checklist.'
                    ],
                    see: { kind: 'cycle', once: true, centre: 'Starting up', button: 'Press power', items: [{ name: 'Power on', about: 'electricity reaches the parts.' }, { name: 'BIOS test', about: 'it checks that the keyboard, memory and disk are working.' }, { name: 'System loads', about: 'the operating system starts, such as Windows, Ubuntu or Mac OS.' }, { name: 'Login', about: 'you prove who you are.' }, { name: 'Desktop', about: 'ready to use.' }] },
                    ask: ['Which program starts first and runs everything else?', ['A browser', 'The operating system', 'A game', 'The printer'], 1, 'Windows and Android are examples.', 'Every other program needs the operating system to run.']
                },
                {
                    title: 'Looking after it',
                    say: ['A computer needs care on a schedule. Small jobs come often, big jobs come rarely. Where does each one go?'],
                    see: { kind: 'sort', groups: ['Daily', 'Weekly', 'Monthly', 'Yearly'], items: [['Tidy the email inbox', 0, 'New mail comes every day.'], ['Back up your data', 1, 'You could lose a week of work, but no more.'], ['Full virus scan', 2, 'It takes long, so do it monthly.'], ['Clean the keyboard', 1, 'Dust builds up over a week.'], ['Update the operating system', 3, 'A big job, once a year in your book.'], ['Remove unused apps', 2, 'A monthly clear-out.']], done: 'Inbox daily, dust and backup weekly, clear-out and scan monthly, system yearly.' },
                    ask: ['Why back up data every week?', ['To make the computer faster', 'To clean the screen', 'So you still have it if the computer breaks', 'To save battery'], 2, 'What would you lose if it broke today?', 'A backup is a second copy, kept safe.']
                },
                {
                    title: 'Know the enemy',
                    say: ['Online dangers have names that describe how they work. The **Trojan Horse** comes from an old story: a gift with soldiers hidden inside.'],
                    see: { kind: 'flow', begin: 'Tap each one to see how it works.', rows: [{ items: [{ name: 'Worm', about: 'copies itself and spreads to other computers on its own.' }, { name: 'Trojan Horse', about: 'looks useful, but destroys your data once inside.' }, { name: 'Spam', about: 'unwanted advertising mail.' }, { name: 'Scam', about: '"You won a prize! Pay a small deposit first." There is no prize.' }] }, { arrow: 'how to stay safe', items: [{ name: 'Strong password', about: 'mix letters, numbers and symbols.' }, { name: 'Antivirus', about: 'finds and removes harmful programs.' }, { name: 'https and a lock', about: 'shows that the connection to a site is encrypted.' }] }] },
                    ask: ['You install a free game and it deletes your files. It was a', ['Worm', 'Spam', 'Firewall', 'Trojan Horse'], 3, 'It pretended to be something nice.', 'A Trojan Horse looks useful, but hides something harmful.']
                },
                {
                    title: 'Working for someone, or for yourself',
                    say: [
                        'A **wage-employed** person works for others and gets paid. A **self-employed** person runs their own business.',
                        'An **entrepreneur** is self-employed and also **takes risks to try new ideas**.'
                    ],
                    see: { kind: 'sort', groups: ['Wage-employed', 'Self-employed', 'Entrepreneur'], items: [['A bank clerk', 0, 'They work for the bank.'], ['Runs a small tailoring shop', 1, 'It is their own business.'], ['Invents a phone app and risks savings on it', 2, 'A new idea, and a risk.'], ['A school teacher', 0, 'They are paid by the school.'], ['Starts making cups you can eat', 2, 'Nobody nearby was doing that.']], done: 'Every entrepreneur is self-employed, but not every self-employed person is an entrepreneur.' },
                    ask: ['What makes an entrepreneur different from other self-employed people?', ['They take risks on new ideas', 'They have a boss', 'They never fail', 'They are rich'], 0, 'Think about the app and the edible cup.', 'New ideas and risk are what set them apart.']
                },
                {
                    title: 'Four myths about business',
                    say: ['People believe things about entrepreneurs that just aren\'t so. Which of these are true?'],
                    see: { kind: 'sort', groups: ['True', 'Myth'], items: [['The idea must be totally new', 1, 'Doing an old thing better also works.'], ['You can learn to be one', 0, 'The skills can be learned.'], ['You need lots of money', 1, 'Many start small and grow.'], ['Only big companies count', 1, 'A tea stall is a business too.'], ['They create jobs', 0, 'They hire people as they grow.'], ['Entrepreneurs are born, not made', 1, 'Anyone can learn.']], done: 'The career path is Enter, Survive, Grow.' },
                    ask: ['The three stages of an entrepreneur\'s career, in order, are', ['Grow, Enter, Survive', 'Enter, Survive, Grow', 'Survive, Grow, Enter', 'Enter, Grow, Stop'], 1, 'You have to get in before anything else.', 'First enter the market, then survive in it, then grow.']
                },
                {
                    title: 'Enough for later, too',
                    say: [
                        'If you cut every tree today, you have plenty of wood and your children have none. **Sustainable development** means meeting our needs **without spoiling the future**.',
                        'In September 2015 the United Nations set **17 goals (SDGs)** to reach by **2030**.'
                    ],
                    see: { kind: 'sort', groups: ['Protects the future', 'Uses it up'], items: [['Solar power', 0, 'The sun doesn\'t run out.'], ['Leaving a tap dripping', 1, 'Clean water is limited.'], ['Rainwater harvesting', 0, 'It refills the ground.'], ['Single-use plastic bags', 1, 'Used for minutes, here for centuries.'], ['Organic farming', 0, 'It keeps the soil fertile.'], ['Cutting trees for fuel', 1, 'They take years to grow back.'], ['LED bulbs', 0, 'Same light, much less power.']], done: 'It balances three things: the economy, the environment and people\'s well-being.' },
                    ask: ['How many Sustainable Development Goals are there, and by when?', ['7, by 2020', '12, by 2050', '17, by 2030', '30, by 2017'], 2, 'Launched in 2015, with 15 years to do it.', '17 goals, set in 2015, to be reached by 2030.']
                }
            ],
            recap: [
                'Communication is complete only when **feedback** comes back. Check it with the **7 Cs**.',
                'Stress: **Adversity, Beliefs, Consequences**. You control the beliefs.',
                'Goals should be **SMART**. For time: **Organise, Prioritise, Control, Track**.',
                'Starting up: power, **BIOS test**, operating system, login, desktop.',
                'An **entrepreneur** takes risks on new ideas. Career: **Enter, Survive, Grow**.',
                '**Sustainable development** meets needs now without harming the future: 17 goals by 2030.'
            ]
        }
    }
});
