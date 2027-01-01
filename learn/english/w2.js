// Writing and reading: formal letters, analytical paragraphs, passages
LearnAdd('english', {
    id: 'w6',
    notes: [
        { heading: 'What a formal letter is' },
        { point: 'A letter to someone you don\'t know personally, for a **serious reason**: a complaint, an enquiry, an order, or a letter to an editor.' },
        { heading: 'The order' },
        { table: [['Part', 'Example'], ['1. Your address', '12, Lake View Street, Chennai'], ['2. Date', '5 January 2027'], ['3. Receiver', 'The Editor, The City Times, Chennai'], ['4. Salutation', 'Sir/Madam'], ['5. Subject', 'Subject: Broken street lights in our area'], ['6. Body', 'Three short paragraphs'], ['7. Closing', 'Yours faithfully / Yours truly'], ['8. Name', 'Your name']] },
        { point: 'Follow the layout and closing **your teacher** uses. Schools differ a little.' },
        { heading: 'The body' },
        { table: [['Paragraph', 'What to write'], ['First', 'Who you are and why you are writing'], ['Second', 'The details: what, where, since when, and the problems it causes'], ['Third', 'What you want them to do']] },
        { heading: 'Useful lines' },
        { point: 'Complaint: "I wish to bring to your notice that ..." Editor: "Through the columns of your newspaper, I would like to draw attention to ..."' },
        { point: 'Enquiry: "I would like to know more about ..." Order: "Kindly deliver the following items by ..."' },
        { heading: 'For your exam' },
        { remember: 'Use the **name and address given in the question**, not your own.' },
        { trap: 'No short forms like "u" or "plz", and no friendly talk like "How are you?".' }
    ],
    cards: [
        ['Where the subject line goes', 'Before the body, close to the salutation'],
        ['First paragraph of a formal letter', 'Who you are and why you are writing'],
        ['Second paragraph', 'The details of the problem or the need'],
        ['Last paragraph', 'What you want them to do'],
        ['Starting a letter to an editor', 'Through the columns of your newspaper ...'],
        ['Closing of a formal letter', 'Yours faithfully, or Yours truly'],
        ['Tone of a formal letter', 'Polite, clear and to the point'],
        ['Whose name do you sign with?', 'The one given in the question']
    ],
    questions: [
        ['Which one is a formal letter?', ['A complaint to a company', 'A letter to a cousin', 'A birthday note', 'A message to a friend'], 0, 'Formal letters are for serious reasons.'],
        ['What goes in the first paragraph?', ['The solution', 'Why you are writing', 'A joke', 'Thanks'], 1, 'The reader should know the reason straight away.'],
        ['Which subject line is the best?', ['Subject: Hello', 'Subject: A big problem', 'Subject: Broken road near Lake Street', 'Subject: Please read'], 2, 'It is short and says exactly what the letter is about.'],
        ['Which sentence suits a formal letter?', ['Hey, fix this fast!', 'U must help us', 'What is up?', 'Kindly look into the matter'], 3, 'It is polite and clear.'],
        ['Which name should you sign with?', ['The one given in the question', 'Your real name', 'Your teacher\'s name', 'No name'], 0, 'Your own details could identify you.'],
        ['Whom do you write to if you want many people to know about a problem?', ['A shopkeeper', 'The editor of a newspaper', 'A cousin', 'A bank'], 1, 'The newspaper can print it.'],
        ['What belongs in a complaint about a phone?', ['The history of phones', 'Your favourite apps', 'The date you bought it and what is wrong', 'A drawing'], 2, 'The company needs the facts to help you.'],
        ['What should the last paragraph do?', ['Start a new problem', 'Repeat the address', 'Tell a story', 'Say what action you want'], 3, 'End with a clear and polite request.'],
        ['Which part comes first?', ['The sender\'s address', 'The subject', 'The closing', 'The body'], 0, 'It goes at the top.'],
        ['What is an enquiry letter for?', ['To say sorry', 'To ask for information', 'To invite someone', 'To complain'], 1, 'For example, about the fees and timings of a course.']
    ],
    written: [
        [5, 'You are Arun, of 7, Park Road, Chennai. Write to the editor of a newspaper about the plastic waste on the beach.', ['Right format: address, date, receiver, subject, closing', 'Opening: why you are writing', 'Details: where, how much, harm to fish and visitors', 'Suggestions: bins, fines, clean-up days', 'Polite end and correct grammar']],
        [5, 'You are Priya, of 21, Hill Street, Madurai. You bought a fan that stopped working in a week. Write to the shop.', ['Right format', 'What you bought, when, and the bill number', 'What is wrong with it', 'What you want: a repair, a new one or your money back', 'Polite tone and correct grammar']],
        [5, 'You are Kabir, of 4, Garden Lane, Salem. Write to a computer centre and ask about its summer course.', ['Right format', 'How you heard about the course', 'Questions: dates, timings, fees, what is taught', 'Ask for a brochure or a reply', 'Polite tone and correct grammar']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, meena: { like: 'girl' }, ravi: { like: 'boy' }, editor: { like: 'boss', glasses: 1 } },
        cover: { at: 'post', meena: '36 happy', things: [['letter', 58, 0, 1.3]] },
        steps: [
            {
                title: 'A letter with a job',
                say: ['A **formal letter** has a job to do. It is polite, short and clear.'],
                see: { kind: 'toon', shots: [
                    ['The street lights near Meena\'s house have been broken for a month.', { at: 'town', sky: 'dark', meena: '40 scared' }],
                    ['meena: Hey! Fix the lights! It\'s so annoying!', { at: 'room', meena: '40 angry write', things: [['letter', 56, 0, 0.9, 'pop']] }],
                    ['Would you help someone who writes like that?', { do: 'editor read letter', at: 'office', editor: '60 angry left', things: [['letter', 44, 0, 0.9]] }],
                    ['A formal letter is polite, and says exactly what is wrong.', { at: 'class', miss: '9 happy point', write: ['no: Fix the lights fast!', 'yes: I wish to bring to your', 'notice that ...'] }]
                ] },
                ask: ['Which line suits a formal letter?', ['Do something, yaar!', 'I would like to draw your attention to ...', 'Guess what happened!', 'Plz help us'], 1, 'Which one would you say to a stranger in an office?', 'It is polite and tells the reader what is coming.']
            },
            {
                title: 'The top of the letter',
                say: ['First comes the **address**, then the **date**, the **receiver** and the **subject**.'],
                see: { kind: 'toon', shots: [
                    ['Start with the address of the person who is writing. Then the date.', { at: 'class', miss: '9 happy point', write: ['12, Lake View Street', 'Chennai', '**5 January 2027**'] }],
                    ['Next, write who it is for.', { write: ['The Editor', 'The City Times', 'Chennai'] }],
                    ['Then a greeting, and the subject in a few words.', { write: ['Sir/Madam', '**Subject:** Broken street lights'] }],
                    ['In the exam, use the name and address given in the question. Not your own!', { write: ['yes: the name in the question', 'no: your own name'] }]
                ] },
                ask: ['What does the subject line do?', ['It says who you are', 'It gives the date', 'It says in a few words what the letter is about', 'It ends the letter'], 2, 'What does a busy reader want to know first?', 'It helps the reader to understand the reason at once.']
            },
            {
                title: 'Three paragraphs',
                say: ['**Why** you are writing, the **details**, and **what you want**.'],
                see: { kind: 'toon', shots: [
                    ['One. Why are you writing?', { at: 'class', miss: '9 happy point', write: ['**1. Why**', 'The street lights in our area', 'have been broken for a month.'] }],
                    ['Two. What are the details?', { write: ['**2. Details**', 'People have fallen. Children', 'are afraid to go out.'] }],
                    ['Three. What do you want them to do?', { write: ['**3. What you want**', 'Kindly ask the officials', 'to repair them soon.'] }],
                    ['End politely, and sign.', { write: ['Yours faithfully', '**Meena**'] }],
                    ['A week later, the lights were on again!', { at: 'night', meena: '40 love up', things: [['bulb', 60, 0, 1.2, 'pop']] }]
                ] },
                ask: ['Where do you write what action you want?', ['In the last paragraph', 'In the address', 'In the subject', 'In the first line'], 0, 'First the problem, and then ...?', 'After the reader understands the problem, you ask for the solution.']
            }
        ],
        recap: ['**Address, date, receiver, greeting, subject**.', 'Body: **why, details, what you want**.', 'Be **polite and clear**. No short forms.', 'Use the **name in the question**.']
    }
});

LearnAdd('english', {
    id: 'w7',
    notes: [
        { heading: 'What it is' },
        { point: 'You get a **chart, graph, table or some facts**, and describe what it shows in **one paragraph** of about 100 to 120 words.' },
        { heading: 'The order' },
        { table: [['Step', 'What to write', 'Useful words'], ['1. Introduction', 'What the chart shows, with place and years', 'The given bar graph shows ...'], ['2. Overall picture', 'The main change or difference', 'Overall, it is clear that ...'], ['3. Details', 'The highest, the lowest, and comparisons', 'whereas, twice as many, compared to'], ['4. Conclusion', 'What we can understand from it', 'To sum up, ...']] },
        { heading: 'Words for changes' },
        { table: [['Up', 'Down', 'Same'], ['rose, increased, grew', 'fell, dropped, declined', 'remained steady'], ['sharply, rapidly', 'slightly, gradually', 'nearly equal']] },
        { heading: 'For your exam' },
        { remember: 'Group similar facts and **compare**. Don\'t list every number.' },
        { trap: 'Don\'t add your own opinions or reasons that the data doesn\'t show.' }
    ],
    cards: [
        ['First line of an analytical paragraph', 'What the chart shows, with place and years'],
        ['Words for a big rise', 'rose sharply, increased rapidly'],
        ['Words for a small fall', 'fell slightly, dropped a little'],
        ['A word for no change', 'remained steady'],
        ['Words for comparing', 'whereas, while, compared to, twice as many'],
        ['Usual length', 'About 100 to 120 words, in one paragraph'],
        ['Should you give your opinion?', 'No. Only what the data shows'],
        ['Which numbers to choose', 'The highest, the lowest and the biggest changes']
    ],
    questions: [
        ['What comes first in an analytical paragraph?', ['What the chart shows', 'Your opinion', 'The smallest number', 'A question'], 0, 'Tell the reader what you are describing.'],
        ['Sales went from 100 to 300. Sales ___.', ['doubled', 'tripled', 'fell sharply', 'remained steady'], 1, '300 is three times 100, so it tripled.'],
        ['Which word means that nothing changed?', ['declined', 'soared', 'remained steady', 'dropped'], 2, 'Steady means the same.'],
        ['Which sentence should you leave out?', ['The figure rose to 60%.', 'Overall, sales increased.', 'Tea was the most popular.', 'I think coffee tastes better.'], 3, 'It is an opinion.'],
        ['Tea is 60% and coffee is 30%. Tea is ___ popular as coffee.', ['twice as', 'half as', 'three times as', 'equally'], 0, '60 is two times 30.'],
        ['Which word shows a contrast?', ['also', 'whereas', 'and', 'then'], 1, 'Boys like cricket, whereas girls prefer tennis.'],
        ['How many paragraphs should you write?', ['Four', 'Three', 'One', 'Ten'], 2, 'It is one analytical paragraph.'],
        ['What do you do with twenty numbers?', ['Write all of them', 'Ignore them', 'Add them up', 'Choose the most important ones'], 3, 'Pick the highest, the lowest and the big changes.'],
        ['A number went from 50 to 48. It ___.', ['fell slightly', 'fell sharply', 'rose', 'doubled'], 0, 'It is only a small change.'],
        ['What is the last sentence for?', ['A new fact', 'Summing up the main point', 'Thanking the reader', 'Your name'], 1, 'It tells what we understand from the data.']
    ],
    written: [
        [5, 'Students of a school were asked how they come to school. Bus 45%, cycle 25%, on foot 20%, car 10%. Write an analytical paragraph.', ['Introduction: what the data shows', 'Most common: the bus, nearly half', 'Comparison: cycle and walking together make 45%, as much as the bus', 'Least common: car, only 10%', 'Conclusion, with correct grammar']],
        [5, 'Books borrowed from a library: 2022: 400, 2023: 650, 2024: 900, 2025: 850. Write an analytical paragraph.', ['Introduction with the years', 'It more than doubled from 2022 to 2024', 'Highest point: 900 in 2024', 'Slight fall in 2025', 'Conclusion, with correct grammar']],
        [5, 'Hours a day on a phone: age 10 to 14: 2 hours, 15 to 19: 5 hours, 20 to 40: 4 hours, above 60: 1 hour. Write an analytical paragraph.', ['Introduction: phone use in four age groups', 'Highest: 15 to 19, five hours', 'Lowest: above 60, one hour', 'Comparison, like five times as much', 'Conclusion, with correct grammar']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, meena: { like: 'girl' }, ravi: { like: 'boy' } },
        cover: { at: 'class', write: ['Bus **45%** · Cycle **25%**', 'On foot **20%** · Car **10%**'], miss: '9 happy point', ravi: '91 think plain left' },
        steps: [
            {
                title: 'Turn numbers into a story',
                say: ['You get some **data**. Your job is to say what it shows, in **one paragraph**.'],
                see: { kind: 'toon', shots: [
                    ['How do children come to school? Ravi asked everyone.', { at: 'road', ravi: '14 happy write' }],
                    ['Here is what he found.', { at: 'class', miss: '9 happy point', write: ['Bus **45%** · Cycle **25%**', 'On foot **20%** · Car **10%**'] }],
                    ['ravi: Bus is 45, cycle is 25, on foot is 20, car is 10. Finished!', { ravi: '40 happy hips', miss: '76 plain left' }],
                    ['No! That is only a list. We want to know what it means.', { ravi: 'off', miss: '9 plain point', write: ['no: a list of numbers', 'yes: what the numbers **mean**'] }]
                ] },
                ask: ['What makes a good analytical paragraph?', ['Every single number', 'Your opinion', 'The main points, compared', 'A long story'], 2, 'What was wrong with Ravi\'s answer?', 'You choose the important facts and compare them.']
            },
            {
                title: 'Four steps',
                say: ['**Introduce, overall, details, conclude.**'],
                see: { kind: 'toon', shots: [
                    ['First, say what the data shows.', { at: 'class', miss: '9 happy point', write: ['**1.** The given data shows how', 'the students of a school travel.'] }],
                    ['Second, the big picture.', { write: ['**2.** Overall, the bus is the', 'most popular choice.'] }],
                    ['Third, details, with comparisons.', { write: ['**3.** Nearly half take the bus,', '**whereas** only 10% come by car.'] }],
                    ['Fourth, sum it up.', { write: ['**4.** To sum up, very few', 'students depend on cars.'] }]
                ] },
                ask: ['Where does "Overall, the bus is the most popular" go?', ['Right after the introduction', 'At the very end', 'Before the introduction', 'It should be left out'], 0, 'Do you give details or the big picture first?', 'Give the big picture first, and then the details.']
            },
            {
                title: 'Words that go up and down',
                say: ['Use **rose, fell or remained steady**, with **sharply** or **slightly**.'],
                see: { kind: 'toon', shots: [
                    ['A big jump? It rose sharply.', { at: 'board', girl: '24 happy up', things: [['up', 60, 0, 1.4, 'pop']] }],
                    ['A small drop? It fell slightly.', { girl: '24 sad', things: [['down', 60, 0, 1, 'pop']] }],
                    ['Learn these pairs.', { at: 'class', miss: '9 happy point', write: ['100 to 300: **rose sharply**', '50 to 48: **fell slightly**', '20 to 20: **remained steady**'] }],
                    ['And don\'t guess the reasons. Write only what the data shows.', { write: ['no: Cars are bad.', 'yes: Only 10% use cars.'] }]
                ] },
                ask: ['A number went from 20 to 80. It ___.', ['fell slightly', 'remained steady', 'rose sharply', 'dropped'], 2, 'Was it a small change or a big one?', 'It became four times as big, so it rose sharply.']
            }
        ],
        recap: ['**Introduce, overall, details, conclude.**', '**Compare**: whereas, twice as many.', '**Rose sharply, fell slightly, remained steady.**', 'Only what the **data shows**. No opinions.']
    }
});

LearnAdd('english', {
    id: 'w8',
    notes: [
        { heading: 'How to read a passage' },
        { point: '**1.** Read the **questions** first, so you know what to look for.' },
        { point: '**2.** Read the passage once quickly for the **main idea**.' },
        { point: '**3.** Go back and **find the line** for each answer.' },
        { point: '**4.** Answer in your **own words**, unless you are asked for a word or a line.' },
        { heading: 'Kinds of questions' },
        { table: [['Kind', 'What to do'], ['Fact', 'Find it in the passage'], ['Meaning of a word', 'Read the words around it, then try your answer in the sentence'], ['Inference', 'Work it out from clues. It isn\'t said directly'], ['Main idea', 'What the whole passage is about'], ['Tone', 'How the writer feels: hopeful, worried, amused']] },
        { heading: 'For your exam' },
        { remember: 'The answer must come from the **passage**, not from what you already know.' },
        { trap: 'Be careful of options with **always, never, all or only**. Check that the passage really says so.' }
    ],
    cards: [
        ['What to read first', 'The questions'],
        ['Inference', 'Something you work out from clues'],
        ['Main idea', 'What the whole passage is about'],
        ['Tone', 'The feeling of the writer'],
        ['Finding the meaning of a new word', 'Use the words around it'],
        ['Where the answer must come from', 'The passage, not your own knowledge'],
        ['Words to be careful with in options', 'always, never, all, only']
    ],
    questions: [
        ['"Mr Das checked the sky again and moved his chair inside." What can we infer?', ['It might rain', 'He is angry', 'It is midnight', 'He is moving house'], 0, 'The sky and the chair are the clues.'],
        ['"The arid land had not seen rain for years." Arid means', ['green', 'very dry', 'cold', 'rich'], 1, 'No rain for years is the clue.'],
        ['What should you read first?', ['The last line', 'The title only', 'The questions', 'Nothing'], 2, 'Then you know what to look for.'],
        ['What is the main idea of a passage?', ['The longest sentence', 'The first word', 'A small detail', 'What the whole passage is about'], 3, 'Details support it.'],
        ['"Only a fool would skip such a chance!" The writer is', ['keen on the chance', 'bored', 'afraid', 'sleepy'], 0, 'The writer thinks that everyone should take it.'],
        ['An inference question asks for', ['a word copied from the text', 'something worked out from clues', 'your opinion', 'the title'], 1, 'It isn\'t written directly.'],
        ['The passage says "most birds can fly". Which is true, by the passage?', ['All birds can fly', 'No birds can fly', 'Some birds may not fly', 'Only birds can fly'], 2, 'Most isn\'t the same as all.'],
        ['"She devoured the book in one evening." Devoured means', ['ate', 'tore', 'lost', 'read very eagerly'], 3, 'You can\'t really eat a book. It shows how eagerly she read.'],
        ['If your own knowledge is different from the passage, you should', ['answer from the passage', 'answer from your knowledge', 'leave it out', 'write both'], 0, 'The questions are about the passage.'],
        ['The tone of "Sadly, the last tree fell yesterday" is', ['amused', 'sorrowful', 'proud', 'angry'], 1, 'Sadly gives the feeling.']
    ],
    written: [
        [3, 'Read: "The old library had no fan and only one bulb, yet every chair was taken by six in the evening." What does this tell us about the library and its readers?', ['The library was simple and not comfortable', 'It was still very popular', 'The readers truly loved reading']],
        [3, 'Read: "Tara put her umbrella back and laughed at the blue sky." What had she expected, and how do you know?', ['She had expected rain', 'She was carrying an umbrella', 'The blue sky showed that she was wrong']]
    ],
    lesson: {
        cast: { miss: { like: 'teacher' }, meena: { like: 'girl' }, ravi: { like: 'boy' }, das: { like: 'old', skin: '#C98A5B' } },
        cover: { at: 'lab', meena: '40 think plain', things: [['book', 58, 0, 1.3]] },
        steps: [
            {
                title: 'Read like a detective',
                say: ['Read the **questions** first. Then you know which **clues** to look for.'],
                see: { kind: 'toon', shots: [
                    ['ravi: This passage is so long! I\'ll read it five times.', { at: 'class', ravi: '40 sad sit', things: [['scroll', 56, 0, 1.1, 'pop']] }],
                    ['meena: I read the questions first. Then I know what to look for.', { meena: '64 sly point left', ravi: '40 shock stand' }],
                    ['Follow these steps.', { ravi: 'off', meena: 'off', things: [], miss: '9 happy point', write: ['**1.** Read the questions', '**2.** Read for the main idea', '**3.** Find the line', '**4.** Answer'] }]
                ] },
                ask: ['Why read the questions first?', ['They are shorter', 'You know what to look for', 'The passage is boring', 'It is a rule'], 1, 'What does a detective need before searching?', 'Then you notice the right lines as you read.']
            },
            {
                title: 'Clues, not guesses',
                say: ['An **inference** isn\'t written down. You work it out from **clues**.'],
                see: { kind: 'toon', shots: [
                    ['Mr Das looked at the sky again.', { do: 'das look', at: 'village', das: '40 plain think' }],
                    ['He brought in the washing, and took out his umbrella.', { do: 'das pick cloth', das: '40 plain hold', things: [['cloth', 56, 0, 1, 'pop']] }],
                    ['Nobody said the word rain. But you know it, don\'t you?', { sky: 'rain', das: '40 sly' }],
                    ['That is an inference. It needs proof from the text.', { at: 'class', miss: '9 happy point', write: ['clue + clue = **inference**', 'sky + umbrella = **rain**'] }]
                ] },
                ask: ['"Riya yawned and looked at the clock for the fifth time." What can we infer?', ['She is excited', 'She is lost', 'She is bored', 'She is hungry'], 2, 'What do yawning and the clock tell you?', 'Both clues show that she wants it to end.']
            },
            {
                title: 'A word you don\'t know',
                say: ['Don\'t panic. Look at the **words around it**, and try your answer in the sentence.'],
                see: { kind: 'toon', shots: [
                    ['ravi: Famished? What does famished mean?', { at: 'class', ravi: '40 scared', things: [['book', 56, 0, 1, 'pop']] }],
                    ['Read the whole sentence.', { ravi: 'off', things: [], miss: '9 happy point', write: ['He was **famished**, so he', 'ate six chapatis.'] }],
                    ['Six chapatis! So famished must mean very hungry.', { do: 'ravi eat food', at: 'kitchen', ravi: '40 love', things: [['food', 56, 0, 1.1, 'pop']] }],
                    ['Put your answer into the sentence, and check that it fits.', { at: 'class', miss: '9 happy point', write: ['yes: He was **very hungry**, so he', 'ate six chapatis.'] }]
                ] },
                ask: ['"The path was so narrow that only one person could pass." Narrow means', ['long', 'not wide', 'steep', 'dark'], 1, 'Why could only one person pass?', 'There was no space for two, so it wasn\'t wide.']
            }
        ],
        recap: ['Read the **questions first**.', 'Find the **line** for every answer.', '**Inference**: clues, not guesses.', 'New word? Look at the **words around it**.', 'Answer from the **passage** only.']
    }
});
