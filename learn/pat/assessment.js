// Physical Activity Trainer (code 418), Unit 2: finding out how children are doing
LearnAdd('pat', {
    id: '2a',
    notes: [
        { point: '**Assessment** comes from the Latin word *assidere*, "to sit beside". It answers two questions: **what** did they learn, and **how well**?' },
        { table: [['Assessment', 'Evaluation'], ['Goes on **all the time**', 'Comes at the **end**'], ['Helps you **improve**', '**Judges** how good it was'], ['Gives **feedback**', 'Gives a **grade**'], ['"Try bending your knees"', '"B grade"']] },
        { point: 'Both need **criteria** (what you look for), **measures** and **evidence**.' },
        { heading: 'Three types of evaluation' },
        { table: [['Type', 'When', 'Why'], ['**Formative**', 'During the course', 'To improve teaching and learning'], ['**Summative**', 'At the end', 'To see what was achieved'], ['**Diagnostic**', 'When something goes wrong', 'To find the **exact problem**, and then fix it (**remedial action**)']] },
        { heading: 'Two kinds of fitness' },
        { table: [['Health-related', 'Skill-related'], ['**Cardiovascular endurance**: heart and lungs', '**Action**: running, turning, twisting'], ['**Strength**', '**Balance**: staying steady'], ['**Flexibility**', '**Coordination**: eyes, hands and feet together'], ['**Anaerobic capacity**: short, hard effort', ''], ['**Body composition**, measured with BMI', '']] },
        { point: '**BMI** = weight in kg ÷ (height in m)². First square the height, then divide.' },
        { point: 'Children **under 7** are not tested for health-related fitness. Watch their **skills** instead.' },
        { remember: 'Formative = while it forms. Summative = sum at the end. Diagnostic = like a doctor.' }
    ],
    cards: [
        ['Assessment', 'Going on all the time, to find out what was learnt and how well, and to improve it'],
        ['Evaluation', 'A judgement at the end, often with a grade'],
        ['Formative evaluation', 'During the course, to improve teaching and learning'],
        ['Summative evaluation', 'At the end of the course, to see what was achieved'],
        ['Diagnostic evaluation', 'Finds the exact problem, so you can fix it'],
        ['Remedial action', 'Extra help that fixes a problem you found'],
        ['Cardiovascular endurance', 'How long your heart and lungs can keep working'],
        ['BMI', 'Weight in kg divided by height in metres squared'],
        ['Coordination', 'Eyes, hands and feet working together, like catching a ball'],
        ['Flexibility', 'How far your joints can move']
    ],
    questions: [
        ['What does the Latin word behind "assessment" mean?', ['To stand in front', 'To sit beside', 'To write down', 'To run after'], 1, 'The teacher sits next to the learner and helps.'],
        ['Which one goes on all the time and gives feedback?', ['Evaluation', 'A final exam', 'Assessment', 'A certificate'], 2, 'Evaluation comes at the end and judges.'],
        ['A test at the end of the year is', ['summative', 'formative', 'diagnostic', 'remedial'], 0, 'It sums up what was achieved.'],
        ['A child always misses the ball. You find out that they close their eyes. What is this?', ['Summative evaluation', 'A grade', 'Body composition', 'Diagnostic evaluation'], 3, 'You found the exact problem, and now you can fix it.'],
        ['What is BMI?', ['Weight × height', 'Weight ÷ height²', 'Height ÷ weight', 'Height²'], 1, 'Weight in kg and height in metres.'],
        ['Which one is skill-related fitness?', ['Balance', 'Strength', 'Flexibility', 'Body composition'], 0, 'Action and coordination are the other two.'],
        ['Catching a ball shows good', ['flexibility', 'endurance', 'coordination', 'body composition'], 2, 'Eyes and hands have to work together.'],
        ['From what age can health-related fitness be tested?', ['3', '4', '5', '7'], 3, 'Before that, look at their skills.'],
        ['What is remedial action?', ['A punishment', 'Help that fixes the problem you found', 'A medal', 'A final test'], 1, 'It follows a diagnostic evaluation.'],
        ['Which part of fitness does a long, slow run need most?', ['Cardiovascular endurance', 'Balance', 'Flexibility', 'Coordination'], 0, 'Your heart and lungs have to keep going.']
    ],
    written: [
        [2, 'Give two differences between assessment and evaluation.', ['Assessment goes on **all the time**, evaluation comes at the **end**.', 'Assessment helps to **improve**, evaluation **judges** and gives a grade.']],
        [2, 'A child is 1.2 m tall and weighs 24 kg. Work out the BMI.', ['BMI = weight ÷ height² = 24 ÷ (1.2 × 1.2) = 24 ÷ 1.44.', 'BMI = **16.7** (about).']],
        [2, 'What is diagnostic evaluation?', ['It finds the **exact problem** that stops a student from learning.', 'After that comes **remedial action**.']],
        [4, 'Explain the three types of evaluation with one example each.', ['**Formative**: during the course, such as watching a practice and giving tips.', '**Summative**: at the end, such as a final test.', '**Diagnostic**: finds the cause of a problem, such as why a child keeps missing the ball.', 'After a diagnostic evaluation you take **remedial action**.']],
        [4, 'How are health-related and skill-related fitness different? Name two parts of each.', ['**Health-related**: how well your body keeps working and stays healthy.', 'For example **strength** and **flexibility**.', '**Skill-related**: how well you can control your movements.', 'For example **balance** and **coordination**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Sit beside them',
                say: ['You are learning to ride a bicycle. Who helps you more: a person who calls out "4 out of 10!", or one who runs beside you and says "look ahead, not down"?', 'The second one **assesses**. The first one **evaluates**.'],
                see: { kind: 'sort', groups: ['Assessment', 'Evaluation'], items: [['"Bend your knees more"', 0, 'Feedback you can use right now.'], ['A grade on your report', 1, 'A judgement at the end.'], ['Watching every lesson', 0, 'It goes on all the time.'], ['The final test', 1, 'It closes the course.'], ['"What was hard for you today?"', 0, 'It helps both of you.'], ['Ranking the class', 1, 'It only says who was better.']], done: 'One helps you grow, the other measures how tall you are.' },
                ask: ['Which one comes at the end?', ['Assessment', 'Evaluation', 'Both', 'Neither'], 1, 'Which one closes the course?', 'Assessment happens along the way, and evaluation at the end.']
            },
            {
                title: 'Three doctors\' questions',
                say: ['**Formative**: how is it going? **Summative**: how did it go? **Diagnostic**: what exactly is wrong?', 'Which is which?'],
                see: { kind: 'sort', groups: ['Formative', 'Summative', 'Diagnostic'], items: [['A tip during practice', 0, 'The skill is still forming.'], ['The exam in March', 1, 'It sums up the year.'], ['Why does she fall at every landing?', 2, 'You are looking for the exact cause.'], ['A quick quiz after Unit 1', 0, 'There is still time to improve.'], ['He misses because he shuts his eyes', 2, 'Found it!'], ['The certificate at the end', 1, 'The course is over.']], done: 'While it forms, the sum at the end, and like a doctor.' },
                ask: ['You found out why a child keeps falling. What comes next?', ['A bad grade', 'Remedial action', 'A final exam', 'Nothing'], 1, 'What does a doctor do after finding the problem?', 'Remedial action: the right practice for this problem.']
            },
            {
                title: 'Balance, or something else?',
                say: ['Fitness has two sides. **Health-related** keeps your body going. **Skill-related** controls your movements: **action, balance, coordination**.', 'Watch the three skills.'],
                see: { kind: 'move', moves: ['balance', 'run', 'kick'], words: { balance: 'Balance: steady on one leg, with the arms out.', run: 'Action: running, and changing direction.', kick: 'Coordination: the eyes watch the ball and the foot meets it.' } },
                ask: ['How long you can run without stopping is', ['balance', 'coordination', 'cardiovascular endurance', 'flexibility'], 2, 'Cardio = heart.', 'This one is health-related: your heart and lungs keep going.']
            },
            {
                title: 'Work out a BMI',
                say: ['**BMI** compares weight with height. Divide the weight by the height, and then by the height **again**.', 'Slide, and watch the sheet work it out.'],
                see: {
                    kind: 'sheet', formula: '=B1/(B2*B2)', mark: [2, 1],
                    slides: [{ id: 'kg', label: 'Weight in kg', from: 15, to: 70, start: 36 }, { id: 'cm', label: 'Height in cm', from: 100, to: 180, start: 150 }],
                    cells: v => [['Weight (kg)', v.kg], ['Height (m)', (v.cm / 100).toFixed(2)], ['BMI', (v.kg / (v.cm / 100) ** 2).toFixed(1)]],
                    words: v => `${v.kg} ÷ (${(v.cm / 100).toFixed(2)} × ${(v.cm / 100).toFixed(2)}) = ${(v.kg / (v.cm / 100) ** 2).toFixed(1)}. Everyone grows at their own speed, so for children only a doctor can say what the number means.`
                },
                ask: ['Weight 32 kg, height 1.6 m. What is the BMI?', ['20', '12.5', '51.2', '5'], 1, '1.6 × 1.6 = 2.56. Now divide.', '32 ÷ 2.56 = 12.5. Most people forget to square the height.']
            }
        ],
        recap: ['**Assessment** helps along the way, **evaluation** judges at the end.', '**Formative** during, **summative** at the end, **diagnostic** finds the problem.', 'Skill-related: **action, balance, coordination**.', 'BMI = kg ÷ (m × m).']
    }
});

LearnAdd('pat', {
    id: '2b',
    notes: [
        { point: '**Health** (World Health Organization): being well in **body, mind and with other people**, and not only being free from illness.' },
        { heading: 'A lesson that checks skills: the circuit' },
        { table: [['Part', 'Time', 'What happens'], ['**Warm up**', '5 minutes', 'Gets muscles and heart ready'], ['**Activity**', '25 minutes', 'Small groups move from **station to station**: running, hopping, throwing, dribbling'], ['**Cool down**', '5 minutes', 'Slow down and stretch']] },
        { point: 'The facilitator walks around, **watches and writes down** what they see. Children who find something hard get **extra practice**.' },
        { heading: 'Why write reports?' },
        { point: 'To see **strengths** and what to **improve**.' },
        { point: 'To check your own **teaching**, and change it if needed.' },
        { point: 'To find **talent**.' },
        { point: 'To **motivate** children, and keep **parents** informed.' },
        { heading: 'The report card' },
        { table: [['Mark', 'Means'], ['**3**', 'Excellent: they do it every time'], ['**2**', 'Competent: they do it most of the time'], ['**1**', 'Needs improvement'], ['**NA**', 'Not assessed this term']] },
        { point: 'A good report looks at more than skills: does the child know the **rules and ideas**, stay **fit**, behave **responsibly**, and **enjoy** moving?' },
        { remember: 'Write what you saw, kindly and clearly. First what works, then what to practise.' }
    ],
    cards: [
        ['Health (WHO)', 'Being well in body, mind and with other people, not only without illness'],
        ['Warm up', 'About 5 easy minutes that get muscles and heart ready'],
        ['Cool down', 'About 5 minutes of slowing down and stretching'],
        ['Circuit', 'Small groups move from one station to the next'],
        ['Progress report', 'Tells parents and teachers how a child is developing'],
        ['3, 2, 1 on the report card', 'Excellent, competent, needs improvement'],
        ['NA', 'Not assessed'],
        ['Talent identification', 'Finding children who are especially good at something']
    ],
    questions: [
        ['What is health, according to the WHO?', ['Not being ill', 'Being well in body, mind and with others', 'Being strong', 'Being thin'], 1, 'Being free from illness alone isn\'t enough.'],
        ['What comes first in a lesson?', ['The cool down', 'The test', 'The warm up', 'The match'], 2, 'Cold muscles get hurt more easily.'],
        ['On the report card, what does a 1 mean?', ['Needs improvement', 'Excellent', 'First in class', 'Not assessed'], 0, '3 is the best mark here.'],
        ['A child was ill and missed all the throwing lessons. What do you write?', ['1', '2', '3', 'NA'], 3, 'You can\'t judge what you haven\'t seen.'],
        ['How do children move in a circuit?', ['All do the same', 'In small groups, from station to station', 'They sit and watch', 'One at a time, others wait'], 1, 'So nobody stands around waiting.'],
        ['What is a good first line for a report?', ['Something the child does well', 'The worst mark', 'A comparison with a friend', 'The fees'], 0, 'After that comes what to practise.'],
        ['Why do reports help the teacher too?', ['They look nice', 'They fill time', 'They show if the teaching works', 'They don\'t'], 2, 'If most of the class can\'t do it, change the lesson.'],
        ['Which of these belongs on a good report besides skills?', ['The child\'s shoes', 'The parents\' jobs', 'The weather', 'Responsible behaviour'], 3, 'Knowing the rules, fitness and enjoying it also count.'],
        ['What does a cool down do?', ['Makes you sweat', 'Brings your body slowly back to rest', 'Builds the most strength', 'Ends the term'], 1, 'Stretch and breathe slowly.'],
        ['Someone struggles at the hopping station. What now?', ['Extra practice', 'Skip it for ever', 'A punishment', 'Laugh'], 0, 'That is why you watch and write things down.']
    ],
    written: [
        [2, 'How does the World Health Organization define health?', ['Being completely well in **body, mind and social life**.', '**Not only** the absence of illness.']],
        [2, 'What do the marks 3, 2, 1 and NA mean on a progress report?', ['**3** excellent, **2** competent.', '**1** needs improvement, **NA** not assessed.']],
        [2, 'Why do we warm up and cool down?', ['**Warm up**: gets muscles and heart ready, so you get hurt less.', '**Cool down**: brings the body slowly back to rest.']],
        [4, 'Give four reasons for writing a progress report.', ['To show a child\'s **strengths** and what to improve.', 'To check and improve the **teaching**.', 'To find **talent**.', 'To **motivate** the child and inform the parents.']],
        [4, 'Plan a 35-minute lesson in which you check running, hopping, throwing and dribbling.', ['**Warm up** for 5 minutes.', 'Make **small groups** and stations, one for each skill, for 25 minutes.', 'Walk around, **watch and write down** what you see.', '**Cool down** for 5 minutes. Plan extra practice for those who need it.']]
    ],
    lesson: {
        steps: [
            {
                title: 'What is healthy?',
                say: ['Ravi never has a cold. But he sleeps badly, worries a lot, and has nobody to play with. Is he healthy?', 'Build up what **health** really means.'],
                see: { kind: 'layers', label: 'The parts of health', start: 'Add one part after another.', items: [{ name: 'Body', colour: '#9BD67D', h: 40, w: 215, caption: 'Body: you can move, and nothing hurts. Ravi has this one.' }, { name: 'Mind', colour: '#9CC4FF', h: 40, w: 170, caption: 'Mind: you feel calm and can cope with worries.' }, { name: 'Others', colour: '#FFD27A', h: 40, w: 125, caption: 'With others: you have people you can talk to and play with. Only all three together are health.' }] },
                ask: ['So is Ravi healthy, according to the WHO?', ['Yes, he has no cold', 'Not completely', 'Only in summer', 'You can\'t say anything'], 1, 'How many of the three parts does he have?', 'Health is body, mind and other people together. Ravi could use a friend, and someone to talk to.']
            },
            {
                title: 'Thirty-five minutes',
                say: ['You want to see how well 30 children run, hop and throw. If they go one by one, 29 wait. Use a **circuit**!', 'Put the lesson in order.'],
                see: { kind: 'cycle', once: true, centre: 'One lesson', button: 'Start', start: 'Press the button to begin.', items: [{ name: 'Warm up', about: '5 minutes of easy moving. Cold muscles get hurt.' }, { name: 'Station 1', about: 'running and hopping. You watch, and you write.' }, { name: 'Station 2', about: 'throwing and dribbling. The groups change places.' }, { name: 'Cool down', about: '5 minutes of slow moving and stretching.' }, { name: 'Your notes', about: 'who needs extra practice, and in what?' }] },
                ask: ['What does the facilitator do during the stations?', ['Drinks tea', 'Watches and writes down what they see', 'Plays in one team', 'Plans the next lesson'], 1, 'How else would you remember it for the report?', 'Notes now mean fair reports later.']
            },
            {
                title: 'Read a report card',
                say: ['This is the report of Meera (7). **3** is excellent, **2** competent, **1** needs improvement, **NA** not assessed.', 'Can you read it?'],
                see: { kind: 'table', head: ['Skill', 'Term 1', 'Term 2'], rows: [['Running', 3, 3], ['Hopping', 1, 2], ['Throwing', 2, 2], ['Swimming', 'NA', 1]], asks: [['Tap the skill she was best at all year.', 'row', 0, 'Two 3s: excellent both times.'], ['Tap the skill that got better from 1 to 2.', 'row', 1, 'The extra practice worked.'], ['Tap the box that was not assessed.', 'cell', [3, 1], 'NA. The pool was closed in Term 1.']], done: 'Now you know what to practise next term: swimming.' },
                ask: ['Her parents see the 1 in swimming and are upset. What do you tell them?', ['She is bad at sports', 'She only just started, and here is what we practise next', 'Nothing', 'She should stop'], 1, 'When was swimming first assessed?', 'A 1 isn\'t a failure. It shows where practice helps.']
            },
            {
                title: 'Words that help',
                say: ['Marks are short. **Words** tell you more, if they are kind and clear.', 'Which sentence belongs in a report?'],
                see: { kind: 'sort', groups: ['Write this', 'Better not'], items: [['"Lands softly after a jump."', 0, 'Clear, and something you saw.'], ['"Lazy."', 1, 'This hurts, and helps nobody.'], ['"Next: throw with the opposite foot forward."', 0, 'Now everyone knows what to practise.'], ['"Worse than his sister."', 1, 'Compare a child only with their own past.'], ['"Helps others to put the props away."', 0, 'Responsible behaviour counts too.'], ['"OK."', 1, 'OK at what?']], done: 'First what works, then what comes next.' },
                ask: ['Who reads a progress report?', ['Only the child', 'Only the principal', 'Parents, teachers and the child', 'Nobody'], 2, 'Who wants to know how the child is doing?', 'That is why it has to be clear and kind.']
            }
        ],
        recap: ['Health is **body, mind and other people**.', 'Lesson: **warm up, stations, cool down**, and notes while you watch.', 'Report card: **3** excellent, **2** competent, **1** needs improvement, **NA** not assessed.', 'Write what you saw: first what works, then what to practise.']
    }
});
