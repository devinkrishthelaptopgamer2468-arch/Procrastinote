// IT (CBSE Class 10, code 402): Macros. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '5', [
    {
        title: 'Teach it once',
        see: 1,
        read: [
            'A **macro** is a saved list of steps. You do the job **once** while Calc watches. After that, one command does it all again.',
            ['List', 'When is it useful?', 'you do the **same steps** again and again', 'every sheet should look the **same**', 'you want to avoid **mistakes** and save time'],
            ['Order', 'Record one:', '**Tools > Macros > Record Macro**', 'Do your steps, for example type the school name and make it bold', 'Press **Stop Recording**', 'Choose where to keep it, give it a **name** and save'],
            ['Check', 'What does a macro save?', ['The steps you did', 'A picture of the sheet', 'Only numbers', 'Your password'], 0, 'So Calc can repeat them.']
        ],
        tell: ['What is a macro?', [
            'A **saved set of steps** for one command.',
            'It **saves time** and avoids mistakes.',
            '**Tools > Macros > Record Macro**.',
            '**Stop Recording**, name, save.'
        ]]
    },
    {
        title: 'Switch it on first',
        see: 2,
        read: [
            'On a new computer, **Record Macro** is missing. Switch it on: **Tools > Options > LibreOffice > Advanced > Enable macro recording**.',
            ['Table', ['Recorded', 'Not recorded'], ['typing text and numbers', '**opening** windows'], ['bold, colours, borders', '**switching** to another window'], ['formulas', 'work done in **another window**'], ['moving with the **keyboard**', 'selecting with the **mouse**']],
            ['Careful', 'The recorder works only in **Calc and Writer**. Move with the **arrow keys** while you record.'],
            ['Words', ['Library', 'A box that holds **modules**'], ['Module', 'A box that holds **macros**']],
            ['Think', 'Where is a macro kept if you change nothing?', 'In the library **Standard**, in **Module1**, with the name **Main**.'],
            ['Check', 'Which of these is not recorded?', ['Typing a title', 'Making text bold', 'Entering a formula', 'Selecting cells with the mouse'], 3, 'Use the keyboard to select.']
        ],
        tell: ['What do you need to know before recording?', [
            'Switch it on in **Tools > Options > Advanced**.',
            'Only in **Calc and Writer**.',
            "**Mouse selections** and other windows aren't recorded.",
            'Default: **Standard, Module1, Main**.'
        ]]
    },
    {
        title: 'Names, running, editing',
        see: 3,
        read: [
            ['List', 'Rules for a name:', 'begin with a **letter**', '**no spaces**', 'no special characters, only the **underscore** _'],
            ['Example', 'Right: **Format_title**, Title2. Wrong: 1title, my title, title*.'],
            ['Table', ['You want to', 'You do'], ['**run** a macro', 'Tools > Macros > **Run Macro**, choose it, Run'], ['**see** its code', 'Tools > Macros > **Edit Macros**'], ['run it in the editor', 'press **F5**'], ['**sort, rename, delete**', 'Tools > Macros > **Organize Macros**']],
            ['Words', ['IDE', '**Integrated Development Environment**: the editor for macros'], ['BASIC', 'The **language** of the macros']],
            ['Careful', 'If you save a macro under a name that exists, the **old one is replaced**.'],
            ['Check', 'Which name is allowed?', ['1title', 'My_title', 'my title', 'title!'], 1, 'A letter first, and an underscore for the space.']
        ],
        tell: ['How do you name and run a macro?', [
            '**Letter first, no spaces, only _**.',
            '**Tools > Macros > Run Macro**.',
            '**F5** runs it in the **IDE**.',
            'The language is **BASIC**.'
        ]]
    },
    {
        title: 'A macro as a function',
        see: 4,
        read: [
            ['Table', ['', 'Recorded macro', 'Function'], ['**Begins and ends with**', '**Sub** and **End Sub**', '**Function** and **End Function**'], ['**What it does**', 'steps, such as formatting', 'works out a **result** and gives it back'], ['**How you use it**', 'Run Macro', 'in a cell, like SUM: **=TILES(4;3;0.25)**']],
            ['Words', ['Argument', 'A **value** you give to a function, in the brackets'], ['Return', 'To **give back** a result']],
            ['Example', '**=TILES(length; width; tile)**: a room of 4 m by 3 m is 12 m². With tiles of 0.25 m² the function returns **48**.'],
            ['Think', 'Why write your own function if Calc has so many?', 'For sums that only **you** need. You write the formula once, and after that you only use its name.'],
            ['Check', 'What are the values in the brackets called?', ['Modules', 'Libraries', 'Arguments', 'Results'], 2, 'The function works with them.']
        ],
        tell: ['What can a macro function do?', [
            '**Function ... End Function**.',
            'It takes **arguments** and **returns a result**.',
            'You use it in a cell, like **SUM**.',
            'Recorded macros are between **Sub and End Sub**.'
        ]]
    }
]);
