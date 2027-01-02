// IT (CBSE Class 10, code 402): Scenarios and Goal Seek. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '4', [
    {
        title: 'Tools that find answers',
        see: 1,
        read: [
            '**Analysing data** means to get useful answers out of many numbers. Calc has five tools for it.',
            ['Table', ['Tool', 'What it does', 'Where'], ['**Consolidate**', 'puts several sheets together', 'Data'], ['**Subtotals**', 'adds up each group', 'Data'], ['**Scenarios**', 'saves sets of values with a name', 'Tools'], ['**Multiple Operations**', 'tries a whole list of values', 'Data'], ['**Goal Seek**', 'finds the input for an answer', 'Tools']],
            ['Example', '**What if** I sell 60 books and not 20? Change a number, and see what happens to the profit. Scenarios, Multiple Operations and Goal Seek are all **what-if** tools.'],
            ['Check', 'Which tool adds up each group in one sheet?', ['Goal Seek', 'Scenarios', 'Subtotals', 'Consolidate'], 2, 'For example, the total for each class.']
        ],
        tell: ['Which tools help us analyse data?', [
            '**Consolidate** and **Subtotals** put data together.',
            '**Scenarios** and **Multiple Operations** compare values.',
            '**Goal Seek** works backwards.',
            'Consolidate, Subtotals, Multiple Operations: **Data**. Scenarios, Goal Seek: **Tools**.'
        ]]
    },
    {
        title: 'Consolidate',
        see: 4,
        read: [
            'Three shops send you three sheets. **Consolidate** adds them up in one new sheet.',
            ['Order', 'How to do it:', 'Check that the sheets have the **same labels** and the same kind of data', 'Open a new sheet and choose **Data > Consolidate**', 'Choose the **function** (Sum, unless you change it)', 'Select the first range and press **Add**. Do it for every sheet', 'Choose where the **result** goes', 'Tick row and column **labels**, and press OK'],
            ['Think', 'What does **Link to source data** do?', 'If a shop changes a number, your combined sheet **changes too**.'],
            ['Check', "Which function does Consolidate use if you don't choose one?", ['Average', 'Count', 'Sum', 'Max'], 2, 'You can pick another one from the list.']
        ],
        tell: ['How do you consolidate sheets?', [
            'It combines **several sheets** into one.',
            'Labels and data types must **match**.',
            '**Data > Consolidate**, function **Sum**, Add each range.',
            '**Link to source data** keeps it up to date.'
        ]]
    },
    {
        title: 'Subtotals',
        see: 5,
        read: [
            'One long list of sales. You want a total for **each** shop. **Subtotals** makes the groups and adds them up.',
            ['Order', 'How to do it:', 'Make sure every column has a **label**', 'Select the data and choose **Data > Subtotals**', '**Group by**: choose the column, such as Shop', 'Tick the **columns** to add up, and choose the **function**', 'Press OK'],
            ['Table', ['In the margin', 'What it does'], ['**minus**', 'closes a group, so you see only its total'], ['**plus**', 'opens it again'], ['**1, 2, 3**', 'show only the grand total, the group totals, or everything']],
            ['Careful', 'To take the groups away: Data > Group and Outline > **Remove Outline**.'],
            ['Check', 'What do you need before you use Subtotals?', ['A label on every column', 'A second file', 'A chart', 'A macro'], 0, 'You choose the columns by their labels.']
        ],
        tell: ['How do subtotals work?', [
            'They **group** rows and add up each group.',
            'Every column needs a **label**.',
            '**Group by**, columns, function.',
            '**Plus and minus** open and close groups.'
        ]]
    },
    {
        title: 'Scenarios and Multiple Operations',
        see: 1,
        read: [
            ['Table', ['', 'Scenario', 'Multiple Operations'], ['**What it does**', 'keeps sets of values with a **name**', 'works out **one formula** for a list of values'], ['**Where the result is**', 'in the **same cells**. You switch between them', 'in **other cells**, side by side'], ['**Good for**', 'good case, bad case, normal case', 'a table with many results'], ['**Where**', 'Tools > Scenarios', 'Data > Multiple Operations']],
            ['Example', 'A loan: three scenarios with 8%, 10% and 12% interest. You pick a name from the list, and the payment changes.'],
            ['Order', 'Make a scenario:', 'Select the cells with the **values that change**', '**Tools > Scenarios**', 'Give it a **name**, and add a comment if you like', 'Press OK, and change the values for the next one'],
            ['Check', 'How many scenarios can one sheet have?', ['Only one', 'Two', 'Three', 'Many'], 3, 'Each one has its own name.']
        ],
        tell: ['How is a scenario different from Multiple Operations?', [
            '**Scenario**: a named set of values in the **same cells**.',
            'A sheet can have **many** scenarios.',
            '**Multiple Operations**: results for a list, in **other cells**.',
            'Both answer **what if** questions.'
        ]]
    },
    {
        title: 'Goal Seek',
        see: 2,
        read: [
            'You know the **answer** you want, and you look for the **input**. Goal Seek goes **backwards**.',
            ['Table', ['It asks for', 'In the example'], ['**Formula cell**', 'the cell with the average'], ['**Target value**', '70, the average you want'], ['**Variable cell**', 'the empty cell for the fifth test']],
            ['Example', 'Marks 62, 71, 68 and 74. For an average of 70 over five tests you need 350 in total. 350 minus 275 is **75**. Goal Seek finds it at once.'],
            ['Order', 'How to do it:', 'Write the values and the **formula**', 'Click the formula cell, and choose **Tools > Goal Seek**', 'Choose the **variable cell** and type the **target value**', 'Press OK, then **Yes** to put the answer into the cell'],
            ['Check', 'What is the variable cell?', ['The cell with the formula', 'The cell Goal Seek may change', 'The result you want', 'The first cell'], 1, 'It tries values there until the answer fits.']
        ],
        tell: ['How does Goal Seek work?', [
            'From the **answer** back to the **input**.',
            '**Formula cell, target value, variable cell**.',
            '**Tools > Goal Seek**.',
            '**Yes** puts the answer into the cell.'
        ]]
    }
]);
