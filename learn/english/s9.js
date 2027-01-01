LearnAdd('english', {
    id: 's9',
    notes: [
        { heading: 'About the play' },
        { point: 'A funny **science fiction play** by **Claire Boiko**. A book of nursery rhymes stops an invasion from Mars.' },
        { point: 'Theme: **books matter**, and foolish pride makes people look silly.' },
        { heading: 'What happens' },
        { point: 'In the **25th century**, a **Historian** in a museum tells what happened in **2040**. The 20th century is called the Era of the Book.' },
        { point: '**Think-Tank**, the ruler of Mars, wants to conquer Earth. His crew, **Omega, Iota and Oop**, land in a **library**.' },
        { point: 'They have never seen books. Think-Tank says they are **sandwiches**, and Oop has to eat one!' },
        { point: '**Noodle**, his assistant, politely gives the right ideas. Think-Tank takes them as his own.' },
        { point: 'They open **Mother Goose**, and read the nursery rhymes as if they were real news.' },
        { table: [['Rhyme', 'What Think-Tank thinks'], ['Mistress Mary', 'Earth people can grow silver and explosives'], ['Hey Diddle Diddle', 'Their animals know music and space travel'], ['Humpty Dumpty', 'They have seen him and are coming to get him']] },
        { point: 'He is terrified, cancels the attack, and runs away to **Alpha Centauri**.' },
        { point: 'Later Noodle becomes the ruler, and Mars and Earth become friends.' },
        { heading: 'For your exam' },
        { remember: 'Noodle is the clever one. Think-Tank only pretends to be.' },
        { trap: 'The story is told in the 25th century, but the invasion was planned in 2040, in the 21st.' }
    ],
    cards: [
        ['Think-Tank', 'The proud ruler of Mars with a huge head'],
        ['Noodle', 'His assistant, who is really the clever one'],
        ['Omega, Iota and Oop', 'The Martian space crew on Earth'],
        ['Mother Goose', 'The book of nursery rhymes that saved the Earth'],
        ['Where the crew landed', 'In a public library'],
        ['What Think-Tank called books', 'Sandwiches'],
        ['Why Humpty Dumpty scared him', 'It looked just like him, and it "had a great fall"'],
        ['Alpha Centauri', 'Where Think-Tank ran away to']
    ],
    questions: [
        ['Who tells the story?', ['A Historian', 'Noodle', 'A librarian', 'A soldier'], 0, 'She works in a museum in the 25th century.'],
        ['The 20th century was called', ['the Space Age', 'the Era of the Book', 'the Age of Gold', 'the Time of War'], 1, 'There were books about everything.'],
        ['Where did the Martians land?', ['In a zoo', 'In a hotel', 'In a library', 'In a school'], 2, 'They found two thousand strange objects there.'],
        ['What did Think-Tank first say the books were?', ['Hats', 'Bricks', 'Boxes', 'Sandwiches'], 3, 'Oop had guessed hats.'],
        ['Who had to eat a book?', ['Oop', 'Omega', 'Iota', 'Noodle'], 0, 'Each officer passed the order to the one below.'],
        ['Who really gave the correct ideas?', ['Think-Tank', 'Noodle', 'The mirror', 'Omega'], 1, 'He was too polite to say that Think-Tank was wrong.'],
        ['What helped the crew read the book?', ['A machine', 'A teacher', 'Vitamins for the brain', 'A dictionary'], 2, 'They took them from boxes on their belts.'],
        ['What did Think-Tank believe after Hey Diddle Diddle?', ['Earth has no animals', 'Earth is poor', 'People are asleep', 'Cows may attack from space'], 3, 'The cow had jumped over the moon.'],
        ['Which rhyme made him run away?', ['Humpty Dumpty', 'Mistress Mary', 'Hey Diddle Diddle', 'Jack and Jill'], 0, 'He thought the picture was of him.'],
        ['Who ruled Mars later?', ['Omega', 'Noodle', 'The Historian', 'Think-Tank'], 1, 'He became wise and friendly to Earth.']
    ],
    written: [
        [3, 'What wrong guesses did the Martians make about books?', ['Oop thought they were hats', 'Think-Tank said they were sandwiches to eat', 'Then he said they were for listening to']],
        [3, 'What kind of person is Think-Tank?', ['Proud and full of himself: he talks to a mirror', 'Foolish: his guesses are always wrong', 'A coward: he runs from a nursery rhyme']],
        [3, 'How does Noodle correct Think-Tank?', ['He is very polite and flatters him', 'He says that a small idea came into his head', 'Think-Tank repeats it as his own idea']],
        [6, 'How did one old book save the Earth from a Martian invasion?', ['The crew landed in a library in 2040', 'They read Mother Goose as real information', 'Mistress Mary: Earth grows silver and explosives', 'Hey Diddle Diddle: animals can travel in space', 'Humpty Dumpty: Think-Tank saw himself falling', 'He cancelled the attack and ran away']]
    ],
    lesson: {
        cast: {
            tank: { like: 'man', skin: '#8FD68A', top: '#5B3FA8', robe: '#5B3FA8', style: 'bald', big: 1.55, sash: '#FFD23F', size: 1.05, voice: 0.9 },
            noodle: { like: 'boy', skin: '#8FD68A', top: '#F0A03C', low: '#59616F', style: 'bald', hat: 'space', small: 0, size: 0.85, voice: 1.4 },
            omega: { like: 'woman', kind: 'woman', skin: '#8FD68A', top: '#3D8BE5', dress: '#3D8BE5', style: 'bald', hat: 'space', sash: '', bindi: 0 },
            iota: { like: 'woman', kind: 'woman', skin: '#8FD68A', top: '#E5694D', dress: '#E5694D', style: 'bald', hat: 'space', sash: '', bindi: 0, voice: 1.45 },
            oop: { like: 'man', skin: '#8FD68A', top: '#3DB88B', low: '#2F7D5B', style: 'bald', hat: 'space' },
            hist: { like: 'teacher', skin: '#F2C9A0', bindi: 0, top: '#B07BE0', dress: '#B07BE0' }
        },
        cover: { at: 'space', tank: '56 scared up', things: [['book', 26, 0, 1.4]] },
        steps: [
            {
                title: 'Mars plans an attack',
                say: ['A Historian shows us the year **2040**, when the proud **Think-Tank** of Mars wanted to conquer Earth.'],
                see: { kind: 'toon', shots: [
                    ['We are in a museum, in the twenty-fifth century.', { at: 'office', hist: '40 happy' }],
                    ['hist: Did you know that a book once saved the whole Earth?', { hist: '40 happy point', things: [['book', 60, 0, 1.3, 'pop']] }],
                    ['She showed them the year 2040. This is Mars, and this is the great Think-Tank.', { at: 'space', tank: '56 angry hips', noodle: '26 happy pray' }],
                    ['tank: Mirror, who is the cleverest of all?', { tank: '56 sly', things: [['mirror', 74, -10, 1, 'pop']] }],
                    ['He loved himself very much.', { tank: '56 love' }],
                    ['tank: Noodle! I want to conquer that little planet Earth before lunch.', { tank: '56 angry point left', noodle: '26 shock' }]
                ] },
                ask: ['What kind of ruler is Think-Tank?', ['Kind and shy', 'Proud and foolish', 'Wise', 'Lazy but good'], 1, 'What does he ask his mirror?', 'He thinks he is the cleverest being alive. The play shows the opposite.']
            },
            {
                title: 'Eat that sandwich!',
                say: ['His crew lands in a **library**. Think-Tank decides that books are **sandwiches**, and poor Oop has to eat one.'],
                see: { kind: 'toon', shots: [
                    ['Three Martians had landed on Earth, in a library. They had never seen a book.', { do: 'oop pick book', at: 'office', omega: '26 think plain', iota: '50 shock', oop: '74 think plain left', things: [['book', 38, 0, 0.8]] }],
                    ['oop: Maybe they\'re hats?', { oop: '74 happy', things: [['book', 74, -196, 0.8, 'pop']] }],
                    ['tank: They are sandwiches, of course. Eat one!', { at: 'space', tank: '50 angry point' }],
                    ['omega: Iota, I order you to eat it.', { at: 'office', omega: '22 plain point', iota: '46 scared', oop: '74 plain left', things: [['book', 60, 0, 0.8]] }],
                    ['iota: Oop, I order you to eat it!', { iota: '46 happy point' }],
                    ['He took a bite. It was as dry as dust.', { do: 'oop eat book', oop: '70 cry', omega: '22 shock', iota: '46 shock' }]
                ] },
                ask: ['Why is this scene funny?', ['Everyone obeys a foolish order', 'The book is tasty', 'They are asleep', 'The library is empty'], 0, 'Does anyone dare to say that he is wrong?', 'Nobody dares to question Think-Tank, so poor Oop chews a book.']
            },
            {
                title: 'Noodle knows better',
                say: ['**Noodle** politely says what books are for. Think-Tank pretends it was **his own idea**.'],
                see: { kind: 'toon', shots: [
                    ['noodle: Excuse me, sir. I think they don\'t eat them. They use them to communicate.', { at: 'space', noodle: '26 plain pray', tank: '60 angry left' }],
                    ['tank: Naturally! That was my next point. Listen to them!', { tank: '60 sly point' }],
                    ['So the crew held the books to their ears. They heard nothing.', { do: 'omega hold book, iota hold book, oop hold book', at: 'office', omega: '26 think plain', iota: '50 think plain', oop: '74 think plain' }],
                    ['noodle: Forgive me, sir. I think they open them, and look.', { at: 'space', noodle: '26 happy pray', tank: '60 angry left' }],
                    ['tank: Exactly what I was about to say!', { tank: '60 sly up' }],
                    ['They opened a big, colourful book. It was called Mother Goose.', { do: 'omega read book', at: 'office', omega: '40 happy', iota: '26 shock', oop: '74 happy left', things: [['book', 56, 0, 1.4, 'pop']] }]
                ] },
                ask: ['Who is really clever here?', ['Think-Tank', 'Oop', 'The mirror', 'Noodle'], 3, 'Whose ideas turn out to be right?', 'Noodle is right each time, but he is polite and never says so.']
            },
            {
                title: 'Terrible secrets of Earth',
                say: ['They read **nursery rhymes** as if they were true. Think-Tank gets more and more frightened.'],
                see: { kind: 'toon', shots: [
                    ['omega: It says that Mary grows silver bells and shells in her garden!', { at: 'office', omega: '40 shock', iota: '22 plain', oop: '74 plain left', things: [['book', 56, 0, 1.2]] }],
                    ['tank: They can grow silver? And explosives? Stop the attack!', { at: 'space', tank: '56 scared up', noodle: '26 shock' }],
                    ['iota: And here, a cow jumps over the moon!', { at: 'office', iota: '30 shock point', oop: '74 happy left', things: [['moon', 54, -140, 0.9, 'pop']] }],
                    ['tank: Then their animals can travel in space! Millions of cows may attack us!', { at: 'space', tank: '56 scared', noodle: '26 think plain' }]
                ] },
                ask: ['What mistake is Think-Tank making?', ['He can\'t hear', 'He reads the wrong book', 'He takes children\'s rhymes as facts', 'He is on the wrong planet'], 2, 'What are Mistress Mary and Hey Diddle Diddle?', 'They are playful rhymes for children. He thinks they are secret reports.']
            },
            {
                title: 'Humpty Dumpty wins',
                say: ['The picture of **Humpty Dumpty** looks just like Think-Tank. He runs away, and Earth is saved.'],
                see: { kind: 'toon', shots: [
                    ['oop: Humpty Dumpty had a great fall. Sir, he looks just like you!', { at: 'office', oop: '60 shock point', omega: '34 shock', things: [['book', 78, 0, 1.2]] }],
                    ['tank: It\'s me! They\'ve seen me! They want me to fall!', { at: 'space', tank: '56 scared up', noodle: '26 shock' }],
                    ['tank: Everyone leave Mars! We\'re going to Alpha Centauri!', { tank: '84 scared run right' }],
                    ['And that is how one old book of nursery rhymes saved the Earth.', { at: 'globe', sky: 'party', things: [['book', 50, -20, 1.6, 'pop']] }],
                    ['Later, wise Noodle became the ruler of Mars. And the Martians learned to read.', { do: 'noodle read book', at: 'space', noodle: '44 love wave', things: [['book', 62, 0, 1.2, 'pop'], ['crown', 26, 0, 0.9, 'pop']] }]
                ] },
                ask: ['Why did Humpty Dumpty frighten Think-Tank?', ['He hates eggs', 'It looked like him, and it fell', 'It was very loud', 'It was a photo of Mars'], 1, 'What shape is Think-Tank\'s head?', 'He thought Earth knew his face and planned to make him fall.']
            }
        ],
        recap: [
            'A Historian in the **25th century** talks about **2040**.',
            'The crew lands in a **library**, and calls books **sandwiches**.',
            '**Noodle** is the clever one.',
            '**Mother Goose** rhymes are read as real threats.',
            '**Humpty Dumpty** makes Think-Tank run away.'
        ]
    }
});
