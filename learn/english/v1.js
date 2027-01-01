// Poems from the first three chapters of First Flight. The poems themselves are in the textbook; this explains them
LearnAdd('english', {
    id: 'v1',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Robert Frost**. Two short stanzas, one sentence.' },
        { point: 'A crow shakes snow from a **hemlock tree** onto the sad poet. The small moment **changes his mood** and saves part of his day.' },
        { heading: 'What it means' },
        { point: 'A crow and a hemlock (a poisonous tree) usually stand for **sadness**. Here they bring **joy**.' },
        { point: '**Little things in nature** can heal a bad mood.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Rhyme scheme', 'ABAB CDCD'], ['Symbolism', 'Crow, hemlock and snow'], ['Alliteration', '"saved some"'], ['Enjambment', 'The one sentence runs over all the lines']] },
        { remember: '"Rued" means regretted. He was sorry about the day until the snow fell.' },
        { trap: 'The dust isn\'t dirt. It is fine, powdery snow.' }
    ],
    cards: [
        ['Poet of Dust of Snow', 'Robert Frost'],
        ['Rued', 'Regretted, felt sorry about'],
        ['Hemlock', 'A poisonous tree, a sign of sadness'],
        ['Rhyme scheme of Dust of Snow', 'ABAB CDCD'],
        ['Message of Dust of Snow', 'A small moment in nature can change a bad day']
    ],
    questions: [
        ['What fell on the poet?', ['Fine snow', 'Rain', 'Leaves', 'Sand'], 0, 'A crow shook it down from the tree.'],
        ['How did the poet feel before this?', ['Excited', 'Sad and full of regret', 'Sleepy', 'Proud'], 1, 'He had rued the day.'],
        ['Why did Frost choose a crow and a hemlock?', ['They are beautiful', 'They rhyme', 'They usually stand for sadness, but here they bring joy', 'They are found in India'], 2, 'Even unlucky-looking things can do good.'],
        ['The rhyme scheme is', ['AABB', 'ABBA', 'AABA', 'ABAB'], 3, 'In each stanza, lines 1 and 3 rhyme, and so do lines 2 and 4.'],
        ['What was saved?', ['A part of the day', 'The crow', 'The tree', 'The snow'], 0, 'The rest of his day wasn\'t wasted in sadness.']
    ],
    written: [
        [3, 'How does a dust of snow change the poet\'s mood?', ['He was sad and regretting the day', 'The cool, soft snow fell on him suddenly', 'It made him feel fresh and saved the rest of his day']],
        [3, 'Why are the crow and the hemlock tree important in the poem?', ['Both usually stand for sadness or bad luck', 'Here they bring a happy change', 'So good can come from things we don\'t expect']]
    ],
    lesson: {
        cast: {
            poet: { like: 'man', skin: '#F2C9A0', top: '#8E5633', low: '#4A5570', hair: '#C8CEDA', hat: 'cap' },
            crow: { kind: 'bird', top: '#33333F', low: '#1C1C25', size: 0.95 }
        },
        cover: { at: 'snow', sky: 'snow', poet: '38 happy up', crow: '68 happy y=-150 left' },
        steps: [
            {
                title: 'One bad day',
                say: ['The poet is walking on a cold day, feeling sad. A crow sits in a hemlock tree above him.'],
                see: { kind: 'toon', shots: [
                    ['It is a cold winter day. The poet is walking alone, and he is in a bad mood.', { at: 'snow', poet: '40 sad in-left' }],
                    ['poet: I wish this day had never happened.', { poet: '40 sad think' }],
                    ['Above him is a hemlock, a poisonous tree. And in it sits a crow.', { do: '-', crow: '54 happy y=-210 left' }],
                    ['Most poets choose a rose and a nightingale. Frost chose a crow and a hemlock.', { poet: '40 plain', things: [['no', 84, 0, 0.9, 'pop']] }]
                ] },
                ask: ['What do a crow and a hemlock usually stand for?', ['Wealth', 'Sadness and bad luck', 'Love', 'Spring'], 1, 'One is black and noisy, the other is poisonous.', 'They usually mean something gloomy, so what they do here is a surprise.']
            },
            {
                title: 'A dust of snow',
                say: ['The crow moves, and fine snow falls on the poet. His mood **changes at once**.'],
                see: { kind: 'toon', shots: [
                    ['The crow moved, and shook some fine snow down on him.', { do: 'crow jump', at: 'snow', sky: 'snow', poet: '44 shock', crow: '56 happy y=-210 left' }],
                    ['It was cold and soft, and it took him by surprise.', { do: 'poet laugh', poet: '44 happy up' }],
                    ['poet: Oh! Suddenly I feel much better.', { poet: '44 happy dance', things: [['heart', 26, 0, 1.1, 'pop']] }],
                    ['The rest of his day was saved, by one small moment.', { poet: '44 love', things: [['bulb', 26, 0, 1, 'pop']] }]
                ] },
                ask: ['What is the message of the poem?', ['Never walk in snow', 'Crows are dangerous', 'Small things in nature can heal a bad mood', 'Winter is the worst season'], 2, 'How big was the thing that changed his day?', 'A tiny moment was enough to lift his sadness.']
            }
        ],
        recap: ['Poet: **Robert Frost**. Rhyme: **ABAB CDCD**.', 'Crow and hemlock usually mean **sadness**, but bring **joy** here.', '**Rued** means regretted.', 'A **small moment in nature** can save a bad day.']
    }
});

LearnAdd('english', {
    id: 'v2',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Robert Frost**. Nine lines about two ways the world could end.' },
        { point: '**Fire** stands for **desire** and greed. **Ice** stands for **hatred** and coldness.' },
        { point: 'From his experience of desire, the poet agrees with those who say **fire**. But he knows enough about hate to say that **ice** would do just as well.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Rhyme scheme', 'ABA ABC BCB'], ['Symbolism', 'Fire for desire, ice for hatred'], ['Anaphora', 'Two lines begin with "Some say"'], ['Contrast', 'Hot fire against cold ice']] },
        { remember: '"Suffice" means to be enough. "Perish" means to die or be destroyed.' },
        { trap: 'The poem is about human feelings, not about the weather.' }
    ],
    cards: [
        ['Poet of Fire and Ice', 'Robert Frost'],
        ['Fire stands for', 'Desire, greed and anger'],
        ['Ice stands for', 'Hatred, coldness and not caring'],
        ['Suffice', 'To be enough'],
        ['Perish', 'To die or be destroyed'],
        ['Rhyme scheme of Fire and Ice', 'ABA ABC BCB']
    ],
    questions: [
        ['What does fire stand for?', ['Desire', 'Peace', 'Hatred', 'Hope'], 0, 'Burning greed and desire.'],
        ['What does ice stand for?', ['Love', 'Hatred and coldness', 'Winter holidays', 'Kindness'], 1, 'Not caring about others is cold, like ice.'],
        ['Which end does the poet choose first?', ['Flood', 'Ice', 'Fire', 'Earthquake'], 2, 'Because of what he has felt of desire.'],
        ['"Suffice" means', ['suffer', 'freeze', 'begin', 'be enough'], 3, 'Ice too would be enough to destroy the world.'],
        ['The poem is really a warning about', ['human feelings', 'the climate', 'volcanoes', 'cooking'], 0, 'Greed and hatred can destroy us.']
    ],
    written: [
        [3, 'What do fire and ice stand for in the poem?', ['Fire: desire, greed and anger', 'Ice: hatred, coldness and not caring', 'Both can destroy the world']],
        [3, 'What message does Robert Frost give in Fire and Ice?', ['Human feelings can be as destructive as nature', 'Greed burns and hatred freezes', 'We should control both']]
    ],
    lesson: {
        cast: {
            poet: { like: 'man', skin: '#F2C9A0', top: '#8E5633', low: '#4A5570', hair: '#C8CEDA' },
            greedy: { like: 'rich', hold: 'coins' },
            cold: { like: 'man', skin: '#BFD0E6', top: '#5B8DEF', low: '#3B4678', hair: '#EDF2FA' }
        },
        cover: { at: 'globe', sky: 'fire', poet: '24 think plain', things: [['ice', 80, 0, 1.5]] },
        steps: [
            {
                title: 'Two ways to end the world',
                say: ['Some people think the world will end in **fire**, others say in **ice**. Frost uses them to talk about feelings.'],
                see: { kind: 'toon', shots: [
                    ['How will the world end? People have two ideas.', { at: 'globe', poet: '18 think plain' }],
                    ['Some say it will burn.', { sky: 'fire', poet: '18 shock' }],
                    ['Others say it will freeze.', { sky: 'snow', things: [['ice', 78, 0, 1.6, 'pop']], poet: '18 scared' }],
                    ['poet: But I\'m not really talking about the weather. I\'m talking about us.', { sky: '', things: [], poet: '18 sly point' }]
                ] },
                ask: ['What are fire and ice in this poem?', ['Real weather', 'Symbols of human feelings', 'Two countries', 'Two friends'], 1, 'Can a feeling burn, or be cold?', 'They stand for desire and hatred.']
            },
            {
                title: 'Greed burns, hate freezes',
                say: ['**Desire** burns like fire. **Hatred** is cold like ice. Both are enough to destroy the world.'],
                see: { kind: 'toon', shots: [
                    ['Fire is desire. People who want more and more burn everything around them.', { at: 'town', sky: 'fire', greedy: '50 angry up', things: [['money', 28, 0, 1.4, 'pop']] }],
                    ['greedy: More! I want more!', { greedy: '50 angry up' }],
                    ['Ice is hatred. It is quiet, cold, and doesn\'t care about anyone.', { at: 'snow', cold: '40 angry hips left', poet: '70 sad', things: [['ice', 20, 0, 1.4, 'pop']] }],
                    ['cold: Why should I help you?', { cold: '40 angry left' }],
                    ['poet: If the world had to end twice, hatred would be enough to do it.', { cold: 'off', poet: '56 sad point left' }]
                ] },
                ask: ['Why does the poet say ice would "suffice"?', ['Ice is pretty', 'Fire is too hot', 'Hatred is strong enough to destroy the world', 'He likes winter'], 2, 'What does "suffice" mean?', 'It means to be enough. Hatred destroys as surely as greed.']
            }
        ],
        recap: ['Poet: **Robert Frost**. Rhyme: **ABA ABC BCB**.', '**Fire** is desire and greed.', '**Ice** is hatred and coldness.', '**Suffice** means be enough. **Perish** means be destroyed.']
    }
});

LearnAdd('english', {
    id: 'v3',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Leslie Norris**. It moves from the zoo to the jungle and back to the zoo.' },
        { table: [['In the zoo', 'In the wild'], ['A few steps in a concrete cell', 'Sliding through long grass'], ['Quiet rage', 'Snarling near villages'], ['Ignores the visitors', 'Waits for deer by the water hole'], ['Listens to patrolling cars', 'Free']] },
        { point: 'At night he stares at the **stars**, dreaming of the freedom he has lost.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Oxymoron', '"Quiet rage"'], ['Metaphor', '"Pads of velvet"'], ['Personification', 'The tiger is written about as "he"'], ['Repetition', '"Quiet" and "brilliant" come twice'], ['Rhyme scheme', 'ABCB']] },
        { remember: 'The poet says the tiger **should** be in the wild. It is a poem about freedom.' }
    ],
    cards: [
        ['Poet of A Tiger in the Zoo', 'Leslie Norris'],
        ['Quiet rage', 'An oxymoron: strong anger that he can\'t show'],
        ['Pads of velvet', 'A metaphor for his soft, silent paws'],
        ['Why the tiger ignores visitors', 'He is hopeless and proud. They mean nothing to him'],
        ['What the stars stand for', 'The freedom he can see but never reach']
    ],
    questions: [
        ['Where is the tiger?', ['In a zoo cage', 'In a circus', 'In a forest', 'On a ship'], 0, 'He walks up and down the few steps of his cage.'],
        ['"Quiet rage" is an example of', ['simile', 'oxymoron', 'alliteration', 'onomatopoeia'], 1, 'Rage is usually loud, so the two words pull against each other.'],
        ['Where should he be waiting for deer?', ['By the road', 'Near the gate', 'Near the water hole', 'In a cave'], 2, 'He would slide through long grass near it.'],
        ['What does he hear last at night?', ['Other tigers', 'Children', 'Music', 'Patrolling cars'], 3, 'Then he stares at the stars.'],
        ['The poem makes us think about', ['freedom', 'cooking', 'space travel', 'money'], 0, 'It compares a cage with natural life.']
    ],
    written: [
        [3, 'How does the poet contrast the tiger in the zoo with the tiger in the wild?', ['In the zoo he walks a few steps in a concrete cell', 'In the wild he would hide in long grass and hunt deer', 'One is helpless rage, the other is freedom and power']],
        [3, 'What does the tiger\'s staring at the stars show?', ['He is awake and lonely at night', 'He longs for freedom', 'The stars are free and far away, unlike him']]
    ],
    lesson: {
        cast: { zoot: { like: 'tiger', size: 1.35 }, deer: { kind: 'beast', top: '#D9A066', low: '#A8742E', ears: 'point', horns: 1, tail: 'curl' }, girl2: { like: 'girl' } },
        cover: { at: 'zoo', zoot: '50 sad left' },
        steps: [
            {
                title: 'A few steps in a cage',
                say: ['The tiger walks up and down in his cage. He is angry, but **quietly**, because he can do nothing.'],
                see: { kind: 'toon', shots: [
                    ['In the zoo, a tiger walks up and down. His cage is only a few steps long.', { do: 'zoot walk 74 > zoot walk 26 > zoot walk 74', at: 'zoo', zoot: '26 sad' }],
                    ['His paws are as soft as velvet, so nobody hears him.', { do: 'zoot walk 28 > zoot walk 72', zoot: '72 sad' }],
                    ['He is full of anger. But what can he do? It is a quiet rage.', { do: 'zoot walk 70 > zoot walk 34', zoot: '34 angry' }],
                    ['girl2: Look at me, tiger!', { girl2: '84 happy wave in-right left' }],
                    ['He takes no notice of the visitors.', { do: '-', zoot: '30 sad left' }]
                ] },
                ask: ['Why is his rage "quiet"?', ['He is happy', 'He is asleep', 'He is locked up and can\'t do anything', 'He has lost his voice'], 2, 'What stops him from showing his power?', 'The bars. Two opposite words together like this make an oxymoron.']
            },
            {
                title: 'Where he should be',
                say: ['He **should** be in the jungle, hiding in long grass and hunting deer near the water.'],
                see: { kind: 'toon', shots: [
                    ['He should be hiding in the shadows, sliding through long grass.', { do: 'zoot walk 62', at: 'forest', zoot: '26 sly in-left' }],
                    ['He should be near the water hole, where fat deer pass by.', { do: 'deer eat', at: 'river', zoot: '18 sly', deer: '74 happy in-right left' }],
                    ['He should be growling around houses at the edge of the jungle, frightening the village.', { do: 'farmer flee', at: 'village', zoot: '30 angry', farmer: '72 scared up run' }],
                    ['But all of that is only a dream.', { at: 'zoo', sky: 'dark', zoot: '50 sad' }]
                ] },
                ask: ['Which word tells us that the wild is only a wish?', ['Should', 'Stripes', 'Velvet', 'Visitors'], 0, 'It is the word at the start of the jungle stanzas.', '"Should be" means he isn\'t there now. It shows what he has lost.']
            },
            {
                title: 'Brilliant eyes, brilliant stars',
                say: ['At night he hears the patrol cars, and stares at the stars. They are **free**, and he isn\'t.'],
                see: { kind: 'toon', shots: [
                    ['Night comes. The last sound he hears is the patrolling cars.', { at: 'zoo', sky: 'dark', zoot: '40 sad', things: [['car', 82, 0, 1]] }],
                    ['He looks up at the shining stars, with his shining eyes.', { at: 'night', zoot: '44 sad' }],
                    ['He can see freedom. But he can\'t reach it.', { zoot: '44 cry' }]
                ] },
                ask: ['What do the stars stand for?', ['The visitors', 'The freedom he longs for', 'The zoo lights', 'His food'], 1, 'How are the stars different from him?', 'They shine far away and free, while he is behind bars.']
            }
        ],
        recap: ['Poet: **Leslie Norris**. Rhyme: **ABCB**.', 'Zoo, then jungle, then zoo: the poem is built on **contrast**.', '**Quiet rage** is an oxymoron.', 'The poem asks if wild animals should be **locked up**.']
    }
});

LearnAdd('english', {
    id: 'v4',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **Carolyn Wells**. A **funny** poem that gives very dangerous ways to know wild animals.' },
        { table: [['Animal', 'How to know it'], ['Asian Lion', 'Large and tawny. It roars as you are dying'], ['Bengal Tiger', 'Black stripes on yellow. It eats you'], ['Leopard', 'Spots. It leaps on you again and again'], ['Bear', 'It hugs you very hard'], ['Hyena', 'It seems to laugh'], ['Crocodile', 'It seems to weep'], ['Chameleon', 'If there is nothing on the tree, that is it']] },
        { heading: 'Poetic devices' },
        { point: 'Rhyme scheme **ABABCC**. The poet changes spellings for the rhythm: "dyin\'", "lept" and "lep".' },
        { point: '**Dark humour**: by the time you are sure, it is too late.' },
        { remember: 'Crocodile tears means fake sorrow. A bear hug means a very tight hug.' }
    ],
    cards: [
        ['Poet of How to Tell Wild Animals', 'Carolyn Wells'],
        ['Tawny', 'Yellowish brown'],
        ['Discern', 'To recognise'],
        ['Novice', 'A beginner'],
        ['Chameleon', 'A small lizard that changes colour to match its place'],
        ['Rhyme scheme of How to Tell Wild Animals', 'ABABCC']
    ],
    questions: [
        ['How do you know the Asian Lion?', ['It roars at you while you are dying', 'It has spots', 'It hugs you', 'It laughs'], 0, 'It is a large, tawny animal.'],
        ['Which animal has spots and keeps leaping?', ['Tiger', 'Leopard', 'Bear', 'Hyena'], 1, 'Roaring with pain won\'t help.'],
        ['A bear is known by its', ['stripes', 'tears', 'tight hug', 'ears'], 2, 'It gives you one more, in case you aren\'t sure.'],
        ['Which animal seems to weep?', ['Hyena', 'Lion', 'Chameleon', 'Crocodile'], 3, 'So "crocodile tears" means fake crying.'],
        ['Why does the poet write "lep" and "lept"?', ['For rhythm and fun', 'It is a mistake', 'It is French', 'To confuse the leopard'], 0, 'Poets can bend spelling. This is called poetic licence.']
    ],
    written: [
        [3, 'How does the poet create humour in How to Tell Wild Animals?', ['The advice is useless: you know the animal only when it attacks', 'Attacks are described as hugs and greetings', 'Funny spellings and rhymes']],
        [3, 'How can you tell a hyena from a crocodile, according to the poem?', ['Hyenas seem to smile or laugh', 'Crocodiles seem to weep', 'It is a joke, because both will eat you']]
    ],
    lesson: {
        cast: {
            kid: { like: 'boy', hat: 'straw' },
            lion: { kind: 'beast', top: '#E0A850', low: '#B5712B', ears: 'round', size: 1.4 },
            leopard: { kind: 'beast', top: '#F0C46A', low: '#6E4529', ears: 'round', stripes: 1, size: 1.1 },
            bear: { kind: 'beast', top: '#7A5238', low: '#543521', ears: 'round', fat: 1.5, tail: 'curl', size: 1.4 },
            croc: { kind: 'beast', top: '#5DA45B', low: '#3F7F45', ears: 'none', spikes: 1, tail: 'thick', size: 1.2 },
            hyena: { kind: 'beast', top: '#B9A58A', low: '#7A6750', ears: 'point', size: 1 },
            cham: { kind: 'beast', top: '#4FAE5B', low: '#2F8A55', ears: 'none', tail: 'curl', size: 0.5 }
        },
        cover: { at: 'forest', kid: '26 scared run left', tiger: '62 happy left' },
        steps: [
            {
                title: 'Lion or tiger?',
                say: ['The poet gives "helpful" rules. The trouble is, you learn the answer **while being eaten**.'],
                see: { kind: 'toon', shots: [
                    ['Going to the jungle? Here is a guide to the animals. It is a terrible guide.', { at: 'forest', kid: '24 happy in-left' }],
                    ['Is it large and yellowish brown? If it roars while you are dying, it is the Asian Lion.', { lion: '70 angry in-right left', kid: '22 scared up' }],
                    ['kid: Thank you, that\'s very useful!', { kid: '22 scared' }],
                    ['Black stripes on yellow? Just notice if it eats you. Then it is a Bengal Tiger.', { do: 'tiger walk 46, kid flee', lion: 'off', tiger: '64 sly in-right left', kid: '20 shock run left' }],
                    ['Spots? If it leaps on you, and leaps again, it is a Leopard.', { do: 'leopard jump', tiger: 'off', leopard: '56 happy in-right left dance', kid: '22 scared lie' }]
                ] },
                ask: ['Why is this guide funny?', ['It has no rhymes', 'You know the animal only after it attacks', 'The animals talk', 'It is about pets'], 1, 'When exactly do you get the answer?', 'By then it is too late to use the answer. This is called dark humour.']
            },
            {
                title: 'Hugs, laughs and tears',
                say: ['Bears **hug**, hyenas **laugh**, crocodiles **weep**. And the chameleon can\'t be seen at all.'],
                see: { kind: 'toon', shots: [
                    ['Has someone in your garden hugged you very, very hard? It must be a Bear.', { do: 'bear hug kid', at: 'garden', kid: '44 shock up', bear: '58 love in-right left' }],
                    ['Not sure? It will give you one more hug.', { do: 'bear hug kid', bear: '52 love left', kid: '43 scared' }],
                    ['Hyenas come with merry smiles.', { at: 'forest', hyena: '30 happy in-left dance' }],
                    ['If it is crying, it is a Crocodile. Don\'t trust those tears!', { croc: '72 cry in-right left' }],
                    ['And the Chameleon? It has no ears and no wings, and it takes the colour of the tree.', { at: 'green', cham: '50 happy y=-60', hyena: 'off', croc: 'off' }],
                    ['So if you see nothing at all on the tree, that is the chameleon.', { cham: 'off', kid: '40 think plain in-left' }]
                ] },
                ask: ['What does "crocodile tears" mean?', ['Tears of joy', 'Very big tears', 'Fake sorrow', 'Salt water'], 2, 'Is the crocodile really sorry for you?', 'It seems to weep while it eats. So the phrase means pretending to be sad.']
            }
        ],
        recap: ['Poet: **Carolyn Wells**. Rhyme: **ABABCC**.', 'Lion roars, tiger eats, leopard **leaps**, bear **hugs**.', 'Hyena **laughs**, crocodile **weeps**, chameleon **disappears**.', 'The humour: you find out **too late**.']
    }
});

LearnAdd('english', {
    id: 'v5',
    notes: [
        { heading: 'About the poem' },
        { point: 'By **John Berryman**. A boy loses his ball in the water and stands still with grief.' },
        { point: 'The poet doesn\'t offer him another ball or money. The boy must learn to **deal with loss** himself.' },
        { heading: 'What it means' },
        { point: 'The ball stands for his **childhood** and happy memories. Money can\'t buy those back.' },
        { point: 'He learns his first **responsibility**: things will be lost, and one must **stand up** and go on.' },
        { heading: 'Poetic devices' },
        { table: [['Device', 'Where'], ['Symbolism', 'The ball is his childhood'], ['Repetition', '"Ball", "what", "merrily"'], ['Free verse', 'No fixed rhyme']] },
        { remember: '"Money is external" means money is outside us. It can\'t buy feelings or memories.' }
    ],
    cards: [
        ['Poet of The Ball Poem', 'John Berryman'],
        ['What the ball stands for', 'His childhood and its happy days'],
        ['Epistemology of loss', 'Understanding what it means to lose something'],
        ['Money is external', 'Money can\'t buy back memories or feelings'],
        ['Why the poet doesn\'t step in', 'The boy must learn to deal with loss by himself']
    ],
    questions: [
        ['Where did the ball go?', ['Into the water', 'Onto a roof', 'Into a shop', 'Under a car'], 0, 'It bounced down the street and into the harbour.'],
        ['Why doesn\'t the poet buy him a new ball?', ['He has no money', 'The boy must learn about loss', 'The shop is closed', 'He dislikes the boy'], 1, 'Another ball wouldn\'t bring back what he has lost.'],
        ['The ball stands for', ['wealth', 'a friend', 'the boy\'s childhood', 'a school'], 2, 'He stares as if all his young days are in the water.'],
        ['What does the boy learn?', ['To swim', 'To save money', 'To play alone', 'To accept loss and stand up again'], 3, 'It is his first sense of responsibility.'],
        ['The poem is written in', ['free verse', 'rhyming couplets', 'limericks', 'a sonnet'], 0, 'There is no regular rhyme scheme.']
    ],
    written: [
        [3, 'Why is the boy so upset about a simple ball?', ['He had it for a long time', 'It is linked with memories of his childhood', 'Those days can\'t be bought back']],
        [3, 'What does the boy learn from losing his ball?', ['Things we own can be lost', 'Money can\'t replace everything', 'He must accept loss and stand up again']]
    ],
    lesson: {
        cast: { kid: { like: 'boy', skin: '#F2C9A0', hair: '#8E5633' }, poet: { like: 'man', skin: '#F2C9A0', top: '#59616F', low: '#39425A', hair: '#8E5633', beard: '#8E5633', glasses: 1 } },
        cover: { at: 'harbour', kid: '40 sad', things: [['ball', 68, 10, 1.2]] },
        steps: [
            {
                title: 'There it goes',
                say: ['A boy\'s ball bounces down the street and into the water. He stands there, **trembling**.'],
                see: { kind: 'toon', shots: [
                    ['A boy is playing with his ball.', { do: 'ball bounce, kid jump', at: 'town', kid: '30 happy', things: [['ball', 40, 0, 1, 'float']] }],
                    ['It goes bouncing down the street, over the edge, and into the harbour.', { do: 'ball go, kid run 76', kid: '56 shock run', things: [['ball', 84, 0, 1, 'float']] }],
                    ['kid: My ball! It\'s in the water!', { at: 'harbour', kid: '44 shock up', things: [['ball', 74, 30, 0.8, 'float']] }],
                    ['He stands stiff and shaking, staring at the place where it went.', { do: '-', kid: '44 cry', things: [] }]
                ] },
                ask: ['How does the boy react?', ['He laughs', 'He jumps in', 'He stands still, full of grief', 'He runs home'], 2, 'Look at how he stands at the water.', 'He is stiff and trembling. For him this is a very big loss.']
            },
            {
                title: 'Not just a ball',
                say: ['The poet could give him a coin for a new one. But the ball holds his **childhood**, and nobody can buy that back.'],
                see: { kind: 'toon', shots: [
                    ['The poet is watching. He could say, there are other balls.', { do: '-', at: 'harbour', kid: '58 sad', poet: '22 think plain in-left', things: [['coins', 34, 0, 0.8, 'pop']] }],
                    ['But he doesn\'t. A new ball would be worth nothing to the boy.', { poet: '22 sad', things: [['no', 34, 0, 0.8, 'pop']] }],
                    ['This ball was all his summer days, and all his games.', { do: 'ball bounce', at: 'green', kid: '46 happy dance', things: [['ball', 62, -40, 1.1, 'float']] }],
                    ['poet: Nobody can buy that back. Money is outside us.', { at: 'harbour', kid: '58 sad', poet: '22 plain point' }]
                ] },
                ask: ['What does the ball stand for?', ['A lot of money', 'The boy\'s childhood', 'The harbour', 'A birthday gift'], 1, 'What did he do with it for years?', 'It holds the memories of his young days.']
            },
            {
                title: 'Standing up',
                say: ['Everyone must learn that things get lost. The boy is learning how to **stand up** again.'],
                see: { kind: 'toon', shots: [
                    ['People will always lose things. Balls, and bigger things too.', { at: 'harbour', kid: '46 sad sit' }],
                    ['Today the boy is learning it for the first time. It is his first real responsibility.', { kid: '46 think plain sit', things: [['bulb', 64, 0, 0.9, 'pop']] }],
                    ['And he is learning something harder. How to stand up again.', { kid: '46 happy stand', things: [] }],
                    ['kid: It\'s gone. And I\'ll be all right.', { kid: '46 happy hips' }]
                ] },
                ask: ['What is the message of the poem?', ['Accept loss and move on', 'Never play near water', 'Always buy two balls', 'Ask adults for money'], 0, 'What does the boy do at the end?', 'Loss is part of growing up. We feel it, and then we stand up.']
            }
        ],
        recap: ['Poet: **John Berryman**. It is in **free verse**.', 'The **ball** stands for childhood.', 'The poet **doesn\'t step in**, so the boy can learn.', '**Money is external**: it can\'t buy back memories.', 'The boy learns to **stand up** after a loss.']
    }
});
