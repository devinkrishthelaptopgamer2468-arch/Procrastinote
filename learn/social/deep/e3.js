// Learn deeply, Economics chapter 3: Money and Credit. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('social', 'e3', [
    {
        title: "Life without money",
        see: 1,
        read: [
            "Every day we buy and sell with **money**. But why?",
            ["Example", "A **shoe maker** wants wheat. Without money, they must find a farmer who **sells wheat and wants shoes** at the same time."],
            ["Words", ["Barter system", "Goods are exchanged **directly**, without money"], ["Double coincidence of wants", "What one person wants to **sell** is exactly what the other wants to **buy**"], ["Medium of exchange", "Money is the **step in the middle** of the exchange"]],
            ["Order", "With money it is easy:", "Sell the shoes to **anyone** for money", "Buy wheat from **anyone** with that money"],
            ["Think", "Why does everybody like to be paid in money?", "You can exchange it for **any good or service** you want."],
            ["Check", "Double coincidence of wants is needed in", ["A bank", "The barter system", "A supermarket", "A cooperative"], 1, "Money makes it unnecessary."]
        ],
        tell: ["How does money solve the problem of double coincidence of wants? Give an example.", [
            "**Barter**: goods exchanged directly.",
            "**Double coincidence of wants**: both must want what the other sells.",
            "Shoe maker and **wheat farmer**.",
            "Money is an **intermediate step**: sell for money, then buy.",
            "So it is called a **medium of exchange**.",
            "A person with money can exchange it for **any** commodity or service."
        ]]
    },
    {
        title: "From cattle to cheques",
        see: 2,
        read: [
            ["Order", "Money in India:", "**Grain and cattle**", "**Gold, silver and copper coins**", "**Paper notes and coins** (modern currency)", "**Deposits** in banks, used with cheques, cards and phones"],
            ["Think", "A ₹500 note is just paper. Why does everybody take it?", "The **government of the country has authorised** it."],
            ["List", "The law in India:", "only the **Reserve Bank of India (RBI)** issues notes, **on behalf of the central government**", "**no other** person or organisation may issue currency", "nobody can legally **refuse** a payment in **rupees**"],
            ["Words", ["Demand deposits", "Bank deposits that can be **withdrawn on demand**"], ["Cheque", "A paper that tells the bank to **pay a certain amount** from a person's account to the person named on it"]],
            ["Example", "**Salim**, a shoe manufacturer, gives the leather supplier a **cheque**. The supplier puts it into their own account. In a couple of days the money **moves** from one account to the other, without any cash."],
            ["Think", "Why are demand deposits counted as **money**?", "They are **widely accepted** as payment through cheques, just like cash."],
            ["Check", "Who issues currency notes in India?", ["Any bank", "State governments", "The Reserve Bank of India", "The Supreme Court"], 2, "On behalf of the central government."]
        ],
        tell: ["What are the modern forms of money? Why are they accepted?", [
            "**Currency**: paper notes and coins, and **deposits** with banks.",
            "Modern currency isn't made of **precious metal** and has no use of its own.",
            "**Authorised by the government**. **RBI** issues notes on behalf of the central government.",
            "No one can legally **refuse** rupees.",
            "**Demand deposits** can be withdrawn on demand, and paid by **cheque**.",
            "So deposits are also **money**."
        ]]
    },
    {
        title: "What a bank does with your money",
        see: 3,
        read: [
            "People with extra cash put it in a bank. The money is **safe**, and it earns **interest**.",
            ["Order", "Then:", "The bank keeps only about **15 per cent** as cash (the book's figure)", "It **lends** most of the rest to people who need loans", "Borrowers pay a **higher interest** than depositors get", "The **difference** is the bank's main **income**"],
            ["Think", "Why is a small amount of cash enough?", "On any day only **some** people come to take their money."],
            ["Think", "What if **all** came on the same day?", "The bank couldn't pay everyone. It would be a **crisis**. That is why the **RBI** watches the cash."],
            ["Words", ["Depositors", "People with **surplus funds**"], ["Borrowers", "People who **need funds**"]],
            "So banks **mediate** between those who have extra money and those who need it.",
            ["Check", "The main source of income of a bank is", ["Money from the government", "The difference between interest on loans and on deposits", "Selling cheque books", "Gold"], 1, "Loans cost more than deposits earn."]
        ],
        tell: ["How do banks mediate between those who have surplus money and those who need money?", [
            "Banks accept **deposits** and pay **interest**.",
            "They keep a small part, about **15%**, as **cash**.",
            "The major portion is given as **loans**.",
            "Interest on loans is **higher** than on deposits.",
            "The **difference** is their main income.",
            "**Depositors** have surplus, **borrowers** need funds."
        ]]
    },
    {
        title: "Two loans, two endings",
        see: { kind: 'toon', cast: { salim: { like: 'man' }, swapna: { like: 'farmerw' } }, shots: [
            ["Salim gets a big order for shoes. He takes leather and money on credit.", { at: 'works', salim: '40 happy work', trader: '68 happy give left', things: [['money', 54, -40, 1, 'pop']] }],
            ["He delivers on time, pays back, and has a good profit.", { at: 'shop', salim: '40 happy up', things: [['coins', 56, 0, 1, 'pop']] }],
            ["Swapna takes a loan for groundnut. Pests eat the crop.", { at: 'field', swapna: '40 cry look', things: [['plant', 62, 0, 1, 'pop'], ['no', 62, -70, 0.9, 'pop']] }],
            ["The debt grows. She has to sell a part of her land.", { at: 'field', swapna: '34 sad', rich: '66 sly left', things: [['money', 50, -40, 1, 'pop']] }]
        ] },
        read: [
            ["Words", ["Credit (loan)", "An agreement: the **lender** gives the borrower **money, goods or services** in return for the **promise of future payment**"]],
            ["Table", ["", "Salim", "Swapna"], ["Loan for", "**Working capital**: 3,000 pairs of shoes in a month", "Growing **groundnut** on three acres"], ["From", "Leather **supplier** (leather now, pay later), **trader** (advance for 1,000 pairs)", "**Moneylender**"], ["What happened", "Delivered **on time**", "**Pests** destroyed the crop. Next year a new loan, a normal crop, but not enough"], ["Result", "**Higher earnings**", "**Debt-trap**: sold part of her land"]],
            ["Words", ["Debt-trap", "Credit pushes the borrower into a situation from which **recovery is very painful**"]],
            ["Think", "In villages most loans are for crops. Why then?", "**Seeds, fertiliser, pesticides, water, electricity** cost money at the start. The harvest comes **three to four months later**."],
            ["Think", "So is credit good or bad?", "It depends on the **risks**, and on whether there is **support** if something goes wrong."],
            ["Check", "Swapna couldn't repay because", ["She spent the money on a festival", "Her crop failed", "The bank closed", "She forgot"], 1, "Repayment depends on the income from farming."]
        ],
        tell: ["In situations with high risks, credit might create further problems for the borrower. Explain.", [
            "**Credit**: money, goods or services now for a promise of **future payment**.",
            "**Salim**: working capital, order done on time, **higher earnings**.",
            "**Swapna**: loan for cultivation, **crop failure** by pests.",
            "The debt grew. She had to **sell land**: **debt-trap**.",
            "Rural demand for credit is mainly for **crop production**.",
            "Useful or not depends on **risk** and **support** in case of loss."
        ]]
    },
    {
        title: "The small print of a loan",
        see: 5,
        read: [
            ["List", "The **terms of credit**:", "**interest rate**", "**collateral**", "**documentation**", "**mode of repayment**"],
            ["Words", ["Collateral", "An **asset that the borrower owns** (land, building, vehicle, livestock, deposits with banks) and uses as a **guarantee** until the loan is repaid"], ["Principal", "The amount that was borrowed"]],
            ["Table", ["Megha's house loan", ""], ["Amount", "**₹5 lakh**"], ["Interest", "**12 per cent** a year"], ["Time", "**10 years**, monthly instalments"], ["Documents", "**Employment records and salary**"], ["Collateral", "**Papers of the new house**"]],
            ["Think", "What can the lender do if the borrower doesn't pay?", "**Sell the collateral** to get the money."],
            ["Think", "Why is it hard for poor people to get a bank loan?", "They often have **no collateral** and no **documents**."],
            "Borrowers want **easy terms**: **low** interest, **easy** repayment, **less** collateral and paper.",
            ["Check", "Which can't be used as collateral?", ["Land", "A bank deposit", "Livestock", "A promise to work hard"], 3, "It must be an asset that you own."]
        ],
        tell: ["What are the terms of credit? What is collateral?", [
            "**Interest rate, collateral, documentation, mode of repayment**.",
            "**Collateral**: an asset the borrower owns, a **guarantee** until repayment.",
            "Examples: **land, building, vehicle, livestock, bank deposits**.",
            "If not repaid, the lender may **sell** it.",
            "**Megha**: ₹5 lakh, 12%, 10 years, house papers as collateral.",
            "Terms **vary** with lender and borrower."
        ]]
    },
    {
        title: "Loans in the village of Sonpur",
        see: { kind: 'sort', groups: ["Shyamal", "Arun", "Rama"], items: [["1.5 acres, loan from a trader at 3% a month", 0, "Must sell the crop to the trader."], ["7 acres, bank loan at 8.5% a year", 1, "Has collateral."], ["No land, loan from the employer at 5% a month", 2, "Repays with work."], ["Stores potatoes and gets a new bank loan on the receipt", 1, "He can wait for a good price."], ["Earlier paid the moneylender 5% a month", 0, "That is 60% a year."], ["Takes a new loan before the old one is paid", 2, "Her debt grows."]], done: "The poorest pays the most for a loan." },
        read: [
            ["Table", ["", "**Shyamal**", "**Arun**", "**Rama**"], ["Who", "Small farmer, **1.5 acres**", "**7 acres**", "**Landless** labourer"], ["Lender", "Agricultural **trader** (before: moneylender)", "**Bank**", "**Landowner-employer**"], ["Interest", "**3% a month** (before 5%)", "**8.5% a year**", "**5% a month**"], ["Condition", "Must **sell the crop** to the trader", "Can repay within **three years**", "Repays by **working**. Owes **₹5,000**"]],
            ["Example", "**3 per cent a month** is 36 per cent a year. **5 per cent a month** is 60 per cent a year. The bank takes 8.5."],
            ["Think", "Why does the trader insist on buying Shyamal's crop?", "He gets his money back **for sure**. And he buys **cheap** after the harvest and sells when the price has **risen**."],
            ["Think", "Why does Rama stay with an employer who treats her badly?", "He is the **only source of credit** for people without land."],
            "**Krishak Cooperative** has **2,300 farmers** as members. They put in **deposits**. With these as collateral the cooperative gets a big **bank loan**, and lends to members: for tools, cultivation, trade, fishing, houses. Repaid money is **lent again**.",
            ["Check", "Arun is one of the few who get a bank loan because", ["Others prefer moneylenders", "Banks ask for collateral, which not everyone has", "Banks charge the same as traders", "He is a friend of the bank"], 1, "He has seven acres."]
        ],
        tell: ["Compare the terms of credit for the small farmer, the medium farmer and the landless worker in Sonpur.", [
            "**Shyamal**: trader, **3% a month**, must sell his crop to the trader at a low price.",
            "**Arun**: bank, **8.5% a year**, repay within three years, loan on cold storage receipt.",
            "**Rama**: landowner-employer, **5% a month**, repays by work, debt rises.",
            "The poor pay the **highest** interest.",
            "**Cooperatives**: members' deposits as collateral, **cheap** loans.",
            "**Krishak Cooperative**: 2,300 farmers."
        ]]
    },
    {
        title: "Formal and informal lenders",
        see: 6,
        read: [
            ["Table", ["", "Formal", "Informal"], ["Who", "**Banks and cooperatives**", "**Moneylenders, traders, employers, relatives, friends**"], ["Supervised by", "**Reserve Bank of India**", "**Nobody**"], ["Interest", "**Lower**", "**Much higher**, as they like"], ["Needs", "**Documents, collateral**", "Often **no collateral**"], ["Ways to get money back", "By **law**", "Sometimes **unfair means**"]],
            ["List", "What the RBI does:", "checks that banks keep the **minimum cash balance**", "sees that they lend also to **small cultivators, small scale industries, small borrowers**", "banks must report **how much** they lend, **to whom**, at **what interest**"],
            ["Think", "What is bad about a high interest rate?", "A bigger part of the earnings goes to **repayment**. The debt can become **greater than the income**: debt-trap. And people don't dare to **start a business**."],
            ["Table", ["City households", "Informal loans", "Formal loans"], ["**Poor**", "**85%**", "15%"], ["**Rich**", "10%", "**90%**"]],
            "In villages the formal sector meets only about **half** of the credit needs.",
            ["Order", "So two things are needed:", "**More** formal credit, above all in **rural** areas", "It must be shared **more equally**: the poor should get cheap loans too"],
            ["Check", "Which is NOT a formal source of credit?", ["Banks", "Cooperatives", "Employers", "Regional rural banks"], 2, "Employers are informal lenders."]
        ],
        tell: ["Why do we need to expand formal sources of credit in India?", [
            "**Informal** lenders charge **much higher** interest, and nobody supervises them.",
            "High cost leaves **less income** and can lead to a **debt-trap**.",
            "**85%** of loans of poor urban households are informal, only **10%** of the rich.",
            "Formal sector meets only about **half** of rural needs.",
            "**RBI** supervises banks: cash balance, loans to small borrowers.",
            "**Cheap and affordable credit** is crucial for development, and must reach the **poor**."
        ]]
    },
    {
        title: "Self Help Groups",
        see: 7,
        read: [
            ["List", "Why don't poor people get bank loans?", "there is **no bank** nearby", "they have no **documents** and no **collateral**", "the moneylender **knows** them and asks no questions, but charges **very high** interest, keeps **no records** and **harasses** them"],
            ["Order", "**Self Help Group (SHG)**:", "**15 to 20** members, mostly **women** of one neighbourhood", "They meet and **save** regularly: **₹25 to ₹100** or more each", "Members take **small loans** from the group", "After **one or two years** of regular saving the **bank** gives a loan in the **name of the group**", "Members use it for **self-employment**"],
            ["List", "What the loans are for:", "getting **mortgaged land** back", "**working capital**: seeds, fertiliser, bamboo, cloth", "**housing** materials", "**assets**: sewing machine, handloom, cattle"],
            ["Think", "Why does a bank trust a group without collateral?", "The **whole group** is responsible. If one member doesn't repay, the others **follow it up** seriously."],
            ["Think", "What else does an SHG do?", "Women become **financially self-reliant**, and the meetings are a place to talk about **health, nutrition, domestic violence**."],
            ["Example", "**Grameen Bank** of **Bangladesh**, started in the **1970s** by **Muhammad Yunus** (Nobel Peace Prize **2006**). In **2018** it had over **9 million** members in about **81,600 villages**. Almost all are **poor women**, and they repay."],
            ["Check", "In an SHG the most important decisions are taken by", ["The bank", "The members", "The government", "The moneylender"], 1, "Purpose, amount, interest and repayment."]
        ],
        tell: ["What is the basic idea behind SHGs for the poor?", [
            "Organise **rural poor, mainly women**, and **pool their savings**.",
            "**15 to 20** members, small loans at lower interest.",
            "After a year or two, **bank loan** in the group's name for **self-employment**.",
            "Solves the lack of **collateral**: the group is **responsible** for repayment.",
            "**Members** decide on loans, interest, repayment.",
            "Women become **self-reliant**, discuss **social issues**. **Grameen Bank** is a success story."
        ]]
    }
]);
