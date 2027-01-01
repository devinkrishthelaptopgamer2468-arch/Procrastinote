LearnAdd('english', {
    id: 'f5',
    notes: [
        { heading: 'I. A Baker from Goa, by Lucio Rodrigues' },
        { point: 'The village baker is called a **pader**. Baking bread was brought by the **Portuguese**.' },
        { point: 'He came at least **twice a day**, making a **jhang jhang** sound with his bamboo staff.' },
        { point: 'Children ran for the **bread-bangles**. Loaves were for the elders.' },
        { point: '**Bol** (sweet bread) is a must at weddings, **sandwiches** at engagements, **cakes and bolinhas** at Christmas.' },
        { point: 'He wore a long frock called the **kabai**. He was plump, happy and well-off.' },
        { heading: 'II. Coorg, by Lokesh Abrol' },
        { point: '**Coorg (Kodagu)** is the smallest district of Karnataka, between Mysore and Mangalore. It is famous for **coffee**, spices and rainforests.' },
        { point: 'The best time to visit is **September to March**.' },
        { point: 'The **Kodavu** people are brave and welcoming. They may have come from **Alexander\'s** Greek army or from Arabs. Their long coat is the **kuppia**.' },
        { point: '**General Cariappa**, the first Chief of the Indian Army, was from Coorg. The river **Kaveri** starts here.' },
        { heading: 'III. Tea from Assam, by Arup Kumar Datta' },
        { point: '**Rajvir** visits **Pranjol\'s** home, a tea garden in Assam called **Dhekiabari**.' },
        { table: [['Legend', 'Story'], ['Chinese emperor', 'Leaves fell into his boiling water'], ['Bodhidharma', 'He cut off his eyelids to stay awake, and tea plants grew from them']] },
        { point: 'Tea was first drunk in **China** in 2700 B.C. It came to Europe in the **sixteenth century**, more as medicine.' },
        { heading: 'For your exam' },
        { remember: 'Goa: bread. Coorg: coffee. Assam: tea.' },
        { trap: 'The paders didn\'t go away with the Portuguese. They are still in Goa.' }
    ],
    cards: [
        ['Pader', 'The traditional baker of Goa'],
        ['Kabai', 'The baker\'s long one-piece dress'],
        ['Bol', 'Sweet bread, a must at Goan weddings'],
        ['Kodavus', 'The people of Coorg'],
        ['Kuppia', 'The long black coat worn in Coorg'],
        ['General Cariappa', 'First Chief of the Indian Army, from Coorg'],
        ['Dhekiabari', 'The tea estate Rajvir visits'],
        ['Bodhidharma', 'The Buddhist monk in the Indian legend of tea'],
        ['Martial', 'To do with war and fighting']
    ],
    questions: [
        ['Who is a pader?', ['A baker', 'A priest', 'A fisherman', 'A farmer'], 0, 'That is what bakers are still called in Goa.'],
        ['How did children know the baker was coming?', ['He sang', 'They heard his bamboo staff', 'He rang a bell', 'He shouted'], 1, 'Jhang, jhang!'],
        ['What did the children want most?', ['Loaves', 'Cakes', 'Bread-bangles', 'Sandwiches'], 2, 'The loaves were for the elders.'],
        ['Where did the baker write his accounts?', ['In a book', 'On paper', 'On his basket', 'On a wall, in pencil'], 3, 'He collected the money at the end of the month.'],
        ['Coorg is famous for', ['coffee', 'tea', 'bread', 'silk'], 0, 'The air smells of it.'],
        ['When is the best time to visit Coorg?', ['During the monsoon', 'September to March', 'In May', 'In June'], 1, 'In the monsoon it rains too much for many visitors.'],
        ['Which special right do Kodavus have?', ['Free travel', 'No taxes', 'Keeping firearms without a licence', 'Free land'], 2, 'They have a long tradition of courage.'],
        ['Which river gets its water from Coorg?', ['Ganga', 'Godavari', 'Yamuna', 'Kaveri'], 3, 'It starts in the hills and forests there.'],
        ['Why was Pranjol not excited by the tea garden?', ['He grew up on one', 'He was sleepy', 'He disliked tea', 'He was reading'], 0, 'It was new only for Rajvir.'],
        ['Where was tea first drunk?', ['India', 'China', 'England', 'Japan'], 1, 'The words chai and chini also come from Chinese.']
    ],
    written: [
        [3, 'Why was the baker so important in a Goan village?', ['Bread was needed every day', 'Bol, sandwiches, cakes and bolinhas were a must at functions', 'Children loved him as a friend and guide']],
        [3, 'What do we learn about the people of Coorg?', ['They are brave and independent', 'They welcome guests and love to tell stories of courage', 'They may have come from Greeks or Arabs']],
        [3, 'Tell one legend about how tea was discovered.', ['A Chinese emperor always boiled his water', 'Leaves from the burning twigs fell into the pot', 'The water got a delicious taste']],
        [6, 'India is a land of many flavours. Discuss with the three parts of Glimpses of India.', ['Goa: the baker, his bread and Portuguese traditions', 'Coorg: coffee, forests and brave people', 'Assam: tea gardens as far as you can see', 'Each place has its own work, dress and stories', 'Together they show unity in variety']]
    ],
    lesson: {
        cast: {
            baker: { like: 'man', top: '#fff', robe: '#fff', hat: 'straw', tache: '#2B2430', size: 1.1 },
            kid: { like: 'boy' }, sis: { like: 'girl' },
            kodavu: { like: 'man', top: '#2B2A3A', robe: '#2B2A3A', hat: 'turban', sash: '#D9483B', tache: '#2B2430' },
            monk: { like: 'priest', top: '#D9483B', robe: '#D9483B', beard: '' },
            rajvir: { like: 'boy', small: 0, size: 0.9, top: '#3DB88B', style: 'short' }, pranjol: { like: 'boy', small: 0, size: 0.9, top: '#5B8DEF', style: 'side', hair: '#2B2430' },
            emperor: { like: 'king', skin: '#EBC08D', beard: '#2B2430' }, elephant: { kind: 'beast', top: '#A9B0BD', low: '#7E8696', fat: 1.5, size: 1.5, ears: 'floppy' },
            plucker: { like: 'farmerw' }
        },
        cover: { at: 'teagarden', plucker: '30 happy', rajvir: '56 happy wave', things: [['tea', 76, 0, 1.1]] },
        steps: [
            {
                title: 'The baker of Goa',
                say: ['Every morning, the **jhang jhang** of a bamboo staff tells the children that the baker, the **pader**, is here.'],
                see: { kind: 'toon', shots: [
                    ['Long ago, the Portuguese taught the people of Goa to bake bread. They left, but the bakers stayed.', { do: 'baker hold bread', at: 'shore', baker: '46 happy', things: [['bread', 64, 0, 1.2, 'pop']] }],
                    ['Jhang, jhang! He banged his bamboo on the ground as he walked.', { do: 'baker knock', at: 'village', baker: '40 happy in-left' }],
                    ['kid: The baker is here!', { kid: '78 love in-right run left', sis: '88 love in-right run left' }],
                    ['The loaves were for the elders. The children wanted the bread-bangles.', { do: 'kid jump, sis jump', kid: '62 love up left', sis: '76 love up left', things: [['bread', 51, 0, 0.9, 'pop']] }],
                    ['kid: Brush my teeth first? The tiger never brushes his teeth!', { kid: '62 sly left' }]
                ] },
                ask: ['Why did the children run to the baker?', ['For loaves', 'For bread-bangles', 'For money', 'To help him'], 1, 'Who got the ordinary loaves?', 'The servants bought the loaves. The children only wanted the bangles.']
            },
            {
                title: 'No feast without bread',
                say: ['Weddings need **bol**, engagements need **sandwiches**, and Christmas needs **cakes and bolinhas**.'],
                see: { kind: 'toon', shots: [
                    ['A wedding without sweet bread? Impossible! It is called bol.', { do: 'baker give bread woman', at: 'village', sky: 'party', baker: '30 happy', woman: '58 happy left', things: [['bread', 44, 0, 1, 'pop']] }],
                    ['And at Christmas there must be cakes, and bolinhas.', { things: [['cake', 44, 0, 1, 'pop']] }],
                    ['The baker wrote what people owed him on a wall, in pencil.', { sky: '', at: 'village', baker: '40 plain write' }],
                    ['He was always plump and happy. A baker never went hungry.', { baker: '44 love hips size=1.35', things: [['coins', 64, 0, 0.9, 'pop']] }]
                ] },
                ask: ['What shows that the baker earned well?', ['He had a car', 'He was plump and never starved', 'He wore gold', 'He lived in a palace'], 1, 'How did he and his family look?', 'Their plump, happy look showed that baking paid well.']
            },
            {
                title: 'Coorg, coffee country',
                say: ['**Coorg** has rainforests, coffee, and proud, brave people called **Kodavus**.'],
                see: { kind: 'toon', shots: [
                    ['Between Mysore and Mangalore there is a piece of heaven, called Coorg.', { at: 'forest', kodavu: '40 happy hips' }],
                    ['The air smells of coffee. September to March is the best time to visit.', { things: [['tea', 58, 0, 1.2, 'pop']] }],
                    ['kodavu: Some say we came from Alexander\'s army. Others say from Arabia!', { kodavu: '40 happy point', things: [['sword', 58, 0, 1, 'pop']] }],
                    ['The first Chief of the Indian Army, General Cariappa, came from here.', { kodavu: '30 happy', soldier: '62 happy wave left', things: [['flagpole', 78, 0, 1, 'pop']] }],
                    ['In the river Kaveri, elephants enjoy their bath.', { at: 'river', elephant: '58 love left' }],
                    ['You can climb, raft, or meet monks in red robes from a Tibetan settlement nearby.', { at: 'mountain', monk: '40 happy pray', kodavu: '62 happy wave left' }]
                ] },
                ask: ['Which two stories tell where the Kodavus came from?', ['Greek and Arab', 'Chinese and Roman', 'French and Dutch', 'English and Persian'], 0, 'Think of Alexander, and of the long black coat.', 'One story is about Alexander\'s Greek soldiers. The coat, the kuppia, looks like an Arab one.']
            },
            {
                title: 'Off to Assam',
                say: ['**Rajvir** goes with his friend **Pranjol** to Assam, and sees a sea of tea bushes.'],
                see: { kind: 'toon', shots: [
                    ['Two school friends were on a train to Assam.', { at: 'rail', rajvir: '22 happy', pranjol: '36 happy left' }],
                    ['rajvir: People drink more than eighty crore cups of tea every day!', { rajvir: '22 shock point', things: [['tea', 50, 0, 0.9, 'pop']] }],
                    ['Pranjol read his detective book. He had grown up in a tea garden.', { do: 'pranjol read book', pranjol: '36 plain', things: [['book', 50, 0, 0.9, 'pop']] }],
                    ['rajvir: Look! It\'s green everywhere!', { at: 'teagarden', rajvir: '30 love up', pranjol: '46 happy left' }],
                    ['Women with bamboo baskets were picking the new leaves.', { plucker: '70 happy work left' }]
                ] },
                ask: ['Why was Rajvir excited and not Pranjol?', ['Pranjol was angry', 'Rajvir had never seen a tea garden', 'Rajvir loved trains', 'Pranjol was asleep'], 1, 'Where had Pranjol grown up?', 'For Pranjol, tea gardens were an everyday sight.']
            },
            {
                title: 'How tea was found',
                say: ['Two legends: an **emperor\'s** pot in China, and **Bodhidharma\'s** eyelids in India.'],
                see: { kind: 'toon', shots: [
                    ['rajvir: A Chinese emperor always boiled his drinking water.', { at: 'garden', emperor: '64 plain left', rajvir: '20 happy point', things: [['fire', 46, 0, 0.9]] }],
                    ['One day some leaves fell into the pot. The water tasted wonderful!', { do: 'emperor eat tea', emperor: '64 love left', things: [['fire', 46, 0, 0.9], ['tea', 80, 0, 1, 'pop']] }],
                    ['Our own legend is about a monk, Bodhidharma, who kept falling asleep while meditating.', { do: '-', at: 'temple', priest: '46 sleep sit pray' }],
                    ['He cut off his eyelids. Ten tea plants grew from them, and their leaves drove sleep away.', { do: 'plant grow', priest: '40 shock sit', things: [['plant', 60, 0, 1, 'pop'], ['plant', 74, 0, 0.8, 'pop']] }],
                    ['Tea reached Europe only in the sixteenth century. People there drank it as medicine.', { do: 'euro eat tea', at: 'harbour', euro: '34 happy', things: [['tea', 50, 0, 1, 'pop'], ['medicine', 64, 0, 0.9, 'pop']] }]
                ] },
                ask: ['In both legends, how was tea found?', ['By scientists', 'By traders', 'By farmers', 'By accident'], 3, 'Did the emperor or the monk plan it?', 'Neither of them was looking for tea.']
            }
        ],
        recap: [
            '**Goa**: the pader, bread-bangles, bol and the kabai.',
            '**Coorg**: coffee, Kodavus, General Cariappa, the Kaveri.',
            '**Assam**: Rajvir, Pranjol and the Dhekiabari tea garden.',
            'Tea legends: the **Chinese emperor** and **Bodhidharma**.',
            'Tea was first drunk in **China**, in 2700 B.C.'
        ]
    }
});
