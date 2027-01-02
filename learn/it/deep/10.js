// IT (CBSE Class 10, code 402): Working with Multiple Tables. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '10', [
    {
        title: 'Why two tables?',
        see: 1,
        read: [
            "50 events, and each belongs to a category with a teacher. Write the teacher's name 50 times? No: one table for **categories**, one for **events**, and a **common field** to join them.",
            ['Table', ['', 'Master table', 'Transaction table'], ['**Example**', 'Categories', 'Events'], ['**The common field is its**', '**primary key**', '**foreign key**'], ['**Fill it**', '**first**', 'after that']],
            ['List', 'What you gain:', 'less **redundancy**: the teacher is stored once', 'no **invalid** data: only categories that exist', 'a change in the master table **reaches** the other table'],
            ['Careful', 'The common field must have the **same data type** in both tables.'],
            ['Table', ['Right-click a table', 'What happens'], ['**Edit**', 'Design View opens'], ['**Rename, Copy, Delete**', 'just what they say']],
            ['Check', 'Which table do you fill first?', ['The master table', 'The transaction table', 'Both together', "It doesn't matter"], 0, 'The other one may only use values that exist here.']
        ],
        tell: ['Why do we split data into two tables?', [
            'A **common field** joins them, with the **same type**.',
            '**Master**: it is the primary key. Fill it first.',
            '**Transaction**: it is the foreign key.',
            'Less **redundancy**, no invalid data.'
        ]]
    },
    {
        title: 'Three kinds of relationships',
        see: 2,
        read: [
            ['Table', ['Kind', 'Meaning', 'Example'], ['**One-to-one**', 'one record fits only one', 'a citizen and an Aadhaar card'], ['**One-to-many**', 'one record fits many. The **most common**', 'a class teacher and the pupils'], ['**Many-to-many**', 'many fit many', 'customers and products']],
            ['Think', 'How do you find out which one it is?', 'Ask **both ways**. One class has how many pupils? Many. One pupil is in how many classes? One. So: **one-to-many**.'],
            ['Example', 'A person has one passport, and it belongs to one person: one-to-one. A pupil can join many clubs, and a club has many pupils: many-to-many.'],
            ['Check', 'A mother and her children. Which relationship is it?', ['One-to-one', 'Many-to-many', 'None', 'One-to-many'], 3, 'One on one side, many on the other.']
        ],
        tell: ['Which relationships are there?', [
            '**One-to-one**: person and passport.',
            '**One-to-many**: teacher and pupils.',
            '**Many-to-many**: customers and products.',
            'Ask in **both directions**.'
        ]]
    },
    {
        title: 'Join the tables',
        see: 3,
        read: [
            ['Order', 'In Base:', '**Tools > Relationships**', '**Add** both tables and close the small window', '**Drag** the common field from one table to the other', 'A **line** appears: **1** at one end, **n** at the other', '**Save**'],
            ['Words', ['n', '**Many**'], ['Line', 'The **relationship** between the two fields']],
            ['Example', 'Drag **CategoryID** from Categories to Events. Now one category (1) can have many events (n).'],
            ['Think', 'How do you remove or change it?', '**Right-click** the line: Delete or Edit.'],
            ['Check', 'How do you join two tables in the Relationships window?', ['Press F5', 'Drag the common field across', 'Type a formula', 'Right-click both'], 1, 'Then a line appears.']
        ],
        tell: ['How do you make a relationship in Base?', [
            '**Tools > Relationships**.',
            'Add both tables, **drag** the common field.',
            'The line has **1** and **n**.',
            'Right-click the line to **edit or delete** it.'
        ]]
    },
    {
        title: 'Referential integrity',
        see: 4,
        read: [
            'No pupil, no marks! Every **foreign key** must exist in the **master table**. This rule is called **referential integrity**, and the DBMS checks it each time.',
            ['Table', ['Option', 'You change or delete a master record that is still used'], ['**No action** (default)', "it isn't allowed"], ['**Update cascade, Delete cascade**', 'the related records are **changed or deleted too**'], ['**Set NULL**', 'the foreign key becomes **empty**'], ['**Set default**', 'it gets a **fixed value**']],
            ['Example', 'Pupil A101 leaves the school, but the table Marks still has A101. With **No action** you must first remove the marks. With **cascade** they go together.'],
            ['Words', ['Integrity', 'Everything **fits together** and is right'], ['NULL', '**Empty**, no value']],
            ['Check', "You type marks for a pupil who doesn't exist. What does the DBMS do?", ['It refuses', 'It adds the pupil', 'It deletes the table', 'Nothing'], 0, "The foreign key isn't in the master table."]
        ],
        tell: ['What is referential integrity?', [
            'Every **foreign key** must exist in the **master**.',
            '**No action**: not allowed (default).',
            '**Cascade**: related records follow.',
            '**Set NULL**: empty. **Set default**: fixed value.'
        ]]
    }
]);
