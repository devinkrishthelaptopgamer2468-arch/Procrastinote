LearnAdd('english', {
    id: 's5',
    notes: [
        { heading: 'About the story' },
        { point: 'From **The Invisible Man** by **H.G. Wells**.' },
        { point: 'Theme: **misuse of science**. A brilliant discovery in the hands of a selfish man brings only trouble.' },
        { heading: 'What happens' },
        { point: 'Two boys in London see **muddy footprints** appearing with nobody there.' },
        { point: '**Griffin**, a scientist, has swallowed rare drugs that made his body **as clear as glass**.' },
        { point: 'He set fire to his landlord\'s house in revenge. To escape unseen, he had to go **without clothes**, in winter.' },
        { point: 'He slept in a big **store**, then robbed a shop in **Drury Lane** for bandages, dark glasses, a false nose and a hat.' },
        { point: 'He went to an inn in the village of **Iping**. When his money ended, he stole from the **clergyman**.' },
        { point: 'Mrs Hall was hit by a flying **hat and chair**. She thought the room was haunted.' },
        { point: 'He threw off his disguise: a **headless man**! The constable, **Jaffers**, was knocked out, and Griffin escaped.' },
        { heading: 'For your exam' },
        { remember: 'Griffin is a brilliant scientist but a lawless person.' },
        { trap: 'His body was invisible, but his clothes and muddy footprints were not.' }
    ],
    cards: [
        ['Griffin', 'A scientist who made himself invisible'],
        ['How he became invisible', 'He swallowed rare drugs that made his body as clear as glass'],
        ['Why footprints appeared', 'He had stepped in mud with bare feet'],
        ['Iping', 'The village where he stayed at an inn'],
        ['Mrs Hall', 'The landlord\'s wife at the inn'],
        ['Mr Jaffers', 'The village constable'],
        ['Drury Lane', 'The theatre area where he stole a disguise'],
        ['Eccentric', 'Strange and unusual in behaviour']
    ],
    questions: [
        ['What surprised the two boys?', ['Footprints appearing by themselves', 'A talking dog', 'A headless man', 'A fire'], 0, 'Fresh muddy prints came one after another, with nobody there.'],
        ['Why did Griffin have no clothes on?', ['He was poor', 'Only his body was invisible, not clothes', 'It was summer', 'They were stolen'], 1, 'Clothes would have shown where he was.'],
        ['What did he do to his landlord\'s house?', ['He painted it', 'He sold it', 'He set fire to it', 'He robbed it'], 2, 'It was revenge, because the landlord wanted him out.'],
        ['Where did he sleep in the store?', ['On a table', 'On the roof', 'In a box', 'On a pile of quilts'], 3, 'He overslept, and the assistants found him.'],
        ['Why did he choose bandages and dark glasses?', ['To hide his missing face', 'He was hurt', 'He was an actor', 'To look funny'], 0, 'He told people that an accident had hurt his face.'],
        ['What was stolen from the clergyman?', ['Books', 'Housekeeping money', 'A clock', 'Food'], 1, 'He and his wife found the room empty.'],
        ['What did Mrs Hall think about the furniture?', ['It was old', 'It was a joke', 'It was haunted by spirits', 'It was on wheels'], 2, 'The chair had pushed her and her husband out of the room.'],
        ['Why did people suspect the scientist of the theft?', ['He told them', 'He was seen', 'He ran away', 'He suddenly had money again'], 3, 'He had said not long before that he had none.'],
        ['What did the people see when he took off his disguise?', ['A headless man', 'A ghost', 'An old man', 'A policeman'], 0, 'With nothing to cover it, his head couldn\'t be seen.'],
        ['What kind of person was Griffin?', ['Kind', 'Brilliant but lawless', 'Lazy', 'Shy and honest'], 1, 'He used his discovery to steal and hurt people.']
    ],
    written: [
        [3, 'Why were the two boys in London so surprised?', ['They saw muddy footprints of bare feet', 'New ones kept appearing with nobody there', 'They followed them until they faded away']],
        [3, 'Why did Mrs Hall think her guest was strange?', ['His face was covered in bandages', 'He wanted to be left alone and was rude', 'She forgave it because he had paid in advance']],
        [3, 'What happened when the constable tried to arrest Griffin?', ['Griffin threw off his clothes one by one', 'He became more and more invisible', 'Jaffers was knocked out, and he escaped']],
        [6, 'Griffin was a great scientist but not a good human being. Discuss.', ['He found a way to make the body transparent', 'He burned his landlord\'s house', 'He stole from a store, a shopkeeper and a clergyman', 'He attacked people who tried to stop him', 'He could have used his discovery for good', 'Science needs responsibility']]
    ],
    lesson: {
        cast: {
            griffin: { like: 'man', skin: '#F6F1E7', top: '#59482F', low: '#39425A', hat: 'straw', glasses: 1, hair: '#F6F1E7', style: 'bald', robe: '#59482F' },
            nohead: { like: 'man', skin: '#59482F', top: '#59482F', low: '#39425A', robe: '#59482F', headless: 1 },
            kid1: { like: 'boy', skin: '#F2C9A0', hair: '#8E5633' }, kid2: { like: 'boy', skin: '#F2C9A0', hair: '#C98E3E', top: '#3DB88B' },
            hall: { like: 'eurow', style: 'bun', hat: 'bonnet', bindi: 0 },
            clergy: { like: 'man', skin: '#F2C9A0', top: '#2B2A3A', robe: '#2B2A3A', tie: '#fff', style: 'side', hair: '#C8CEDA' },
            jaffers: { like: 'police', skin: '#F2C9A0', top: '#27305A', low: '#27305A' },
            clerk: { like: 'man', skin: '#F2C9A0', top: '#3DB88B', low: '#4A5570' }
        },
        cover: { at: 'road', griffin: '34 plain', kid1: '74 shock left', things: [['feet', 54, 6, 1]] },
        steps: [
            {
                title: 'Feet with nobody',
                say: ['Two boys see **muddy footprints** appearing by themselves. An invisible man is walking past them.'],
                see: { kind: 'toon', shots: [
                    ['Two boys in London were staring at the ground.', { do: 'kid1 look, kid2 look', at: 'town', kid1: '16 shock', kid2: '27 shock' }],
                    ['Muddy footprints of bare feet. And new ones kept appearing!', { do: 'feet grow', things: [['feet', 48, 4, 1.1, 'pop']] }],
                    ['kid1: But where\'s the man?', { kid1: '16 scared point', things: [['feet', 48, 4, 1.1], ['feet', 72, 4, 1.1, 'pop']] }],
                    ['They followed the prints down the street, until the mud wore off and they faded away.', { do: 'kid1 walk 70, kid2 walk 84', kid1: '40 think', kid2: '52 shock', things: [] }],
                    ['The boys had been following a scientist called Griffin. Nobody could see him.', { things: [['no', 76, 0, 1, 'pop']] }]
                ] },
                ask: ['Why could the boys see the footprints but not the man?', ['The man was hiding', 'Mud isn\'t invisible, but he was', 'He was very fast', 'It was dark'], 1, 'What was on his feet?', 'His body was as clear as glass, but the mud he left behind could be seen.']
            },
            {
                title: 'A brilliant, lawless man',
                say: ['Griffin drank **rare drugs** and became invisible. Then he burned his landlord\'s house and ran, with **no clothes on**.'],
                see: { kind: 'toon', shots: [
                    ['Griffin had worked for a long time to find out if a human body could become invisible.', { at: 'lab', scientist: '34 happy think' }],
                    ['At last he swallowed some rare drugs.', { do: 'scientist eat medicine', scientist: '34 shock hold', things: [['medicine', 52, 0, 1.1, 'pop']] }],
                    ['And his body became as clear as a sheet of glass.', { do: 'scientist vanish', scientist: 'off', things: [['medicine', 52, 0, 1.1], ['bulb', 34, 0, 1, 'pop']] }],
                    ['His landlord wanted him out. In revenge, Griffin set fire to the house.', { do: 'boss flee', at: 'town', sky: 'fire', boss: '60 scared up' }],
                    ['He ran away. But clothes can be seen, so he had to leave them behind. In winter!', { at: 'snow', sky: 'snow', things: [['feet', 40, 4, 1.1, 'pop'], ['feet', 64, 4, 1.1, 'pop']] }]
                ] },
                ask: ['What does burning the house tell us about Griffin?', ['He was careless with matches', 'He was cold', 'He was poor', 'He was selfish and lawless'], 3, 'Did he think about anyone else?', 'He wanted revenge. He is clever, but he doesn\'t care who he hurts.']
            },
            {
                title: 'Clothes and a false nose',
                say: ['He sleeps in a **store**, is chased out, and then robs a theatre shop for a **disguise**.'],
                see: { kind: 'toon', shots: [
                    ['He slipped into a big store to get warm. When it closed, he helped himself.', { do: 'griffin eat food', at: 'shop', sky: 'late', griffin: '40 happy', things: [['food', 58, 0, 1, 'pop'], ['cloth', 78, 0, 0.9, 'pop']] }],
                    ['He fell asleep on a pile of quilts, and woke up too late.', { do: 'griffin jump', griffin: '40 shock up', clerk: '80 angry in-right run left', things: [] }],
                    ['clerk: Hey! Stop, thief!', { clerk: '66 angry point left', griffin: '24 scared run left' }],
                    ['He had to throw off all his new clothes to escape. Cold again!', { do: 'griffin vanish, cloth fall', griffin: 'off', clerk: '50 shock up', things: [['cloth', 28, 0, 0.9, 'drop']] }],
                    ['In a theatre shop he found bandages, dark glasses, a false nose and a hat. He hit the shopkeeper, and robbed him too.', { do: 'griffin pick money', at: 'shop', griffin: '44 plain hips', things: [['money', 64, 0, 0.9, 'pop']] }]
                ] },
                ask: ['Why did he need bandages and glasses?', ['He was in a play', 'He had been hurt', 'To hide the empty space where his face should be', 'To keep warm'], 2, 'What would people see above his collar?', 'Without them, people would see clothes with no head.']
            },
            {
                title: 'Strange things at the inn',
                say: ['In the village of **Iping**, money disappears and furniture attacks **Mrs Hall**.'],
                see: { kind: 'toon', shots: [
                    ['Griffin took two rooms at an inn in the village of Iping.', { do: 'griffin give money hall', at: 'room', griffin: '30 plain in-left', hall: '66 happy left' }],
                    ['griffin: I wish to be left alone. An accident has hurt my face.', { griffin: '30 angry', hall: '66 think plain left' }],
                    ['Then his money ran out. That night, the clergyman heard coins in his study.', { do: 'clergy look', at: 'office', sky: 'dark', clergy: '26 scared in-left', things: [['coins', 60, -10, 1.1, 'shake']] }],
                    ['clergy: Surrender! ... But there\'s nobody here!', { clergy: '34 shock point', things: [['no', 60, 0, 0.9, 'pop']] }],
                    ['Next morning, Mrs Hall looked into the scientist\'s empty room. And the hat flew at her!', { do: 'chair shake, hall jump', at: 'bedroom', hall: '30 scared up', things: [['chair', 56, 0, 1]] }],
                    ['Then the chair jumped up and pushed her out.', { do: 'chair bounce, hall flee', hall: '20 scared run left', things: [['chair', 38, -50, 1, 'shake']] }],
                    ['hall: Spirits! There are spirits in my furniture!', { hall: '14 cry up' }]
                ] },
                ask: ['Who was really moving the chair?', ['Spirits', 'Mr Hall', 'The wind', 'Griffin, invisible'], 3, 'Whose clothes were lying about the room?', 'His clothes and bandages were lying there, so he was in the room, unseen.']
            },
            {
                title: 'Arrest a man with no head?',
                say: ['Griffin throws off his disguise and becomes **headless**. The constable fights somebody he can\'t see.'],
                see: { kind: 'toon', shots: [
                    ['hall: What have you done to my chair? And how did you get into a locked room?', { at: 'room', hall: '26 angry hips', griffin: '64 angry left' }],
                    ['griffin: You don\'t know who I am. Very well, I\'ll show you!', { griffin: '64 angry up left' }],
                    ['He threw off the glasses, the bandages and the nose. And there was no head!', { do: 'nohead throw cloth', griffin: 'off', nohead: '64 angry up', hall: '20 scared up' }],
                    ['Then the constable, Mr Jaffers, arrived.', { jaffers: '40 shock in-left', hall: '14 scared' }],
                    ['jaffers: Head or no head, I have to arrest you!', { jaffers: '46 angry point' }],
                    ['But Griffin pulled off his clothes, one by one, until nobody could see him at all.', { do: 'nohead vanish, cloth fall', nohead: 'off', things: [['cloth', 66, 0, 0.9, 'drop']], jaffers: '50 shock up' }],
                    ['Blows came from nowhere. Jaffers fell, and the invisible man was free.', { do: 'jaffers fall', jaffers: '46 sleep lie', hall: '14 scared up' }]
                ] },
                ask: ['What is the lesson of the story?', ['Never go to an inn', 'Science misused becomes dangerous', 'Policemen are weak', 'Wear warm clothes'], 1, 'What did Griffin do with his great discovery?', 'He used it to steal, frighten and hurt. Cleverness without goodness is dangerous.']
            }
        ],
        recap: [
            '**Griffin** made himself invisible with rare drugs.',
            'His **clothes and footprints** could still be seen.',
            'He burned a house, and **stole** from a store, a shop and a clergyman.',
            'At **Iping**, Mrs Hall thought her furniture was haunted.',
            'He escaped from constable **Jaffers**. He misused science.'
        ]
    }
});
