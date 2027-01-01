LearnAdd('english', {
    id: 's6',
    notes: [
        { heading: 'About the chapter' },
        { point: 'Written by **Robert W. Peterson**. The true story of the scientist **Richard Ebright**.' },
        { point: 'Theme: **curiosity**, hard work and the will to win for the right reasons make a scientist.' },
        { heading: 'His journey' },
        { table: [['Stage', 'What he did'], ['Kindergarten', 'Began collecting butterflies'], ['By second grade', 'Had all 25 kinds found near his home'], ['Then', 'Read The Travels of Monarch X and tagged butterflies for Dr Urquhart'], ['Seventh grade', 'Lost at the science fair. He had only shown slides'], ['Eighth grade', 'Tested what kills monarch caterpillars, and won'], ['High school', 'Found that the gold spots on the pupa make a hormone'], ['College (Harvard)', 'A new theory on how cells read their DNA']] },
        { heading: 'People who helped' },
        { point: 'His **mother** bought him tools and books, and learned with him every evening.' },
        { point: '**Dr Urquhart** sent ideas for experiments. **Mr Weiherer**, his social studies teacher, opened his mind to new ideas.' },
        { heading: 'For your exam' },
        { remember: 'The recipe: a first-rate mind, curiosity, and the will to win for the right reasons.' },
        { trap: 'He lost his first science fair. A neat display isn\'t an experiment.' }
    ],
    cards: [
        ['Richard Ebright', 'An American scientist who began with butterflies'],
        ['The Travels of Monarch X', 'The book that opened the world of science to him'],
        ['Dr Urquhart', 'The scientist who studied butterfly journeys'],
        ['Why he lost the first science fair', 'He showed slides, not a real experiment'],
        ['The gold spots on a monarch pupa', 'They make a hormone the butterfly needs to grow'],
        ['Viceroy butterfly', 'It looks like the monarch, which helps it escape birds'],
        ['Mr Weiherer', 'His social studies teacher'],
        ['DNA', 'The blueprint for life inside a cell']
    ],
    questions: [
        ['What did Ebright start collecting in kindergarten?', ['Butterflies', 'Stamps', 'Shells', 'Toy cars'], 0, 'He also collected rocks, fossils and coins.'],
        ['Which book changed his life?', ['The Life of Birds', 'The Travels of Monarch X', 'Secrets of the Cell', 'The Invisible Man'], 1, 'His mother gave it to him.'],
        ['Why did he stop tagging butterflies?', ['He was ill', 'His mother said no', 'It was slow, with little result', 'It was illegal'], 2, 'Only two of his tagged butterflies were ever found.'],
        ['What did he learn from losing at the science fair?', ['Science is unfair', 'Judges are strict', 'Frogs are boring', 'Winners do real experiments'], 3, 'The next year he did one, and won.'],
        ['What did people think the gold spots were for?', ['Only decoration', 'Hearing', 'Seeing', 'Food'], 0, 'Ebright showed that they make a hormone.'],
        ['Which butterflies did he study for the copying theory?', ['Snout and buckeye', 'Viceroy and monarch', 'White admiral and blue', 'Painted lady and grayling'], 1, 'Viceroys look like monarchs.'],
        ['Where did he go to college?', ['Oxford', 'Toronto', 'Harvard', 'Reading'], 2, 'He graduated second in a class of 1,510.'],
        ['His theory was about', ['stars', 'rocks', 'birds', 'how cells read DNA'], 3, 'It came to him while looking at X-ray photos of a hormone.'],
        ['Who helped him build models of the cell?', ['His roommate James Wong', 'His mother', 'Mr Weiherer', 'Dr Urquhart'], 0, 'They worked all night.'],
        ['Why did he like to win, according to his teacher?', ['For money', 'To do the best job he could', 'For fame', 'To beat his friends'], 1, 'He was competitive, but not in a bad way.']
    ],
    written: [
        [3, 'How did Ebright\'s mother help him become a scientist?', ['She bought him microscopes, cameras and other tools', 'She found learning work for him every evening', 'She gave him the book and wrote to Dr Urquhart']],
        [3, 'What lesson did Ebright learn at his first science fair?', ['He showed slides of frog tissue and won nothing', 'Winners had done real experiments', 'So he began real research the next year']],
        [3, 'What did Ebright find out about the gold spots on the pupa?', ['Others thought they were only decoration', 'He showed that they make a hormone', 'The butterfly needs it to develop fully']],
        [6, 'What qualities go into the making of a scientist? Discuss with Richard Ebright\'s life.', ['A bright mind and strong curiosity from childhood', 'Hard work: raising thousands of butterflies', 'Learning from failure at the science fair', 'Asking simple questions, like why there are gold spots', 'Help from his mother and teachers', 'Winning for the right reasons, and having other interests too']]
    ],
    lesson: {
        cast: {
            richie: { like: 'boy', skin: '#F2C9A0', hair: '#8E5633', top: '#3DB88B', style: 'side' },
            ebright: { like: 'man', skin: '#F2C9A0', hair: '#8E5633', top: '#fff', low: '#4A5570', glasses: 1 },
            mum: { like: 'eurow', apron: '', top: '#E5694D', dress: '#E5694D', bindi: 0 },
            doc: { like: 'scientist', skin: '#F2C9A0' },
            wong: { like: 'man', skin: '#EBC08D', hair: '#1F2130', top: '#5B8DEF' },
            judge2: { like: 'boss', skin: '#F2C9A0' }
        },
        cover: { at: 'garden', richie: '34 love up', things: [['butterfly', 56, -60, 1.2], ['butterfly', 76, -110, 0.9]] },
        steps: [
            {
                title: 'It started with butterflies',
                say: ['Richie had nobody to play with, so he **collected things**. His **mother** helped him learn every evening.'],
                see: { kind: 'toon', shots: [
                    ['Richard Ebright was an only child in a small American town.', { at: 'garden', richie: '40 sad' }],
                    ['richie: I can\'t play football with a team of one. But I can collect things!', { richie: '40 happy up' }],
                    ['By the second grade, he had caught all 25 kinds of butterfly near his home.', { do: 'butterfly flutter, richie run 66 > richie jump', richie: '34 love run', things: [['butterfly', 54, -90, 1.1, 'float'], ['butterfly', 72, -40, 0.9, 'float'], ['butterfly', 86, -130, 0.8, 'float']] }],
                    ['His father had died. His mother became his best friend and helper.', { do: 'mum hug richie', at: 'room', richie: '38 happy sit', mum: '62 love left' }],
                    ['mum: Let\'s see what we can learn tonight.', { mum: '62 happy left', things: [['book', 50, 0, 1, 'pop']] }]
                ] },
                ask: ['Why did Richie start collecting?', ['His school asked him to', 'To earn money', 'He had nobody to play team games with', 'He was ill'], 2, 'Did he have brothers or sisters?', 'He was an only child, so he found something he could do alone.']
            },
            {
                title: 'The book that opened a door',
                say: ['**The Travels of Monarch X** told of butterflies that fly to Central America. He began to **tag** them for a scientist.'],
                see: { kind: 'toon', shots: [
                    ['He had caught every kind. That could have been the end of it.', { do: '-', at: 'room', richie: '40 sad think' }],
                    ['mum: I found you a book. It\'s about a butterfly that travels to Central America!', { mum: '66 happy in-right point left', things: [['book', 52, 0, 1.2, 'pop']] }],
                    ['A scientist, Dr Urquhart, wanted people to put tags on monarch butterflies.', { do: 'butterfly flutter, doc reach', at: 'lab', doc: '34 happy', things: [['butterfly', 58, -40, 1.4, 'float']] }],
                    ['Richie raised thousands of them in his basement. From egg, to caterpillar, to pupa, to butterfly.', { do: 'butterfly rise', at: 'room', richie: '26 happy work', things: [['butterfly', 46, -40, 0.8, 'float'], ['butterfly', 62, -120, 0.8, 'float'], ['butterfly', 78, -50, 0.8, 'float']] }],
                    ['But only two of his tagged butterflies were ever found.', { do: 'butterfly flutter', richie: '30 sad', things: [['butterfly', 56, -60, 1], ['butterfly', 74, -60, 1]] }]
                ] },
                ask: ['What did the book do for him?', ['It taught him to draw', 'It opened the world of real science', 'It won him a prize', 'It made him sleepy'], 1, 'What did he do after reading it?', 'He stopped only collecting and started helping real research.']
            },
            {
                title: 'Losing, then winning',
                say: ['At his first **science fair** he won nothing. He learned that science means **experiments**, not neat displays.'],
                see: { kind: 'toon', shots: [
                    ['In the seventh grade, he took slides of frog tissue to a science fair.', { at: 'class', richie: '34 happy', judge2: '66 plain left' }],
                    ['He won nothing.', { richie: '34 cry', things: [['no', 50, 0, 0.9, 'pop']] }],
                    ['richie: The winners did real experiments. I only made a neat display.', { richie: '34 think plain', things: [['bulb', 50, 0, 1, 'pop']] }],
                    ['He wrote to Dr Urquhart, who sent him lots of ideas.', { do: 'richie write', at: 'lab', richie: '34 happy write', things: [['letter', 52, 0, 1.1, 'pop']] }],
                    ['He tested whether a beetle carried a disease that kills caterpillars. It didn\'t work, but he had really tried it. This time he won!', { at: 'class', sky: 'party', richie: '40 love up', judge2: '66 happy left' }]
                ] },
                ask: ['Why did he lose the first time?', ['He was late', 'His slides were dirty', 'The judges disliked frogs', 'He had shown something, but tested nothing'], 3, 'What had the winners done?', 'Science asks a question and tests it. A display alone isn\'t science.']
            },
            {
                title: 'The secret of the gold spots',
                say: ['Everyone thought the gold spots on a pupa were decoration. He proved they make a **hormone**.'],
                see: { kind: 'toon', shots: [
                    ['A monarch pupa has twelve tiny gold spots. Everyone said they were just for show.', { at: 'lab', richie: '30 think plain', things: [['pupa', 54, -70, 1.3, 'pop']] }],
                    ['richie: But why are they there?', { richie: '30 happy point' }],
                    ['He built a device and found the answer. The spots make a hormone the butterfly needs to grow.', { richie: '30 happy work', things: [['pupa', 50, -70, 1.1], ['butterfly', 70, -50, 1.4, 'pop']] }],
                    ['He won prizes at the International Science Fair, and worked in army laboratories in the summer.', { sky: 'party', richie: '34 love up', things: [['butterfly', 56, -40, 1.6]] }]
                ] },
                ask: ['What do the gold spots do?', ['They make a hormone', 'They scare birds', 'They shine at night', 'Nothing'], 0, 'What does the butterfly need to grow fully?', 'The hormone helps the butterfly develop. A simple question led to a real discovery.']
            },
            {
                title: 'Reading the code of life',
                say: ['At Harvard he and his roommate made a **new theory** about how cells read **DNA**.'],
                see: { kind: 'toon', shots: [
                    ['At Harvard, he was looking at X-ray photos of a hormone when an idea came to him.', { do: 'ebright look', at: 'office', ebright: '34 think plain', things: [['screen', 54, 0, 1.1]] }],
                    ['ebright: I think I know how a cell reads its DNA!', { ebright: '34 shock point', things: [['screen', 54, 0, 1.1], ['bulb', 20, 0, 1, 'pop']] }],
                    ['He and his roommate James Wong drew pictures and built models all night.', { do: 'ebright write, wong write', at: 'office', sky: 'late', ebright: '30 happy work', wong: '68 happy work left', things: [['chain', 50, -20, 1.2, 'pop']] }],
                    ['He also loved debating, photography and canoeing.', { at: 'river', ebright: '30 happy wave' }],
                    ['A good mind, curiosity, and the will to win for the right reasons. That makes a scientist.', { at: 'lab', ebright: '40 love', things: [['bulb', 58, 0, 1.1, 'pop'], ['heart', 76, 0, 1, 'pop']] }]
                ] },
                ask: ['What are the "right reasons" for winning?', ['To get prizes', 'To defeat others', 'To be famous', 'To do the best work you can'], 3, 'What did Mr Weiherer say about him?', 'He didn\'t want to win for the prize. He wanted to do the best job he could.']
            }
        ],
        recap: [
            'It began with **butterflies** and a helpful **mother**.',
            '**The Travels of Monarch X** opened the world of science.',
            'Losing taught him that science means **real experiments**.',
            'The **gold spots** make a hormone.',
            'His theory explains how cells read **DNA**.'
        ]
    }
});
