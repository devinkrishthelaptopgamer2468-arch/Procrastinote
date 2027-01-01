// IT (CBSE Class 10, code 402), chapters 4 to 7: LibreOffice Calc. How this is written is explained in learn-data.js.
LearnAdd('it', {
    id: '4',
    notes: [
        { point: 'These tools help you **analyse data**: turn many numbers into an answer you can use.' },
        { table: [['Tool', 'What it does', 'Where'], ['**Consolidate**', 'Combines data from several sheets into one', 'Data > Consolidate'], ['**Subtotals**', 'Groups rows and adds up each group by itself', 'Data > Subtotals'], ['**Scenarios**', 'Saves sets of input values with a name, to compare them', 'Tools > Scenarios'], ['**Multiple Operations**', 'One formula, worked out for a whole list of values', 'Data > Multiple Operations'], ['**Goal Seek**', 'You give the answer, it finds the input', 'Tools > Goal Seek']] },
        { heading: 'Consolidate' },
        { point: 'The sheets need the **same kind of data** and **matching labels**. The function is **Sum** unless you choose another one.' },
        { point: '**Link to source data** keeps the result up to date when a sheet changes.' },
        { heading: 'Subtotals and groups' },
        { point: 'The columns need **labels**. Choose the column to **group by**, the columns to add up, and the function.' },
        { point: 'The **+** and **−** in the margin open and close a group. Data > Group and Outline > Remove Outline takes them away.' },
        { heading: 'What if...?' },
        { point: 'A **scenario** changes values **in the same cells**. One sheet can have **many** scenarios.' },
        { point: '**Multiple Operations** shows the results **in other cells**, using two lists: the inputs and the results.' },
        { point: '**Goal Seek** needs the **formula cell**, the **target value** and the **variable cell**.' },
        { remember: 'What-if goes forwards: input to answer. Goal Seek goes backwards: answer to input.' }
    ],
    cards: [
        ['Consolidate', 'Combines data from several sheets into one'],
        ['Default function in Consolidate', 'Sum'],
        ['Link to source data', 'The combined sheet changes when the original sheets change'],
        ['Subtotals', 'Groups rows and adds up each group'],
        ['Scenario', 'A named set of input values you can switch to'],
        ['Goal Seek', 'Finds the input that gives the answer you want'],
        ['Multiple Operations', 'Works out one formula for a whole list of values'],
        ['Variable cell', 'The cell Goal Seek is allowed to change']
    ],
    questions: [
        ['Three shops send you three sheets of sales. Which tool puts them together?', ['Goal Seek', 'Consolidate', 'Scenarios', 'Subtotals'], 1, 'Consolidate combines several sheets into one.'],
        ['Which function does Consolidate use if you don\'t choose one?', ['Average', 'Count', 'Max', 'Sum'], 3, 'You can change it in the Function list.'],
        ['You know the total you want and need the input. Which tool?', ['Goal Seek', 'Consolidate', 'Subtotals', 'Sort'], 0, 'It works backwards, from the answer to the input.'],
        ['Where is Goal Seek?', ['Data', 'Insert', 'Tools', 'Sheet'], 2, 'Tools > Goal Seek.'],
        ['What do you need before you use Subtotals?', ['A chart', 'A label on every column', 'A macro', 'A second file'], 1, 'The labels are how you choose what to group and add up.'],
        ['How many scenarios can one sheet have?', ['Only one', 'Two', 'None', 'Many'], 3, 'You give each one its own name.'],
        ['What does the + in the margin do after Subtotals?', ['Adds a row', 'Adds numbers', 'Opens a closed group', 'Makes a new sheet'], 2, 'The minus sign closes it again.'],
        ['Which box do you tick so that the combined sheet follows its sources?', ['Link to source data', 'Row labels', 'Column labels', 'Copy results to'], 0, 'Without it, the numbers stay as they were.'],
        ['What does Multiple Operations use?', ['One cell', 'Two lists of cells: inputs and results', 'Two files', 'Only text'], 1, 'One list has the values to try, and the other gets the results.'],
        ['A pupil has marks in 4 subjects and wants an average of 70 over 5. What is the variable cell in Goal Seek?', ['The average', 'The first mark', 'The number 70', 'The empty fifth mark'], 3, 'The formula cell is the average, and 70 is the target.']
    ],
    written: [
        [2, 'What is Goal Seek? Give one example.', ['It finds the **input** that gives a **result you want**.', 'Example: which mark do I need in the last test for an average of 70?']],
        [2, 'What must you check before you consolidate sheets?', ['The **data types** in the sheets must match.', 'The **labels** must match too.']],
        [2, 'How is a scenario different from Multiple Operations?', ['A **scenario** puts other values in the **same cells**.', '**Multiple Operations** lists the results for many values in **other cells**.']],
        [4, 'Write the steps to use Goal Seek.', ['Enter the values, and write the **formula**.', 'Click the formula cell, and choose **Tools > Goal Seek**.', 'Choose the **variable cell**, and type the **target value**.', 'Press **OK**, then **Yes** to put the answer in the cell.']],
        [4, 'Explain any four tools for analysing data in Calc.', ['**Consolidate**: combines several sheets.', '**Subtotals**: groups rows and adds up each group.', '**Scenarios**: named sets of values to compare.', '**Goal Seek**: finds the input for a result. (**Multiple Operations** also counts.)']]
    ],
    lesson: {
        steps: [
            {
                title: 'What if we sell more?',
                say: ['You sell books at a fair. The stall costs ₹2,000. Will you make money? It depends on **how many** you sell and at **what price**.', 'Slide both, and watch the profit work itself out. This is **what-if** thinking.'],
                see: { kind: 'sheet', formula: '=B4*(B1-B2)-B3', slides: [{ id: 'sold', label: 'Books sold', from: 0, to: 100, step: 5, start: 20 }, { id: 'price', label: 'Selling price in ₹', from: 70, to: 150, step: 10, start: 100 }], cells: v => [['Selling price', v.price], ['Cost of one', 60], ['Stall', 2000], ['Books sold', v.sold], ['Profit', v.sold * (v.price - 60) - 2000]], mark: [4, 1], words: v => { const p = v.sold * (v.price - 60) - 2000; return p < 0 ? `You lose ₹${(-p).toLocaleString('en-IN')}. Sell more, or raise the price.` : p === 0 ? 'Exactly zero. Everything you earn pays for the stall.' : `A profit of ₹${p.toLocaleString('en-IN')}.`; } },
                ask: ['You want to save three sets of values with names, and switch between them. Which tool?', ['Consolidate', 'Scenarios', 'Subtotals', 'Sort'], 1, 'Good case, bad case, normal case: each is a...', 'Each scenario keeps its own values for the same cells.']
            },
            {
                title: 'Working backwards',
                say: ['You have 62, 71, 68 and 74. You want an average of 70 over **five** tests. What do you need in the last one?', 'You could guess again and again. Slide until the average is 70. Then meet the tool that does it in one step.'],
                see: { kind: 'sheet', formula: '=AVERAGE(B1:B5)', slides: [{ id: 'm', label: 'Your guess for the fifth test', from: 40, to: 100, step: 1, start: 50 }], cells: v => [['Test 1', 62], ['Test 2', 71], ['Test 3', 68], ['Test 4', 74], ['Test 5', v.m], ['Average', Math.round((275 + v.m) / 5 * 10) / 10]], mark: [5, 1], words: v => (v.m === 75 ? 'That is it: 75. Goal Seek finds this number for you at once.' : v.m < 75 ? 'The average is too low. Guess higher.' : 'More than you need. Guess lower.') },
                ask: ['In Goal Seek, what is the target value here?', ['75', '70', '62', '5'], 1, 'It is the result you want to reach.', '70 is the target, the fifth test is the variable cell, and the average is the formula cell.']
            },
            {
                title: 'Find Goal Seek',
                say: ['Now you know why it is useful. Where is it?', 'Click the formula cell first. Then look in the menus.'],
                see: { kind: 'clicks', app: 'Calc', task: 'Open Goal Seek', path: ['Tools', 'Goal Seek...'], lists: [['Spelling...', 'Goal Seek...', 'Solver...', 'Scenarios...', 'Share Spreadsheet...', 'Macros', 'Options...']], done: 'It asks for three things: the formula cell, the target value and the variable cell.' },
                ask: ['Which other what-if tool is in the same menu?', ['Scenarios', 'Consolidate', 'Subtotals', 'Multiple Operations'], 0, 'Look at the list you just opened.', 'Scenarios is in Tools. The other three are in the Data menu.']
            },
            {
                title: 'Three sheets into one',
                say: ['Every branch of a shop sends its own sheet. You need the total. **Consolidate** adds up the matching rows.', 'Tap the boxes. Why do the labels have to match?'],
                see: { kind: 'flow', begin: 'Tap a box to read about it.', rows: [{ items: [{ name: 'Chennai', formula: 'Pens 40', about: 'The first sheet. Its row is called Pens.' }, { name: 'Madurai', formula: 'Pens 25', about: 'The same label, Pens, so Calc knows these belong together.' }] }, { arrow: 'Data > Consolidate, function Sum', items: [{ name: 'Total', formula: 'Pens 65', about: 'The rows with the same label are added. Tick Link to source data, and this changes when a branch changes.' }] }] },
                ask: ['Madurai changes 25 to 30. When does the total follow by itself?', ['Always', 'When Link to source data is ticked', 'Never', 'When the sheet is green'], 1, 'There is one box for this in Options.', 'The link keeps the combined sheet up to date.']
            },
            {
                title: 'Which tool?',
                say: ['The names are easy to mix up. Think about what you **have** and what you **want**.', 'Put each job in the right basket.'],
                see: { kind: 'sort', groups: ['Goal Seek', 'Consolidate', 'Subtotals'], items: [['Which price gives a profit of 5,000?', 0, 'You know the answer and need the input.'], ['Add up sales from four sheets', 1, 'Several sheets become one.'], ['The total of each class in one list', 2, 'One sheet, added up group by group.'], ['Which mark do I need for 90%?', 0, 'Backwards again.'], ['Average marks for each section', 2, 'Grouped by section.'], ['Put Term 1 and Term 2 together', 1, 'Two sheets, one result.']], done: 'Backwards: Goal Seek. Many sheets: Consolidate. Groups in one sheet: Subtotals.' },
                ask: ['After Subtotals, you see a minus sign in the margin. What does it do?', ['Subtracts', 'Closes that group', 'Deletes the row', 'Removes the formula'], 1, 'The plus sign does the opposite.', 'It hides the details and leaves the total.']
            }
        ],
        recap: ['**Consolidate** combines sheets, and **Subtotals** adds up groups in one sheet.', '**Scenarios** keep named sets of values. **Multiple Operations** tries a whole list.', '**Goal Seek** goes backwards: formula cell, target value, variable cell.']
    }
});

LearnAdd('it', {
    id: '5',
    notes: [
        { point: 'A **macro** is a saved set of steps that you can run again with **one command**. Use it for jobs you repeat the same way.' },
        { point: 'Why? It **saves time**, avoids **typing mistakes**, and every sheet gets the **same look**.' },
        { heading: 'Recording one' },
        { point: 'Recording is **off** at first. Switch it on: **Tools > Options > LibreOffice > Advanced > Enable macro recording**.' },
        { point: 'Then: **Tools > Macros > Record Macro**, do the steps, press **Stop Recording**, type a name and save.' },
        { point: 'If you don\'t give a name, it is called **Main** and goes in the **Standard** library, in **Module1**.' },
        { point: '**Not recorded**: opening windows, switching windows, things in another window, and selecting with the **mouse**. It works in **Calc and Writer** only.' },
        { heading: 'Names' },
        { point: 'A name must **begin with a letter** and have **no spaces** and no special characters. Only the **underscore _** is allowed.' },
        { heading: 'Running and editing' },
        { point: 'Run: **Tools > Macros > Run Macro**. In the editor (the **IDE**), press **F5**.' },
        { point: 'The steps are saved in a language called **BASIC**, between **Sub** and **End Sub**.' },
        { point: 'A macro can work like a **function** too, between **Function** and **End Function**. It takes **values** (arguments) and **returns a result**.' },
        { trap: 'Two macros with the same name? The new one replaces the old one.' }
    ],
    cards: [
        ['Macro', 'A saved set of steps you can run with one command'],
        ['Default name of a macro', 'Main'],
        ['Language of LibreOffice macros', 'BASIC'],
        ['IDE', 'Integrated Development Environment, where you write and edit macros'],
        ['Shortcut to run a macro in the IDE', 'F5'],
        ['Sub and End Sub', 'The first and last line of a macro'],
        ['Function and End Function', 'A macro that takes values and returns a result'],
        ['Argument', 'A value you give to a function']
    ],
    questions: [
        ['What is a macro?', ['A large picture', 'A saved set of steps', 'A kind of chart', 'A second sheet'], 1, 'You run all the steps again with one command.'],
        ['Which menu has the macro commands?', ['Data', 'Sheet', 'Tools', 'Insert'], 2, 'Tools > Macros.'],
        ['Which of these is a valid macro name?', ['Format_title', '1title', 'format title', 'title*'], 0, 'It starts with a letter, and an underscore is allowed.'],
        ['What is a new macro called if you don\'t name it?', ['Macro1', 'Default', 'Untitled', 'Main'], 3, 'It is saved in Module1 of the Standard library.'],
        ['In which language are recorded macros saved?', ['HTML', 'BASIC', 'SQL', 'English'], 1, 'You can see the code with Tools > Macros > Edit Macros.'],
        ['Record Macro is missing from the menu. What do you do?', ['Restart the computer', 'Save the file', 'Switch on macro recording in Tools > Options > Advanced', 'Press F5'], 2, 'It is off when LibreOffice is new.'],
        ['Which of these is NOT recorded?', ['Selecting cells with the mouse', 'Typing a title', 'Making text bold', 'Entering a formula'], 0, 'Select with the keyboard, and it is recorded.'],
        ['Which key runs a macro in the IDE?', ['F3', 'F4', 'F11', 'F5'], 3, 'Or press the Run button.'],
        ['What can a macro function do that a recorded macro doesn\'t?', ['Print', 'Take values and return a result', 'Open Writer', 'Change colours'], 1, 'You use it in a cell, like SUM.'],
        ['Which library must you not change?', ['My Macros', 'Standard', 'LibreOffice Macros', 'Module1'], 2, 'It holds the ready-made macros that came with LibreOffice.']
    ],
    written: [
        [2, 'What is a macro? Name one task where it helps.', ['A **saved set of steps** that runs with one command.', 'For example, typing and formatting the **school name on every sheet**.']],
        [2, 'Write two rules for naming a macro.', ['It must **begin with a letter**.', 'It can\'t have **spaces** or special characters, except the **underscore**.']],
        [2, 'What is an IDE?', ['**Integrated Development Environment**.', 'A text editor where you **write, edit and run** macros.']],
        [4, 'Write the steps to record and save a macro.', ['Choose **Tools > Macros > Record Macro**.', 'Do the **steps** you want to save.', 'Press **Stop Recording**.', 'Choose where to keep it, type a **name**, and press **Save**.']],
        [4, 'Name four actions that the macro recorder does not record.', ['**Opening** windows.', '**Switching** between windows.', 'Work done in **another window**.', '**Selecting with the mouse**. (Changes in the **Options** window also count.)']]
    ],
    lesson: {
        steps: [
            {
                title: 'Teach it once',
                say: ['On every sheet you type the school name, make it bold, blue and size 14, and centre it. Five small steps, again and again.', 'A **macro** watches you do it **once**, and then does it for you. Follow it round.'],
                see: { kind: 'cycle', once: true, centre: 'A macro', button: 'Start recording', start: 'Press the button to record a macro.', items: [{ name: 'Record', about: 'Tools > Macros > Record Macro. Calc starts watching.' }, { name: 'Do it', about: 'type the title and format it, exactly the way you want it every time.' }, { name: 'Stop', about: 'press Stop Recording.' }, { name: 'Name it', about: 'call it Format_title, and save it.' }, { name: 'Run', about: 'on any new sheet, one command does all the steps.' }] },
                ask: ['What does a macro save?', ['A picture of the sheet', 'The steps you did', 'Only the numbers', 'Your password'], 1, 'What did Calc watch?', 'It saves the steps, so it can do them again.']
            },
            {
                title: 'Where is Record Macro?',
                say: ['On a new computer you won\'t find it, because recording is **switched off** at first. You turn it on in the Options: LibreOffice > Advanced.', 'It is on now. Find the command.'],
                see: { kind: 'clicks', app: 'Calc', task: 'Start recording a macro', path: ['Tools', 'Macros', 'Record Macro'], lists: [['Goal Seek...', 'Scenarios...', 'Share Spreadsheet...', 'Macros', 'Options...'], ['Record Macro', 'Run Macro...', 'Edit Macros...', 'Organize Macros']], done: 'A small Stop Recording button appears. Press it when you have finished.' },
                ask: ['Where do you switch recording on?', ['File > Save', 'Tools > Options > LibreOffice > Advanced', 'Data > Sort', 'View > Toolbars'], 1, 'It is a setting, so it is in the Options.', 'Tick Enable macro recording in the Advanced options.']
            },
            {
                title: 'Good name, bad name',
                say: ['Calc is fussy about names. **Start with a letter**. **No spaces**. No special characters except the **underscore**.', 'Which names would it take?'],
                see: { kind: 'sort', groups: ['Works', 'Not allowed'], items: [['Format_title', 0, 'A letter first, and an underscore is fine.'], ['1title', 1, 'It starts with a number.'], ['my title', 1, 'There is a space in it.'], ['Title2', 0, 'A number is fine, as long as it isn\'t first.'], ['title*', 1, 'A star is a special character.'], ['SchoolName', 0, 'Only letters.']], done: 'Letter first, no spaces, and only the underscore.' },
                ask: ['How would you write "daily report" as a macro name?', ['daily report', 'Daily_report', '#daily', '1daily'], 1, 'Something has to take the place of the space.', 'The underscore joins the two words.']
            },
            {
                title: 'Your own function',
                say: ['A macro can also work like SUM: you give it values, and it **returns a result**. Say you have to find out how many tiles cover a floor.', 'Slide the room. The function Tiles does the sum each time.'],
                see: { kind: 'sheet', formula: '=TILES(B1;B2;B3)', slides: [{ id: 'l', label: 'Room length in m', from: 2, to: 10, step: 1, start: 4 }, { id: 'w', label: 'Room width in m', from: 2, to: 8, step: 1, start: 3 }], cells: v => [['Length', v.l], ['Width', v.w], ['One tile, in m²', 0.25], ['Tiles', v.l * v.w / 0.25]], mark: [3, 1], words: v => `${v.l} × ${v.w} = ${v.l * v.w} m², and each tile covers 0.25 m². You need ${v.l * v.w / 0.25} tiles.` },
                ask: ['What are the values you give to a function called?', ['Arguments', 'Modules', 'Libraries', 'Comments'], 0, 'B1, B2 and B3 are inside the brackets.', 'They are the arguments. The function returns the result.']
            }
        ],
        recap: ['A **macro** saves steps, and runs them with one command.', 'Switch recording on first, then **Tools > Macros > Record Macro**.', 'Names: **letter first, no spaces, only _**.', 'The code is **BASIC**, between **Sub** and **End Sub**. A **Function** returns a result.']
    }
});

LearnAdd('it', {
    id: '6',
    notes: [
        { heading: 'Using cells from other sheets' },
        { point: 'Link instead of copying. When the **source changes, the result changes too**, and you can\'t make copying mistakes.' },
        { table: [['Where the cell is', 'How you write it'], ['Another sheet', '**$\'Term 1\'.C4**'], ['Another file', '**\'file:///C:/Users/me/Marks.ods\'#$Result.C4**']] },
        { point: 'The sheet name is in **single quotes**, then a **dot**, then the cell. The path of a file has **three slashes** (///).' },
        { point: 'With the mouse: type **=**, click the other sheet, click the cell, and press Enter.' },
        { heading: 'Adding sheets' },
        { point: 'Press the **+** at the bottom, or **Sheet > Insert Sheet**. **From file** brings a sheet from another file, and **Link** keeps it up to date.' },
        { heading: 'Hyperlinks' },
        { point: '**Insert > Hyperlink** jumps to another sheet, file or website. **Ctrl + click** opens it.' },
        { table: [['Kind', 'What it stores', 'If you move the folder'], ['**Absolute**', 'The **complete** address', 'It **breaks**'], ['**Relative**', 'The way **from where this file is**', 'It still works, if both files move together']] },
        { heading: 'Data from outside' },
        { point: 'A table from a web page: **Sheet > Link to External Data**, and paste the address.' },
        { point: 'A database: register it first in **Tools > Options > LibreOffice Base > Databases**. A Base file ends in **.odb**.' }
    ],
    cards: [
        ['$\'Term 1\'.C4', 'Cell C4 on the sheet called Term 1'],
        ['Absolute hyperlink', 'Stores the complete address of a file'],
        ['Relative hyperlink', 'Stores the way from where the current file is'],
        ['Opening a hyperlink', 'Ctrl + click'],
        ['Link to External Data', 'Brings in a table from a web page'],
        ['Registering a database', 'Telling LibreOffice what the data source is and where to find it'],
        ['Insert Sheet from file, with Link ticked', 'The sheet stays the same as the original']
    ],
    questions: [
        ['Which one means cell G5 on the sheet My Sheet?', ['$My Sheet_G5', '$\'My Sheet\'.G5', 'My Sheet:G5', 'G5.\'My Sheet\''], 1, 'Quotes around the name, then a dot, then the cell.'],
        ['How many slashes come after file: in a path?', ['One', 'Two', 'Four', 'Three'], 3, 'file:/// has three.'],
        ['Why is the sheet name in quotes?', ['It can have spaces', 'It looks better', 'It is a formula', 'It is a number'], 0, 'The quotes show where the name begins and ends.'],
        ['Which link still works when you move the whole folder?', ['Absolute', 'Neither', 'Relative', 'Both always'], 2, 'It only knows the way from one file to the other, and that hasn\'t changed.'],
        ['How do you open a hyperlink in Calc?', ['Double-click', 'Ctrl + click', 'Press F5', 'Right-click twice'], 1, 'A normal click only selects the cell.'],
        ['Where do you bring in a table from a web page?', ['File > Open', 'Tools > Macros', 'Data > Sort', 'Sheet > Link to External Data'], 3, 'It asks for the address, then shows the tables on the page.'],
        ['You link a cell to another sheet, and the other sheet changes. What happens?', ['Your cell changes too', 'Nothing', 'An error', 'The sheet is deleted'], 0, 'That is why linking is better than copying.'],
        ['What is the extension of a LibreOffice Base file?', ['.ods', '.odt', '.odb', '.ott'], 2, 'b for Base. .ods is a spreadsheet.'],
        ['What does ticking Link do when you insert a sheet from a file?', ['Hides the sheet', 'Keeps it the same as the original', 'Makes it smaller', 'Adds a password'], 1, 'The data stays live.'],
        ['What has to happen before Calc can use a Base database?', ['It must be printed', 'It must be empty', 'It must be online', 'It must be registered'], 3, 'Tools > Options > LibreOffice Base > Databases.']
    ],
    written: [
        [2, 'How is a relative hyperlink different from an absolute one?', ['An **absolute** one stores the **complete address**, so it breaks when the file moves.', 'A **relative** one stores the way **from the current file**, so it works when the folder moves.']],
        [2, 'Give two ways to use a cell from another sheet.', ['With the **mouse**: type =, click the sheet, then the cell.', 'With the **keyboard**: type it, such as **$\'Term 1\'.C4**.']],
        [2, 'Why is linking data better than copying it?', ['The result **changes when the source changes**.', 'It saves time and avoids **copying mistakes**.']],
        [4, 'Write the steps to bring a table from a web page into Calc.', ['Click the **cell** where the table should start.', 'Choose **Sheet > Link to External Data**.', 'Paste the **address** of the page, press Enter, and choose the language.', 'Choose the **table** from the list and press **OK**.']],
        [4, 'Write the steps to register a .odb database in LibreOffice.', ['Choose **Tools > Options > LibreOffice Base > Databases**.', 'Press **New**.', 'Press **Browse**, and choose the **database file**.', 'Type a **name** and press **OK**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Don\'t copy, link',
                say: ['Your Term 1 and Term 2 marks are on two sheets. The Result sheet needs the average. You could copy the numbers, but what if a mark changes?', 'Slide the marks in the other sheets, and watch the linked cell.'],
                see: { kind: 'sheet', formula: '=AVERAGE($\'Term 1\'.C4;$\'Term 2\'.C4)', slides: [{ id: 'a', label: 'English in the sheet Term 1', from: 40, to: 100, step: 2, start: 70 }, { id: 'b', label: 'English in the sheet Term 2', from: 40, to: 100, step: 2, start: 84 }], cells: v => [['Sheet: Result', ''], ['Name', 'English'], ['Asha', (v.a + v.b) / 2]], mark: [2, 1], words: v => `${v.a} and ${v.b} give ${(v.a + v.b) / 2}. The result follows the other sheets by itself.` },
                ask: ['The mark is corrected in Term 1. What do you do in Result?', ['Type it again', 'Nothing, it has already changed', 'Delete the sheet', 'Make a new formula'], 1, 'What did the marked cell do while you were sliding?', 'The cell is linked, so it follows by itself.']
            },
            {
                title: 'Read the address',
                say: ['**$\'Term 1\'.C4** looks strange, but it is an address. Read it from left to right.', 'Tap each part.'],
                see: { kind: 'flow', begin: 'Tap a box to read about it.', rows: [{ items: [{ name: '$', formula: 'sheet', about: 'A dollar sign comes first when you point to another sheet.' }, { name: '\'Term 1\'', formula: 'its name', about: 'The name is in single quotes, because it can have a space in it.' }, { name: '.', formula: 'a dot', about: 'The dot comes between the sheet and the cell.' }, { name: 'C4', formula: 'the cell', about: 'Column C, row 4, just like always.' }] }, { arrow: 'in another file, its path comes first', items: [{ name: '\'file:///C:/Marks.ods\'#', formula: 'three slashes', about: 'The path of the file is in quotes, with three slashes, and then a #.' }] }] },
                ask: ['Which one is right?', ['$\'Class 10\'.B2', '$Class 10-B2', '\'Class 10.B2\'', 'B2.$\'Class 10\''], 0, 'Dollar, name in quotes, dot, cell.', 'The quotes hold only the name of the sheet, and the cell comes last.']
            },
            {
                title: 'Will the link break?',
                say: ['An **absolute** link knows the whole address: C:\\Users\\me\\School\\marks.ods. A **relative** link only knows the way from your file, like "in the same folder".', 'You move the whole School folder to a pen drive. What happens to each one?'],
                see: { kind: 'sort', groups: ['Absolute', 'Relative'], items: [['Stores the complete address', 0, 'From the drive letter to the file name.'], ['Breaks when the folder moves', 0, 'The old address isn\'t right any more.'], ['Starts from where this file is', 1, 'It is like giving directions from your own house.'], ['Works after moving both files together', 1, 'The way from one to the other hasn\'t changed.'], ['C:\\Users\\me\\try.ods', 0, 'This is a full path.']], done: 'Absolute: the full address. Relative: the way from here.' },
                ask: ['You share a folder of linked files with your class. Which links should you use?', ['Absolute', 'Relative', 'None', 'Printed ones'], 1, 'Everyone\'s computer has different folders.', 'Relative links still work, because the files stay together.']
            },
            {
                title: 'A table from the web',
                say: ['Need a list of planets or prime ministers? If a web page has it as a **table**, Calc can bring it in, without typing.', 'Find the command. It adds something to your **sheet**.'],
                see: { kind: 'clicks', app: 'Calc', task: 'Bring in a table from a web page', path: ['Sheet', 'Link to External Data...'], lists: [['Insert Rows', 'Insert Columns', 'Insert Sheet...', 'Link to External Data...', 'Rename Sheet...', 'Delete Sheet...']], done: 'Paste the address of the page, choose a table from the list, and press OK.' },
                ask: ['What do you give Calc first?', ['A photo of the table', 'The address of the page', 'A macro', 'A template'], 1, 'How would you find the page yourself?', 'The address (URL). Then Calc lists the tables it found.']
            }
        ],
        recap: ['**$\'Sheet name\'.C4** is a cell on another sheet. Linked cells **follow the source**.', 'In another file, the path comes first, with **three slashes**.', '**Absolute** links know the full address. **Relative** ones survive a move.', '**Sheet > Link to External Data** brings in a web table.']
    }
});

LearnAdd('it', {
    id: '7',
    notes: [
        { heading: 'Sharing a spreadsheet' },
        { point: '**Tools > Share Spreadsheet** lets several people work on the **same file at the same time**. No more five copies of one file.' },
        { point: 'The title bar then shows **(shared)**. Some features are **switched off** while it is shared.' },
        { point: 'If two people change the same cell, the **Resolve Conflicts** window asks whose change to keep. Nobody else can save until that is done.' },
        { heading: 'Recording changes' },
        { point: 'Recording doesn\'t work in a shared file, so **stop sharing first**. Then **Edit > Track Changes > Record**.' },
        { point: 'A changed cell gets a **coloured border**. Point at it to see who changed what, and when.' },
        { point: '**Edit > Track Changes > Manage** is where you **accept or reject** changes.' },
        { heading: 'Comments' },
        { point: '**Insert > Comment** adds a note to a cell. A small **coloured dot** in the corner shows that it is there. Right-click the cell to edit, show, hide or delete it.' },
        { heading: 'Two versions of a file' },
        { table: [['Command', 'What it does'], ['**Merge Document**', 'Puts the changes from a copy into your file'], ['**Compare Document**', 'Shows what is different between two files']] },
        { point: 'Both are in **Edit > Track Changes**, and both let you accept or reject each change.' }
    ],
    cards: [
        ['Shared spreadsheet', 'Several people can work on the same file at the same time'],
        ['(shared) in the title bar', 'Sharing is switched on'],
        ['Conflict', 'Two people changed the same cell'],
        ['Coloured border around a cell', 'That cell was changed while recording'],
        ['Coloured dot in the corner of a cell', 'That cell has a comment'],
        ['Merge Document', 'Puts the changes from another copy into your file'],
        ['Compare Document', 'Shows the differences between two files']
    ],
    questions: [
        ['Which menu has Share Spreadsheet?', ['File', 'Data', 'Tools', 'Sheet'], 2, 'Tools > Share Spreadsheet.'],
        ['How do you know that a file is shared?', ['(shared) is in the title bar', 'It is green', 'It has no cells', 'It opens twice'], 0, 'It comes after the name of the file.'],
        ['Why share one file instead of sending copies?', ['It prints faster', 'Everyone works on the same version', 'It needs no internet', 'It hides mistakes'], 1, 'Nobody has to put five copies together afterwards.'],
        ['You and a friend change the same cell. What happens?', ['The file is deleted', 'Both are added', 'Nothing is saved', 'You choose whose change to keep'], 3, 'The Resolve Conflicts window opens.'],
        ['You want to record changes, but it is greyed out. Why?', ['The file is too big', 'The file is shared', 'There is a chart', 'It is a new file'], 1, 'Stop sharing first, then record.'],
        ['What does a changed cell get while recording?', ['A star', 'A new name', 'A coloured border', 'A macro'], 2, 'Point at it to read who changed it.'],
        ['Where do you accept or reject changes?', ['Edit > Track Changes > Manage', 'File > Save As', 'Insert > Comment', 'View > Zoom'], 0, 'It lists every change, with buttons for both.'],
        ['What does a small coloured dot in a cell mean?', ['An error', 'A formula', 'A link', 'A comment'], 3, 'Right-click the cell to show or edit it.'],
        ['You have two versions and want the changes of both in one file. What do you use?', ['Compare Document', 'Merge Document', 'Goal Seek', 'Consolidate'], 1, 'Compare only shows the differences.'],
        ['What can you do with the format of a comment?', ['Nothing', 'Only delete it', 'Change its font, colours and borders', 'Turn it into a chart'], 2, 'You can format it, just like a cell.']
    ],
    written: [
        [2, 'What is a shared spreadsheet? Give one benefit.', ['**Several people** can open and change the **same file at the same time**.', 'There is no need to **keep track of many copies**.']],
        [2, 'What is a conflict in a shared spreadsheet, and how is it solved?', ['Two people **changed the same cell**.', 'The **Resolve Conflicts** window lets you **choose which change to keep**.']],
        [2, 'How is merging two files different from comparing them?', ['**Merging** puts the changes of both **into one file**.', '**Comparing** shows the **differences** between two files.']],
        [4, 'Write the steps to share a spreadsheet.', ['**Save** the spreadsheet with a name.', 'Choose **Tools > Share Spreadsheet**.', 'Tick **Share this spreadsheet with other users**, and press **OK**.', 'Press **Yes** to save it. **(shared)** appears in the title bar.']],
        [4, 'How can a team record changes and review them afterwards?', ['If the file is shared, **stop sharing** it.', 'Choose **Edit > Track Changes > Record**. Changed cells get a **coloured border**.', 'Add **comments** where something needs explaining.', 'Use **Edit > Track Changes > Manage** to **accept or reject** each change.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Five copies or one?',
                say: ['Your team plans the sports day budget. Everyone gets a copy and changes something. Now you have five files. Which one is right?', '**Sharing** keeps it at one file. Find it in the menus.'],
                see: { kind: 'clicks', app: 'Calc', task: 'Let your team work on the same file', path: ['Tools', 'Share Spreadsheet...'], lists: [['Spelling...', 'Goal Seek...', 'Scenarios...', 'Share Spreadsheet...', 'Protect Sheet...', 'Macros', 'Options...']], done: 'Tick Share this spreadsheet with other users. The title bar now says (shared).' },
                ask: ['What is the biggest gain from sharing?', ['The file is prettier', 'There is only one version', 'It has more rows', 'It opens in Writer'], 1, 'What went wrong with five copies?', 'Everyone works on the same file, so nothing has to be put together afterwards.']
            },
            {
                title: 'Two people, one cell',
                say: ['You type 500 for the medals. At the same time, your friend types 450 in the same cell. Who wins?', 'Follow what Calc does.'],
                see: { kind: 'cycle', once: true, centre: 'A conflict', button: 'Both save', start: 'Press the button to save.', items: [{ name: 'Your friend saves', about: '450 is now in the file.' }, { name: 'You save', about: 'your 500 is different, so Calc stops and asks.' }, { name: 'Resolve', about: 'the Resolve Conflicts window shows both values.' }, { name: 'Choose', about: 'you keep yours or theirs. Until then, nobody else can save.' }] },
                ask: ['You changed B4 and your friend changed C9. Is that a conflict?', ['Yes, always', 'No, they are different cells', 'Only on Mondays', 'Yes, because you both saved'], 1, 'A conflict needs the same cell.', 'Different cells are simply put together. Calc only tells you that the file was updated.']
            },
            {
                title: 'Who changed what?',
                say: ['With recording on, every changed cell gets a **coloured border**, and a comment puts a **dot** in the corner. Recording only works when the file is **not shared**.', 'Here is a sheet after a review. Find the parts.'],
                see: { kind: 'table', head: ['Item', 'Cost', 'Note'], rows: [['Medals', 500, 'was 450'], ['Water', 300, ''], ['Flags', 150, 'too many?']], asks: [['Tap the cost that was changed.', 'cell', [0, 1], 'Yes. In Calc it would have a coloured border, and pointing at it shows who changed 450 to 500.'], ['Tap the question somebody left.', 'cell', [2, 2], 'Right. That is what comments are for.']], done: 'Changes and comments tell the story of the file.' },
                ask: ['Where do you say yes or no to the changes?', ['Insert > Comment', 'Edit > Track Changes > Manage', 'Tools > Options', 'Data > Subtotals'], 1, 'It is in the same menu as Record.', 'Manage lists all changes, with Accept and Reject.']
            },
            {
                title: 'Merge or compare?',
                say: ['Somebody worked on a copy anyway. You have two files again. Calc can help in two ways.', 'Which one does each job?'],
                see: { kind: 'sort', groups: ['Merge', 'Compare'], items: [['Put a friend\'s changes into my file', 0, 'Two files become one.'], ['See what is different', 1, 'You look, before you decide.'], ['End up with one combined file', 0, 'That is what merging means.'], ['Check if somebody touched my numbers', 1, 'Every difference is listed.']], done: 'Merge combines. Compare shows.' },
                ask: ['Where are both commands?', ['Edit > Track Changes', 'File > Templates', 'Sheet > Insert', 'Help'], 0, 'They are about changes.', 'Merge Document and Compare Document are both in Edit > Track Changes.']
            }
        ],
        recap: ['**Tools > Share Spreadsheet**: one file, many people. The title bar says **(shared)**.', 'The same cell changed twice is a **conflict**, and you choose.', 'To record changes, **stop sharing** first. Then accept or reject in **Manage**.', '**Merge** combines two files, and **compare** shows the differences.']
    }
});
