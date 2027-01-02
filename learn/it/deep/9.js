// IT (CBSE Class 10, code 402): Starting with LibreOffice Base. How a page is written is explained in learn.js ("Lessons in pages").
LearnDeep('it', '9', [
    {
        title: 'Data types',
        see: 1,
        read: [
            'Before you type anything, you tell Base what **kind** of data each field holds.',
            ['Table', ['Type', 'For', 'Example'], ['**VARCHAR** (Text)', 'text **up to** a length. It uses only the space it needs', 'name'], ['**CHAR** (Text fix)', 'text with a **fixed** length', 'passport number'], ['**LONGVARCHAR** (Memo)', '**long** text', 'a description'], ['**INTEGER**, TINYINT, BIGINT', '**whole** numbers', 'age, points'], ['**DECIMAL**, FLOAT, DOUBLE', 'numbers with a **point**', 'height 1.62'], ['**DATE, TIME, TIMESTAMP**', 'date, time, or **both**', 'date of birth'], ['**BOOLEAN**', '**yes or no**', 'fee paid?'], ['**BINARY**', 'pictures and sounds', 'photo']],
            ['Careful', 'Phone numbers and PIN codes are **text**. You never add them up, and a **0 at the front** would be lost.'],
            ['Check', 'Which type is right for: Is this pupil in the team?', ['DATE', 'BINARY', 'DECIMAL', 'BOOLEAN'], 3, 'Only two answers: yes or no.']
        ],
        tell: ['Which data types are there?', [
            'Text: **VARCHAR, CHAR, LONGVARCHAR**.',
            'Numbers: **INTEGER, DECIMAL**.',
            '**DATE, TIME, TIMESTAMP**.',
            '**BOOLEAN** yes or no, **BINARY** pictures.',
            'Phone numbers are **text**.'
        ]]
    },
    {
        title: 'Make a database',
        see: 2,
        read: [
            '**Base** is the database program of LibreOffice. It is free and open source.',
            ['Order', 'The Database Wizard:', 'Open **Base**', 'Choose **Create a new database**, press Next', '**Register** it? Yes, if Calc and Writer should use it too', 'Press **Finish**, type a **name** and save. The file ends in **.odb**'],
            ['Table', ['Part of the window', 'What is there'], ['**Database pane**, on the left', 'Tables, Queries, Forms, Reports'], ['**Tasks pane**, on top', 'what you can do, such as Create Table in Design View'], ['**Object area**, below', 'the tables, queries and so on that you have made']],
            ['Check', 'What is the extension of a Base file?', ['.ods', '.odb', '.odt', '.ott'], 1, 'b for Base.']
        ],
        tell: ['How do you make a database in Base?', [
            'The **wizard**: create, register, finish, name.',
            'The file ends in **.odb**.',
            '**Database pane** left, **Tasks** on top, **Object area** below.',
            'Base is **free** and open source.'
        ]]
    },
    {
        title: 'Make a table',
        see: 3,
        read: [
            ['Table', ['Way', 'Good for'], ['**Wizard**', 'quick. Choose a ready-made table and its fields'], ['**Design View**', 'you decide everything: **names, types, properties**']],
            ['Order', 'In Design View:', 'Tables > **Create Table in Design View**', 'Type each **field name** and choose its **type**', 'Set the **properties** below: length, entry required, default value', '**Right-click** the grey box before the main field and choose **Primary Key**. A small key appears', '**Save** and give the table a name'],
            ['Words', ['Entry required', "The field **can't be left empty**"], ['Default value', 'What is filled in **by itself**']],
            ['Careful', "In Design View you don't type any **records** yet. You only plan the table."],
            ['Check', 'How do you see which field is the primary key?', ['It is red', 'It is the longest', 'A key sign stands in front of it', 'It is at the bottom'], 2, 'You set it with a right-click.']
        ],
        tell: ['How do you make a table?', [
            'With the **wizard** or in **Design View**.',
            '**Field name, type, properties**.',
            '**Right-click > Primary Key**.',
            '**Save** it with a name.'
        ]]
    },
    {
        title: 'Type, sort and change records',
        see: 4,
        read: [
            ['Order', 'Enter records:', '**Double-click** the table. **Datasheet View** opens', 'Type the first value and press **Tab** for the next field', 'After the last field a new record begins', 'The bar at the bottom moves to the **first, previous, next or last** record'],
            ['Table', ['You want to', 'You do'], ['**change** a value', 'click the box and type'], ['**delete** a record', 'right-click the grey box on the left > Delete Rows'], ['**sort**', 'click the column, then **Sort Ascending** or **Descending**'], ['sort by several fields', 'the **Sort** button, and choose the fields in order']],
            ['Table', ['Order', 'Means'], ['**Ascending**', 'small to big, **A to Z**, old to new'], ['**Descending**', 'big to small, **Z to A**']],
            ['Check', 'You want the highest points first. What do you choose?', ['Sort Ascending', 'Design View', 'Sort Descending', 'Primary Key'], 2, 'Descending goes down.']
        ],
        tell: ['How do you work with records?', [
            '**Double-click** opens Datasheet View.',
            '**Tab** goes to the next field.',
            'Right-click > **Delete Rows**.',
            '**Ascending** up, **descending** down.'
        ]]
    }
]);
