// IT (CBSE Class 10, code 402): Introduction to DBMS. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '8', [
    {
        title: 'Data, information, database',
        see: 1,
        read: [
            ['Table', ['Word', 'Meaning', 'Example'], ['**Data**', 'raw facts', '38, 35, 40'], ['**Information**', 'data that has been processed, so it **means** something', 'Wednesday was the hottest day: 40 °C'], ['**Database**', 'a collection of **related** data, stored in an organised way', 'all pupils of a school'], ['**DBMS**', 'the **software** that makes, changes and searches a database', 'LibreOffice Base, MS Access, MySQL, Oracle']],
            ['Table', ['Part of a table', 'Meaning'], ['**Entity**', 'a real thing you store data about: a pupil'], ['**Field** (column, attribute)', 'one detail: the name'], ['**Record** (row)', 'all details of **one** pupil'], ['**Data value**', 'what is in one box']],
            ['Careful', 'A spreadsheet such as Excel or Calc is **not** a DBMS.'],
            ['Check', 'What is a row in a table called?', ['Field', 'Entity', 'Record', 'Key'], 2, 'A column is a field.']
        ],
        tell: ['What is a database?', [
            '**Data**: raw facts. **Information**: processed data.',
            '**Database**: organised, related data.',
            '**DBMS**: Database Management System, the software.',
            '**Record** = row, **field** = column.'
        ]]
    },
    {
        title: 'Why use a DBMS?',
        see: { kind: 'sort', groups: ['Paper or many lists', 'DBMS'], items: [['One address in three places', 0, 'That is redundancy.'], ['Found in a second', 1, 'You just ask for it.'], ['Two lists with two answers', 0, "The data isn't consistent."], ['Only people with a password', 1, 'Security.'], ['Many programs use the same data', 1, 'Data sharing.'], ['Lost in a cupboard', 0, 'Nobody can search paper quickly.']], done: 'One place, one answer, safe and quick.' },
        read: [
            ['Table', ['Advantage', 'What it means'], ['**Organised storage**', 'data is found quickly'], ['**Data analysis**', 'totals and averages without work'], ['**Data sharing**', 'many people and programs use the same data'], ['Less **redundancy**', "the same data isn't stored twice"], ['**Consistency**', 'no two different answers'], ['**Accuracy**', 'fewer mistakes, because the DBMS checks'], ['**Security**', 'passwords and **encryption**']],
            ['Example', 'Asha moves. Her address is in the library list, the bus list and the fee list. Someone forgets one of them. Now there are **two** addresses. That is what redundancy does.'],
            ['Words', ['Redundancy', 'The **same data** stored in more than one place'], ['Encryption', 'Turning data into a **secret code**']],
            ['Check', 'The same address is stored in three tables. What is this?', ['Redundancy', 'Integrity', 'Security', 'Encryption'], 0, 'It wastes space, and one of them is soon wrong.']
        ],
        tell: ['Why do we use a DBMS?', [
            '**Organised storage** and **analysis**.',
            'Less **redundancy**, more **consistency**.',
            '**Accuracy** and valid data.',
            '**Sharing** and **security**.'
        ]]
    },
    {
        title: 'Three data models',
        see: 4,
        read: [
            'A **data model** says how the data is arranged and joined.',
            ['Table', ['Model', 'How it looks', 'Good to know'], ['**Hierarchical**', 'like a **tree**', 'each record has only **one** parent'], ['**Network**', 'like a **web**', 'many records can be linked to the same master'], ['**Relational**', '**tables** joined by common fields', '**E. F. Codd**, 1970. The most used today']],
            ['Example', 'A family tree is hierarchical. The flights between cities are like a network. Pupils and marks in two tables are relational.'],
            ['Check', 'Which model stores data in tables with common fields?', ['Hierarchical', 'Network', 'Tree', 'Relational'], 3, 'LibreOffice Base works this way.']
        ],
        tell: ['Which three data models are there?', [
            '**Hierarchical**: a tree.',
            '**Network**: a web.',
            '**Relational**: tables with common fields.',
            '**E. F. Codd**, 1970.'
        ]]
    },
    {
        title: 'Keys',
        see: 2,
        read: [
            'Two pupils are called Asha. How do we tell them apart? With a **key**.',
            ['Table', ['Key', 'Meaning', 'Example'], ['**Primary key**', 'finds exactly **one** record. Never repeated, never empty', 'Admission number'], ['**Candidate key**', 'any field that **could** be the primary key', 'Admission number, Aadhaar number'], ['**Alternate key**', "a candidate that **wasn't chosen**", 'Aadhaar number'], ['**Composite key**', '**two or more** fields together', 'Class + roll number'], ['**Foreign key**', 'points to the primary key of **another** table', 'Admission number in the table Marks']],
            ['Think', 'Why is a name a bad primary key?', 'Names can be the **same**.'],
            ['Think', 'What is a foreign key good for?', 'It **joins** two tables. The name is stored only once, in the table of pupils.'],
            ['Check', "A primary key can't be", ['a number', 'empty', 'the first column', 'a code'], 1, "And it can't be repeated."]
        ],
        tell: ['Which keys are there?', [
            '**Primary**: never repeated, never empty.',
            "**Candidate**: could be it. **Alternate**: wasn't chosen.",
            '**Composite**: two or more fields.',
            '**Foreign**: points to another table.'
        ]]
    },
    {
        title: 'Four objects of a database',
        see: 5,
        read: [
            ['Table', ['Object', 'Its job', 'Example'], ['**Table**', '**stores** the data', 'all pupils'], ['**Form**', 'a friendly screen to **enter** data', 'add a new pupil'], ['**Query**', '**asks** a question', 'who has more than 90 marks?'], ['**Report**', '**presents** the answer, ready to print', 'a neat list for the principal']],
            ['Think', 'Where is the data really kept?', 'Only in the **tables**. The other three show it or change it.'],
            ['Check', 'Which object asks a question?', ['Query', 'Report', 'Table', 'Form'], 0, 'It finds the records you want.']
        ],
        tell: ['What are the objects of a database?', [
            '**Tables** store.',
            '**Forms** enter.',
            '**Queries** ask.',
            '**Reports** present.'
        ]]
    }
]);
