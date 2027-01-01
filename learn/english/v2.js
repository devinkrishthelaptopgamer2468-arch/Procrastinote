// The later poems of First Flight. The poems themselves are in the textbook; this explains them
LearnAdd('english', {
    id: 'v6',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Robin Klein**. A parent keeps telling **Amanda** what to do. She escapes into **daydreams**.' },
        { table: [['She imagines she is', 'Because she wants'], ['A mermaid', 'To drift alone in a calm green sea'], ['An orphan', 'To walk barefoot, with silence and freedom'], ['Rapunzel', 'To live in a quiet tower, and never let anyone up']] },
        { point: 'At the end she is told not to **sulk**, or people will think she is being **nagged**. And she is!' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Repetition', '"Amanda!" and "Don\'t"'], ['Metaphor', '"The silence is golden"'], ['Allusion', 'Rapunzel, from the fairy tale'], ['Alliteration', '"Stop that slouching and sit up straight"']] },
        { remember: 'The stanzas in brackets are Amanda\'s own thoughts. The others are the parent speaking.' },
        { trap: 'She isn\'t really an orphan. She only wishes for freedom.' }
    ],
    cards: [
        ['Poet of Amanda!', 'Robin Klein'],
        ['Languid', 'Relaxed and slow'],
        ['Stanzas in brackets', 'Amanda\'s daydreams'],
        ['Why Amanda wants to be Rapunzel', 'To be alone in a calm tower'],
        ['Nag', 'To keep complaining and telling someone what to do']
    ],
    questions: [
        ['What does Amanda want most?', ['Freedom', 'Chocolate', 'New shoes', 'Long hair'], 0, 'All her daydreams are about being alone and free.'],
        ['Why are some stanzas in brackets?', ['They are mistakes', 'They are her private thoughts', 'They are sung', 'Her teacher speaks them'], 1, 'The parent can\'t hear them.'],
        ['Why is Amanda told not to eat chocolate?', ['It is costly', 'It is late', 'Because of her acne', 'It isn\'t hers'], 2, 'She is reminded of her pimples.'],
        ['What will Amanda never do as Rapunzel?', ['Sing', 'Sleep', 'Read', 'Let down her hair'], 3, 'So nobody can climb up and disturb her.'],
        ['The tone of the parent is', ['scolding', 'loving', 'sleepy', 'proud'], 0, 'Every line is an order or a complaint.']
    ],
    written: [
        [3, 'Why does Amanda imagine herself as a mermaid, an orphan and Rapunzel?', ['She is tired of constant instructions', 'In each dream she is alone and calm', 'They show her longing for freedom']],
        [3, 'What message does the poem have for parents?', ['Children need love and space', 'Too many orders make a child unhappy', 'Listen to the child, and don\'t only correct them']]
    ],
    lesson: {
        cast: {
            amanda: { like: 'girl', skin: '#F2C9A0', hair: '#C98E3E', style: 'long', small: 0, size: 0.88 }, mum: { like: 'eurow', apron: '#fff', style: 'bun', bindi: 0, top: '#B07BE0', dress: '#B07BE0' },
            mermaid: { like: 'girl', skin: '#F2C9A0', hair: '#C98E3E', style: 'long', top: '#3DB88B', dress: '#3DB88B', small: 0, size: 0.88 }, rap: { like: 'queen', hair: '#FFD23F' }
        },
        cover: { at: 'bedroom', amanda: '34 sad think', mum: '66 angry point left' },
        steps: [
            {
                title: 'Don\'t, don\'t, don\'t!',
                say: ['Amanda hears orders all day. In her mind, she swims away as a **mermaid**.'],
                see: { kind: 'toon', shots: [
                    ['mum: Don\'t bite your nails, Amanda! Sit up straight!', { at: 'room', mum: '64 angry point left', amanda: '34 sad sit' }],
                    ['Amanda says nothing. But in her head, she is far away.', { amanda: '34 think plain sit' }],
                    ['mermaid: I\'m a mermaid in a calm green sea. There is nobody here but me.', { at: 'sea', mermaid: '46 love y=-20' }],
                    ['mum: Have you done your homework? Have you tidied your room?', { at: 'bedroom', mum: '64 angry hips left', amanda: '34 sad' }],
                    ['amanda: I\'m an orphan, walking barefoot in the soft dust. How quiet it is!', { at: 'village', amanda: '44 love' }]
                ] },
                ask: ['What do the mermaid and the orphan have in common?', ['They are rich', 'They are alone and free', 'They are sad', 'They live in the sea'], 1, 'Who gives them orders?', 'Nobody tells them what to do. That is what Amanda longs for.']
            },
            {
                title: 'A tower with no visitors',
                say: ['Next she is **Rapunzel**, safe in a tower. The parent never notices why she is **sad**.'],
                see: { kind: 'toon', shots: [
                    ['mum: Don\'t eat that chocolate! Look at me when I\'m speaking to you!', { at: 'room', mum: '64 angry point left', amanda: '34 sad left' }],
                    ['rap: I\'m Rapunzel, in a quiet tower. And I\'ll never let down my hair!', { at: 'palace', rap: '46 love' }],
                    ['Why not? Because then somebody would climb up, and disturb her.', { rap: '46 sly' }],
                    ['mum: Stop sulking! Anyone would think that I nagged at you!', { at: 'room', mum: '64 angry hips left', amanda: '34 cry' }],
                    ['And that is the joke. She does nag her, all day long.', { mum: '64 angry up left', amanda: '34 plain think' }]
                ] },
                ask: ['What is ironic in the last lines?', ['Amanda is happy', 'The parent nags, and says she doesn\'t', 'Amanda has short hair', 'There is no chocolate'], 1, 'What has the parent done in every stanza?', 'She worries what others will think, but doesn\'t see that it is true.']
            }
        ],
        recap: ['Poet: **Robin Klein**.', 'Mermaid, orphan, Rapunzel: three dreams of **freedom**.', 'Brackets show **Amanda\'s thoughts**.', 'Message: children need **space and love**, not only orders.']
    }
});

LearnAdd('english', {
    id: 'v7',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Adrienne Rich**. The trees kept in a house **break free** at night and go back to the empty forest.' },
        { point: 'Without trees there is no place for **birds**, **insects** or the **sun\'s shade**.' },
        { point: 'The roots work to leave the cracks in the floor, and the leaves push towards the glass. By morning the forest will be full again.' },
        { point: 'The poet writes long letters, but hardly **mentions** the trees leaving.' },
        { heading: 'What it can mean' },
        { point: '**Nature** can\'t be kept indoors as decoration. It belongs outside.' },
        { point: 'The trees can also stand for **women** who break out of the limits put on them.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Simile', 'Boughs like patients leaving hospital, the moon like a broken mirror'], ['Personification', 'Trees move, strain and stumble. The sun has feet'], ['Free verse', 'No fixed rhyme']] },
        { remember: 'The trees move from the house to the forest, not the other way.' }
    ],
    cards: [
        ['Poet of The Trees', 'Adrienne Rich'],
        ['Disengage', 'To set free, to separate'],
        ['Bough', 'A large branch'],
        ['The boughs are compared to', 'Patients just let out of hospital'],
        ['The broken moon is compared to', 'A broken mirror'],
        ['What the trees may stand for', 'Nature, or women, breaking free']
    ],
    questions: [
        ['Where are the trees at the beginning?', ['Inside the house', 'In the forest', 'In a park', 'On a hill'], 0, 'They are moving out into the forest.'],
        ['What can\'t happen in a forest without trees?', ['Rain can\'t fall', 'Birds can\'t sit', 'Wind can\'t blow', 'The moon can\'t rise'], 1, 'Insects can\'t hide either.'],
        ['What do the roots do all night?', ['They sleep', 'They drink', 'They try to free themselves from the floor', 'They grow flowers'], 2, 'They are stuck in the cracks of the veranda.'],
        ['The moon at the end is like', ['a coin', 'a lamp', 'a boat', 'a broken mirror'], 3, 'The branches seem to cut it into pieces.'],
        ['What does the poet leave out of her letters?', ['That the trees are leaving', 'Her name', 'The weather', 'Her address'], 0, 'She hardly mentions it, though it is so important.']
    ],
    written: [
        [3, 'Why is the forest called empty in The Trees?', ['The trees had been taken away', 'Birds and insects had no home', 'The sun had no shade to rest in']],
        [3, 'What do the trees in the poem stand for?', ['Nature that humans have locked up', 'Women who want to be free', 'Both break out and find their true place']]
    ],
    lesson: {
        cast: { poet: { like: 'eurow', apron: '', top: '#59616F', dress: '#59616F', hair: '#4A2F22', style: 'short', bindi: 0 }, bird1: { kind: 'bird', top: '#5B8DEF', low: '#3D6FE5', size: 0.8 } },
        cover: { at: 'forest', sky: 'dark', poet: '30 shock', things: [['plant', 62, 0, 1.4], ['moon', 84, -240, 0.8]] },
        steps: [
            {
                title: 'Trees in the house',
                say: ['The forest is **empty**, because the trees are inside, like decoration. They want to go **home**.'],
                see: { kind: 'toon', shots: [
                    ['Outside, there is a forest with no trees. A bird has nowhere to sit.', { do: '-', at: 'desert', bird1: '50 sad' }],
                    ['The trees are inside a house. They are only decoration.', { at: 'room', poet: '24 plain sit', things: [['plant', 46, 0, 1.2], ['plant', 62, 0, 1.5], ['plant', 80, 0, 1.2]] }],
                    ['All night, their roots pull free from the cracks in the floor.', { do: 'plant grow', sky: 'dark', things: [['plant', 46, 0, 1.2, 'shake'], ['plant', 62, 0, 1.5, 'shake'], ['plant', 80, 0, 1.2, 'shake']] }],
                    ['The branches are stiff, like patients who have just left the hospital.', { do: 'plant shake', at: 'hospital', things: [['plant', 40, 0, 1.4, 'shake'], ['plant', 56, 0, 1.3, 'shake']] }]
                ] },
                ask: ['Why are the branches like patients?', ['They are weak and stiff after being shut in', 'They are clean', 'They are white', 'They are asleep'], 0, 'How do you walk after many days in bed?', 'They have been cramped inside for so long that they move slowly and half dazed.']
            },
            {
                title: 'The glass breaks',
                say: ['The trees **break out** into the night. The poet writes letters, and hardly mentions it.'],
                see: { kind: 'toon', shots: [
                    ['The poet sits writing long letters.', { do: '-', at: 'room', sky: 'late', poet: '30 plain write', things: [['letter', 46, 0, 0.9], ['plant', 74, 0, 1.4, 'shake']] }],
                    ['She hardly says a word about what is happening.', { poet: '30 think plain' }],
                    ['Crash! The glass breaks, and the trees stumble out into the night.', { do: 'plant go', poet: '30 shock up', things: [['plant', 60, 0, 1.4, 'shake'], ['bolt', 84, -20, 1, 'pop']] }],
                    ['Behind their branches, the moon looks like a broken mirror.', { at: 'forest', sky: 'dark', things: [['moon', 66, -230, 1]] }],
                    ['By morning, the forest is full again. The bird has a home.', { at: 'forest', sky: '', things: [], bird1: '50 love y=-130' }]
                ] },
                ask: ['What is the main idea of the poem?', ['Trees are dangerous', 'Houses need more windows', 'Letters are boring', 'Nature must be free'], 3, 'Where do the trees really belong?', 'Nature can\'t be locked up. Many readers also see women breaking free.']
            }
        ],
        recap: ['Poet: **Adrienne Rich**. **Free verse**.', 'The trees leave the **house** for the **forest**.', 'Similes: **patients** and a **broken mirror**.', 'Meaning: **nature**, or women, breaking free.']
    }
});

LearnAdd('english', {
    id: 'v8',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Carl Sandburg**. A tiny poem of six lines that compares **fog** to a **cat**.' },
        { point: 'The fog comes **silently**, sits quietly looking over the **harbour and city**, and then **moves on**.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Metaphor', 'The fog is a cat with "little cat feet"'], ['Personification', 'The fog sits and looks'], ['Free verse', 'No rhyme']] },
        { remember: 'Three things are like a cat: silent feet, sitting on its haunches, and leaving when it likes.' },
        { trap: 'The poet never says "like a cat", so it is a metaphor, not a simile.' }
    ],
    cards: [
        ['Poet of Fog', 'Carl Sandburg'],
        ['The fog is compared to', 'A cat'],
        ['Haunches', 'The back part an animal sits on, with its legs folded'],
        ['Main device in Fog', 'Metaphor']
    ],
    questions: [
        ['What is the fog compared to?', ['A cat', 'A ghost', 'A cloud', 'A blanket'], 0, 'It has little cat feet.'],
        ['How does the fog come?', ['With thunder', 'Silently', 'With rain', 'Quickly'], 1, 'Like a cat on soft paws.'],
        ['What does the fog look over?', ['A forest', 'A village', 'The harbour and the city', 'The sea only'], 2, 'It covers both of them.'],
        ['What does the fog do at the end?', ['It turns to rain', 'It stays', 'It freezes', 'It moves on'], 3, 'A cat also leaves when it wants to.'],
        ['Which device is used through the whole poem?', ['Metaphor', 'Rhyme', 'Irony', 'Oxymoron'], 0, 'The fog is spoken of as a cat, without the word "like".']
    ],
    written: [
        [3, 'How is the fog like a cat?', ['It comes silently, like a cat on soft paws', 'It sits quietly and looks around', 'It leaves suddenly, when it wants to']]
    ],
    lesson: {
        cast: { cat: { kind: 'beast', top: '#DDE3EC', low: '#B4BECB', ears: 'point', size: 1.3 }, euro: { skin: '#F2C9A0' } },
        cover: { at: 'harbour', sky: 'fog', cat: '46 plain' },
        steps: [
            {
                title: 'On little cat feet',
                say: ['The fog comes like a **cat**: silent, soft, and gone when it wants.'],
                see: { kind: 'toon', shots: [
                    ['It is early morning in the harbour. Everything is quiet.', { at: 'harbour', euro: '20 plain' }],
                    ['Then the fog comes in. You can\'t hear it at all.', { sky: 'fog' }],
                    ['The poet thinks: it walks like a cat, on soft little feet.', { cat: '56 plain in-right left' }],
                    ['It sits down, and looks quietly over the harbour and the city.', { cat: '56 happy left' }],
                    ['And then, whenever it likes, it gets up and moves on.', { cat: '-20 plain left', sky: '', euro: '20 happy wave' }]
                ] },
                ask: ['Is it a simile or a metaphor?', ['A simile, because it says "like"', 'A metaphor, because the fog simply is the cat', 'Neither', 'A rhyme'], 1, 'Does the poet use "like" or "as"?', 'He never says "like". He writes about the fog as if it was a cat.']
            }
        ],
        recap: ['Poet: **Carl Sandburg**. **Free verse**.', 'The fog **is a cat**: a metaphor.', 'It comes silently, **sits and looks**, and moves on.']
    }
});

LearnAdd('english', {
    id: 'v9',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Ogden Nash**. A funny **ballad** (a poem that tells a story).' },
        { table: [['Who', 'What'], ['Belinda', 'A girl in a little white house'], ['Ink', 'A black kitten'], ['Blink', 'A grey mouse'], ['Mustard', 'A yellow dog'], ['Custard', 'A dragon who always cries for a nice safe cage']] },
        { point: 'All of them boast that they are brave, and **laugh at Custard**.' },
        { point: 'A **pirate** climbs in with two pistols. The brave ones hide. **Custard** fights him and **eats him up**!' },
        { point: 'They thank him. Then they boast again, and Custard says that everyone is **braver** than he is.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Rhyme scheme', 'AABB'], ['Simile', '"Mouth like a fireplace"'], ['Made-up spelling', '"Realio, trulio", "winda"'], ['Onomatopoeia', '"Clatter", "clank"']] },
        { remember: 'Real courage shows in danger, not in big words.' },
        { trap: 'At the end nothing has changed. The others boast, and Custard still wants his cage.' }
    ],
    cards: [
        ['Poet of The Tale of Custard the Dragon', 'Ogden Nash'],
        ['Ballad', 'A poem that tells a story'],
        ['Custard', 'The dragon everyone calls a coward'],
        ['Ink, Blink and Mustard', 'The kitten, the mouse and the dog'],
        ['What happened to the pirate', 'Custard ate him up'],
        ['Rhyme scheme of Custard the Dragon', 'AABB']
    ],
    questions: [
        ['What does Custard always cry for?', ['A nice safe cage', 'Food', 'Belinda', 'A friend'], 0, 'So the others call him a coward.'],
        ['Who is Blink?', ['The kitten', 'The mouse', 'The dog', 'The dragon'], 1, 'The kitten is Ink, and the dog is Mustard.'],
        ['What did Mustard do when the pirate came?', ['He bit him', 'He barked all night', 'He ran away with a yelp', 'He helped Custard'], 2, 'The mouse and the kitten hid too.'],
        ['What did Custard do?', ['He hid', 'He cried', 'He called for help', 'He ate the pirate'], 3, 'The bullets missed him.'],
        ['What is the message?', ['Real courage shows in danger', 'Dragons are bad', 'Keep a cage at home', 'Pirates are funny'], 0, 'Those who boast most may run first.']
    ],
    written: [
        [3, 'How does Custard prove that he is brave?', ['A pirate enters with two pistols', 'All the others hide or run', 'Custard fights him and eats him']],
        [3, 'Why is the ending of the poem funny?', ['The others boast that they could have done better', 'Custard agrees that they are braver', 'Everything goes back to how it was']]
    ],
    lesson: {
        cast: {
            belinda: { like: 'girl', skin: '#F2C9A0', hair: '#C98E3E', top: '#5B8DEF', dress: '#5B8DEF' },
            ink: { kind: 'beast', top: '#2B2430', low: '#1C1C25', ears: 'point', size: 0.55 }, blink: { kind: 'beast', top: '#A9B0BD', low: '#7E8696', ears: 'round', size: 0.4 }, mustard: { kind: 'beast', top: '#FFD23F', low: '#D9A82E', size: 0.75 },
            custard: { kind: 'beast', top: '#7CC576', low: '#4E9A4A', ears: 'none', horns: 1, spikes: 1, wings: 1, tail: 'thick', size: 1.3 },
            pirate: { like: 'man', skin: '#E9B98C', hat: 'bicorne', beard: '#1F2130', hair: '#1F2130', top: '#D9483B', low: '#39425A', hold: 'gun', size: 1.1 }
        },
        cover: { at: 'room', custard: '58 happy left', belinda: '30 love' },
        steps: [
            {
                title: 'The cowardly dragon',
                say: ['Belinda lives with a kitten, a mouse, a dog and a **dragon**. They laugh at Custard, because he wants a safe **cage**.'],
                see: { kind: 'toon', shots: [
                    ['Belinda lived in a little white house, with some unusual pets.', { at: 'room', belinda: '18 happy', ink: '34 happy', blink: '45 happy', mustard: '58 happy' }],
                    ['And a real dragon, called Custard! He had big teeth, spikes, and a mouth like a fireplace.', { custard: '82 happy in-right left' }],
                    ['belinda: I\'m as brave as a barrel full of bears!', { belinda: '18 happy hips' }],
                    ['The kitten and the mouse said they chased lions down the stairs.', { ink: '34 sly', blink: '45 sly' }],
                    ['custard: I\'d like a nice safe cage, please.', { custard: '82 cry left' }],
                    ['They laughed until the house shook.', { do: 'belinda laugh, ink jump, blink jump, mustard jump', belinda: '18 love dance', ink: '34 love dance', blink: '45 love dance', mustard: '58 love dance' }]
                ] },
                ask: ['Why did everyone laugh at Custard?', ['He was small', 'He wanted a safe cage', 'He couldn\'t fly', 'He was green'], 1, 'What did he cry for?', 'A dragon who is afraid seemed very funny to them.']
            },
            {
                title: 'The pirate at the window',
                say: ['A **pirate** breaks in. The boasters run away. **Custard** jumps on him and swallows him.'],
                see: { kind: 'toon', shots: [
                    ['Suddenly, they heard a nasty noise. A pirate was climbing in through the window!', { at: 'room', sky: 'late', pirate: '20 angry y=-70', belinda: '50 scared up left', mustard: '66 scared left', ink: '78 scared left' }],
                    ['belinda: Help! Help!', { belinda: '54 scared up left' }],
                    ['Mustard ran away with a yelp. The kitten and the mouse hid.', { mustard: '112 scared run right', ink: '112 scared run right', pirate: '24 angry point' }],
                    ['But up jumped Custard, snorting like an engine!', { custard: '56 angry in-right left', belinda: '86 shock left' }],
                    ['The pirate fired twice, and missed.', { do: 'pirate reach, bolt go', pirate: '24 scared up', custard: '48 angry left', things: [['bolt', 36, -90, 0.7, 'pop']] }],
                    ['Gulp! Custard ate him up, every bit.', { do: 'custard jump', pirate: 'off', custard: '34 love left', things: [['heart', 60, 0, 0.9, 'pop']], belinda: '80 love up left' }]
                ] },
                ask: ['Who was truly brave?', ['Mustard', 'Belinda', 'Custard', 'The pirate'], 2, 'Who did something when danger came?', 'The one they called a coward saved them all.']
            },
            {
                title: 'Back to boasting',
                say: ['Soon the others **boast** again. And Custard kindly agrees that they are braver.'],
                see: { kind: 'toon', shots: [
                    ['Belinda hugged him, and the others danced around him.', { at: 'room', sky: 'party', custard: '60 love left', belinda: '44 love hug', ink: '26 love dance', mustard: '80 love dance left' }],
                    ['mustard: I would have been twice as brave, but I was a little nervous.', { sky: '', mustard: '80 sly left' }],
                    ['ink: And I, three times as brave!', { ink: '26 sly' }],
                    ['custard: I quite agree. Everybody is braver than me.', { custard: '60 happy left' }],
                    ['And he still cries for a nice safe cage.', { custard: '60 cry left' }]
                ] },
                ask: ['What does Custard\'s answer show?', ['He is modest', 'He is angry', 'He forgot everything', 'He is lying to win a prize'], 0, 'Does he boast after saving them?', 'He saved them, and still doesn\'t think he is special.']
            }
        ],
        recap: ['Poet: **Ogden Nash**. A **ballad**, rhyme **AABB**.', 'Ink, Blink, Mustard and Belinda only **boast**.', '**Custard** eats the pirate.', 'Real courage shows in **danger**, not in words.']
    }
});

LearnAdd('english', {
    id: 'v10',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **W.B. Yeats**. A conversation about **looks and true love**.' },
        { point: 'A speaker tells **Anne** that no young man will love her **for herself alone**, only for her beautiful **yellow hair**.' },
        { point: 'Anne answers that she can **dye** it brown, black or carrot. Then somebody may love her for herself.' },
        { point: 'The speaker says an old religious man found a text to prove that **only God** can love her for herself alone.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Rhyme scheme', 'ABCBDB'], ['Metaphor', 'Her hair as "honey-coloured ramparts"'], ['Repetition', '"Yellow hair", "yourself alone"']] },
        { remember: 'Humans look at the outside. God looks at the soul.' },
        { trap: 'Anne doesn\'t want to look ugly. She wants to be loved for who she is.' }
    ],
    cards: [
        ['Poet of For Anne Gregory', 'W.B. Yeats'],
        ['Ramparts', 'High walls around a fort. Here, the hair around her ears'],
        ['What Anne can do', 'Dye her hair brown, black or carrot'],
        ['Who can love her for herself alone', 'Only God, says the old religious man'],
        ['Theme of For Anne Gregory', 'Inner beauty matters more than looks']
    ],
    questions: [
        ['What do young men love about Anne?', ['Her yellow hair', 'Her voice', 'Her money', 'Her jokes'], 0, 'The speaker says they don\'t love her for herself.'],
        ['What does Anne offer to do?', ['Cut her hair', 'Dye her hair', 'Wear a hat', 'Go away'], 1, 'Brown, black or carrot.'],
        ['What are the ramparts in the poem?', ['Walls of a fort', 'Mountains', 'Her hair', 'Her friends'], 2, 'It is a metaphor for the hair around her ears.'],
        ['Who can love Anne for herself alone?', ['Her mother', 'An old man', 'A poet', 'God'], 3, 'That is what the old religious man says he found.'],
        ['The poem says that people usually', ['judge by looks', 'love everyone', 'dislike yellow', 'are religious'], 0, 'They see the outside first.']
    ],
    written: [
        [3, 'What does Anne want, and what does she say she will do?', ['She wants to be loved for herself', 'She says she can dye her hair', 'Then looks wouldn\'t matter']],
        [3, 'What is the message of For Anne Gregory?', ['People are attracted by looks', 'True love sees the person inside', 'Only God loves us without looking at the outside']]
    ],
    lesson: {
        cast: { anne: { like: 'eurow', apron: '', hair: '#FFD23F', style: 'long', top: '#3DB88B', dress: '#3DB88B', bindi: 0 }, dyed: { like: 'eurow', apron: '', hair: '#E5694D', style: 'long', top: '#3DB88B', dress: '#3DB88B', bindi: 0 }, poet: { like: 'man', skin: '#F2C9A0', hair: '#8D94A3', glasses: 1, top: '#39425A', low: '#39425A' }, lad: { like: 'euro' }, oldman: { like: 'priest', skin: '#F2C9A0' } },
        cover: { at: 'garden', anne: '40 happy', lad: '66 love left' },
        steps: [
            {
                title: 'Only for your hair',
                say: ['A friend tells **Anne** that young men love her **yellow hair**, not her. She says she can **dye** it.'],
                see: { kind: 'toon', shots: [
                    ['Anne had wonderful yellow hair, the colour of honey.', { at: 'garden', anne: '40 happy' }],
                    ['lad: Oh! How beautiful!', { lad: '72 love in-right up left' }],
                    ['poet: No young man will ever love you for yourself, Anne. Only for your yellow hair.', { lad: 'off', poet: '66 plain in-right left' }],
                    ['anne: Then I\'ll dye it. Brown, or black, or carrot!', { anne: '40 sly hips' }],
                    ['dyed: Now somebody can love me for myself.', { anne: 'off', dyed: '40 happy up' }]
                ] },
                ask: ['Why does Anne say she can dye her hair?', ['She dislikes yellow', 'So that people love her, not her hair', 'It is the fashion', 'Her hair is dirty'], 1, 'What does she want to be loved for?', 'She wants to prove that love shouldn\'t depend on looks.']
            },
            {
                title: 'What the old man found',
                say: ['An old religious man says that **only God** can love a person for herself alone.'],
                see: { kind: 'toon', shots: [
                    ['poet: I heard an old religious man speak last night.', { at: 'temple', poet: '24 plain', oldman: '66 happy left' }],
                    ['oldman: I have found it in a holy text. Only God can love you for yourself alone.', { oldman: '66 happy point left', things: [['book', 48, 0, 1, 'pop']] }],
                    ['People see the outside first. The hair, the face, the clothes.', { at: 'garden', lad: '70 love left', anne: '40 plain', things: [['mirror', 54, 0, 1, 'pop']] }],
                    ['But what really matters is the person inside.', { lad: '70 think plain left', anne: '40 love', things: [['heart', 54, 0, 1.1, 'pop']] }]
                ] },
                ask: ['What does the poem want us to think about?', ['Hair colours', 'Whether we love people or only their looks', 'How to pray', 'Old books'], 1, 'What do we notice first about people?', 'It asks us to look deeper than the outside.']
            }
        ],
        recap: ['Poet: **W.B. Yeats**. Rhyme: **ABCBDB**.', 'Young men love her **yellow hair**, not her.', 'She can **dye** it to be loved for herself.', '**Only God** loves us for ourselves alone.']
    }
});
