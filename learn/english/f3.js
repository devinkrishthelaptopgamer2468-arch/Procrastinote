LearnAdd('english', {
    id: 'f3',
    notes: [
        { heading: 'His First Flight, by Liam O\'Flaherty' },
        { point: 'A **young seagull** is alone on his ledge. His two brothers and his sister have already flown.' },
        { point: 'He is **afraid** his wings won\'t hold him. His parents scold him and stop feeding him.' },
        { point: 'His mother flies near with **a piece of fish** but stops just out of reach. Mad with hunger, he **dives** at it and falls.' },
        { point: 'His wings open, and he flies. He lands on the **green sea**, sinks a little, and floats.' },
        { point: 'His family praise him and offer him scraps of **dog-fish**.' },
        { heading: 'The Black Aeroplane, by Frederick Forsyth' },
        { point: 'A pilot is flying his old **Dakota** from France to England at night, dreaming of breakfast with his family.' },
        { point: 'He sees huge **storm clouds**. He doesn\'t have enough fuel to go round them, but he **takes the risk**.' },
        { point: 'His compass, radio and other instruments **die**.' },
        { point: 'A strange **black aeroplane without lights** appears. Its pilot waves: follow me.' },
        { point: 'He is led safely to a **runway**, with fuel for only a few minutes. The other plane has gone.' },
        { point: 'The woman in the control centre says **no other plane** was flying that night.' },
        { heading: 'For your exam' },
        { remember: 'Seagull: hunger was stronger than fear. Pilot: the mystery is never explained.' },
        { trap: 'The mother didn\'t push the young seagull. She tempted him with food.' }
    ],
    cards: [
        ['Ledge', 'A narrow shelf on a cliff'],
        ['Why the seagull wouldn\'t fly', 'He was sure his wings wouldn\'t support him'],
        ['What made him fly', 'Hunger: he dived at the fish his mother held'],
        ['Upbraiding', 'Scolding'],
        ['Dakota', 'The old aeroplane the pilot was flying'],
        ['Why the pilot went into the storm', 'He wanted to get home for breakfast with his family'],
        ['What went dead in the storm', 'The compass, the radio and the other instruments'],
        ['The mystery', 'Radar showed only his plane, so who led him?']
    ],
    questions: [
        ['Why was the young seagull alone on the ledge?', ['He was afraid to fly', 'He was ill', 'He was being punished for stealing', 'He liked to be alone'], 0, 'His brothers and sister had flown away the day before.'],
        ['How long had he gone without food?', ['A week', 'About a day', 'An hour', 'Three days'], 1, 'He hadn\'t eaten since the previous nightfall.'],
        ['What made him finally dive?', ['His father pushed him', 'A storm', 'Hunger, when he saw the fish', 'His sister called him'], 2, 'The sight of the food maddened him.'],
        ['The "green flooring" was', ['a field', 'a forest', 'a carpet', 'the sea'], 3, 'His family had landed on it and were calling him.'],
        ['What did his family give him after his first flight?', ['Scraps of dog-fish', 'A new nest', 'A scolding', 'Nothing'], 0, 'They praised him and fed him.'],
        ['Where was the pilot going?', ['To Paris', 'To England', 'To Berlin', 'To America'], 1, 'He was flying from France to England, to be with his family.'],
        ['What was his mistake?', ['He forgot his map', 'He flew too low', 'He flew straight into the storm', 'He fell asleep'], 2, 'He knew he should go back to Paris, but he wanted to get home.'],
        ['What was strange about the black aeroplane?', ['It was very small', 'It was on fire', 'It had no pilot', 'It had no lights on its wings'], 3, 'Still, he could see it and its pilot in the dark.'],
        ['What did the woman in the control centre say?', ['No other plane was flying that night', 'The other pilot had gone home', 'He had landed in Paris', 'The storm was over'], 0, 'The radar had shown only his Dakota.'],
        ['Which quality do both stories show?', ['Greed', 'Courage in the face of fear', 'Laziness', 'Jealousy'], 1, 'One is a bird, the other a pilot. Both face fear in the sky.']
    ],
    written: [
        [3, 'How did the seagull\'s family try to make him fly?', ['They scolded him and called him a coward', 'They stopped bringing him food', 'His mother tempted him with a piece of fish']],
        [3, 'What risk did the pilot take, and why?', ['He flew the old Dakota into a big storm', 'He had too little fuel to fly around it', 'He wanted to be home for breakfast with his family']],
        [3, 'Why did the woman in the control centre look at the pilot strangely?', ['He asked about another plane', 'No other plane was flying in the storm', 'Radar had shown only his']],
        [6, 'Fear can be beaten only by facing it. Discuss with the two stories about flying.', ['The seagull is sure he will fall', 'Hunger pushes him off the ledge', 'His wings open and the fear goes', 'The pilot is lost and frightened in the storm', 'He keeps calm and follows the guide', 'Both find that action beats fear', 'An example from your own life']]
    ],
    lesson: {
        cast: {
            gull: { kind: 'bird', top: '#E9EDF3', low: '#B4BECB', size: 0.95 },
            mum: { kind: 'bird', top: '#fff', low: '#8D9AAB', size: 1.25 },
            dad: { kind: 'bird', top: '#fff', low: '#6B7785', size: 1.35 },
            sis: { kind: 'bird', top: '#F3F0E8', low: '#C2B8A5', size: 0.8 },
            pilot: { like: 'man', skin: '#E9B98C', hat: 'pilot', top: '#8E5633', low: '#4A5570' },
            ghost: { like: 'man', skin: '#C8CEDA', hat: 'pilot', top: '#1F2130', low: '#1F2130' },
            radio: { like: 'eurow', top: '#3D6FE5', dress: '#3D6FE5', apron: '' }
        },
        cover: { at: 'cliff', gull: '56 scared y=-92 left', mum: '30 happy y=-190', dad: '14 happy y=-120' },
        steps: [
            {
                title: 'Too scared to jump',
                say: ['The young seagull is sure his wings won\'t hold him. His family scold him and leave him hungry.'],
                see: { kind: 'toon', shots: [
                    ['A young seagull stood alone on a ledge, high above the sea.', { at: 'cliff', gull: '60 scared y=-92 left' }],
                    ['His brothers and his little sister had flown away the day before.', { sis: '26 happy y=-200', dad: '10 happy y=-150' }],
                    ['gull: It\'s miles down! My wings will never hold me up.', { gull: '56 scared y=-92 left' }],
                    ['He ran to the edge, and ran back again.', { do: 'gull run 60 > gull run 80', gull: '78 scared y=-92' }],
                    ['dad: Fly, or you can starve on that ledge!', { dad: '30 angry y=-180', gull: '74 sad y=-92 left' }],
                    ['For a whole day, nobody came near him with food.', { dad: 'off', sis: 'off', gull: '62 cry y=-92 left' }]
                ] },
                ask: ['Why didn\'t the seagull fly?', ['His wing was broken', 'He was afraid of falling', 'He was too fat', 'He was asleep'], 1, 'What did he think about his wings?', 'His wings were fine. In fact, his sister\'s were much shorter. It was only fear.']
            },
            {
                title: 'Just out of reach',
                say: ['His mother comes close with a fish, then stops. He dives at it, falls, and his **wings open**.'],
                see: { kind: 'toon', shots: [
                    ['His mother stood nearby, tearing at a piece of fish. How hungry he was!', { do: 'mum eat fish', at: 'cliff', gull: '56 sad y=-92 left', mum: '78 happy y=-92 left', things: [['fish', 70, -88, 0.6]] }],
                    ['She picked up the fish and flew towards him. He leaned out, full of joy.', { do: 'mum hold fish', mum: '30 happy y=-130', things: [['fish', 38, -110, 0.6, 'float']], gull: '50 happy y=-92 left' }],
                    ['But she stopped in the air, with the fish almost in reach.', { gull: '49 shock y=-92 left' }],
                    ['Mad with hunger, he dived at it.', { do: 'gull jump', gull: '38 scared y=-20 left run', mum: '14 happy y=-200', things: [] }],
                    ['He fell and fell. Then he felt his wings spread, and the wind beneath them.', { gull: '30 shock y=-130 left' }],
                    ['gull: Ga, ga, ga! I\'m not falling. I\'m flying!', { gull: '40 happy y=-210 right' }]
                ] },
                ask: ['What did his mother do to help him?', ['She pushed him', 'She carried him', 'She tempted him with food', 'She sang to him'], 2, 'What was she holding?', 'She knew that his hunger would be stronger than his fear.']
            },
            {
                title: 'The green floor',
                say: ['He lands on the sea, sinks a little, and **floats**. His family cheer. He has made his first flight.'],
                see: { kind: 'toon', shots: [
                    ['Now he forgot that he had ever been afraid. He dived and soared and turned.', { do: '-', at: 'sea', gull: '66 happy y=-240 in-left', dad: '30 happy y=-250', sis: '46 happy y=-200' }],
                    ['His family landed on what looked like a green floor. He put down his legs to stand on it.', { dad: '20 happy y=-20', sis: '34 happy y=-14', mum: '80 happy y=-20 left', gull: '56 happy y=-60' }],
                    ['His feet sank! He screamed with fright.', { gull: '56 scared y=10' }],
                    ['Then his belly touched the water, and he sank no further. He was floating.', { do: '-', gull: '56 happy y=-10' }],
                    ['His family praised him, and gave him scraps of fish. He had made his first flight.', { do: 'mum give fish gull > gull eat', gull: '56 happy y=-10', sky: 'party', things: [['fish', 66, -6, 0.7, 'pop']] }]
                ] },
                ask: ['What was the green floor?', ['The sea', 'A field', 'The ledge', 'A boat'], 0, 'What did his feet do when he landed?', 'It was the sea. He sank a little, then floated like his family.']
            },
            {
                title: 'Into the storm',
                say: ['A pilot flies his old Dakota home at night. He meets a storm, takes the **risk**, and everything on board goes dead.'],
                see: { kind: 'toon', shots: [
                    ['The second story. It is half past one at night, and a pilot is flying from France to England.', { at: 'cockpit', sky: 'dark', pilot: '50 happy' }],
                    ['pilot: I\'ll be home in time for breakfast. A big one!', { pilot: '50 love', things: [['food', 70, -190, 1, 'pop']] }],
                    ['Then he saw storm clouds, standing like black mountains across the sky.', { do: 'plane come', at: 'storm', things: [['plane', 24, -120, 1.3, 'float']] }],
                    ['He should have turned back to Paris. There wasn\'t enough fuel to fly around them.', { at: 'cockpit', sky: 'dark', pilot: '50 think plain' }],
                    ['pilot: I\'ll take the risk. I want that breakfast!', { pilot: '50 happy point' }],
                    ['Inside the clouds everything went black. The compass, the radio, all of it was dead.', { do: 'pilot knock', at: 'cockpit', sky: 'dark rain', pilot: '50 scared up', things: [['no', 74, -170, 0.9, 'pop']] }]
                ] },
                ask: ['Why did he fly into the storm?', ['He didn\'t see it', 'Paris Control told him to', 'He wanted to test his plane', 'He wanted to get home to his family'], 3, 'What was he dreaming about?', 'He was thinking about breakfast with his family. It was a risky choice.']
            },
            {
                title: 'Who was that pilot?',
                say: ['A black plane with no lights leads him down to a runway. But radar showed **no other plane**.'],
                see: { kind: 'toon', shots: [
                    ['Then he saw another aeroplane beside him. It was black, and had no lights.', { do: '-', at: 'storm', things: [['plane', 26, -90, 1.2, 'float']], ghost: '72 plain y=-120 left' }],
                    ['ghost: Follow me.', { ghost: '72 plain y=-120 wave left' }],
                    ['He followed it like an obedient child, with fuel for only a few more minutes.', { do: 'pilot look', at: 'cockpit', sky: 'dark rain', pilot: '50 happy' }],
                    ['Suddenly he saw two long lines of lights. A runway! He was safe.', { do: 'plane come', at: 'night', things: [['plane', 50, -60, 1.6, 'pop']] }],
                    ['He turned to thank his friend. But the sky was empty.', { do: 'pilot look', pilot: '30 shock in-left', things: [] }],
                    ['pilot: Who was the other pilot? I want to thank him.', { at: 'office', pilot: '34 happy in-left', radio: '66 plain left' }],
                    ['radio: Another plane? In this storm? Yours was the only one on the radar!', { radio: '66 shock left', pilot: '34 shock' }]
                ] },
                ask: ['What is the mystery at the end?', ['Nobody knows who led him to safety', 'His plane disappeared', 'He landed in the wrong country', 'The woman was a pilot'], 0, 'What did the radar show?', 'Only one plane was on the radar. The writer lets you decide who, or what, helped him.']
            }
        ],
        recap: [
            'The seagull\'s **hunger** was stronger than his **fear**.',
            'His mother **tempted** him with fish. She didn\'t push him.',
            'The "green floor" was the **sea**.',
            'The pilot took a **risk** to get home to his family.',
            'The **black aeroplane** was never explained.'
        ]
    }
});
