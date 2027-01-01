LearnAdd('english', {
    id: 'f6',
    notes: [
        { heading: 'About the chapter' },
        { point: 'A true story by **Gavin Maxwell**. He brings a pet **otter** from Iraq to London.' },
        { point: 'Theme: the **love between people and animals**, and the care a pet needs.' },
        { heading: 'What happens' },
        { point: 'Maxwell\'s dog died and he felt lonely. In **Basra, Iraq**, his friend sent him an otter in a **sack**. He named it **Mijbil**, or Mij.' },
        { point: 'At first Mij was **distant**. Then he became friendly and playful. He loved **water** and learned to **turn on the tap**.' },
        { point: 'He played with a ball, and juggled **marbles** lying on his back.' },
        { point: 'For the flight, Mij was put in a **box**. He tore the lining and hurt himself.' },
        { point: 'On the plane he **escaped**. Passengers screamed "A rat!". The kind **air hostess** helped, and Mij came back by himself.' },
        { point: 'In **London**, people couldn\'t guess what he was: a baby seal, a squirrel, even a hippo!' },
        { heading: 'For your exam' },
        { remember: 'Mij belonged to a race unknown to science. It was named Maxwell\'s otter.' },
        { trap: 'The British airline wouldn\'t take animals, so he flew to Paris first on another airline.' }
    ],
    cards: [
        ['Mijbil', 'The otter from the marshes of Iraq'],
        ['Camusfearna', 'Maxwell\'s cottage in Scotland, surrounded by water'],
        ['Maxwell\'s otter', 'The name science gave to Mij\'s race'],
        ['Mij\'s favourite toys', 'Marbles'],
        ['Why Mij was hurt in the box', 'He tore the lining, trying to get out'],
        ['The queen of her kind', 'The kind air hostess'],
        ['Compulsive habit', 'Something you can\'t stop yourself doing'],
        ['Aloof', 'Keeping a distance, not friendly']
    ],
    questions: [
        ['Why did Maxwell want an otter?', ['His dog had died and he was lonely', 'He wanted to sell it', 'He was a zookeeper', 'He won it'], 0, 'He couldn\'t think of keeping another dog.'],
        ['How did Mij arrive?', ['In a cage', 'In a sack', 'In a box', 'On a lead'], 1, 'Two Arabs were waiting in his room with it.'],
        ['How did Mij behave on the first day?', ['He was angry', 'He was playful', 'He was distant', 'He was ill'], 2, 'He slept as far from the bed as possible.'],
        ['What did Mij learn to do in the bathroom?', ['Close the door', 'Use soap', 'Hide', 'Turn on the tap'], 3, 'It took him less than a minute.'],
        ['What did Mij do with marbles?', ['He rolled them on his belly', 'He ate them', 'He hid them', 'He threw them out'], 0, 'He lay on his back and juggled them.'],
        ['What did Maxwell see when he came back to the box?', ['It was empty', 'Blood around the air holes', 'It was open', 'Mij was asleep'], 1, 'Mij had hurt himself trying to escape.'],
        ['What did the air hostess suggest?', ['Lock him up', 'Leave the plane', 'Keep Mij on his knee', 'Give him milk'], 2, 'Maxwell was so thankful that he called her the queen of her kind.'],
        ['What did a passenger scream?', ['A cat!', 'A snake!', 'A thief!', 'A rat!'], 3, 'She climbed onto her seat.'],
        ['What game did Mij invent with a suitcase?', ['Rolling a ball down it and catching it', 'Sleeping in it', 'Jumping over it', 'Hiding in it'], 0, 'The lid was damaged and sloped.'],
        ['What did the workman in London ask?', ['Is it for sale?', 'What is that supposed to be?', 'Does it bite?', 'Where is it from?'], 1, 'He seemed almost offended.']
    ],
    written: [
        [3, 'How did Mij show that he was clever?', ['He learned to turn on the tap', 'He invented a game with a ball and a suitcase', 'He came when he was called']],
        [3, 'Why did Maxwell admire the air hostess?', ['She stayed calm and kind', 'She let him keep Mij on his knee', 'She helped to look for Mij during the panic']],
        [3, 'What did Mij do to the box, and why?', ['He tore the lining to pieces', 'He was frightened in the small, dark box', 'He hurt himself and was bleeding']],
        [6, 'Having a pet is a joy and a responsibility. Discuss with Mijbil the Otter.', ['Maxwell was lonely, and Mij became his friend', 'He gave him water, toys, fish and walks', 'The box on the flight shows how animals can suffer', 'He was patient while Mij got used to him', 'A pet needs time, care and understanding', 'Both the owner and the pet become happy']]
    ],
    lesson: {
        cast: {
            max: { like: 'man', skin: '#F2C9A0', hair: '#C98E3E', top: '#8FA36B', low: '#6E4529' },
            mij: { kind: 'beast', top: '#7A5238', low: '#543521', ears: 'round', tail: 'thick', size: 0.72 },
            arab: { like: 'man', top: '#fff', robe: '#fff', hat: 'scarf', beard: '#2B2430' },
            hostess: { like: 'eurow', apron: '', top: '#3D6FE5', dress: '#3D6FE5', hat: 'cap', bindi: 0 },
            lady: { like: 'eurow', apron: '', top: '#E5694D', dress: '#E5694D', style: 'bun', bindi: 0 },
            digger: { like: 'worker', skin: '#F2C9A0' }, kid: { like: 'boy', skin: '#F2C9A0' }
        },
        cover: { at: 'bath', max: '22 love', mij: '60 love y=-90', things: [['ball', 84, 0, 0.8]] },
        steps: [
            {
                title: 'Here is your otter',
                say: ['Maxwell is lonely after his dog dies. In Iraq, a friend sends him an **otter in a sack**.'],
                see: { kind: 'toon', shots: [
                    ['Gavin Maxwell lived near the sea in Scotland. His dog had died, and he was lonely.', { at: 'shore', max: '40 sad think' }],
                    ['max: I can\'t think of having another dog. What about an otter?', { max: '40 happy', things: [['bulb', 56, 0, 1, 'pop']] }],
                    ['On a trip to Iraq, he found two men sitting in his bedroom. Next to them was a sack that moved!', { do: '-', at: 'bedroom', max: '20 shock in-left', arab: '58 happy sit left', things: [['sack', 42, 0, 0.9, 'shake']] }],
                    ['arab: A letter from your friend. Here is your otter!', { arab: '58 happy point left' }],
                    ['Out came something like a tiny dragon, covered in mud.', { arab: 'off', mij: '46 plain left', max: '22 love', things: [] }],
                    ['He called him Mijbil. No scientist had ever described this kind of otter before.', { do: 'max reach', mij: '46 happy left', things: [['book', 70, 0, 1, 'pop']] }]
                ] },
                ask: ['What was in the sack?', ['A dog', 'A dragon', 'Letters', 'An otter'], 3, 'What had Maxwell wished for?', 'His friend had found him an otter, in a country where they were common.']
            },
            {
                title: 'Water, water, water',
                say: ['Mij is shy at first. Then he discovers the **bath**, and even learns to turn on the **tap**.'],
                see: { kind: 'toon', shots: [
                    ['On the first day, Mij kept away from him.', { at: 'bedroom', max: '24 sad', mij: '80 plain left' }],
                    ['On the second night, he crept onto the bed and slept behind his knees.', { sky: 'late', max: '74 sleep lie y=-46', mij: '56 sleep y=-60' }],
                    ['Then Maxwell took him to the bathroom. He went wild with joy!', { at: 'bath', max: '20 love', mij: '58 love dance y=-90' }],
                    ['Splash! He threw enough water around for a hippo.', { do: '-', mij: '64 love dance y=-90', sky: 'rain', max: '20 shock up' }],
                    ['Two days later, Mij ran off to the bath and turned on the tap by himself.', { do: 'mij flee', sky: '', mij: '74 happy y=-90', max: '20 shock' }]
                ] },
                ask: ['What did the tap show about Mij?', ['He was clever', 'He was thirsty', 'He was naughty', 'He was afraid'], 0, 'Did anyone teach him?', 'He worked out by himself how to get the water he loved.']
            },
            {
                title: 'The terrible box',
                say: ['For the flight, Mij must travel in a **box**. He is so scared that he **hurts himself**.'],
                see: { kind: 'toon', shots: [
                    ['Mij loved to play with a ball. And he could juggle marbles on his tummy.', { do: 'ball bounce, mij jump', at: 'room', mij: '50 love', max: '26 love', things: [['ball', 66, 0, 0.9, 'float']] }],
                    ['But then they had to fly to England. The airline said that Mij must travel in a box.', { max: '26 sad', mij: '50 plain', things: [['safe', 72, 0, 0.9, 'pop']] }],
                    ['Maxwell put him in, and went to eat something quickly.', { do: 'max eat food', mij: 'off', max: '26 plain', things: [['safe', 60, 0, 1, 'shake']] }],
                    ['When he came back, everything was silent. And there was blood on the box.', { do: 'max look', max: '36 shock', things: [['safe', 60, 0, 1]] }],
                    ['Mij had torn the lining to pieces and hurt himself.', { mij: '52 cry', max: '34 cry hug', things: [['no', 76, 0, 0.8, 'pop']] }],
                    ['There were ten minutes left. They raced to the airport.', { do: 'car go', at: 'road', things: [['car', 24, 10, 1.2, 'shake'], ['clock', 82, 0, 0.8, 'pop']] }]
                ] },
                ask: ['Why did Mij tear the box?', ['He was hungry', 'He was playing', 'He was terrified of being shut in', 'He hated wood'], 2, 'How would you feel in a small dark box?', 'He was desperate to get out.']
            },
            {
                title: 'A rat! A rat!',
                say: ['On the plane, Mij **escapes**. There is panic, and then he comes back to Maxwell by himself.'],
                see: { kind: 'toon', shots: [
                    ['hostess: Why don\'t you keep him on your knee?', { at: 'cabin', hostess: '60 happy left', max: '32 love' }],
                    ['He opened the box. In a flash, Mij was gone!', { do: 'max reach, mij flee', max: '32 shock up', mij: '84 happy run right' }],
                    ['lady: A rat! A rat!', { lady: '66 scared up y=-60', hostess: 'off', mij: '48 happy run left' }],
                    ['Maxwell jumped after him. He missed, and got a face full of curry.', { do: 'food fall, max lie', max: '46 shock lie', mij: 'off', things: [['food', 58, 0, 0.9, 'pop']] }],
                    ['hostess: Please sit down, sir. I\'ll find him and bring him to you.', { hostess: '64 happy left', lady: 'off', max: '32 sad', things: [] }],
                    ['But Mij had already come back. He jumped on Maxwell\'s knee and rubbed his face.', { do: 'mij jump, max hug mij', mij: '42 love left y=-40', max: '32 love hug' }]
                ] },
                ask: ['What does Mij\'s return show?', ['He was hungry', 'He was tired', 'He loved and trusted Maxwell', 'The hostess caught him'], 2, 'Whom did he look for in all that noise?', 'Even in a strange place, he came back to his friend.']
            },
            {
                title: 'What on earth is that?',
                say: ['In **London**, nobody knows what Mij is. They guess a seal, a squirrel, a hippo.'],
                see: { kind: 'toon', shots: [
                    ['In London, Mij invented a game. He rolled a ball down a broken suitcase and caught it.', { do: 'ball come, mij jump', at: 'room', mij: '40 love', things: [['ball', 56, 0, 0.8, 'float']], max: '78 happy left' }],
                    ['He went for walks on a lead, like a dog.', { at: 'town', max: '34 happy in-left', mij: '50 happy in-left' }],
                    ['On the way home, he always ran along the low wall of a school. The children stopped working to watch.', { do: 'kid look', mij: '58 love run', kid: '80 love up left' }],
                    ['lady: Is it a baby seal? Or a squirrel?', { at: 'town', max: '24 sly', mij: '40 happy', lady: '66 think plain left' }],
                    ['Others said a bear cub, a walrus, even a hippo!', { lady: '66 shock left', euro: '82 think plain left' }],
                    ['digger: Here, mister. What is that supposed to be?', { at: 'road', digger: '68 angry hips left', max: '24 happy', mij: '40 happy' }]
                ] },
                ask: ['Why were Londoners confused?', ['It was foggy', 'They had hardly ever seen an otter', 'Mij was painted', 'Mij was hiding'], 1, 'Do otters walk on leads in a city?', 'Nobody expected an otter, so they guessed every other animal.']
            }
        ],
        recap: [
            '**Mijbil** came to Maxwell in a sack, in **Basra**.',
            'He loved **water** and learned to turn on the **tap**.',
            'The **box** frightened him, and he was hurt.',
            'On the plane he **escaped**, then came back to Maxwell.',
            'In **London**, nobody guessed he was an otter.'
        ]
    }
});
