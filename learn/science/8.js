// Science chapter 8: Heredity. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '8',
    notes: [
        { heading: 'Variation adds up' },
        { point: '**Heredity** = passing traits from parents to children. **Variation** = differences between individuals.' },
        { point: 'Asexual reproduction gives only small differences, from errors in DNA copying. **Sexual reproduction gives much more**.' },
        { point: 'Which variants survive depends on the environment. Bacteria that can stand heat do better in a heat wave.' },
        { heading: 'Mendel\'s idea' },
        { point: 'Each trait is controlled by **two copies** of a gene, one from each parent.' },
        { point: '**Dominant** trait: shows even with one copy (**T**, tall). **Recessive** trait: shows only with two copies (**t**, short).' },
        { point: '**TT** or **tt** = pure. **Tt** = mixed (hybrid), looks tall but carries t.' },
        { point: '**Genotype** = the genes (Tt). **Phenotype** = what you see (tall).' },
        { heading: 'One trait: tall × short' },
        { table: [['Generation', 'Cross', 'Result'], ['Parents', 'TT × tt', 'Tall and short'], ['**F₁**', 'All Tt', '**All tall**'], ['**F₂**', 'Tt × Tt', '**3 tall : 1 short**. Genes: **1 TT : 2 Tt : 1 tt**']] },
        { point: 'Shortness vanished in F₁ and came back in F₂. So the trait wasn\'t lost, only **hidden**.' },
        { heading: 'Two traits together' },
        { point: 'Round yellow (RRYY) × wrinkled green (rryy): F₁ is all round and yellow. F₂ is **9 round yellow : 3 round green : 3 wrinkled yellow : 1 wrinkled green**.' },
        { point: 'New combinations appear, so traits are **inherited independently** of each other.' },
        { heading: 'How genes work' },
        { point: 'A **gene** is a section of DNA with the instructions for one **protein**.' },
        { point: 'Example: gene → enzyme → plenty of growth hormone → **tall plant**. If the gene is changed, the enzyme works less well → less hormone → **short plant**.' },
        { point: 'Germ cells carry only **one copy** of each gene, on separate **chromosomes**. So each parent gives equally.' },
        { heading: 'Boy or girl?' },
        { point: 'Humans have **23 pairs** of chromosomes. One pair is the sex chromosomes: **XX** = girl, **XY** = boy.' },
        { point: 'Every egg has an **X**. Half the sperms have **X**, and half have **Y**. So the **father\'s** sperm decides, and the chance is **50:50**.' },
        { point: 'In some reptiles, the **temperature** of the eggs decides the sex. Snails can change theirs.' },
        { trap: '3:1 is the ratio of what you see. 1:2:1 is the ratio of the genes. Check which one the question wants.' },
        { trap: 'Dominant doesn\'t mean common or better. It only means it shows when there is one copy.' },
        { remember: 'Capital letter = dominant. It covers up the small one.' }
    ],
    cards: [
        ['Heredity', 'Passing traits from parents to their young'],
        ['Variation', 'Differences between individuals of the same species'],
        ['Gene', 'A section of DNA with the instructions for one protein'],
        ['Dominant trait', 'Shows up even with just one copy of its gene'],
        ['Recessive trait', 'Shows up only when both copies are the same'],
        ['Genotype', 'The genes a living thing has, such as Tt'],
        ['Phenotype', 'What you can see, such as tall'],
        ['F₁ generation', 'The first set of offspring from a cross'],
        ['F₂ generation', 'The offspring of two F₁ plants'],
        ['F₂ ratio for one trait', '3 : 1 in looks, 1 : 2 : 1 in genes'],
        ['F₂ ratio for two traits', '9 : 3 : 3 : 1'],
        ['Mendel\'s plant', 'The garden pea'],
        ['Independent inheritance', 'One trait is passed on without affecting another'],
        ['Chromosome', 'A thread of DNA that carries many genes'],
        ['Sex chromosomes of a girl', 'XX'],
        ['Sex chromosomes of a boy', 'XY'],
        ['Who decides the sex of a child', 'The father\'s sperm, which carries X or Y'],
        ['Chromosomes in a human body cell', '46, in 23 pairs']
    ],
    questions: [
        ['Tall plants with violet flowers are crossed with short plants with white flowers. All the young have violet flowers, but about half are short. The tall parent is', ['TTWW', 'TTww', 'TtWW', 'TtWw'], 2, 'Half short means the tall parent carried a t. All violet means it had no w.', 'Based on a textbook question'],
        ['A pure tall pea is crossed with a pure short pea. The F₁ plants are', ['All tall', 'All short', 'Half and half', 'Medium height'], 0, 'All are Tt, and T is dominant.'],
        ['The ratio of tall to short plants in F₂ is', ['1 : 1', '2 : 1', '1 : 3', '3 : 1'], 3, 'TT, Tt and Tt are tall, and only tt is short.'],
        ['Which cross gives half tall and half short plants?', ['TT × tt', 'Tt × tt', 'Tt × Tt', 'TT × Tt'], 1, 'Half the young get T from the first parent.'],
        ['A trait that shows only when both copies are the same is', ['Recessive', 'Dominant', 'Acquired', 'Mixed'], 0, 'One dominant copy would hide it.'],
        ['The sex of a child is decided by the', ['Mother\'s egg', 'Mother\'s food', 'Father\'s sperm', 'Temperature'], 2, 'The egg always has X. The sperm has X or Y.'],
        ['How many pairs of chromosomes do humans have?', ['22', '23', '46', '44'], 1, '23 pairs, which is 46 in all.'],
        ['Why does each germ cell have only one copy of each gene?', ['To save space', 'It is damaged', 'It is a rule for peas only', 'So the child gets two copies in all, one from each parent'], 3, 'One plus one makes a pair again.'],
        ['The F₂ ratio for two traits, found by Mendel, is', ['3 : 1', '1 : 2 : 1', '9 : 3 : 3 : 1', '1 : 1 : 1 : 1'], 2, 'It shows that the two traits are inherited independently.'],
        ['In the F₂ of Tt × Tt, the fraction of plants with genes Tt is', ['1/4', '1/2', '3/4', 'All'], 1, 'The ratio is 1 TT : 2 Tt : 1 tt.'],
        ['A gene gives instructions for making a', ['Protein', 'Fat', 'Sugar', 'Vitamin'], 0, 'Proteins, such as enzymes, then produce the trait.'],
        ['Which is a new combination from round yellow × wrinkled green peas?', ['Round yellow', 'Wrinkled green', 'Neither', 'Round green'], 3, 'It wasn\'t in either parent.'],
        ['The chance that a couple\'s next child is a girl is', ['25%', '75%', '50%', '100%'], 2, 'Half the sperms carry X. Earlier children make no difference.'],
        ['Two tall pea plants have a short offspring. The parents were', ['TT and TT', 'Tt and Tt', 'TT and tt', 'TT and Tt'], 1, 'Each must have passed on a t.'],
        ['The genes of an organism are its', ['Genotype', 'Phenotype', 'Trait', 'Variation'], 0, 'Phenotype is what you see.'],
        ['Variation is greatest in', ['Binary fission', 'Budding', 'Vegetative propagation', 'Sexual reproduction'], 3, 'DNA from two parents is combined.']
    ],
    written: [
        [2, 'How is it made sure that both parents give equally to a child?', ['Each parent\'s **germ cell** carries only **one copy** of each gene, half its chromosomes.', 'When they join, the child gets **one copy from the mother and one from the father**.'], 'Based on a textbook question'],
        [2, 'How do Mendel\'s experiments show that traits may be dominant or recessive?', ['Pure tall × pure short gave **only tall** plants in F₁, so tall is **dominant**.', 'Short plants **came back in F₂**, so shortness was there but hidden: it is **recessive**.'], 'Based on a textbook question'],
        [2, 'Children with light eyes often have parents with light eyes. Can we say whether light eye colour is dominant or recessive?', ['**No**, we can\'t say from this alone.', 'We would need to see crosses between **different** eye colours over more than one generation.'], 'Based on a textbook question'],
        [3, 'How is the sex of a child decided in humans?', ['Women have **XX**, so every egg carries **X**.', 'Men have **XY**, so half the sperms carry **X** and half carry **Y**.', 'X from the sperm gives a **girl (XX)** and Y gives a **boy (XY)**, a 50:50 chance.']],
        [3, 'How do Mendel\'s experiments show that traits are inherited independently?', ['He crossed **round yellow** peas with **wrinkled green** peas. F₁ was all round yellow.', 'F₂ had four kinds in the ratio **9 : 3 : 3 : 1**.', '**New combinations** (round green, wrinkled yellow) appeared, so shape and colour were passed on separately.'], 'Based on a textbook question'],
        [3, 'How does a gene control a trait? Use plant height as an example.', ['A gene has the instructions for a **protein**, such as an enzyme.', 'If the enzyme works well, the plant makes **plenty of growth hormone** and is **tall**.', 'If the gene is changed, the enzyme is less efficient, so there is **less hormone** and the plant is **short**.']],
        [5, 'Show a cross between a pure tall (TT) and a pure short (tt) pea up to F₂. Give both ratios.', ['Parents: **TT × tt**. The gametes are T and t.', 'F₁: all **Tt**, and all are **tall**.', 'F₁ plants are crossed: **Tt × Tt**, each with gametes T and t.', 'F₂ looks: **3 tall : 1 short**.', 'F₂ genes: **1 TT : 2 Tt : 1 tt**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Your parents, but not a copy',
                say: [
                    'You may have your mother\'s nose and your father\'s hair, and yet you look like neither. Passing on traits is **heredity**. The differences are **variation**.',
                    'For centuries people thought traits just blended, like paint. A monk named **Gregor Mendel** counted thousands of pea plants and showed they don\'t.'
                ],
                ask: ['If traits really blended like paint, a tall pea crossed with a short one would give', ['Only tall plants', 'Medium plants', 'Only short plants', 'No plants'], 1, 'Mix black and white paint. What do you get?', 'Blending would give medium plants. Mendel got only tall ones, so it isn\'t blending.']
            },
            {
                title: 'Two copies of every instruction',
                say: [
                    'Mendel worked out that every plant has **two copies** of each instruction, one from each parent. We write them as letters: **T** for tall, **t** for short.',
                    'One **T** is enough to make a plant tall, so T is **dominant**. The **t** only shows when there is no T, so it is **recessive**.'
                ],
                see: { kind: 'sort', groups: ['Looks tall', 'Looks short'], items: [['TT', 0, 'Two tall copies.'], ['tt', 1, 'There is no T to cover it.'], ['Tt', 0, 'One T is enough. The t is hidden.']], done: 'TT and Tt look the same but carry different genes. Genes are the genotype, and looks are the phenotype.' },
                ask: ['A plant is tall. Its genes could be', ['Only TT', 'Only Tt', 'tt', 'TT or Tt'], 3, 'How many T\'s does it need?', 'Either one looks tall, so you can\'t tell just by looking.']
            },
            {
                title: 'The first cross: where did short go?',
                say: [
                    'Here is a pure tall plant (TT) and a pure short one (tt). Each child gets **one letter from each parent**.',
                    'Look at the four boxes. Then try changing the parents.'
                ],
                see: { kind: 'genes', big: 'tall', small: 'short', first: 'TT', second: 'tt' },
                ask: ['In TT × tt, why are all the children tall?', ['Each gets a T', 'The t is destroyed', 'They get no t', 'Short plants die'], 0, 'What is in every box?', 'Every child is Tt, and one T is enough. The t is still there, hidden.']
            },
            {
                title: 'The second cross: it comes back',
                say: [
                    'Now cross two of those children: **Tt × Tt**. Both look tall, but both carry a hidden t.',
                    'What happens in the box where the two t\'s meet?'
                ],
                see: { kind: 'genes', big: 'tall', small: 'short', first: 'Tt', second: 'Tt' },
                ask: ['Two tall plants gave 400 seeds, and some grew short. About how many short plants would you expect?', ['400', '200', '100', '0'], 2, 'How many of the four boxes are short?', 'One in four is tt, and a quarter of 400 is 100.']
            },
            {
                title: 'Two traits at once',
                say: [
                    'Mendel then followed two traits together: seed **shape** (round R, wrinkled r) and **colour** (yellow Y, green y). In F₂ he counted **9 : 3 : 3 : 1**.',
                    'The surprise was that some peas were round and **green**, which neither parent was. Which are new?'
                ],
                see: { kind: 'sort', groups: ['Like a parent', 'New combination'], items: [['Round and yellow (9)', 0, 'The first parent was this.'], ['Round and green (3)', 1, 'Neither parent was this.'], ['Wrinkled and yellow (3)', 1, 'Neither parent was this.'], ['Wrinkled and green (1)', 0, 'The second parent was this.']], begin: 'The parents were round yellow and wrinkled green. Tap a basket.', done: 'Shape doesn\'t care about colour. They are passed on independently.' },
                ask: ['What did the new combinations prove?', ['Traits blend', 'Colour depends on shape', 'Peas are unusual', 'Traits are inherited independently'], 3, 'If shape and colour were stuck together, could you get round green?', 'They must be passed on separately.']
            },
            {
                title: 'How can a letter make a plant tall?',
                say: [
                    'T isn\'t magic. A **gene** is a stretch of DNA that tells the cell how to build one **protein**. The protein then does the work.'
                ],
                see: { kind: 'flow', begin: 'Tap each step, from the top.', rows: [{ items: [{ name: 'Gene T', about: 'the instructions for a certain enzyme (a protein).' }] }, { arrow: 'is read to build', items: [{ name: 'A good enzyme', about: 'it helps make growth hormone. The changed gene t gives an enzyme that works poorly.' }] }, { arrow: 'which makes', items: [{ name: 'Plenty of growth hormone', about: 'with t, there would be only a little.' }] }, { arrow: 'so you get', items: [{ name: 'A tall plant', about: 'and with only t, a short one.' }] }] },
                ask: ['A gene is a set of instructions for making', ['A protein', 'A whole plant', 'Water', 'A chromosome'], 0, 'What did the gene tell the cell to build?', 'One gene, one protein. The protein leads to the trait.']
            },
            {
                title: 'Boy or girl? A coin toss',
                say: [
                    'One of your 23 pairs of chromosomes decides sex. Girls have **XX** and boys have **XY**.',
                    'Every egg carries an X. A sperm carries **either X or Y**. So whose cell decides? And is it anyone\'s "fault"?'
                ],
                see: { kind: 'scene', label: 'A sperm with X or Y meeting an egg', button: 'Which sperm gets there?', before: 'An egg always has X. Two sperms: one with X, one with Y. The chance is equal.', after: 'This time Y got there first: XY, a boy. If X had, it would be XX, a girl.', atoms: [{ s: 'X', x: 400, y: 110, x2: 340, y2: 110, r: 46, c: '#FFB3C1' }, { s: 'X', x: 150, y: 60, x2: 170, y2: 52, r: 24, c: '#FFD9E0' }, { s: 'Y', x: 150, y: 160, x2: 280, y2: 110, r: 24, c: '#9CC4FF' }] },
                ask: ['A couple has three daughters. The chance that the next child is a boy is', ['100%', '50%', '25%', '0%'], 1, 'Does a coin remember its last toss?', 'Half the sperms carry Y every time, whatever came before.']
            }
        ],
        recap: [
            'Every trait has **two copies** of a gene, one from each parent.',
            '**Dominant** shows with one copy. **Recessive** needs two.',
            'TT × tt gives **all tall**. Tt × Tt gives **3 : 1** in looks and **1 : 2 : 1** in genes.',
            'Two traits give **9 : 3 : 3 : 1**: they are inherited **independently**.',
            'Gene → protein → trait.',
            '**XX** girl, **XY** boy. The father\'s sperm decides, with an equal chance.'
        ]
    }
});
