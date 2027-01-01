LearnAdd('english', {
    id: 'f4',
    notes: [
        { heading: 'About the chapter' },
        { point: 'From the diary of **Anne Frank**, a Jewish girl. She got it on her **13th birthday**, 12 June 1942.' },
        { point: 'Later her family hid from the Nazis in Amsterdam. She died in a camp in 1945. Her father, **Otto**, published the diary.' },
        { point: 'Theme: a lonely girl finds a friend in her diary, and uses **humour** to face a strict teacher.' },
        { heading: 'Why she writes' },
        { point: 'She has a loving family and about thirty friends, but **no true friend** she can tell everything to.' },
        { point: 'She believes that **paper has more patience than people**. She calls her diary **Kitty**.' },
        { heading: 'Mr Keesing and the essays' },
        { point: '**Mr Keesing**, the maths teacher, was annoyed because she **talked too much**.' },
        { table: [['Essay', 'What Anne wrote'], ['A Chatterbox', 'Talking is a student\'s habit, and she got it from her mother'], ['An Incorrigible Chatterbox', 'He was satisfied for two lessons'], ['Quack, Quack, Quack, Said Mistress Chatterbox', 'A funny poem, with help from her friend Sanne']] },
        { point: 'The poem is about a father swan who killed his three ducklings because they **quacked too much**.' },
        { point: 'Mr Keesing understood the joke, read it to several classes, and let her talk.' },
        { heading: 'For your exam' },
        { remember: 'Mr Keesing changes from a strict teacher to one who makes jokes.' },
        { trap: 'Anne isn\'t alone. She has people around her, but nobody to confide in.' }
    ],
    cards: [
        ['Kitty', 'The name Anne gave to her diary'],
        ['Why Anne kept a diary', 'She had no true friend to confide in'],
        ['Mr Keesing', 'The strict maths teacher'],
        ['Mrs Kuperus', 'The headmistress Anne loved. Both cried at the farewell'],
        ['Margot', 'Anne\'s elder sister'],
        ['Incorrigible', 'Can\'t be corrected'],
        ['Sanne', 'The friend who helped with the poem'],
        ['Paper has more patience than people', 'A diary listens without getting bored or judging']
    ],
    questions: [
        ['What did Anne name her diary?', ['Kitty', 'Margot', 'Sanne', 'Edith'], 0, 'She wanted the diary to be her friend.'],
        ['Why did Anne feel lonely?', ['She had no family', 'She had no true friend', 'She was new in school', 'She was ill'], 1, 'With her friends she could talk only about ordinary things.'],
        ['When was the diary given to her?', ['On New Year', 'At school', 'On her thirteenth birthday', 'By her grandmother'], 2, 'That was 12 June 1942.'],
        ['What did Mr Keesing teach?', ['English', 'History', 'Science', 'Maths'], 3, 'It was also the only subject Anne wasn\'t sure about.'],
        ['Why did he give her extra homework?', ['She talked too much', 'She was late', 'She failed', 'She copied'], 0, 'He had warned her several times.'],
        ['How did Anne defend talking in her first essay?', ['It is good for health', 'She got the habit from her mother', 'Teachers talk too', 'It is her right'], 1, 'She called it an inherited trait.'],
        ['What was special about her third essay?', ['It was very short', 'It was in Dutch', 'It was a poem', 'She didn\'t write it'], 2, 'Her friend Sanne helped her.'],
        ['What happened to the ducklings in the poem?', ['They flew away', 'They got lost', 'They became swans', 'Their father killed them for quacking'], 3, 'It was a joke about a strict teacher.'],
        ['How did Mr Keesing react to the poem?', ['He took it well and read it to other classes', 'He was furious', 'He complained to her father', 'He ignored it'], 0, 'After that she could talk in class.'],
        ['Who published the diary?', ['Margot', 'Her father, Otto Frank', 'Mr Keesing', 'Mrs Kuperus'], 1, 'He was the only one of the group to survive.']
    ],
    written: [
        [3, 'Why does Anne want to keep a diary?', ['She has no true friend', 'She needs to share her feelings', 'She feels paper has more patience than people']],
        [3, 'How did Anne justify her talking in her essay?', ['Talking is a student\'s trait', 'She would try to control it', 'Her mother talked as much, and inherited habits can\'t be cured']],
        [3, 'What made Mr Keesing allow Anne to talk in class?', ['Her poem was funny and clever', 'He understood the joke about strictness', 'He even read it to other classes']],
        [6, 'Humour can solve a problem better than anger. Discuss with Anne and Mr Keesing.', ['Anne is punished with essays, but doesn\'t get angry', 'She writes clever arguments', 'She turns the third topic into a funny poem', 'The poem gently shows him his mistake', 'He laughs and changes', 'Respect grows on both sides']]
    ],
    lesson: {
        cast: {
            anne: { like: 'girl', skin: '#F2C9A0', hair: '#33262A', top: '#5B8DEF', dress: '#5B8DEF', style: 'long', small: 0, size: 0.88 },
            keesing: { like: 'old', skin: '#F2C9A0', top: '#59482F', tie: '#D9483B' },
            sanne: { like: 'girl', skin: '#F2C9A0', hair: '#C98E3E', top: '#3DB88B', dress: '#3DB88B', small: 0, size: 0.88 },
            otto: { like: 'boss', skin: '#F2C9A0', style: 'bald' },
            margot: { like: 'eurow', apron: '', hair: '#33262A', glasses: 1, bindi: 0 },
            swan: { kind: 'bird', top: '#fff', low: '#D5DBE5', size: 1.5 }, duck: { kind: 'bird', top: '#FFD23F', low: '#E0A92E', size: 0.7 }
        },
        cover: { at: 'bedroom', sky: 'late', anne: '36 happy write', things: [['book', 54, 0, 1.2]] },
        steps: [
            {
                title: 'A friend called Kitty',
                say: ['Anne is 13. She has a family and many friends, but no **true friend**. So she writes to her diary, **Kitty**.'],
                see: { kind: 'toon', shots: [
                    ['On her thirteenth birthday, Anne Frank was given a diary.', { do: 'otto give book anne', at: 'room', anne: '40 happy', otto: '66 love left', things: [['book', 53, 0, 1, 'pop']] }],
                    ['anne: Who will care about the thoughts of a thirteen-year-old girl?', { otto: 'off', anne: '40 think plain' }],
                    ['She had loving parents, a sister, and about thirty friends.', { at: 'class', anne: '40 happy', margot: '20 happy', sanne: '60 happy left', boy: '78 happy left' }],
                    ['But there was nobody she could tell everything to.', { at: 'bedroom', anne: '36 sad sit' }],
                    ['anne: Paper has more patience than people. Dear Kitty, you\'ll be my friend!', { anne: '36 love write', things: [['book', 52, 0, 1.2, 'pop']] }]
                ] },
                ask: ['What did Anne not have?', ['Parents', 'A sister', 'A true friend', 'A home'], 2, 'Who could she tell her secrets to?', 'She had many people around her, but nobody she could really confide in.']
            },
            {
                title: 'Her story so far',
                say: ['Anne was born in **Frankfurt**. Her family moved to **Holland**. She loved her grandmother, who died in 1942.'],
                see: { kind: 'toon', shots: [
                    ['Anne tells Kitty about her life. She was born in Frankfurt, in Germany, in 1929.', { at: 'town', anne: '40 happy', margot: '58 happy left' }],
                    ['The family moved to Holland. Anne arrived last, as a birthday present for Margot!', { at: 'room', margot: '64 shock left', anne: '40 happy up', sky: 'party', things: [['cake', 80, 0, 1]] }],
                    ['She cried when she said goodbye to her headmistress. Both of them did.', { do: 'anne hug teacher', at: 'class', anne: '40 cry', teacher: '60 cry left' }],
                    ['Then her grandmother died. Anne lit a candle for her on her next birthday.', { at: 'room', sky: 'late', anne: '40 sad pray', things: [['cake', 58, 0, 1]] }]
                ] },
                ask: ['Why does she tell Kitty about her family?', ['It was homework', 'Kitty asked', 'She was bored', 'A new friend needs to know who she is'], 3, 'What do you tell a new friend first?', 'She treats the diary like a real friend who doesn\'t know her yet.']
            },
            {
                title: 'The chatterbox',
                say: ['Mr Keesing is annoyed because Anne talks. He makes her write an essay on **A Chatterbox**.'],
                see: { kind: 'toon', shots: [
                    ['Anne got on well with all nine of her teachers. Except Mr Keesing, who taught maths.', { at: 'class', keesing: '70 angry left', anne: '34 happy', sanne: '20 happy' }],
                    ['anne: And then she said, and then I said...', { anne: '34 happy left' }],
                    ['keesing: Anne Frank! Write an essay. The title is, A Chatterbox.', { keesing: '66 angry point left', anne: '34 shock right' }],
                    ['She chewed her pen and thought. Then she had an idea.', { do: 'anne think', at: 'bedroom', sky: 'late', anne: '40 think plain', things: [['bulb', 58, 0, 1, 'pop']] }],
                    ['anne: My mother talks as much as I do. It runs in the family. There\'s no cure!', { anne: '40 sly write', things: [['scroll', 60, 0, 1, 'pop']] }],
                    ['Mr Keesing had a good laugh.', { at: 'class', keesing: '60 love', anne: '34 happy' }]
                ] },
                ask: ['What was her clever argument?', ['Talking is healthy', 'She inherited it from her mother', 'Mr Keesing talks too', 'She was only counting'], 1, 'Can you cure something that runs in the family?', 'She said it was inherited, so nothing much could be done about it.']
            },
            {
                title: 'Quack, quack, quack!',
                say: ['For the third essay, Anne writes a **funny poem**. Mr Keesing laughs, and lets her talk.'],
                see: { kind: 'toon', shots: [
                    ['She kept talking. So there was a second essay. And then a third.', { do: 'anne write', at: 'class', anne: '34 happy left', sanne: '20 happy', keesing: '66 angry hips left' }],
                    ['keesing: Write about this. Quack, quack, quack, said Mistress Chatterbox!', { keesing: '66 sly point left', anne: '34 shock' }],
                    ['The whole class laughed. And so did Anne.', { do: 'anne laugh, sanne laugh', crowd: '', anne: '34 happy', sanne: '20 love', keesing: '66 sly left' }],
                    ['Her friend Sanne helped her write it as a poem.', { do: 'anne write', at: 'room', anne: '38 happy write', sanne: '62 happy point left', things: [['book', 50, 0, 0.9, 'pop']] }],
                    ['It was about a mother duck, and a father swan who couldn\'t stand the quacking of his three ducklings.', { at: 'river', swan: '66 angry left', duck: '26 happy', things: [['no', 46, 0, 0.7, 'pop']] }],
                    ['Mr Keesing understood the joke. He read it to the class, and to other classes too.', { do: 'keesing read scroll', at: 'class', keesing: '60 love hold', anne: '34 love', things: [['scroll', 74, 0, 0.9, 'pop']] }],
                    ['After that, Anne could talk in class. And Mr Keesing began to make jokes.', { do: 'keesing laugh, anne laugh', keesing: '60 happy dance', anne: '34 love dance' }]
                ] },
                ask: ['Who was the father swan in the poem really?', ['Otto Frank', 'The headmistress', 'Mr Keesing', 'Anne'], 2, 'Who couldn\'t stand the talking?', 'The poem gently showed Mr Keesing that he was being too harsh.']
            },
            {
                title: 'Why we remember her',
                say: ['Anne\'s family had to **hide** from the Nazis. She didn\'t survive, but her diary did.'],
                see: { kind: 'toon', shots: [
                    ['Anne\'s family was Jewish. When the Nazis took over Holland, they were in danger.', { at: 'town', sky: 'dark', anne: '40 scared', margot: '26 scared', otto: '56 scared left' }],
                    ['For two years they hid in secret rooms in her father\'s office building. Anne kept writing.', { do: '-', at: 'office', sky: 'dark', anne: '40 plain write', things: [['book', 54, 0, 1]] }],
                    ['They were found and taken to camps. Anne died there in 1945. She was only fifteen.', { at: 'night', things: [['heart', 50, 0, 1]] }],
                    ['Her father was the only one to return. He published her diary, and the whole world read it.', { do: 'otto read book', at: 'globe', otto: '20 sad', things: [['book', 50, -60, 1.6, 'pop']] }]
                ] },
                ask: ['Was Anne right that nobody would care about her thoughts?', ['Yes, nobody read them', 'Only her father read them', 'No, millions of people read her diary', 'The diary was lost'], 2, 'What did her father do?', 'It became one of the most widely read books in the world.']
            }
        ],
        recap: [
            'The diary is **Kitty**, the true friend Anne never had.',
            '**Paper has more patience than people.**',
            '**Mr Keesing** gave her three essays for talking.',
            'Her **duck poem** made him laugh and change.',
            'Her father, **Otto**, published the diary.'
        ]
    }
});
