LearnAdd('english', {
    id: 'f2',
    notes: [
        { heading: 'About the chapter' },
        { point: 'An extract from the autobiography of **Nelson Mandela**, South Africa\'s first Black President.' },
        { point: 'Theme: **freedom belongs to everyone**, and courage means beating fear.' },
        { heading: 'The big day' },
        { point: '**10 May 1994**: the swearing-in at the Union Buildings in **Pretoria**, with leaders from more than 140 countries.' },
        { point: 'The place had been the seat of white supremacy. Now it welcomed people of all colours.' },
        { point: 'Jets and helicopters flew over. The generals who once would have **arrested** Mandela now **saluted** him.' },
        { point: '**Two national anthems** were sung, one of the whites and one of the Blacks.' },
        { heading: 'His ideas' },
        { point: '**Apartheid** separated people by race. It left a deep wound, but it also produced great heroes such as Oliver Tambo and Walter Sisulu.' },
        { point: '**Courage** isn\'t having no fear. It is winning over fear.' },
        { point: 'Nobody is born hating. People **learn** to hate, so they can be **taught to love**.' },
        { point: 'Every person has **twin obligations**: to their family, and to their people and country.' },
        { table: [['Stage of life', 'What freedom meant'], ['Boy', 'Running, swimming, roasting mealies'], ['Student', 'Staying out late, reading and going where he liked'], ['Young man', 'Earning, marrying, living with dignity'], ['Later', 'Freedom for all his people']] },
        { heading: 'For your exam' },
        { remember: 'The oppressor isn\'t free either. He is a prisoner of hatred.' },
        { trap: '"Twin obligations" are to family and to people. They aren\'t freedom and peace.' }
    ],
    cards: [
        ['Apartheid', 'A system that separated people by race'],
        ['Inauguration', 'The ceremony when a new leader or government begins'],
        ['10 May 1994', 'Mandela became South Africa\'s first Black President'],
        ['Union Buildings, Pretoria', 'Where the ceremony took place'],
        ['Courage, for Mandela', 'Not the absence of fear, but winning over it'],
        ['Twin obligations', 'To your family, and to your people and country'],
        ['Emancipation', 'Being set free from restrictions'],
        ['Why the oppressor isn\'t free', 'He is a prisoner of hatred and narrow thinking'],
        ['The greatest wealth of South Africa', 'Its people']
    ],
    questions: [
        ['When did Mandela become President?', ['10 May 1994', '15 August 1947', '10 May 1984', '26 January 1994'], 0, 'After the country\'s first democratic elections.'],
        ['Where was the ceremony held?', ['Cape Town', 'The Union Buildings, Pretoria', 'Johannesburg airport', 'London'], 1, 'In a sandstone amphitheatre there.'],
        ['What did the salute of the generals show?', ['They were afraid', 'They wanted medals', 'Their loyalty to the new democratic government', 'They were leaving'], 2, 'Not many years earlier, they would have arrested him.'],
        ['Why were two anthems sung?', ['By mistake', 'One was too short', 'For the foreign guests', 'To show respect for both Blacks and whites'], 3, 'It was a sign of the two groups becoming one nation.'],
        ['The "extraordinary human disaster" is', ['apartheid', 'an earthquake', 'a famine', 'the Anglo-Boer war'], 0, 'He means the cruel racial system that lasted for decades.'],
        ['According to Mandela, a brave person', ['never feels fear', 'conquers fear', 'hides fear by shouting', 'fights every day'], 1, 'Courage is the triumph over fear.'],
        ['What comes more naturally to the human heart?', ['Hate', 'Fear', 'Love', 'Anger'], 2, 'Hate has to be learned. So love can be taught.'],
        ['As a boy, Mandela felt free because he could', ['vote', 'travel abroad', 'own land', 'run, swim and play near his village'], 3, 'Only later did he learn that this freedom was an illusion.'],
        ['What turned Mandela\'s personal hunger for freedom into something bigger?', ['Seeing that all his people were not free', 'Winning a prize', 'Moving to London', 'His father\'s order'], 0, 'That is when he joined the African National Congress.'],
        ['Why does Mandela say the oppressor also needs to be freed?', ['He is poor', 'He is a prisoner of hatred', 'He is in jail', 'He has no family'], 1, 'Taking away freedom robs both sides of their humanity.']
    ],
    written: [
        [3, 'What does courage mean to Mandela?', ['He learned it from comrades who risked their lives', 'It isn\'t the absence of fear', 'The brave person is one who conquers fear']],
        [3, 'What are the twin obligations Mandela speaks of?', ['To family: parents, wife, children', 'To people, community and country', 'In apartheid South Africa, a Black man was punished for trying to do both']],
        [3, 'Why did so many world leaders attend the inauguration?', ['To honour the end of apartheid', 'To support a new democratic, non-racial government', 'It was a shared victory for justice, peace and human dignity']],
        [6, 'How did Mandela\'s idea of freedom change as he grew up?', ['Boyhood: free to run, swim and play', 'He found that this freedom was an illusion', 'Student: small personal freedoms', 'Young man: a job, a family, a life of dignity', 'Then he saw that all his people were chained', 'He joined the ANC and gave up his safe life for everyone\'s freedom']]
    ],
    lesson: {
        cast: {
            mandela: { like: 'man', skin: '#7A4A2E', top: '#2B2A3A', low: '#2B2A3A', tie: '#D9483B', style: 'short', hair: '#C8CEDA', size: 1.1 },
            young: { like: 'man', skin: '#7A4A2E', top: '#D9A84E', low: '#4A5570' },
            kid: { like: 'boy', skin: '#7A4A2E', top: '#E5694D', low: '#6E4529', style: 'short' },
            zenani: { like: 'woman', skin: '#7A4A2E', top: '#3DB88B', dress: '#3DB88B', style: 'curly', bindi: 0, sash: '#FFD23F' },
            general: { like: 'soldier', hat: 'police', tache: '#8E5633', sash: '#D9483B' },
            friend: { like: 'man', skin: '#8B5636', top: '#5B8DEF', low: '#39425A' },
            guard: { like: 'police', skin: '#F2C9A0' }
        },
        cover: { at: 'parliament', crowd: 'up', mandela: '50 happy up' },
        steps: [
            {
                title: 'A bright day in May',
                say: ['On **10 May 1994**, South Africa got its first democratic, non-racial government. Mandela became President.'],
                see: { kind: 'toon', shots: [
                    ['The tenth of May 1994 dawned bright and clear in Pretoria, South Africa.', { at: 'parliament', mandela: '30 happy in-left', zenani: '18 happy in-left' }],
                    ['For decades, only white people had held power here. The system was called apartheid.', { mandela: '34 think plain', zenani: '20 plain', things: [['split', 66, 0, 1.4, 'pop']] }],
                    ['Now leaders from more than 140 countries had come to see it end.', { crowd: 'up', things: [], mandela: '40 happy wave', zenani: '24 happy' }],
                    ['Mandela promised to obey the Constitution and work for all the people.', { do: 'mandela read scroll', mandela: '50 happy up', things: [['scroll', 66, 0, 1.2, 'pop']] }],
                    ['mandela: Never again will one people crush another in this beautiful land.', { mandela: '50 happy point' }]
                ] },
                ask: ['What was apartheid?', ['A new flag', 'A kind of election', 'A system that separated people by race', 'A national song'], 2, 'Think about who had power, and why.', 'It gave power to white people and took rights away from everyone else.']
            },
            {
                title: 'The generals salute',
                say: ['Jets roar over the buildings. Generals who once would have arrested Mandela now **salute** him.'],
                see: { kind: 'toon', shots: [
                    ['Then everyone looked up. Jets and helicopters roared over in perfect order.', { do: 'plane go', at: 'clouds', things: [['plane', 26, -230, 1.2, 'float'], ['plane', 52, -160, 1.4, 'float'], ['plane', 78, -230, 1.2, 'float']] }],
                    ['The highest generals of the army saluted Mandela.', { at: 'parliament', mandela: '34 happy', general: '66 plain in-right wave left' }],
                    ['Not many years before, they wouldn\'t have saluted him. They would have arrested him.', { do: 'guard walk 48', at: 'prison', mandela: '34 sad', guard: '66 angry point left' }],
                    ['Two anthems were played. White people sang the Black anthem, and Black people sang the white one.', { at: 'parliament', crowd: 'up', zenani: '30 happy up', general: '66 happy up', mandela: '48 happy' }]
                ] },
                ask: ['Why were two anthems sung?', ['To join two divided groups into one nation', 'Because one was too short', 'The band made a mistake', 'For the foreign guests'], 0, 'What had divided these people before?', 'Singing each other\'s songs was a sign of respect and unity.']
            },
            {
                title: 'What is courage?',
                say: ['Mandela learned courage from friends who gave their lives. Courage means **beating fear**, not having none.', 'And hate is learned, so **love can be taught**.'],
                see: { kind: 'toon', shots: [
                    ['Mandela thought of the thousands who had suffered and died for this day.', { at: 'ruins', mandela: '40 sad think', things: [['dead', 66, 0, 1], ['dead', 80, 0, 0.8]] }],
                    ['friend: I was afraid too. But I didn\'t let the fear stop me.', { friend: '20 happy in-left point' }],
                    ['mandela: Courage isn\'t having no fear. It is winning over it.', { mandela: '44 happy', things: [['heart', 66, 0, 1.2, 'pop']] }],
                    ['Even in prison, on the worst days, a guard would sometimes show a little kindness.', { do: 'guard give tea mandela', at: 'prison', mandela: '34 sad sit', guard: '66 happy hold left', things: [['tea', 52, 0, 0.8, 'pop']] }],
                    ['mandela: Nobody is born hating. If people can learn to hate, they can be taught to love.', { mandela: '34 happy point' }]
                ] },
                ask: ['For Mandela, who is a brave person?', ['Someone who never feels fear', 'Someone who wins over fear', 'Someone who is strong', 'Someone who never cries'], 1, 'Does a brave person feel fear at all?', 'Brave people do feel afraid. They go on anyway.']
            },
            {
                title: 'The hunger for freedom',
                say: ['As a boy he thought he was free. As a man he saw that **none of his people were free**, and that changed his life.'],
                see: { kind: 'toon', shots: [
                    ['As a boy, he felt completely free. Free to run in the fields and swim in the stream.', { at: 'river', kid: '24 happy in-left run' }],
                    ['As a student, he wanted small freedoms. To stay out at night, and to read what he liked.', { do: 'young read book', at: 'night', young: '44 happy', things: [['book', 62, 0, 1.1, 'pop']] }],
                    ['Then he wanted a job, a family and a life with dignity.', { at: 'town', young: '40 think', zenani: '58 happy left' }],
                    ['But he saw that all his brothers and sisters were in chains too.', { young: '30 shock', friend: '52 sad', zenani: '72 sad', things: [['chain', 62, -40, 1.7, 'pop']] }],
                    ['young: I can\'t enjoy my small freedom while my people aren\'t free.', { young: '30 angry point' }],
                    ['He joined the African National Congress, and lost his home and many years of his life to the struggle.', { at: 'prison', mandela: '46 plain hug' }],
                    ['mandela: The one who takes away freedom isn\'t free either. He is a prisoner of hatred.', { mandela: '46 plain point' }]
                ] },
                ask: ['Why isn\'t the oppressor free?', ['He is poor', 'He has no home', 'He is locked in his own hatred', 'He is always in court'], 2, 'What keeps his mind locked up?', 'Hatred and narrow thinking are his prison. Both sides must be set free.']
            }
        ],
        recap: [
            '**10 May 1994**, Pretoria: the first democratic, non-racial government.',
            'The generals\' salute shows **loyalty to democracy**.',
            '**Courage** is winning over fear.',
            'People **learn** to hate, so they can be **taught to love**.',
            '**Twin obligations**: to family, and to people and country.',
            'The **oppressor and the oppressed** both need freedom.'
        ]
    }
});
