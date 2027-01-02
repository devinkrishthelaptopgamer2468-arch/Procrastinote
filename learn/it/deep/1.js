// IT (CBSE Class 10, code 402): Introduction to Styles. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '1', [
    {
        title: 'What is a style?',
        see: 1,
        read: [
            'A **style** is a set of formatting with a **name**, such as Heading 1. It can hold the font, size, colour, spacing and much more. You give it to some text in **one go**.',
            ['Think', 'Your report has 40 headings, and you want them all blue. Must you change 40 headings?', 'No. Change the **style** once. Every heading that uses it turns blue by itself.'],
            ['List', 'Why use styles?', 'They **save time**', 'The whole document looks the same: it is **consistent**', 'Change the style, and it changes **everywhere**', 'Headings with a heading style also work like **bookmarks**: you can jump to them, and Writer can build a table of contents from them'],
            ['Words', ['Formatting', 'How text or a page **looks**'], ['Consistent', 'The **same** all the way through']],
            ['Check', 'You change the style Heading 1. What happens to the headings that use it?', ['Nothing', 'Only the first one changes', 'They all change', 'They are deleted'], 2, 'That is the whole point of a style.']
        ],
        tell: ['What is a style, and why do we use it?', [
            'A **style** is formatting saved with a **name**.',
            'It **saves time** and keeps a document **consistent**.',
            'Change the style, and it changes **everywhere**.',
            'Headings with a style work like **bookmarks**.'
        ]]
    },
    {
        title: 'Six kinds of styles',
        see: 2,
        read: [
            ['Table', ['Style', 'What it formats'], ['**Page**', 'the sheet: margins, size, header, footer, page background'], ['**Paragraph**', 'a whole paragraph: alignment, spacing, tabs, borders'], ['**Character**', 'only the letters or words you select'], ['**Frame**', 'frames that hold text or pictures'], ['**List**', 'numbers and bullets'], ['**Table**', 'the look of a table']],
            ['Example', 'One red word in a sentence: **character** style. A centred title: **paragraph** style. Wider margins: **page** style.'],
            ['Think', 'Why not use a paragraph style for one red word?', 'It would turn the **whole paragraph** red.'],
            ['Check', 'Margins and the page background belong to which style?', ['Page', 'Character', 'List', 'Frame'], 0, 'Everything about the sheet itself is in the page style.']
        ],
        tell: ['Which six kinds of styles are there?', [
            '**Page**: margins, header, footer.',
            '**Paragraph**: alignment, spacing.',
            '**Character**: selected letters.',
            '**Frame, list, table**: the other three.'
        ]]
    },
    {
        title: 'Using a style',
        see: 3,
        read: [
            ['Table', ['Way', 'How'], ['**Styles pane** (sidebar)', 'press **F11**, or Styles > Manage Styles. Double-click the style'], ['**Styles menu**', 'the most used styles are listed there'], ['**Drop-down list**', 'on the Formatting toolbar, good for paragraph styles']],
            '**Fill Format** (the paint can at the top of the pane) is for places that are **far apart**. Choose a style, click the can, and then click every place that should get it. **Esc** stops it.',
            ['Careful', 'For a paragraph style, just put the cursor **in** the paragraph. For a character style, you must **select** the letters first.'],
            ['Check', 'Which key opens the Styles pane?', ['F1', 'F5', 'F7', 'F11'], 3, 'Press it again to close the pane.']
        ],
        tell: ['How do you use a style?', [
            '**F11** opens the Styles pane.',
            'You can also use the **Styles menu** or the **drop-down list**.',
            '**Fill Format** puts one style on many places. **Esc** stops it.',
            'Character style: **select** first.'
        ]]
    },
    {
        title: 'Your own styles',
        see: 4,
        read: [
            ['Order', 'A new style from your own example:', '**Format** some text the way you like it', '**Select** it', 'In the Styles pane, choose **New Style from Selection**', 'Type a **name** and press OK'],
            ['Table', ['You want to', 'You do'], ['make a style quickly', '**drag and drop** the formatted text into the Styles pane'], ['change a style', 'right-click it and choose **Modify**'], ['make the style copy your text', 'format the text, then **Update Selected Style**']],
            ['Careful', "Drag and drop doesn't work for a **page** style. You can drag text, but not a whole sheet."],
            ['Check', 'You made one heading green by hand and want the style to match. What do you choose?', ['Load Styles', 'Update Selected Style', 'Fill Format', 'New Page'], 1, 'The style takes the look from your text.']
        ],
        tell: ['How do you make or change a style?', [
            '**Format, select, New Style from Selection, name**.',
            '**Drag and drop** works too, but not for page styles.',
            '**Modify** changes a style.',
            '**Update Selected Style** copies the look of your text.'
        ]]
    },
    {
        title: 'Styles from another file',
        see: 5,
        read: [
            'You made a great report last year. **Load Styles** brings its styles into your new document. They can come from another **document** or from a **template**.',
            ['Order', 'How to do it:', 'Open the Styles pane with **F11**', 'Choose **Load Styles** from the button at the top', 'Tick the **kinds** you want, such as Text or Pages', 'Tick **Overwrite** if the new ones should win', 'Press **From File**, choose the document, and open it'],
            ['Think', 'Both files have a Heading 1. Which one do you get?', 'With **Overwrite**, the loaded one. Without it, **yours** stays.'],
            ['Check', 'What does Overwrite do?', ['It replaces styles that have the same name', 'It deletes the document', 'It makes a backup', 'It loads only page styles'], 0, 'Without it, your own style is kept.']
        ],
        tell: ['How do you borrow styles from another file?', [
            '**Load Styles** copies styles from a document or template.',
            'Tick the **kinds** you want.',
            '**Overwrite**: the loaded style wins.',
            '**From File** chooses the document.'
        ]]
    }
]);
