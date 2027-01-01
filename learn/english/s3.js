LearnAdd('english', {
    id: 's3',
    notes: [
        { heading: 'About the story' },
        { point: 'Written by **Robert Arthur**.' },
        { point: 'Theme: **presence of mind**. A calm, quick brain beats a gun.' },
        { heading: 'What happens' },
        { point: '**Ausable** is a secret agent, but he is fat, sloppy and ordinary. **Fowler**, a young writer, is disappointed.' },
        { point: 'In Ausable\'s sixth-floor hotel room in Paris, **Max** is waiting with a pistol. He wants a secret **report** about missiles.' },
        { point: 'Ausable complains about a **balcony** under his window. He makes the whole thing up.' },
        { point: 'There is a **knock**. Ausable says it is the **police**, whom he asked to check on him.' },
        { point: 'Max climbs out of the window to wait on the balcony. He drops, and **screams**.' },
        { point: 'It was only **Henry, the waiter**, with a drink. And there was **no balcony**.' },
        { heading: 'People' },
        { table: [['Who', 'What they are like'], ['Ausable', 'Fat, untidy, calm and very clever'], ['Max', 'Thin, sly, armed, but easily fooled'], ['Fowler', 'Young, romantic, looking for a thrill']] },
        { heading: 'For your exam' },
        { remember: 'Two lies saved them: the balcony, and the police.' },
        { trap: 'Max came in with a passkey, not through the balcony.' }
    ],
    cards: [
        ['Ausable', 'A fat, clever secret agent'],
        ['Fowler', 'A young writer who wanted to meet a spy'],
        ['Max', 'A rival spy with a pistol'],
        ['What Max wanted', 'A report about new missiles'],
        ['How Max got in', 'With a passkey'],
        ['The first lie', 'That there was a balcony under the window'],
        ['The second lie', 'That the police were at the door'],
        ['Presence of mind', 'Thinking fast and calmly in danger']
    ],
    questions: [
        ['Why was Fowler disappointed at first?', ['Ausable didn\'t look like a spy', 'The hotel was closed', 'He lost his way', 'He had no money'], 0, 'He expected someone like a spy in a film.'],
        ['Where was Ausable\'s room?', ['On the ground floor', 'On the sixth and top floor', 'In the basement', 'In another hotel'], 1, 'This matters a lot when Max jumps.'],
        ['What was Max holding?', ['A knife', 'A letter', 'A pistol', 'A camera'], 2, 'He wanted to take the report by force.'],
        ['What was the report about?', ['Gold', 'A bank', 'A new king', 'New missiles'], 3, 'Many people had risked their lives for it.'],
        ['How did Max enter the room?', ['With a passkey', 'Through the balcony', 'Through the roof', 'The door was open'], 0, 'He said himself that he didn\'t know about any balcony.'],
        ['Who did Ausable say was knocking?', ['A friend', 'The police', 'The manager', 'His wife'], 1, 'He said he had asked for extra protection.'],
        ['Who was really at the door?', ['The police', 'Another spy', 'A waiter with a drink', 'Nobody'], 2, 'It was Henry, whom Ausable was expecting.'],
        ['What happened to Max?', ['He was arrested', 'He escaped with the report', 'He became Ausable\'s friend', 'He fell from the sixth floor'], 3, 'He dropped to a balcony that didn\'t exist.'],
        ['Which quality saved Ausable?', ['Presence of mind', 'Strength', 'Speed', 'Luck alone'], 0, 'He made up a believable story in seconds.'],
        ['Why is the story called The Midnight Visitor?', ['A ghost comes', 'Max comes secretly at night', 'Fowler works at night', 'The waiter is late'], 1, 'The appointment for the report was at 12:30 at night.']
    ],
    written: [
        [3, 'How was Ausable different from the usual idea of a secret agent?', ['He was very fat and untidy', 'He spoke with an American accent', 'He got ordinary phone calls, not mysterious messages']],
        [3, 'How did Ausable make Max believe in the balcony?', ['He complained angrily as if it was a real problem', 'He gave details: it belonged to the next flat', 'He said someone had used it last month']],
        [3, 'What do we learn about Max from the way he was tricked?', ['He is dangerous but trusts what he hears', 'Fear of the police makes him hurry', 'He doesn\'t check before he jumps']],
        [6, 'Presence of mind is a better weapon than a gun. Discuss with The Midnight Visitor.', ['Max has the gun and seems to be in control', 'Ausable stays calm and talks normally', 'He invents the balcony and then the police', 'He uses the waiter\'s knock at the right moment', 'Max defeats himself by jumping', 'A real-life example of quick thinking']]
    ],
    lesson: {
        cast: {
            ausable: { like: 'man', skin: '#F2C9A0', top: '#8D7A5B', low: '#59482F', hair: '#8E5633', tie: '#D9483B', style: 'side', size: 1.28 },
            fowler: { like: 'man', skin: '#F2C9A0', top: '#5B8DEF', low: '#39425A', hair: '#C98E3E', glasses: 1, voice: 1.1 },
            max: { like: 'man', skin: '#E9D2BC', top: '#1F2130', low: '#1F2130', hair: '#1F2130', hat: 'tophat', tache: '#1F2130', hold: 'gun', size: 0.95 },
            henry: { like: 'man', skin: '#F2C9A0', top: '#fff', low: '#2B2A3A', tie: '#2B2A3A', hold: 'tea', voice: 1 }
        },
        cover: { at: 'room', sky: 'late', ausable: '30 happy', max: '68 angry point left' },
        steps: [
            {
                title: 'Not much of a spy',
                say: ['Fowler wants to meet a spy. But **Ausable** is fat, sloppy and quite ordinary.'],
                see: { kind: 'toon', shots: [
                    ['Fowler, a young writer, had always wanted to meet a real secret agent.', { at: 'night', fowler: '30 happy think' }],
                    ['But Ausable was fat. Very fat. And he had spent the evening at a music show.', { ausable: '56 happy', fowler: '30 sad' }],
                    ['ausable: You are disappointed. You expected guns and mysterious ladies!', { ausable: '56 happy dance left' }],
                    ['ausable: But cheer up. Tonight you\'ll see a paper that may change history.', { ausable: '56 sly point left', things: [['letter', 76, 0, 1.1, 'pop']], fowler: '30 shock' }]
                ] },
                ask: ['Why was Fowler let down?', ['Ausable was rude', 'Ausable didn\'t look or act like a spy in books', 'There was no paper', 'He was tired'], 1, 'What did he imagine a spy to be like?', 'He expected danger and mystery, and met a fat, cheerful man.']
            },
            {
                title: 'A man with a gun',
                say: ['**Max** is waiting in the room with a pistol. He wants the report.'],
                see: { kind: 'toon', shots: [
                    ['Ausable opened the door of his room, on the sixth floor, and switched on the light.', { at: 'room', sky: 'late', ausable: '22 happy in-left', fowler: '10 plain in-left', max: '70 sly left' }],
                    ['A man stood there, holding a pistol.', { do: 'max hold gun', max: '66 angry point left', fowler: '10 scared up', ausable: '26 shock' }],
                    ['ausable: Max! I thought you were in Berlin.', { ausable: '26 plain' }],
                    ['max: I want the report about the new missiles. It will be safer with me.', { max: '62 sly point left' }],
                    ['The report was coming at half past twelve. They had to wait.', { ausable: '26 plain sit', fowler: '10 scared sit', things: [['clock', 46, 0, 1, 'pop']] }]
                ] },
                ask: ['What did Max want?', ['Money', 'Ausable\'s room', 'A report about missiles', 'A drink'], 2, 'Why would two spies fight over some paper?', 'It was an important secret report that was coming that night.']
            },
            {
                title: 'The balcony story',
                say: ['Ausable stays calm and grumbles about a **balcony** that anyone can climb onto. Max believes him.'],
                see: { kind: 'toon', shots: [
                    ['Ausable didn\'t panic. He only looked annoyed.', { do: 'max hold gun', at: 'room', sky: 'late', ausable: '30 angry sit', max: '66 plain point left', fowler: '10 scared sit' }],
                    ['ausable: That awful balcony! It\'s the second time someone has got in that way.', { ausable: '30 angry hips' }],
                    ['max: Balcony? I used a passkey. I didn\'t know about any balcony.', { max: '66 think plain left' }],
                    ['ausable: It belongs to the next flat, and runs under my window. They promised to block it.', { ausable: '30 angry point' }],
                    ['He sounded so angry, and gave so many details, that it had to be true.', { do: '-', max: '66 sly think right', fowler: '10 shock' }]
                ] },
                ask: ['What made the balcony story believable?', ['His anger and the small details', 'Max could see it', 'Fowler agreed', 'He drew a map'], 0, 'How do people talk about a real problem?', 'He complained like a real hotel guest, and added details about the next flat.']
            },
            {
                title: 'A knock at the door',
                say: ['Someone knocks. Ausable says it is the **police**. Max climbs out of the window and drops.'],
                see: { kind: 'toon', shots: [
                    ['Suddenly, there was a knock at the door. Fowler jumped.', { do: 'fowler jump', at: 'room', sky: 'late', ausable: '34 happy', max: '64 shock left', fowler: '12 shock up' }],
                    ['ausable: That will be the police. I asked them to check on me.', { ausable: '34 sly' }],
                    ['max: Send them away! I\'ll wait on the balcony. Or I\'ll shoot!', { max: '40 angry y=-40 point' }],
                    ['He swung one leg over the window, then the other. And he let go.', { do: 'max jump', max: '20 scared y=-130 up', ausable: '50 plain left', fowler: '70 scared left' }],
                    ['Then they heard him scream, just once.', { max: 'off', ausable: '50 plain left', fowler: '70 shock left' }]
                ] },
                ask: ['Why did Max climb out of the window?', ['To catch the thief', 'To meet a friend', 'He wanted fresh air', 'To hide from the police on the balcony'], 3, 'Who did he think was at the door?', 'He believed both lies: the police at the door and the balcony below.']
            },
            {
                title: 'No police, no balcony',
                say: ['It was only the **waiter**. And there had **never been a balcony**.'],
                see: { kind: 'toon', shots: [
                    ['The door opened. It was a waiter, with a bottle and two glasses.', { do: 'henry hold tea', at: 'room', sky: 'late', ausable: '46 happy', fowler: '70 scared', henry: '18 happy in-left' }],
                    ['henry: Here is the drink you ordered, sir.', { henry: '26 happy' }],
                    ['fowler: But... the police?', { fowler: '68 shock left' }],
                    ['ausable: There were no police. Only Henry.', { ausable: '46 sly' }],
                    ['fowler: Won\'t that man on the balcony come back?', { fowler: '68 scared left' }],
                    ['ausable: No, he won\'t. You see, my young friend, there is no balcony.', { ausable: '46 sly wave', fowler: '68 shock up left' }]
                ] },
                ask: ['What saved Ausable?', ['The police', 'His quick, calm thinking', 'His pistol', 'Fowler\'s help'], 1, 'Did anyone use a weapon?', 'He used two lies and the waiter\'s knock. That is presence of mind.']
            }
        ],
        recap: [
            '**Ausable** doesn\'t look like a spy, but he is very clever.',
            '**Max** came in with a passkey, to steal the missile report.',
            'Lie one: the **balcony**. Lie two: the **police**.',
            'The knock was only **Henry the waiter**.',
            'The lesson is **presence of mind**.'
        ]
    }
});
