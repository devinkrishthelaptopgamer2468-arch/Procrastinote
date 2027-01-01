// IT (CBSE Class 10, code 402), chapters 1 to 3: LibreOffice Writer. How this is written is explained in learn-data.js.
LearnAdd('it', {
    id: '1',
    notes: [
        { point: 'A **style** is a saved set of formatting with a name, such as Heading 1. You apply it in one go, so the whole document looks the same.' },
        { point: 'Why use one? It **saves time**, keeps everything **consistent**, and when you change the style, **every place that uses it changes too**.' },
        { heading: 'Six kinds of styles in Writer' },
        { table: [['Style', 'What it formats'], ['**Page**', 'Margins, size, header and footer, page background'], ['**Paragraph**', 'A whole paragraph: alignment, spacing, tabs, borders'], ['**Character**', 'Only the letters or words you select'], ['**Frame**', 'Frames that hold text or pictures'], ['**List**', 'Numbers and bullets'], ['**Table**', 'The look of a table']] },
        { heading: 'Using styles' },
        { point: 'Open the Styles pane with **F11**, or Styles > Manage Styles.' },
        { point: '**Fill Format** (the paint can) puts one style on many places, one after another. Press **Esc** to stop.' },
        { heading: 'Making and changing styles' },
        { point: 'New style: **New Style from Selection**, or **drag and drop** the formatted text into the Styles pane.' },
        { point: 'Change a style: right-click it and choose **Modify**, or format some text and choose **Update Selected Style**.' },
        { point: '**Load Styles** copies styles from another document or a template. Tick **Overwrite** to replace styles with the same name.' },
        { trap: 'You can\'t make a **page style** by dragging and dropping. It works for text, not for a whole page.' }
    ],
    cards: [
        ['Style', 'A named set of formatting you can apply in one go'],
        ['Shortcut for the Styles pane', 'F11'],
        ['Fill Format', 'Puts the chosen style on many places, one after another'],
        ['Character style', 'Formats only the letters or words you select'],
        ['Page style', 'Margins, size, header, footer and page background'],
        ['Update Selected Style', 'Changes the style to match the text you formatted'],
        ['Load Styles', 'Copies styles from a template or another document'],
        ['Six style categories', 'Page, paragraph, character, frame, list, table']
    ],
    questions: [
        ['Which key opens the Styles pane in Writer?', ['F5', 'F7', 'F11', 'F12'], 2, 'F11 opens and closes it. F7 is the spelling check, and F5 is the Navigator.'],
        ['You want to change the look of one word in the middle of a sentence. Which style fits?', ['Character', 'Paragraph', 'Page', 'Frame'], 0, 'A paragraph style would change the whole paragraph.'],
        ['Margins and the page background belong to which style?', ['Table', 'Page', 'List', 'Character'], 1, 'Everything about the sheet itself is in the page style.'],
        ['Which tool puts the same style on many places one after another?', ['Load Styles', 'Update Selected Style', 'Find and Replace', 'Fill Format'], 3, 'The pointer becomes a paint can, and every place you click takes the style.'],
        ['You change the Heading 1 style. What happens to the headings that use it?', ['Nothing', 'They all change', 'Only the first one changes', 'They are deleted'], 1, 'That is the whole point of styles: change it once, and it changes everywhere.'],
        ['Which of these is NOT a style category in Writer?', ['Frame', 'List', 'Formula', 'Paragraph'], 2, 'The six are page, paragraph, character, frame, list and table.'],
        ['Which style can\'t be made by dragging and dropping?', ['Character', 'Paragraph', 'List', 'Page'], 3, 'You can drag text into the pane, but not a whole page.'],
        ['What does Overwrite do while you load styles?', ['Replaces styles that have the same name', 'Deletes the document', 'Loads only page styles', 'Makes a backup'], 0, 'Without it, your own style with that name is kept.'],
        ['You made one heading blue by hand and want the style to match it. Which command?', ['New Style from Selection', 'Load Styles', 'Update Selected Style', 'Fill Format'], 2, 'It takes the formatting from the text and puts it in the style.'],
        ['How do you stop Fill Format?', ['Press Esc', 'Press F11', 'Save the file', 'Press Delete'], 0, 'Esc, or clicking the paint can again, gives you the normal pointer back.']
    ],
    written: [
        [2, 'What is a style? Give one advantage of using styles.', ['A **named set of formatting** that you apply in one go.', 'It keeps the document **consistent**, or: change it once and it **changes everywhere**.']],
        [2, 'How is a paragraph style different from a character style?', ['A **paragraph style** formats the **whole paragraph**, such as its alignment and spacing.', 'A **character style** formats only the **letters or words you select**.']],
        [2, 'What is Fill Format used for?', ['It applies **one style to many places**, one after another.', 'Choose the style, press the **paint can**, and click each place. **Esc** stops it.']],
        [4, 'Name any four style categories in Writer, and say what each one formats.', ['**Page**: margins, header, footer and background.', '**Paragraph**: alignment, spacing and borders of a paragraph.', '**Character**: selected letters or words.', '**List**: numbers and bullets. (**Frame** and **table** also count.)']],
        [4, 'Write the steps to make a new style from some text you have formatted.', ['**Format** the text the way you want, and **select** it.', 'Open the Styles pane (**F11**).', 'Choose **New Style from Selection** from the button at the top.', 'Type a **name** for the style and press **OK**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Forty headings, one change',
                say: ['Imagine a project with 40 headings. Your teacher says: make them all blue. Would you format 40 headings by hand?', 'Try it by hand first. Then change the **style** and watch the difference.'],
                see: { kind: 'page', mode: 'styles' },
                ask: ['Why did all the headings change together?', ['They are in one table', 'They all use the same style', 'They were selected one by one', 'The page was reloaded'], 1, 'What do the three headings share?', 'They share a style. Change the style, and everything that uses it follows.']
            },
            {
                title: 'Six kinds of styles',
                say: ['A style can be about a word, a paragraph, or the whole sheet of paper. Writer has **six kinds**: page, paragraph, character, frame, list and table.', 'Which kind would you use for each of these jobs?'],
                see: { kind: 'sort', groups: ['Page', 'Paragraph', 'Character'], items: [['Wider margins', 0, 'Margins belong to the sheet.'], ['One red word', 2, 'Only the letters you select.'], ['Centre a title', 1, 'Alignment works on a whole paragraph.'], ['A header on top', 0, 'Headers and footers are part of the page.'], ['Space after each paragraph', 1, 'Spacing is a paragraph setting.'], ['Bold for key terms', 2, 'It is for a few words at a time.']], done: 'Sorted. The sheet, the paragraph, the letters.' },
                ask: ['You want numbers and bullets to look the same everywhere. Which style?', ['Frame', 'List', 'Table', 'Page'], 1, 'Numbers and bullets make a...', 'List styles hold the look of numbers and bullets.']
            },
            {
                title: 'Open the Styles pane',
                say: ['All styles live in the **Styles pane** on the right. The quick way in is **F11**.', 'The slow way is through the menus. Find it once, so you know where it is.'],
                see: { kind: 'clicks', app: 'Writer', task: 'Open the Styles pane', path: ['Styles', 'Manage Styles'], lists: [['Default Paragraph Style', 'Title', 'Heading 1', 'Edit Style...', 'Update Selected Style', 'Manage Styles']], done: 'That opens the Styles pane. F11 does the same with one key.' },
                ask: ['Which key does the same thing?', ['F1', 'F5', 'F11', 'Ctrl + S'], 2, 'It was in the first paragraph.', 'F11 opens the pane, and pressing it again closes it.']
            },
            {
                title: 'Your own style',
                say: ['Writer\'s styles are a start, but you can make your own. The idea is simple: **show Writer an example**, then give it a name.', 'Follow it round once.'],
                see: { kind: 'cycle', once: true, centre: 'New style', button: 'Make one', start: 'Press the button to make a style.', items: [{ name: 'Format', about: 'make some text look exactly how you want.' }, { name: 'Select', about: 'select that text, so Writer knows which example you mean.' }, { name: 'New style', about: 'in the Styles pane, choose New Style from Selection.' }, { name: 'Name it', about: 'type a name, such as My heading, and press OK.' }] },
                ask: ['You changed one heading by hand and like it. How do you give every heading that look?', ['Update Selected Style', 'Print the page', 'Delete the style', 'Insert a table'], 0, 'You want the style to copy your example.', 'Update Selected Style puts the new look into the style, and every heading follows.']
            },
            {
                title: 'Borrow styles from another file',
                say: ['You made a great report last year. Do you have to make all its styles again? No. **Load Styles** copies them from another document or a template.', 'If both files have a style with the same name, **Overwrite** decides which one wins.'],
                see: { kind: 'flow', start: 'Tap a box to read about it.', rows: [{ items: [{ name: 'Last year\'s report', formula: 'good styles', about: 'The file you take the styles from. It can also be a template.' }] }, { arrow: 'Load Styles', items: [{ name: 'Overwrite on', formula: 'theirs wins', about: 'Styles with the same name are replaced by the loaded ones.' }, { name: 'Overwrite off', formula: 'yours stays', about: 'You only get the styles you didn\'t have yet.' }] }] },
                ask: ['Both files have a Heading 1, and you want the one from last year. What do you tick?', ['Page', 'Overwrite', 'Frame', 'Text only'], 1, 'The old one has to be replaced.', 'Overwrite replaces your Heading 1 with the one you load.']
            }
        ],
        recap: ['A style is **formatting with a name**. Change it once, and it changes everywhere.', 'Six kinds: **page, paragraph, character, frame, list, table**.', '**F11** opens the pane, and **Fill Format** paints a style on many places.', '**New Style from Selection** makes one, **Update Selected Style** changes one, **Load Styles** copies them.']
    }
});

LearnAdd('it', {
    id: '2',
    notes: [
        { point: 'A **digital image** is a picture stored as tiny dots called **pixels**. Common file types: **JPEG, PNG, GIF, BMP**.' },
        { heading: 'Putting a picture in' },
        { point: '**Insert > Image**, **drag and drop** the file, or **copy and paste** it.' },
        { table: [['Way', 'What is saved', 'Good to know'], ['**Embed**', 'A **copy** of the picture is inside the document', 'The file gets bigger, but the picture always goes along'], ['**Link**', 'Only the **address** of the picture is saved', 'The file stays small, but the picture goes missing if it is moved']] },
        { heading: 'Changing a picture (Image toolbar)' },
        { point: '**Resize** changes its size. Pull a **corner handle** to keep its shape.' },
        { point: '**Crop** cuts off the parts you don\'t want. The rest stays the same size.' },
        { point: 'You can also **rotate**, **flip**, add a **filter**, and change brightness and contrast.' },
        { heading: 'Drawing your own' },
        { point: 'Open the tools with **View > Toolbars > Drawing**: lines, arrows, basic shapes, flowchart shapes, callouts, stars.' },
        { point: '**Group** several shapes to treat them as one: hold **Shift**, click each shape, then **Format > Group > Group**.' },
        { heading: 'Placing a picture: four settings' },
        { table: [['Setting', 'What it decides'], ['**Arrangement**', 'Which object is in front: Bring to Front, Forward One, Back One, Send to Back'], ['**Anchoring**', 'What the picture stays with: page, paragraph, character or frame'], ['**Alignment**', 'Left, centre, right, or top, centre, bottom'], ['**Text wrapping**', 'How text goes around it: off, page, optimal, left, right, through']] },
        { remember: 'Resize makes the whole picture smaller. Crop cuts a piece away.' }
    ],
    cards: [
        ['Pixel', 'One of the tiny dots a digital image is made of'],
        ['Embedding an image', 'A copy of the picture is stored inside the document'],
        ['Linking an image', 'Only the address of the picture is stored, so the file stays small'],
        ['Cropping', 'Cutting off the parts of a picture you don\'t want'],
        ['Anchor', 'What a picture stays with: a page, paragraph, character or frame'],
        ['Wrap Through', 'The picture lies on top of the text'],
        ['Grouping', 'Making several shapes behave like one'],
        ['JPEG', 'Joint Photographic Experts Group']
    ],
    questions: [
        ['What is a digital image made of?', ['Pixels', 'Fonts', 'Cells', 'Frames'], 0, 'Each pixel is one tiny dot of colour.'],
        ['Which of these is NOT a file type for pictures?', ['PNG', 'GIF', 'ODT', 'JPEG'], 2, '.odt is a Writer document.'],
        ['You want the document to stay small, and the picture is used in many files. What do you do?', ['Embed it', 'Link it', 'Crop it', 'Group it'], 1, 'A link saves only the address of the picture.'],
        ['Which handle do you pull to keep the shape of a picture while resizing?', ['The top one', 'A side one', 'The bottom one', 'A corner one'], 3, 'Corners change width and height together.'],
        ['Cropping a picture means', ['making all of it smaller', 'turning it', 'cutting off a part', 'changing its colours'], 2, 'Resizing keeps the whole picture. Cropping cuts some of it away.'],
        ['How do you select several shapes to group them?', ['Hold Shift and click each one', 'Press F11', 'Hold Esc and click', 'Double-click the page'], 0, 'Then choose Format > Group > Group.'],
        ['Which setting decides if a shape is in front of another one?', ['Anchoring', 'Arrangement', 'Alignment', 'Wrapping'], 1, 'Bring to Front and Send to Back are arrangement tools.'],
        ['With Wrap Off, where is the text?', ['On the left only', 'On top of the picture', 'On both sides', 'Above and below the picture'], 3, 'The space beside the picture stays empty.'],
        ['What does an anchor do?', ['It makes a picture sharper', 'It deletes the background', 'It ties the picture to a page, paragraph, character or frame', 'It saves the file'], 2, 'When that paragraph moves, the picture moves with it.'],
        ['You drew a flowchart from ten shapes and want to move it as one. What do you do first?', ['Group the shapes', 'Crop the shapes', 'Link the shapes', 'Save it as JPEG'], 0, 'After grouping, they move together.']
    ],
    written: [
        [2, 'How is linking an image different from embedding it?', ['**Embedding** stores a **copy** of the picture in the document, so the file gets bigger.', '**Linking** stores only its **address**. The file stays small, but the picture must stay where it is.']],
        [2, 'How is resizing different from cropping?', ['**Resizing** changes the size of the **whole** picture.', '**Cropping** **cuts off** the parts you don\'t want.']],
        [2, 'What does it mean to group drawing objects? Give one benefit.', ['Several shapes are **made into one object**.', 'You can **move, resize or format them together**.']],
        [4, 'Name and explain the four settings that control where an image sits.', ['**Arrangement**: which object is in front or behind.', '**Anchoring**: the page, paragraph, character or frame it stays with.', '**Alignment**: left, centre, right, or top, centre, bottom.', '**Text wrapping**: how the text goes around it.']],
        [4, 'Describe any four text wrapping options.', ['**Wrap Off**: text is only above and below.', '**Page Wrap**: text goes around both sides.', '**Wrap Left** or **Wrap Right**: text on one side only.', '**Wrap Through**: the picture lies on top of the text.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Get a picture onto the page',
                say: ['You can drag a picture in, paste it, or use the menus. Let\'s find the menu way.', 'Where would you look for something you want to **put in**?'],
                see: { kind: 'clicks', app: 'Writer', task: 'Put a photo from your computer into the document', path: ['Insert', 'Image...'], lists: [['Page Break', 'Image...', 'Chart...', 'Text Box', 'Comment', 'Hyperlink...', 'Table of Contents and Index']], done: 'A window opens, and you choose the picture file. Its Link box saves only the address of the picture.' },
                ask: ['You tick Link while inserting. What is stored in the document?', ['A full copy', 'Only the address of the picture', 'A smaller copy', 'Nothing at all'], 1, 'Think of a link on a website.', 'Only the address is stored, so the file stays small. Move the picture away, and it can\'t be found.']
            },
            {
                title: 'Resize or crop?',
                say: ['Both make the picture take less space, but they do very different things. One keeps **all** of it. The other **cuts** some off.', 'Which one would you use for each job?'],
                see: { kind: 'sort', groups: ['Resize', 'Crop'], items: [['Make a big photo fit the page', 0, 'You want all of it, only smaller.'], ['Cut a stranger out of the edge', 1, 'That part has to go.'], ['Make a logo bigger', 0, 'The whole logo grows.'], ['Keep only the face', 1, 'Everything around it is cut away.'], ['Remove the black border', 1, 'The border is cut off.']], done: 'Resize keeps everything. Crop takes a piece away.' },
                ask: ['You pull a side handle, and the photo looks stretched. What should you have pulled?', ['The middle', 'The rotate handle', 'A corner handle', 'The top edge'], 2, 'Width and height have to change together.', 'Corner handles change both at once, so the shape stays right.']
            },
            {
                title: 'In front or behind?',
                say: ['When shapes overlap, one of them covers the others. This order is called **arrangement**.', 'Move the blue shape. What is the difference between **Forward One** and **Bring to Front**?'],
                see: { kind: 'page', mode: 'stack' },
                ask: ['A shape is at the very back. You want it on top of everything in one click. What do you choose?', ['Forward One', 'Back One', 'Bring to Front', 'Send to Back'], 2, 'Forward One moves only one level.', 'Bring to Front jumps over all the others at once.']
            },
            {
                title: 'Text around the picture',
                say: ['Writer can push the text away from a picture, or let it flow around. This is **text wrapping**.', 'Try all five, and watch the grey lines of text.'],
                see: { kind: 'page', mode: 'wrap' },
                ask: ['Your picture covers some words, and nobody can read them. Which wrap is probably on?', ['Wrap Off', 'Wrap Through', 'Page Wrap', 'Wrap Left'], 1, 'In which one did the picture lie on top of the lines?', 'Wrap Through puts the picture over the text. Page Wrap would move the words around it.']
            },
            {
                title: 'Many shapes, one drawing',
                say: ['You drew a flowchart with eight shapes. You move one, and the whole thing falls apart.', '**Grouping** fixes that. Follow the steps.'],
                see: { kind: 'cycle', once: true, centre: 'Grouping', button: 'Group them', start: 'Press the button to group your shapes.', items: [{ name: 'Click one', about: 'select the first shape.' }, { name: 'Hold Shift', about: 'keep it pressed, and click every other shape.' }, { name: 'Group', about: 'Format > Group > Group, or the button on the toolbar.' }, { name: 'Move it', about: 'now all the shapes move, resize and change colour together.' }] },
                ask: ['Which key do you hold to select more shapes?', ['Shift', 'Esc', 'Tab', 'F11'], 0, 'It was the second step.', 'Shift adds each shape you click to the selection.']
            }
        ],
        recap: ['**Embed** = a copy inside. **Link** = only the address.', '**Resize** keeps the whole picture, **crop** cuts some off. Corners keep the shape.', '**Arrangement, anchoring, alignment, wrapping** decide where it sits.', 'Hold **Shift**, click the shapes, then **group** them.']
    }
});

LearnAdd('it', {
    id: '3',
    notes: [
        { heading: 'Table of contents (ToC)' },
        { point: 'A list of the headings with their page numbers. Writer builds it from your **heading styles** (Heading 1 to **Heading 10**), so style your headings first.' },
        { point: 'Insert it: **Insert > Table of Contents and Index > Table of Contents, Index or Bibliography**.' },
        { point: 'The window has five tabs: **Type, Entries, Styles, Columns, Background**. Type opens first.' },
        { point: 'The entries are links: **Ctrl + click** jumps to that heading.' },
        { point: 'It does **not** update itself. Right-click it and choose **Update Index**. Edit Index changes it, and Delete Index removes it.' },
        { point: '**Protected against manual changes** stops you from typing in it by accident.' },
        { heading: 'Templates' },
        { point: 'A **template** is a ready-made layout (text, styles, pictures, headers) to start new documents from. Its file ends in **.ott**, and a document ends in **.odt**.' },
        { point: 'Save one: **File > Templates > Save**. Open the list: **Ctrl + Shift + N**.' },
        { table: [['Word', 'What it does'], ['**Import**', 'Brings a template file into the list'], ['**Export**', 'Saves a template from the list into a folder, to share it'], ['**Move**', 'Puts it in another category'], ['**Set as Default**', 'Every new document starts from it']] },
        { heading: 'Track Changes' },
        { point: 'It marks every change, so the author can **accept** or **reject** it. Start with **Edit > Track Changes > Record** or **Ctrl + Shift + C**.' },
        { point: 'Added text shows in **another colour**, and deleted text is **struck through**.' },
        { point: '**Protect** it with a password, so nobody can switch it off.' },
        { point: '**Comments** add a note beside the text. **Compare Document** shows what differs between two versions.' },
        { trap: 'No heading styles, no table of contents. Big bold text isn\'t a heading to Writer.' }
    ],
    cards: [
        ['Table of contents', 'A list of the headings with their page numbers, made from the heading styles'],
        ['Update Index', 'Right-click the table of contents to bring it up to date'],
        ['Ctrl + click on an entry', 'Jumps to that heading'],
        ['Template', 'A ready-made layout for new documents'],
        ['.ott and .odt', '.ott is a Writer template, .odt is a Writer document'],
        ['Ctrl + Shift + N', 'Opens the Templates window'],
        ['Ctrl + Shift + C', 'Starts recording track changes'],
        ['Accept or reject', 'The author decides if a tracked change stays'],
        ['Export a template', 'Save it into a folder, so you can share it']
    ],
    questions: [
        ['What does Writer use to build a table of contents?', ['Bold words', 'Page styles', 'Heading styles', 'Comments'], 2, 'It collects everything that has a heading style.'],
        ['How many levels of headings does Writer have?', ['10', '3', '6', '5'], 0, 'Heading 1 to Heading 10.'],
        ['You added two new chapters. How do you bring the table of contents up to date?', ['It happens by itself', 'Insert it again', 'Press F11', 'Right-click it and choose Update Index'], 3, 'Writer doesn\'t update it for you.'],
        ['Which tab opens first in the Table of Contents window?', ['Entries', 'Type', 'Columns', 'Background'], 1, 'Type is where you set the title and protection.'],
        ['What is the file extension of a Writer template?', ['.odt', '.ods', '.ott', '.odb'], 2, '.odt is a document, .ods a spreadsheet and .odb a database.'],
        ['Which shortcut opens the Templates window?', ['Ctrl + Shift + N', 'Ctrl + N', 'Ctrl + Shift + C', 'Ctrl + A'], 0, 'N for new, with Shift for a new one from a template.'],
        ['You want to give your template to a friend on a pen drive. What do you use?', ['Move', 'Import', 'Set as Default', 'Export'], 3, 'Export saves it as a file in a folder you choose.'],
        ['With Track Changes on, how does deleted text look?', ['It disappears', 'It is struck through', 'It is underlined twice', 'It becomes a comment'], 1, 'It stays visible, so the author can still keep it.'],
        ['Who decides if a tracked change stays?', ['The printer', 'The last person who opened it', 'The author, by accepting or rejecting it', 'Nobody, it always stays'], 2, 'Accept makes it final. Reject brings the old text back.'],
        ['How do you make sure nobody switches Track Changes off?', ['Protect it with a password', 'Save it as a template', 'Print it', 'Delete the toolbar'], 0, 'Edit > Track Changes > Protect asks for a password.']
    ],
    written: [
        [2, 'Why do we need a table of contents?', ['It shows **what is in the document and on which page**.', 'Its entries are **links**, so you can jump straight to a section.']],
        [2, 'What is a template? Give one advantage.', ['A **ready-made layout** with text, styles, headers and pictures.', 'It **saves time**, and all documents made from it **look the same**.']],
        [2, 'How is importing a template different from exporting it?', ['**Importing** brings a template file **into** Writer\'s list.', '**Exporting** saves a template **from** the list into a folder, for example to share it.']],
        [4, 'Write the steps to add a table of contents to a report.', ['Give every heading a **heading style** (Heading 1, Heading 2...).', 'Put the cursor **where it should go**, usually at the start.', 'Choose **Insert > Table of Contents and Index > Table of Contents, Index or Bibliography**.', 'Type a **title** and press **OK**.']],
        [4, 'Explain how two friends can review your document with Track Changes.', ['Start recording: **Edit > Track Changes > Record** (Ctrl + Shift + C), and protect it with a **password** if you like.', 'They edit it. **Added text has another colour**, and **deleted text is struck through**.', 'They can add **comments** beside the text.', 'You **accept or reject** each change, or all of them.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Contents that write themselves',
                say: ['Typing a contents page by hand is slow, and one new page makes every number wrong. Writer can build it for you from your **heading styles**.', 'Your headings are styled. Now find the command.'],
                see: { kind: 'clicks', app: 'Writer', task: 'Add a table of contents', path: ['Insert', 'Table of Contents and Index', 'Table of Contents, Index or Bibliography...'], lists: [['Image...', 'Chart...', 'Comment', 'Table of Contents and Index', 'Hyperlink...', 'Page Break'], ['Index Entry...', 'Bibliography Entry...', 'Table of Contents, Index or Bibliography...']], done: 'A window opens with the Type tab. Give it a title, press OK, and the contents are there.' },
                ask: ['Your contents page comes out empty. What did you probably forget?', ['To save the file', 'To give the headings a heading style', 'To add pictures', 'To print it'], 1, 'How does Writer know what a heading is?', 'Writer only collects text with a heading style. Big bold letters don\'t count.']
            },
            {
                title: 'Keep it up to date',
                say: ['A table of contents is like a **photo** of your document. You write more, and the photo is out of date.', 'Go round once to see how it stays right.'],
                see: { kind: 'cycle', centre: 'Table of contents', button: 'Keep writing', start: 'Press the button to change the document.', items: [{ name: 'Write', about: 'you add a new chapter, and the pages move.' }, { name: 'Out of date', about: 'the contents still show the old list. Writer doesn\'t change it by itself.' }, { name: 'Right-click', about: 'a small menu opens: Update Index, Edit Index, Delete Index.' }, { name: 'Update Index', about: 'the new chapter and the right page numbers appear.' }] },
                ask: ['You want a green background behind the contents. Which command do you choose?', ['Update Index', 'Edit Index', 'Delete Index', 'Record'], 1, 'You are changing how it looks, not bringing it up to date.', 'Edit Index opens the window again, and the Background tab has the colours.']
            },
            {
                title: 'Start from a template',
                say: ['Every week you write the same kind of letter: same logo, same address, same ending. A **template** keeps all of that ready.', 'Tap the boxes to see where templates come from and where they go.'],
                see: { kind: 'flow', start: 'Tap a box to read about it.', rows: [{ items: [{ name: 'Save', formula: 'your own', about: 'File > Templates > Save turns the open document into a template (.ott).' }, { name: 'Import', formula: 'from a file', about: 'Brings a template you downloaded into the list.' }] }, { arrow: 'into the Templates window (Ctrl + Shift + N)', items: [{ name: 'Open', formula: 'new document', about: 'You get a new document that already has the layout.' }, { name: 'Set as Default', formula: 'always', about: 'Every new document starts from this template.' }, { name: 'Export', formula: 'share it', about: 'Saves the template into a folder, so you can give it to someone.' }] }] },
                ask: ['You downloaded a template from the internet, but it isn\'t in the list. What do you do?', ['Export it', 'Import it', 'Set it as default', 'Update it'], 1, 'It has to come into the list.', 'Import brings the file in. Export is the other direction.']
            },
            {
                title: 'Accept or reject?',
                say: ['You ask a friend to check your work. How will you know what they changed? With **Track Changes** on, every change is marked.', 'This sentence was edited. Accept it, or reject it.'],
                see: { kind: 'page', mode: 'track' },
                ask: ['What does text with a line through it mean?', ['It was added', 'It has a spelling mistake', 'It was deleted', 'It is a comment'], 2, 'Which word disappeared when you accepted?', 'Struck-through text was deleted. New text has another colour.']
            },
            {
                title: 'Switch it on',
                say: ['Changes are only marked **after** you start recording. So do it before you send the file.', 'Find the command. It is about editing.'],
                see: { kind: 'clicks', app: 'Writer', task: 'Start marking every change', path: ['Edit', 'Track Changes', 'Record'], lists: [['Undo', 'Cut', 'Copy', 'Find and Replace...', 'Track Changes', 'Select All'], ['Record', 'Show', 'Manage...', 'Protect...', 'Comment...', 'Compare Document...']], done: 'Now every change is marked. The shortcut is Ctrl + Shift + C.' },
                ask: ['You don\'t want anyone to switch it off. What is in the same menu for that?', ['Show', 'Protect', 'Manage', 'Compare Document'], 1, 'It asks you for a password.', 'Protect locks the recording with a password.']
            }
        ],
        recap: ['**Heading styles** first, then Insert > Table of Contents and Index. **Update Index** keeps it right.', 'A **template** (.ott) is a layout to start from. **Import** brings one in, **export** shares it.', '**Track Changes** (Ctrl + Shift + C) marks edits, and the author **accepts or rejects** them.']
    }
});
