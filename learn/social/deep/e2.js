// Learn deeply, Economics chapter 2: Sectors of the Indian Economy. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('social', 'e2', [
    {
        title: "Three kinds of work",
        see: 1,
        read: [
            "People everywhere do **economic activities**: some make **goods**, some give **services**. To understand them we put them into groups. These groups are called **sectors**.",
            ["Table", ["Sector", "What it does", "Examples"], ["**Primary** (agriculture and related)", "Uses **natural resources directly**. The product is **natural**. It is the **base** for everything else", "Cotton, milk, fish, wood, minerals"], ["**Secondary** (industrial)", "Changes natural products into **other forms** by **manufacturing**: in a factory, a workshop or at home", "Cotton into yarn and cloth, cane into sugar or gur, earth into bricks"], ["**Tertiary** (service)", "Makes **no goods**. It **supports** production, or gives services", "Transport, storage, communication, banking, trade"]],
            ["Think", "A teacher, a barber and a lawyer don't help to make goods. Where do they belong?", "In the **tertiary** sector too: they give essential **services**. New ones are based on IT: **ATM booths, call centres, software companies**."],
            ["Example", "Sort these. **Primary**: flower cultivator, fisherman, bee-keeper, gardener. **Secondary**: tailor, basket weaver, potter, worker in a match factory. **Tertiary**: milk vendor, moneylender, priest, courier, astronaut, call centre employee."],
            ["Check", "Turning sugarcane into gur belongs to the", ["Primary sector", "Secondary sector", "Tertiary sector", "Public sector"], 1, "A natural product gets another form."]
        ],
        tell: ["Distinguish between primary, secondary and tertiary sectors with examples.", [
            "**Primary**: direct use of **natural resources**: agriculture, dairy, fishing, forestry, mining.",
            "It is the **base** for all other products.",
            "**Secondary**: natural products changed by **manufacturing**: sugar, cloth, bricks.",
            "**Tertiary**: no goods, but **services** that support production: transport, storage, banking, trade.",
            "Also **teachers, doctors, lawyers**, and IT services.",
            "Criterion used: **nature of the activity**."
        ]]
    },
    {
        title: "Nobody works alone",
        see: { kind: 'toon', shots: [
            ["Farmers stop selling cane. The sugar mill must close.", { at: 'factory', boss: '40 shock', worker: '66 sad left', things: [['no', 54, -90, 1, 'pop']] }],
            ["Lorry drivers strike. In the city there are no vegetables.", { at: 'shop', woman: '40 sad look', girl: '62 sad left' }],
            ["And in the village the harvest rots.", { at: 'village', farmer: '40 sad', farmerw: '64 angry left', things: [['sack', 52, 0, 1, 'pop']] }]
        ] },
        read: [
            "The three sectors are **highly interdependent**.",
            ["Table", ["Imagine", "What it shows"], ["Farmers **refuse to sell cane** to a sugar mill. It must shut down", "**Secondary** depends on **primary**"], ["Companies import all their **cotton**. Cotton farmers go bankrupt, prices fall", "**Primary** depends on **secondary**"], ["The price of **fertilisers and pumpsets** goes up. Farming costs more, profits fall", "**Primary** depends on **secondary**"], ["**Transporters strike**. Cities get no food, farmers can't sell", "**Primary and secondary** depend on **tertiary**"]],
            ["Think", "Does the tertiary sector need the others too?", "Yes. Without goods there would be nothing to **transport, store or sell**. And its workers need **food**."],
            ["Check", "A strike by lorry drivers shows that farmers depend on the", ["Primary sector", "Secondary sector", "Tertiary sector", "Public sector"], 2, "Transport is a service."]
        ],
        tell: ["Show with examples that the three sectors are interdependent.", [
            "**Sugar mill** without cane: secondary depends on primary.",
            "**Imported cotton**: farmers depend on industry as buyers.",
            "**Fertiliser prices**: primary depends on secondary.",
            "**Transport strike**: everybody depends on the tertiary sector.",
            "Tertiary sector needs **goods** to move and **food** for its workers."
        ]]
    },
    {
        title: "Counting everything: GDP",
        see: 3,
        read: [
            ["Think", "How can you add cars, computers, nails and furniture?", "You can't add the numbers. You add their **values** in rupees."],
            ["Example", "10,000 kg of wheat at ₹20 = **₹2,00,000**. 5,000 coconuts at ₹15 = **₹75,000**. Together ₹2,75,000."],
            ["Words", ["Final goods", "Goods that reach the **consumer**, like a packet of biscuits"], ["Intermediate goods", "Goods that are **used up** to make final goods, like wheat and flour"], ["GDP", "**Gross Domestic Product**: the value of **all final goods and services** produced **within a country** during a **particular year**"]],
            ["Order", "The biscuit:", "The farmer sells **wheat** for ₹20 a kg", "The mill sells **flour** for ₹25 a kg", "The company sells four packets of **biscuits** for **₹80**", "We count only **₹80**"],
            ["Think", "Why not 20 + 25 + 80?", "The 80 **already includes** the flour and the wheat. We would count the same thing **several times**."],
            "**GDP** is the sum of the three sectors. It shows **how big the economy is**. In India a **central government ministry** collects the numbers, with help from the **States and Union Territories**.",
            ["Check", "GDP is the total value of", ["All goods and services", "All final goods and services", "All intermediate goods", "Only exported goods"], 1, "Produced in one year within the country."]
        ],
        tell: ["What is GDP? Why are only final goods and services counted?", [
            "**Value of all final goods and services** produced **within a country** in a **year**.",
            "Values are added, not numbers.",
            "**Intermediate goods** (wheat, flour) are used up in making **final goods** (biscuits).",
            "The value of the final good **already includes** them: otherwise **double counting**.",
            "Sum of the three **sectors**. It shows how big the **economy** is.",
            "Measured by a **central government ministry**."
        ]]
    },
    {
        title: "How the sectors took turns",
        see: { kind: 'order', begin: "Tap what came first in the developed countries.", items: [["1", "Primary sector: most people farm"], ["2", "Farming gets better. More crafts, traders, transporters"], ["3", "Factories come. Secondary sector leads"], ["4", "In the last 100 years: services lead"]], done: "India's production went almost straight from farming to services. Its jobs didn't." },
        read: [
            ["Order", "In **developed countries**:", "**Primary** sector was most important", "Better farming gave **more food**. Some people could become **craftspersons, traders, transporters, soldiers**", "Over 100 years later, with **factories**, the **secondary** sector became the most important, in production **and jobs**", "In the last 100 years the **tertiary** sector took over, again in production **and jobs**"],
            "In **India** between **1973-74 and 2013-14** all three sectors grew, but the **tertiary** sector grew **most**. It became the largest producer.",
            ["List", "Why?", "**Basic services**: hospitals, schools, post, police, courts, defence, transport, banks. In a developing country the **government** must provide them", "**Agriculture and industry** grow, so they need more **transport, trade, storage**", "**Incomes rise**: eating out, tourism, shopping, private schools and hospitals", "**New services**: information and communication technology"],
            ["Careful", "Not every service grows equally well. A few highly **skilled** people earn a lot. Very many, like small shopkeepers and repair persons, **barely earn a living** and have no other choice."],
            ["Check", "Which sector grew the most in production in India between 1973-74 and 2013-14?", ["Primary", "Secondary", "Tertiary", "All the same"], 2, "It became the largest producing sector."]
        ],
        tell: ["Why is the tertiary sector becoming so important in India?", [
            "In developed countries: **primary**, then **secondary**, then **tertiary**.",
            "**Basic services** by the government.",
            "Development of **agriculture and industry** needs transport, trade, storage.",
            "**Rising incomes**: tourism, shopping, private schools.",
            "**New services** based on information and communication technology.",
            "But only a **part** of the service sector grows well. Many work there for lack of other jobs."
        ]]
    },
    {
        title: "Many workers, little output",
        see: 4,
        read: [
            "Production moved to services. **Jobs didn't.** The **primary sector still employs the most people**.",
            ["Table", ["", "Production went up", "Jobs went up"], ["**Industry**", "more than **9 times**", "about **3 times**"], ["**Services**", "**14 times**", "about **5 times**"]],
            ["Think", "So why do so many people stay in farming?", "**Not enough jobs** were created in the secondary and tertiary sectors."],
            "About half of the workers are in agriculture, but they make only about **one-sixth** of the GDP.",
            ["Example", "GDP in crores (a question in the book). **2000**: primary 52,000, secondary 48,500, tertiary 1,33,500. That is **22%, 21% and 57%**. **2013**: 8,00,500, 10,74,000, 38,68,000. That is **14%, 19% and 67%**."],
            ["Think", "What do these numbers tell you?", "The share of **farming** fell, the share of **services** grew a lot."],
            ["Check", "Employment in the service sector", ["Has grown as fast as production", "Has not grown as fast as production", "Has fallen to zero", "Is the largest in India"], 1, "14 times the production, only 5 times the jobs."]
        ],
        tell: ["Compare the changes in production and employment in India.", [
            "**Tertiary** sector is the largest **producer**.",
            "**Primary** sector is still the largest **employer**.",
            "**Industry**: output 9 times, jobs 3 times. **Services**: output 14 times, jobs 5 times.",
            "Not enough **jobs** in secondary and tertiary sectors.",
            "Agriculture: about half of the workers, **one-sixth** of GDP.",
            "In developed countries jobs moved **together** with production."
        ]]
    },
    {
        title: "Busy, but not needed",
        see: 5,
        read: [
            "**Laxmi** has two hectares **without irrigation**. She grows **jowar and arhar**. All **five** members of the family work there all year.",
            ["Think", "Nobody is idle. What is wrong?", "The work is **divided** between five. Two could leave, and the harvest would be **the same**."],
            ["Words", ["Underemployment", "People work, but **less than they could**"], ["Disguised unemployment", "The same: it is **hidden**, because everybody seems busy"], ["Open unemployment", "A person has **no job** at all, and everyone can see it"]],
            ["Example", "If two go to work for the landlord **Sukhram**, or in a factory, the farm gives the same, and the family earns **more**."],
            ["Think", "Does it happen in cities too?", "Yes: **painters, plumbers, repair persons** who don't find work every day, and people who push a **cart** all day and earn very little."],
            ["Check", "Underemployment occurs when people", ["Don't want to work", "Work in a lazy way", "Work less than they are able to", "Aren't paid"], 2, "They would do more if there were work."]
        ],
        tell: ["What is disguised unemployment? Give a rural and an urban example.", [
            "People seem to work, but all work **less than their potential**.",
            "If some leave, **production doesn't fall**.",
            "**Rural**: Laxmi's family of five on two hectares.",
            "**Urban**: casual workers, painters, plumbers, cart sellers.",
            "**Hidden**, while **open unemployment** is clearly visible.",
            "Moving people to other work raises **family income**."
        ]]
    },
    {
        title: "How to make more jobs",
        see: 6,
        read: [
            ["Order", "Help for Laxmi:", "**Well or canal**: irrigation allows a **second crop**. One hectare of wheat gives work to two people for **50 days**", "**Roads, transport, storage**: she can sell, and drivers and traders get work", "**Cheap loans** from a bank, not from the moneylender", "**Industries in semi-rural areas**: dal mill, cold storage, honey collection centre, food processing"],
            ["Table", ["Idea", "Jobs (Planning Commission study)"], ["**Schools** for all children: teachers, buildings, staff", "nearly **20 lakh**"], ["**Tourism**", "more than **35 lakh** every year"], ["**Health**", "more doctors, nurses, health workers in villages"]],
            "**60 per cent** of Indians are 5 to 29 years old, and only about **51 per cent** of them go to school or college (the book's figures).",
            ["Words", ["MGNREGA 2005", "**Mahatma Gandhi National Rural Employment Guarantee Act**: **100 days** of work a year in rural areas for all who need it. If not, an **unemployment allowance**. Work that makes **land** more productive comes first"]],
            ["Think", "Why is it called **Right to Work**?", "Work is **guaranteed by law**. If the government fails, it must **pay**."],
            ["Careful", "From **1 July 2026** a new law with **125 days** has replaced MGNREGA. Your book still teaches the old one. Ask your teacher which to write."],
            ["Check", "MGNREGA 2005 guaranteed work for", ["50 days", "100 days", "200 days", "365 days"], 1, "In rural areas, each year."]
        ],
        tell: ["How can more employment be created? What was the objective of NREGA 2005?", [
            "**Irrigation**: wells, dams, canals, a second crop.",
            "**Transport, storage, rural roads**, and **cheap credit**.",
            "**Industries in semi-rural areas**: dal mill, cold storage, processing.",
            "**Education** (20 lakh jobs), **health**, **tourism** (35 lakh).",
            "**NREGA 2005**: **Right to Work**, **100 days** in rural areas, or **unemployment allowance**.",
            "Preference for work that increases **production from land**."
        ]]
    },
    {
        title: "Kanta and Kamal",
        see: 7,
        read: [
            ["Table", ["", "Kanta: organised", "Kamal: unorganised"], ["Work", "Office, **fixed hours** 9:30 to 5:30", "Grocery shop, **7:30 in the morning to 8 at night**"], ["Pay", "Regular **salary**, overtime", "**Daily wage**. No work, no pay"], ["Leave", "**Paid leave**, Sundays off", "**None**"], ["Papers", "**Appointment letter** with all terms", "**None**"], ["Security", "Secure", "Can be told to **go any time**"], ["Extras", "**Provident fund, gratuity, medical benefits, pension**", "**None**"]],
            ["Words", ["Organised sector", "Enterprises **registered by the government** that follow its laws (**Factories Act, Minimum Wages Act, Payment of Gratuity Act, Shops and Establishments Act**). Employment is **regular**"], ["Unorganised sector", "Small, scattered units largely **outside the control** of the government. Jobs are **low-paid** and **not regular**"]],
            ["Table", ["Workers (millions)", "Organised", "Unorganised", "Total"], ["Primary", "1", "231", "232"], ["Secondary", "41", "74", "115"], ["Tertiary", "40", "88", "128"], ["**Total**", "**82**", "**393**", "**475**"]],
            ["Think", "What part of all workers is unorganised?", "393 out of 475: about **83 per cent**. In agriculture it is nearly **everyone**."],
            ["Example", "**Surat**: 15% work in registered offices and factories, 15% have licensed shops, 20% work on the street or as domestic workers, 50% in small workshops. So **70%** are unorganised."],
            ["Check", "Which worker is in the unorganised sector?", ["A teacher in a school", "A doctor in a hospital", "A daily wage labourer under a contractor", "A worker in a big factory"], 2, "No security, no benefits."]
        ],
        tell: ["Compare the employment conditions in the organised and unorganised sectors.", [
            "**Organised**: registered, follows laws, **regular** employment.",
            "**Fixed hours**, overtime, **paid leave**, provident fund, gratuity, medical benefits, **pension**.",
            "**Unorganised**: small, scattered, outside **government control**.",
            "**Low-paid**, irregular, no leave, no security.",
            "About **83%** of workers are unorganised, in agriculture nearly all.",
            "Example: **Kanta** and **Kamal**."
        ]]
    },
    {
        title: "Who needs protection?",
        see: { kind: 'toon', shots: [
            ["In the village: workers without land, small farmers, weavers.", { at: 'village', worker: '28 sad', farmer: '52 sad', weaver: '76 sad left' }],
            ["In the city: building workers, street sellers, people who carry loads.", { at: 'market', workerw: '30 sad work', man: '56 sad', worker: '78 sad left', things: [['sack', 84, 0, 0.9, 'pop']] }],
            ["Many also face discrimination. They need help and fair rules.", { at: 'town', woman: '36 plain point', worker: '62 happy left', things: [['scroll', 48, -80, 1, 'pop']] }]
        ] },
        read: [
            "Everybody wants a job in the **organised** sector, but it grows **very slowly**. Some organised firms also hide in the unorganised sector, to **avoid taxes and labour laws**. Since the **1990s** many people **lost** organised jobs.",
            ["Table", ["Rural", "Urban"], ["**Landless labourers**", "Workers in **small-scale industry**"], ["**Small and marginal farmers**: about **80%** of rural households are in this group", "**Casual workers** in construction, trade, transport"], ["**Sharecroppers**", "**Street vendors**, head-load workers"], ["**Artisans**: weavers, blacksmiths, carpenters, goldsmiths", "**Garment makers, rag pickers**"]],
            ["List", "What helps:", "timely **seeds, inputs, credit, storage and marketing** for small farmers", "help to get **raw material** and sell products for small industry", "laws on **wages, safety and health** that are really followed"],
            ["Think", "Why are people from **Scheduled Castes, Scheduled Tribes and backward communities** hit twice?", "They are mostly in this sector: irregular, low-paid work **and social discrimination**."],
            ["Think", "Give examples: wages, safety, health.", "**Wages**: paid below the minimum. **Safety**: no helmet on a building site. **Health**: dust in a stone quarry, no sick leave."],
            ["Check", "About what share of rural households are small and marginal farmers?", ["20%", "50%", "80%", "100%"], 2, "They need support with credit, seeds and marketing."]
        ],
        tell: ["Workers are exploited in the unorganised sector. Do you agree? How can they be protected?", [
            "**Yes**: low pay, no fair wage, irregular, no security or benefits.",
            "Organised jobs grow **slowly**, many were **lost** since the 1990s.",
            "**Rural**: landless labourers, small and marginal farmers (**80%**), sharecroppers, artisans.",
            "**Urban**: small industry, casual workers, street vendors, rag pickers.",
            "Most from **SC, ST and backward** communities face **discrimination** too.",
            "Help: **seeds, credit, storage, marketing**, and laws on **wages, safety, health**."
        ]]
    },
    {
        title: "Public or private?",
        see: { kind: 'sort', groups: ["Public", "Private"], items: [["Indian Railways", 0, "Owned by the government."], ["Post office", 0, "Service for everyone."], ["TISCO (Tata Steel)", 1, "Owned by a company."], ["Reliance Industries", 1, "Works for profit."], ["Government school", 0, "Education for all is a duty."], ["All India Radio", 0, "Public broadcaster."]], done: "The question is: who owns it, and who is responsible for the service?" },
        read: [
            ["Table", ["", "Public sector", "Private sector"], ["Owner", "**Government** owns most of the assets", "**Individuals or companies**"], ["Aim", "**Welfare**, not just profit", "**Profit**"], ["Money from", "**Taxes** and other ways", "Customers and owners"], ["Examples", "**Railways, post office**", "**TISCO, Reliance Industries**"]],
            ["List", "Why the government must do some things:", "They need **huge sums**, and collecting money from thousands of users is hard: **roads, bridges, railways, harbours, electricity, dams**", "Private firms need **support**: **electricity** at a rate that small industries can pay", "**Farmers and consumers**: government buys wheat and rice at a **fair price** and sells cheaper in **ration shops**", "It is its **duty**: **health and education** for all, safe drinking water, housing for the poor, food and nutrition"],
            ["Example", "**Nearly half** of India's children are malnourished, and the book gives an infant mortality rate of **40 in Odisha and 48 in Madhya Pradesh**. So the government must spend more in the poorest regions."],
            ["Think", "Odd one out: MTNL, Indian Railways, Air India, Jet Airways, All India Radio?", "**Jet Airways**: it was private, the others were public when the book was written. (**Air India** was sold to the Tata group in 2022.)"],
            ["Check", "Public and private sectors are classified by", ["Conditions of work", "Nature of activity", "Ownership of enterprises", "Number of workers"], 2, "Who owns the assets."]
        ],
        tell: ["Why does the government take up public sector activities? How does it help development?", [
            "**Ownership**: public by government, private by individuals or companies.",
            "Public aim: **welfare**. Private aim: **profit**.",
            "**Large investments**: roads, railways, harbours, power, irrigation.",
            "**Support** for industry: cheap electricity.",
            "**Fair price** for farmers, **ration shops** for consumers.",
            "Duty: **health, education**, drinking water, nutrition, care for **poorest regions**."
        ]]
    }
]);
