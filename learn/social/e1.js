// Economics chapter 1: Development. How this is written is explained in learn-data.js.
LearnAdd('social', {
    id: 'e1',
    notes: [
        { heading: 'Development means different things' },
        { point: 'Different people have **different goals**. What is development for one may **not be** for another, and may even **harm** them. An industrialist wants a dam for power. People whose land goes under water don\'t.' },
        { point: 'People want **more income**, and also **equal treatment, freedom, security and respect**. Money can\'t buy everything.' },
        { point: '**National development** means asking what is **fair for all**, and what helps the largest number of people.' },
        { heading: 'Comparing countries' },
        { point: 'Total income isn\'t enough, because countries have different populations. So we use **average income**, also called **per capita income**: {total income|population}.' },
        { point: 'The **World Bank** uses per capita income in the **World Development Report**. By this, India is a **low middle income** country.' },
        { trap: 'An average hides differences. Two countries can have the same average, while in one of them a single person has nearly all the money.' },
        { heading: 'More than income' },
        { table: [['State', 'Income per person, 2018-19', 'Infant mortality (2018)', 'Literacy (2017-18)'], ['**Haryana**', '₹2,36,147', '30', '82%'], ['**Kerala**', '₹2,04,105', '**7**', '**94%**'], ['**Bihar**', '₹40,982', '32', '62%']] },
        { point: '**Infant Mortality Rate (IMR)**: children who die before the age of **one**, out of every **1,000** born alive in a year.' },
        { point: '**Literacy rate**: how many people aged **7 and above** can read and write. **Net attendance ratio**: children of an age group who go to school, out of all the children of that age.' },
        { point: 'Kerala does better because it has good **public facilities**: hospitals, schools and ration shops.' },
        { point: '**UNDP** compares countries by **education, health and per capita income** in the **Human Development Report**. **Sri Lanka** is ahead of India.' },
        { point: '**BMI** = {weight in kg|(height in m)²}. For adults, below **18.5** is underweight and above **25** is overweight.' },
        { heading: 'Can it last?' },
        { point: '**Sustainable development**: growing without using up what future generations need.' },
        { point: '**Groundwater** is renewable, but we **overuse** it. **Crude oil** is non-renewable: it will run out.' },
        { remember: 'World Bank: income only. UNDP: income + health + education.' }
    ],
    cards: [
        ['Per capita income', 'Total income of a country divided by its population. Also called average income'],
        ['World Development Report', 'Brought out by the World Bank. Compares countries by per capita income'],
        ['Human Development Report', 'Brought out by UNDP. Compares education, health and income'],
        ['Infant Mortality Rate', 'Children who die before the age of one, out of 1,000 born alive in a year'],
        ['Literacy rate', 'The share of people aged 7 and above who can read and write'],
        ['Net attendance ratio', 'Children of an age group attending school, out of all children of that age'],
        ['BMI', 'Weight in kg divided by the square of height in metres'],
        ['Why average income can mislead', 'It doesn\'t show how the money is shared'],
        ['Why Kerala has a low IMR', 'It has good basic health and education facilities'],
        ['Public facilities', 'Services provided for everyone, like schools, hospitals, water and ration shops'],
        ['Why groundwater can run out', 'It is taken out faster than rain can refill it'],
        ['National development', 'Thinking about what is fair and useful for all the people'],
        ['PDS', 'Public Distribution System: ration shops that sell food at low prices']
    ],
    questions: [
        ['Average income is found by dividing total income by', ['The population', 'The number of families', 'The number of states', 'The number of workers'], 0, 'It is also called per capita income.'],
        ['The World Development Report is brought out by', ['UNDP', 'The World Bank', 'The WTO', 'The RBI'], 1, 'It compares countries by per capita income.'],
        ['Which organisation compares countries by education, health and income?', ['The World Bank', 'The IMF', 'UNDP', 'The WHO'], 2, 'It publishes the Human Development Report.'],
        ['Infant mortality rate counts children who die before the age of', ['Five', 'Three', 'Ten', 'One'], 3, 'It is counted for every 1,000 children born alive.'],
        ['Compared with Haryana, Kerala has', ['Lower income but better health and literacy', 'Higher income and worse health', 'The same income', 'No schools'], 0, 'Income alone doesn\'t show how well people live.'],
        ['Five people earn ₹4,000, ₹7,000, ₹3,000, ₹5,000 and ₹6,000. Their average income is', ['₹4,000', '₹5,000', '₹6,000', '₹25,000'], 1, 'The total is ₹25,000, and 25,000 ÷ 5 = 5,000.'],
        ['The main problem with using an average is that it', ['Is hard to find', 'Is always wrong', 'Hides how income is shared', 'Counts children'], 2, 'A few very rich people can pull it up.'],
        ['Which goal can\'t be bought with money?', ['A house', 'A phone', 'A bicycle', 'Respect'], 3, 'People also want freedom, security and equal treatment.'],
        ['Literacy rate is measured for people aged', ['7 and above', '1 and above', '18 and above', '60 and above'], 0, 'Smaller children are only starting to read.'],
        ['Which is a public facility?', ['A private car', 'A government hospital', 'A gold ring', 'A family farm'], 1, 'It is there for everyone.'],
        ['Which neighbour of India has a better rank in human development?', ['Pakistan', 'Nepal', 'Sri Lanka', 'Bangladesh'], 2, 'It is ahead of India in health and education.'],
        ['Crude oil is', ['Renewable', 'Never used up', 'Made in factories', 'Non-renewable'], 3, 'Its stock is fixed and gets smaller with use.'],
        ['Overusing groundwater is a problem because', ['It is taken out faster than rain fills it', 'It is salty', 'It is non-renewable everywhere', 'It has no use'], 0, 'Water levels keep falling.'],
        ['Building a big dam may be development for an industrialist, but not for', ['A power company', 'People who lose their homes', 'A cement seller', 'Engineers'], 1, 'Goals of different people can clash.'],
        ['An adult\'s BMI below 18.5 means the person is', ['Overweight', 'Very tall', 'Underweight', 'Healthy'], 2, 'Above 25 is overweight. Children use a different chart.'],
        ['A country grows for future generations too when its development is', ['Rapid', 'Private', 'Imported', 'Sustainable'], 3, 'It doesn\'t use up what they will need.'],
        ['By per capita income, India is a', ['Low middle income country', 'High income country', 'Country with no data', 'Rich country'], 0, 'The World Bank puts countries into groups by income.'],
        ['Assertion (A): Kerala has a lower infant mortality rate than Haryana. Reason (R): Kerala has a higher per capita income than Haryana.', ['Both are true, and R explains A', 'Both are true, but R doesn\'t explain A', 'A is true, but R is false', 'A is false, but R is true'], 2, 'Haryana has the higher income. Kerala does better because of its health and education services.']
    ],
    written: [
        [2, 'What is per capita income? Why is it used to compare countries?', ['**Total income** divided by the **population**', 'Countries have **different populations**, so total income doesn\'t tell us what an average person earns.']],
        [2, 'Why isn\'t average income a perfect measure of development?', ['It doesn\'t show how income is **shared** between rich and poor.', 'It leaves out **health, education, freedom, clean air** and other things that matter.']],
        [3, 'Why does Kerala have a lower infant mortality rate than Haryana, though Haryana has a higher income?', ['Kerala has enough **basic health and education facilities**.', 'Its **ration shops** work well, so people are better fed.', 'Money in the pocket **can\'t buy everything**. Many services work best when they are provided for all.']],
        [3, 'How does the Human Development Report differ from the World Development Report?', ['**UNDP** brings out the Human Development Report. The **World Bank** brings out the World Development Report.', 'UNDP uses **education, health and per capita income**.', 'The World Bank uses only **per capita income**, so it leaves out how well people live.']],
        [3, 'Why is sustainable development important? Explain with one example.', ['Development should go on **without harming** the needs of future generations.', '**Groundwater** is falling in many parts of India because we take out more than the rain puts back.', 'If this goes on, there will be **too little water** for farms and homes later.']],
        [4, 'Case study: Village A earns more per person than Village B. But Village B has a good health centre, a school that works, and a ration shop. Fewer babies die there. (i) Which measure shows that fewer babies die? (ii) Which village seems more developed by UNDP\'s way of thinking? (iii) Name two public facilities in Village B. (iv) What lesson does this teach about income?', ['(i) **Infant mortality rate**', '(ii) **Village B**', '(iii) **Health centre, school**, ration shop (any two)', '(iv) **Income alone** isn\'t enough. Good public services matter as much.']],
        [5, 'Explain, with examples, how different people can have different and even conflicting goals of development.', ['A **landless labourer** wants more days of work and better wages.', 'A **rich farmer** wants higher prices for crops and cheap labour. The two goals clash.', 'An **industrialist** wants more dams for electricity.', '**Tribal people** near the river may lose their land and homes to that dam, so they want small check dams.', 'So what is development for one may be **destructive** for another.']]
    ],
    lesson: {
        cover: { at: 'town', girl: '34 happy wave', man: '66 happy point left', things: [['up', 50, -4, 1.1]] },
        steps: [
            {
                title: 'What do you want?',
                say: [
                    'Ask ten people what they want from life, and you will get ten answers. Everybody wants to get ahead, but in their own way.',
                    'That is why **development** means different things to different people. Tap each person.'
                ],
                see: { kind: 'web', centre: ['🌱', 'Development'], way: 'in', nodes: [['👷', 'Labourer', 'More days of work, better wages, and a good school for the children.'], ['🚜', 'Rich farmer', 'Higher prices for crops, and hard-working but cheap workers.'], ['🌧️', 'Rain-fed farmer', 'Water for the fields, so one bad monsoon doesn\'t ruin the year.'], ['👧', 'A girl in a rich family', 'As much freedom as her brother, and the right to decide for herself.'], ['🏞️', 'A tribal family', 'Not to lose their land and river to a big dam.']] },
                ask: ['The goals of the labourer and the rich farmer clash because', ['One wants higher wages and the other wants cheap workers', 'They live in the same village', 'They both want rain', 'They speak different languages'], 0, 'Tap both again.', 'What is development for one may not be for the other.']
            },
            {
                title: 'More than money',
                say: ['Suppose you get two job offers. One pays more. The other pays less, but it is safe, has regular hours and treats you with respect. Many people pick the second. Sort these.'],
                see: { kind: 'sort', groups: ['Money can buy it', 'Money can\'t buy it'], items: [['A new cycle', 0, 'Yes, from a shop.'], ['Respect', 1, 'People have to give it.'], ['Freedom from unfair treatment', 1, 'It needs fair laws and fair people.'], ['A bag of rice', 0, 'Yes.'], ['Clean air in your city', 1, 'You can\'t do that alone. Everybody has to act.'], ['A mobile phone', 0, 'Yes.'], ['Feeling safe on the street', 1, 'It matters a lot, above all to women.']], done: 'Income matters, but the quality of life depends on much more.' },
                ask: ['Which of these is a non-material goal?', ['A television', 'Equal treatment', 'A bigger house', 'A motorbike'], 1, 'It can\'t be put in a bag.', 'Things like respect, freedom and security aren\'t objects.']
            },
            {
                title: 'Two islands, one average',
                say: ['To compare countries we use **average income**. But an average can trick you. Here are two tiny countries with five citizens each. Work out both averages.'],
                see: { kind: 'worked', q: 'Country A: 9,500, 10,500, 9,800, 10,000 and 10,200 rupees a month. Country B: four people get 500 each and one gets 48,000. Which is richer on average?', start: 'Guess first. Which country would you like to live in?', lines: [['A: 9,500 + 10,500 + 9,800 + 10,000 + 10,200 = 50,000', 'Add everybody\'s income.'], ['A: {50,000|5} = ₹10,000', 'Divide by the number of people.'], ['B: 500 × 4 + 48,000 = 50,000', 'The same total.'], ['B: {50,000|5} = ₹10,000', 'Exactly the same average! But in B, four out of five people are very poor.']] },
                ask: ['What does the average NOT tell us?', ['The total income', 'The population', 'How the income is shared', 'The currency'], 2, 'Both had 10,000.', 'An average hides the gap between rich and poor.']
            },
            {
                title: 'Richer, but not healthier',
                say: ['Now three real states. First look at the income per person. Then look at how many babies die, and how many people can read. Does the richest state win everything?'],
                see: { kind: 'bars', begin: 'Which state do you think does best? Tap to see.', sets: [['Income (thousand ₹)', [['Haryana', 236], ['Kerala', 204], ['Bihar', 41]], 'Haryana is first in income. This is for one person for one year, 2018-19.', 240], ['Literacy (%)', [['Haryana', 82], ['Kerala', 94], ['Bihar', 62]], 'Now Kerala is ahead: 94 out of 100 people can read and write.', 100], ['Babies who die, per 1,000', [['Haryana', 30], ['Kerala', 7], ['Bihar', 32]], 'Here a small number is good. Kerala is far better, though it earns less than Haryana.', 40]] },
                ask: ['Why does Kerala do so well in health?', ['It has the highest income', 'It is the largest state', 'It has no villages', 'It has good public health and schools'], 3, 'It isn\'t because of money alone.', 'Good public facilities reach everyone.']
            },
            {
                title: 'Measuring a good life',
                say: ['The **World Bank** looks only at income. **UNDP** said that isn\'t enough. Build their better yardstick.'],
                see: { kind: 'unite', into: 'Human development', emoji: '🌍', start: 'Three things to measure. Bring them together.', button: 'Add the first', parts: [['Income', 'What an average person earns. It pays for food, clothes and a home.'], ['Health', 'How long a newborn baby can expect to live: life expectancy at birth.'], ['Education', 'How many years people have spent in school. Now you have the Human Development Report.']] },
                ask: ['The Human Development Report uses income, health and', ['Education', 'Weather', 'Army size', 'Religion'], 0, 'Three parts joined together.', 'Education is measured by years of schooling.']
            },
            {
                title: 'Will there be any left?',
                say: ['Some countries grew fast by using up their water, oil and forests. But the Earth isn\'t only ours. Slide through the years and watch a village well.'],
                see: { kind: 'scale', label: 'A village well over the years', from: 1, to: 4, stops: [[1, 'Full', 'Rain fills the well each year, and people take only what they need.', '#6FA8F5'], [2, 'Falling', 'More pumps and thirstier crops. More water goes out than comes in.', '#9FC4F2'], [3, 'Very low', 'Wells are dug deeper. Small farmers can\'t afford that.', '#F5C97A'], [4, 'Dry', 'Nothing is left for the children of the village.', '#D98A5B']] },
                ask: ['Groundwater is renewable, but it can still run out if', ['It rains', 'We use it faster than it refills', 'We harvest rain', 'We plant trees'], 1, 'What went wrong in the well?', 'Overuse can finish even a renewable resource.']
            }
        ],
        recap: [
            'People have **different goals**, and they can clash.',
            '**Per capita income** = {total income|population}. It hides how money is shared.',
            '**Kerala** earns less than Haryana, but does better in health and literacy.',
            '**World Bank**: income. **UNDP**: income, health and education.',
            '**IMR** counts deaths before the age of one, per 1,000 born alive.',
            '**Sustainable**: leave enough for the future.'
        ]
    }
});
