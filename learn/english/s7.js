LearnAdd('english', {
    id: 's7',
    notes: [
        { heading: 'About the story' },
        { point: 'Written by **Guy de Maupassant**. It is set in Paris.' },
        { point: 'Theme: **vanity** and pretending to be rich can ruin a life. **Honesty** would have saved ten years.' },
        { heading: 'What happens' },
        { point: '**Matilda Loisel** is pretty but unhappy. Her husband is a clerk, and she dreams of riches.' },
        { point: 'They are invited to the **Minister\'s ball**. Her husband gives her **400 francs** he had saved for a gun, for a dress.' },
        { point: 'She borrows a **diamond necklace** from her rich friend, **Mme Forestier**, and is the prettiest woman at the ball.' },
        { point: 'At home she finds the necklace is **gone**.' },
        { point: 'They buy one just like it for **36,000 francs**. He had 18,000 and borrowed the rest.' },
        { point: 'They live in poverty for **ten years** to pay it off. Matilda grows old and rough.' },
        { point: 'Then she learns the truth: the lost necklace was **false**, worth at most **500 francs**.' },
        { heading: 'For your exam' },
        { remember: 'If Matilda had told the truth at once, the ten years of misery wouldn\'t have happened.' },
        { trap: 'Mme Forestier noticed the delay, but she didn\'t open the box to look.' }
    ],
    cards: [
        ['Matilda Loisel', 'A pretty, unhappy woman who dreams of riches'],
        ['M. Loisel', 'Her husband, a kind clerk'],
        ['Mme Forestier', 'The rich friend who lends the necklace'],
        ['400 francs', 'The price of the dress, from money saved for a gun'],
        ['36,000 francs', 'What they paid for the new necklace'],
        ['Ten years', 'How long it took to pay the debt'],
        ['The truth about the necklace', 'It was false, worth at most 500 francs'],
        ['Vanity', 'Too much pride in how you look']
    ],
    questions: [
        ['Why was Matilda unhappy?', ['She wanted a rich life', 'She was ill', 'Her husband was cruel', 'She had no friends'], 0, 'She felt she was born for luxury.'],
        ['What was her husband\'s job?', ['A soldier', 'A clerk', 'A jeweller', 'A minister'], 1, 'He worked in the office of the Board of Education.'],
        ['What had he saved 400 francs for?', ['A house', 'A trip', 'A gun', 'A horse'], 2, 'He wanted to go hunting with friends. He gave it up for her dress.'],
        ['What was her second problem before the ball?', ['No invitation', 'No shoes', 'No carriage', 'No jewels'], 3, 'Her husband suggested flowers, and then her friend.'],
        ['When did she notice the loss?', ['At home, in front of the mirror', 'At the ball', 'The next week', 'In the cab'], 0, 'She wanted one last look at herself.'],
        ['What did they tell Mme Forestier at first?', ['The truth', 'That the clasp was being repaired', 'That it was stolen', 'Nothing at all'], 1, 'It gave them time to look for it.'],
        ['How did they pay for the new necklace?', ['They sold their house', 'She got a job', 'With his father\'s money and loans', 'A friend paid'], 2, 'He had 18,000 francs and borrowed the rest.'],
        ['How did life change for ten years?', ['They became rich', 'They moved abroad', 'They separated', 'They lived in poverty and worked very hard'], 3, 'They sent away the maid and lived in an attic.'],
        ['What did Mme Forestier reveal?', ['Her necklace was false', 'She had found it', 'She had sold it', 'She knew all along'], 0, 'It wasn\'t worth more than five hundred francs.'],
        ['The ending of The Necklace is an example of', ['a simile', 'irony', 'rhyme', 'a moral poem'], 1, 'They suffered ten years for something almost worthless.']
    ],
    written: [
        [3, 'Why did Matilda throw away the invitation at first?', ['She had no good dress for the ball', 'She was ashamed of looking poor', 'She cried until her husband offered 400 francs']],
        [3, 'How did the Loisels replace the necklace?', ['They found one just like it for 36,000 francs', 'He used 18,000 francs from his father', 'He borrowed the rest from moneylenders']],
        [3, 'What would have happened if Matilda had confessed at once?', ['Mme Forestier would have told her it was false', 'They would have paid at most 500 francs', 'Ten years of suffering would have been saved']],
        [6, 'Contentment is true wealth. Discuss with reference to The Necklace.', ['Matilda has a kind husband and a home', 'She sees only what she doesn\'t have', 'Her wish to look rich leads to the borrowed necklace', 'Fear and pride stop her from telling the truth', 'She loses her youth and beauty', 'Being content and honest would have kept her happy']]
    ],
    lesson: {
        cast: {
            matilda: { like: 'eurow', apron: '', top: '#8FB8F0', dress: '#8FB8F0', hair: '#8E5633', style: 'bun', bindi: 0, sash: '' },
            ball: { like: 'eurow', apron: '', top: '#E88AB8', dress: '#E88AB8', hair: '#8E5633', style: 'bun', bindi: 0, sash: '#FFD23F', robe: '' },
            worn: { like: 'eurow', apron: '#C9B79C', top: '#8C7A5E', dress: '#8C7A5E', hair: '#9AA1AE', style: 'messy', bindi: 0, sash: '' },
            loisel: { like: 'man', skin: '#F2C9A0', top: '#59616F', low: '#39425A', tache: '#8E5633', hair: '#8E5633' },
            jeanne: { like: 'eurow', apron: '', top: '#B07BE0', dress: '#B07BE0', hair: '#C98E3E', style: 'long', bindi: 0, sash: '#fff' },
            gent: { like: 'rich', skin: '#F2C9A0' }
        },
        cover: { at: 'palace', ball: '44 love dance', things: [['necklace', 66, -10, 1.3]] },
        steps: [
            {
                title: 'Dreams of a rich life',
                say: ['Matilda has a kind husband, but she only sees what she **doesn\'t have**.'],
                see: { kind: 'toon', shots: [
                    ['Matilda Loisel was pretty, but she wasn\'t happy.', { at: 'poor', matilda: '40 sad think' }],
                    ['loisel: Oh, a good pie! I know nothing better than this!', { loisel: '66 love in-right left', things: [['food', 52, 0, 0.9, 'pop']] }],
                    ['But she was dreaming of silver plates and grand dinners.', { matilda: '36 sad think left', things: [['crown', 20, 0, 1, 'pop']] }],
                    ['One evening, he came home with an invitation to the Minister\'s ball.', { do: 'loisel give letter matilda', at: 'poor', loisel: '62 happy up left', matilda: '34 plain', things: [['letter', 48, 0, 1, 'pop']] }],
                    ['matilda: And what am I supposed to wear?', { matilda: '34 cry' }],
                    ['He gave her the 400 francs he had saved for a gun, so she could buy a dress.', { do: 'loisel give money matilda', loisel: '58 plain hold left', matilda: '34 happy', things: [['money', 48, 0, 0.9, 'pop']] }]
                ] },
                ask: ['What does giving up the gun show about her husband?', ['He loves her and wants her happy', 'He is afraid of guns', 'He is rich', 'He is careless'], 0, 'Whose wish did he give up?', 'He gave up his own small dream for hers.']
            },
            {
                title: 'The borrowed necklace',
                say: ['She borrows a **diamond necklace** from her friend Mme Forestier, and shines at the ball.'],
                see: { kind: 'toon', shots: [
                    ['matilda: I have no jewels! I\'ll look so poor next to the rich women.', { at: 'poor', matilda: '36 sad', loisel: '62 think plain left' }],
                    ['loisel: How silly we are! Ask your friend, Madame Forestier.', { loisel: '62 happy point left' }],
                    ['jeanne: Choose anything you like, my dear.', { at: 'room', jeanne: '66 happy left', matilda: '30 happy in-left' }],
                    ['matilda: This one! Only this one!', { matilda: '32 love point', things: [['necklace', 48, 0, 1.2, 'pop']] }],
                    ['At the ball, she was the prettiest of all. Everyone wanted to dance with her.', { do: 'gent walk 58 > gent bow', at: 'palace', sky: 'party', ball: '44 love dance', gent: '66 love left' }],
                    ['She danced until four in the morning.', { do: 'ball dance, gent dance', ball: '40 love dance', gent: '58 happy dance left' }]
                ] },
                ask: ['Why did she want a necklace?', ['It was a rule of the ball', 'Her husband told her to', 'She was afraid of looking poor', 'She wanted to sell it'], 2, 'What did she say about the rich women?', 'She was ashamed of being ordinary. That is her vanity.']
            },
            {
                title: 'Gone!',
                say: ['Back home, the necklace is **missing**. They hide the truth and buy a new one for **36,000 francs**.'],
                see: { kind: 'toon', shots: [
                    ['They hurried home in an old cab. She took one last look in the mirror.', { do: 'ball look', at: 'bedroom', sky: 'late', ball: '40 happy', things: [['mirror', 52, 0, 1.1, 'pop']] }],
                    ['ball: The necklace! It\'s gone!', { ball: '40 shock up', loisel: '70 shock left', things: [] }],
                    ['He searched the streets until morning. He asked the police, and the cab offices. Nothing.', { do: 'loisel walk 80 > loisel walk 30', at: 'town', loisel: '46 sad think in-left' }],
                    ['loisel: Write to your friend. Say that the clasp broke and we are having it mended.', { at: 'poor', loisel: '60 scared left', matilda: '34 cry write' }],
                    ['In a shop they found one just like it. The price was 36,000 francs.', { do: 'loisel look', at: 'shop', loisel: '28 scared', matilda: '16 sad', things: [['necklace', 50, 0, 1.3, 'pop']] }],
                    ['He gave everything his father had left him, and borrowed the rest.', { do: 'loisel hold money', loisel: '34 sad hold', things: [['necklace', 50, 0, 1.3], ['money', 70, 0, 1.2, 'pop']] }]
                ] },
                ask: ['What should they have done?', ['Run away', 'Told Mme Forestier the truth', 'Blamed the cab driver', 'Bought a cheap one'], 1, 'What would her friend have said?', 'She would have told them it was false. One honest sentence would have saved them.']
            },
            {
                title: 'Ten hard years',
                say: ['They live in an attic and work day and night. Matilda grows **old and rough**.'],
                see: { kind: 'toon', shots: [
                    ['Now Matilda learned what being poor really means.', { at: 'poor', worn: '34 sad work' }],
                    ['She washed the dishes, the clothes and the floors, and carried water up the stairs.', { at: 'kitchen', worn: '40 sad work', things: [['drop', 60, 0, 0.8, 'pop']] }],
                    ['He worked at night, copying pages for a few coins.', { do: 'loisel write', at: 'poor', sky: 'late', loisel: '56 sleepy write', things: [['clock', 26, 0, 1, 'pop']] }],
                    ['It went on for ten years. At last, everything was paid.', { do: 'loisel hold coins', loisel: '62 happy', worn: '36 happy in-left', things: [['coins', 50, 0, 0.9, 'pop']] }],
                    ['She looked old now. But sometimes she sat by the window, and thought of that one evening.', { do: 'worn sit', at: 'poor', worn: '38 sad think' }]
                ] },
                ask: ['How did the debt change Matilda?', ['She became famous', 'She became lazy', 'She stayed the same', 'She lost her beauty but learned to work hard'], 3, 'Compare her with the woman at the ball.', 'She became strong and rough. She paid the debt bravely, but it cost her youth.']
            },
            {
                title: 'The truth',
                say: ['Matilda tells her friend everything. And then she hears that the necklace was **false**.'],
                see: { kind: 'toon', shots: [
                    ['One Sunday, she saw a woman in the park, still young and pretty. It was Madame Forestier.', { at: 'garden', worn: '30 shock in-left', jeanne: '68 happy in-right left' }],
                    ['worn: Good morning, Jeanne.', { worn: '34 happy wave' }],
                    ['jeanne: I\'m sorry, I don\'t know you. Oh! Poor Matilda, how you have changed!', { jeanne: '64 shock left' }],
                    ['worn: I lost your necklace. We bought another, and it took us ten years to pay for it.', { worn: '36 happy hips' }],
                    ['She smiled. She was proud of it.', { worn: '36 love' }],
                    ['jeanne: Oh, my poor Matilda! Mine was false. It was worth five hundred francs at most!', { jeanne: '58 cry hug left', worn: '38 shock', things: [['necklace', 82, 0, 1.1, 'pop']] }]
                ] },
                ask: ['Why is the ending ironic?', ['Ten years were given for a necklace that was nearly worthless', 'The necklace was found', 'Matilda became rich', 'Jeanne was poor'], 0, 'Compare what they paid with what it was worth.', 'They paid 36,000 francs for something worth 500, because they hid the truth.']
            }
        ],
        recap: [
            'Matilda is never content. That is her **vanity**.',
            'She borrows a necklace from **Mme Forestier** and loses it.',
            'They pay **36,000 francs** and suffer for **ten years**.',
            'The necklace was **false**, worth at most 500 francs.',
            'The lesson: be **content**, and be **honest**.'
        ]
    }
});
