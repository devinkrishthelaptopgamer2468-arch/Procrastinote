// "Learn it" lessons on the Learn page: one small idea per step, with a picture to play with and a quick check.
// The key is '<topic id>:<unit id>' from learn-data.js. A topic with no lessons here only shows Exam prep.
// Each step: title, say (short paragraphs, **bold** for new words), see (a picture, see learn-visuals.js),
// ask { q, options, answer, hint (after a wrong try), why }. recap is shown at the end.
// Progress is saved by the step's title, so rewording a title makes it count as new.
window.LEARN_LESSONS = {
    'science:1': {
        steps: [
            {
                title: 'Something new is made',
                say: [
                    'Melt an ice cube and you still have water. Freeze it and the ice is back. Nothing new was made.',
                    'Now think of milk turning sour, or a nail rusting. You can\'t simply undo those, because **a new substance has formed**. That is a **chemical reaction**.',
                    'You usually can\'t see the new substance being made, but it leaves clues. Try these three.'
                ],
                see: { kind: 'tube', label: 'Three reactions', options: [
                    { label: 'Zinc + acid', colour: '#D6ECFF', bubbles: true, temp: 'up', caption: 'Bubbles, and the tube gets warm. A gas (hydrogen) is being made.' },
                    { label: 'Lead nitrate + potassium iodide', colour: '#FFF3B0', solid: '#FFD000', caption: 'Two clear liquids suddenly make a bright yellow solid.' },
                    { label: 'Iron nail + copper sulphate', colour: '#B9E3C6', nail: '#B5651D', caption: 'The blue liquid slowly fades and the nail turns brown.' }
                ] },
                ask: { q: 'Which of these is a chemical reaction?', options: ['Ice melting', 'Cutting paper', 'Food being cooked', 'Sugar dissolving in tea'], answer: 2, hint: 'Look for the one where you can\'t get the old substance back.', why: 'Cooking makes new substances. You can\'t uncook an egg.' }
            },
            {
                title: 'Atoms only change partners',
                say: [
                    'So where does the new substance come from? Not from nowhere. Everything is made of tiny **atoms**, and in a reaction the atoms **let go of old partners and join new ones**.',
                    'Here are two hydrogen molecules (H₂) and one oxygen molecule (O₂). Watch what they turn into.'
                ],
                see: { kind: 'scene', label: 'Hydrogen and oxygen atoms joining to make water', button: 'Make them react',
                    before: 'Before: 4 hydrogen atoms and 2 oxygen atoms.', after: 'After: two water molecules, H₂O. Count again: still 4 hydrogen and 2 oxygen.',
                    atoms: [['H', 123, 70, 168, 134], ['H', 157, 70, 232, 134], ['H', 123, 150, 368, 134], ['H', 157, 150, 432, 134], ['O', 397, 110, 200, 110], ['O', 443, 110, 400, 110]] },
                ask: { q: 'What happens to the atoms in a reaction?', options: ['They are regrouped', 'They are destroyed', 'New ones are created', 'They turn into other elements'], answer: 0, hint: 'Count the atoms before and after in the picture.', why: 'The same atoms are there at the end, just with new partners.' }
            },
            {
                title: 'Writing it the short way',
                say: [
                    'Writing "hydrogen and oxygen join to make water" every time is slow. An **equation** says the same thing in symbols: 2H₂ + O₂ → 2H₂O.',
                    'What you start with goes on the left: the **reactants**. What you get goes on the right: the **products**. Read the arrow as "turns into".',
                    'Small numbers and big numbers mean different things. In 2H₂O, the small ₂ means two hydrogen atoms **inside** one molecule. The big 2 means **two whole molecules**.'
                ],
                ask: { q: 'How many oxygen atoms are there in 3CO₂?', options: ['2', '3', '5', '6'], answer: 3, hint: 'Each CO₂ has two oxygen atoms. How many CO₂ molecules are there?', why: 'Three molecules with two oxygen atoms each: 3 × 2 = 6.' }
            },
            {
                title: 'Balancing: make both sides match',
                say: [
                    'Atoms can\'t appear or vanish, so an equation must have the **same atoms on both sides**. This is the **law of conservation of mass**.',
                    'Magnesium burns in oxygen to make magnesium oxide. Right now there are 2 oxygen atoms on the left but only 1 on the right. Fix it by changing **how many molecules** there are.',
                    'You can\'t change the small numbers. MgO₂ would be a different substance!'
                ],
                see: { kind: 'balance', left: ['Mg', 'O₂'], right: ['MgO'], answer: [2, 1, 2], done: 'Balanced: 2Mg + O₂ → 2MgO. You made 2 MgO to use both oxygens, and that needed 2 Mg.' },
                ask: { q: 'To balance an equation, you may change', options: ['The small numbers', 'The big numbers in front', 'The symbols', 'The arrow'], answer: 1, hint: 'Changing a small number gives you a different substance.', why: 'Big numbers only change how many molecules you have.' }
            },
            {
                title: 'Balancing a harder one',
                say: [
                    'Red-hot iron reacts with steam. It looks scary, but there is a trick: **start with the formula that has the most atoms**. Here that is Fe₃O₄.',
                    'It needs 4 oxygens, so how many H₂O is that? Then fix the hydrogen, and leave the iron for last because it is on its own.'
                ],
                see: { kind: 'balance', left: ['Fe', 'H₂O'], right: ['Fe₃O₄', 'H₂'], answer: [3, 4, 1, 4], done: 'Balanced: 3Fe + 4H₂O → Fe₃O₄ + 4H₂. Oxygen first, then hydrogen, then iron.' },
                ask: { q: 'Why is it easiest to fix the iron (Fe) last?', options: ['Iron is heavy', 'Iron doesn\'t react', 'Changing it upsets nothing else', 'It is a metal'], answer: 2, hint: 'Is there any other element inside the reactant Fe?', why: 'Fe on the left is a lone atom, so its number can change without touching oxygen or hydrogen.' }
            },
            {
                title: 'Joining up: combination',
                say: [
                    'Most reactions follow a few patterns. The first is the simplest: two things join and make **one** thing. That is a **combination reaction**.',
                    'This one is used to make whitewash: quick lime (CaO) and water make slaked lime, Ca(OH)₂.'
                ],
                see: { kind: 'scene', label: 'Calcium oxide and water joining to make calcium hydroxide', button: 'Add the water',
                    before: 'Two substances: CaO on the left and H₂O on the right.', after: 'Only one substance now: Ca(OH)₂. The mixture also gets very hot.',
                    atoms: [['Ca', 150, 110, 300, 110], ['O', 198, 110, 252, 110], ['O', 400, 110, 348, 110], ['H', 368, 134, 212, 110], ['H', 432, 134, 388, 110]] },
                ask: { q: 'Which one is a combination reaction?', options: ['CaCO₃ → CaO + CO₂', 'C + O₂ → CO₂', 'Fe + CuSO₄ → FeSO₄ + Cu', '2AgCl → 2Ag + Cl₂'], answer: 1, hint: 'Count the substances after the arrow.', why: 'Two substances go in and only one, CO₂, comes out.' }
            },
            {
                title: 'Breaking up: decomposition',
                say: [
                    'Now run it backwards. **One** substance breaks into two or more: a **decomposition reaction**.',
                    'Things don\'t fall apart by themselves here. They need a push of energy: **heat**, **light** or **electricity**. Heat some limestone and see.'
                ],
                see: { kind: 'scene', label: 'Calcium carbonate breaking into calcium oxide and carbon dioxide', button: 'Heat it',
                    before: 'One substance: limestone, CaCO₃.', after: 'Two substances: CaO (quick lime) stays behind, and CO₂ gas floats away.',
                    atoms: [['Ca', 238, 110, 130, 110], ['C', 310, 110, 440, 110], ['O', 286, 68, 178, 110], ['O', 358, 110, 488, 110], ['O', 286, 152, 392, 110]] },
                ask: { q: 'White silver chloride turns grey in sunlight. What gave the energy to break it up?', options: ['Heat from a burner', 'Electricity', 'Water', 'Light'], answer: 3, hint: 'It only had to be left in the sun.', why: 'Light splits it into silver, which looks grey, and chlorine. Old black and white photos used this.' }
            },
            {
                title: 'Pushing out: displacement',
                say: [
                    'Some metals are more **reactive**, which means they hold on to partners more strongly. Iron is more reactive than copper.',
                    'So when iron meets copper sulphate, it **pushes copper out and takes its partner**. This is a **displacement reaction**.'
                ],
                see: { kind: 'scene', label: 'Iron taking the place of copper in copper sulphate', button: 'Put the nail in',
                    before: 'Iron is alone. Copper is with its partner, SO₄. The solution is blue.', after: 'Iron has taken SO₄. Copper is alone and settles on the nail as a brown layer, and the blue fades.',
                    atoms: [['Fe', 130, 70, 340, 110], ['Cu', 368, 110, 150, 150], ['SO₄', 420, 110, 392, 110]] },
                ask: { q: 'What happens if you put copper in iron sulphate solution?', options: ['Nothing', 'Copper pushes iron out', 'It explodes', 'It turns blue at once'], answer: 0, hint: 'Which one is stronger, iron or copper?', why: 'Copper is less reactive, so it can\'t push iron out.' }
            },
            {
                title: 'Swapping: double displacement',
                say: [
                    'This time **both** sides have partners, and they **swap**. That is a **double displacement reaction**.',
                    'If one of the new pairs can\'t dissolve in water, it drops out as a solid. That solid is called a **precipitate**.'
                ],
                see: { kind: 'scene', label: 'Sodium sulphate and barium chloride swapping partners', button: 'Mix them',
                    before: 'Two clear solutions: Na₂SO₄ and BaCl₂.', after: 'Swapped! BaSO₄ can\'t dissolve, so it sinks as a white solid. NaCl stays dissolved.',
                    atoms: [['Na', 92, 110, 340, 70], ['SO₄', 144, 110, 232, 160], ['Na', 196, 110, 440, 120], ['Cl', 382, 110, 388, 70], ['Ba', 430, 110, 180, 160], ['Cl', 478, 110, 488, 120]] },
                ask: { q: 'What is a precipitate?', options: ['A gas that bubbles out', 'A solid that won\'t dissolve', 'A kind of acid', 'A hot liquid'], answer: 1, hint: 'Look at what sank in the picture.', why: 'It forms in the liquid but can\'t dissolve, so you see it as a solid.' }
            },
            {
                title: 'Hot ones and cold ones',
                say: [
                    'Reactions also move energy. If heat comes **out**, you feel it get warm: **exothermic** (think "exit"). If energy goes **in**, it can feel cold: **endothermic**.',
                    'Your body does this right now. Respiration joins glucose with oxygen and gives out the energy that keeps you alive.'
                ],
                see: { kind: 'tube', label: 'Feel the temperature', options: [
                    { label: 'Quick lime + water', colour: '#F4F4EC', bubbles: true, temp: 'up', caption: 'Hot! Heat comes out, so it is exothermic.' },
                    { label: 'Barium hydroxide + ammonium chloride', colour: '#DCEBFA', temp: 'down', caption: 'Cold! It takes heat from the tube and from your hand, so it is endothermic.' }
                ] },
                ask: { q: 'Why is respiration exothermic?', options: ['It needs sunlight', 'It makes us cold', 'It gives out energy', 'It uses up energy'], answer: 2, hint: 'What do we need food for?', why: 'Glucose and oxygen react in our cells and release energy.' }
            },
            {
                title: 'Oxygen moves: oxidation and reduction',
                say: [
                    'Watch where the **oxygen** goes. A substance that **gains oxygen** is **oxidised**. One that **loses oxygen** is **reduced**.',
                    'If one loses it, another must take it. So the two always happen together, and we call it a **redox reaction** (REDuction + OXidation).',
                    'With hydrogen it is the other way round: losing hydrogen is oxidation, and gaining it is reduction.'
                ],
                see: { kind: 'scene', label: 'Oxygen moving from copper oxide to hydrogen', button: 'Pass hydrogen over it',
                    before: 'Copper has the oxygen: black copper oxide, CuO.', after: 'Hydrogen took the oxygen, so hydrogen was oxidised. Copper oxide lost it, so it was reduced to brown copper.',
                    atoms: [['Cu', 150, 110, 150, 110], ['O', 198, 110, 400, 110], ['H', 410, 110, 368, 134], ['H', 444, 110, 432, 134]] },
                ask: { q: 'In ZnO + C → Zn + CO, what is oxidised?', options: ['Zinc oxide', 'Zinc', 'Oxygen', 'Carbon'], answer: 3, hint: 'Who has the oxygen at the end?', why: 'Carbon gains oxygen and becomes CO. Zinc oxide loses it, so it is reduced.' }
            },
            {
                title: 'Oxidation at home: rust and stale chips',
                say: [
                    'Oxidation happens slowly all around you. When air and water attack a metal, it is called **corrosion**. On iron we call it **rust**.',
                    'When oxygen attacks the oil in food, the food smells and tastes bad: **rancidity**. That is why chip packets are filled with **nitrogen** instead of air.',
                    'Both have the same cure: **keep oxygen away**.'
                ],
                see: { kind: 'rust' },
                ask: { q: 'Why does an airtight box keep snacks fresh for longer?', options: ['It keeps oxygen out', 'It keeps them warm', 'It adds nitrogen', 'It adds salt'], answer: 0, hint: 'What does the oil react with?', why: 'Less oxygen means the oil is oxidised more slowly.' }
            }
        ],
        recap: [
            'A reaction makes **new substances**, but the **atoms stay the same**.',
            'That is why equations must **balance**. Change only the **big numbers**.',
            '**Join** = combination. **Break** = decomposition. **Push out** = displacement. **Swap** = double displacement.',
            'Heat out = **exothermic**. Energy in = **endothermic**.',
            'Gains oxygen = **oxidised**. Loses oxygen = **reduced**. They always happen together.'
        ]
    },
    'science:2': {
        steps: [
            {
                title: 'Two families: acids and bases',
                say: [
                    'Lemon and curd taste **sour**. That is the taste of an **acid**. Soap feels **slippery** and tastes bitter. That is a **base**.',
                    'They are opposites, and each can cancel the other out. Keep that in mind, because the whole chapter grows from it.',
                    'We never taste chemicals to find out which is which. So how do we tell?'
                ],
                ask: { q: 'Which one is a base?', options: ['Lemon juice', 'Vinegar', 'Curd', 'Soap'], answer: 3, hint: 'Three of these are sour.', why: 'Soap is slippery and bitter, like other bases.' }
            },
            {
                title: 'Indicators: letting colour tell you',
                say: [
                    'Some dyes change colour when they meet an acid or a base. We call them **indicators**, because they indicate (show) what is there.',
                    'You may have seen one at home. A curry stain has **turmeric** in it, and it goes reddish-brown when you rub it with soap, because soap is a base.',
                    'Here is litmus, a purple dye. Drop it into each one.'
                ],
                see: { kind: 'tube', label: 'Purple litmus', colour: '#C9A7E8', start: 'Purple litmus in a tube. What will you add?', options: [
                    { label: 'Add acid', colour: '#FF8A8A', caption: 'Red. Acids turn litmus red.' },
                    { label: 'Add base', colour: '#7FA8FF', caption: 'Blue. Bases turn litmus blue.' },
                    { label: 'Add water', colour: '#C9A7E8', caption: 'Still purple. Water is neutral, neither acid nor base.' }
                ] },
                ask: { q: 'A liquid turns blue litmus red. The liquid is', options: ['A base', 'An acid', 'Pure water', 'Soap'], answer: 1, hint: 'Which one made the tube go red?', why: 'Acid turns litmus red. To remember the other one: Base is Blue.' }
            },
            {
                title: 'Indicators you can smell',
                say: [
                    'What if you couldn\'t see the colour? Some things change their **smell** instead. These are **olfactory indicators**, and "olfactory" just means "to do with smell".',
                    '**Onion** and **vanilla** both lose their smell in a base but keep it in an acid. **Clove oil** changes too.'
                ],
                ask: { q: 'Which would help a student who can\'t see colours well to test for a base?', options: ['Vanilla essence', 'Litmus paper', 'Turmeric', 'Methyl orange'], answer: 0, hint: 'Which one works by smell?', why: 'Its smell disappears in a base, so no colour is needed.' }
            },
            {
                title: 'What acids do to metals and chalk',
                say: [
                    'Acids are eager to react. Drop a metal in and it pushes the **hydrogen** out of the acid. Drop in chalk, eggshell or baking soda (carbonates) and you get **carbon dioxide**.',
                    'Both look like plain bubbles, so you need a test to tell them apart. Hydrogen burns with a **pop**. Carbon dioxide turns **lime water milky**.'
                ],
                see: { kind: 'tube', label: 'What goes into the acid?', start: 'A tube of dilute acid. Drop something in.', options: [
                    { label: 'Zinc', colour: '#D6ECFF', bubbles: true, solid: '#A9B7C6', caption: 'Hydrogen bubbles. Bring a candle close and it goes pop!' },
                    { label: 'Chalk', colour: '#EEF3F7', bubbles: true, solid: '#FFFFFF', caption: 'Carbon dioxide bubbles. This gas turns lime water milky.' },
                    { label: 'Copper oxide', colour: '#7FD1C7', caption: 'No bubbles. The black powder dissolves and the liquid turns blue-green: a salt and water.' }
                ] },
                ask: { q: 'Acid fizzes on a stone, and the gas turns lime water milky. The stone could be', options: ['Pure zinc', 'Pure iron', 'Limestone', 'Copper'], answer: 2, hint: 'Which gas turns lime water milky? What gives that gas?', why: 'Limestone is calcium carbonate, and carbonates give carbon dioxide.' }
            },
            {
                title: 'The secret inside every acid: H⁺',
                say: [
                    'Why do all acids behave alike? Because in **water** they all let go of the same thing: a hydrogen ion, **H⁺**. (An ion is an atom or group with a charge.)',
                    'H⁺ can\'t stay alone. It grabs a water molecule and makes **H₃O⁺**. No water means no H⁺, so completely dry acid gas doesn\'t act like an acid.',
                    'Bases do the matching thing. In water they give **OH⁻**.'
                ],
                see: { kind: 'scene', label: 'Hydrogen chloride meeting a water molecule', button: 'Add it to water',
                    before: 'HCl on the left, and a water molecule on the right.', after: 'H⁺ left chlorine and joined water, making H₃O⁺. Chlorine is now Cl⁻.',
                    atoms: [['H', 129, 110, 380, 69], ['Cl', 170, 110, 150, 110, 'Cl⁻'], ['O', 400, 110, 380, 110], ['H', 368, 134, 348, 134], ['H', 432, 134, 412, 134]] },
                ask: { q: 'Dry HCl gas doesn\'t change dry litmus paper. Why?', options: ['HCl isn\'t an acid', 'Without water it gives no H⁺', 'The paper is too thin', 'Gases have no atoms'], answer: 1, hint: 'What did HCl need in the picture before H⁺ came off?', why: 'It is H⁺ that changes the litmus, and HCl only gives H⁺ in water.' }
            },
            {
                title: 'Why acids light a bulb',
                say: [
                    'Ions carry charge. If ions are free to move in a liquid, electricity can flow through it. So a bulb can tell us whether there are **ions**.',
                    'Glucose (C₆H₁₂O₆) is full of hydrogen. Does that make it an acid? Test it.'
                ],
                see: { kind: 'tube', label: 'Which solution conducts?', start: 'A solution joined to a battery and a bulb. Pick one.', options: [
                    { label: 'Hydrochloric acid', colour: '#FFE3E3', bulb: true, caption: 'It glows. H⁺ and Cl⁻ ions carry the current.' },
                    { label: 'Sodium hydroxide', colour: '#DDE6FF', bulb: true, caption: 'It glows too. Na⁺ and OH⁻ ions carry the current.' },
                    { label: 'Glucose', colour: '#FFF8E1', bulb: false, caption: 'No light. Glucose holds on to its hydrogen, so there are no ions.' },
                    { label: 'Alcohol', colour: '#F1F5F9', bulb: false, caption: 'No light. Alcohol makes no ions either.' }
                ] },
                ask: { q: 'Glucose has hydrogen but isn\'t an acid, because', options: ['It is sweet', 'It is a solid', 'It doesn\'t dissolve', 'It doesn\'t give H⁺ in water'], answer: 3, hint: 'What was missing when the bulb stayed dark?', why: 'Having hydrogen isn\'t enough. An acid has to let it go as H⁺.' }
            },
            {
                title: 'Cancelling out: neutralisation',
                say: [
                    'Now you can see why acids and bases cancel. The acid brings **H⁺**. The base brings **OH⁻**. Put them together and you get **water**.',
                    'The leftover pair makes a **salt**. So acid + base → salt + water. This is **neutralisation**.'
                ],
                see: { kind: 'scene', label: 'An acid and a base making water and salt', button: 'Mix them',
                    before: 'Acid on the left: H⁺ and Cl⁻. Base on the right: Na⁺ and OH⁻.', after: 'H⁺ and OH⁻ joined to make water. Na⁺ and Cl⁻ are left in it: that is salt water!',
                    atoms: [['H⁺', 130, 70, 262, 110, 'H'], ['Cl⁻', 150, 150, 170, 150], ['Na⁺', 460, 70, 440, 70], ['OH⁻', 450, 150, 307, 110, 'OH']] },
                ask: { q: 'An antacid tablet helps when your stomach has too much acid. The tablet must be', options: ['A mild base', 'A strong acid', 'A sugar', 'Pure water'], answer: 0, hint: 'What cancels an acid?', why: 'Its OH⁻ joins the extra H⁺ and makes water. Milk of magnesia works like this.' }
            },
            {
                title: 'pH: how acidic is it?',
                say: [
                    'Lemon juice is safe to drink and battery acid is not, yet both are acids. We need a number for **how much** H⁺ there is. That number is **pH**.',
                    'It feels backwards at first: **more H⁺ means a lower pH**. 7 is the middle, which is neutral. Each step down has 10 times more H⁺ than the last.',
                    'Slide along and watch the ions. (The picture shows which side is winning, not the real amounts.)'
                ],
                see: { kind: 'ph' },
                ask: { q: 'Solution A has pH 3 and solution B has pH 6. Which has more H⁺?', options: ['B', 'They are equal', 'A', 'Neither has any'], answer: 2, hint: 'Slide from 6 down to 3 and watch the H⁺.', why: 'Lower pH means more H⁺, so A is more acidic.' }
            },
            {
                title: 'Diluting safely',
                say: [
                    'Mixing a strong acid with water gives out a **lot of heat**. The order you pour in decides whether that is safe.',
                    'Try both ways. (Only here! Never do this one yourself.)'
                ],
                see: { kind: 'tube', label: 'Which goes into which?', start: 'Pick what gets poured in.', options: [
                    { label: 'Acid slowly into water', colour: '#DDEBFF', temp: 'up', caption: 'It gets warm, but there is lots of water to soak up the heat. Safe, if you go slowly and stir.' },
                    { label: 'Water into acid', colour: '#FFD9C2', temp: 'up', bubbles: true, splash: true, caption: 'Danger! A little water gets so hot that it boils and throws acid out.' }
                ] },
                ask: { q: 'Which is the safe way?', options: ['Water into acid', 'Acid into water', 'Both together', 'It doesn\'t matter'], answer: 1, hint: 'You want lots of water there first.', why: 'The large amount of water soaks up the heat.' }
            },
            {
                title: 'pH in your day',
                say: [
                    'Now use what you know. **Teeth**: germs turn sugar into acid. Below pH **5.5** the acid starts to eat the enamel. Toothpaste is basic, so it cancels the acid.',
                    '**Bee sting**: it leaves an acid in your skin, so a mild base like **baking soda** soothes it.',
                    '**Soil**: if it is too acidic for plants, farmers add **lime**, which is a base. It is the same idea every time: cancel an acid with a base.'
                ],
                ask: { q: 'A lake has become too acidic because of acid rain. What could be added to help?', options: ['Vinegar', 'More rain water', 'Lemon juice', 'Powdered limestone'], answer: 3, hint: 'You need something that uses up acid.', why: 'Limestone reacts with the acid and raises the pH, just like lime on soil.' }
            },
            {
                title: 'Salts can be acidic or basic too',
                say: [
                    'A salt is what an acid and a base leave behind. If both were **strong**, they cancel fully and the salt is **neutral**, like NaCl.',
                    'If one was stronger, it leaves its mark. Think of a tug of war: **the stronger side wins**. Strong acid with weak base gives an acidic salt. Strong base with weak acid gives a basic salt.'
                ],
                ask: { q: 'Sodium carbonate comes from a strong base (NaOH) and a weak acid. Its solution is', options: ['Basic', 'Acidic', 'Neutral', 'Not a salt'], answer: 0, hint: 'Which side is stronger?', why: 'The strong base wins, so the pH is above 7.' }
            },
            {
                title: 'So much from common salt',
                say: [
                    'The salt in your kitchen is where many useful chemicals begin. Pass electricity through salt water and you get three at once. This is the **chlor-alkali process**: chlor for chlorine, alkali for sodium hydroxide.',
                    'Follow the arrows down and tap each box.'
                ],
                see: { kind: 'flow', rows: [
                    { items: [{ name: 'Common salt', formula: 'NaCl', about: 'comes from sea water or rock salt. Everything below starts here.' }] },
                    { arrow: 'electricity through salt water', items: [
                        { name: 'Sodium hydroxide', formula: 'NaOH', about: 'forms near the cathode. Used for soap and paper.' },
                        { name: 'Chlorine', formula: 'Cl₂', about: 'comes off at the anode. Kills germs in water.' },
                        { name: 'Hydrogen', formula: 'H₂', about: 'comes off at the cathode. Used as a fuel and to make ammonia.' }] },
                    { arrow: 'chlorine + dry slaked lime', items: [{ name: 'Bleaching powder', formula: 'Ca(ClO)₂', about: 'whitens cloth and paper, and makes water germ-free.' }] },
                    { start: 'Common salt also reacts with water, CO₂ and ammonia', items: [{ name: 'Baking soda', formula: 'NaHCO₃', about: 'gives off CO₂ when heated, so cakes rise. Also used in antacids.' }] },
                    { arrow: 'heat it, then crystallise with water', items: [{ name: 'Washing soda', formula: 'Na₂CO₃·10H₂O', about: 'cleans, softens hard water, and is used to make glass and soap.' }] }
                ] },
                ask: { q: 'Why does baking soda make a cake soft?', options: ['It adds sugar', 'It melts the flour', 'It gives off carbon dioxide', 'It kills germs'], answer: 2, hint: 'Tap Baking soda in the map.', why: 'The gas makes tiny bubbles inside the cake, and they puff it up.' }
            },
            {
                title: 'Water hiding in dry crystals',
                say: [
                    'Blue copper sulphate crystals look completely dry. But each unit has **5 water molecules** locked inside: CuSO₄·5H₂O. This is **water of crystallisation**.',
                    'Drive the water out, then put it back.'
                ],
                see: { kind: 'tube', label: 'Copper sulphate crystals', colour: 'transparent', start: 'A few crystals in a dry tube.', options: [
                    { label: 'Blue crystals', colour: 'transparent', solid: '#3F8CFF', caption: 'Blue, and they feel dry.' },
                    { label: 'Heat them', colour: 'transparent', solid: '#F3F4F6', temp: 'up', caption: 'The water leaves (you see drops on the glass) and the crystals turn white.' },
                    { label: 'Add water drops', colour: 'transparent', solid: '#3F8CFF', caption: 'Blue again! The water has gone back in.' }
                ] },
                ask: { q: 'Plaster of Paris sets hard when mixed with water, because it', options: ['Dries out', 'Takes in water and becomes gypsum', 'Turns into an acid', 'Loses its water'], answer: 1, hint: 'It is made by driving water out of gypsum. What if you give it back?', why: 'It turns back into gypsum, which is a hard solid. That is how a plaster holds a broken bone still.' }
            }
        ],
        recap: [
            'Acids give **H⁺** in water. Bases give **OH⁻**.',
            'H⁺ + OH⁻ makes **water**, so acids and bases **cancel out**, leaving a **salt**.',
            '**Lower pH = more H⁺**. 7 is neutral.',
            'Acid + metal gives **hydrogen** (pop). Acid + carbonate gives **carbon dioxide** (milky lime water).',
            'Common salt is the start of sodium hydroxide, chlorine, bleaching powder, baking soda and washing soda.'
        ]
    }
};
