// Grammar: tenses, modals, subject and verb, reported speech, determiners
LearnAdd('english', {
    id: 'w1',
    notes: [
        { heading: 'What a tense does' },
        { point: 'A **tense** tells us **when** something happens. Look for the **time word** first.' },
        { heading: 'Present' },
        { table: [['Tense', 'Form', 'Use', 'Time words'], ['Simple present', 'play / plays', 'Habits and facts', 'every day, always'], ['Present continuous', 'is/are playing', 'Happening now', 'now, at the moment'], ['Present perfect', 'has/have played', 'Finished, and matters now', 'already, just, yet, since, for'], ['Present perfect continuous', 'has/have been playing', 'Started before, still going on', 'since, for']] },
        { heading: 'Past' },
        { table: [['Tense', 'Form', 'Use', 'Time words'], ['Simple past', 'played', 'Finished in the past', 'yesterday, last week, ago'], ['Past continuous', 'was/were playing', 'Going on at a past moment', 'while, when'], ['Past perfect', 'had played', 'The earlier of two past actions', 'before, by the time']] },
        { heading: 'Future' },
        { table: [['Tense', 'Form', 'Use'], ['Simple future', 'will play', 'A promise, a decision or what we expect'], ['Going to', 'is going to play', 'A plan already made'], ['Future perfect', 'will have played', 'Finished before a time in the future']] },
        { heading: 'For your exam' },
        { remember: 'Use **since** for a starting point (since 2020) and **for** a length of time (for two years).' },
        { trap: 'With yesterday, ago or last week, use the simple past. "I have seen him yesterday" is wrong.' }
    ],
    cards: [
        ['since or for: ___ Monday', 'since. Monday is a starting point'],
        ['since or for: ___ three hours', 'for. Three hours is a length of time'],
        ['The earlier of two past actions', 'Past perfect: had + third form'],
        ['Form of the present perfect', 'has or have + third form'],
        ['Which tense goes with ago', 'Simple past'],
        ['Which tense goes with right now', 'Present continuous'],
        ['Third form of write', 'written'],
        ['Third form of go', 'gone']
    ],
    questions: [
        ['She ___ to school by bus every day.', ['goes', 'go', 'is going', 'went'], 0, '"Every day" shows a habit, and she takes goes.'],
        ['Look! The baby ___.', ['sleeps', 'is sleeping', 'slept', 'has slept'], 1, '"Look!" tells you that it is happening now.'],
        ['I ___ him yesterday.', ['have met', 'meet', 'met', 'had meet'], 2, '"Yesterday" needs the simple past.'],
        ['We have lived here ___ 2015.', ['for', 'from', 'by', 'since'], 3, '2015 is a starting point.'],
        ['The train ___ before we reached the station.', ['had left', 'has left', 'leaves', 'is leaving'], 0, 'The train left first, so it takes the past perfect.'],
        ['While I ___, the lights went out.', ['read', 'was reading', 'have read', 'am reading'], 1, 'Reading was going on when something else happened.'],
        ['He has already ___ his homework.', ['did', 'do', 'done', 'doing'], 2, 'After has, use the third form.'],
        ['It has been raining ___ two hours.', ['since', 'from', 'at', 'for'], 3, 'Two hours is a length of time.'],
        ['By next June, she ___ her course.', ['will have finished', 'finished', 'has finished', 'finishes'], 0, 'It will be complete before a time in the future.'],
        ['Water ___ at 100°C at sea level.', ['is boiling', 'boils', 'boiled', 'has boiled'], 1, 'Facts take the simple present.']
    ],
    written: [
        [2, 'Correct the error: "I have seen this film last week."', ['"Last week" needs the simple past', 'I saw this film last week']],
        [2, 'Correct the error: "She is living here since 2018."', ['It started before and still goes on', 'She has been living here since 2018']],
        [2, 'Fill in: "When we ___ (reach) the hall, the show ___ (begin) already."', ['reached', 'had begun already, or had already begun']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, ravi: { like: 'boy' }, meena: { like: 'girl' } },
        cover: { at: 'class', write: ['yesterday · today · tomorrow'], miss: '9 happy point', ravi: '91 happy up left' },
        steps: [
            {
                title: 'Every day, or right now?',
                say: ['A habit takes the **simple present**. Something happening now takes **is, am or are + ing**.'],
                see: { kind: 'toon', shots: [
                    ['Ravi plays cricket every day. It is his habit.', { do: 'ravi hit', at: 'green', ravi: '40 happy up', things: [['ball', 56, 0, 0.9, 'float']] }],
                    ['A habit takes the simple present.', { at: 'class', miss: '9 happy point', write: ['Ravi **plays** every day.', 'habit = simple present'] }],
                    ['But look at him now. What is he doing?', { at: 'bedroom', ravi: '74 sleep lie y=-46' }],
                    ['He is sleeping! It is happening right now.', { do: '-', at: 'class', miss: '9 happy point', write: ['Ravi **is sleeping** now.', 'now = is / am / are + ing'] }]
                ] },
                ask: ['Listen! Someone ___ at the door.', ['knocks', 'is knocking', 'knocked', 'has knocked'], 1, 'Is it a habit, or is it happening now?', '"Listen!" tells you it is happening at this moment.']
            },
            {
                title: 'Finished, or still important?',
                say: ['With **yesterday** or **ago**, use the simple past. With **just, already or yet**, use has or have.'],
                see: { kind: 'toon', shots: [
                    ['meena: I ate a whole cake yesterday!', { at: 'kitchen', meena: '40 happy', things: [['cake', 60, 0, 1, 'pop']] }],
                    ['Yesterday is over. So we use the simple past.', { at: 'class', miss: '9 happy point', write: ['I **ate** a cake **yesterday**.', 'yesterday, ago, last week'] }],
                    ['meena: Sorry, there is no cake. I have just eaten it.', { at: 'kitchen', meena: '40 sly' }],
                    ['It just happened, and it matters now. So we use have, and the third form.', { at: 'class', miss: '9 happy point', write: ['I **have just eaten** it.', 'just, already, yet'] }],
                    ['Never mix them up!', { write: ['no: I have eaten it yesterday.', 'yes: I ate it yesterday.'] }]
                ] },
                ask: ['They ___ the match two days ago.', ['won', 'have won', 'had win', 'are winning'], 0, 'Which word tells you the time?', '"Ago" always takes the simple past.']
            },
            {
                title: 'Since or for?',
                say: ['**Since** goes with a starting point. **For** goes with a length of time.'],
                see: { kind: 'toon', shots: [
                    ['Meena started waiting for the bus at eight o\'clock.', { at: 'road', meena: '14 sad', things: [['clock', 84, 0, 0.9, 'pop']] }],
                    ['She is still waiting. She has been waiting since eight.', { at: 'class', miss: '9 happy point', write: ['She has been waiting', '**since** eight o\'clock.', 'since + starting point'] }],
                    ['Now it is ten. She has been waiting for two hours!', { write: ['She has been waiting', '**for** two hours.', 'for + how long'] }],
                    ['meena: Two hours! I could have walked!', { at: 'road', meena: '14 angry hips' }]
                ] },
                ask: ['I have known her ___ childhood.', ['for', 'from', 'since', 'by'], 2, 'Is childhood a starting point, or a length of time?', 'It is the point when it all began, so we use since.']
            },
            {
                title: 'Which happened first?',
                say: ['Two things happened in the past. The **earlier** one takes **had + third form**.'],
                see: { kind: 'toon', shots: [
                    ['First, the train left.', { at: 'rail', things: [['clock', 12, 0, 0.8, 'pop']] }],
                    ['Then Ravi reached the station.', { ravi: '30 shock in-left run' }],
                    ['The earlier one takes had.', { at: 'class', miss: '9 happy point', write: ['The train **had left**', 'before Ravi **reached**.'] }],
                    ['So had goes with what happened first, and the simple past with what happened next.', { write: ['1st: **had left**', '2nd: **reached**'] }]
                ] },
                ask: ['She ___ dinner before her friends came.', ['cooks', 'has cooked', 'is cooking', 'had cooked'], 3, 'Which came first, cooking or the friends?', 'Cooking came first, so it takes had and the third form.']
            }
        ],
        recap: ['Look for the **time word** first.', 'Habit: **plays**. Now: **is playing**.', '**Yesterday, ago**: simple past.', '**Since** a point, **for** a length of time.', 'The earlier past action takes **had**.']
    }
});

LearnAdd('english', {
    id: 'w2',
    notes: [
        { heading: 'What modals are' },
        { point: '**Modals** are helping verbs like can, may and must. They show ability, permission, advice or duty.' },
        { point: 'After a modal, use the **plain verb**: can swim, must go.' },
        { heading: 'Which one to use' },
        { table: [['Modal', 'Shows', 'Example'], ['can', 'Ability now', 'She can swim.'], ['could', 'Past ability, polite request', 'Could you help me?'], ['may', 'Permission, possibility', 'May I come in?'], ['might', 'Small possibility', 'It might rain.'], ['must', 'Strong duty, or being sure', 'You must stop at a red light.'], ['should / ought to', 'Advice', 'You should see a doctor.'], ['need not', 'Not necessary', 'You need not hurry.'], ['would', 'Polite request, past habit', 'Would you like tea?'], ['used to', 'A past habit that has stopped', 'I used to live here.']] },
        { heading: 'For your exam' },
        { remember: '**Mustn\'t** means not allowed. **Needn\'t** means not necessary.' },
        { trap: 'Never put "to" after can, must or should. Only ought to and used to have it.' }
    ],
    cards: [
        ['A modal for advice', 'should, or ought to'],
        ['A modal for ability', 'can. For the past: could'],
        ['A modal for asking permission', 'may'],
        ['A modal for strong duty', 'must'],
        ['mustn\'t', 'Not allowed'],
        ['needn\'t', 'Not necessary'],
        ['A modal for a small possibility', 'might'],
        ['A past habit that has stopped', 'used to']
    ],
    questions: [
        ['You look ill. You ___ see a doctor.', ['should', 'may', 'can', 'would'], 0, 'This is advice.'],
        ['___ I come in, sir?', ['Must', 'May', 'Should', 'Will'], 1, 'May asks for permission politely.'],
        ['He ___ swim when he was only four.', ['can', 'may', 'could', 'must'], 2, 'It is ability in the past.'],
        ['Tomorrow is a holiday. You ___ get up early.', ['must', 'mustn\'t', 'should', 'needn\'t'], 3, 'It isn\'t necessary.'],
        ['You ___ use a phone in the exam hall. It is banned.', ['mustn\'t', 'needn\'t', 'might', 'could'], 0, 'It isn\'t allowed.'],
        ['Take an umbrella. It ___ rain.', ['must', 'might', 'ought', 'need'], 1, 'It is possible, but not sure.'],
        ['Which sentence is correct?', ['She can sings.', 'She can to sing.', 'She can sing.', 'She cans sing.'], 2, 'A modal is followed by the plain verb.'],
        ['We ___ obey the traffic rules.', ['might', 'would', 'could', 'must'], 3, 'It is a strong duty.'],
        ['He has walked all day. He ___ be tired.', ['must', 'mustn\'t', 'needn\'t', 'can\'t'], 0, 'Here must shows that we are sure.'],
        ['My grandfather ___ smoke, but he has stopped.', ['must', 'used to', 'should', 'may'], 1, 'It is a past habit that has ended.']
    ],
    written: [
        [2, 'Explain the difference: "You mustn\'t go" and "You needn\'t go".', ['Mustn\'t: you aren\'t allowed to go', 'Needn\'t: it isn\'t necessary, but you may']],
        [2, 'Correct the error: "You should to eat more fruit."', ['No "to" after should', 'You should eat more fruit']],
        [2, 'Fill in with modals: "___ you lift this box? I ___ not. It is too heavy."', ['Can or Could', 'can, giving "cannot"']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, ravi: { like: 'boy' }, meena: { like: 'girl' }, grandpa: { like: 'old', skin: '#C98A5B' } },
        cover: { at: 'class', write: ['can · may · must · should'], miss: '9 happy point', meena: '91 happy up left' },
        steps: [
            {
                title: 'Can and could',
                say: ['**Can** is for ability now. **Could** is for ability in the past, or a polite request.'],
                see: { kind: 'toon', shots: [
                    ['ravi: Look, I can stand on one leg!', { at: 'green', ravi: '40 happy up' }],
                    ['grandpa: I could do that too, when I was young.', { grandpa: '64 happy left' }],
                    ['Can is for now, and could is for the past.', { at: 'class', miss: '9 happy point', write: ['I **can** do it now.', 'I **could** do it when I was young.'] }],
                    ['After a modal, always use the plain verb.', { write: ['yes: She can **sing**.', 'no: She can sings.', 'no: She can to sing.'] }]
                ] },
                ask: ['Which one is correct?', ['He can plays chess.', 'He can to play chess.', 'He can play chess.', 'He can playing chess.'], 2, 'What comes after a modal?', 'The plain verb: play.']
            },
            {
                title: 'May and might',
                say: ['**May** asks for permission. **Might** shows a small chance.'],
                see: { kind: 'toon', shots: [
                    ['meena: May I come in, miss?', { at: 'class', miss: '64 happy left', meena: '12 plain' }],
                    ['May is polite. It asks for permission.', { meena: 'off', miss: '9 happy point', write: ['**May** I come in?', 'permission'] }],
                    ['ravi: It might rain today. Take an umbrella!', { at: 'storm', ravi: '40 think plain' }],
                    ['Might shows that something is possible, but not sure.', { at: 'class', miss: '9 happy point', write: ['It **might** rain.', 'maybe yes, maybe no'] }]
                ] },
                ask: ['I\'m not sure, but I ___ come to the party.', ['must', 'might', 'should', 'need'], 1, 'Are you certain?', 'Might shows that it is only possible.']
            },
            {
                title: 'Must and should',
                say: ['**Must** is a rule. **Should** is only good advice.'],
                see: { kind: 'toon', shots: [
                    ['A red light! Every driver must stop.', { at: 'road', police: '30 plain up', things: [['no', 84, 0, 0.9, 'pop']] }],
                    ['Must is for rules and strong duties.', { at: 'class', miss: '9 happy point', write: ['You **must** stop.', 'a rule'] }],
                    ['doctor: You should drink more water.', { at: 'hospital', doctor: '64 happy point left', ravi: '36 sad' }],
                    ['Should is advice. You can choose.', { at: 'class', miss: '9 happy point', write: ['You **should** drink more water.', 'advice'] }]
                ] },
                ask: ['You have a cold. You ___ rest.', ['might', 'should', 'may', 'would'], 1, 'Is it a rule, or advice?', 'It is friendly advice, so should fits best.']
            },
            {
                title: 'Mustn\'t or needn\'t?',
                say: ['**Mustn\'t** means it is not allowed. **Needn\'t** means you don\'t have to.'],
                see: { kind: 'toon', shots: [
                    ['You mustn\'t feed the tiger. It isn\'t allowed!', { at: 'zoo', tiger: '66 happy left', ravi: '22 shock', things: [['no', 42, 0, 0.8, 'pop']] }],
                    ['Mom says that you needn\'t wake up early. It is Sunday!', { at: 'bedroom', meena: '74 sleep lie y=-46' }],
                    ['One is not allowed. The other is not necessary.', { at: 'class', miss: '9 happy point', write: ['**mustn\'t** = not allowed', '**needn\'t** = not necessary'] }]
                ] },
                ask: ['The bill is paid. You ___ pay again.', ['mustn\'t', 'needn\'t', 'might', 'should'], 1, 'Is it banned, or just not necessary?', 'It isn\'t necessary, because it has already been paid.']
            }
        ],
        recap: ['Modal + **plain verb**.', '**Can**: ability. **May**: permission.', '**Must**: rule. **Should**: advice.', '**Mustn\'t** isn\'t allowed, **needn\'t** isn\'t necessary.']
    }
});

LearnAdd('english', {
    id: 'w3',
    notes: [
        { heading: 'The main rule' },
        { point: 'One person or thing takes a **singular verb**: he runs. More than one takes a **plural verb**: they run.' },
        { point: 'In the simple present, the verb gets **-s** when the subject is he, she or it.' },
        { heading: 'Rules worth learning' },
        { table: [['Subject', 'Verb', 'Example'], ['A and B', 'plural', 'Ravi and Meena are here.'], ['each, every, everyone, nobody', 'singular', 'Everyone is ready.'], ['one of the ...', 'singular', 'One of the boys is absent.'], ['either/neither ... or/nor', 'matches the nearer word', 'Neither he nor his friends were there.'], ['along with, as well as', 'matches the first word', 'The teacher, along with the students, is here.'], ['a number of', 'plural', 'A number of people are waiting.'], ['the number of', 'singular', 'The number of cars is rising.'], ['news, mathematics', 'singular', 'The news is good.'], ['a sum or a distance', 'singular', 'Ten rupees is enough.']] },
        { heading: 'For your exam' },
        { remember: 'Find the real subject. Cross out the words between it and the verb.' },
        { trap: 'In "The box of chocolates is empty", the subject is box, not chocolates.' }
    ],
    cards: [
        ['Everyone ___ happy.', 'is. Everyone is singular'],
        ['One of my friends ___ a doctor.', 'is. The subject is one'],
        ['The news ___ good.', 'is. News is singular'],
        ['A number of students ___ absent.', 'are'],
        ['The number of students ___ small.', 'is'],
        ['Neither he nor they ___ ready.', 'are. The nearer word is they'],
        ['The king, along with his sons, ___ here.', 'is. The first word counts'],
        ['Bread and butter ___ my breakfast.', 'is. Together they are one dish']
    ],
    questions: [
        ['One of the windows ___ broken.', ['is', 'are', 'were', 'have'], 0, 'The subject is one.'],
        ['Everybody ___ the answer.', ['know', 'knows', 'are knowing', 'have known'], 1, 'Everybody is singular.'],
        ['The basket of mangoes ___ heavy.', ['are', 'were', 'is', 'have been'], 2, 'The subject is basket.'],
        ['Ravi and his sister ___ in the park.', ['is', 'was', 'has', 'are'], 3, 'Two people take a plural verb.'],
        ['Neither the teacher nor the students ___ in the hall.', ['were', 'was', 'is', 'has'], 0, 'The nearer word, students, is plural.'],
        ['Mathematics ___ my favourite subject.', ['are', 'is', 'were', 'have been'], 1, 'It ends in s, but it is one subject.'],
        ['A number of trees ___ cut down last year.', ['was', 'is', 'were', 'has'], 2, '"A number of" means many, so it is plural.'],
        ['The captain, as well as the players, ___ tired.', ['are', 'were', 'have', 'is'], 3, 'The verb matches captain.'],
        ['Fifty kilometres ___ a long way to walk.', ['is', 'are', 'were', 'have'], 0, 'A distance is taken as one thing.'],
        ['Each of the girls ___ a book.', ['have', 'has', 'are having', 'were given'], 1, 'Each is singular.']
    ],
    written: [
        [2, 'Correct the error: "One of my cousins live in Delhi."', ['The subject is one', 'One of my cousins lives in Delhi']],
        [2, 'Correct the error: "The list of names are on the wall."', ['The subject is list', 'The list of names is on the wall']],
        [2, 'Fill in: "The number of tigers ___ (have) gone up, and a number of parks ___ (be) open."', ['has', 'are']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, ravi: { like: 'boy' }, meena: { like: 'girl' } },
        cover: { at: 'class', write: ['He **runs**. They **run**.'], miss: '9 happy point', ravi: '91 happy up left' },
        steps: [
            {
                title: 'One or many?',
                say: ['**One** subject takes a singular verb. **Two or more** take a plural verb.'],
                see: { kind: 'toon', shots: [
                    ['Ravi is dancing. He dances every evening.', { at: 'green', ravi: '46 love dance' }],
                    ['Now Meena joins in. They dance every evening.', { meena: '64 love dance in-right' }],
                    ['One takes an s on the verb. Two or more don\'t.', { at: 'class', miss: '9 happy point', write: ['Ravi **dances**.', 'Ravi and Meena **dance**.'] }]
                ] },
                ask: ['My mother and father ___ early.', ['wakes', 'wake', 'is waking', 'has woken'], 1, 'How many people is that?', 'Two people take the plural verb, wake.']
            },
            {
                title: 'Find the real subject',
                say: ['Words in the middle can trick you. **Cross them out** and find the real subject.'],
                see: { kind: 'toon', shots: [
                    ['Look at this sack of coins. Is it heavy, or are it heavy?', { at: 'bank', ravi: '34 think plain', things: [['sack', 56, 0, 1.1, 'pop']] }],
                    ['The sack is heavy. The words "of coins" are only extra.', { at: 'class', miss: '9 happy point', write: ['The **sack** (of coins) **is** heavy.'] }],
                    ['It is the same with "one of". The subject is one.', { write: ['**One** (of the boys) **is** absent.', 'no: One of the boys are absent.'] }],
                    ['And with "along with". Only the first word counts.', { write: ['The **king**, along with his sons,', '**is** here.'] }]
                ] },
                ask: ['The colour of the walls ___ blue.', ['is', 'are', 'were', 'have'], 0, 'What is blue: the colour or the walls?', 'The subject is colour, so the verb is is.']
            },
            {
                title: 'Sneaky singulars',
                say: ['**Everyone, each, nobody** and **news** look like many, but they take a **singular** verb.'],
                see: { kind: 'toon', shots: [
                    ['Everyone is here!', { at: 'town', crowd: 'up' }],
                    ['A big crowd, but the word everyone is singular.', { at: 'class', miss: '9 happy point', write: ['Everyone **is** here.', 'Nobody **knows**.', 'Each of them **has** a book.'] }],
                    ['ravi: The news is good!', { at: 'room', ravi: '40 love up', things: [['news', 58, 0, 1, 'pop']] }],
                    ['News and mathematics end in s, but they are singular too.', { at: 'class', miss: '9 happy point', write: ['The news **is** good.', 'Mathematics **is** fun.'] }]
                ] },
                ask: ['Nobody ___ where he went.', ['know', 'are knowing', 'knows', 'have known'], 2, 'Is nobody singular or plural?', 'Nobody is singular, so we say knows.']
            },
            {
                title: 'Look at the nearer word',
                say: ['With **either or** and **neither nor**, the verb matches the word **closest** to it.'],
                see: { kind: 'toon', shots: [
                    ['Who ate the cake? Not Ravi. And not his friends.', { do: '-', at: 'kitchen', ravi: '30 shock', boy: '64 shock left', girl: '78 shock left', things: [['cake', 48, 0, 1]] }],
                    ['Friends is nearer to the verb, so the verb is plural.', { at: 'class', miss: '9 happy point', write: ['Neither Ravi nor his **friends**', '**were** hungry.'] }],
                    ['Turn it around, and the verb changes.', { write: ['Neither his friends nor **Ravi**', '**was** hungry.'] }]
                ] },
                ask: ['Either the boys or their father ___ driving.', ['are', 'is', 'were', 'have been'], 1, 'Which word is nearest to the gap?', 'Father is the nearest, and it is singular.']
            }
        ],
        recap: ['One: **runs**. Many: **run**.', '**Cross out** the words in the middle.', '**Everyone, each, news**: singular.', '**Neither nor**: look at the nearer word.', '**A number of** is plural, **the number of** is singular.']
    }
});

LearnAdd('english', {
    id: 'w4',
    notes: [
        { heading: 'Direct and reported speech' },
        { point: '**Direct speech** gives the exact words in quotation marks. **Reported speech** tells what someone said.' },
        { heading: 'What changes' },
        { table: [['Direct', 'Reported'], ['is / am / are', 'was / were'], ['play, plays', 'played'], ['have, has', 'had'], ['played', 'had played'], ['will, can, may', 'would, could, might'], ['must', 'had to, or must']] },
        { table: [['Direct', 'Reported'], ['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the day before'], ['now', 'then'], ['here', 'there'], ['this, these', 'that, those']] },
        { heading: 'Four kinds' },
        { table: [['Kind', 'Use', 'Example'], ['Statement', 'said that, told me that', 'He said that he was tired.'], ['Yes or no question', 'asked if / whether', 'She asked if I was ready.'], ['Wh- question', 'asked + where, why ...', 'He asked where I lived.'], ['Command or request', 'told / asked / ordered + to', 'She told him to sit down.']] },
        { heading: 'For your exam' },
        { remember: 'A reported question is **not a question any more**. Write "where I was", not "where was I". No question mark.' },
        { trap: 'If the fact is always true, the tense can stay: He said that the earth is round.' }
    ],
    cards: [
        ['tomorrow, in reported speech', 'the next day'],
        ['yesterday, in reported speech', 'the day before'],
        ['here, in reported speech', 'there'],
        ['will, in reported speech', 'would'],
        ['Reporting a yes or no question', 'asked + if or whether'],
        ['Reporting a command', 'told, or ordered + to + verb'],
        ['Reporting "Don\'t shout!"', 'told them not to shout'],
        ['A fact that is always true', 'The tense can stay the same']
    ],
    questions: [
        ['He said, "I am tired." He said that he ___ tired.', ['was', 'is', 'has been', 'will be'], 0, 'Am changes to was.'],
        ['She asked, "Where do you live?" She asked me where ___.', ['do I live', 'I lived', 'did I live', 'I live?'], 1, 'Use the word order of a statement.'],
        ['"Are you ready?" he asked. He asked me ___ I was ready.', ['that', 'what', 'if', 'to'], 2, 'A yes or no question takes if or whether.'],
        ['The teacher said, "Sit down." The teacher told us ___.', ['sit down', 'that sit down', 'sitting down', 'to sit down'], 3, 'A command takes to and the verb.'],
        ['"I will come tomorrow," she said. She said that she would come ___.', ['the next day', 'tomorrow', 'the day before', 'that day'], 0, 'Tomorrow becomes the next day.'],
        ['"Don\'t run!" he said. He told them ___.', ['to not running', 'not to run', 'don\'t run', 'did not run'], 1, 'A negative command takes not to.'],
        ['He said, "I have finished." He said that he ___.', ['has finished', 'finishes', 'had finished', 'will finish'], 2, 'Have changes to had.'],
        ['The teacher said that the sun ___ in the east.', ['rose', 'had risen', 'was rising', 'rises'], 3, 'It is always true, so the present can stay.'],
        ['"Can you swim?" she asked him. She asked him if ___ swim.', ['he could', 'could he', 'he can?', 'can he'], 0, 'Can becomes could, and the order is like a statement.'],
        ['"Please help me," she said. She ___ me to help her.', ['said', 'requested', 'told that', 'asked if'], 1, 'Please shows that it is a request.']
    ],
    written: [
        [2, 'Report this: Ravi said to Meena, "I saw your brother yesterday."', ['Ravi told Meena that he had seen her brother', 'the day before']],
        [2, 'Report this: "Why are you crying?" the man asked the boy.', ['The man asked the boy why he was crying', 'No question mark']],
        [2, 'Report this: "Don\'t touch the wire," the electrician told us.', ['The electrician told us, or warned us,', 'not to touch the wire']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, ravi: { like: 'boy' }, meena: { like: 'girl' }, amma: { like: 'woman', top: '#3DB88B', dress: '#3DB88B' } },
        cover: { at: 'class', write: ['He **said that** he was tired.'], miss: '9 happy point', ravi: '91 happy up left' },
        steps: [
            {
                title: 'Passing on the message',
                say: ['When you tell what someone said, the tense moves **one step back**. **Am** becomes **was**.'],
                see: { kind: 'toon', shots: [
                    ['ravi: I am hungry.', { at: 'room', ravi: '30 sad', meena: '54 plain left' }],
                    ['Meena runs to the kitchen to tell their mother.', { ravi: 'off', meena: '90 happy run' }],
                    ['meena: Ravi said that he was hungry!', { at: 'kitchen', meena: '34 happy in-left', amma: '66 happy left' }],
                    ['See what changed? I became he, and am became was.', { at: 'class', miss: '9 happy point', write: ['"**I am** hungry."', 'He said that **he was** hungry.'] }],
                    ['Words of time change too.', { write: ['tomorrow: **the next day**', 'yesterday: **the day before**', 'here: **there**'] }]
                ] },
                ask: ['"I will help you," he said to me. He told me that he ___ me.', ['will help', 'would help', 'helps', 'helped'], 1, 'What does will become?', 'Will becomes would, and you becomes me.']
            },
            {
                title: 'Reporting a question',
                say: ['For yes or no questions use **if**. For the others, keep the **question word**.'],
                see: { kind: 'toon', shots: [
                    ['amma: Are you ready?', { at: 'room', amma: '64 happy left', ravi: '36 plain' }],
                    ['A yes or no question takes if or whether.', { at: 'class', miss: '9 happy point', write: ['"Are you ready?"', 'She asked me **if I was** ready.'] }],
                    ['amma: Where is your bag?', { at: 'room', amma: '64 plain left', ravi: '36 shock' }],
                    ['Keep where. But turn the words around, because it isn\'t a question any more.', { at: 'class', miss: '9 happy point', write: ['yes: She asked where my bag **was**.', 'no: She asked where **was** my bag?'] }]
                ] },
                ask: ['"What do you want?" he asked. He asked me ___.', ['what did I want', 'what do I want', 'what I wanted', 'that what I wanted'], 2, 'Is it still a question?', 'Use the order of a statement: what I wanted.']
            },
            {
                title: 'Orders and requests',
                say: ['Commands use **to** + verb. For "don\'t", use **not to**.'],
                see: { kind: 'toon', shots: [
                    ['officer: Stand up!', { at: 'field', officer: '26 angry point', soldier: '64 shock sit left' }],
                    ['Use ordered or told, and then to.', { at: 'class', miss: '9 happy point', write: ['"Stand up!"', 'He ordered him **to stand** up.'] }],
                    ['amma: Don\'t eat the cake!', { at: 'kitchen', amma: '70 angry point left', ravi: '36 shock', things: [['cake', 50, 0, 1]] }],
                    ['For don\'t, we say not to.', { at: 'class', miss: '9 happy point', write: ['"Don\'t eat it!"', 'She told him **not to eat** it.'] }]
                ] },
                ask: ['"Please open the door," she said to me. She requested me ___.', ['open the door', 'that I open the door', 'opening the door', 'to open the door'], 3, 'What comes before the verb in a request?', 'Requests and orders take to: to open.']
            }
        ],
        recap: ['The tense goes **one step back**.', 'Yes or no question: **asked if**.', 'Wh- question: **where I was**, not where was I.', 'Command: **to go**, or **not to go**.', 'Change **tomorrow, yesterday, here**.']
    }
});

LearnAdd('english', {
    id: 'w5',
    notes: [
        { heading: 'What determiners are' },
        { point: '**Determiners** come before a noun and tell us **which one** or **how many**.' },
        { heading: 'Articles' },
        { point: 'Use **a** before a consonant **sound** and **an** before a vowel **sound**: a university, an hour.' },
        { point: 'Use **the** when we know which one: the sun, the best, the book on my table.' },
        { heading: 'How many or how much' },
        { table: [['Things you can count', 'Things you can\'t count'], ['many books', 'much water'], ['few, a few', 'little, a little'], ['fewer', 'less'], ['several, both', 'a great deal of']] },
        { table: [['Word', 'Meaning'], ['few, little', 'Almost none. Not enough'], ['a few, a little', 'Some. A small amount'], ['the few, the little', 'Not many, but all of them']] },
        { heading: 'Others' },
        { point: '**Some** is for positive sentences. **Any** is for questions and negatives.' },
        { point: '**Each** and **every** take a singular noun. **Either** means one of two. **Neither** means none of two.' },
        { heading: 'For your exam' },
        { remember: 'It is the **sound** that counts, not the letter: an MP, a European.' },
        { trap: 'Information, advice, furniture and homework can\'t be counted. Don\'t say "an advice".' }
    ],
    cards: [
        ['___ hour', 'an. The h is silent'],
        ['___ university', 'a. It starts with a "yoo" sound'],
        ['much or many: ___ sugar', 'much. You can\'t count sugar'],
        ['few', 'Almost none'],
        ['a few', 'Some'],
        ['some or any: I don\'t have ___ money', 'any'],
        ['neither', 'Not one and not the other, of two'],
        ['___ best student', 'the']
    ],
    questions: [
        ['She is ___ honest girl.', ['an', 'a', 'the', 'some'], 0, 'The h is silent, so it starts with a vowel sound.'],
        ['There isn\'t ___ milk in the fridge.', ['many', 'much', 'few', 'several'], 1, 'Milk can\'t be counted.'],
        ['He has ___ friends, so he often feels lonely.', ['a few', 'many', 'few', 'much'], 2, 'Few means almost none.'],
        ['Do you have ___ questions?', ['much', 'a little', 'every', 'any'], 3, 'Any is used in questions.'],
        ['Mount Everest is ___ highest mountain in the world.', ['the', 'a', 'an', 'any'], 0, 'Highest, best and tallest take the.'],
        ['He is studying at ___ university in Chennai.', ['an', 'a', 'many', 'few'], 1, 'It starts with a "yoo" sound.'],
        ['Could you give me ___ advice?', ['an', 'many', 'some', 'a few'], 2, 'Advice can\'t be counted.'],
        ['___ student has a locker.', ['All', 'Many', 'Few', 'Every'], 3, 'Every takes a singular noun.'],
        ['There is still ___ water, so we can make tea.', ['a little', 'little', 'few', 'a few'], 0, 'A little means some, enough for tea.'],
        ['I have two pens, but ___ of them works.', ['either', 'neither', 'any', 'every'], 1, 'Neither means none of the two.']
    ],
    written: [
        [2, 'Correct the error: "He gave me an useful advice."', ['Advice can\'t be counted, so no "an"', 'He gave me some useful advice']],
        [2, 'Explain the difference: "I have few books" and "I have a few books".', ['Few: almost none, not enough', 'A few: some books']],
        [2, 'Fill in the articles: "___ MP visited ___ school near my house. ___ school was closed."', ['An MP, a school', 'The school, because now we know which one']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, ravi: { like: 'boy' }, meena: { like: 'girl' } },
        cover: { at: 'class', write: ['**a** dog · **an** hour · **the** sun'], miss: '9 happy point', meena: '91 happy up left' },
        steps: [
            {
                title: 'A, an or the?',
                say: ['**A** or **an** depends on the **sound**. **The** is for the one we both know.'],
                see: { kind: 'toon', shots: [
                    ['meena: I saw a tiger!', { at: 'zoo', meena: '26 shock up', tiger: '66 plain left' }],
                    ['ravi: The tiger is looking at us!', { ravi: '12 scared', tiger: '66 sly left' }],
                    ['The first time it is a tiger. Now we know which one, so it is the tiger.', { at: 'class', miss: '9 happy point', write: ['I saw **a** tiger.', '**The** tiger looked at me.'] }],
                    ['Listen to the sound, not the letter.', { write: ['**an** hour (silent h)', '**a** university (yoo)', '**an** MP (em)'] }]
                ] },
                ask: ['It takes ___ hour to reach the school.', ['a', 'an', 'some', 'many'], 1, 'Say "hour" aloud. Do you hear the h?', 'The h is silent, so it starts with a vowel sound.']
            },
            {
                title: 'Many or much?',
                say: ['Can you **count** it? Use **many**. If you can\'t, use **much**.'],
                see: { kind: 'toon', shots: [
                    ['You can count coins. One, two, three...', { at: 'bank', ravi: '34 happy point', things: [['coins', 58, 0, 1.1, 'pop']] }],
                    ['But you can\'t count water.', { at: 'river', meena: '30 think plain' }],
                    ['So we say many coins, and much water.', { at: 'class', miss: '9 happy point', write: ['**many** coins', '**much** water'] }],
                    ['Careful! These words can\'t be counted.', { write: ['advice · homework', 'furniture · information', 'yes: **some** advice'] }]
                ] },
                ask: ['How ___ homework do you have today?', ['many', 'few', 'much', 'several'], 2, 'Can you say two homeworks?', 'Homework can\'t be counted, so we use much.']
            },
            {
                title: 'Few or a few?',
                say: ['**Few** is almost none, which is sad. **A few** is some, which is happy.'],
                see: { kind: 'toon', shots: [
                    ['meena: I have few friends here.', { at: 'green', meena: '46 sad sit' }],
                    ['ravi: I have a few friends here!', { meena: 'off', ravi: '46 love', boy: '64 happy left', girl: '78 happy left' }],
                    ['One tiny word changes the feeling.', { at: 'class', miss: '9 happy point', write: ['**few** = almost none', '**a few** = some'] }],
                    ['For things you can\'t count, use little and a little.', { write: ['**little** water = almost none', '**a little** water = some'] }]
                ] },
                ask: ['We have ___ time left. Hurry!', ['few', 'little', 'a few', 'many'], 1, 'Can you count time? And is there enough?', 'Time can\'t be counted here, and there is almost none.']
            }
        ],
        recap: ['**A or an** depends on the **sound**.', '**The** is for the one we know.', '**Many** if you can count it, **much** if you can\'t.', '**Few** is almost none, **a few** is some.', '**Any** for questions and negatives.']
    }
});
