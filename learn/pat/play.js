// Physical Activity Trainer (code 418), Unit 3: free play, and Unit 4: props and the store room
LearnAdd('pat', {
    id: '3',
    notes: [
        { heading: 'Sport, game or play?' },
        { table: [['', 'Rules', 'Who wins?'], ['**Sport**', 'The same everywhere, agreed in the country or the world', 'There is a winner'], ['**Game**', 'The **players** agree on them', 'There is a goal and a winner'], ['**Play**', '**None** that are fixed', 'Nobody has to. It is for fun']] },
        { heading: 'Structured or free?' },
        { table: [['Structured activity', 'Free play'], ['**Planned** before', 'Starts **on the spot**'], ['The **teacher** leads, step by step', 'The **children** choose what to do, and with which props'], ['Teaches the **right technique**', 'Lets children **explore**'], ['Progress can be **measured**', 'Progress is **hard to measure**']] },
        { point: '**Both** need an adult who watches, so that everyone stays **safe**.' },
        { heading: 'Good and bad sides of free play' },
        { table: [['Good', 'Not so good'], ['Children become more **creative**', 'They may learn a **wrong technique**'], ['It stays **interesting**', 'You can\'t **assess** it well'], ['They feel it is **their own**', 'There may be **quarrels**'], ['They learn to **talk** and agree', '']] },
        { heading: 'Two ideas' },
        { point: '**Discovery Play**: props lie in a circle. Children move to music. When it **stops**, the teacher names a prop and everyone finds it. Then they play with it **their own way**.' },
        { point: '**Dance to the Tune**: counts to music, such as 16 jumps with a twirl, 18 marching steps and 12 punches in the air. Then children add **their own** moves.' }
    ],
    cards: [
        ['Sport', 'Has the same rules everywhere, such as football'],
        ['Game', 'The players agree on the rules, and somebody wins'],
        ['Play', 'No fixed rules and no need for a winner, just fun'],
        ['Structured activity', 'Planned and led by the teacher, step by step'],
        ['Free play', 'Children choose what to do and which props to use'],
        ['One good side of free play', 'It makes children creative, and it feels like their own'],
        ['One bad side of free play', 'Wrong techniques can creep in, and progress is hard to measure'],
        ['What do both kinds need?', 'An adult who watches over the children']
    ],
    questions: [
        ['Children run around pretending to be dragons. What is this?', ['A sport', 'Play', 'A tournament', 'A test'], 1, 'No fixed rules and no winner.'],
        ['What makes a sport different from a game?', ['It is played outdoors', 'It needs a ball', 'Its rules are the same everywhere', 'It has no winner'], 2, 'In a game, the players agree on the rules themselves.'],
        ['Who chooses the activity in free play?', ['The children', 'The principal', 'The teacher', 'The parents'], 0, 'The adult only watches over them.'],
        ['Which activity is structured?', ['Playing in the sand', 'Making up a dance', 'Climbing around', 'A planned lesson on throwing'], 3, 'It is planned, step by step, and led by the teacher.'],
        ['What does free play need from an adult?', ['Constant orders', 'Supervision', 'Marks', 'Nothing'], 1, 'Children must be safe, even when they choose for themselves.'],
        ['Which is a good side of free play?', ['Children get creative', 'Progress is easy to measure', 'The technique is always right', 'Nobody ever quarrels'], 0, 'The other three are its weak points.'],
        ['Why is free play hard to assess?', ['It is too short', 'Children are too loud', 'Everyone does something different', 'There are no props'], 2, 'You have nothing to compare it with.'],
        ['What happens in Discovery Play when the music stops?', ['Everyone goes home', 'Everyone sits down', 'They start to sing', 'They look for the prop the teacher names'], 3, 'After that they play with it in their own way.'],
        ['What is the best way to teach a correct overarm throw?', ['Free play', 'A structured lesson', 'A film', 'A match at once'], 1, 'Technique needs to be shown step by step.'],
        ['Two children quarrel about a hoop during free play. What is a good idea?', ['Help them agree on taking turns', 'End free play for ever', 'Take all the props away', 'Ignore it'], 0, 'They learn to talk and to share.']
    ],
    written: [
        [2, 'How are play and sport different?', ['**Play** has no fixed rules and needs no winner.', '**Sport** has the same rules everywhere, and somebody wins.']],
        [2, 'What is free play?', ['Children **choose** the activity and the props themselves, on the spot.', 'An adult only **watches over** them.']],
        [2, 'Why should an adult be there during free play?', ['To keep everyone **safe**.', 'To help when there is a **quarrel**.']],
        [4, 'Compare structured activities and free play.', ['Structured: **planned**. Free play: **on the spot**.', 'Structured: the **teacher** leads. Free play: the **children** choose.', 'Structured: teaches the **right technique**. Free play: lets them **explore**.', 'Structured: progress can be **measured**. Free play: it is hard to.']],
        [4, 'Give two advantages and two disadvantages of free play.', ['Advantage: children become more **creative**.', 'Advantage: it stays **interesting**, because it is their own.', 'Disadvantage: they may learn a **wrong technique**.', 'Disadvantage: progress is **hard to assess**. (Quarrels also count.)']]
    ],
    lesson: {
        steps: [
            {
                title: 'Three friends and a ball',
                say: ['The same ball can be a **sport**, a **game** or just **play**. It depends on the **rules**.', 'Watch what these friends do with it.'],
                see: { kind: 'toon', shots: [
                    ['The ball is a planet, and they fly around it. That is play.', { at: 'green', boy: '28 happy dance small', girl: '70 happy dance small left', things: [['ball', 50, 0, 1.3]] }],
                    ['girl: First to hit the tree five times wins!', { girl: '66 happy point small', boy: '28 happy up small' }],
                    ['They made that rule themselves. Now it is a game.', { boy: '28 happy run small', girl: '70 happy run small left' }],
                    ['Eleven against eleven, a referee, and the same rules in every country.', { boy: '24 happy run small', girl: '76 happy run small left', man: '50 plain point' }],
                    ['That is a sport. One ball, three ways to use it.', { at: 'class', teacher: '9 happy point', write: ['Play: **no rules**', 'Game: **our rules**', 'Sport: **the same rules everywhere**'] }]
                ] },
                ask: ['Your class invents a catching game and agrees on the rules. What is it?', ['A sport', 'A game', 'Play', 'A test'], 1, 'Who made the rules?', 'The players made the rules, so it is a game.']
            },
            {
                title: 'Who decides?',
                say: ['In a **structured** activity the teacher decides. In **free play** the children do.', 'Sort these.'],
                see: { kind: 'sort', groups: ['Structured', 'Free play'], items: [['Everyone practises the same throw', 0, 'Planned, step by step.'], ['"Pick any prop you like!"', 1, 'The children choose.'], ['Warm up, stations, cool down', 0, 'The teacher has a plan.'], ['Building a den out of mats', 1, 'Nobody planned that.'], ['Making up your own dance', 1, 'Creative, on the spot.'], ['A lesson on landing softly', 0, 'It teaches the right technique.']], done: 'A good week has both.' },
                ask: ['And which of the two needs an adult?', ['Only structured', 'Only free play', 'Both', 'Neither'], 2, 'What if somebody gets hurt?', 'In both, somebody has to watch over the children.']
            },
            {
                title: 'Good sides, weak sides',
                say: ['If free play is so much fun, why not do it all day? Because it has **weak sides** too.', 'Find them.'],
                see: { kind: 'sort', groups: ['Good side', 'Weak side'], items: [['Children get creative', 0, 'They invent things you would never think of.'], ['A wrong technique becomes a habit', 1, 'Nobody corrects it.'], ['It never gets boring', 0, 'They change it when they want to.'], ['You can\'t measure progress', 1, 'Everyone does something different.'], ['They learn to agree with each other', 0, 'That means a lot of talking.'], ['There can be quarrels', 1, 'Everyone wants the red hoop.']], done: 'That is why you mix it with structured lessons.' },
                ask: ['A child has invented a dangerous way to jump. What should you do?', ['Let them, it is free play', 'Step in, and show a safe way', 'End the lesson', 'Give a bad mark'], 1, 'What are you there for?', 'Free doesn\'t mean unsafe.']
            },
            {
                title: 'Dance to the Tune',
                say: ['Counting to music makes moving easy. Here is a small dance of three moves.', 'Stand up and do it with the picture. After that, **make up your own** fourth move: that is the free part.'],
                see: { kind: 'move', moves: ['jump', 'walk', 'run'], start: 'Press one, and count along.', words: { jump: 'Jump 16 times. Turn a little in the air, if you can.', walk: 'March 18 steps. Lift your knees high!', run: 'Run on the spot and count to 32.' } },
                ask: ['Which part of this dance is free play?', ['The 16 jumps', 'The marching', 'The move you make up', 'The counting'], 2, 'Who decided it?', 'You chose it yourself. The rest was structured.']
            }
        ],
        recap: ['Play: no rules. Game: **our** rules. Sport: the **same rules everywhere**.', 'Structured: the **teacher** plans. Free play: the **children** choose.', 'Free play makes children **creative**, but technique and progress are hard to check.', '**Both** need an adult who watches.']
    }
});

LearnAdd('pat', {
    id: '4a',
    notes: [
        { point: '**Props** are the equipment you use: balls, hoops, cones, mats and so on.' },
        { heading: 'Six things to think about before you buy' },
        { table: [['Factor', 'Ask yourself'], ['**Age**', 'Is it the right size and weight? Small and soft for small children'], ['**Standard**', 'Is it made well and safe to use?'], ['**Kind of sport**', 'What do we need for this activity?'], ['**Place**', 'Indoors or outdoors? Fixed, or easy to move?'], ['**Group size**', 'How many children use it at once?'], ['**Budget**', 'How much money is there?']] },
        { point: 'A big class of 40? Make **small groups**. Then you need fewer props, and nobody waits long.' },
        { heading: 'Who is what?' },
        { table: [['For', 'Props'], ['**Jumping**', 'Hula hoop, flat ring, step hurdle, agility ladder, skipping rope'], ['**Throwing, catching, aiming**', 'Ball, bean bag, basket, medicine ball'], ['**Balance and rolling**', 'Balance beam, gym mat'], ['**Crawling**', 'Training arch'], ['**Marking the place**', 'Cones, flexi pole'], ['**Teams**', 'Bibs, relay baton, parachute'], ['**Measuring**', 'Stopwatch, measuring tape, weighing scale, height chart, sit and reach box'], ['**Looking after things**', 'Foot pump, mesh bag, first aid box']] },
        { remember: 'A plastic bat for juniors, a wooden bat for seniors.' }
    ],
    cards: [
        ['Props', 'The equipment you use in physical activities'],
        ['Agility ladder', 'Lies on the ground, for jumping, hopping and turning'],
        ['Training arch', 'For crawling through, and a target for kicking'],
        ['Bib', 'Shows who is on which team'],
        ['Medicine ball', 'A heavy ball that makes your upper body stronger'],
        ['Sit and reach box', 'Measures how flexible your back and legs are'],
        ['Relay baton', 'Passed from runner to runner in a relay race'],
        ['Marking cones', 'Show where the play area starts and ends'],
        ['Foot pump', 'Fills balls with air'],
        ['Six factors for choosing props', 'Age, standard, kind of sport, place, group size, budget']
    ],
    questions: [
        ['What is a bib for?', ['Measuring speed', 'Telling the teams apart', 'Carrying balls', 'Crawling'], 1, 'You wear it over your shirt.'],
        ['Which prop makes your upper body stronger?', ['Bean bag', 'Flat ring', 'Medicine ball', 'Cone'], 2, 'It is a heavy ball.'],
        ['What does the sit and reach box measure?', ['Flexibility', 'Speed', 'Weight', 'Balance'], 0, 'You sit, and reach forward as far as you can.'],
        ['Which bat fits a class of six-year-olds?', ['A wooden bat for adults', 'A metal bat', 'No bat is safe', 'A light plastic bat'], 3, 'Age is the first thing to think about.'],
        ['You have 40 children and 10 balls. What is the best idea?', ['30 children watch', 'Make small groups', 'Cancel the lesson', 'Buy 30 balls today'], 1, 'Then everyone gets a turn soon.'],
        ['Which one would you crawl through?', ['Training arch', 'Step hurdle', 'Relay baton', 'Stopwatch'], 0, 'You can also kick a ball through it.'],
        ['Your school has no fixed playground. Which props do you choose?', ['Concrete goals', 'A fixed climbing frame', 'Mobile ones', 'None'], 2, 'You can carry them in and out. That is the "place" factor.'],
        ['A very cheap hurdle has sharp edges. Which factor speaks against it?', ['Budget', 'Group size', 'Place', 'Standard'], 3, 'A good price doesn\'t help if it isn\'t safe.'],
        ['What do you mark the edge of the play area with?', ['Bibs', 'Cones', 'Mats', 'Batons'], 1, 'Everyone can see them from far away.'],
        ['Why is a bean bag good for learning to catch?', ['It is soft and doesn\'t roll away', 'It is very heavy', 'It bounces high', 'It makes noise'], 0, 'Dropping it is no problem.']
    ],
    written: [
        [2, 'What are props? Give two examples.', ['**Equipment** used in physical activities.', 'For example **hula hoop** and **bean bag**. (Any two count.)']],
        [2, 'What are bibs and cones used for?', ['**Bibs** show who is on which team.', '**Cones** mark where the play area starts and ends.']],
        [2, 'Name two props for measuring, and say what they measure.', ['**Stopwatch**: time.', '**Sit and reach box**: flexibility. (Measuring tape, weighing scale and height chart also count.)']],
        [4, 'Explain any four factors you think about when choosing props.', ['**Age**: the right size and weight for the children.', '**Standard**: well made and safe.', '**Place**: indoors or outdoors, fixed or mobile.', '**Budget**: what the school can pay. (Group size and the kind of sport also count.)']],
        [4, 'Name one prop for each: jumping, crawling, balancing, throwing. Say how you would use it.', ['**Jumping**: a hula hoop, in and out with both feet.', '**Crawling**: a training arch, through it on hands and knees.', '**Balancing**: a balance beam, walk along it with arms out.', '**Throwing**: a bean bag, into a basket.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Open the store room',
                say: ['Behind this door is everything a facilitator needs. Some names are new.', 'Tap each prop to find out what it does.'],
                see: { kind: 'props', items: ['ladder', 'hoop', 'hurdle', 'arch', 'beanbag', 'medicine', 'beam', 'mat', 'cone', 'bib', 'baton', 'parachute', 'rope', 'reach', 'watch', 'pump'], start: 'Sixteen props. Do you know them all?', done: 'That was the whole shelf!' },
                ask: ['Which prop is pulled up by the whole group together?', ['The parachute', 'The baton', 'The stopwatch', 'The bib'], 0, 'It is big, round and colourful.', 'Everyone holds the edge. If one lets go, you can see it.']
            },
            {
                title: 'What is it for?',
                say: ['You want to practise one skill. Which prop do you fetch?', 'Put each prop with its job.'],
                see: { kind: 'sort', groups: ['Jumping', 'Throwing', 'Measuring'], items: [['Step hurdle', 0, 'Over it, and land softly.'], ['Bean bag', 1, 'Soft, and it doesn\'t roll away.'], ['Stopwatch', 2, 'It measures time.'], ['Agility ladder', 0, 'From space to space.'], ['Sit and reach box', 2, 'It measures flexibility.'], ['Medicine ball', 1, 'Heavy, so use both hands.'], ['Skipping rope', 0, 'Jump every time it comes round.']], done: 'You could run the store room now.' },
                ask: ['You want to know how flexible a child\'s back is. What do you fetch?', ['A relay baton', 'The sit and reach box', 'A foot pump', 'A flexi pole'], 1, 'The name tells you how to use it.', 'Sit down, reach forward, and read the number.']
            },
            {
                title: 'Shopping with a list',
                say: ['You may buy new things! But first there are **six questions**: age, standard, sport, place, group size, budget.', 'Tap the map.'],
                see: { kind: 'flow', begin: 'Tap a factor to see what you should ask.', rows: [{ items: [{ name: 'Age', formula: 'who?', about: 'a six-year-old needs a light bat and a soft ball.' }, { name: 'Standard', formula: 'how good?', about: 'no sharp edges, and it doesn\'t break in a week.' }, { name: 'Kind of sport', formula: 'what for?', about: 'what will we play? Hurdles don\'t help with swimming.' }] }, { arrow: 'and then', items: [{ name: 'Place', formula: 'where?', about: 'indoors or outdoors? Fixed, or do you have to carry it?' }, { name: 'Group size', formula: 'how many?', about: '40 children in groups of 8 need five sets.' }, { name: 'Budget', formula: 'how much?', about: 'first what you need, then what would be nice.' }] }, { arrow: 'all six answered?', items: [{ name: 'Buy it', about: 'now you know it will really be used.' }] }] },
                ask: ['The hall has to be empty every afternoon. Which factor is important here?', ['Age', 'Budget', 'Place', 'Group size'], 2, 'Can you carry a fixed climbing frame away?', 'You need mobile props that you can put away.']
            },
            {
                title: 'Forty children, five hoops',
                say: ['There will never be enough of everything. **Small groups** solve it.', 'Slide, and see how long a child waits for a turn at the hoops.'],
                see: {
                    kind: 'sheet', formula: '=(B1/B2-1)*20', mark: [3, 1],
                    slides: [{ id: 'kids', label: 'Children', from: 10, to: 60, step: 5, start: 40 }, { id: 'sets', label: 'Hoops', from: 1, to: 10, start: 5 }],
                    cells: v => [['Children', v.kids], ['Hoops', v.sets], ['Children per hoop', +(v.kids / v.sets).toFixed(1)], ['Seconds of waiting', Math.max(0, Math.round((v.kids / v.sets - 1) * 20))]],
                    words: v => { const wait = Math.max(0, Math.round((v.kids / v.sets - 1) * 20)); return wait > 200 ? 'So much waiting! Somebody will start a quarrel. Give the other groups something else to do.' : wait > 80 ? 'Quite a long wait. A second station with other props would help.' : 'Short waits, and everyone keeps moving.'; }
                },
                ask: ['You have 40 children and only 5 hoops. What is the best plan?', ['Everyone waits in one line', 'Groups at different stations, then change', 'Only 5 children play', 'No hoops today'], 1, 'What could the others do in the meantime?', 'One group has the hoops, and the others use balls, mats or ropes. Then they change.']
            }
        ],
        recap: ['Choose by **age, standard, sport, place, group size, budget**.', '**Bib** = teams, **cone** = edges, **arch** = crawling, **medicine ball** = strength.', '**Sit and reach box** = flexibility.', 'Few props? Make **small groups** and stations.']
    }
});

LearnAdd('pat', {
    id: '4b',
    notes: [
        { point: '**Inventory**: all the things you keep in stock to use later. Keeping a list of them is called **inventory management**.' },
        { heading: 'Why keep track?' },
        { point: 'You **never run out** in the middle of a lesson.' },
        { point: 'Broken things are **replaced in time**.' },
        { point: 'There is **no rush** at the last minute, and no money wasted on things you already have.' },
        { heading: 'How it works' },
        { table: [['Step', 'What to do'], ['**Count**', 'Check the store room **every week or month** (an **audit**)'], ['**Write down**', '**Available, damaged, lost**'], ['**Repair or replace**', 'Take broken props out **at once**. They can hurt somebody'], ['**Order early**', 'Things that don\'t spoil can be bought **ahead**'], ['**Put away**', 'Clean, in mesh bags, always in the **same place**']] },
        { point: '**Ready to use** = total − damaged − lost.' },
        { remember: 'Count, write, repair, order, put away.' }
    ],
    cards: [
        ['Inventory', 'All the things kept in stock to use later'],
        ['Audit', 'A regular check where you count everything'],
        ['Three columns of an inventory sheet', 'Available, damaged, lost'],
        ['Mesh bag', 'A net bag for storing and carrying balls'],
        ['How often to count', 'Every week or every month'],
        ['What to do with a broken prop', 'Take it out at once, then repair or replace it'],
        ['Ready to use', 'Total − damaged − lost']
    ],
    questions: [
        ['What is an inventory?', ['A new invention', 'The things kept in stock for later', 'A kind of sport', 'A list of students'], 1, 'In a school it means all the props in the store room.'],
        ['How often should the store room be checked?', ['Once in ten years', 'Never', 'Every week or month', 'Only after an accident'], 2, 'Then there are no surprises.'],
        ['There were 20 balls. 3 are damaged and 2 are lost. How many are ready to use?', ['15', '17', '18', '25'], 0, '20 − 3 − 2 = 15.'],
        ['A hurdle has a sharp broken edge. What do you do first?', ['Use it carefully', 'Paint it', 'Wait for the audit', 'Take it out of use'], 3, 'Somebody could get hurt today.'],
        ['What is an audit?', ['A music test', 'A regular count and check', 'A sale', 'A warm up'], 1, 'You compare the list with what is really there.'],
        ['Which three things does an inventory sheet show?', ['Available, damaged, lost', 'Red, green, blue', 'Name, age, class', 'Monday, Tuesday, Wednesday'], 0, 'Now you know what to buy.'],
        ['Why can you buy cones ahead of time?', ['They are heavy', 'They grow', 'They don\'t spoil', 'They are free'], 2, 'Things that last can be stocked early.'],
        ['What is a mesh bag for?', ['Measuring', 'Crawling', 'First aid', 'Storing balls'], 3, 'It is light, and you can see what is inside.'],
        ['What happens without an inventory?', ['Nothing', 'You notice in class that something is missing', 'Props repair themselves', 'You save money'], 1, 'Then comes the rush at the last minute.'],
        ['You need 25 bibs and have 18 good ones. How many do you order?', ['7', '18', '25', '43'], 0, '25 − 18 = 7.']
    ],
    written: [
        [2, 'What is inventory management?', ['**Keeping track** of all the things in stock.', 'So you know what is **available, damaged or lost**.']],
        [2, 'A school has 30 skipping ropes: 4 are damaged and 3 are lost. How many are ready to use? How many must it get to have 30 again?', ['Ready: 30 − 4 − 3 = **23**.', 'To get: 30 − 23 = **7** (or repair 4 and buy 3).']],
        [2, 'What should you do with a damaged prop?', ['Take it **out of use at once**, so nobody gets hurt.', '**Repair or replace** it, and write it down.']],
        [4, 'Why is an inventory important? Give four reasons.', ['Props are always **there when you need them**.', 'Damaged things are **replaced in time**, which keeps children safe.', 'There is **no rush** at the last minute.', 'You don\'t **waste money** on things you already have.']],
        [4, 'Describe how you would do a monthly audit of the store room.', ['**Count** every kind of prop.', 'Write down what is **available, damaged and lost**.', 'Take **damaged** ones out, and repair or replace them.', '**Order** what is missing, and put everything back in its place.']]
    ],
    lesson: {
        steps: [
            {
                title: 'The ball that wasn\'t there',
                say: ['It is Sports Day. What can possibly go wrong?', 'Watch.'],
                see: { kind: 'toon', shots: [
                    ['Sports Day! The whole school is waiting for the final.', { at: 'green', teacher: '24 happy up', boy: '58 happy up small', girl: '76 happy up small' }],
                    ['Ms Rani opens the store room, and both balls are flat.', { at: 'room', teacher: '34 shock up', things: [['sack', 70, 0, 1.1], ['ball', 56, 0, 0.7]] }],
                    ['boy: And the pump?', { boy: '76 plain small left' }],
                    ['teacher: Somebody borrowed it last term...', { teacher: '34 sad think' }],
                    ['If only somebody had checked last week! That is what an inventory is for.', { at: 'class', teacher: '9 happy point', boy: 'off', write: ['**Count** every month', '**Write down** what is broken', '**Order** in time'] }]
                ] },
                ask: ['What would have saved Sports Day?', ['Better weather', 'A check of the store room a week before', 'More students', 'A louder whistle'], 1, 'When could she still have bought a pump?', 'A regular check finds problems while there is still time.']
            },
            {
                title: 'Read the sheet',
                say: ['An inventory sheet has a row for each prop: how many there are, how many are **damaged**, and how many are **lost**.', 'Can you read it?'],
                see: { kind: 'table', head: ['Prop', 'Total', 'Damaged', 'Lost'], rows: [['Footballs', 20, 3, 2], ['Cones', 40, 0, 6], ['Mats', 10, 1, 0], ['Bibs', 24, 0, 0]], asks: [['Tap the prop that is completely fine.', 'row', 3, 'No bib is damaged or lost.'], ['Tap the column that tells you what to take out of use.', 'col', 2, 'Damaged things can hurt somebody.'], ['Tap the biggest number of lost things.', 'cell', [1, 3], 'Six cones! They probably lie somewhere on the field.']], done: 'One look, and you know what to buy.' },
                ask: ['How many footballs can you use today?', ['20', '17', '15', '5'], 2, 'Take away the damaged AND the lost ones.', '20 − 3 − 2 = 15.']
            },
            {
                title: 'The monthly check',
                say: ['An **audit** sounds difficult, but it is only five steps.', 'Go through them once.'],
                see: { kind: 'cycle', centre: 'Audit', button: 'Start the check', start: 'Press the button to begin.', items: [{ name: 'Count', about: 'every ball, every hoop, every cone.' }, { name: 'Write', about: 'available, damaged, lost.' }, { name: 'Repair', about: 'take broken props out at once. Fix or replace them.' }, { name: 'Order', about: 'early, so that it arrives in time.' }, { name: 'Put away', about: 'clean, in bags, in the same place. Next month it starts again.' }] },
                ask: ['During the count you find a mat with a big hole. What is next?', ['Put it at the bottom of the pile', 'Write it down and take it out of use', 'Use it for small children', 'Hide it'], 1, 'Could somebody trip over it?', 'Safety first, then repair or replace.']
            },
            {
                title: 'How many do we order?',
                say: ['Now you run the store room. You always want **30 balls** that are ready to use.', 'Slide the damaged and lost ones, and see what you must order.'],
                see: {
                    kind: 'sheet', formula: '=B1-B2-B3', mark: [3, 1],
                    slides: [{ id: 'bad', label: 'Damaged', from: 0, to: 15, start: 4 }, { id: 'gone', label: 'Lost', from: 0, to: 15, start: 3 }],
                    cells: v => [['Total', 30], ['Damaged', v.bad], ['Lost', v.gone], ['Ready to use', 30 - v.bad - v.gone], ['To order', v.bad + v.gone]],
                    words: v => v.bad + v.gone === 0 ? 'Nothing to order. What a tidy school!' : v.bad + v.gone > 15 ? `Only ${30 - v.bad - v.gone} are left. This was noticed much too late.` : `30 − ${v.bad} − ${v.gone} = ${30 - v.bad - v.gone} are ready. Order ${v.bad + v.gone}, or repair some of the damaged ones.`
                },
                ask: ['30 hoops: 5 damaged, 4 lost. How many are ready to use?', ['21', '25', '26', '39'], 0, '30 − 5 − 4', '21 are ready, so 9 have to be repaired or bought.']
            }
        ],
        recap: ['**Inventory** = everything in stock.', 'Check it **every week or month**: available, damaged, lost.', 'Broken? **Out of use at once**.', 'Ready to use = total − damaged − lost.']
    }
});
