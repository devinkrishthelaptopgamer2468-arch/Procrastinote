// Science chapter 13: Our Environment. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '13',
    notes: [
        { heading: 'Ecosystem' },
        { point: '**Ecosystem** = all the living things in an area together with the non-living things around them. **Natural**: forest, pond. **Artificial**: garden, crop field, aquarium.' },
        { point: '**Biotic** = living parts. **Abiotic** = temperature, rainfall, wind, soil, minerals.' },
        { table: [['Role', 'What they do', 'Example'], ['**Producers**', 'Make food from sunlight', 'Green plants, some bacteria'], ['**Consumers**', 'Eat producers or other consumers', 'Herbivores, carnivores, omnivores, parasites'], ['**Decomposers**', 'Break down dead remains and waste into simple substances', '**Bacteria, fungi**']] },
        { heading: 'Food chains and energy' },
        { point: '**Food chain**: grass → grasshopper → frog → snake → hawk. Each step is a **trophic level**.' },
        { point: '**Food web**: many food chains joined together, because most animals eat more than one thing.' },
        { point: 'Green plants catch only about **1%** of the sunlight that falls on them.' },
        { point: '**10% rule**: only about **10%** of the energy goes on to the next level. The rest is lost as heat or used for living. So chains usually have only **3 or 4 steps**.' },
        { point: 'Energy flows **one way**. It doesn\'t go back to the Sun or to the level before.' },
        { point: 'There are the most individuals at the bottom (producers) and fewest at the top.' },
        { point: '**Biological magnification**: chemicals that don\'t break down, such as **pesticides**, build up at each level. The **top** level (often humans) has the most.' },
        { heading: 'The ozone layer' },
        { point: '**Ozone, O₃**, high in the atmosphere, stops harmful **UV rays**, which can cause **skin cancer**. At ground level, ozone is a poison.' },
        { point: 'It forms when UV splits oxygen: **O₂ → O + O**, then **O + O₂ → O₃**' },
        { point: '**CFCs** (used in old fridges and fire extinguishers) damage it. In **1987** the UNEP got countries to agree to freeze CFC production.' },
        { heading: 'Waste' },
        { table: [['Type', 'Meaning', 'Examples'], ['**Biodegradable**', 'Broken down by living things (enzymes of bacteria and fungi)', 'Peels, paper, cotton, leather'], ['**Non-biodegradable**', 'Stays for a very long time', 'Plastic, glass, metal foil, DDT']] },
        { point: 'Reduce harm: separate waste, **compost** the wet part, **reuse and recycle**, avoid single-use plastic.' },
        { trap: 'A food chain must start with a producer. "Goat → human" on its own isn\'t complete.' },
        { trap: 'Magnification is about chemicals going up the chain. Energy goes the other way: it gets less at each step.' },
        { remember: 'Energy ÷ 10 at every step: 10,000 → 1,000 → 100 → 10.' }
    ],
    cards: [
        ['Ecosystem', 'Living things in an area and their non-living surroundings, affecting each other'],
        ['Biotic and abiotic', 'Living parts, and non-living parts such as rain, wind and soil'],
        ['Producer', 'Makes its own food, like a green plant'],
        ['Consumer', 'Eats other living things'],
        ['Decomposer', 'Bacteria or fungi that break down dead remains'],
        ['Trophic level', 'A step in a food chain'],
        ['Food web', 'Many food chains linked together'],
        ['10% rule', 'Only about 10% of the energy goes on to the next trophic level'],
        ['Sunlight caught by green plants', 'About 1%'],
        ['Biological magnification', 'Harmful chemicals build up at each step of a food chain'],
        ['Why food chains are short', 'So much energy is lost that little is left after 3 or 4 levels'],
        ['Ozone layer', 'A layer of O₃ that protects us from UV rays'],
        ['CFCs', 'Chemicals from old fridges and extinguishers that damage the ozone layer'],
        ['What happened in 1987', 'Countries agreed, through the UNEP, to freeze CFC production'],
        ['Biodegradable', 'Can be broken down by living things'],
        ['Non-biodegradable', 'Can\'t be broken down by living things, like plastic']
    ],
    questions: [
        ['Which group has only biodegradable things?', ['Grass, wood and plastic', 'Grass, flowers and leather', 'Glass, wood and paper', 'Foil, cake and peels'], 1, 'Plastic, glass and foil aren\'t biodegradable.', 'Based on a textbook question'],
        ['Which is a food chain?', ['Grass, wheat, mango', 'Goat, cow, elephant', 'Grass, fish, goat', 'Grass, goat, human'], 3, 'It starts with a producer, and each one eats the one before.', 'Based on a textbook question'],
        ['Which is an environment-friendly practice?', ['All of the others', 'Using cloth bags', 'Switching off lights', 'Walking to school'], 0, 'Each one saves energy or cuts waste.', 'Based on a textbook question'],
        ['If grass has 20,000 J of energy, how much reaches a frog that eats grasshoppers that eat grass?', ['2,000 J', '20 J', '200 J', '20,000 J'], 2, '20,000 → 2,000 (grasshopper) → 200 (frog).'],
        ['Which are decomposers?', ['Grass and trees', 'Bacteria and fungi', 'Lions and hawks', 'Goats and cows'], 1, 'They turn dead remains into simple substances.'],
        ['In a food chain, pesticides are most concentrated in the', ['Producers', 'Herbivores', 'Decomposers', 'Top consumers'], 3, 'They build up at every step.'],
        ['The ozone layer protects us from', ['Ultraviolet rays', 'Infrared rays', 'Sound', 'Rain'], 0, 'UV can cause skin cancer.'],
        ['CFCs were mainly used in', ['Fertilisers', 'Medicines', 'Refrigerators and fire extinguishers', 'Paper'], 2, 'They rise up and break down ozone.'],
        ['An aquarium is an example of', ['A natural ecosystem', 'An artificial ecosystem', 'A food chain', 'A decomposer'], 1, 'Humans made it.'],
        ['What would happen without decomposers?', ['Plants would grow faster', 'Nothing', 'There would be more ozone', 'Dead remains would pile up and nutrients wouldn\'t return to the soil'], 3, 'They recycle materials.'],
        ['Energy in an ecosystem flows', ['One way only', 'In a circle', 'Backwards', 'Both ways'], 0, 'It is lost as heat, and never returns to the Sun.'],
        ['Green plants catch about what share of the sunlight that falls on their leaves?', ['10%', '50%', '1%', '90%'], 2, 'Even this small share feeds nearly all life.'],
        ['Food chains rarely have more than four steps because', ['Animals are lazy', 'Too little energy is left', 'There is no space', 'Of ozone'], 1, 'Each step passes on only about 10%.'],
        ['A formula for ozone is', ['O', 'O₂', 'H₂O₂', 'O₃'], 3, 'Three atoms of oxygen.'],
        ['Which is a biotic part of an ecosystem?', ['Bacteria', 'Rainfall', 'Soil minerals', 'Temperature'], 0, 'Biotic means living.']
    ],
    written: [
        [2, 'What is the role of decomposers in an ecosystem?', ['They **break down dead remains and waste** into simple substances.', 'These go into the **soil and are used by plants** again, so the surroundings stay clean.'], 'Based on a textbook question'],
        [2, 'What is ozone, and how does it form in the upper atmosphere?', ['Ozone is **O₃**. It protects the Earth from **UV radiation**.', 'UV splits oxygen, **O₂ → O + O**, and then **O + O₂ → O₃**.'], 'Based on a textbook question'],
        [2, 'Why are some substances biodegradable and others not?', ['Bacteria and fungi break things down with **enzymes**, and each enzyme works only on **certain substances**.', 'They have no enzymes for **human-made materials** such as plastics.'], 'Based on a textbook question'],
        [3, 'What is biological magnification? Is it the same at every level?', ['It is the **build-up of harmful chemicals**, such as pesticides, in living things along a food chain.', 'These chemicals **don\'t break down** and aren\'t removed from the body.', 'It **increases at every level**, so the **top consumers** (such as humans) have the most.'], 'Based on a textbook question'],
        [3, 'What will happen if all the organisms of one trophic level are killed?', ['The level **above will starve**, and its numbers will fall.', 'The level **below will grow** too much, as nothing eats it.', 'So the **balance of the whole ecosystem** is upset.'], 'Based on a textbook question'],
        [3, 'Why is damage to the ozone layer a worry? What is being done?', ['Less ozone lets in more **UV rays**, which cause **skin cancer** and eye damage and harm crops.', 'The main cause is **CFCs**.', 'In **1987**, through the **UNEP**, countries agreed to freeze CFC production. New fridges must be **CFC-free**.'], 'Based on a textbook question'],
        [3, 'What problems do non-biodegradable wastes cause?', ['They **stay for a very long time** and pile up in dumps.', 'They **block drains** and can kill animals that eat them.', 'Some, such as pesticides, **enter food chains** and build up, or pollute soil and water.'], 'Based on a textbook question'],
        [5, 'Explain the flow of energy in an ecosystem.', ['Green plants capture about **1%** of the sunlight falling on their leaves and store it as food.', 'When herbivores eat plants, much energy is **lost as heat** and used for digestion, work and growth.', 'Only about **10%** is passed on to the next level.', 'So little energy is left after **3 or 4 levels**, and there are fewer individuals at the top.', 'The flow is **one way**: energy never goes back to an earlier level or to the Sun.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Everyone has a job',
                say: [
                    'A pond has plants, insects, fish and mud full of bacteria. Together with the water, light and soil, they make an **ecosystem**.',
                    'Every living thing in it has one of three jobs: **make** food, **eat** food, or **clean up**.'
                ],
                see: { kind: 'sort', groups: ['Producer', 'Consumer', 'Decomposer'], items: [['Algae', 0, 'They make food from sunlight.'], ['Fish', 1, 'They eat others.'], ['Mushroom', 2, 'A fungus that feeds on dead wood.'], ['Grass', 0, 'A green plant.'], ['Tiger', 1, 'A carnivore is a consumer.'], ['Bacteria in the soil', 2, 'They break down dead leaves.'], ['Cow', 1, 'A herbivore is a consumer too.']], done: 'Without the clean-up team, dead things would pile up and the soil would run out of nutrients.' },
                ask: ['What do decomposers give back to plants?', ['Sunlight', 'Simple nutrients in the soil', 'Oxygen only', 'Seeds'], 1, 'What is a dead leaf broken down into?', 'They return simple substances to the soil, and plants use them again.']
            },
            {
                title: 'Who eats whom',
                say: [
                    'Follow the food: grass, grasshopper, frog, snake, hawk. That line is a **food chain**, and each step is a **trophic level**.',
                    'In real life a frog eats many things and is eaten by many. Join all the chains and you get a **food web**.'
                ],
                see: { kind: 'real', art: 'foodchain', centre: 'A food chain', button: 'Follow the food', items: [{ name: 'Grass', about: 'the producer. Every chain starts here.' }, { name: 'Grasshopper', about: 'a herbivore, the primary consumer.' }, { name: 'Frog', about: 'a small carnivore, the secondary consumer.' }, { name: 'Snake', about: 'a larger carnivore, the tertiary consumer.' }, { name: 'Bacteria', about: 'when anything dies, they return its materials to the soil for the grass.' }] },
                ask: ['A disease kills all the frogs. What happens first?', ['More grasshoppers, fewer snakes', 'More snakes', 'Fewer grasshoppers', 'Nothing'], 0, 'Who did the frogs eat, and who ate them?', 'Nothing eats the grasshoppers, and the snakes go hungry.']
            },
            {
                title: 'Where did the energy go?',
                say: [
                    'A goat eats grass. Does it get all the grass\'s energy? No. Most is used for walking, keeping warm and living. Only about **10%** is stored in its body for whoever eats it next.',
                    'Build the levels and watch the numbers.'
                ],
                see: { kind: 'layers', label: 'Energy at each trophic level', start: 'Start with the plants.', items: [{ name: 'Plants: 10,000 J', colour: '#8CCB5E', h: 30, w: 230, caption: 'The producers. They caught this from sunlight.' }, { name: 'Goats: 1,000 J', colour: '#FFE07A', h: 28, w: 170, caption: 'Only 10% came through. The rest was used or lost as heat.' }, { name: 'Jackals: 100 J', colour: '#F6B26B', h: 26, w: 120, caption: '10% again.' }, { name: 'Tiger: 10 J', colour: '#FF8A7A', h: 26, w: 84, caption: 'Hardly anything is left. That is why there are few tigers, and why chains are short.' }] },
                ask: ['Grass has 5,000 J. How much reaches the animal that eats the grass-eater?', ['500 J', '5 J', '5,000 J', '50 J'], 3, 'Divide by 10, twice.', '5,000 → 500 (grass-eater) → 50.']
            },
            {
                title: 'Poison that climbs',
                say: [
                    'Energy gets smaller at each step. Some poisons do the opposite. **Pesticides** don\'t break down, so they stay in the body. An animal that eats a hundred poisoned insects collects **all** of it.',
                    'This is **biological magnification**. Slide up the chain.'
                ],
                see: { kind: 'scale', label: 'Step in the food chain', from: 1, to: 5, stops: [[1, 'Water', 'A tiny trace of pesticide washed in from the fields.', '#CFEFD0'], [2, 'Tiny plants', 'They soak it up. A little more.', '#D8E8A0'], [3, 'Small fish', 'Each eats thousands of tiny plants.', '#FFD84D'], [4, 'Big fish', 'Each eats hundreds of small fish.', '#F58A2E'], [5, 'Humans and eagles', 'The top of the chain, and the most poison of all.', '#D7263D']] },
                ask: ['Who has the most pesticide in their body?', ['Tiny plants', 'Small fish', 'The top consumer', 'Bacteria'], 2, 'Who collects everyone else\'s share?', 'It builds up at each step, so the top of the chain gets the most.']
            },
            {
                title: 'Earth\'s sunscreen',
                say: [
                    'High above us is a thin layer of **ozone, O₃**. It soaks up the Sun\'s **ultraviolet** rays, which cause skin cancer.',
                    'It makes itself: UV splits an O₂ molecule, and each lone O joins another O₂. Watch.'
                ],
                see: { kind: 'scene', label: 'Ozone forming from oxygen', button: 'UV light hits', before: 'Three oxygen molecules, O₂, high in the atmosphere.', after: 'One split into two O atoms, and each joined an O₂. Now there are two ozone molecules, O₃.', atoms: [['O', 279, 60, 198, 74], ['O', 321, 60, 402, 74], ['O', 156, 130, 156, 130], ['O', 198, 130, 198, 130], ['O', 402, 130, 402, 130], ['O', 444, 130, 444, 130]] },
                ask: ['Which chemicals damage the ozone layer?', ['Vitamins', 'CFCs', 'Oxygen', 'Nitrogen'], 1, 'They were used in old fridges.', 'In 1987 countries agreed to limit them, and the layer is slowly recovering.']
            },
            {
                title: 'Will it rot?',
                say: [
                    'Bury a banana peel and it is gone in weeks. Bury a plastic bag and your great-grandchildren could dig it up. Bacteria have **enzymes** for natural things, but none for plastic.'
                ],
                see: { kind: 'sort', groups: ['Biodegradable', 'Non-biodegradable'], items: [['Banana peel', 0, 'Gone in a few weeks.'], ['Plastic bottle', 1, 'It lasts for hundreds of years.'], ['Cotton shirt', 0, 'Cotton comes from a plant.'], ['Glass jar', 1, 'It hardly changes at all.'], ['Old newspaper', 0, 'Paper is made from wood.'], ['Aluminium foil', 1, 'Metal can be recycled, but it won\'t rot.']], done: 'Two bins at home are enough: wet waste to compost, dry waste to reuse or recycle.' },
                ask: ['The best thing to do with vegetable peels is', ['Compost them', 'Burn them', 'Put them in a plastic bag', 'Throw them in a river'], 0, 'Which one gives something useful back?', 'Compost turns them into food for the soil.']
            }
        ],
        recap: [
            'Jobs in an ecosystem: **producers, consumers, decomposers**.',
            'Food chains start with a **producer**. Many chains make a **web**.',
            'Only about **10%** of energy goes up a level, so chains are short.',
            'Pesticides **build up** on the way: biological magnification.',
            '**Ozone (O₃)** blocks UV. **CFCs** damage it.',
            '**Biodegradable** waste rots. Plastic, glass and metal don\'t, so reuse and recycle.'
        ]
    }
});
