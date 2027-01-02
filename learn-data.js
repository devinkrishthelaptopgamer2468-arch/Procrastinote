// The subjects on the Learn page (learn.js shows them). This is only the list: what's inside a subject is in
// the learn folder, and loads when someone opens it.
//
// To add a chapter, add it to its subject's units and files here, and make its file:
//   LearnAdd('science', {
//       id: '3',
//       notes:     heading, point, trap, remember, table (first row = headings) or example (the question, with
//                  steps and an answer behind "Show the working"). **Bold** words are the key
//                  words that "Hide key words" covers up
//       cards:     [front, back]
//       questions: [question, [four options], which is right (0 to 3), why, where it's from (or leave out)], or for an
//                  answer you type: [question, answer, why, [[a wrong answer, slip kind, what they did], ...]]. What an
//                  answer can look like is at the top of learn/maths/check.js, which reads it. Ask works the same way
//       written:   [marks, question, [points], where it's from (or leave out)]
//       lesson:    { steps, recap }, which is also what its video shows. A step has title, say (short paragraphs), see (a picture,
//                  see learn/visuals.js) and ask [question, [four options], which is right, hint after a wrong try, why]
//   });
// Maths in any of these: {3|4} is a fraction and √(x + 1) has its root over all of it.
// Progress is saved by the question's, card's or step's own text, so rewording one makes it count as new.
//
// films: true lets you watch each lesson like a video (learn/video.js), made from the same steps. The lesson's
// cover is the drawing on its front, and its people act the story out (learn/toon.js explains how to write them).
// toons: true lets a subject without videos use the cartoon drawings in its steps.
// handsOn: true is for Maths: it asks for a pen and paper, its answers are typed, and it has the Fix
// mistakes tab (learn/maths/slips.js). For written answers you type your working, to have it checked.
// sixth: true is for the subjects only some people take. The page asks which one is yours and shows only that.
// deep: the chapters whose lesson is written as pages with everything in them, with how many pages each has. Their files are
// in the folder deepIn and load when the chapter is opened (learn.js explains how to write one). Employability Skills (E) is the same in
// three subjects, so its pages are in learn/employability-deep.js. A chapter that isn't in the list uses its steps.
// pickPart: true lets you pick one part of a subject (each chapter has a part). Put a part's chapters next to each other.
// paper.make builds a new practice paper each time from the chapters' own questions. A subject can have a fixed
// paper in its file instead.
window.LEARN_TOPICS = [
    {
        id: 'food-production',
        title: 'Food Production',
        sixth: true,
        about: 'CBSE Class 10, code 409. All six units, plus Employability Skills.',
        sources: 'Questions come from CBSE sample papers (2019-20, 2022-23, and 2024-25 to 2026-27), the Employability textbook, and extra practice. They are sample papers, not real board papers.',
        deepIn: 'learn/food-production-deep',
        deep: { '1': 4, '2': 5, '3': 6, '4': 6, '5': 3, '6': 4, E: 10 },
        files: ['learn/food-production.js', 'learn/food-production-lessons.js', 'learn/employability.js'],
        units: [
            { id: '2', title: 'Methods of Cooking', short: 'Methods', marks: 9, note: 'Highest-weight unit, so learn it first.' },
            { id: '3', title: 'Vegetable and Fruit Cookery', short: 'Veg & fruit', marks: 8, note: 'Pigments and nutrient tips come up most.' },
            { id: '4', title: 'Soups', short: 'Soups', marks: 8, note: 'Types of soup and thickeners are the safest marks.' },
            { id: '5', title: 'Salads', short: 'Salads', marks: 7, note: 'The four parts can appear as a 4-mark answer.' },
            { id: '6', title: 'Sandwiches', short: 'Sandwiches', marks: 5, note: 'Small unit, quick to finish.' },
            { id: '1', title: 'Introduction to Cooking', short: 'Introduction', marks: 3, note: 'No 4-mark question comes from here.' },
            { id: 'E', title: 'Employability Skills', short: 'Employability', marks: 10, note: 'Five units, 2 marks each.' }
        ]
    },
    {
        id: 'it',
        title: 'IT',
        sixth: true,
        about: 'CBSE Class 10, code 402. Writer, Calc, Base and safety at work, plus Employability Skills.',
        pickPart: true,
        unitWord: 'chapter',
        sources: 'Written from the NCERT Class 10 book Domestic Data Entry Operator (code 402, LibreOffice), in our own words. Most are practice questions. The ones marked as CBSE sample paper questions are in Employability Skills.',
        deepIn: 'learn/it/deep',
        deep: { '1': 5, '2': 5, '3': 5, '4': 5, '5': 4, '6': 4, '7': 4, '8': 5, '9': 4, '10': 4, '11': 4, '12': 4, '13': 4, '14': 4, '15': 5, E: 10 },
        files: ['learn/it/pictures.css', 'learn/it/pictures.js', 'learn/it/writer.js', 'learn/it/calc.js', 'learn/it/base.js', 'learn/it/safety.js', 'learn/employability.js'],
        essentials: [
            '**Styles**: page, paragraph, character, frame, list, table. **F11** opens them.',
            '**Table of contents** comes from heading styles. Right-click > **Update Index**.',
            '**Embed** = a copy inside the file. **Link** = only the address.',
            '**Track Changes**: Ctrl + Shift + C. The author accepts or rejects.',
            '**Goal Seek** goes backwards: you give the answer, it finds the input.',
            '**Macro names**: start with a letter, no spaces, only the underscore. The language is BASIC.',
            'A cell on another sheet: **$\'Term 1\'.C4**. Relative links survive a move, absolute ones don\'t.',
            '**Primary key**: never repeated, never empty. **Foreign key**: points to another table\'s primary key.',
            '**Referential integrity**: a foreign key must exist in the master table.',
            '**Forms** bring data in, **queries** ask, **reports** present. F5 runs a query.',
            '**Fire classes**: A paper, B liquids, C electrical, D metals. Water only for A.',
            '**Hazards**: eliminate, isolate, minimise.'
        ],
        paper: {
            tips: ['Write **menu paths** in full, such as Tools > Goal Seek.', '**2 clear points for 2 marks**, and **4 points for 4 marks**.'],
            make: {
                choice: 24,
                written: [
                    { title: 'Short answers', marks: 2, pick: 7, length: '20 to 30 words each' },
                    { title: 'Long answers', marks: 4, pick: 3, length: '50 to 80 words each' }
                ]
            }
        },
        units: [
            { id: '1', title: 'Introduction to Styles', short: '1. Styles', part: 'Writer', note: 'Know the six kinds, and how to make a new one.' },
            { id: '2', title: 'Working with Images', short: '2. Images', part: 'Writer', note: 'Link or embed, resize or crop, and text wrapping.' },
            { id: '3', title: 'Advanced Features of Writer', short: '3. Contents', part: 'Writer', note: 'Table of contents, templates and Track Changes. Steps come up a lot.' },
            { id: '4', title: 'Scenarios and Goal Seek', short: '4. Goal Seek', part: 'Calc', note: 'Know which tool does which job.' },
            { id: '5', title: 'Macros', short: '5. Macros', part: 'Calc', note: 'Short. Learn the naming rules and the steps to record one.' },
            { id: '6', title: 'Linking Spreadsheet Data', short: '6. Linking', part: 'Calc', note: 'Practise reading addresses such as $\'Term 1\'.C4.' },
            { id: '7', title: 'Share and Review a Spreadsheet', short: '7. Sharing', part: 'Calc', note: 'Short and easy to score in.' },
            { id: '8', title: 'Introduction to DBMS', short: '8. Databases', part: 'Base', note: 'The keys are asked most. Learn all of them.' },
            { id: '9', title: 'Starting with LibreOffice Base', short: '9. Base', part: 'Base', note: 'Data types, and building a table.' },
            { id: '10', title: 'Working with Multiple Tables', short: '10. Relations', part: 'Base', note: 'Three relationships, and referential integrity.' },
            { id: '11', title: 'Queries in Base', short: '11. Queries', part: 'Base', note: 'Know every row of the design grid.' },
            { id: '12', title: 'Forms and Reports', short: '12. Forms', part: 'Base', note: 'Forms in, reports out. Learn the wizard steps.' },
            { id: '13', title: 'Health, Safety and Security at Work', short: '13. Safety', part: 'Safety at work', note: 'Common sense, with the right words.' },
            { id: '14', title: 'Workplace Quality Measures', short: '14. Ergonomics', part: 'Safety at work', note: 'How to sit, and what each pain means.' },
            { id: '15', title: 'Preventing Accidents and Emergencies', short: '15. Emergencies', part: 'Safety at work', note: 'Fire classes and electric shock come up most.' },
            { id: 'E', title: 'Employability Skills', short: 'Employability', part: 'Employability', note: 'The same five units in every skill subject.' }
        ]
    },
    {
        id: 'pat',
        title: 'Physical Activity Trainer',
        sixth: true,
        about: 'CBSE Class 10, code 418. The job, assessment, free play and equipment, plus Employability Skills.',
        pickPart: true,
        toons: true,
        unitWord: 'chapter',
        sources: 'Written from the CBSE Class 10 book Early Years Physical Activity Facilitator (code 418), in our own words. Most are practice questions. The ones marked as CBSE sample paper questions are in Employability Skills.',
        deepIn: 'learn/pat/deep',
        deep: { '3': 4, '1a': 4, '1b': 4, '1c': 4, '2a': 4, '2b': 4, '4a': 3, '4b': 3, E: 10 },
        files: ['learn/it/pictures.css', 'learn/it/pictures.js', 'learn/pat/pictures.css', 'learn/pat/pictures.js', 'learn/pat/role.js', 'learn/pat/assessment.js', 'learn/pat/play.js', 'learn/employability.js'], // it/pictures.js has the table and the spreadsheet
        essentials: [
            '**Code of conduct**: create, collaborate, respect, etiquette, learn.',
            '**Intramural** = inside one school. **Extramural** = between schools.',
            '**Jump**: both feet to both feet. **Hop**: one foot, the same one.',
            '**Throw**: step with the opposite foot. Further needs more force.',
            '**Assembly**: 15 to 20 minutes, agenda approved by the principal, leave class by class.',
            '**PTM**: a two-way conversation. The principal sends the invitation.',
            '**Assessment** improves along the way. **Evaluation** judges at the end.',
            '**Formative** during, **summative** at the end, **diagnostic** finds the problem.',
            '**BMI** = weight in kg ÷ (height in m)².',
            '**Sport**: same rules everywhere. **Game**: the players agree on them. **Play**: no fixed rules.',
            '**Choosing props**: age, standard, kind of sport, place, group size, budget.',
            '**Inventory sheet**: available, damaged, lost.'
        ],
        paper: {
            tips: ['Give an **example** whenever you can. It shows you understood.', '**2 clear points for 2 marks**, and **4 points for 4 marks**.'],
            make: {
                choice: 24,
                written: [
                    { title: 'Short answers', marks: 2, pick: 7, length: '20 to 30 words each' },
                    { title: 'Long answers', marks: 4, pick: 3, length: '50 to 80 words each' }
                ]
            }
        },
        units: [
            { id: '1a', title: 'Who a Facilitator Is', short: '1. The job', part: 'The job', note: 'The code of conduct is an easy 4-mark answer.' },
            { id: '1b', title: 'Physical Activities for Children', short: '1. Activities', part: 'The job', note: 'Intramural or extramural, and how to plan a class.' },
            { id: '1c', title: 'Assembly and Parent-Teacher Meetings', short: '1. Assembly', part: 'The job', note: 'Know what to do before, during and after.' },
            { id: '2a', title: 'Assessment and Evaluation', short: '2. Assessment', part: 'Assessment', note: 'Three types of evaluation, two kinds of fitness, and BMI.' },
            { id: '2b', title: 'Checking Skills and Writing Reports', short: '2. Reports', part: 'Assessment', note: 'The parts of a lesson, and why reports help.' },
            { id: '3', title: 'Structured Activities and Free Play', short: '3. Free play', part: 'Free play', note: 'Differences, good sides and weak sides.' },
            { id: '4a', title: 'Choosing Props', short: '4. Props', part: 'Equipment', note: 'Learn what each prop is for.' },
            { id: '4b', title: 'Looking After the Store Room', short: '4. Inventory', part: 'Equipment', note: 'Short and easy to finish.' },
            { id: 'E', title: 'Employability Skills', short: 'Employability', part: 'Employability', note: 'The same five units as in every skill subject.' }
        ]
    },
    {
        id: 'science',
        title: 'Science',
        about: 'CBSE Class 10. Physics, Chemistry and Biology, all 13 chapters.',
        pickPart: true,
        unitWord: 'chapter',
        sources: 'Written from the NCERT Class 10 Science textbook, in our own words. These are practice questions, not real board questions.',
        deepIn: 'learn/science/deep',
        deep: { '1': 11, '2': 13, '3': 13, '4': 14, '5': 24, '6': 15, '7': 15, '8': 11, '9': 16, '10': 10, '11': 12, '12': 8, '13': 9 },
        files: [
            'learn/science/pictures.css', 'learn/science/pictures.js', 'learn/science/real.js', 'learn/science/lab.js', 'learn/science/1.js', 'learn/science/2.js', 'learn/science/3.js',
            'learn/science/4.js', 'learn/science/5.js', 'learn/science/6.js', 'learn/science/7.js', 'learn/science/8.js',
            'learn/science/9.js', 'learn/science/10.js', 'learn/science/11.js', 'learn/science/12.js', 'learn/science/13.js'
        ],
        essentials: [
            '**Balancing equations**: change the big numbers in front, never the small ones inside a formula.',
            '**Three gas tests**: hydrogen pops, carbon dioxide turns lime water milky, oxygen makes a flame burn brighter.',
            '**pH**: below 7 acidic, 7 neutral, above 7 basic. Lower pH means more H⁺ ions.',
            '**Activity series**: a metal pushes out any metal below it. It also decides how the metal is extracted.',
            '**Heart**: right side to the lungs, left side to the body. **Nephron**: filter, then take back what is useful.',
            '**Crosses**: Tt × Tt gives 3 : 1 in looks and 1 : 2 : 1 in genes. Two traits give 9 : 3 : 3 : 1.',
            '**Mirror**: 1/v + 1/u = 1/f, m = −v/u. **Lens**: 1/v − 1/u = 1/f, m = v/u. u is always negative.',
            '**Electricity**: V = IR, P = VI = I²R = V²/R, H = I²Rt. Series: add R. Parallel: add 1/R.',
            '**Hands**: right hand for the direction of a field, left hand for the direction of a force.',
            '**Energy** drops to about 10% at each step of a food chain.'
        ],
        paper: {
            tips: ['**Balance every equation** and show the state symbols when the question asks for them.', 'Write about **one clear point for each mark**.'],
            make: {
                choice: 20,
                written: [
                    { title: 'Short answers', marks: 2, pick: 6, length: '30 to 50 words each' },
                    { title: 'Longer answers', marks: 3, pick: 7, length: '50 to 80 words each' },
                    { title: 'Long answers', marks: 5, pick: 3, length: '80 to 120 words each' }
                ]
            }
        },
        units: [
            { id: '9', title: 'Light: Reflection and Refraction', short: '9. Light', part: 'Physics', note: 'Lots of sums. Get the signs right and they are easy marks.' },
            { id: '10', title: 'The Human Eye and the Colourful World', short: '10. The eye', part: 'Physics', note: 'Defects of vision, the prism, and why the sky is blue.' },
            { id: '11', title: 'Electricity', short: '11. Electricity', part: 'Physics', note: 'Learn the formulas, then practise circuits and power sums.' },
            { id: '12', title: 'Magnetic Effects of Electric Current', short: '12. Magnetism', part: 'Physics', note: 'Field patterns, the two hand rules and wiring at home.' },
            { id: '1', title: 'Chemical Reactions and Equations', short: '1. Reactions', part: 'Chemistry', note: 'Start with balancing and naming the type of reaction.' },
            { id: '2', title: 'Acids, Bases and Salts', short: '2. Acids', part: 'Chemistry', note: 'Know pH, and the salts made from common salt, really well.' },
            { id: '3', title: 'Metals and Non-metals', short: '3. Metals', part: 'Chemistry', note: 'The activity series explains almost everything here.' },
            { id: '4', title: 'Carbon and its Compounds', short: '4. Carbon', part: 'Chemistry', note: 'Focus on naming, the ethanol reactions and how soap cleans.' },
            { id: '5', title: 'Life Processes', short: '5. Life processes', part: 'Biology', note: 'A big chapter. Digestion, the heart and the nephron give the long answers.' },
            { id: '6', title: 'Control and Coordination', short: '6. Control', part: 'Biology', note: 'Learn the reflex arc, the brain parts and the hormones first.' },
            { id: '7', title: 'How do Organisms Reproduce?', short: '7. Reproduction', part: 'Biology', note: 'Learn the flower, both human systems and contraception.' },
            { id: '8', title: 'Heredity', short: '8. Heredity', part: 'Biology', note: 'Short and scoring. Practise the crosses until they are automatic.' },
            { id: '13', title: 'Our Environment', short: '13. Environment', part: 'Biology', note: 'Short and easy. Know the 10% rule and the ozone layer.' }
        ]
    },
    {
        id: 'maths',
        title: 'Maths',
        about: 'CBSE Class 10, all 14 chapters.',
        handsOn: true,
        deepIn: 'learn/maths/deep',
        deep: { '1': 13, '2': 12, '3': 11, '4': 11, '5': 13, '6': 12, '7': 11, '8': 14, '9': 10, '10': 10, '11': 8, '12': 9, '13': 12, '14': 11 },
        unitWord: 'chapter',
        sources: 'Written to follow the NCERT Class 10 Mathematics chapters, in our own words. Some worked examples use the same numbers as your book, so you can follow along in it. These are practice questions, not real board questions.',
        files: [
            'learn/maths/pictures.css', 'learn/maths/pictures.js', 'learn/maths/check.js', 'learn/maths/1.js', 'learn/maths/2.js', 'learn/maths/3.js',
            'learn/maths/4.js', 'learn/maths/5.js', 'learn/maths/6.js', 'learn/maths/7.js', 'learn/maths/8.js',
            'learn/maths/9.js', 'learn/maths/10.js', 'learn/maths/11.js', 'learn/maths/12.js', 'learn/maths/13.js',
            'learn/maths/14.js', 'learn/maths/slips.js', 'learn/maths/make.js'
        ],
        essentials: [
            '**HCF × LCM** = product of the numbers, for two numbers only.',
            '**Quadratic**: sum of zeroes = −{b|a}, product = {c|a}.',
            '**Two lines**: different ratios of x and y cross once. All three ratios equal: the same line. Only the last different: parallel.',
            '**Formula**: x = {−b ± √(b² − 4ac)|2a}. If b² − 4ac is negative, there are no real roots.',
            '**AP**: aₙ = a + (n − 1)d and Sₙ = {n|2}[2a + (n − 1)d].',
            '**BPT**: a line parallel to one side cuts the other two sides in the same ratio.',
            '**Distance** = √((x₂ − x₁)² + (y₂ − y₁)²).',
            '**Identities**: sin² θ + cos² θ = 1, 1 + tan² θ = sec² θ, 1 + cot² θ = cosec² θ.',
            '**Tangent**: at 90° to the radius. The two tangents from a point are equal.',
            '**Sector** = {θ|360} × πr². Arc = {θ|360} × 2πr. Segment = sector − triangle.',
            '**Joined solids**: volumes add. For the surface, count only what you can touch.',
            '**Median** = l + {{n|2} − cf|f} × h, and 3 median = mode + 2 mean.',
            '**P(not E)** = 1 − P(E). Two dice have 36 outcomes, and a pack has 12 face cards.'
        ],
        paper: {
            tips: ['**Write every step.** Most marks are for the working, not the last line.', 'Draw a **labelled figure** for any question about shapes or heights.', 'Put your answer back into the question to **check it**, and write the unit.'],
            make: {
                choice: 20,
                written: [
                    { title: 'Short answers', marks: 2, pick: 5, length: 'show the working' },
                    { title: 'Longer answers', marks: 3, pick: 6, length: 'show every step' },
                    { title: 'Long answers', marks: 5, pick: 4, length: 'show every step' },
                    { title: 'Case studies', marks: 4, pick: 3, length: 'answer every part' }
                ]
            }
        },
        units: [
            { id: '1', title: 'Real Numbers', short: '1. Real numbers', note: 'Short and scoring. Learn one irrational proof really well.' },
            { id: '2', title: 'Polynomials', short: '2. Polynomials', note: 'Sum and product of zeroes answer most questions here.' },
            { id: '3', title: 'Pair of Linear Equations in Two Variables', short: '3. Linear equations', note: 'Practise the word problems. They carry the most marks.' },
            { id: '4', title: 'Quadratic Equations', short: '4. Quadratics', note: 'Know the formula and b² − 4ac, then practise the word problems.' },
            { id: '5', title: 'Arithmetic Progressions', short: '5. APs', note: 'Two formulas do almost everything. Watch for n − 1.' },
            { id: '6', title: 'Triangles', short: '6. Triangles', note: 'Learn the proof of the Basic Proportionality Theorem word for word.' },
            { id: '7', title: 'Coordinate Geometry', short: '7. Coordinates', note: 'Three formulas. Go slowly with the minus signs.' },
            { id: '8', title: 'Introduction to Trigonometry', short: '8. Trigonometry', note: 'Know the table of values and the three identities by heart.' },
            { id: '9', title: 'Some Applications of Trigonometry', short: '9. Heights', note: 'Always draw the figure first. Most answers use tan.' },
            { id: '10', title: 'Circles', short: '10. Circles', note: 'Two theorems, and both proofs. Mark the 90° first.' },
            { id: '11', title: 'Areas Related to Circles', short: '11. Circle areas', note: 'Everything is a fraction of a circle. Segments are the trickiest part.' },
            { id: '12', title: 'Surface Areas and Volumes', short: '12. Solids', note: 'Surface: only what you can touch. Volume: just add.' },
            { id: '13', title: 'Statistics', short: '13. Statistics', note: 'Three formulas and neat tables. Easy marks if you are careful.' },
            { id: '14', title: 'Probability', short: '14. Probability', note: 'List the outcomes, then count. Know the cards and the two dice.' }
        ]
    },
    {
        id: 'social',
        title: 'Social Science',
        about: 'CBSE Class 10. History, Geography, Political Science and Economics, all 22 chapters.',
        deepIn: 'learn/social/deep',
        deep: {
            h1: 18, h2: 17, h3: 17, h4: 14, h5: 16, g1: 13, g2: 8, g3: 8, g4: 10, g5: 9, g6: 11, g7: 10,
            p1: 8, p2: 10, p3: 10, p4: 9, p5: 8, e1: 8, e2: 10, e3: 8, e4: 9, e5: 7
        },
        pickPart: true,
        films: true,
        unitWord: 'chapter',
        sources: 'Written from the NCERT Class 10 History, Geography, Political Science and Economics textbooks, in our own words. These are practice questions, not real board questions.',
        files: [
            'learn/social/scenes.js', 'learn/social/pictures.css', 'learn/social/pictures.js', 'learn/social/h1.js', 'learn/social/h2.js',
            'learn/social/h3.js', 'learn/social/h4.js', 'learn/social/h5.js', 'learn/social/g1.js', 'learn/social/g2.js',
            'learn/social/g3.js', 'learn/social/g4.js', 'learn/social/g5.js', 'learn/social/g6.js', 'learn/social/g7.js',
            'learn/social/p1.js', 'learn/social/p2.js', 'learn/social/p3.js', 'learn/social/p4.js', 'learn/social/p5.js',
            'learn/social/e1.js', 'learn/social/e2.js', 'learn/social/e3.js', 'learn/social/e4.js', 'learn/social/e5.js'
        ],
        essentials: [
            '**History**: learn the dates in order, and one reason and one result for each event.',
            '**Salt March**: 1930, Sabarmati to Dandi, 78 volunteers, 24 days.',
            '**Italy and Germany**: Mazzini the thinker, Cavour the planner, Garibaldi the fighter. Bismarck used "blood and iron".',
            '**Soils**: black for cotton, alluvial for wheat and rice, laterite for tea and cashew.',
            '**Seasons**: rabi in winter (wheat), kharif with the rain (rice), zaid in summer.',
            '**Map**: five places a day. Dams, mines, power plants, ports and the places from the national movement.',
            '**Power sharing**: horizontal is between organs, vertical is between levels.',
            '**Three lists**: Union for the country, State for local needs, Concurrent for both.',
            '**Secular state**: no official religion, freedom for all, no discrimination.',
            '**Sectors**: tertiary makes the most, primary employs the most.',
            '**Loans**: formal ones are watched by the RBI and cost less. Informal ones cost much more.',
            '**Development**: per capita income is an average, so it hides who gets what.'
        ],
        paper: {
            tips: ['Write in **points**, one for each mark, and start each with the key word.', 'In a case study, use words **from the passage**, then add what you know.', 'Practise the **map** too. These are easy marks once you know the places.'],
            make: {
                choice: 20,
                written: [
                    { title: 'Very short answers', marks: 2, pick: 4, length: 'about 40 words each' },
                    { title: 'Short answers', marks: 3, pick: 5, length: 'about 60 words each' },
                    { title: 'Long answers', marks: 5, pick: 4, length: 'about 120 words each' },
                    { title: 'Case studies', marks: 4, pick: 3, length: 'answer every part' },
                    { title: 'Map work', marks: 5, pick: 1, only: 'Map work', length: 'one mark for each place' }
                ]
            }
        },
        units: [
            { id: 'h1', voice: true, title: 'The Rise of Nationalism in Europe', short: 'Nationalism in Europe', part: 'History', note: 'Germany and Italy are the big questions. Know who did what.' },
            { id: 'h2', voice: true, title: 'Nationalism in India', short: 'Nationalism in India', part: 'History', note: 'Learn the dates in order, and the places for the map.' },
            { id: 'h3', voice: true, title: 'The Making of a Global World', short: 'Global world', part: 'History', note: 'Ask your teacher which parts are in your final exam.' },
            { id: 'h4', voice: true, title: 'The Age of Industrialisation', short: 'Industrialisation', part: 'History', note: 'Ask your teacher if this is only for school tests this year.' },
            { id: 'h5', voice: true, title: 'Print Culture and the Modern World', short: 'Print culture', part: 'History', note: 'Gutenberg, Luther, and print in India: women, caste and the Press Act.' },
            { id: 'g1', voice: true, title: 'Resources and Development', short: 'Resources', part: 'Geography', note: 'Soils and land damage come up as short answers. Learn the four stages of use.' },
            { id: 'g2', voice: true, title: 'Forest and Wildlife Resources', short: 'Forest & wildlife', part: 'Geography', note: 'A short chapter. Learn the community stories with their places.' },
            { id: 'g3', voice: true, title: 'Water Resources', short: 'Water', part: 'Geography', note: 'Good and bad sides of dams, and the dams on the map.' },
            { id: 'g4', voice: true, title: 'Agriculture', short: 'Agriculture', part: 'Geography', note: 'Learn what each crop needs, and which state grows the most.' },
            { id: 'g5', voice: true, title: 'Minerals and Energy Resources', short: 'Minerals & energy', part: 'Geography', note: 'Lots of places for the map. Learn a few each day.' },
            { id: 'g6', voice: true, title: 'Manufacturing Industries', short: 'Industries', part: 'Geography', note: 'Why each industry is where it is, and the kinds of pollution.' },
            { id: 'g7', voice: true, title: 'Lifelines of National Economy', short: 'Lifelines', part: 'Geography', note: 'Ask your teacher if only the map work is in your final exam.' },
            { id: 'p1', voice: true, title: 'Power-sharing', short: 'Power-sharing', part: 'Political Science', note: 'Belgium against Sri Lanka, and the forms of power sharing.' },
            { id: 'p2', voice: true, title: 'Federalism', short: 'Federalism', part: 'Political Science', note: 'The three lists, and what changed in 1992.' },
            { id: 'p3', voice: true, title: 'Gender, Religion and Caste', short: 'Gender, religion, caste', part: 'Political Science', note: 'Learn the exact meaning of communalism and secularism.' },
            { id: 'p4', voice: true, title: 'Political Parties', short: 'Political parties', part: 'Political Science', note: 'Functions, challenges and reforms make good 5-mark answers.' },
            { id: 'p5', voice: true, title: 'Outcomes of Democracy', short: 'Outcomes of democracy', part: 'Political Science', note: 'Know accountable, responsive and legitimate well.' },
            { id: 'e1', voice: true, title: 'Development', short: 'Development', part: 'Economics', note: 'Average income, and why Kerala does better than Haryana.' },
            { id: 'e2', voice: true, title: 'Sectors of the Indian Economy', short: 'Sectors', part: 'Economics', note: 'Which sector makes the most, and which one employs the most.' },
            { id: 'e3', voice: true, title: 'Money and Credit', short: 'Money & credit', part: 'Economics', note: 'Formal and informal loans, and Self Help Groups.' },
            { id: 'e4', voice: true, title: 'Globalisation and the Indian Economy', short: 'Globalisation', part: 'Economics', note: 'Ask your teacher which parts are in your final exam.' },
            { id: 'e5', voice: true, title: 'Consumer Rights', short: 'Consumer rights', part: 'Economics', note: 'Ask your teacher if this is only for the project this year.' }
        ]
    },
    {
        id: 'english',
        title: 'English',
        about: 'CBSE Class 10. First Flight, Footprints without Feet, grammar and writing, as cartoons.',
        deepIn: 'learn/english/deep',
        deep: { f1: 7, f2: 8, f3: 6, f4: 7, f5: 8, f6: 7, f7: 6, f8: 6, f9: 8, v1: 3, v2: 3, v3: 4, v4: 3, v5: 3, v6: 3, v7: 3, v8: 2, v9: 3, v10: 3, s1: 6, s2: 6, s3: 6, s4: 6, s5: 6, s6: 6, s7: 6, s8: 6, s9: 6, w1: 5, w2: 4, w3: 4, w4: 5, w5: 4, w6: 4, w7: 4, w8: 4 },
        films: true,
        unitWord: 'chapter',
        sources: 'The stories are retold in our own words from the NCERT Class 10 books, First Flight and Footprints without Feet. Read the real chapters too. These are practice questions, not real board questions.',
        files: ['learn/social/pictures.css', 'learn/social/pictures.js', 
            'learn/english/f1.js', 'learn/english/f2.js', 'learn/english/f3.js',
            'learn/english/f4.js', 'learn/english/f5.js', 'learn/english/f6.js', 'learn/english/f7.js', 'learn/english/f8.js', 'learn/english/f9.js',
            'learn/english/v1.js', 'learn/english/v2.js', // the poems
            'learn/english/s1.js', 'learn/english/s2.js', 'learn/english/s3.js',
            'learn/english/s4.js', 'learn/english/s5.js', 'learn/english/s6.js', 'learn/english/s7.js', 'learn/english/s8.js', 'learn/english/s9.js',
            'learn/english/w1.js', 'learn/english/w2.js' // grammar, and writing
        ],
        essentials: [
            '**Answer in this order**: point, proof from the story, what it shows.',
            '**Irony**: what happens is the opposite of what someone expects, like Lencho calling his helpers crooks.',
            '**Know the writer** of every chapter and poem.',
            '**Poetic devices**: simile (like, as), metaphor, personification, alliteration, repetition.',
            '**Formal letter**: address, date, receiver, greeting, subject, three short paragraphs, closing.',
            '**Grammar**: look for the time word, and find the real subject.'
        ],
        paper: {
            tips: ['Give **proof from the story**: an event, or a few exact words.', 'Keep to the **word limit**. Long answers don\'t earn more.', 'Check **spelling, tense and punctuation** at the end.'],
            make: {
                choice: 20,
                written: [
                    { title: 'Grammar', marks: 2, pick: 3, length: 'one or two lines each' },
                    { title: 'Writing', marks: 5, pick: 2, length: '100 to 120 words each' },
                    { title: 'Short answers', marks: 3, pick: 6, length: '40 to 50 words each' },
                    { title: 'Long answers', marks: 6, pick: 2, length: '100 to 120 words each' }
                ]
            }
        },
        units: [
            { id: 'f1', voice: true, title: 'A Letter to God', short: 'A Letter to God', part: 'First Flight', note: 'Know Lencho\'s faith, and the irony at the end.' },
            { id: 'f2', voice: true, title: 'Nelson Mandela: Long Walk to Freedom', short: 'Nelson Mandela', part: 'First Flight', note: 'Learn courage, twin obligations, and how his idea of freedom grew.' },
            { id: 'f3', voice: true, title: 'Two Stories about Flying', short: 'Stories about Flying', part: 'First Flight', note: 'Two short stories. Know what made each of them brave.' },
            { id: 'f4', voice: true, title: 'From the Diary of Anne Frank', short: 'Anne Frank', part: 'First Flight', note: 'Why she writes, and how a poem won over Mr Keesing.' },
            { id: 'f5', voice: true, title: 'Glimpses of India', short: 'Glimpses of India', part: 'First Flight', note: 'Three places: Goa for bread, Coorg for coffee, Assam for tea.' },
            { id: 'f6', voice: true, title: 'Mijbil the Otter', short: 'Mijbil the Otter', part: 'First Flight', note: 'Mij in Basra, on the plane, and in London.' },
            { id: 'f7', voice: true, title: 'Madam Rides the Bus', short: 'Madam Rides the Bus', part: 'First Flight', note: 'Valli\'s careful plan, and what the cow taught her.' },
            { id: 'f8', voice: true, title: 'The Sermon at Benares', short: 'Sermon at Benares', part: 'First Flight', note: 'Kisa Gotami, the mustard seed, and what the Buddha taught.' },
            { id: 'f9', voice: true, title: 'The Proposal', short: 'The Proposal', part: 'First Flight', note: 'Know the two quarrels and what makes the play funny.' },
            { id: 'v1', voice: true, title: 'Dust of Snow', short: 'Dust of Snow', part: 'Poems', note: 'Eight lines. Know the crow, the hemlock and "rued".' },
            { id: 'v2', voice: true, title: 'Fire and Ice', short: 'Fire and Ice', part: 'Poems', note: 'Fire is desire, ice is hatred.' },
            { id: 'v3', voice: true, title: 'A Tiger in the Zoo', short: 'A Tiger in the Zoo', part: 'Poems', note: 'Compare the cage with the jungle.' },
            { id: 'v4', voice: true, title: 'How to Tell Wild Animals', short: 'Wild Animals', part: 'Poems', note: 'Match each animal with how you know it.' },
            { id: 'v5', voice: true, title: 'The Ball Poem', short: 'The Ball Poem', part: 'Poems', note: 'What the ball stands for, and what the boy learns.' },
            { id: 'v6', voice: true, title: 'Amanda!', short: 'Amanda!', part: 'Poems', note: 'Three daydreams, and what each one shows.' },
            { id: 'v7', voice: true, title: 'The Trees', short: 'The Trees', part: 'Poems', note: 'Two similes and two meanings to learn.' },
            { id: 'v8', voice: true, title: 'Fog', short: 'Fog', part: 'Poems', note: 'Six lines, one metaphor: the fog is a cat.' },
            { id: 'v9', voice: true, title: 'The Tale of Custard the Dragon', short: 'Custard the Dragon', part: 'Poems', note: 'Who boasts, and who is really brave.' },
            { id: 'v10', voice: true, title: 'For Anne Gregory', short: 'For Anne Gregory', part: 'Poems', note: 'Looks or the person inside?' },
            { id: 's1', voice: true, title: 'A Triumph of Surgery', short: 'A Triumph of Surgery', part: 'Footprints', note: 'Know what the vet did, and why the title is ironic.' },
            { id: 's2', voice: true, title: 'The Thief\'s Story', short: 'The Thief\'s Story', part: 'Footprints', note: 'Why Hari goes back, and what the wet note means.' },
            { id: 's3', voice: true, title: 'The Midnight Visitor', short: 'The Midnight Visitor', part: 'Footprints', note: 'The two lies that saved Ausable.' },
            { id: 's4', voice: true, title: 'A Question of Trust', short: 'A Question of Trust', part: 'Footprints', note: 'How a thief was tricked by another thief.' },
            { id: 's5', voice: true, title: 'Footprints without Feet', short: 'Footprints without Feet', part: 'Footprints', note: 'Griffin: brilliant scientist, lawless man.' },
            { id: 's6', voice: true, title: 'The Making of a Scientist', short: 'Making of a Scientist', part: 'Footprints', note: 'The qualities, the people who helped, and the gold spots.' },
            { id: 's7', voice: true, title: 'The Necklace', short: 'The Necklace', part: 'Footprints', note: 'Vanity, honesty, and the irony at the end.' },
            { id: 's8', voice: true, title: 'Bholi', short: 'Bholi', part: 'Footprints', note: 'How a teacher changed her, and why she refused to marry.' },
            { id: 's9', voice: true, title: 'The Book That Saved the Earth', short: 'The Book That Saved Earth', part: 'Footprints', note: 'Match each rhyme with what Think-Tank thought.' },
            { id: 'w1', voice: true, title: 'Tenses', short: 'Tenses', part: 'Grammar and Writing', note: 'Look for the time word first.' },
            { id: 'w2', voice: true, title: 'Modals', short: 'Modals', part: 'Grammar and Writing', note: 'Can, may, must, should: what each one shows.' },
            { id: 'w3', voice: true, title: 'Subject and Verb', short: 'Subject and verb', part: 'Grammar and Writing', note: 'Find the real subject before you choose the verb.' },
            { id: 'w4', voice: true, title: 'Reported Speech', short: 'Reported speech', part: 'Grammar and Writing', note: 'Statements, questions, and commands.' },
            { id: 'w5', voice: true, title: 'Determiners', short: 'Determiners', part: 'Grammar and Writing', note: 'A, an, the, few, a few, much and many.' },
            { id: 'w6', voice: true, title: 'Formal Letters', short: 'Formal letters', part: 'Grammar and Writing', note: 'Learn the order. Follow the layout your teacher uses.' },
            { id: 'w7', voice: true, title: 'Analytical Paragraph', short: 'Analytical paragraph', part: 'Grammar and Writing', note: 'Introduce, overall, details, conclude.' },
            { id: 'w8', voice: true, title: 'Reading a Passage', short: 'Reading a passage', part: 'Grammar and Writing', note: 'Questions first, then clues.' }
        ]
    },
    {
        id: 'tamil',
        title: 'Tamil',
        about: 'Class 10 தமிழ். Simple Tamil, with a little English to help. All 7 இயல், with a few lessons still to come.',
        toons: true,
        unitWord: 'chapter',
        sources: 'Written from the Tamil Nadu Class 10 Tamil textbook, in our own words, in the order of the newer book with 7 இயல். Read the real lessons and poems too. These are practice questions, not real board questions.',
        deepIn: 'learn/tamil/deep',
        deep: { t1a: 4, t1b: 5, t1c: 3, t1d: 4, t1e: 3, t2a: 4, t2b: 4, t2e: 4, t3a: 4, t3b: 4, t3c: 3, t3d: 4, t3e: 5, t3f: 4, t4a: 4, t4b: 4, t4c: 4, t4d: 4, t5b: 4, t5c: 3, t5d: 4, t5e: 4, t6a: 4, t6b: 4, t6d: 4, t6e: 4, t7a: 4, t7b: 4, t7d: 3, t7e: 4 },
        files: ['learn/social/pictures.css', 'learn/social/pictures.js', 'learn/tamil/t1.js', 'learn/tamil/t2.js', 'learn/tamil/t3.js', 'learn/tamil/t4.js', 'learn/tamil/t5.js', 'learn/tamil/t6.js', 'learn/tamil/t7.js'], // pictures.js has the put-in-order picture
        essentials: [
            '**நூல், ஆசிரியர், இயற்பெயர்**: ஒவ்வொரு பாடத்துக்கும் இந்த மூன்றையும் படியுங்கள். (Know the book, the writer and their real name.)',
            '**ஒற்றுப்பிழை** இல்லாமல் எழுதுங்கள். (Check க், ச், த், ப் between words.)',
            '**மனப்பாடப் பாடல்களை** எழுதிப் பாருங்கள். (Write the memory poems out by hand.)'
        ],
        paper: {
            tips: ['வினாவை **இரண்டு முறை** படியுங்கள்.', 'பெரிய விடைகளுக்கு **உட்தலைப்புகள்** கொடுங்கள். (Use small headings in long answers.)', 'கடைசியில் **எழுத்துப்பிழை** பாருங்கள்.'],
            make: {
                choice: 15,
                written: [
                    { title: 'குறுவினா', marks: 2, pick: 4, length: 'two or three lines each' },
                    { title: 'சிறுவினா', marks: 3, pick: 3, length: 'about five lines each' },
                    { title: 'நெடுவினா', marks: 5, pick: 2, length: 'about a page' }
                ]
            }
        },
        units: [
            { id: 't1a', title: 'அன்னை மொழியே', short: 'அன்னை மொழியே', part: 'இயல் 1', note: 'நூல், ஆசிரியர், தும்பி உவமை.' },
            { id: 't1b', title: 'தமிழ்ச்சொல் வளம்', short: 'தமிழ்ச்சொல் வளம்', part: 'இயல் 1', note: 'அடி, இலை, பூ, பிஞ்சு: சொற்களை அட்டவணையாகப் படியுங்கள்.' },
            { id: 't1c', title: 'காலக்கணிதம்', short: 'காலக்கணிதம்', part: 'இயல் 1', note: 'மனப்பாடப் பகுதி. கண்ணதாசன், மாற்றம் என்ற விதி.' },
            { id: 't1d', title: 'புயலிலே ஒரு தோணி', short: 'புயலிலே ஒரு தோணி', part: 'இயல் 1', note: 'கதையின் வரிசை, புயலின் பெயர்கள்.' },
            { id: 't1e', title: 'சொல்', short: 'சொல்', part: 'இயல் 1', note: 'மூவகை மொழி, தொழிற்பெயர், வினையாலணையும் பெயர்.' },
            { id: 't2a', title: 'கேட்கிறதா என் குரல்!', short: 'கேட்கிறதா என் குரல்', part: 'இயல் 2', note: 'நான்கு திசைக் காற்றும் பருவக்காற்றும்.' },
            { id: 't2b', title: 'பரிபாடல்', short: 'பரிபாடல்', part: 'இயல் 2', note: 'பூமி தோன்றிய வரிசை.' },
            { id: 't2e', title: 'தொகாநிலைத் தொடர்கள்', short: 'தொகாநிலை', part: 'இயல் 2', note: 'ஒன்பது வகை, பெயரெச்சமும் வினையெச்சமும்.' },
            { id: 't3a', title: 'விருந்து போற்றுதும்!', short: 'விருந்து போற்றுதும்', part: 'இயல் 3', note: 'எந்த நூல், எந்தச் செய்தி.' },
            { id: 't3b', title: 'காசிக்காண்டம்', short: 'காசிக்காண்டம்', part: 'இயல் 3', note: 'மனப்பாடப் பகுதி. ஒன்பது விருந்தோம்பல் செயல்கள்.' },
            { id: 't3c', title: 'முத்துக்குமாரசாமி பிள்ளைத்தமிழ்', short: 'பிள்ளைத்தமிழ்', part: 'இயல் 3', note: 'பத்துப் பருவம், அணிகலன்கள்.' },
            { id: 't3d', title: 'கோபல்லபுரத்து மக்கள்', short: 'கோபல்லபுரத்து மக்கள்', part: 'இயல் 3', note: 'அன்னமய்யாவின் கதை, கரிசல் இலக்கியம்.' },
            { id: 't3e', title: 'தொகைநிலைத் தொடர்கள்', short: 'தொகைநிலை', part: 'இயல் 3', note: 'ஆறு தொகை, ஒவ்வொன்றுக்கும் ஓர் எடுத்துக்காட்டு.' },
            { id: 't3f', title: 'திருக்குறள் (இயல் 3)', short: 'திருக்குறள் 1', part: 'இயல் 3', note: 'ஏழு அதிகாரங்களின் கருத்தும் அணியும்.' },
            { id: 't4a', title: 'மொழிபெயர்ப்புக் கல்வி', short: 'மொழிபெயர்ப்பு', part: 'இயல் 4', note: 'நூல், மொழி, மொழிபெயர்த்தவர்.' },
            { id: 't4b', title: 'திருவிளையாடற் புராணம்', short: 'திருவிளையாடல்', part: 'இயல் 4', note: 'மனப்பாடப் பகுதி. இடைக்காடனார் கதை, சொற்பொருள்.' },
            { id: 't4c', title: 'புதிய நம்பிக்கை', short: 'புதிய நம்பிக்கை', part: 'இயல் 4', note: 'மேரியின் கதை, நிகழ்வுகளின் வரிசை.' },
            { id: 't4d', title: 'இலக்கணம்: பொது', short: 'பொது இலக்கணம்', part: 'இயல் 4', note: 'திணை, பால், இடம், வழுவமைதி.' },
            { id: 't5b', title: 'கம்பராமாயணம்', short: 'கம்பராமாயணம்', part: 'இயல் 5', note: 'மனப்பாடப் பகுதி. இயற்கை அரங்கம், சந்த நயம்.' },
            { id: 't5c', title: 'பாய்ச்சல்', short: 'பாய்ச்சல்', part: 'இயல் 5', note: 'அழகுவின் கதை, மையக் கருத்து.' },
            { id: 't5d', title: 'அகப்பொருள் இலக்கணம்', short: 'அகப்பொருள்', part: 'இயல் 5', note: 'ஐந்திணை அட்டவணையை முழுதும் படியுங்கள்.' },
            { id: 't5e', title: 'திருக்குறள் (இயல் 5)', short: 'திருக்குறள் 2', part: 'இயல் 5', note: 'எட்டு அதிகாரங்களின் கருத்தும் அணியும்.' },
            { id: 't6a', title: 'சிற்றகல் ஒளி', short: 'சிற்றகல் ஒளி', part: 'இயல் 6', note: 'ம.பொ.சி., ஆண்டுகள், எல்லைப் போராட்டம்.' },
            { id: 't6b', title: 'சிலப்பதிகாரம்', short: 'சிலப்பதிகாரம்', part: 'இயல் 6', note: 'மனப்பாடப் பகுதி. மருவூர்ப்பாக்கம், சொற்பொருள்.' },
            { id: 't6d', title: 'மங்கையராய்ப் பிறப்பதற்கே', short: 'சாதனைப் பெண்கள்', part: 'இயல் 6', note: 'ஐந்து பெண்கள், துறை, விருது.' },
            { id: 't6e', title: 'புறப்பொருள் இலக்கணம்', short: 'புறப்பொருள்', part: 'இயல் 6', note: 'பன்னிரண்டு திணைகளை இணைகளாகப் படியுங்கள்.' },
            { id: 't7a', title: 'சங்க இலக்கியத்தில் அறம்', short: 'சங்க அறம்', part: 'இயல் 7', note: 'அற வகைகள், வள்ளல்களும் புலவர்களும்.' },
            { id: 't7b', title: 'தேம்பாவணி', short: 'தேம்பாவணி', part: 'இயல் 7', note: 'மனப்பாடப் பகுதி. வீரமாமுனிவர், உவமைகள்.' },
            { id: 't7d', title: 'இராமானுசர் (நாடகம்)', short: 'இராமானுசர்', part: 'இயல் 7', note: 'பூரணரின் கட்டளை, இராமானுசரின் பதில்.' },
            { id: 't7e', title: 'பா வகை, அலகிடுதல்', short: 'பா வகை', part: 'இயல் 7', note: 'நான்கு ஓசை, வாய்பாடு.' }
        ]
    }
];
