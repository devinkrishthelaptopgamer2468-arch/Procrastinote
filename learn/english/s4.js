LearnAdd('english', {
    id: 's4',
    notes: [
        { heading: 'About the story' },
        { point: 'Written by **Victor Canning**. A thief is tricked by a cleverer thief.' },
        { point: 'Theme: **trust and deception**. The title is ironic, because nobody here should be trusted.' },
        { heading: 'What happens' },
        { point: '**Horace Danby**, about 50, makes locks and is respected by all. But he **robs one safe a year** to buy rare books.' },
        { point: 'He studies the house at **Shotover Grange** for two weeks. The family is in London and the servants are at the movies.' },
        { point: 'Flowers give him **hay fever** and he sneezes. A young woman in **red** walks in and acts like the lady of the house.' },
        { point: 'He begs her to let him go. She says yes, if he opens the safe, because she has **forgotten the numbers** and needs her jewels.' },
        { point: 'He takes off his **gloves** to light her cigarette, opens the safe and gives her the jewels.' },
        { point: 'On the third day he is **arrested**. His fingerprints are everywhere. The real wife is **sixty and gray-haired**.' },
        { point: 'Now he is the assistant librarian in the **prison**.' },
        { heading: 'For your exam' },
        { remember: 'His two mistakes: he trusted a stranger, and he took off his gloves.' },
        { trap: 'The young lady wasn\'t the owner\'s wife. She was a thief too.' }
    ],
    cards: [
        ['Horace Danby', 'A lock maker who robs one safe every year'],
        ['Why he steals', 'To buy rare, expensive books'],
        ['Shotover Grange', 'The house he tries to rob'],
        ['Hay fever', 'Sneezing caused by pollen or dust'],
        ['Sherry', 'The small dog in the house'],
        ['The lady in red', 'A thief who pretends to be the owner\'s wife'],
        ['What proved Horace was there', 'His fingerprints, because he took off his gloves'],
        ['Honour among thieves', 'The idea that thieves don\'t cheat each other']
    ],
    questions: [
        ['What was Horace Danby\'s work?', ['Making locks', 'Selling books', 'Gardening', 'Driving'], 0, 'So he knew all about safes.'],
        ['Why did he steal?', ['He was poor', 'To buy rare books', 'For his family', 'To pay a debt'], 1, 'One robbery paid for a year of books.'],
        ['What made him sneeze?', ['Dust on the safe', 'The dog', 'The flowers', 'Cold wind'], 2, 'There was a big bowl of flowers in the room.'],
        ['How did he keep the dog quiet?', ['He gave it meat', 'He tied it up', 'He locked it out', 'He called it by its name'], 3, 'He knew its name was Sherry, and spoke kindly.'],
        ['What did the lady say she wanted from the safe?', ['Her jewels, for a party', 'A letter', 'Money', 'A key'], 0, 'She said she had forgotten the numbers of the lock.'],
        ['Why did he take off his gloves?', ['It was hot', 'To light her cigarette', 'To eat', 'To shake hands'], 1, 'That small act of politeness sent him to prison.'],
        ['How long after the robbery was he arrested?', ['The same evening', 'After a year', 'On the third day', 'After a month'], 2, 'He was just planning another robbery.'],
        ['Who was the real wife?', ['The lady in red', 'The housekeeper', 'His sister', 'A gray-haired woman of sixty'], 3, 'She said his story was nonsense.'],
        ['What makes Horace angry now?', ['Talk of honour among thieves', 'Books', 'Flowers', 'Dogs'], 0, 'Another thief cheated him.'],
        ['What is ironic at the end?', ['He becomes rich', 'He loves books, and now works in the prison library', 'The dog bites him', 'The lady returns'], 1, 'He is among books at last, but in jail.']
    ],
    written: [
        [3, 'Why was Horace Danby good and respectable, but not completely honest?', ['He had a business and paid helpers', 'Everyone thought he was an honest citizen', 'But he robbed a safe every year to buy books']],
        [3, 'How did the young lady make Horace believe she lived in the house?', ['She was calm and friendly with the dog', 'She set the ornaments straight like an owner', 'She spoke of her husband, and threatened to call the police']],
        [3, 'Where did Horace go wrong in his plan?', ['He didn\'t check who the lady was', 'He took off his gloves and left fingerprints', 'His fear of prison made him careless']],
        [6, 'Does a good reason make a wrong act right? Discuss with A Question of Trust.', ['Horace steals only from the rich, for books', 'He thinks he does no harm', 'But stealing is still a crime', 'The lady uses the same excuse of cleverness', 'He is punished for a robbery that gave him nothing', 'Your own view, with a reason']]
    ],
    lesson: {
        cast: {
            horace: { like: 'man', skin: '#F2C9A0', top: '#8FA36B', low: '#59482F', style: 'side', hair: '#8D94A3', glasses: 1, tache: '#8D94A3' },
            lady: { like: 'eurow', top: '#D9354A', dress: '#D9354A', apron: '', hair: '#4A2F22', bindi: 0 },
            wife: { like: 'eurow', top: '#59616F', dress: '#59616F', apron: '', hair: '#C8CEDA', style: 'bun', glasses: 1, bindi: 0 },
            sherry: { kind: 'beast', size: 0.7, collar: '#E5484D' },
            cop: { like: 'police', skin: '#F2C9A0', top: '#27305A', low: '#27305A' }
        },
        cover: { at: 'room', horace: '32 shock', lady: '68 sly left', things: [['safe', 50, 0, 1]] },
        steps: [
            {
                title: 'The respectable thief',
                say: ['Horace Danby makes locks and loves rare books. So he robs **one safe every year**.'],
                see: { kind: 'toon', shots: [
                    ['Everyone thought Horace Danby was a good, honest man. He made locks.', { at: 'shop', horace: '40 happy in-left' }],
                    ['He loved rare books. But rare books cost a lot of money.', { do: 'horace read book', horace: '34 love', things: [['book', 58, 0, 1.4, 'pop']] }],
                    ['So once a year, very carefully, he robbed a safe.', { do: 'horace reach', horace: '34 sly', things: [['book', 58, 0, 1.4], ['safe', 78, 0, 1.1, 'pop']] }],
                    ['This year he chose a house called Shotover Grange. He watched it for two weeks.', { at: 'garden', horace: '26 sly think in-left' }],
                    ['The family was in London, and the servants had gone to the movies. It was perfect.', { horace: '36 happy' }]
                ] },
                ask: ['What did Horace do with the stolen money?', ['He bought rare books', 'He gave it to the poor', 'He bought a big house', 'He saved it'], 0, 'What did he love most?', 'He stole just enough each year to buy the books he wanted.']
            },
            {
                title: 'A sneeze too many',
                say: ['Horace gets in easily, but the flowers make him **sneeze**. Someone hears him.'],
                see: { kind: 'toon', shots: [
                    ['He put on gloves, so he wouldn\'t leave fingerprints, and went in.', { do: 'horace walk 42', at: 'kitchen', horace: '26 sly in-left', sherry: '56 happy left' }],
                    ['horace: Good dog, Sherry.', { horace: '32 happy point' }],
                    ['He had even learned the dog\'s name. He thought of everything.', { sherry: '56 love left' }],
                    ['The safe was behind a painting. But near it stood a big bowl of flowers.', { at: 'room', horace: '40 plain in-left', things: [['safe', 60, 0, 1], ['plant', 78, 0, 1.1]] }],
                    ['horace: A... a... atchoo!', { horace: '40 shock up' }],
                    ['lady: What is it? A cold, or hay fever?', { lady: '16 sly in-left', horace: '44 shock left' }]
                ] },
                ask: ['What gave Horace away?', ['The dog barked', 'He broke a window', 'His sneezing', 'The alarm rang'], 2, 'What did the flowers do to him?', 'He had hay fever. The lady said she heard him from the top of the house.']
            },
            {
                title: 'The lady in red',
                say: ['A calm young lady acts as if she **owns the house**. Horace, afraid of prison, begs her to let him go.'],
                see: { kind: 'toon', shots: [
                    ['She was young and pretty, dressed in red. She patted the dog and straightened the ornaments.', { do: 'lady kneel', at: 'room', lady: '28 happy', sherry: '14 happy', horace: '66 scared left', things: [['safe', 82, 0, 1]] }],
                    ['horace: I didn\'t expect to meet one of the family.', { horace: '66 scared left' }],
                    ['lady: If you run, I\'ll telephone the police at once.', { lady: '34 angry point', things: [['safe', 82, 0, 1], ['telephone', 48, 0, 1, 'pop']] }],
                    ['horace: Please let me go! I hate the thought of prison. I\'ll never do it again.', { horace: '62 cry pray left' }],
                    ['lady: All right. But only if you do something for me.', { lady: '34 sly', things: [['safe', 82, 0, 1]] }]
                ] },
                ask: ['Why did Horace believe she was the owner?', ['She showed a paper', 'She behaved so calmly, as if it was her home', 'He knew her', 'She had a key'], 1, 'How did she act with the dog and the ornaments?', 'She behaved exactly like someone at home. Horace never asked for proof.']
            },
            {
                title: 'Gloves off',
                say: ['She says she has **forgotten the numbers** of the safe. Horace takes off his gloves and opens it for her.'],
                see: { kind: 'toon', shots: [
                    ['lady: My jewels are in that safe, and I need them for a party tonight.', { at: 'room', lady: '26 sad', horace: '56 plain left', things: [['safe', 78, 0, 1]] }],
                    ['lady: But I\'ve forgotten the numbers!', { lady: '26 cry' }],
                    ['horace: Leave it to me. You\'ll have them in an hour.', { horace: '56 happy point' }],
                    ['He had taken off his gloves to light her cigarette. He never put them back on.', { horace: '66 happy work', things: [['safe', 78, 0, 1], ['hands', 48, -10, 0.8, 'pop']] }],
                    ['He gave her all the jewels, and went away happy.', { do: 'horace give necklace lady > horace leave', horace: '60 love left', lady: '30 sly hold', things: [['necklace', 45, -30, 1, 'pop'], ['safe', 78, 0, 1]] }]
                ] },
                ask: ['What was Horace\'s big mistake?', ['He forgot his tools', 'He broke the safe', 'He came at night', 'He worked without gloves'], 3, 'What do bare hands leave behind?', 'He left fingerprints all over the room. He had always been careful before.']
            },
            {
                title: 'No honour among thieves',
                say: ['Horace is arrested. The real wife is **sixty**. The lady in red was a **thief too**.'],
                see: { kind: 'toon', shots: [
                    ['Two days later, a policeman came to his door.', { do: 'cop knock', at: 'shop', horace: '34 shock', cop: '66 angry in-right point left' }],
                    ['cop: Your fingerprints are all over the room at Shotover Grange!', { cop: '62 angry point left' }],
                    ['horace: But the owner\'s wife asked me to open the safe!', { horace: '34 scared up' }],
                    ['wife: What nonsense! I am the owner\'s wife.', { wife: '82 angry in-right hips left', horace: '34 shock' }],
                    ['She was sixty, with gray hair. The lady in red had been a thief, just like him.', { do: 'lady hold necklace', at: 'garden', lady: '50 sly in-left hold', things: [['necklace', 66, 0, 1.1, 'pop']] }],
                    ['Now Horace helps in the prison library. Don\'t talk to him about honour among thieves!', { do: 'horace hold book', at: 'prison', horace: '46 angry hips', things: [['book', 66, 0, 1.2]] }]
                ] },
                ask: ['Why is the title ironic?', ['Nobody in the story can be trusted', 'Horace trusts nobody', 'The police lie', 'The dog is false'], 0, 'Who deceives whom?', 'A thief trusts another thief, and gets caught for her crime.']
            }
        ],
        recap: [
            'Horace steals once a year to buy **rare books**.',
            'His **sneezing** gives him away.',
            'The **lady in red** pretends to own the house.',
            'He opens the safe **without gloves**.',
            'He goes to prison for **her** robbery.'
        ]
    }
});
