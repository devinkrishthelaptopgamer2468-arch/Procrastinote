// IT (CBSE Class 10, code 402): Linking Spreadsheet Data. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '6', [
    {
        title: "Link, don't copy",
        see: 1,
        read: [
            "The marks are on the sheets Term 1 and Term 2. The Result sheet needs the average. Don't copy the numbers, **link** to them.",
            ['Table', ['Copying', 'Linking'], ['the number stays old', 'it **changes** when the source changes'], ['you can make **mistakes**', 'no typing at all'], ['again for every change', 'only **once**']],
            ['Order', 'Link with the mouse:', 'Click the cell for the result and type **=**', 'Click the **other sheet** at the bottom', 'Click the **cell** you want', 'Press **Enter**'],
            ['Order', 'Add a sheet first:', 'Press the **+** at the bottom, or **Sheet > Insert Sheet**', '**New sheet**, or **From file**', 'From file: tick **Link**, and it stays the same as the original'],
            ['Check', 'The mark is corrected in Term 1. What must you do in Result?', ['Type it again', 'Delete the sheet', 'Nothing', 'Make a new formula'], 2, 'The linked cell follows by itself.']
        ],
        tell: ['Why do we link cells?', [
            'The result **changes with the source**.',
            'No **copying mistakes**.',
            'Mouse: **=**, other sheet, cell, Enter.',
            'New sheet: **+** or Sheet > Insert Sheet.'
        ]]
    },
    {
        title: 'Reading an address',
        see: 2,
        read: [
            ['Table', ['Where the cell is', 'How it is written'], ['same sheet', '**C4**'], ['another sheet', "**$'Term 1'.C4**"], ['another file', "**'file:///C:/Marks.ods'#$'Term 1'.C4**"]],
            ['Order', 'Read it from left to right:', '**$** means: now a sheet comes', "**'Term 1'** is its name, in single quotes", 'a **dot**', '**C4** is the cell'],
            ['Example', "The average of two terms: **=AVERAGE($'Term 1'.C4;$'Term 2'.C4)**"],
            ['Careful', 'A path has **three** slashes after file:, and a **#** comes before the sheet.'],
            ['Think', 'Why the quotes?', 'The name can have a **space** in it. The quotes show where it begins and ends.'],
            ['Check', 'Which one is right?', ["$'Class 10'.B2", "'Class 10.B2'", "B2.$'Class 10'", '$Class 10-B2'], 0, 'Dollar, name in quotes, dot, cell.']
        ],
        tell: ['How do you write the address of a cell on another sheet?', [
            "**$'Sheet name'.C4**.",
            'Name in **single quotes**, then a **dot**.',
            'Another file: **file:///** and a **#**.',
            'You can also **click** instead of typing.'
        ]]
    },
    {
        title: 'Hyperlinks',
        see: 3,
        read: [
            'A **hyperlink** jumps to another sheet, a file or a website. Insert it with **Insert > Hyperlink** (Ctrl + K). Open it with **Ctrl + click**.',
            ['Table', ['', 'Absolute', 'Relative'], ['**Stores**', 'the **whole** address', 'the way **from this file**'], ['**Example**', 'C:\\Users\\me\\marks.ods', 'marks.ods in the same folder'], ['**You move the folder**', 'it **breaks**', 'it **still works**']],
            ['Think', 'You put your project on a pen drive. Which links do you want?', '**Relative** ones. The files stay together, so the way from one to the other is the same.'],
            ['Example', 'To change or remove a link, **right-click** the cell: Edit Hyperlink, Remove Hyperlink.'],
            ['Check', 'How do you open a hyperlink in Calc?', ['Double-click', 'Shift + click', 'F5', 'Ctrl + click'], 3, 'A normal click only selects the cell.']
        ],
        tell: ['What is the difference between absolute and relative links?', [
            '**Insert > Hyperlink**, open with **Ctrl + click**.',
            '**Absolute**: the whole address. Breaks when moved.',
            '**Relative**: the way from this file. Survives a move.',
            '**Right-click** to edit or remove it.'
        ]]
    },
    {
        title: 'Data from outside',
        see: 4,
        read: [
            ['Order', 'A table from a web page:', 'Click the **cell** where it should start', '**Sheet > Link to External Data**', 'Paste the **address** (URL) of the page and press Enter', 'Choose the **table** from the list, and press OK'],
            ['Think', 'What if the page changes?', 'You can tick **Update every** and give a time, and Calc reads the table again.'],
            ['Order', 'A database (.odb) must be registered first:', '**Tools > Options > LibreOffice Base > Databases**', 'Press **New**, then **Browse**, and choose the file', 'Give it a **name** and press OK', 'Now open it in Calc with **View > Data Sources**'],
            ['Words', ['Register', 'To tell LibreOffice what the data source is and **where** to find it'], ['Data source', 'A database or file the **data comes from**']],
            ['Check', 'What must happen before Calc can use a Base database?', ['It must be printed', 'It must be registered', 'It must be empty', 'It must be online'], 1, 'Then LibreOffice knows where it is.']
        ],
        tell: ['How do you bring in data from outside?', [
            'Web table: **Sheet > Link to External Data**.',
            'Paste the **URL**, choose the table.',
            'Database: **register** it first.',
            '**Tools > Options > LibreOffice Base > Databases**.'
        ]]
    }
]);
