LearnAdd('english', {
    id: 'f9',
    notes: [
        { heading: 'About the play' },
        { point: 'A one-act **farce** (a silly comedy) by the Russian writer **Anton Chekhov**.' },
        { point: 'Theme: rich families marry for **land and money**, and foolish pride starts quarrels over nothing.' },
        { heading: 'The people' },
        { table: [['Who', 'What they are like'], ['Lomov', '35, a landowner. Nervous, always worried about his health'], ['Chubukov', 'A landowner. Sweet words, but selfish'], ['Natalya', 'His daughter, 25. A good housekeeper who loves to argue']] },
        { heading: 'What happens' },
        { point: 'Lomov comes in **evening dress**. Chubukov thinks he wants to **borrow money**, and is delighted to hear that he wants to marry Natalya.' },
        { point: 'Natalya isn\'t told why he has come. They quarrel over **Oxen Meadows**, a piece of land.' },
        { point: 'Lomov is thrown out. When Natalya hears it was a **proposal**, she screams for him to come back.' },
        { point: 'They quarrel again, about their dogs: his **Guess** and her **Squeezer**.' },
        { point: 'Lomov faints. When he wakes, Chubukov quickly **joins their hands**. They are engaged, and still arguing.' },
        { heading: 'For your exam' },
        { remember: 'Two quarrels: first the Meadows, then the dogs.' },
        { trap: 'Lomov isn\'t in love. He thinks that 35 is the right age to settle down.' }
    ],
    cards: [
        ['Farce', 'A comedy with silly, exaggerated situations'],
        ['Lomov', 'The nervous man who comes to propose'],
        ['Chubukov', 'Natalya\'s father'],
        ['Oxen Meadows', 'The land they first quarrel about'],
        ['Guess', 'Lomov\'s dog'],
        ['Squeezer', 'The dog of the Chubukovs'],
        ['Why Chubukov was cautious at first', 'He thought Lomov had come to borrow money'],
        ['Palpitations', 'A very fast heartbeat']
    ],
    questions: [
        ['Why had Lomov come?', ['To propose to Natalya', 'To borrow money', 'To buy a dog', 'To sell land'], 0, 'That is why he was in evening dress.'],
        ['What did Chubukov first think?', ['He was ill', 'He wanted money', 'He was going to a party', 'He was lost'], 1, 'He decided not to give him any.'],
        ['Why did Lomov want to marry?', ['He was in love', 'His mother told him to', 'He was already 35 and wanted a quiet life', 'He needed money'], 2, 'He thought Natalya was a good housekeeper.'],
        ['What was the first quarrel about?', ['Dogs', 'Food', 'Clothes', 'Oxen Meadows'], 3, 'Each family said the land was theirs.'],
        ['What happened to Lomov during quarrels?', ['His heart beat fast and his foot went numb', 'He fell asleep', 'He sang', 'He laughed'], 0, 'He was always worried about his health.'],
        ['When did Natalya change her mind about the Meadows?', ['When she saw the papers', 'When she heard he had come to propose', 'When her father scolded her', 'The next day'], 1, 'Suddenly the land was his!'],
        ['Who is Squeezer?', ['A servant', 'A neighbour', 'Natalya\'s family dog', 'A horse'], 2, 'Lomov said his lower jaw was too short.'],
        ['What did they think when Lomov fainted?', ['He was joking', 'He was asleep', 'He was angry', 'He was dead'], 3, 'Then Chubukov was in a hurry to finish the marriage.'],
        ['How does the play end?', ['They get engaged and go on arguing', 'They separate', 'Lomov goes home', 'They go to court'], 0, 'They are already quarrelling about the dogs again.'],
        ['The play makes fun of', ['poor people', 'marriages made for land and money', 'dogs', 'doctors'], 1, 'Love is hardly mentioned.']
    ],
    written: [
        [3, 'Why does Chubukov welcome Lomov\'s proposal so warmly?', ['His daughter is 25 and unmarried', 'Lomov is a rich neighbour', 'The marriage would join their lands']],
        [3, 'What does the quarrel over Oxen Meadows show?', ['Both are proud and childish', 'The land isn\'t worth much to them', 'They care more about being right than about each other']],
        [3, 'Describe Lomov\'s character.', ['Nervous and always worried about his health', 'Stubborn and quick to quarrel', 'Practical: he wants a wife, not love']],
        [6, 'How does Chekhov create humour in The Proposal?', ['A proposal that turns into quarrels', 'Arguments over useless land and dogs', 'Chubukov\'s sweet words change into insults', 'Lomov\'s strange illnesses and fainting', 'Natalya\'s sudden change when she hears the truth', 'They argue even while getting engaged']]
    ],
    lesson: {
        cast: {
            lomov: { like: 'man', skin: '#F2C9A0', top: '#1F2130', low: '#1F2130', tie: '#fff', hair: '#8E5633', style: 'side', tache: '#8E5633' },
            chub: { like: 'man', skin: '#F2C9A0', top: '#8C3048', low: '#59482F', style: 'bald', beard: '#C8CEDA', size: 1.15, voice: 0.75 },
            natalya: { like: 'eurow', top: '#E5694D', dress: '#E5694D', hair: '#C98E3E', style: 'bun', bindi: 0 },
            guess: { kind: 'beast', size: 0.8, collar: '#5B8DEF' }, squeezer: { kind: 'beast', top: '#8D94A3', low: '#59616F', size: 0.85, ears: 'point', collar: '#E5484D' }
        },
        cover: { at: 'room', lomov: '32 angry point', natalya: '62 angry hips left', chub: '84 shock left' },
        steps: [
            {
                title: 'A visitor in evening dress',
                say: ['**Lomov**, a nervous landowner, comes to ask for **Natalya\'s** hand. Her father thinks he wants money.'],
                see: { kind: 'toon', shots: [
                    ['Lomov came to his neighbour\'s house in his best clothes.', { at: 'room', lomov: '32 scared in-left', chub: '66 happy left' }],
                    ['chub: My dear fellow! My angel! Why are you so dressed up?', { chub: '62 love up left' }],
                    ['lomov: I... I have a request. Oh, my heart! May I have some water?', { lomov: '32 scared pray' }],
                    ['chub: He has come to borrow money. I won\'t give him any!', { chub: '70 sly right' }],
                    ['lomov: I have come to ask for the hand of your daughter.', { lomov: '32 scared', chub: '66 plain left' }],
                    ['chub: At last! I\'ve been hoping for this. I\'ll call her!', { chub: '50 love hug left', lomov: '32 shock' }]
                ] },
                ask: ['What did Chubukov think at first?', ['Lomov wanted money', 'Lomov was sick', 'Lomov was going away', 'Lomov wanted a dog'], 0, 'What did he say when he turned away?', 'He was ready to refuse, until he heard the word daughter.']
            },
            {
                title: 'Why get married?',
                say: ['Alone, Lomov explains. He is **35**, and wants a quiet life. **Love** isn\'t one of his reasons.'],
                see: { kind: 'toon', shots: [
                    ['Lomov waited, shaking all over.', { do: '-', at: 'room', lomov: '44 scared' }],
                    ['lomov: She keeps house well. She isn\'t bad-looking. What more do I want?', { lomov: '44 think plain' }],
                    ['lomov: I\'m already thirty-five. And my heart jumps, and my eyebrow twitches!', { lomov: '44 scared up' }],
                    ['He didn\'t say one word about love.', { lomov: '44 plain', things: [['heart', 64, 0, 1.1], ['no', 64, 0, 1, 'pop']] }]
                ] },
                ask: ['What is missing from his reasons?', ['His age', 'His health', 'Her housekeeping', 'Love'], 3, 'What do people usually marry for?', 'The writer is making fun of marriages that are like business deals.']
            },
            {
                title: 'Whose meadows?',
                say: ['Before he can propose, they fight about **Oxen Meadows**. Lomov is thrown out.'],
                see: { kind: 'toon', shots: [
                    ['Natalya came in. Nobody had told her why he was there.', { do: 'natalya come', at: 'room', natalya: '64 happy left', lomov: '34 scared' }],
                    ['lomov: You know, my Oxen Meadows are next to your woods...', { lomov: '34 happy' }],
                    ['natalya: Your Oxen Meadows? They are ours!', { natalya: '60 angry hips left' }],
                    ['lomov: Mine!', { lomov: '38 angry point' }],
                    ['natalya: Ours!', { natalya: '56 angry point left' }],
                    ['chub: What\'s all this shouting? Darling, the Meadows are ours.', { chub: '82 angry in-right left' }],
                    ['They insulted each other\'s families, down to the grandparents. Lomov limped out.', { do: 'lomov leave', lomov: '6 cry run left', chub: '72 angry up left', natalya: '52 angry up left' }]
                ] },
                ask: ['What is foolish about this quarrel?', ['The land is worth little, and nobody asks why he came', 'The land is in another country', 'They are all deaf', 'The land is under water'], 0, 'What had Lomov come for?', 'A small piece of land makes them forget everything important.']
            },
            {
                title: 'Bring him back!',
                say: ['Natalya hears it was a **proposal**, and screams. He returns, and they fight about their **dogs**.'],
                see: { kind: 'toon', shots: [
                    ['chub: And that scarecrow dared to make a proposal!', { at: 'room', chub: '66 angry left', natalya: '38 angry' }],
                    ['natalya: A proposal? To me? Bring him back! Bring him back!', { natalya: '38 cry up' }],
                    ['Lomov came back. Now Natalya was as sweet as honey.', { lomov: '22 sad in-left', natalya: '50 love left', chub: 'off' }],
                    ['natalya: The Meadows are yours. Of course they are! Let\'s talk about something else.', { natalya: '50 happy left' }],
                    ['lomov: My dog Guess is the best dog in the district.', { lomov: '22 happy', guess: '36 happy' }],
                    ['natalya: Our Squeezer is a hundred times better!', { natalya: '64 angry point left', squeezer: '50 plain left' }],
                    ['And they were shouting again.', { do: 'lomov hit, natalya hit', lomov: '20 angry up', natalya: '66 angry up left', guess: '36 angry', squeezer: '50 angry left' }]
                ] },
                ask: ['Why did Natalya suddenly say the land was his?', ['She found the papers', 'She was tired', 'She wanted him to propose', 'Her father told her to'], 2, 'What had she just learned?', 'The land didn\'t matter any more once she knew he wanted to marry her.']
            },
            {
                title: 'Happily ever arguing',
                say: ['Lomov **faints**. When he wakes, Chubukov joins their hands. They are engaged, and still **quarrelling**.'],
                see: { kind: 'toon', shots: [
                    ['lomov: My heart! My foot! I\'m dying!', { at: 'room', lomov: '34 scared fall', natalya: '62 angry left', chub: '82 angry left' }],
                    ['He fell down and didn\'t move.', { do: 'lomov fall', lomov: '34 sleep lie', natalya: '56 shock left', chub: '78 shock up left' }],
                    ['natalya: He\'s dead! Papa, he\'s dead!', { natalya: '56 cry up left' }],
                    ['But Lomov opened one eye.', { do: '-', lomov: '34 plain sit' }],
                    ['chub: Quick! She agrees! Get married, and leave me in peace!', { chub: '62 happy point left', lomov: '34 shock stand', natalya: '48 shock left' }],
                    ['He pushed their hands together. They were engaged!', { do: 'lomov hug natalya', sky: 'party', lomov: '36 love', natalya: '48 love left', chub: '72 love up left', things: [['heart', 42, -150, 0.8, 'pop']] }],
                    ['natalya: But Squeezer is still better than Guess!', { sky: '', natalya: '50 angry point left', lomov: '34 angry', things: [] }]
                ] },
                ask: ['What will their marriage be like?', ['Very quiet', 'Full of silly quarrels', 'Very short', 'Romantic'], 1, 'What are they doing in the last moment?', 'They argue even while they are getting engaged. That is the final joke.']
            }
        ],
        recap: [
            'A **farce** by **Anton Chekhov**.',
            'Lomov comes to propose, for practical reasons, **not love**.',
            'Quarrel one: **Oxen Meadows**. Quarrel two: **Guess and Squeezer**.',
            'Natalya changes her mind when she hears the word **proposal**.',
            'They get engaged, and **keep arguing**.'
        ]
    }
});
