// Physical Activity Trainer (CBSE Class 10, code 418), Unit 1: what the job is. How this is written is explained in learn-data.js.
LearnAdd('pat', {
    id: '1a',
    notes: [
        { point: 'An **Early Years Physical Activity Facilitator** teaches physical activities to children **up to 8 years old**, in play schools, day care centres, apartments and clubs.' },
        { point: 'The job: teach **health, fitness and sports**, choose activities that **fit the age**, keep children **safe**, check their **progress**, and include **parents and the community**.' },
        { point: 'Physical activity is the **base** of physical education, but only a **part** of it. Physical education also teaches knowledge, skills and attitudes.' },
        { point: 'Learning goes step by step: **fundamental skills** when you are small, **sports skills** when you are older.' },
        { heading: 'Why be active?' },
        { table: [['For your body', 'For your mind'], ['Stronger **muscles**', 'Better **mood**'], ['A heart and lungs that **last longer**', 'Better **concentration**'], ['Healthy **growth**', 'Less **stress**']] },
        { heading: 'The code of conduct' },
        { table: [['Rule', 'What it looks like'], ['**Create a place to learn**', 'Safe for body and feelings. Everyone is respected'], ['**Work with others**', 'Fitness workshops for staff and parents, and extra classes for players who missed lessons'], ['**Respect others**', 'Keep secrets safe, refuse gifts that could change a decision, be a role model'], ['**Professional etiquette**', 'Right clothes, on time, clear speaking and writing'], ['**Keep learning**', 'Research, conferences, and thinking about your own teaching']] },
        { remember: 'Create, Collaborate, Respect, Etiquette, Learn.' }
    ],
    cards: [
        ['Early Years Physical Activity Facilitator', 'Someone who teaches physical activities to children up to 8 years old'],
        ['Code of conduct', 'The rules for how a professional should behave'],
        ['Professional etiquette', 'Right clothes, on time, and clear, polite communication'],
        ['Confidentiality', 'Keeping private things about students and colleagues private'],
        ['Integrity', 'Being honest, for example by refusing gifts that could change a decision'],
        ['Role model', 'Someone others copy, so your own behaviour teaches too'],
        ['Fundamental skills', 'Basic movements like running, jumping and throwing, learned first'],
        ['Collaborate', 'Work together, here with staff, parents and the community']
    ],
    questions: [
        ['Up to what age are the children an early years facilitator teaches?', ['3 years', '8 years', '14 years', '18 years'], 1, 'They work in play schools, day care centres, apartments and clubs.'],
        ['What should small children learn first?', ['Fundamental skills', 'Tournament rules', 'Weightlifting', 'Sport-specific skills'], 0, 'Running, jumping and throwing come first, and real sports later.'],
        ['A parent offers a costly gift to get their child into the team. What should the facilitator do?', ['Accept it', 'Accept it in secret', 'Ask for more', 'Politely refuse it'], 3, 'A gift like this could change a decision. Refusing it shows integrity.'],
        ['What does confidentiality mean?', ['Being confident', 'Speaking loudly', 'Keeping private information private', 'Arriving on time'], 2, 'You don\'t talk about the affairs of students and colleagues.'],
        ['Which of these is professional etiquette?', ['Coming late', 'Dressing right for the activity', 'Shouting at children', 'Skipping the plan'], 1, 'So are being on time and communicating clearly.'],
        ['A player missed Maths because of a match. How does the facilitator help?', ['Arranges extra help with the Maths teacher', 'Tells them to stop playing', 'Does their homework', 'Nothing'], 0, 'That is collaborating with other teachers.'],
        ['Physical activity is', ['the same as physical education', 'not needed in school', 'only for athletes', 'one part of physical education'], 3, 'It is the base, but knowledge and attitudes belong to it as well.'],
        ['Which is a benefit for your mind?', ['Stronger bones', 'Longer legs', 'Better concentration', 'Bigger muscles'], 2, 'Mood and general mental health get better too.'],
        ['How does a facilitator include parents?', ['By giving them homework', 'With fitness workshops', 'By sending them away', 'Only by phone'], 1, 'Parents and staff can join in too.'],
        ['What does lifelong learning mean for a teacher?', ['Going on learning and improving their own teaching', 'Repeating the same lesson', 'Studying only once', 'Never making a change'], 0, 'Research, conferences and honest reflection all help.']
    ],
    written: [
        [2, 'Who is an Early Years Physical Activity Facilitator?', ['Someone who teaches **age-appropriate physical activities** to children up to 8 years.', 'They work in **play schools, day care centres, apartments and clubs**.']],
        [2, 'What is professional etiquette? Give two examples.', ['**Behaving properly at work**.', 'Examples: wearing the **right clothes**, coming **on time**. (Clear speaking and writing also counts.)']],
        [2, 'Give two benefits of physical activity for the body and two for the mind.', ['Body: **stronger muscles**, and a heart and lungs that last longer.', 'Mind: better **concentration** and a better **mood**.']],
        [4, 'Explain any four parts of the code of conduct of a physical activity facilitator.', ['**Create a safe place to learn**, where everyone is respected.', '**Collaborate** with staff, parents and the community.', '**Respect others**: keep private things private, and refuse gifts.', '**Professional etiquette**: dress well and be on time. (Lifelong learning also counts.)']],
        [4, 'How does a facilitator help children grow physically, mentally, emotionally and socially?', ['**Physically**: activities that fit their age.', '**Mentally**: helps them think about their own learning.', '**Emotionally**: a place where nobody is laughed at.', '**Socially**: team games where they help each other.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Meet Ms Rani',
                say: ['Ms Rani has a job many children love: she teaches them to **run, jump and play**. She is an **Early Years Physical Activity Facilitator**.', 'Watch her morning.'],
                see: { kind: 'toon', shots: [
                    ['Ms Rani works at a play school. Her pupils are 3 to 8 years old.', { at: 'green', teacher: '20 happy wave', boy: '54 happy small', girl: '70 happy small' }],
                    ['teacher: Today we will learn how to jump!', { teacher: '20 happy point' }],
                    ['She shows it first. Then everyone tries.', { boy: '54 happy dance small', girl: '70 happy dance small', things: [['ball', 88, 0, 0.8]] }],
                    ['boy: I fell down...', { boy: '54 sad sit small', girl: '76 plain small left' }],
                    ['teacher: That happens to everyone. Try again!', { teacher: '34 love hug', boy: '54 happy up small' }]
                ] },
                ask: ['What did she do when the boy fell?', ['She laughed', 'She encouraged him', 'She stopped the class', 'She sent him home'], 1, 'Look at the last picture again.', 'A good facilitator makes a place where mistakes are fine.']
            },
            {
                title: 'Small steps first',
                say: ['You don\'t start with a football match. First come the **fundamental skills**: walk, run, jump, throw. Sports come later and use all of them.', 'Press each movement and look closely.'],
                see: { kind: 'move', moves: ['walk', 'run', 'jump', 'throw'], words: { walk: 'Walking: one foot is always on the ground.', run: 'Running: for a moment, both feet are in the air.', jump: 'Jumping: off with both feet, and land on both feet.', throw: 'Throwing: step forward with the foot opposite to your throwing hand.' } },
                ask: ['Cricket uses which of these fundamental skills?', ['Only throwing', 'Only running', 'Running and throwing', 'None'], 2, 'Think of a fielder who stops the ball.', 'Every sport is made from fundamental skills. That is why they come first.']
            },
            {
                title: 'Body and mind',
                say: ['Half an hour of play does more than make you sweat. It helps your **body**, and your **mind** too.', 'Sort the benefits.'],
                see: { kind: 'sort', groups: ['Body', 'Mind'], items: [['Stronger muscles', 0, 'They grow when you use them.'], ['You concentrate better', 1, 'Good to know before an exam!'], ['Better mood', 1, 'Moving makes you feel good.'], ['A heart that lasts longer', 0, 'It is a muscle as well.'], ['Less stress', 1, 'Yoga and deep breathing help with this.'], ['You run further without a break', 0, 'That is endurance.']], done: 'Both, in the same half hour.' },
                ask: ['You have been studying for two hours and can\'t focus any more. What helps?', ['Another hour of study', 'A short run or game', 'More sugar', 'Your phone'], 1, 'Which one helps body and mind?', 'Moving for a while improves your concentration.']
            },
            {
                title: 'How a professional behaves',
                say: ['A facilitator is a **role model**. Children copy what they see. That is why there is a **code of conduct**.', 'Is this good conduct or not?'],
                see: { kind: 'sort', groups: ['Good conduct', 'Not OK'], items: [['Arrives before the class starts', 0, 'Being on time is professional etiquette.'], ['Tells everyone about a child\'s illness', 1, 'Private things stay private.'], ['Refuses a gift from a parent', 0, 'That shows integrity.'], ['Laughs at a slow runner', 1, 'The place must be safe for feelings too.'], ['Holds a fitness workshop for parents', 0, 'That is collaborating.'], ['Uses the same lesson for 20 years', 1, 'Good teachers keep learning.']], done: 'Create, collaborate, respect, etiquette, learn.' },
                ask: ['Why does it matter how the facilitator behaves outside the class?', ['It doesn\'t', 'Children copy their role models', 'For the salary', 'Because of the uniform'], 1, 'Who is watching?', 'Your own behaviour teaches more than your words.']
            }
        ],
        recap: ['An early years facilitator teaches children **up to 8** to move, play and stay healthy.', '**Fundamental skills** first, sports later.', 'Being active helps **body and mind**.', 'Code of conduct: **create, collaborate, respect, etiquette, learn**.']
    }
});

LearnAdd('pat', {
    id: '1b',
    notes: [
        { heading: 'Four kinds of programmes' },
        { table: [['Programme', 'What it is', 'Example'], ['**Service**', 'Teaching: knowledge about health, hygiene and the body', 'A lesson on healthy habits'], ['**Intramural**', '**Inside** one school or club', 'Class 10 A against 10 B'], ['**Extramural**', '**Between** schools or clubs', 'Your school against another'], ['**Fitness and recreational**', 'For fun, health and action', 'A fun run, a hike']] },
        { remember: 'Intra = inside. Extra = outside.' },
        { heading: 'Kinds of activities' },
        { table: [['Kind', 'Examples'], ['**Athletics**', 'Running, jumping, throwing'], ['**Individual games**', 'Table tennis, badminton, squash'], ['**Team games**', 'Kabaddi, kho-kho, hockey, cricket'], ['**Combative**', 'Judo, wrestling, boxing, fencing'], ['**Aquatics**', 'Swimming, diving, water polo'], ['**Minor games**', 'Chess, carrom, dodge ball'], ['**Gymnastics**', 'Roman rings, parallel bars'], ['**Corrective**', 'Exercises a doctor gives for flat feet or round shoulders'], ['**Folk dances**', 'Bhangra, garba, gidda'], ['**Traditional**', 'Mallakhamb, dand-baithak, pyramids'], ['**Adventure**', 'Trekking, camps, mountaineering']] },
        { heading: 'Activities for ages 3 to 8' },
        { point: 'A plan has: **name, aim, place, props, class size**, and steps from **Level 1** (easy) to **Level 2** (harder).' },
        { table: [['Skill', 'What to teach'], ['**Jump**', 'Both feet to both feet. Land softly and stay still'], ['**Hop**', 'Take off and land on the **same foot**'], ['**Walk**', 'Opposite arm and leg, toes forward, feet land **heel to toe**'], ['**Throw**', 'Step with the **opposite** foot. Further away needs more **force**'], ['**Kick**', 'Small distances first (7 feet), then 10 and 15'], ['**Catch**', 'Both hands first, then one']] },
        { point: '**Locomotor skills** move you from place to place: walk, run, jog, hop, skip, jump.' },
        { point: 'At the end, ask how the children **feel**. Nobody has to be perfect.' }
    ],
    cards: [
        ['Intramural', 'Inside one school or club'],
        ['Extramural', 'Between different schools or clubs'],
        ['Service programme', 'The teaching part: health, hygiene and how the body works'],
        ['Locomotor skills', 'Movements that take you from place to place, such as running or hopping'],
        ['Hop', 'Take off on one foot and land on the same foot'],
        ['Simple jump', 'Take off on both feet and land on both feet'],
        ['Force', 'How hard you throw or kick. More distance needs more of it'],
        ['Corrective exercises', 'Exercises a doctor gives for a problem such as flat feet'],
        ['Aquatics', 'Sports in water: swimming, diving, water polo'],
        ['Combative sports', 'Fighting sports with rules: judo, wrestling, boxing']
    ],
    questions: [
        ['Class 10 A plays kho-kho against 10 B of the same school. What is it?', ['Extramural', 'Intramural', 'Service programme', 'Adventure'], 1, 'Intra means inside.'],
        ['Your school plays football against another school. What is it?', ['Intramural', 'Corrective', 'Extramural', 'Service programme'], 2, 'Extra means outside, so between institutions.'],
        ['Which programme teaches health and hygiene?', ['Service', 'Extramural', 'Recreational', 'Intramural'], 0, 'It is the teaching part.'],
        ['You take off on one foot and land on the same foot. What is this called?', ['Jump', 'Skip', 'Jog', 'Hop'], 3, 'A jump uses both feet.'],
        ['Which of these is a locomotor skill?', ['Catching', 'Skipping', 'Balancing on one leg', 'Throwing'], 1, 'Locomotor means you travel from one place to another.'],
        ['You throw with your right hand. Which foot steps forward?', ['The left', 'The right', 'Both', 'None'], 0, 'The opposite foot gives you balance and force.'],
        ['Mallakhamb belongs to', ['aquatics', 'combative games', 'traditional exercises', 'minor games'], 2, 'It is an old Indian sport on a wooden pole.'],
        ['What is special about a good landing?', ['It is loud', 'It is on your heels', 'You keep running', 'You land softly and hardly move'], 3, 'Bent knees help you stay still.'],
        ['How does a plan for small children begin?', ['With the hardest level', 'With an easy Level 1', 'With a tournament', 'With a test'], 1, 'Level 2 comes when Level 1 works.'],
        ['The ball has to fly further. What do you need?', ['More force', 'A smaller ball', 'Less force', 'Two hands'], 0, 'Children find this out by throwing at 7, 10 and 15 feet.']
    ],
    written: [
        [2, 'How are intramural and extramural programmes different?', ['**Intramural**: inside one school or club, such as a match between two classes.', '**Extramural**: between different schools or clubs.']],
        [2, 'What are locomotor skills? Name four.', ['Movements that take you **from one place to another**.', '**Walk, run, hop, jump**. (Skip and jog also count.)']],
        [2, 'What are corrective exercises? Give one example of when they are used.', ['Exercises given by a **doctor** to correct a defect or injury.', 'For example for **flat feet**. (Round shoulders and knock-knees also count.)']],
        [4, 'Explain the four kinds of programmes a facilitator conducts.', ['**Service**: teaches health, hygiene and how the body works.', '**Intramural**: activities inside one institution.', '**Extramural**: competitions between institutions.', '**Fitness and recreational**: fun and fitness for each person.']],
        [4, 'Plan a jumping activity for children of 5 years.', ['**Aim**: to practise jumping and landing.', '**Props**: flat rings, hula hoops, low hurdles.', '**Level 1**: jump on both feet into a flat ring, and land softly.', '**Level 2**: a circuit through hoops and over hurdles. At the end, ask how they feel.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Inside or outside?',
                say: ['Some matches are inside your school, and some are against another school. They have names that sound alike.', '**Intra** = inside. **Extra** = outside. Sort these.'],
                see: { kind: 'sort', groups: ['Intramural', 'Extramural'], items: [['10 A against 10 B', 0, 'The same school.'], ['Your school against the next one', 1, 'Two schools.'], ['House matches on Sports Day', 0, 'All the houses belong to one school.'], ['A state tournament', 1, 'Many schools.'], ['Two clubs from different towns', 1, 'Two different clubs.'], ['A chess evening in your club', 0, 'Everyone is from one club.']], done: 'Inside, outside. That is all there is to it.' },
                ask: ['And a lesson about washing your hands before you eat?', ['Intramural', 'Extramural', 'Service programme', 'Adventure'], 2, 'It is about knowledge.', 'The service programme is the teaching part.']
            },
            {
                title: 'Jump or hop?',
                say: ['They look alike, but one uses **both** feet and the other only **one**.', 'Watch the feet.'],
                see: { kind: 'move', moves: ['jump', 'hop'], words: { jump: 'Jump: off with both feet, land on both feet. Bent knees make it soft.', hop: 'Hop: off and down on the same foot. The other foot stays up.' } },
                ask: ['You cross a hopscotch on your right foot only. What are you doing?', ['Jumping', 'Hopping', 'Skipping', 'Jogging'], 1, 'How many feet touch the ground?', 'One foot up, same foot down: that is hopping.']
            },
            {
                title: 'Opposite foot, more force',
                say: ['Try it right now: pretend to throw a ball. Which foot went forward? It should be the **opposite** one.', 'And look at how the leg swings back before a kick. That is where the **force** comes from.'],
                see: { kind: 'move', moves: ['throw', 'kick'], words: { throw: 'The arm goes back, the opposite foot steps, and then the ball flies.', kick: 'The leg swings back first. A bigger swing gives more force.' } },
                ask: ['You are left-handed. Which foot steps forward when you throw?', ['Left', 'Right', 'Both', 'It makes no difference'], 1, 'It is always the opposite one.', 'Left hand, right foot.']
            },
            {
                title: 'Which family?',
                say: ['There are many kinds of sports, and each has a family.', 'Put them where they belong.'],
                see: { kind: 'sort', groups: ['Team games', 'Combative', 'Aquatics', 'Gymnastics'], items: [['Kabaddi', 0, 'Seven players in a team.'], ['Judo', 1, 'One against one.'], ['Diving', 2, 'Into the water.'], ['Parallel bars', 3, 'Strength and balance on two bars.'], ['Kho-kho', 0, 'A team chases and a team runs.'], ['Wrestling', 1, 'Fighting, with rules.'], ['Water polo', 2, 'A team game, but in the water.']], done: 'Water polo is tricky: it counts as aquatics.' },
                ask: ['Trekking in the hills belongs to', ['athletics', 'adventure activities', 'minor games', 'folk dances'], 1, 'Camps and mountaineering are in this family too.', 'Adventure activities take you outdoors.']
            },
            {
                title: 'Plan a class',
                say: ['Forty children of 5 years are waiting for you. Without a plan, it gets loud.', 'Build the class "Jumping Monkeys" step by step.'],
                see: { kind: 'cycle', once: true, centre: 'Jumping Monkeys', button: 'Start the class', start: 'Press the button to begin.', items: [{ name: 'Aim', about: 'what should they learn? To jump, and to land softly.' }, { name: 'Props', about: 'flat rings, hula hoops, a rope ladder and low hurdles.' }, { name: 'Level 1', about: 'show it first. Then both feet into the ring, and out again.' }, { name: 'Level 2', about: 'a circuit: hoops, ladder, hurdles.' }, { name: 'Talk', about: 'how do you feel? It is fine if it didn\'t work yet.' }] },
                ask: ['A child can\'t do Level 1 yet. What do you do?', ['Go to Level 2 anyway', 'Practise Level 1 more, and encourage them', 'Send them out', 'Give a bad mark'], 1, 'What comes first?', 'They get better with practice. Level 2 can wait.']
            }
        ],
        recap: ['**Intramural** is inside, **extramural** is between schools.', '**Jump**: both feet. **Hop**: one foot, the same one.', 'Throw: step with the **opposite foot**. Further needs more **force**.', 'Plan: aim, props, **Level 1**, **Level 2**, and ask how they feel.']
    }
});

LearnAdd('pat', {
    id: '1c',
    notes: [
        { heading: 'School assembly' },
        { point: 'An **assembly** brings the whole school together, to **share information**, make **announcements** and **honour** students and teachers.' },
        { point: 'It gives students **self-confidence**, teaches the **code of conduct**, and makes everyone feel **together**.' },
        { table: [['When', 'What to do'], ['**Before**', 'Give each class its **place**. Get the **agenda and theme** approved by the **principal**. Choose students, and practise for **a week**'], ['**During**', 'Check that everyone is ready. Check the **sound**. Welcome guests. Keep **first aid** ready'], ['**After**', 'Leave **class by class**, so there is no stampede. **Unplug** and pack away the equipment']] },
        { point: 'Not longer than **15 to 20 minutes**, or students may feel **dizzy**. Not in **very hot or cold** weather. Loudspeakers not too close. Juniors and seniors **separately**.' },
        { point: 'Days for a theme: **World Red Cross Day** 8 May, **World Environment Day** 5 June, **Literacy Day** 8 September, **Children\'s Day (universal)** 20 November, **World AIDS Day** 1 December.' },
        { heading: 'Parent-teacher meeting (PTM)' },
        { point: 'Parents hear about their child\'s **progress**, and ask their **questions**. Teachers learn from parents too: it is a **two-way conversation**.' },
        { point: 'In a PTM about physical education: the **PE programme**, **fitness reports**, an exhibition of **props**, **sports events**, and time to talk **one to one**.' },
        { table: [['To prepare', 'How'], ['**Invite**', 'Well in advance. The letter is sent by the **principal**'], ['**Share guidelines**', 'Goals, date, time and place'], ['**Publicise**', 'Tell the whole school community'], ['**Be visible**', 'Introduce yourself, and thank parents for coming'], ['**Share data**', 'Attendance and progress, to support the child'], ['**Make it welcoming**', 'Show students\' work, and have a place to wait']] },
        { point: 'At the end, parents fill in a **feedback form**.' }
    ],
    cards: [
        ['Assembly', 'The whole school comes together in one place'],
        ['Agenda', 'The list of what happens, and when'],
        ['How long should an assembly last?', '15 to 20 minutes at most'],
        ['PTM', 'Parent-teacher meeting'],
        ['Who sends the PTM invitation?', 'The principal'],
        ['Why leave class by class?', 'To avoid a stampede'],
        ['World Environment Day', '5 June'],
        ['World Red Cross Day', '8 May']
    ],
    questions: [
        ['How long should an assembly be?', ['5 minutes', '15 to 20 minutes', '45 minutes', '2 hours'], 1, 'Standing for longer can make students dizzy.'],
        ['Who approves the agenda and the theme?', ['The parents', 'The students', 'The principal', 'The sports captain'], 2, 'Get the approval well before the day.'],
        ['Why should classes leave one after another?', ['To avoid a stampede', 'To save time', 'To count them', 'To sing'], 0, 'If everyone runs at once, somebody can fall and get hurt.'],
        ['Which task comes AFTER the assembly?', ['Choosing a theme', 'Practising for a week', 'Welcoming guests', 'Unplugging the equipment'], 3, 'Then pack it away safely.'],
        ['When is World Environment Day?', ['8 May', '5 June', '8 September', '1 December'], 1, 'A good theme for an assembly.'],
        ['In whose name is the PTM invitation sent?', ['The principal\'s', 'The PE teacher\'s', 'A parent\'s', 'The class monitor\'s'], 0, 'The teacher may write it, but the principal sends it.'],
        ['A PTM should be', ['a speech by the teacher', 'only about problems', 'a two-way conversation', 'for students only'], 2, 'Nobody knows a child better than the family.'],
        ['What should the PE teacher bring to a PTM?', ['Exam papers', 'The school bell', 'Library books', 'Fitness reports'], 3, 'Parents want to know how fit their child is.'],
        ['It is 42 degrees outside. What about the assembly in the open?', ['Make it longer', 'Don\'t hold it outside', 'Bring louder speakers', 'Run a lap first'], 1, 'Extreme heat or cold isn\'t safe.'],
        ['What do parents fill in at the end of a PTM?', ['A feedback form', 'A fitness test', 'An agenda', 'A report card'], 0, 'It shows what was helpful and what to change.']
    ],
    written: [
        [2, 'Why must a school assembly be well planned?', ['So that it runs **smoothly and on time**, and everyone knows their place.', 'So that it is **safe**: no stampede, first aid ready.']],
        [2, 'Give two objectives of a parent-teacher meeting.', ['To tell parents about their child\'s **progress**.', 'To let parents **ask questions** and share what they know about the child.']],
        [2, 'Name two things to keep in mind about the weather and the length of an assembly.', ['Don\'t hold it in **extreme heat or cold**.', 'Not longer than **15 to 20 minutes**, or students may feel dizzy.']],
        [4, 'List the tasks before, during and after an assembly.', ['**Before**: give classes their places, and get the agenda approved.', '**Before**: choose students and practise for a week.', '**During**: check the sound, welcome guests, keep first aid ready.', '**After**: leave class by class, and unplug the equipment.']],
        [4, 'How would you prepare for a parent-teacher meeting?', ['Send the **invitation** early, in the principal\'s name.', 'Share the **goals, date and time**.', 'Prepare **data**: fitness reports and attendance.', 'Make it **welcoming**: show students\' work, and have a place to wait.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Before the bell',
                say: ['Arun has to plan the assembly for World Environment Day. He has a week. What must be ready?', 'Put the jobs in the right place.'],
                see: { kind: 'sort', groups: ['Before', 'During', 'After'], items: [['Ask the principal to approve the agenda', 0, 'Nothing starts without that.'], ['Keep first aid ready', 1, 'Somebody might feel dizzy.'], ['Unplug the speakers', 2, 'Then pack them away.'], ['Practise the skit for a week', 0, 'Choose the students first.'], ['Welcome the guests', 1, 'Together with the principal.'], ['Leave class by class', 2, 'So nobody gets pushed.'], ['Show each class where to stand', 0, 'You can do it in a PE class.']], done: 'Most of the work is done before the bell rings.' },
                ask: ['When should the microphone be checked?', ['After the assembly', 'Just before it starts', 'In the middle', 'Never'], 1, 'When could a problem still be fixed?', 'Check it before it starts, so nothing goes wrong in front of everyone.']
            },
            {
                title: 'How long can you stand?',
                say: ['The principal likes long speeches. Is that a problem?', 'Slide through the minutes.'],
                see: { kind: 'scale', label: 'Minutes of standing', unit: ' min', from: 0, to: 40, stops: [[0, 'Everyone is fresh', 'Prayer, news, and a theme.', '#9BD67D'], [10, 'Still fine', 'The skit is on, and everyone watches.', '#C9E07A'], [15, 'Time for the national anthem', 'Finish between 15 and 20 minutes.', '#FFE07A'], [21, 'Too long', 'Some students feel dizzy, and nobody listens.', '#FFB55A'], [31, 'Somebody faints', 'Blood stays in the legs when you stand still for so long.', '#FF7A6B']] },
                ask: ['What is a good length for an assembly?', ['5 minutes', '15 to 20 minutes', '40 minutes', 'An hour'], 1, 'Where did the colours change?', 'Long enough for a theme, short enough to be safe.']
            },
            {
                title: 'Parents come to school',
                say: ['A **PTM** isn\'t a court. It is a talk between two sides who both want the best for the child.', 'Watch how Ms Rani does it.'],
                see: { kind: 'toon', shots: [
                    ['It is PTM day. Asha\'s father comes in, a little nervous.', { at: 'class', teacher: '24 happy wave', man: '74 plain left in-right' }],
                    ['teacher: Thank you for coming! Asha runs faster than last term.', { teacher: '28 happy hold', things: [['letter', 50, 90, 0.9, 'pop']] }],
                    ['man: At home she climbs every tree!', { man: '72 happy up left' }],
                    ['teacher: Then she will love the climbing frame. What worries you?', { teacher: '28 happy think' }],
                    ['He tells her, and she listens. Both of them learned something today.', { man: '66 love left', teacher: '34 love' }]
                ] },
                ask: ['What made this a good meeting?', ['Only the teacher talked', 'Both sides talked and listened', 'It was very long', 'They talked about marks only'], 1, 'Who learned something?', 'It was a two-way conversation. Parents know their child best.']
            },
            {
                title: 'Write the invitation',
                say: ['Parents need to know early: **what, when, where and why**.', 'This letter has all of it. Tap the parts.'],
                see: { kind: 'table', head: ['Part', 'In the letter'], rows: [['To', 'Dear Parents,'], ['What and when', 'The PTM for Class 6 is on 16 October at 9 am.'], ['Why', 'We would like to talk about your child\'s fitness and progress.'], ['Kind words', 'We look forward to meeting you.'], ['From', 'The Principal']], asks: [['Who sends it? Tap the line.', 'row', 4, 'Always the principal, even if the PE teacher wrote it.'], ['Tap the line that gives the reason.', 'row', 2, 'Parents come more often when they know why.'], ['Tap the line with the date.', 'row', 1, 'Send it well in advance, so they can take time off.']], done: 'Short, friendly and complete.' },
                ask: ['What do you give parents at the end of the meeting?', ['A bill', 'A feedback form', 'An exam', 'A whistle'], 1, 'You want to know if it was useful.', 'Their answers help you make the next PTM better.']
            }
        ],
        recap: ['Assembly: most of the work is **before** it. The **principal** approves the agenda.', '**15 to 20 minutes**, not in extreme weather, and leave **class by class**.', 'A PTM is a **two-way conversation**.', 'Invite early, in the **principal\'s** name, and ask for **feedback**.']
    }
});
