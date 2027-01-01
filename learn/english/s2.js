LearnAdd('english', {
    id: 's2',
    notes: [
        { heading: 'About the story' },
        { point: 'Written by **Ruskin Bond**. The thief tells the story himself.' },
        { point: 'Theme: **trust can change a person**, and education is worth more than stolen money.' },
        { heading: 'What happens' },
        { point: 'A **15-year-old thief** uses a new name every month. This time he is **Hari Singh**.' },
        { point: 'He meets **Anil**, a kind young writer of about 25, and offers to work for him.' },
        { point: 'Anil can\'t pay, but he feeds him, and starts teaching him to **cook, write and add**.' },
        { point: 'One night Hari steals **600 rupees** from under the mattress and runs to the station.' },
        { point: 'He hesitates, and **misses the Lucknow Express**. He sits in the rain, thinking.' },
        { point: 'He sees that learning to read and write could make him **respected**. He goes back and returns the money.' },
        { point: 'In the morning, Anil gives him a **50-rupee note**. It is still **wet**. Anil knows, but says nothing.' },
        { heading: 'People' },
        { table: [['Who', 'What they are like'], ['Hari Singh', 'Clever, good at lying, but still able to change'], ['Anil', 'Trusting, careless with money, kind and wise']] },
        { heading: 'For your exam' },
        { remember: 'The wet note proves two things: Hari stole the money, and Anil has forgiven him.' },
        { trap: 'Hari didn\'t go back because he was caught. He chose to go back.' }
    ],
    cards: [
        ['Hari Singh', 'The name the 15-year-old thief gives to Anil'],
        ['Anil', 'A trusting young writer of about 25'],
        ['Why Hari changed his name every month', 'To stay ahead of the police and his old employers'],
        ['How much he stole', '600 rupees'],
        ['Why robbing Anil was difficult', 'Anil trusted him completely'],
        ['Why he went back', 'He wanted to learn to read and write, and to be respected'],
        ['How Anil knew', 'The notes were still wet from the rain'],
        ['Flattery', 'Praise that isn\'t sincere']
    ],
    questions: [
        ['Who tells the story in The Thief\'s Story?', ['The thief', 'Anil', 'A policeman', 'The writer\'s friend'], 0, 'The "I" in the story is Hari Singh.'],
        ['Where did Hari meet Anil?', ['At a station', 'At a wrestling match', 'In a hotel', 'In a school'], 1, 'He started with a little flattery about wrestling.'],
        ['What did Anil offer Hari at first?', ['A good salary', 'A bicycle', 'Food, if he could cook', 'A train ticket'], 2, 'Anil said he couldn\'t pay him.'],
        ['What did Hari really want from Anil\'s teaching?', ['Free books', 'A certificate', 'To become a wrestler', 'To write like an educated man'], 3, 'He thought there would be no limit to what he could do then.'],
        ['Where did Anil keep the money?', ['Under the mattress', 'In a bank', 'In a safe', 'In his shoe'], 0, 'Hari watched him tuck it there.'],
        ['What did Hari think Anil\'s face would show after the theft?', ['Fear', 'Sadness at the loss of trust', 'Anger', 'Nothing'], 1, 'Not for the money, but for the loss of trust.'],
        ['Why did Hari miss the train?', ['He had no ticket', 'It was cancelled', 'He hesitated', 'The police stopped him'], 2, 'He could have jumped on, but for a reason he couldn\'t explain, he didn\'t.'],
        ['How did Anil know about the theft?', ['He was awake', 'A neighbour told him', 'He counted the notes', 'The notes were damp'], 3, 'The rain had soaked them.'],
        ['What did Anil do the next morning?', ['He paid Hari and promised to teach him sentences', 'He called the police', 'He sent him away', 'He shouted at him'], 0, 'He knew, but his face showed nothing.'],
        ['How was Hari\'s last smile different?', ['It was a trick', 'It came by itself', 'It was sad', 'It was proud'], 1, 'For the first time, he smiled without any effort or plan.']
    ],
    written: [
        [3, 'Why did Hari Singh find it hard to rob Anil?', ['Anil was the most trusting person he had met', 'He had even given him a key', 'Robbing a careless man gave him no pleasure']],
        [3, 'What made Hari return the money?', ['He missed the train and had time to think', 'He remembered that Anil was teaching him to write', 'He understood that being respected was better than being rich for a week']],
        [3, 'Why didn\'t Anil hand Hari over to the police?', ['He saw that Hari had brought the money back', 'He believed Hari could change', 'He wanted to give him a second chance']],
        [6, 'Kindness and trust can change people more than punishment. Discuss with The Thief\'s Story.', ['Hari has lied and stolen since he was young', 'Anil feeds, teaches and trusts him', 'The trust makes Hari feel bad about stealing', 'He returns the money by his own choice', 'Anil forgives him silently and starts paying him', 'What might have happened if Anil had called the police']]
    ],
    lesson: {
        cast: {
            hari: { like: 'boy', small: 0, size: 0.9, top: '#8FA36B', low: '#EADFC8', skin: '#B97B4A', voice: 1.2 },
            anil: { like: 'man', skin: '#D09A68', top: '#fff', low: '#5B8DEF', style: 'messy', size: 1.1 },
            wrestler: { like: 'man', top: '#B97B4A', skin: '#B97B4A', low: '#D9483B', tache: '#2B2430', size: 1.05 },
            dog: { kind: 'beast', size: 0.8 }
        },
        cover: { at: 'bedroom', sky: 'dark', hari: '34 sly hold', anil: '76 sleep lie y=-46', things: [['money', 50, 0, 1]] },
        steps: [
            {
                title: 'A thief with a smile',
                say: ['A 15-year-old thief calls himself **Hari Singh** and makes friends with a trusting writer, **Anil**.'],
                see: { kind: 'toon', shots: [
                    ['I was only 15, but I was already a good thief.', { at: 'village', hari: '30 sly in-left' }],
                    ['A young man called Anil was watching a wrestling match. He looked kind and easy to trick.', { do: 'wrestler hit', wrestler: '78 happy up', anil: '54 happy', hari: '26 think sly' }],
                    ['hari: You look a bit like a wrestler yourself!', { hari: '34 happy point' }],
                    ['anil: So do you. What\'s your name?', { anil: '54 happy left' }],
                    ['hari: Hari Singh.', { hari: '34 sly' }],
                    ['That was a lie. I took a new name every month, to stay ahead of the police.', { hari: '34 sly think', things: [['no', 16, 0, 1, 'pop']] }],
                    ['hari: I want to work for you. Can you feed me?', { hari: '36 happy pray', things: [] }],
                    ['anil: If you can cook, then maybe I can feed you.', { anil: '54 happy point left' }]
                ] },
                ask: ['Why did he use a new name every month?', ['He liked new names', 'He forgot the old ones', 'So the police and old employers couldn\'t find him', 'Anil asked him to'], 2, 'Who was looking for him?', 'It kept him one step ahead of the people he had robbed.']
            },
            {
                title: 'Lessons in writing',
                say: ['Hari can\'t cook, but Anil keeps him, and starts to teach him to **write**. He even gives him a key.'],
                see: { kind: 'toon', shots: [
                    ['I had lied about cooking too. Anil gave my first dinner to a stray dog.', { do: 'anil give food dog > dog eat', at: 'kitchen', hari: '30 sad', anil: '60 shock left', dog: '82 happy left', things: [['food', 70, 0, 0.9]] }],
                    ['hari: Please let me stay!', { hari: '34 happy pray' }],
                    ['He laughed, and said he would teach me to cook. And then to write.', { do: 'anil laugh', anil: '58 happy dance left', things: [['book', 46, 0, 1.1, 'pop']], dog: 'off' }],
                    ['I was grateful. If I could write like an educated man, I could become anything.', { do: '-', hari: '34 love think' }],
                    ['I bought the food each day, and kept a rupee for myself. I think he knew.', { do: 'hari hold coins', at: 'market', hari: '50 sly', things: [['coins', 34, 0, 1, 'pop']] }],
                    ['He gave me a key to his door. He was the most trusting man I had ever met.', { do: 'anil give key hari', at: 'room', anil: '56 happy hold left', hari: '34 happy', things: [['key', 46, -70, 0.9, 'pop']] }]
                ] },
                ask: ['What did Hari value most in Anil\'s teaching?', ['Cooking', 'Wrestling', 'Learning to write', 'Free sweets'], 2, 'What could make him an "educated man"?', 'Writing could open a new life for him. Remember this for the ending.']
            },
            {
                title: 'Six hundred rupees',
                say: ['Hari steals **600 rupees** from under the mattress and runs. But he lets the train go.'],
                see: { kind: 'toon', shots: [
                    ['One evening, Anil came home with a bundle of notes, and put it under his mattress.', { do: 'anil hold money > anil bow', at: 'bedroom', anil: '56 happy', hari: '24 sly', things: [['money', 70, -60, 0.8, 'pop']] }],
                    ['That night I crept to the bed. My hand slid under the mattress.', { do: 'hari reach', sky: 'dark', anil: '76 sleep lie y=-46', hari: '54 sly point in-left', things: [] }],
                    ['He sighed and turned over. I crawled out as fast as I could.', { do: 'hari hold money > hari flee', hari: '24 scared left run', things: [['money', 14, 0, 0.8]] }],
                    ['Six hundred rupees! I ran to the station for the Lucknow Express.', { do: 'hari hold money', at: 'rail', sky: 'dark', hari: '30 happy in-left run' }],
                    ['I could have jumped on. But I hesitated, and I can\'t explain why.', { do: '-', hari: '36 think plain' }],
                    ['The train was gone. I was alone, with nowhere to go.', { at: 'night', hari: '50 sad' }]
                ] },
                ask: ['What did Hari do at the station?', ['He caught the train', 'He was arrested', 'He bought a ticket', 'He hesitated and missed the train'], 3, 'Did he really want to leave?', 'Part of him didn\'t want to go. That hesitation is the turning point.']
            },
            {
                title: 'Alone in the rain',
                say: ['Wet and cold, Hari sees that education could bring him **respect**. He goes back and returns the money.'],
                see: { kind: 'toon', shots: [
                    ['It began to rain. My shirt stuck to my skin, and the notes were getting wet.', { at: 'night', sky: 'rain', hari: '46 sad sit', things: [['money', 60, 0, 0.8]] }],
                    ['I thought of Anil\'s face. He wouldn\'t be angry. He would only be sad that I had broken his trust.', { hari: '46 cry sit' }],
                    ['hari: Stealing is simple. But to be a clever and respected man is something else.', { hari: '46 think plain', things: [['bulb', 66, 0, 1, 'pop']] }],
                    ['I went back to his room. I was more afraid than when I stole it.', { at: 'bedroom', sky: 'dark', anil: '76 sleep lie y=-46', hari: '30 scared in-left' }],
                    ['I slipped the notes back under the mattress.', { do: 'hari bow', hari: '54 scared point', things: [['money', 64, -40, 0.7]] }]
                ] },
                ask: ['Why did Hari go back?', ['He wanted to learn and be respected', 'He was hungry', 'The police were near', 'He wanted more money'], 0, 'What could he never get with 600 rupees?', 'Stolen money lasts a week. Learning to write could change his whole life.']
            },
            {
                title: 'The wet note',
                say: ['Anil gives Hari a 50-rupee note. It is **still wet**. He knows, and forgives him without a word.'],
                see: { kind: 'toon', shots: [
                    ['I woke up late. Anil had already made the tea.', { do: 'anil hold tea', at: 'room', anil: '60 happy left', hari: '32 sleepy plain', things: [['tea', 47, 0, 0.9]] }],
                    ['He held out a fifty-rupee note. My heart sank.', { do: 'anil hold money', anil: '56 happy hold left', hari: '32 scared' }],
                    ['anil: I made some money yesterday. Now you\'ll be paid regularly.', { anil: '56 happy point left' }],
                    ['I took the note. It was still wet from the rain.', { do: 'anil give money hari', hari: '34 shock', things: [['drop', 45, -60, 0.6, 'pop']] }],
                    ['anil: Today, we\'ll start writing sentences.', { anil: '56 happy', things: [['book', 46, 0, 1.1, 'pop']] }],
                    ['He knew. But he said nothing. And I smiled, and this time the smile came by itself.', { hari: '34 love', anil: '56 love left' }]
                ] },
                ask: ['What does the wet note tell Hari?', ['It rained in the room', 'The note is fake', 'Anil knows about the theft and has forgiven him', 'Anil washed it'], 2, 'How did the note get wet?', 'It got wet in Hari\'s pocket that night. Anil understands everything.']
            }
        ],
        recap: [
            'Hari is a **15-year-old thief**. The name is a lie.',
            'Anil **trusts** him, feeds him and teaches him to **write**.',
            'He steals **600 rupees**, but misses the train.',
            'He returns the money because he wants **learning and respect**.',
            'The **wet note** shows that Anil knew, and forgave him.'
        ]
    }
});
