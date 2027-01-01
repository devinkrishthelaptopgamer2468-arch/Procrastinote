LearnAdd('english', {
    id: 'f8',
    notes: [
        { heading: 'About the chapter' },
        { point: 'The life of **Gautama Buddha**, and the story of a mother who learned to accept **death**.' },
        { heading: 'From prince to Buddha' },
        { point: 'Born as **Prince Siddhartha Gautama** in northern India. He married a princess, had a son, and lived in comfort.' },
        { point: 'At about 25 he saw **a sick man, an old man, a funeral** and **a monk** begging. He left to find out why there is sorrow.' },
        { point: 'He wandered for **seven years**, then sat under a peepal tree. After **seven days** he was enlightened. He called it the **Bodhi Tree**.' },
        { point: 'He gave his **first sermon at Benares**, on the Ganges.' },
        { heading: 'Kisa Gotami' },
        { point: 'Her only son died. She went from house to house, asking for **medicine**.' },
        { point: 'The Buddha asked her for a handful of **mustard seed**, from a house where **nobody had ever died**.' },
        { point: 'She found no such house. She saw the city lights flicker and go out, like human lives, and understood that **death comes to all**.' },
        { heading: 'What the Buddha taught' },
        { point: 'Life is short, troubled and mixed with pain. Lives are like **ripe fruit** that will fall, and **clay pots** that will break.' },
        { point: 'Weeping doesn\'t bring back the dead. It only makes the living ill. **Peace** comes when we draw out the arrow of grief.' },
        { heading: 'For your exam' },
        { remember: 'The Buddha didn\'t argue with her. He let her find the truth for herself.' },
        { trap: 'She did get mustard seed offered at every house. The condition was the problem.' }
    ],
    cards: [
        ['Siddhartha Gautama', 'The prince who became the Buddha'],
        ['Bodhi Tree', 'The peepal tree under which he was enlightened'],
        ['Benares', 'Where he gave his first sermon'],
        ['Kisa Gotami', 'A mother who lost her only son'],
        ['What the Buddha asked for', 'Mustard seed from a house where nobody had died'],
        ['What the city lights showed her', 'Lives flicker for a while and then go out'],
        ['Mortals', 'Those who must die: all human beings'],
        ['Lamentation', 'Loud weeping and sorrow']
    ],
    questions: [
        ['What was the Buddha\'s name as a prince?', ['Siddhartha Gautama', 'Sakyamuni', 'Ashoka', 'Bodhidharma'], 0, 'He lived in a palace until he was about 25.'],
        ['What did he see that changed his life?', ['A battle', 'A sick man, an old man, a funeral and a monk', 'A great flood', 'A poor farmer'], 1, 'He had never been allowed to see suffering before.'],
        ['How long did he wander?', ['Seven days', 'One year', 'Seven years', 'Forty years'], 2, 'Then he sat under a peepal tree for seven days.'],
        ['Where was the first sermon given?', ['Bodh Gaya', 'Delhi', 'Patna', 'Benares'], 3, 'It is a holy city on the Ganges.'],
        ['What did Kisa Gotami first ask her neighbours for?', ['Medicine for her son', 'Food', 'Money', 'Mustard seed'], 0, 'They thought she had lost her senses.'],
        ['What was special about the mustard seed?', ['It had to be black', 'It had to come from a house without any death', 'It had to be old', 'It had to be bought'], 1, 'No house could meet that condition.'],
        ['What did the lights of the city make her think of?', ['Stars', 'A festival', 'Human lives', 'Her home'], 2, 'They shine for a while and then go out.'],
        ['Why did she call herself selfish?', ['She kept the seeds', 'She was rude', 'She wanted money', 'She thought only of her own grief'], 3, 'Everyone around her had lost someone too.'],
        ['What did the Buddha compare lives to?', ['Ripe fruit and clay pots', 'Rivers and seas', 'Birds and trees', 'Gold and silver'], 0, 'Fruit falls and pots break.'],
        ['How can we find peace, according to the Buddha?', ['By weeping', 'By giving up grief', 'By travelling', 'By forgetting people'], 1, 'He says we should draw out the arrow of sorrow.']
    ],
    written: [
        [3, 'Why did the Buddha send Kisa Gotami to look for mustard seed?', ['It had to be from a house where nobody had died', 'He wanted her to find the truth herself', 'She learned that death comes to every family']],
        [3, 'What did Kisa Gotami understand while watching the city lights?', ['Lives flicker and go out like lamps', 'Death is common to all', 'She had been selfish in her grief']],
        [3, 'What does the Buddha say about weeping for the dead?', ['It can\'t bring them back', 'It makes a person ill and gives more pain', 'Peace comes to those who overcome sorrow']],
        [6, 'Death is certain, so wise people don\'t grieve. Discuss with The Sermon at Benares.', ['Kisa Gotami couldn\'t accept her son\'s death', 'Every house she visited had lost someone', 'Fruits fall, pots break, and people die', 'Weeping only harms the living', 'Accepting the truth brings peace', 'How we can support someone who is sad']]
    ],
    lesson: {
        cast: {
            prince: { like: 'king', skin: '#C98A5B', beard: '', top: '#F0A03C', robe: '#F0A03C' },
            buddha: { like: 'priest', skin: '#C98A5B', beard: '', style: 'bun', hair: '#2B2430', top: '#F0A03C', robe: '#F0A03C' },
            kisa: { like: 'woman', top: '#5B8DEF', dress: '#5B8DEF', sash: '#fff' },
            monk: { like: 'priest', beard: '' }, sick: { like: 'man', top: '#C9B79C', low: '#8C7A5E' },
            neigh: { like: 'farmerw' }, grandpa: { like: 'old', skin: '#C98A5B' }
        },
        cover: { at: 'temple', buddha: '40 happy sit pray', kisa: '66 sad pray left' },
        steps: [
            {
                title: 'The prince who saw sorrow',
                say: ['Prince **Siddhartha** lived in comfort. One day he saw sickness, old age and death, and left his palace.'],
                see: { kind: 'toon', shots: [
                    ['Prince Siddhartha had everything. A palace, a wife, and a son.', { at: 'palace', prince: '40 happy', woman: '60 happy left' }],
                    ['Everyone made sure that he never saw any suffering.', { prince: '40 plain think' }],
                    ['One day, while hunting, he saw a sick man. And then a very old man.', { do: 'prince look', at: 'forest', prince: '24 shock', sick: '58 cry lie', grandpa: '80 sad left' }],
                    ['Then a funeral. And last, a monk begging for food.', { do: '-', sick: 'off', grandpa: 'off', monk: '66 plain pray left', things: [['dead', 82, 0, 0.9, 'pop']] }],
                    ['prince: Why is there so much sorrow? I must find out.', { prince: '24 sad think' }]
                ] },
                ask: ['Why did the prince leave his palace?', ['To find a new kingdom', 'To understand human sorrow', 'He was sent away', 'To go hunting'], 1, 'What had he seen on his way?', 'He had seen suffering for the first time, and wanted to know why it exists.']
            },
            {
                title: 'Under the peepal tree',
                say: ['After seven years of wandering, he sat under a tree and was **enlightened**. He became the **Buddha**.'],
                see: { kind: 'toon', shots: [
                    ['He wandered for seven years, looking for an answer.', { do: 'monk look', at: 'mountain', monk: '40 sad in-left' }],
                    ['Then he sat down under a peepal tree. He promised to stay until he understood.', { at: 'green', buddha: '76 plain sit pray left' }],
                    ['After seven days, the truth came to him.', { buddha: '76 love sit pray left', things: [['bulb', 56, 0, 1.2, 'pop']] }],
                    ['Now he was the Buddha, the one who is awake.', { buddha: '60 happy stand' }],
                    ['He gave his first sermon in Benares, by the holy river Ganges.', { do: '-', at: 'river', buddha: '26 happy point', farmer: '62 happy pray left', woman: '76 happy pray left' }]
                ] },
                ask: ['What does Buddha mean?', ['The king', 'The teacher', 'The enlightened one', 'The poor man'], 2, 'What happened to him under the tree?', 'It means the awakened or enlightened one.']
            },
            {
                title: 'A mother\'s grief',
                say: ['**Kisa Gotami\'s** only son has died. She begs everyone for medicine. The Buddha asks her for **mustard seed**.'],
                see: { kind: 'toon', shots: [
                    ['Kisa Gotami had only one son. And he died.', { at: 'village', kisa: '40 cry hug' }],
                    ['kisa: Please, give me medicine for my boy!', { kisa: '34 cry pray', neigh: '64 sad left' }],
                    ['neigh: Poor woman. She has lost her senses. The boy is dead.', { neigh: '64 sad left' }],
                    ['A kind man sent her to the Buddha.', { at: 'temple', buddha: '66 happy sit left', kisa: '32 cry pray in-left' }],
                    ['buddha: Bring me a handful of mustard seed. But it must come from a house where nobody has died.', { buddha: '66 plain sit point left', kisa: '32 shock', things: [['sack', 50, 0, 0.7, 'pop']] }]
                ] },
                ask: ['What was the condition for the mustard seed?', ['From a house where nobody had died', 'From a king', 'It must be white', 'Bought with gold'], 0, 'Is there any such house?', 'The Buddha knew there was none. He wanted her to discover it.']
            },
            {
                title: 'From door to door',
                say: ['Every house has seed. But in every house, **somebody has died**.'],
                see: { kind: 'toon', shots: [
                    ['neigh: Mustard seed? Of course. Take it!', { at: 'village', neigh: '64 happy hold left', kisa: '34 happy' }],
                    ['kisa: Has anyone died in your family?', { kisa: '34 plain' }],
                    ['neigh: Oh, many. Please don\'t remind us.', { neigh: '64 cry left', kisa: '34 sad' }],
                    ['She went to the next house, and the next. It was the same everywhere.', { do: 'kisa walk 54 > kisa knock', neigh: 'off', farmer: '66 sad left', girl: '80 sad left', kisa: '34 sad' }],
                    ['Tired, she sat down by the road, and watched the lights of the city.', { at: 'night', kisa: '46 sad sit' }],
                    ['They shone for a while. Then they went out, one by one.', { do: '-', sky: 'dark' }],
                    ['kisa: Our lives are like that. How selfish I was in my grief! Death comes to everyone.', { sky: '', kisa: '46 think plain sit', things: [['bulb', 64, 0, 0.9, 'pop']] }]
                ] },
                ask: ['What did she learn from the houses?', ['People are unkind', 'Seeds are rare', 'Nobody helps the poor', 'Every family has lost someone'], 3, 'What was the answer at each door?', 'She wasn\'t alone in her sorrow. Death is common to all.']
            },
            {
                title: 'The arrow of sorrow',
                say: ['The Buddha teaches: fruit falls, pots break, people die. **Peace** comes when we let go of grief.'],
                see: { kind: 'toon', shots: [
                    ['buddha: Ripe fruit must fall. Clay pots must break one day.', { at: 'temple', buddha: '34 happy sit', kisa: '68 plain sit left', things: [['sack', 52, 0, 0.7, 'pop']] }],
                    ['buddha: Young or old, foolish or wise, all of us must die.', { buddha: '34 plain sit point', things: [] }],
                    ['Weeping can\'t bring anyone back. It only makes the living sick.', { kisa: '68 cry sit left' }],
                    ['buddha: Pull out the arrow of sorrow, and you will find peace.', { buddha: '34 love sit pray', things: [['heart', 52, 0, 1, 'pop']] }],
                    ['And Kisa Gotami was calm at last.', { kisa: '68 happy pray left' }]
                ] },
                ask: ['What does the Buddha say about weeping?', ['It is a duty', 'It makes the pain greater', 'It brings luck', 'It pleases the dead'], 1, 'Does it change anything for the dead person?', 'It can\'t save the dead, and it harms the living.']
            }
        ],
        recap: [
            '**Siddhartha** left his palace after seeing sorrow.',
            'He was enlightened under the **Bodhi Tree**.',
            '**Kisa Gotami** looked for **mustard seed** from a house without death.',
            'She learned that **death comes to all**.',
            '**Peace** comes when we accept this truth.'
        ]
    }
});
