// IT (CBSE Class 10, code 402), chapters 8 to 12: databases and LibreOffice Base. How this is written is explained in learn-data.js.
LearnAdd('it', {
    id: '8',
    notes: [
        { point: '**Data** is raw facts. **Information** is data that has been processed, so it means something.' },
        { point: 'A **database** is a collection of related data, stored in an organised way. A **DBMS** is the software that creates, updates and searches it, such as LibreOffice Base, MS Access, MySQL or Oracle.' },
        { heading: 'Why use a DBMS?' },
        { point: '**Organised storage**, easy **data analysis** and **data sharing**.' },
        { point: 'Less **redundancy** (the same data stored twice) and better **consistency** (no two different answers).' },
        { point: 'More **accuracy**, **valid** data and **security** (passwords and encryption).' },
        { heading: 'Three data models' },
        { table: [['Model', 'How it looks'], ['**Hierarchical**', 'A tree: each record hangs below one other'], ['**Network**', 'Many records can be linked to the same master'], ['**Relational**', 'Tables joined by common fields. E. F. Codd, 1970. The most used one']] },
        { heading: 'Words for a table' },
        { table: [['Word', 'Meaning'], ['**Entity**', 'A real thing you store data about, such as a student'], ['**Field** (attribute, column)', 'One detail, such as the name'], ['**Record** (row)', 'All the details of one person or thing'], ['**Data value**', 'What is in one box']] },
        { heading: 'Keys' },
        { table: [['Key', 'Meaning'], ['**Primary key**', 'Identifies each record. Never repeated, never empty'], ['**Candidate key**', 'Any field that could be the primary key'], ['**Alternate key**', 'A candidate key that wasn\'t chosen'], ['**Composite key**', 'A primary key made of two or more fields'], ['**Foreign key**', 'A field that points to the primary key of another table']] },
        { point: 'Objects of a database: **tables** store, **forms** enter, **queries** ask, **reports** present.' }
    ],
    cards: [
        ['DBMS', 'Database Management System'],
        ['Data redundancy', 'The same data stored in more than one place'],
        ['Record', 'A row: all the details of one person or thing'],
        ['Field', 'A column: one kind of detail for everybody'],
        ['Primary key', 'The field that identifies each record. Never repeated, never empty'],
        ['Foreign key', 'A field that points to the primary key of another table'],
        ['Candidate key', 'A field that could be the primary key'],
        ['Alternate key', 'A candidate key that wasn\'t chosen as the primary key'],
        ['Relational model', 'Data in tables that are joined by common fields'],
        ['Four objects of a database', 'Tables, forms, queries, reports']
    ],
    questions: [
        ['Which of these is NOT a DBMS?', ['MySQL', 'MS Access', 'MS Excel', 'LibreOffice Base'], 2, 'Excel is a spreadsheet.'],
        ['What is a row in a table called?', ['Field', 'Record', 'Key', 'Entity'], 1, 'A column is a field.'],
        ['Which field is the best primary key for a class?', ['Name', 'Class', 'Date of birth', 'Admission number'], 3, 'Two pupils can share a name, but not an admission number.'],
        ['The same address is stored in three tables. What is this called?', ['Redundancy', 'Security', 'Integrity', 'Encryption'], 0, 'It is a problem, because one of them can be forgotten in an update.'],
        ['Which data model looks like a tree?', ['Relational', 'Network', 'Hierarchical', 'Spreadsheet'], 2, 'Each record hangs below another one.'],
        ['Which model stores data in tables joined by common fields?', ['Relational', 'Hierarchical', 'Network', 'File'], 0, 'E. F. Codd suggested it in 1970.'],
        ['A field points to the primary key of another table. What is it?', ['Alternate key', 'Composite key', 'Candidate key', 'Foreign key'], 3, 'It joins the two tables.'],
        ['Which object of a database asks a question?', ['Form', 'Query', 'Table', 'Report'], 1, 'Forms are for entering data, and reports are for presenting it.'],
        ['A primary key can\'t be', ['a number', 'a code', 'empty', 'the first column'], 2, 'It can\'t be repeated either.'],
        ['Roll number and admission number could both be the primary key. You choose roll number. What is admission number now?', ['An alternate key', 'A foreign key', 'A record', 'Not a key at all'], 0, 'It is a candidate that wasn\'t chosen.']
    ],
    written: [
        [2, 'How is data different from information?', ['**Data** is raw facts, such as a list of temperatures.', '**Information** is processed data that means something, such as the hottest day.']],
        [2, 'What is a primary key? Why can\'t Name be one?', ['A field that **identifies each record**. It can\'t be repeated or empty.', 'Two people can have the **same name**.']],
        [2, 'What is data redundancy? Why is it a problem?', ['The **same data stored in more than one place**.', 'It wastes space, and if one copy is changed and the other isn\'t, the data **doesn\'t match**.']],
        [4, 'Give four advantages of a DBMS.', ['**Organised storage**, so data is found quickly.', 'Less **redundancy**.', 'Data can be **shared** between programs.', '**Security**, with passwords. (Consistency, accuracy and analysis also count.)']],
        [4, 'Explain primary key, foreign key, candidate key and alternate key.', ['**Primary key**: identifies each record in its table.', '**Foreign key**: points to the primary key of **another** table.', '**Candidate key**: any field that could be the primary key.', '**Alternate key**: a candidate that **wasn\'t chosen**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Rows and columns have names',
                say: ['Your contacts list is a small database. Each person has a name and a number. In a database, a **row** is a record, and a **column** is a field.', 'Here are three pupils. Find the parts.'],
                see: { kind: 'table', head: ['Roll no', 'Name', 'City'], rows: [[1, 'Asha', 'Chennai'], [2, 'Ravi', 'Salem'], [3, 'Asha', 'Madurai']], asks: [['Tap any record.', 'row', undefined, 'A record is a whole row: everything about one pupil.'], ['Tap the field City.', 'col', 2, 'A field is a whole column: one detail about everybody.'], ['Tap the data value that says where Ravi lives.', 'cell', [1, 2], 'One box is one data value.']], done: 'Row, column, box: record, field, value.' },
                ask: ['How many records and fields does this table have?', ['3 records, 3 fields', '9 records, 1 field', '4 records, 2 fields', '1 record, 9 fields'], 0, 'Count the rows with pupils, then the columns.', 'Three pupils, and three details about each. The heading isn\'t a record.']
            },
            {
                title: 'The one that never repeats',
                say: ['There are two pupils called Asha. If the teacher says "give Asha 10 marks", which one is it?', 'A table needs a field that is **never repeated and never empty**: the **primary key**.'],
                see: { kind: 'table', head: ['Name', 'Class', 'Admission no'], rows: [['Asha', 10, 'A101'], ['Ravi', 10, 'A102'], ['Asha', 10, 'A103']], asks: [['Tap the best primary key.', 'col', 2, 'Every admission number is different, so it always finds exactly one pupil.'], ['Tap a field where every value is the same.', 'col', 1, 'Class can\'t tell these pupils apart.']], done: 'Unique and never empty: that is a primary key.' },
                ask: ['Which of these would be a good primary key for bank customers?', ['First name', 'Account number', 'City', 'Age'], 1, 'Which one belongs to only one customer?', 'No two customers have the same account number.']
            },
            {
                title: 'Joining two tables',
                say: ['Marks are in another table. It doesn\'t repeat the names and addresses. It only has the **admission number**, and that leads back to the right pupil.', 'In the marks table, this field is called a **foreign key**. Tap the boxes.'],
                see: { kind: 'flow', start: 'Tap a box to read about it.', rows: [{ items: [{ name: 'Pupils', formula: 'Admission no, Name', about: 'Admission no is the primary key here. Each number appears once.' }] }, { arrow: 'the same field in both', items: [{ name: 'Marks', formula: 'Roll no, Maths, Admission no', about: 'Roll no is the primary key here. Admission no is the foreign key: it points to the table Pupils.' }] }] },
                ask: ['Asha moves to a new city. In how many tables do you change it?', ['In all of them', 'Only in Pupils', 'In Marks', 'In none'], 1, 'Where is her city stored?', 'The city is only in Pupils. Stored once means changed once, so there is no redundancy.']
            },
            {
                title: 'Three ways to organise',
                say: ['Before tables, databases were built like trees or webs. These are **data models**.', 'Match each description with its model.'],
                see: { kind: 'sort', groups: ['Hierarchical', 'Network', 'Relational'], items: [['Like a family tree', 0, 'Each record hangs below one other.'], ['Tables with common fields', 2, 'The tables are related.'], ['Many records linked to one master', 1, 'More links than a tree has.'], ['E. F. Codd, 1970', 2, 'He suggested the relational model.'], ['A record has only one parent', 0, 'That makes it a tree.']], done: 'Tree, web, tables. Tables are the most used today.' },
                ask: ['LibreOffice Base works with tables joined by common fields. Which model is that?', ['Hierarchical', 'Network', 'Relational', 'None'], 2, 'The tables have a relation.', 'Base is a relational DBMS.']
            },
            {
                title: 'Who does what?',
                say: ['A database has four kinds of objects, and each has its own job. **Tables** store, **forms** enter, **queries** ask, **reports** present.', 'Which one would you use?'],
                see: { kind: 'sort', groups: ['Form', 'Query', 'Report'], items: [['Type in a new pupil', 0, 'A friendly screen for entering data.'], ['Who has more than 90 marks?', 1, 'It is a question.'], ['A neat page for the principal', 2, 'Made for reading and printing.'], ['List everyone from Salem', 1, 'You ask for some of the records.'], ['A screen with boxes and buttons', 0, 'That is how forms look.']], done: 'And all of them get their data from the tables.' },
                ask: ['Where is the data really stored?', ['In the form', 'In the report', 'In the table', 'In the query'], 2, 'The other three only show it or change it.', 'Tables hold the data. The rest work with it.']
            }
        ],
        recap: ['A **record** is a row, and a **field** is a column.', '**Primary key**: never repeated, never empty. **Foreign key**: points to another table.', 'Three models: **hierarchical, network, relational**.', 'Tables **store**, forms **enter**, queries **ask**, reports **present**.']
    }
});

LearnAdd('it', {
    id: '9',
    notes: [
        { heading: 'Data types' },
        { table: [['Type', 'For', 'Example'], ['**VARCHAR** (Text)', 'Text up to a set length. It uses only the space it needs', 'Name, address'], ['**CHAR** (Text fix)', 'Text with a **fixed** length', 'Passport number'], ['**LONGVARCHAR** (Memo)', 'Long text', 'A description'], ['**INTEGER**, TINYINT, BIGINT', 'Whole numbers', 'Age, points'], ['**DECIMAL**, FLOAT, DOUBLE', 'Numbers with decimals', 'Height'], ['**DATE**, TIME, TIMESTAMP', 'Date, time, or both', 'Date of birth'], ['**BOOLEAN**', 'Only **two** values: yes or no', 'Fee paid?'], ['**BINARY**', 'Pictures and sounds', 'Photo']] },
        { trap: 'Phone numbers and PINs are **text**. You never add them up, and a zero at the front would be lost.' },
        { heading: 'Making a database' },
        { point: 'Open Base. The **Database Wizard** starts: choose **Create a new database**, press Finish and save. The file ends in **.odb**.' },
        { point: 'The window: **Database pane** on the left (Tables, Queries, Forms, Reports), **Tasks pane** on top, **Object area** below.' },
        { heading: 'Making a table' },
        { table: [['Way', 'Good for'], ['**Wizard**', 'Quick. You choose from ready-made tables and fields'], ['**Design View**', 'Flexible. You type each field name, its type and its properties']] },
        { point: 'Primary key: in Design View, **right-click** the grey box before the field and choose **Primary Key**. A key appears.' },
        { heading: 'Working with records' },
        { point: 'Double-click the table to open **Datasheet View**, where you type data. **Tab** moves to the next field.' },
        { point: '**Sort** puts records in order, ascending or descending, by one field or more.' }
    ],
    cards: [
        ['Data type', 'The kind of data a field can hold'],
        ['VARCHAR', 'Text up to a set length'],
        ['CHAR', 'Text with a fixed length'],
        ['BOOLEAN', 'Only two values, such as yes and no'],
        ['BINARY', 'For pictures and sounds'],
        ['TIMESTAMP', 'Date and time together'],
        ['Design View', 'Where you build a table: fields, types, properties'],
        ['Datasheet View', 'Where you type the records'],
        ['.odb', 'The extension of a Base file']
    ],
    questions: [
        ['Which type would you choose for "Has paid the fee?"', ['Date', 'Boolean', 'Memo', 'Decimal'], 1, 'There are only two answers.'],
        ['Why should a phone number be stored as text?', ['It is long', 'Numbers can\'t be sorted', 'You don\'t calculate with it, and a 0 at the front would be lost', 'Base has no numbers'], 2, 'It is a label made of digits, not an amount.'],
        ['Which type is for a passport number with a fixed length?', ['CHAR', 'DATE', 'BINARY', 'FLOAT'], 0, 'CHAR always stores exactly the length you set.'],
        ['Where do you build a table field by field?', ['Datasheet View', 'Print View', 'Form View', 'Design View'], 3, 'There you type the names, types and properties.'],
        ['Where do you type the records?', ['Design View', 'Datasheet View', 'The Tasks pane', 'The title bar'], 1, 'Double-click the table to open it.'],
        ['Which key moves to the next field?', ['Esc', 'F11', 'Tab', 'Delete'], 2, 'After the last field, it goes to the next record.'],
        ['How do you know which field is the primary key in Design View?', ['It has a key sign', 'It is red', 'It is the longest', 'It is at the bottom'], 0, 'The sign is in front of the field name.'],
        ['Which type stores the date and the time together?', ['DATE', 'TIME', 'BOOLEAN', 'TIMESTAMP'], 3, 'DATE has no time, and TIME has no date.'],
        ['What does the Database pane show?', ['Your files', 'Tables, queries, forms and reports', 'The menus', 'The records'], 1, 'It is on the left side of the window.'],
        ['You want the highest points first. What do you choose?', ['Sort Ascending', 'Filter', 'Sort Descending', 'Save As'], 2, 'Descending goes from big to small.']
    ],
    written: [
        [2, 'What is a data type? Give two examples.', ['It says what **kind of data** a field can hold.', 'Examples: **VARCHAR** for names, **DATE** for a date of birth.']],
        [2, 'How is CHAR different from VARCHAR?', ['**CHAR** has a **fixed** length, good for licence numbers.', '**VARCHAR** stores text **up to** a length, and uses only the space it needs.']],
        [2, 'How is Design View different from Datasheet View?', ['**Design View** is for building the table: fields, types and properties.', '**Datasheet View** is for **entering and seeing the records**.']],
        [4, 'Write the steps to make a table in Design View.', ['Choose Tables, then **Create Table in Design View**.', 'Type each **field name**, and choose its **type** and properties.', '**Right-click** the main field and choose **Primary Key**.', '**Save** it with a name.']],
        [4, 'Choose a data type for each field, and say why: Name, Points, Date of birth, Photo.', ['Name: **VARCHAR**, because it is text and its length changes.', 'Points: **INTEGER**, because they are whole numbers you add up.', 'Date of birth: **DATE**.', 'Photo: **BINARY**, which is for pictures and sounds.']]
    ],
    lesson: {
        steps: [
            {
                title: 'What kind of data is it?',
                say: ['Before you fill a table, you tell Base what each field will hold: text, a number, a date, or yes and no. This is its **data type**.', 'Be careful with digits. Do you ever **add up** phone numbers?'],
                see: { kind: 'sort', groups: ['Text', 'Number', 'Yes or no'], items: [['Name', 0, 'Letters.'], ['Points', 1, 'You add them up.'], ['Phone number', 0, 'You never calculate with it, and it may start with 0.'], ['Fee paid?', 2, 'Only two answers.'], ['Goals scored', 1, 'An amount.'], ['PIN code', 0, 'It is a label made of digits.'], ['Member of the team?', 2, 'Boolean: true or false.']], done: 'If you calculate with it, it is a number. If not, digits are text too.' },
                ask: ['Which type fits an Aadhaar number?', ['INTEGER', 'Text', 'BOOLEAN', 'DATE'], 1, 'Would you ever add two of them?', 'It is a label made of digits, so text is right.']
            },
            {
                title: 'Make a database',
                say: ['Ruhi has to keep the results of Sports Day. She opens Base, and a **wizard** asks her a few questions.', 'Go along with her.'],
                see: { kind: 'cycle', once: true, centre: 'New database', button: 'Open Base', start: 'Press the button to start.', items: [{ name: 'Create', about: 'choose Create a new database.' }, { name: 'Register?', about: 'registering lets other LibreOffice programs use it. Ruhi says no for now.' }, { name: 'Finish', about: 'Base asks for a name, and she types Sports Day.' }, { name: 'Saved', about: 'the file is Sports Day.odb, and the main window opens.' }] },
                ask: ['What is the extension of her file?', ['.ods', '.odt', '.odb', '.ott'], 2, 'b for Base.', '.odb is a database. .ods is a spreadsheet.']
            },
            {
                title: 'Plan the table',
                say: ['In **Design View** you don\'t type any results yet. You type the **names of the fields**, and choose a type for each one.', 'This is Ruhi\'s plan. Something has to be the primary key.'],
                see: { kind: 'table', head: ['Field name', 'Field type'], rows: [['EventID', 'Text (fix)'], ['Event name', 'Text'], ['Event date', 'Date'], ['Points', 'Integer']], asks: [['Tap the field that should be the primary key.', 'row', 0, 'Yes. Two events can have the same name, but never the same EventID.'], ['Tap the field you can add up.', 'row', 3, 'Right, that is why its type is Integer.']], done: 'Right-click the field, choose Primary Key, and a small key appears.' },
                ask: ['Where do you type the real results?', ['Design View', 'Datasheet View', 'The wizard', 'The Tasks pane'], 1, 'Double-click the finished table.', 'Datasheet View shows the records, and there you type them.']
            },
            {
                title: 'Put them in order',
                say: ['The results are in, but all mixed up. **Sorting** puts them in order: **ascending** goes up, **descending** goes down.', 'Here is the table, sorted by points. Which way was it done?'],
                see: { kind: 'table', head: ['Event', 'Winner', 'Points'], rows: [['Long jump', 'Meena', 48], ['100 m', 'Arun', 40], ['High jump', 'Zoya', 35]], asks: [['Tap the field that it is sorted by.', 'col', 2, 'Yes. 48, 40, 35 goes down, so it is descending.'], ['Tap the record that would be first in ascending order.', 'row', 2, 'Right. Ascending starts with the smallest, 35.']], done: 'Ascending: small to big, or A to Z. Descending: the other way.' },
                ask: ['You want names from A to Z. Which one do you choose?', ['Sort Descending', 'Sort Ascending', 'Filter', 'Delete'], 1, 'A comes first, then it goes up.', 'Ascending works for letters too.']
            }
        ],
        recap: ['Choose a **type** for every field. Digits you don\'t add up are **text**.', '**Design View** builds the table, **Datasheet View** holds the records.', 'Right-click a field to make it the **primary key**.', '**Ascending** goes up, **descending** goes down.']
    }
});

LearnAdd('it', {
    id: '10',
    notes: [
        { heading: 'Changing a table' },
        { point: 'Right-click the table: **Edit** opens Design View, and **Rename**, **Copy** and **Delete** do what they say.' },
        { heading: 'Relationships' },
        { point: 'A **relationship** joins two tables. Both need a **common field** with the **same data type**.' },
        { table: [['Table', 'What it is'], ['**Master table**', 'The common field is its **primary key**. Fill this one first'], ['**Transaction table**', 'The common field is its **foreign key**']] },
        { table: [['Type', 'Meaning', 'Example'], ['**One-to-one**', 'One record matches only one', 'Citizen and Aadhaar card'], ['**One-to-many**', 'One record matches many. The most common type', 'Class teacher and pupils'], ['**Many-to-many**', 'Many match many', 'Customers and products']] },
        { point: 'Make one: **Tools > Relationships**, add both tables, then **drag** the common field from one to the other. The line has **1** on one side and **n** on the other.' },
        { heading: 'Why relate tables?' },
        { point: 'Less **redundancy**, no **invalid data** in the joined field, and changes in the master table **reach the other table**.' },
        { heading: 'Referential integrity' },
        { point: 'Every foreign key must **exist in the master table**. No pupil, no marks. The DBMS checks this.' },
        { table: [['Option', 'When you change or delete the master record'], ['**No action**', 'Not allowed while related records exist. This is the default'], ['**Update cascade**', 'The related records change too'], ['**Set NULL**', 'The foreign key becomes empty'], ['**Set default**', 'The foreign key gets a fixed value']] }
    ],
    cards: [
        ['Relationship', 'A link between two tables through a common field'],
        ['Master table', 'The one where the common field is the primary key'],
        ['Transaction table', 'The one where the common field is the foreign key'],
        ['One-to-many', 'One record matches many records in the other table'],
        ['Many-to-many', 'Many records match many records in the other table'],
        ['Referential integrity', 'Every foreign key must exist in the master table'],
        ['No action', 'You can\'t delete a master record that is still used'],
        ['Update cascade', 'Changes in the master reach the related records'],
        ['Set NULL', 'The related field becomes empty']
    ],
    questions: [
        ['What do two tables need before you can relate them?', ['The same name', 'A common field', 'The same number of records', 'A report'], 1, 'The field must have the same data type in both.'],
        ['One class teacher, many pupils. Which relationship is it?', ['One-to-one', 'Many-to-many', 'One-to-many', 'None'], 2, 'One record on one side, many on the other.'],
        ['A person and their passport. Which relationship is it?', ['One-to-one', 'One-to-many', 'Many-to-many', 'None'], 0, 'One person has one passport, and it belongs to one person.'],
        ['Which menu has Relationships?', ['File', 'Edit', 'View', 'Tools'], 3, 'Tools > Relationships.'],
        ['How do you join the tables in the Relationship window?', ['Right-click both', 'Drag the common field from one to the other', 'Type a formula', 'Press F5'], 1, 'A line appears between them.'],
        ['Which table do you fill first?', ['The transaction table', 'It makes no difference', 'The master table', 'Both together'], 2, 'The other one can only use values that exist here.'],
        ['You enter marks for admission number 999, but no such pupil exists. What does the DBMS do?', ['Refuses it', 'Adds a pupil', 'Deletes the table', 'Nothing'], 0, 'Referential integrity doesn\'t allow it.'],
        ['Which option is the default?', ['Update cascade', 'Set NULL', 'Set default', 'No action'], 3, 'You can\'t delete a master record that is still used.'],
        ['You delete a pupil, and want their marks record to stay with an empty admission number. Which option?', ['No action', 'Set NULL', 'Update cascade', 'Set default'], 1, 'NULL means empty.'],
        ['Shops sell many products, and each product is sold in many shops. Which relationship is it?', ['One-to-one', 'One-to-many', 'Many-to-many', 'None'], 2, 'Many on both sides.']
    ],
    written: [
        [2, 'What is referential integrity?', ['Every **foreign key value must exist** in the master table.', 'For example, you can\'t enter marks for a pupil who isn\'t in the pupils table.']],
        [2, 'Give two advantages of relating tables.', ['It reduces **redundancy**.', 'It stops **invalid data** in the joined field. (Changes also reach the other table.)']],
        [2, 'How is a master table different from a transaction table?', ['In the **master table**, the common field is the **primary key**.', 'In the **transaction table**, it is the **foreign key**, and its values must exist in the master.']],
        [4, 'Explain the three types of relationships, with an example of each.', ['**One-to-one**: a person and their passport.', '**One-to-many**: a class teacher and pupils.', '**Many-to-many**: customers and products.', 'The type depends on **how many records match** on each side.']],
        [4, 'Explain the four options that keep referential integrity.', ['**No action**: the change isn\'t allowed while related records exist.', '**Update cascade**: related records change too.', '**Set NULL**: the foreign key becomes empty.', '**Set default**: it gets a fixed value.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Why two tables?',
                say: ['Ruhi has 50 events, and each belongs to a category with a teacher in charge. Should she write the teacher\'s name 50 times?', 'Better: one table for categories, one for events, and a **common field** to join them.'],
                see: { kind: 'table', head: ['EventID', 'Event', 'CategoryID'], rows: [['E1', '100 m', 'C1'], ['E2', 'Long jump', 'C1'], ['E3', 'Chess', 'C2']], asks: [['Tap the primary key of this table.', 'col', 0, 'Each EventID appears only once.'], ['Tap the field that leads to the table of categories.', 'col', 2, 'CategoryID is the foreign key. C1 appears twice here, and that is fine.']], done: 'The teacher\'s name is stored once, with the category.' },
                ask: ['The teacher of C1 changes. How many records do you change?', ['50', 'One', 'Two', 'None'], 1, 'Where is the teacher stored?', 'Only the record C1 in the table of categories.']
            },
            {
                title: 'One or many?',
                say: ['Relationships come in three kinds. Ask twice: how many on **this** side for one on **that** side? And the other way round?', 'Sort these pairs.'],
                see: { kind: 'sort', groups: ['One-to-one', 'One-to-many', 'Many-to-many'], items: [['Person and passport', 0, 'One each way.'], ['Mother and children', 1, 'One mother, maybe many children.'], ['Pupils and clubs', 2, 'A pupil can join many clubs, and a club has many pupils.'], ['Country and capital', 0, 'One capital each.'], ['Class and its pupils', 1, 'A class has many pupils, and each pupil is in one class.'], ['Customers and products', 2, 'Many on both sides.']], done: 'Always ask in both directions.' },
                ask: ['Teams and matches: a team plays many matches, and a match has two teams. What is it?', ['One-to-one', 'One-to-many', 'Many-to-many', 'No relationship'], 2, 'Ask in both directions.', 'More than one on both sides, so it is many-to-many.']
            },
            {
                title: 'Draw the line',
                say: ['Now join the tables. Base has a window where you can **see** them, and you drag the common field across.', 'First find it in the menus.'],
                see: { kind: 'clicks', app: 'Base', task: 'Join two tables', path: ['Tools', 'Relationships...'], lists: [['Relationships...', 'User Administration...', 'SQL...', 'Macros', 'Options...']], done: 'Add both tables, then drag CategoryID from one to the other. A line appears, with 1 and n at its ends.' },
                ask: ['The line has 1 at one end and n at the other. What does n mean?', ['None', 'Many', 'New', 'Name'], 1, 'One category has how many events?', 'n means many, so this is a one-to-many relationship.']
            },
            {
                title: 'No pupil, no marks',
                say: ['Somebody types marks for a pupil who doesn\'t exist. Or deletes a pupil who still has marks. Now the tables don\'t match.', 'The rule against this is **referential integrity**. You choose what happens when a master record is deleted.'],
                see: { kind: 'flow', start: 'You delete a pupil who still has marks. Tap an option.', rows: [{ items: [{ name: 'Delete pupil A101', formula: 'in the master table', about: 'The table Marks still has a record with A101.' }] }, { arrow: 'what should happen?', items: [{ name: 'No action', formula: 'default', about: 'Base says no. First remove the marks, then the pupil.' }, { name: 'Update cascade', formula: 'together', about: 'The marks record is changed or removed too.' }, { name: 'Set NULL', formula: 'empty', about: 'The marks stay, but their admission number becomes empty.' }, { name: 'Set default', formula: 'fixed value', about: 'The admission number becomes a value you chose before.' }] }] },
                ask: ['Who checks referential integrity?', ['The user', 'The DBMS', 'The printer', 'Nobody'], 1, 'You only choose the option once.', 'The DBMS checks it every time, so you can\'t forget.']
            }
        ],
        recap: ['Tables are joined by a **common field** with the **same type**.', '**One-to-one, one-to-many, many-to-many**: ask in both directions.', 'The **master** is filled first. Its key is the other table\'s **foreign key**.', '**Referential integrity**: a foreign key must exist in the master table.']
    }
});

LearnAdd('it', {
    id: '11',
    notes: [
        { point: 'A **query** is a question you ask a database. It shows only the **fields and records** you want, from **one or more tables**.' },
        { point: 'You say three things: which **table**, which **fields**, and which **condition** (criterion).' },
        { point: 'A query is **saved**, and you can run it as often as you like. It always shows the newest data.' },
        { heading: 'Three ways to make one' },
        { table: [['Way', 'Good to know'], ['**Wizard**', 'Asks step by step. At most **3** conditions'], ['**Design View**', 'More flexible. The tables are on top, the grid is below'], ['**SQL View**', 'You write the command yourself']] },
        { heading: 'The rows of the design grid' },
        { table: [['Row', 'What it does'], ['**Field**, Table', 'Which field, from where'], ['**Alias**', 'A friendlier heading for the result'], ['**Sort**', 'Ascending or descending'], ['**Visible**', 'Tick it to show the field'], ['**Function**', 'Sum, Average, Minimum, Maximum, Count, Group'], ['**Criterion**', 'The condition, such as > 50']] },
        { point: 'Run a query with **F5**.' },
        { point: 'To change one: right-click it and choose **Edit**.' },
        { point: '**Group** makes groups. Group by category and take the Average of points, and you get one average for each category.' },
        { trap: 'Untick Visible, and the field still works in the condition. You just don\'t see it.' }
    ],
    cards: [
        ['Query', 'A question asked from a database'],
        ['Criterion', 'The condition a record has to meet'],
        ['Alias', 'Another name for a field, shown as the heading of the result'],
        ['Shortcut to run a query', 'F5'],
        ['Visible box', 'Decides if a field is shown in the result'],
        ['Group', 'Puts records with the same value together, for sums and averages'],
        ['Three ways to make a query', 'Wizard, Design View, SQL View']
    ],
    questions: [
        ['What is a query?', ['A table', 'A question asked from a database', 'A printed page', 'A kind of key'], 1, 'It finds the records you want.'],
        ['Which key runs a query?', ['F5', 'F11', 'Esc', 'Tab'], 0, 'Or press the Run Query button.'],
        ['Where do you write the condition in the design grid?', ['Alias', 'Sort', 'Visible', 'Criterion'], 3, 'For example > 50, or Athletics.'],
        ['What is an alias?', ['A password', 'A second table', 'A friendlier heading for a field', 'A wrong answer'], 2, 'Winner can be shown as Winner Name.'],
        ['How many conditions can you give in the wizard, at most?', ['1', '3', '5', '10'], 1, 'Use Design View if you need more.'],
        ['How many ways are there to make a query in Base?', ['One', 'Two', 'Four', 'Three'], 3, 'Wizard, Design View and SQL View.'],
        ['You want the average points of each category. Which two functions?', ['Group and Average', 'Sum and Count', 'Sort and Alias', 'Minimum and Maximum'], 0, 'Group by category, and take the Average of points.'],
        ['You untick Visible for a field. What happens?', ['It is deleted', 'The query stops', 'It is used but not shown', 'It is sorted'], 2, 'Its condition still works.'],
        ['A query can use', ['only one table', 'one or more tables', 'only reports', 'only numbers'], 1, 'The tables need a relationship.'],
        ['Which condition finds pupils with at least 90 marks?', ['< 90', '= 90', '> 90', '>= 90'], 3, 'At least 90 means 90 counts too.']
    ],
    written: [
        [2, 'What is a query? Give one example.', ['A **question** asked from a database.', 'Example: show the names of pupils with **more than 50 marks**.']],
        [2, 'What are Alias and Criterion used for in the design grid?', ['**Alias** gives a field a friendlier **heading** in the result.', '**Criterion** is the **condition** that records must meet.']],
        [2, 'Name the three ways to create a query in Base.', ['Using the **Wizard** and in **Design View**.', 'In **SQL View**.']],
        [4, 'Write the steps to create a query in Design View.', ['Choose Queries, then **Create Query in Design View**, and **add the tables**.', '**Double-click** the fields you want.', 'Type the condition in the **Criterion** row, and choose a **sort** order if you like.', 'Press **F5** to run it, then **save** it.']],
        [4, 'How would you find the average points of every category with a query?', ['Open **Design View**, and add the tables **Events and EventCategory**.', 'Add the fields **Category Name** and **Points**.', 'Choose **Group** under Category Name, and **Average** under Points.', 'Run it with **F5**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Ask your database',
                say: ['Ruhi has 200 results. The principal asks: who got more than 40 points? She could read all 200. Or she could **ask the database**.', 'Slide the condition, and watch which records pass.'],
                see: { kind: 'sheet', formula: 'Points > your number', slides: [{ id: 'p', label: 'Points more than', from: 20, to: 50, step: 5, start: 20 }], cells: v => [['Winner', 'Points'], ...[['Meena', 48], ['Arun', 40], ['Zoya', 35], ['Kabir', 27]].map(r => (r[1] > v.p ? r : ['not shown', '']))], mark: [-1, -1], words: v => { const n = [48, 40, 35, 27].filter(p => p > v.p).length; return `The criterion is > ${v.p}. ${n === 0 ? 'No record passes.' : n === 1 ? 'One record passes.' : `${n} records pass.`}${v.p === 40 ? ' Arun has exactly 40, and that isn\'t more than 40.' : ''}`; } },
                ask: ['Arun has 40 points, and you want him in the list too. Which criterion?', ['> 40', '>= 40', '< 40', '= 48'], 1, '40 itself has to count.', '>= means greater than or equal to.']
            },
            {
                title: 'Table, fields, condition',
                say: ['Every query needs the same three things. **Where** to look, **what** to show, and **which** records.', 'Here is the grid for "names of winners in Athletics". Find the parts.'],
                see: { kind: 'table', head: ['Row', 'First field', 'Second field'], rows: [['Field', 'Winner', 'Category Name'], ['Alias', 'Winner Name', ''], ['Sort', 'ascending', ''], ['Visible', 'yes', 'no'], ['Criterion', '', 'Athletics']], asks: [['Tap the condition.', 'cell', [4, 2], 'Only records with the category Athletics are shown.'], ['Tap the friendlier heading.', 'cell', [1, 1], 'The result says Winner Name at the top, and not just Winner.'], ['Tap what hides the category in the result.', 'cell', [3, 2], 'It is used for the condition, but not shown.']], done: 'Now press F5, and the query runs.' },
                ask: ['The winners should be listed from A to Z. Which row do you use?', ['Alias', 'Visible', 'Sort', 'Criterion'], 2, 'It is about order.', 'Sort, ascending.']
            },
            {
                title: 'Wizard or Design View?',
                say: ['The **wizard** asks you one thing after another. **Design View** shows everything at once and can do more.', 'Which one fits?'],
                see: { kind: 'sort', groups: ['Wizard', 'Design View'], items: [['My very first query', 0, 'It leads you step by step.'], ['I need five conditions', 1, 'The wizard takes three at most.'], ['Change a query I saved', 1, 'Right-click, then Edit.'], ['Questions, one after another', 0, 'That is what a wizard does.'], ['See all tables and fields at once', 1, 'The tables are on top, and the grid is below.']], done: 'Start with the wizard, then move to Design View.' },
                ask: ['What is the third way, where you write the command yourself?', ['SQL View', 'Form View', 'Print View', 'Page Style'], 0, 'It has three letters.', 'SQL is the language databases understand.']
            },
            {
                title: 'Let it calculate',
                say: ['Queries can also count and add. First make **groups**, then choose what to work out for each group.', 'Follow it for the average points of each category.'],
                see: { kind: 'cycle', once: true, centre: 'Group and average', button: 'Start', start: 'Press the button to build the query.', items: [{ name: 'Two fields', about: 'add Category Name and Points.' }, { name: 'Group', about: 'choose Group under Category Name. All Athletics records go together.' }, { name: 'Average', about: 'choose Average under Points.' }, { name: 'F5', about: 'one line for each category, with its average.' }] },
                ask: ['You want to know how many events each category has. Which function goes with Group?', ['Average', 'Count', 'Maximum', 'Sum'], 1, 'How many means...', 'Count counts the records in each group.']
            }
        ],
        recap: ['A **query** asks for some records: table, fields, condition.', '**Criterion** is the condition, **alias** the heading, **visible** shows or hides.', '**F5** runs it. Three ways: **wizard, Design View, SQL View**.', '**Group** with Sum, Average or Count works things out for each group.']
    }
});

LearnAdd('it', {
    id: '12',
    notes: [
        { heading: 'Forms: for entering data' },
        { point: 'A **form** is a friendly screen for typing and changing records. What you type goes into the **table**.' },
        { point: 'Each **field control** has a **label** (the name) and a **text box** (where you type).' },
        { point: 'Two ways to make one: the **wizard**, or **Design View**. The wizard lets you choose the fields, the layout, the border and a name. A form inside a form is a **subform**.' },
        { table: [['To do this', 'Do this'], ['Select only the label or only the box', '**Ctrl + click**'], ['Change a label', 'Right-click > **Control Properties** > Label'], ['Add a tool tip', 'Control Properties > **Help Text**'], ['Add a drop-down calendar', 'Date field > Control Properties > **DropDown: Yes**'], ['Change the background', 'Right-click the form > **Page Style** > Area'], ['Switch between design and use', 'The **Design Mode** button']] },
        { point: 'The **Records toolbar** at the bottom moves between records, and adds, saves and deletes them.' },
        { heading: 'Reports: for showing data' },
        { point: 'A **report** shows data from a **table or a query** in a neat layout, ready to print.' },
        { point: 'The **Report Wizard** asks for fields, labels, groups, sorting and a layout (landscape or portrait).' },
        { table: [['Type', 'What happens when the data changes'], ['**Dynamic**', 'The report changes too. This is the default'], ['**Static**', 'It stays as it was']] },
        { remember: 'Forms bring data in. Reports send it out.' },
        { trap: 'Your report needs fields from several tables? Make a query first, then build the report from it.' }
    ],
    cards: [
        ['Form', 'A friendly screen for entering and changing records'],
        ['Report', 'A neat layout for showing or printing data'],
        ['Label', 'The text that says what goes in the box'],
        ['Tool tip (Help Text)', 'A small message that appears when you point at a control'],
        ['Subform', 'A form inside a form'],
        ['Records toolbar', 'Moves between records, and adds, saves and deletes them'],
        ['Dynamic report', 'Changes when the data changes'],
        ['Static report', 'Stays as it was when you made it']
    ],
    questions: [
        ['What is a form for?', ['Printing', 'Entering and changing records', 'Joining tables', 'Writing macros'], 1, 'It is easier than typing in a big table.'],
        ['Where is the data stored that you type in a form?', ['In the table', 'In the form', 'In the report', 'In the query'], 0, 'The form is only the front.'],
        ['Which two parts does a field control have?', ['Row and column', 'Key and lock', 'Header and footer', 'Label and text box'], 3, 'The label says what to type, and the box is where you type it.'],
        ['Which property adds a tool tip?', ['Font', 'Date Format', 'Help Text', 'Width'], 2, 'It is in the Control Properties.'],
        ['You want to move only the label, not its box. How do you select it?', ['Ctrl + click', 'Double-click', 'F5', 'Shift + Tab'], 0, 'A normal click selects both.'],
        ['What is a report made from?', ['Only forms', 'A table or a query', 'Only macros', 'A picture'], 1, 'If you need several tables, make a query first.'],
        ['Your report should always show the newest data. Which type?', ['Static', 'Landscape', 'Tabular', 'Dynamic'], 3, 'Static would stay as it was.'],
        ['What is a form inside a form called?', ['A query', 'A label', 'A subform', 'A frame'], 2, 'The wizard asks if you want one.'],
        ['Which button switches between designing and using a form?', ['Design Mode', 'Save Record', 'Next Record', 'Sort'], 0, 'It is on the Form Controls toolbar.'],
        ['You want results listed by category in a report. Which step of the wizard?', ['Layout', 'Grouping', 'Labels', 'Name'], 1, 'Put CategoryID in the Groupings list.']
    ],
    written: [
        [2, 'What is a form? Why is it better than typing into the table?', ['A **friendly screen for entering records**.', 'It shows **one record at a time** with clear labels, so there are fewer mistakes.']],
        [2, 'How is a form different from a report?', ['A **form** is for **entering and changing** data.', 'A **report** is for **showing and printing** it.']],
        [2, 'How is a static report different from a dynamic one?', ['A **static** report stays as it was.', 'A **dynamic** report **changes when the data changes**. It is the default.']],
        [4, 'Write the steps to create a form with the wizard.', ['Choose Forms, then **Use Wizard to Create Form**.', 'Choose the **table**, and move the **fields** you want to the right.', 'Choose the **layout** and the **style**.', 'Type a **name**, and press **Finish**.']],
        [4, 'Write the steps to create a report with the wizard.', ['Choose Reports, then **Use Wizard to Create Report**.', 'Choose the **table or query** and its fields, and change the **labels** if you like.', 'Choose **groups**, **sorting** and a **layout**.', 'Type a name, choose **dynamic or static**, and press **Finish**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'In with a form, out with a report',
                say: ['Your grandmother wants to add a member to her club\'s database. A big table full of boxes scares her. A **form** shows one person at a time, with clear labels.', 'At the end of the year she needs a neat list to print: a **report**. Which one fits?'],
                see: { kind: 'sort', groups: ['Form', 'Report'], items: [['Type in a new member', 0, 'Data goes in.'], ['Print a list for a meeting', 1, 'Data goes out.'], ['Correct a phone number', 0, 'You change a record.'], ['Show totals for the principal', 1, 'Made for reading.'], ['Pick a date from a calendar', 0, 'A form can have helpful controls.'], ['Add a title and today\'s date on top', 1, 'Reports are laid out like a page.']], done: 'Forms bring data in, and reports send it out.' },
                ask: ['You type a new member into a form. Where is the record saved?', ['In the form', 'In the table', 'In the report', 'On paper'], 1, 'The form is only the front.', 'The table stores it. The form just makes typing easier.']
            },
            {
                title: 'Let the wizard build it',
                say: ['You don\'t have to draw a form yourself. The **wizard** asks a few things, and makes it.', 'Go through the questions once.'],
                see: { kind: 'cycle', once: true, centre: 'Form Wizard', button: 'Start the wizard', start: 'Press the button to start.', items: [{ name: 'Fields', about: 'choose the table, and press >> to take all its fields.' }, { name: 'Subform?', about: 'a form inside the form. Skip it if you don\'t need one.' }, { name: 'Layout', about: 'labels on the left, on top, or like a table.' }, { name: 'Style', about: 'pick a background colour and a border.' }, { name: 'Name', about: 'call it EventsForm, and press Finish.' }] },
                ask: ['What does >> do in the first step?', ['Goes to the end', 'Moves all fields to the form', 'Deletes the fields', 'Starts again'], 1, 'One > moves one field.', 'Two arrows move them all.']
            },
            {
                title: 'Make it kinder',
                say: ['A good form helps the person typing. Every part of it, called a **control**, has properties you can change: right-click and choose **Control Properties**.', 'Tap the boxes to see what helps.'],
                see: { kind: 'flow', start: 'Tap a box to read about it.', rows: [{ items: [{ name: 'Control Properties', formula: 'right-click', about: 'Ctrl + click first, if you want only the label or only the box.' }] }, { arrow: 'change one of these', items: [{ name: 'Label', formula: 'clear words', about: 'Change EventID to Event ID, so that people can read it.' }, { name: 'Help Text', formula: 'tool tip', about: 'A small message when you point at the box, such as: Enter the event number.' }, { name: 'DropDown', formula: 'calendar', about: 'Set it to Yes on a date field, and people pick the date instead of typing it.' }] }] },
                ask: ['People keep typing the date in the wrong order. What helps most?', ['A bigger font', 'DropDown: Yes, for a calendar', 'A new colour', 'A subform'], 1, 'What if they didn\'t have to type it at all?', 'With a calendar, they pick the day, and the order is always right.']
            },
            {
                title: 'A report that stays fresh',
                say: ['In the last step, the report wizard asks: **dynamic** or **static**? It sounds technical, but it is simple.', 'You made a report with 10 members. Tomorrow two more join. Tap both.'],
                see: { kind: 'flow', start: 'Tap a box to read about it.', rows: [{ items: [{ name: 'Report today', formula: '10 members', about: 'Made from the table Members.' }] }, { arrow: 'two members join', items: [{ name: 'Dynamic', formula: '12 members', about: 'It reads the table again each time, so the new ones are there. This is the default.' }, { name: 'Static', formula: 'still 10', about: 'It stays as it was, like a photo. Good for keeping a record of one day.' }] }] },
                ask: ['You want to keep the list exactly as it was on Sports Day. Which one?', ['Dynamic', 'Static', 'Portrait', 'Grouped'], 1, 'Which one is like a photo?', 'A static report never changes after you make it.']
            }
        ],
        recap: ['**Forms** bring data in, **reports** send it out. The data is always in the **table**.', 'A control has a **label** and a **text box**. **Ctrl + click** selects only one of them.', '**Help Text** adds a tool tip, and **DropDown** adds a calendar.', '**Dynamic** reports change with the data, **static** ones don\'t.']
    }
});
