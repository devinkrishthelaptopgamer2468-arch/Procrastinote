// IT (CBSE Class 10, code 402): Working with Images. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '2', [
    {
        title: 'Pictures in a document',
        see: 1,
        read: [
            'A **digital image** is made of tiny dots called **pixels**. Common file types are **JPEG, PNG, GIF** and **BMP**.',
            ['Table', ['Way', 'How'], ['**Menu**', 'Insert > **Image**, then choose the file'], ['**Drag and drop**', 'pull the file from its folder onto the page'], ['**Copy and paste**', 'Ctrl + C, then Ctrl + V']],
            ['Table', ['', 'Embed', 'Link'], ['**What is saved**', 'a **copy** of the picture', 'only its **address**'], ['**File size**', 'bigger', 'stays small'], ['**If the picture is moved**', 'nothing happens', 'it is **missing** from the document']],
            ['Example', 'The same logo is in 50 documents. **Link** it: when the logo changes, all 50 show the new one. To link, tick **Link** in the Insert Image window.'],
            ['Check', 'What is stored when you link an image?', ['A full copy', 'A smaller copy', 'Nothing', 'Only its address'], 3, 'So the file stays small.']
        ],
        tell: ['How do you put a picture into a document?', [
            '**Pixels** are the dots of a picture.',
            '**JPEG, PNG, GIF, BMP**.',
            '**Insert > Image**, drag and drop, or copy and paste.',
            '**Embed**: a copy inside. **Link**: only the address.'
        ]]
    },
    {
        title: 'Changing a picture',
        see: 2,
        read: [
            ['Table', ['Tool', 'What it does'], ['**Resize**', 'makes the **whole** picture bigger or smaller'], ['**Crop**', "**cuts off** the parts you don't want"], ['**Rotate, flip**', 'turns it, or makes a mirror image'], ['**Filter**', 'changes how it looks, for example like an old photo or a drawing'], ['**Colour**', 'brightness, contrast, **greyscale**, black and white']],
            ['Careful', 'Pull a **corner** handle to keep the shape. A side handle **stretches** the picture.'],
            ['Think', 'Where are these tools?', 'On the **Image toolbar**. It appears when you click a picture.'],
            ['Check', 'Cropping a picture means', ['making all of it smaller', 'cutting off a part', 'turning it', 'changing its colour'], 1, 'Resizing keeps the whole picture.']
        ],
        tell: ['How can you change a picture?', [
            '**Resize** keeps all of it, **crop** cuts a part off.',
            '**Corner** handles keep the shape.',
            '**Rotate, flip, filter, brightness, contrast**.',
            'The **Image toolbar** has all these tools.'
        ]]
    },
    {
        title: 'Draw your own',
        see: 5,
        read: [
            'You can draw a flowchart or a family tree yourself. Open the tools with **View > Toolbars > Drawing**.',
            ['List', 'What you find there:', 'lines and arrows', 'basic shapes: box, circle, triangle', '**flowchart** shapes, stars and **callouts** (speech bubbles)', 'text boxes'],
            ['Order', 'Draw a shape:', 'Click the **shape** on the toolbar', '**Drag** on the page', '**Double-click** it to type inside', 'Change the **line** and the **fill** colour'],
            ['Order', 'Make many shapes into one:', 'Hold **Shift** and click every shape', 'Format > **Group** > Group', 'Now you can move, resize and colour them **together**. Ungroup takes them apart again'],
            ['Careful', 'If you choose colours **before** you draw, they become the **default** for every new shape. If you choose them after drawing, only the selected shape changes.'],
            ['Check', 'Which key do you hold to select several shapes?', ['Esc', 'Tab', 'Shift', 'F11'], 2, 'Each click adds one more shape.']
        ],
        tell: ['How do you make your own drawing?', [
            '**View > Toolbars > Drawing**.',
            'Lines, arrows, shapes, flowcharts, callouts.',
            '**Shift + click**, then **Group**.',
            'Colours set before drawing become the **default**.'
        ]]
    },
    {
        title: 'Placing a picture',
        see: 3,
        read: [
            ['Table', ['Setting', 'What it decides'], ['**Arrangement**', 'which object is in **front** and which is behind'], ['**Anchoring**', 'what the picture **stays with**: page, paragraph, character or frame'], ['**Alignment**', 'left, centre, right, or top, centre, bottom'], ['**Text wrapping**', 'how the **text** goes around it']],
            ['Table', ['Arrangement', 'What happens'], ['**Bring to Front**', 'on top of **everything**'], ['**Forward One**', 'up **one** level'], ['**Back One**', 'down one level'], ['**Send to Back**', 'behind everything'], ['**To Foreground, To Background**', 'in front of the text, or behind it']],
            ['Think', 'The picture jumps to the next page when you add text above it. Why?', 'It is anchored to a **paragraph**. That paragraph moved, so the picture went along. Anchor it **to page** if it should stay.'],
            ['Check', 'Which setting decides what a picture stays with?', ['Cropping', 'Alignment', 'Anchoring', 'Arrangement'], 2, 'An anchor holds it in place.']
        ],
        tell: ['Which four settings place a picture?', [
            '**Arrangement**: front or back.',
            '**Anchoring**: what it stays with.',
            '**Alignment**: left, centre, right, top, bottom.',
            '**Text wrapping**: how text flows around it.'
        ]]
    },
    {
        title: 'Text around a picture',
        see: 4,
        read: [
            ['Table', ['Wrap', 'Where the text goes'], ['**Wrap Off** (None)', 'only **above and below**'], ['**Page Wrap** (Parallel)', 'on **both** sides'], ['**Optimal**', 'where there is enough room'], ['**Wrap Left**', 'only on the left side'], ['**Wrap Right**', 'only on the right side'], ['**Wrap Through**', 'the picture lies **on top** of the text']],
            ['Example', 'A school magazine: the photo on the left and the story beside it. Put the photo left and choose **Wrap Right** (After).'],
            ['Careful', 'Words hidden under the picture? **Wrap Through** is on.'],
            ['Check', 'With Wrap Off, where is the text?', ['Above and below the picture', 'On both sides', 'On top of it', 'Only on the left'], 0, 'The space beside it stays empty.']
        ],
        tell: ['How can text go around a picture?', [
            '**Wrap Off**: above and below.',
            '**Page Wrap**: both sides.',
            '**Left, right**: one side.',
            '**Wrap Through**: picture over the text.'
        ]]
    }
]);
