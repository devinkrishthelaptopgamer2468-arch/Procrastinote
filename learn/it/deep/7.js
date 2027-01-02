// IT (CBSE Class 10, code 402): Share and Review a Spreadsheet. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '7', [
    {
        title: 'One file, many people',
        see: 1,
        read: [
            'Everyone gets a copy and changes something. Now there are five files, and which one is right? **Sharing** lets a team work in the **same file at the same time**.',
            ['Order', 'How to share:', '**Save** the spreadsheet', '**Tools > Share Spreadsheet**', 'Tick **Share this spreadsheet with other users**', 'Press OK, then **Yes** to save it', 'The title bar now says **(shared)**'],
            ['Careful', 'Some features are **switched off** in a shared file, such as recording changes, and merging cells.'],
            ['Check', 'How do you see that a file is shared?', ['(shared) is in the title bar', 'It is green', 'It opens twice', 'It has no cells'], 0, 'It stands after the name of the file.']
        ],
        tell: ['How do you share a spreadsheet?', [
            'A team works in the **same file**.',
            '**Tools > Share Spreadsheet**.',
            '**(shared)** in the title bar.',
            'Some features are **off** while it is shared.'
        ]]
    },
    {
        title: 'Two people, one cell',
        see: 2,
        read: [
            ['Table', ['What changed', 'What Calc does when you save'], ['you changed B4, your friend C9', 'puts both together. A message says that the sheet was **updated**'], ['you **both** changed B4', 'a **conflict**. The **Resolve Conflicts** window opens']],
            ['Table', ['Button', 'What it does'], ['**Keep Mine**', 'your value stays'], ['**Keep Other**', "your friend's value stays"], ['**Keep All Mine, Keep All Others**', 'the same for all conflicts']],
            ['Careful', 'Until you have decided, **nobody else can save**. So decide quickly.'],
            ['Check', 'When is there a conflict?', ['Two people open the file', 'Somebody adds a sheet', 'The file is big', 'The same cell was changed twice'], 3, 'Different cells are no problem.']
        ],
        tell: ['What is a conflict?', [
            'Two people changed the **same cell**.',
            '**Resolve Conflicts**: Keep Mine or Keep Other.',
            "Nobody can save until it's **decided**.",
            'Different cells are simply **put together**.'
        ]]
    },
    {
        title: 'Record and comment',
        see: 3,
        read: [
            ['Order', 'See who changed what:', "**Stop sharing** first. Recording doesn't work in a shared file", '**Edit > Track Changes > Record**', 'A changed cell gets a **coloured border**. Point at it to see who, what and when', '**Edit > Track Changes > Manage**: **accept** or **reject**'],
            ['Table', ['Comment', 'How'], ['add', '**Insert > Comment** (Ctrl + Alt + C)'], ['find', 'a small **coloured dot** in the corner of the cell'], ['change', 'right-click: edit, show, hide, delete'], ['format', 'you can change its font, colours and borders, just like a cell']],
            ['Think', 'Change or comment: what is the difference?', 'A **change** is a new value. A **comment** is only a note, for example: is this price right?'],
            ['Check', "Record is grey, and you can't click it. Why?", ['The file is new', 'The file is shared', 'There is a chart', 'The file is empty'], 1, 'Stop sharing first.']
        ],
        tell: ['How do you review a spreadsheet?', [
            'Stop sharing, then **Record**.',
            'Changed cells get a **coloured border**.',
            '**Manage**: accept or reject.',
            '**Comments** show as a dot in the corner.'
        ]]
    },
    {
        title: 'Merge and compare',
        see: 4,
        read: [
            ['Table', ['', 'Merge Document', 'Compare Document'], ['**What it does**', 'puts the changes of a copy **into your file**', '**shows** what is different'], ['**When**', 'two people worked on copies, and both did good work', 'you want to know what somebody changed'], ['**Where**', 'Edit > Track Changes', 'Edit > Track Changes']],
            ['Order', 'Merge a copy:', 'Open your **original** file', '**Edit > Track Changes > Merge Document**', 'Choose the **copy**', '**Accept or reject** each change'],
            ['Careful', 'For merging, the copies must have been made with **recording on**. Otherwise use Compare.'],
            ['Check', 'You want the changes of two people in one file. Which command?', ['Compare Document', 'Goal Seek', 'Merge Document', 'Share Spreadsheet'], 2, 'Compare only shows the differences.']
        ],
        tell: ['How is merging different from comparing?', [
            '**Merge**: changes go **into one file**.',
            '**Compare**: you **see** the differences.',
            'Both in **Edit > Track Changes**.',
            'Both let you **accept or reject**.'
        ]]
    }
]);
