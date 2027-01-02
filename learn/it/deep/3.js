// IT (CBSE Class 10, code 402): Advanced Features of Writer. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '3', [
    {
        title: 'A table of contents',
        see: 1,
        read: [
            'A **table of contents** (ToC) lists the headings of a document with their **page numbers**. Writer builds it for you from the **heading styles**. There are ten levels, **Heading 1 to Heading 10**.',
            ['Order', 'How to insert it:', 'Give every heading a **heading style**', 'Put the cursor where the contents should go', '**Insert > Table of Contents and Index > Table of Contents, Index or Bibliography**', 'Type a **title** on the **Type** tab', 'Press **OK**'],
            ['Table', ['Tab', 'What you set'], ['**Type**', 'title, number of levels, protection against typing'], ['**Entries**', 'how each line is built: text, dots, page number'], ['**Styles**', 'the style for each level'], ['**Columns**', 'how many columns'], ['**Background**', 'a colour or a picture behind it']],
            ['Careful', "No heading styles, no contents. **Big bold text** isn't a heading for Writer."],
            ['Check', 'What does Writer use to build the contents?', ['Bold words', 'Comments', 'Page styles', 'Heading styles'], 3, 'It collects everything with a heading style.']
        ],
        tell: ['How do you add a table of contents?', [
            'It lists headings and **page numbers**.',
            'It needs **heading styles** (10 levels).',
            '**Insert > Table of Contents and Index**.',
            'Five tabs: **Type, Entries, Styles, Columns, Background**.'
        ]]
    },
    {
        title: 'Keep it up to date',
        see: 2,
        read: [
            'The contents are like a **photo** of your document. If you write more, the photo is old. Writer does **not** change it by itself.',
            ['Table', ['Right-click it and choose', 'What happens'], ['**Update Index**', 'new headings and page numbers appear'], ['**Edit Index**', 'the window opens again, for example for a background colour'], ['**Delete Index**', 'the contents are removed']],
            ['Think', 'How do you jump to a chapter?', 'Hold **Ctrl** and click its line. The entries are **links**.'],
            ['Think', "Why can't you type in it?", 'It is **protected against manual changes**. You can untick that, but the next update throws your typing away.'],
            ['Check', 'You added two chapters. What do you choose?', ['Edit Index', 'Update Index', 'Insert again', 'Delete Index'], 1, 'It is faster than making a new one.']
        ],
        tell: ['How do you keep the contents right?', [
            "It doesn't **update itself**.",
            'Right-click: **Update, Edit or Delete Index**.',
            '**Ctrl + click** jumps to the heading.',
            'It is **protected** against typing.'
        ]]
    },
    {
        title: 'Templates',
        see: 3,
        read: [
            'A **template** is a ready-made layout: text, styles, pictures, headers and footers. Every document made from it **looks the same**, and you save time. A template ends in **.ott**, a document in **.odt**.',
            ['Table', ['You want to', 'You do'], ['**save** your own', 'File > Templates > **Save as Template**, name, category'], ['**use** one', 'File > New > Templates, or **Ctrl + Shift + N**, then open it'], ['**import** a downloaded one', 'Templates window > **Import**'], ['**export** one to share it', 'Templates window > **Export**, choose a folder'], ['**change** one', 'right-click > **Edit**, then save it'], ['start **every** new document from it', 'right-click > **Set as Default**']],
            ['Careful', '**Import** brings a file into the list. **Export** takes it out to a folder.'],
            ['Example', 'More templates are free on the **LibreOffice website**. A school can keep its letter with logo and address as a template.'],
            ['Check', 'What is the extension of a Writer template?', ['.ott', '.ods', '.odb', '.odt'], 0, 'The last t stands for template.']
        ],
        tell: ['What is a template, and how do you use it?', [
            'A **ready-made layout** for new documents.',
            '**.ott** template, **.odt** document.',
            '**Ctrl + Shift + N** opens the list.',
            '**Import** in, **export** out, **Set as Default** for always.'
        ]]
    },
    {
        title: 'Track Changes',
        see: 4,
        read: [
            'Several people check your work. With **Track Changes** on, every edit is marked, and you decide at the end.',
            ['Table', ['What you see', 'What it means'], ['text in **another colour**', 'it was **added**'], ['text with a **line through it**', 'it was **deleted**'], ['a line in the **margin**', 'something changed in this line']],
            ['Order', 'From start to finish:', '**Edit > Track Changes > Record** (Ctrl + Shift + C)', 'Send the file. Your friends edit it', 'Look at each change', '**Accept** it, or **reject** it. You can also do all at once with **Manage**'],
            ['Think', 'How do you stop others from switching it off?', '**Protect** it with a **password**.'],
            ['Check', 'Who decides if a change stays?', ['Nobody', 'The last reader', 'The printer', 'The author, by accepting or rejecting it'], 3, 'Accept makes it final. Reject brings the old text back.']
        ],
        tell: ['How does Track Changes work?', [
            '**Ctrl + Shift + C** starts recording.',
            'Added text: **another colour**. Deleted text: **struck through**.',
            'The author **accepts or rejects**.',
            '**Protect** it with a password.'
        ]]
    },
    {
        title: 'Comments and comparing',
        see: 5,
        read: [
            ['Table', ['Tool', 'What it is for'], ['**Comment**', "a **note** beside the text. It doesn't change the text"], ['**Compare Document**', 'shows what is **different** between two versions'], ['**Track Changes toolbar**', 'View > Toolbars > Track Changes: all the buttons in one row']],
            ['Order', 'Somebody forgot to record the changes? Compare:', 'Open the **edited** document', '**Edit > Track Changes > Compare Document**', 'Choose the **original** file', 'Accept or reject the differences'],
            ['Example', 'Add a comment with **Insert > Comment** or **Ctrl + Alt + C**. You can reply to it, mark it as resolved, or delete it.'],
            ['Check', 'Which command shows the differences between two versions?', ['Record', 'Compare Document', 'Protect', 'Update Index'], 1, 'You can still accept or reject each one.']
        ],
        tell: ['How do comments and comparing help?', [
            '**Comments** are notes beside the text.',
            '**Compare Document** shows the differences.',
            'The **toolbar** has everything in one row.',
            'Differences can be **accepted or rejected**.'
        ]]
    }
]);
