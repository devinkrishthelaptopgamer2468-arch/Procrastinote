LearnAdd('english', {
    id: 'f7',
    notes: [
        { heading: 'About the story' },
        { point: 'Written in Tamil by **Vallikkannan**, translated by K.S. Sundaram.' },
        { point: 'Theme: **curiosity and growing up**. A child goes to see the world, and meets **death** for the first time.' },
        { heading: 'What happens' },
        { point: '**Valli** (Valliammai) is **eight**. She watches the village bus every day, and longs to ride on it.' },
        { point: 'She listens to people and finds out: the town is **6 miles** away, the fare is **30 paise**, the trip takes **45 minutes**.' },
        { point: 'She saves **60 paise** by not buying toys, sweets or a ride on the merry-go-round.' },
        { point: 'She goes while her mother **naps**, from one to four. The jolly conductor calls her **madam**.' },
        { point: 'She laughs as a **young cow** runs in front of the bus. In town, she stays in the bus and won\'t take a free drink.' },
        { point: 'On the way back she sees the same cow **dead** on the road. She doesn\'t look out any more.' },
        { point: 'At home, her mother speaks of things that happen without our knowledge. Valli smiles at her **secret**.' },
        { heading: 'For your exam' },
        { remember: 'The cow is the turning point: from joy to understanding death.' },
        { trap: 'She needed 60 paise in all: 30 to go and 30 to come back.' }
    ],
    cards: [
        ['Valli\'s age', 'Eight'],
        ['Valli\'s favourite pastime', 'Standing at the front door, watching the street'],
        ['The bus fare', '30 paise one way'],
        ['How she saved money', 'She gave up sweets, toys, balloons and the merry-go-round'],
        ['Why the conductor called her madam', 'She acted like a grown-up'],
        ['Why she stopped looking out on the way back', 'She had seen the young cow lying dead'],
        ['Why she refused the cold drink', 'She was proud and didn\'t want favours'],
        ['Haughtily', 'Proudly, as if better than others']
    ],
    questions: [
        ['What was Valli\'s greatest wish?', ['To ride on the bus', 'To go to school', 'To buy a doll', 'To visit her aunt'], 0, 'She watched it every day.'],
        ['How did she learn about the journey?', ['From a book', 'By listening and asking small questions', 'From her mother', 'From the driver'], 1, 'She planned it for many days.'],
        ['How much money did she save?', ['30 paise', '1 rupee', '60 paise', '45 paise'], 2, '30 paise each way.'],
        ['When did she go?', ['At night', 'In the morning', 'On a holiday', 'While her mother was asleep'], 3, 'Her mother slept from about one to four.'],
        ['What did she say when a man called her a child?', ['That she had paid like everyone else', 'That she was ten', 'That she was lost', 'Nothing'], 0, 'She said there was no child on the bus.'],
        ['What made her laugh until she cried?', ['The conductor\'s joke', 'A cow running in front of the bus', 'A clown', 'An old woman'], 1, 'The more the driver honked, the faster it ran.'],
        ['Why didn\'t she get off in the town?', ['She was sick', 'It was raining', 'She was afraid to go alone', 'She had no shoes'], 2, 'She only wanted the bus ride.'],
        ['What did she see on the way back?', ['A fair', 'A train', 'Her friend', 'The young cow, dead'], 3, 'It had been hit by a fast vehicle.'],
        ['How did she feel then?', ['Sad and frightened', 'Angry', 'Bored', 'Happy'], 0, 'The memory haunted her.'],
        ['Why did Valli smile at the end?', ['She got a gift', 'Nobody knew about her journey', 'Her aunt left', 'She forgot the cow'], 1, 'Her mother didn\'t know how true her own words were.']
    ],
    written: [
        [3, 'How did Valli plan her bus ride?', ['She listened to people and learned the fare and time', 'She saved 60 paise and gave up small treats', 'She chose the hours when her mother slept']],
        [3, 'Why did the conductor call Valli madam?', ['She behaved and spoke like a grown-up', 'She refused help', 'He was jolly and liked to joke']],
        [3, 'How did the dead cow change Valli?', ['She had laughed at it only a little while before', 'She was sad and stopped looking out', 'She understood that life can end suddenly']],
        [6, 'Valli\'s journey is also a journey of growing up. Discuss.', ['She has a dream and plans it carefully', 'She controls her wish for toys and rides', 'She travels alone and is polite but proud', 'She knows her limits: she stays in the bus in town', 'She meets death for the first time', 'She keeps her secret and understands more than adults think']]
    ],
    lesson: {
        cast: {
            valli: { like: 'girl', top: '#FFB84D', dress: '#FFB84D' },
            cond: { like: 'man', top: '#C9A46A', low: '#8E7350', hat: 'topi', tache: '#2B2430' },
            uncle: { like: 'old', skin: '#C98A5B' }, granny: { like: 'woman', hair: '#EDF2FA', top: '#8C5BD0', dress: '#8C5BD0' },
            amma: { like: 'woman', top: '#3DB88B', dress: '#3DB88B' }, aunt: { like: 'woman' },
            cow: { kind: 'beast', top: '#F3EDE2', low: '#B98A62', ears: 'floppy', horns: 1, size: 1 }
        },
        cover: { at: 'bus', valli: '36 love up', cond: '64 happy left' },
        steps: [
            {
                title: 'The wish',
                say: ['Eight-year-old **Valli** watches the bus every day. She wants to ride it, just once.'],
                see: { kind: 'toon', shots: [
                    ['Valli was eight. She had no friends of her age, so she stood at the door and watched the street.', { at: 'village', valli: '30 happy' }],
                    ['Every hour, the town bus came by. It was the best thing of all!', { at: 'road', valli: '14 love up' }],
                    ['valli: I want to ride on that bus. Just once!', { valli: '14 love pray' }],
                    ['She listened to the grown-ups. Thirty paise to the town. Forty-five minutes.', { at: 'village', valli: '26 think plain', uncle: '58 happy', aunt: '76 happy left', things: [['clock', 42, 0, 0.8, 'pop']] }],
                    ['At the fair, she didn\'t buy sweets, or a toy, or a ride. She saved every coin.', { do: 'valli hold coins', at: 'market', valli: '46 sad hold', things: [['coins', 60, 0, 0.8, 'pop']] }]
                ] },
                ask: ['How did Valli pay for the trip?', ['Her father gave her the money', 'She found it', 'She saved sixty paise', 'The conductor paid'], 2, 'What did she not buy at the fair?', 'She gave up all small pleasures until she had the fare for both ways.']
            },
            {
                title: 'Stop the bus!',
                say: ['While her mother sleeps, Valli gets on. The jolly **conductor** calls her madam.'],
                see: { kind: 'toon', shots: [
                    ['One afternoon, her mother lay down for her nap. Valli slipped out.', { do: 'valli leave', at: 'bedroom', amma: '74 sleep lie y=-46', valli: '30 sly run left' }],
                    ['valli: Stop the bus! Stop the bus!', { at: 'road', valli: '14 happy up' }],
                    ['cond: Make way for madam, please!', { at: 'bus', cond: '64 happy left', valli: '30 plain in-left' }],
                    ['uncle: Sit down, child. You could fall.', { uncle: '84 plain left', valli: '34 happy up y=-50' }],
                    ['valli: There is no child here. I have paid thirty paise, like everyone else!', { valli: '34 angry hips y=-50' }],
                    ['Everyone laughed. In the end, Valli laughed too.', { valli: '34 happy', cond: '60 love left', uncle: '84 happy left' }]
                ] },
                ask: ['Why did Valli dislike being called a child?', ['She wanted to be treated as a grown-up', 'She was fifteen', 'She was shy', 'She didn\'t hear well'], 0, 'What did she say about her fare?', 'She had planned and paid for everything herself, and was proud of it.']
            },
            {
                title: 'Green, green, green',
                say: ['She sees fields, mountains, shops, and a funny **young cow** running in front of the bus.'],
                see: { kind: 'toon', shots: [
                    ['Outside there were palm trees, blue mountains, and green fields as far as she could see.', { do: 'valli look', at: 'mountain', valli: '40 love up' }],
                    ['Then a young cow ran down the middle of the road, right in front of the bus!', { at: 'road', cow: '20 happy run' }],
                    ['The driver honked. The more he honked, the faster it ran.', { do: 'cow flee', cow: '12 shock run dance left' }],
                    ['Valli laughed until there were tears in her eyes.', { at: 'bus', valli: '40 love dance', cond: '66 happy left' }],
                    ['cond: Madam, save some of that laughter for tomorrow!', { cond: '66 love left' }]
                ] },
                ask: ['What made her laugh so much?', ['The conductor fell', 'The cow running faster and faster', 'A man\'s hat flew off', 'A clown'], 1, 'What was in front of the bus?', 'Remember this happy cow. The writer uses it again.']
            },
            {
                title: 'In the town',
                say: ['In town she **stays in the bus**. She won\'t take a free drink. She buys her ticket home.'],
                see: { kind: 'toon', shots: [
                    ['A train thundered past. Then came big, bright shops, and crowds of people.', { do: 'valli look', at: 'town', crowd: 'up', valli: '46 shock' }],
                    ['cond: We are here, madam. Aren\'t you getting off?', { at: 'bus', crowd: '', cond: '64 happy left', valli: '36 plain' }],
                    ['valli: No. I\'m going back on this same bus. Here are thirty paise.', { valli: '36 happy point', things: [['coins', 50, 0, 0.8, 'pop']] }],
                    ['cond: Shall I bring you a cold drink? It won\'t cost you anything.', { cond: '64 happy hold left', things: [] }],
                    ['valli: No, thank you. Just give me my ticket.', { valli: '36 plain hips' }]
                ] },
                ask: ['What does refusing the drink show?', ['She wasn\'t thirsty', 'She was angry', 'She disliked cold drinks', 'She was proud and careful'], 3, 'Did she want favours from others?', 'She only wanted what she had paid for.']
            },
            {
                title: 'The same cow',
                say: ['On the way home, the young cow lies **dead** by the road. Valli\'s joy is gone.'],
                see: { kind: 'toon', shots: [
                    ['On the way back, everything was just as wonderful.', { at: 'bus', valli: '40 love up', cond: '66 happy left' }],
                    ['Then she saw something lying at the side of the road.', { do: '-', at: 'road', cow: '20 sleep lie' }],
                    ['valli: Is that the same cow?', { at: 'bus', valli: '40 shock', cond: '66 sad left' }],
                    ['The conductor nodded. A moment ago, it had been so beautiful and full of life.', { do: 'cond nod', valli: '40 cry', cond: '66 sad left' }],
                    ['She didn\'t look out of the window any more.', { valli: '40 sad sit' }],
                    ['At home, her mother was talking to her aunt.', { at: 'room', amma: '58 plain', aunt: '78 happy left', valli: '24 plain in-left' }],
                    ['amma: So many things happen in the world, and we don\'t even know about them.', { amma: '58 think plain' }],
                    ['valli: Oh, yes!', { valli: '26 sly' }]
                ] },
                ask: ['What did Valli learn from the cow?', ['Cows are dangerous', 'Life can end suddenly', 'Buses are slow', 'Never go out'], 1, 'How did the cow change in one hour?', 'It was her first meeting with death, and a part of growing up.']
            }
        ],
        recap: [
            '**Valli**, 8, dreams of a bus ride and plans it alone.',
            'Fare: **30 paise** each way. She saves **60**.',
            'The conductor calls her **madam**.',
            'The happy cow on the way is **dead** on the way back.',
            'She keeps her journey a **secret**.'
        ]
    }
});
