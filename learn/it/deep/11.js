// IT (CBSE Class 10, code 402): Queries in Base. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '11', [
    {
        title: 'Ask your database',
        see: 1,
        read: [
            'A **query** is a question you ask a database. It shows only the **fields** and **records** you want, from **one or more** tables.',
            ['Table', ['You say', 'Example'], ['which **table**', 'Events'], ['which **fields**', 'Winner, Points'], ['which **condition** (criterion)', 'Points > 40']],
            ['Table', ['Sign', 'Means', '40 itself counts?'], ['**>**', 'more than', 'no'], ['**>=**', 'at least', '**yes**'], ['**<**', 'less than', 'no'], ['**<=**', 'at most', '**yes**'], ['**=**', 'exactly', 'only 40']],
            ['Think', 'The results change tomorrow. Do you need a new query?', 'No. A query is **saved**, and each time it runs, it shows the **newest** data.'],
            ['Check', 'Which condition finds pupils with at least 90 marks?', ['> 90', '< 90', '= 90', '>= 90'], 3, 'At least 90 means that 90 counts too.']
        ],
        tell: ['What is a query?', [
            'A **question** to the database.',
            '**Table, fields, condition**.',
            '**>=** at least, **<=** at most.',
            'It always shows the **newest** data.'
        ]]
    },
    {
        title: 'Three ways to make one',
        see: 3,
        read: [
            ['Table', ['Way', 'How it works', 'Good to know'], ['**Wizard**', 'asks you **step by step**', 'at most **three** conditions'], ['**Design View**', 'tables on top, a **grid** below', 'can do more'], ['**SQL View**', 'you type the **command**', 'for people who know SQL']],
            ['Order', 'With the wizard:', 'Choose the **table** and the **fields**', 'Choose the **sort** order', 'Type the **condition**', 'Choose details or summary, and give friendlier names (**aliases**)', 'Name the query and press **Finish**'],
            ['Example', 'SQL looks like this: **SELECT Winner, Points FROM Events WHERE Points > 40**'],
            ['Check', 'How many conditions can you give in the wizard?', ['One', 'Three', 'Five', 'Ten'], 1, 'For more, use Design View.']
        ],
        tell: ['How can you make a query?', [
            '**Wizard**: step by step, 3 conditions.',
            '**Design View**: tables and a grid.',
            '**SQL View**: type the command.',
            '**SELECT ... FROM ... WHERE ...**'
        ]]
    },
    {
        title: 'The design grid',
        see: 2,
        read: [
            ['Table', ['Row', 'What it does'], ['**Field**, Table', 'which field, and from where'], ['**Alias**', 'a friendlier **heading**'], ['**Sort**', 'ascending or descending'], ['**Visible**', 'tick it to **show** the field'], ['**Function**', 'Sum, Average, Count, Group and more'], ['**Criterion**', 'the **condition**'], ['**Or**', 'a second condition: one of them is enough']],
            ['Order', 'In Design View:', 'Queries > **Create Query in Design View**', '**Add** the tables', '**Double-click** the fields you want', 'Type the condition in the row **Criterion**', 'Press **F5** to run it, and **save**'],
            ['Careful', "Untick **Visible**, and you don't see the field, but its condition **still works**."],
            ['Check', 'Where do you write the condition?', ['Alias', 'Visible', 'Criterion', 'Sort'], 2, "For example > 50, or 'Athletics'."]
        ],
        tell: ['What is in the design grid?', [
            '**Field, Alias, Table, Sort, Visible, Function, Criterion**.',
            '**Double-click** adds a field.',
            '**F5** runs the query.',
            'Not visible: used, but **not shown**.'
        ]]
    },
    {
        title: 'Let it calculate',
        see: 4,
        read: [
            'A query can also **count and add**. First it makes **groups**, then it works something out for each one.',
            ['Table', ['Function', 'Gives you'], ['**Sum**', 'the total'], ['**Average**', 'the average'], ['**Count**', 'how many'], ['**Minimum, Maximum**', 'the smallest, the biggest'], ['**Group**', 'one line for each value']],
            ['Order', 'Average points for each category:', 'Add the tables **Events** and **EventCategory**', 'Add the fields **Category Name** and **Points**', 'Choose **Group** under Category Name', 'Choose **Average** under Points', 'Press **F5**'],
            ['Think', 'Why do we need two tables here?', 'The **names** of the categories are in one table, and the **points** are in the other. The relationship joins them.'],
            ['Check', 'How many events does each category have? Which function goes with Group?', ['Average', 'Maximum', 'Count', 'Sum'], 2, 'How many means count.']
        ],
        tell: ['How does a query calculate?', [
            '**Group** makes one line for each value.',
            '**Sum, Average, Count, Minimum, Maximum**.',
            'Two tables need a **relationship**.',
            'To change a saved query: right-click > **Edit**.'
        ]]
    }
]);
