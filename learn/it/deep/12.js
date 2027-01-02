// IT (CBSE Class 10, code 402): Forms and Reports. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '12', [
    {
        title: 'In with a form, out with a report',
        see: 1,
        read: [
            ['Table', ['', 'Form', 'Report'], ['**For**', '**entering** and changing data', '**showing** and printing data'], ['**Looks like**', 'boxes with labels, one record at a time', 'a neat page with a title'], ['**Made from**', 'a table', 'a **table or a query**']],
            ['Think', 'You type a new member into a form. Where is it saved?', 'In the **table**. The form is only the front.'],
            ['Words', ['Field control', 'A part of the form: a **label** and a **text box**'], ['Label', 'The text that says **what to type**'], ['Subform', 'A form **inside** a form']],
            ['Example', '**Form**: your grandmother adds a club member. **Report**: she prints the list for the meeting.'],
            ['Check', 'Which one is for printing?', ['A report', 'A form', 'A key', 'A field'], 0, 'Forms bring data in, reports send it out.']
        ],
        tell: ['What is the difference between a form and a report?', [
            '**Form**: data goes in.',
            '**Report**: data goes out.',
            'Data is always in the **table**.',
            'A field control has a **label** and a **text box**.'
        ]]
    },
    {
        title: 'Make a form',
        see: 2,
        read: [
            ['Order', 'With the wizard:', 'Forms > **Use Wizard to Create Form**', 'Choose the **table**, and move the fields over (**>** one, **>>** all)', "A **subform**? Skip it if you don't need it", 'Choose the **layout**: labels left, labels on top, or like a table', 'Entry of new data only, or all data?', 'Choose the **style**: background and border', 'Give it a **name** and press **Finish**'],
            ['Table', ['Layout', 'How it looks'], ['**Columnar**, labels left', 'label beside the box'], ['**Columnar**, labels on top', 'label above the box'], ['**Data sheet**', 'like a table']],
            ['Think', 'What is the other way?', '**Create Form in Design View**: you place every control yourself.'],
            ['Check', 'What does >> do?', ['Goes to the end', 'Closes the wizard', 'Deletes the fields', 'Moves all fields to the form'], 3, 'One arrow moves one field.']
        ],
        tell: ['How do you make a form?', [
            '**Wizard** or **Design View**.',
            '**>** one field, **>>** all fields.',
            'Layout, style, **name**, Finish.',
            '**Subform**: a form inside a form.'
        ]]
    },
    {
        title: 'Make it better',
        see: 3,
        read: [
            'In design mode you can change every control. **Right-click > Control Properties**.',
            ['Table', ['You want', 'You do'], ['only the label, or only the box', '**Ctrl + click** it'], ['a clearer label', 'Control Properties > **Label**'], ['a **tool tip**', 'Control Properties > **Help Text**'], ['a calendar to pick the date', 'date field > **DropDown: Yes**'], ['a background colour', 'right-click the form > **Page Style** > Area'], ['to switch between design and use', 'the **Design Mode** button']],
            ['Table', ['Records toolbar', 'What it does'], ['arrows', 'first, previous, next, last record'], ['**plus**', 'new record'], ['**disk**', 'save the record'], ['**cross**', 'delete the record']],
            ['Words', ['Tool tip', 'A small **message** when you point at something']],
            ['Check', 'Which property adds a tool tip?', ['Label', 'Help Text', 'DropDown', 'Font'], 1, 'It helps the person who types.']
        ],
        tell: ['How can you improve a form?', [
            '**Right-click > Control Properties**.',
            '**Help Text**: tool tip. **DropDown**: calendar.',
            '**Ctrl + click** selects only the label or box.',
            'The **Records toolbar** adds, saves, deletes.'
        ]]
    },
    {
        title: 'Make a report',
        see: 4,
        read: [
            ['Order', 'With the wizard:', 'Reports > **Use Wizard to Create Report**', 'Choose the **table or query** and the **fields**', 'Change the **labels** if you like', '**Grouping**, for example by category', '**Sorting**, up to four fields', '**Layout**: landscape or portrait', 'Title, and **dynamic or static**. Finish'],
            ['Table', ['Type', 'The data changes tomorrow'], ['**Dynamic** (default)', 'the report changes **too**'], ['**Static**', 'it **stays** as it was, like a photo']],
            ['Careful', 'Do you need fields from **several tables**? Make a **query** first, and build the report from it.'],
            ['Example', 'Later you can add a title, the **date and time**, page numbers or a picture. Right-click the report > **Edit**.'],
            ['Check', 'Your report should always show the newest data. Which type?', ['Dynamic', 'Portrait', 'Static', 'Grouped'], 0, 'It reads the table again each time.']
        ],
        tell: ['How do you make a report?', [
            'From a **table or query**, with the wizard.',
            '**Fields, labels, grouping, sorting, layout, title**.',
            "**Dynamic** changes with the data, **static** doesn't.",
            'Several tables: make a **query** first.'
        ]]
    }
]);
