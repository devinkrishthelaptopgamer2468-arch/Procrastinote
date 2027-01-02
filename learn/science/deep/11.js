// Learn deeply, Science chapter 11: Electricity. How a part is written is explained in learn.js ("Learn deeply").
LearnDeep('science', '11', [
    {
        title: "What is a current?",
        see: 1,
        read: [
            "Water flowing in a river is a water current. **Electric charge** flowing through a wire is an **electric current**.",
            "A torch glows only when its path is complete. A continuous, **closed path** for a current is an **electric circuit**. A switch joins the path or breaks it.",
            ["Think", "You switch a torch off. Where does the gap come?", "At the **switch**. Once there is a break anywhere, the current stops everywhere."],
            ["Equation", "I = Q / t", "Current is the **rate of flow of charge**: how much charge passes a point in one second."],
            ["Words", ["Coulomb (C)", "The unit of charge. It is the charge of about **6 × 10¹⁸ electrons**."], ["Ampere (A)", "The unit of current. **1 A = 1 C per second.**"], ["mA and µA", "1 mA = 10⁻³ A. 1 µA = 10⁻⁶ A."]],
            ["Order", "How many electrons make 1 coulomb?", "One electron has a charge of 1.6 × 10⁻¹⁹ C.", "n = 1 ÷ (1.6 × 10⁻¹⁹)", "**n = 6.25 × 10¹⁸**"],
            "In a wire it is **electrons** that flow. But people studied electricity before electrons were known, and chose the direction of **positive** charge. So the current is said to go from **+ to −**, **opposite** to the way the electrons go.",
            ["Example", "A bulb takes 0.5 A for 10 minutes. Q = I × t = 0.5 × 600 = **300 C**. Note that minutes become **seconds**."],
            ["Check", "60 C of charge passes in 2 minutes. The current is", ["30 A", "0.5 A", "120 A", "2 A"], 1, "60 ÷ 120 s = 0.5 A."]
        ],
        tell: ["What is an electric current? Give its formula, units and direction.", [
            "**Electric current** is the **rate of flow of charge**: **I = Q/t**.",
            "An **electric circuit** is a **continuous and closed path** for current.",
            "Charge is in **coulombs**. 1 C is about **6 × 10¹⁸ electrons**. An electron has **1.6 × 10⁻¹⁹ C**.",
            "Current is in **amperes**. **1 A = 1 C/s**. Also mA and µA.",
            "Conventional current goes from **+ to −**, **opposite to the electrons**."
        ]]
    },
    {
        title: "What pushes the charge?",
        see: 2,
        read: [
            "Water in a flat pipe stays still. Lift one end, and it flows, because there is a difference in pressure.",
            ["Think", "What plays the part of that pressure in a wire?", "**Potential difference**. Electrons move only if there is a difference in electric pressure between the two ends."],
            "A **cell** makes this difference by chemical action, even when no current is being drawn. A **battery** is two or more cells together. Keeping the current going uses up the cell's **chemical energy**.",
            ["Equation", "V = W / Q", "Potential difference is the **work done to move one unit of charge** from one point to the other."],
            ["Words", ["Volt (V)", "**1 V** = 1 joule of work to move 1 coulomb of charge (1 J/C)"]],
            ["Example", "Moving 2 C through 12 V takes W = V × Q = **24 J**. And a 6 V battery gives **6 J** to every coulomb."],
            ["Table", ["", "Ammeter", "Voltmeter"], ["**Measures**", "Current", "Potential difference"], ["**Connected**", "In **series**", "In **parallel**, across the two points"]],
            ["Think", "Why must an ammeter be in series?", "All the current has to **go through it** to be counted, like people through a gate."],
            ["Check", "A voltmeter is always connected", ["In series", "In parallel", "Either way", "Without a battery"], 1, "It compares two points, so it goes across them."]
        ],
        tell: ["What is potential difference? How are ammeters and voltmeters connected?", [
            "Charges move only if there is a **potential difference**. A **cell or battery** gives it by chemical action.",
            "**V = W/Q**: work done to move a unit charge from one point to another.",
            "**1 V = 1 J/C**.",
            "**Ammeter** measures current, connected in **series**.",
            "**Voltmeter** measures potential difference, connected in **parallel**."
        ]]
    },
    {
        title: "Drawing circuits",
        see: 3,
        read: [
            "Nobody draws real bulbs and wires. We use **symbols**, and the drawing is called a **circuit diagram**.",
            ["Table", ["Part", "How its symbol looks"], ["Cell", "One long thin line (**+**) and one short thick line (**−**)"], ["Battery", "Several cells in a row"], ["Switch (plug key), open", "Brackets with a gap: ( )"], ["Switch (plug key), closed", "Brackets with a dot: (•)"], ["Wires joined", "Crossing lines with a **dot**"], ["Wires crossing, not joined", "One makes a small **hump** over the other"], ["Bulb", "A circle with a loop or cross inside"], ["Resistor", "A **zigzag** line"], ["Rheostat (variable resistor)", "A zigzag with an **arrow**"], ["Ammeter", "A circle with **A**"], ["Voltmeter", "A circle with **V**"]],
            ["Order", "Draw this on paper: three 2 V cells, and resistors of 5 Ω, 8 Ω and 12 Ω in series, with a key.", "Draw a large rectangle.", "Top: three cells in a row, and the key.", "Bottom: three zigzags, labelled.", "Put an **ammeter in the line**.", "Put a **voltmeter across** the 12 Ω one."],
            ["Think", "What would the two meters read?", "V = 6 V, and R = 5 + 8 + 12 = 25 Ω. So I = 6 ÷ 25 = **0.24 A**. Across 12 Ω: V = 0.24 × 12 = **2.88 V**."],
            ["Careful", "In the cell's symbol, the **long** line is **+**. Many people mix it up."],
            ["Check", "A zigzag line with an arrow through it is a", ["Bulb", "Rheostat", "Battery", "Fuse"], 1, "The arrow means that it can be changed."]
        ],
        tell: ["Describe the symbols for the parts of a circuit.", [
            "**Cell**: long line **+**, short line **−**. **Battery**: several cells.",
            "**Plug key**: open ( ) and closed (•).",
            "**Joined** wires have a dot. **Crossing** wires have a hump.",
            "**Resistor**: zigzag. **Rheostat**: zigzag with an arrow.",
            "**Ammeter**: A in a circle, in series. **Voltmeter**: V in a circle, in parallel."
        ]]
    },
    {
        title: "Ohm's law",
        see: 4,
        read: [
            ["Lab", "How do V and I go together?", "Connect a **nichrome** wire with an ammeter in series and a voltmeter across it. Use one 1.5 V cell first, then two, three and four. Each time write down V and I, and work out V/I.", "When V doubles, I doubles. **V/I comes out the same** every time. The graph of V against I is a **straight line through the origin**.", "V and I are **directly proportional**."],
            ["Equation", "V = I R", "**Ohm's law**: the potential difference across a metal wire is directly proportional to the current through it, **if its temperature stays the same**."],
            "The constant, R, is the **resistance**: how much the wire opposes the flow of charge.",
            ["Words", ["Ohm (Ω)", "The unit of resistance. **1 Ω = 1 V ÷ 1 A.**"], ["Resistor", "A conductor with a noticeable resistance"], ["Rheostat", "Changes the resistance in a circuit, and so the current, **without changing the cells**"]],
            ["Think", "What causes resistance inside a wire?", "Electrons aren't completely free. The **atoms** they pass among attract them and hold them back."],
            ["Example", "A 1200 Ω bulb on 220 V takes 220 ÷ 1200 = **0.18 A**. A 100 Ω heater takes **2.2 A**. Same supply, very different currents."],
            ["Think", "A heater takes 4 A at 60 V. What does it take at 120 V?", "R = 60 ÷ 4 = 15 Ω. Then I = 120 ÷ 15 = **8 A**. Double the V, and you get double the I."],
            ["Lab", "Different things in the gap", "Keep four cells and an ammeter the same. In the gap, put a nichrome wire, then a torch bulb, then a 10 W bulb.", "The current is different each time.", "Each has its own **resistance**. Good conductors have a low one, poor conductors higher, and insulators very high."],
            ["Check", "If the resistance is doubled and V stays the same, the current", ["Doubles", "Halves", "Stays the same", "Becomes four times"], 1, "I = V/R. Current is inversely proportional to resistance."]
        ],
        tell: ["State Ohm's law, describe the experiment, and explain resistance.", [
            "**Ohm's law**: V is **directly proportional** to I at **constant temperature**. **V = IR**.",
            "The **V–I graph** is a **straight line through the origin**.",
            "**Resistance** is the property of opposing the flow of charge. Unit: **ohm (Ω)**. **1 Ω = 1 V/1 A**.",
            "**I = V/R**: double the resistance, half the current.",
            "A **rheostat** changes the current without changing the voltage source.",
            "Resistance comes from electrons being held back by the **atoms**.",
            "**Good conductor**: low resistance. **Insulator**: very high."
        ]]
    },
    {
        title: "What decides the resistance?",
        see: 4,
        read: [
            ["Lab", "Change one thing at a time", "In a circuit with an ammeter, use a nichrome wire. Then try one **twice as long**. Then a **thicker** one. Then a **copper** one of the same size.", "Twice as long: current is **half**. Thicker: current is **more**. Copper: current is much more.", "Resistance depends on **length, thickness and material**."],
            ["Think", "Picture a crowded corridor. When is it hardest to get through?", "When it is **long** and **narrow**. It is the same for electrons in a wire."],
            ["Equation", "R = ρ l / A", "l is the length and A the area of cross-section. **ρ (rho)** is the **resistivity**, which depends on the material. Its unit is **Ω m**."],
            ["Table", ["Change", "What happens to R"], ["Length × 2", "**× 2**"], ["Area × 2", "**÷ 2**"], ["Diameter × 2", "**÷ 4**, as area goes with the square"], ["Hotter", "Changes too"]],
            ["Example", "A wire has R = 4 Ω. A wire of the same material with **half the length and twice the area** has R = 4 × ½ × ½ = **1 Ω**."],
            ["Order", "Finding a material: a 1 m wire, 0.3 mm wide, has R = 26 Ω.", "A = πd²/4 = 3.14 × (3 × 10⁻⁴)² ÷ 4", "ρ = R A / l", "**ρ = 1.84 × 10⁻⁶ Ω m**", "The table says: **manganese**"],
            ["Careful", "**Resistance** belongs to one piece of wire. **Resistivity** belongs to the material, and doesn't change if you cut the wire."],
            ["Check", "A wire is stretched to twice its length, so its area halves. Its resistance becomes", ["Half", "Double", "4 times", "The same"], 2, "Length × 2 and area ÷ 2, so 2 × 2 = 4 times."]
        ],
        tell: ["On what does resistance depend? Explain resistivity.", [
            "**R ∝ l** (length) and **R ∝ 1/A** (area of cross-section).",
            "It also depends on the **material** and the **temperature**.",
            "**R = ρ l / A**.",
            "**ρ** is the **resistivity**, in **Ω m**. It is a property of the **material**.",
            "A **thick** wire lets current flow more easily than a thin one of the same material."
        ]]
    },
    {
        title: "Which metal for which job?",
        see: { kind: 'scale', label: 'Resistivity', from: 1, to: 5, stops: [[1, 'Silver, copper', 'Best of all. Copper is used for wires.', '#C97B3D'], [2, 'Aluminium', 'Also good, and light. Used for power lines.', '#9AA7B5'], [3, 'Tungsten', 'Used in bulb filaments.', '#7D7F8A'], [4, 'Nichrome and other alloys', 'Used for heating.', '#B5523B'], [5, 'Glass, rubber', 'Insulators. Over a million million times higher.', '#5B6EAE']], unit: '' },
        read: [
            ["Table", ["Kind", "Resistivity (Ω m)", "Examples"], ["**Metals and alloys**", "10⁻⁸ to 10⁻⁶", "Silver, copper, nichrome"], ["**Insulators**", "10¹² to 10¹⁷", "Rubber, glass"]],
            "**Silver** is the best conductor, with **copper** just after it. Iron (10 × 10⁻⁸) conducts better than mercury (94 × 10⁻⁸).",
            "An **alloy** has a **higher** resistivity than the metals it is made from.",
            ["Think", "Why are toaster coils made of an alloy like **nichrome** and not of a pure metal?", "Two reasons. Its resistivity is **high**, so it gets hot. And it **doesn't oxidise (burn) easily** even when red-hot."],
            ["List", "So we use:", "**Nichrome** (an alloy of nickel, chromium, manganese and iron): irons, toasters, heaters", "**Tungsten**: filaments of bulbs", "**Copper and aluminium**: wires that carry electricity a long way"],
            ["Careful", "You don't have to memorise the table of resistivities. They will be given in the question."],
            ["Check", "Electric irons use an alloy because it", ["Is cheaper than iron", "Has low resistance", "Doesn't oxidise easily when hot", "Is a good insulator"], 2, "A pure metal would soon burn away."]
        ],
        tell: ["Which materials are used for wires, filaments and heating coils, and why?", [
            "Metals and alloys have **very low resistivity** (10⁻⁸ to 10⁻⁶ Ω m). Insulators have **10¹² to 10¹⁷**.",
            "**Silver** is the best conductor, then **copper**.",
            "**Alloys** have **higher resistivity** than the metals in them, and **don't oxidise easily** at high temperatures.",
            "So alloys like **nichrome** are used in **heating devices**.",
            "**Tungsten** is used for filaments, and **copper and aluminium** for transmission lines."
        ]]
    },
    {
        title: "Resistors in series",
        see: 5,
        read: [
            "Join resistors **end to end**, and they are **in series**. There is only one path.",
            ["Lab", "Move the ammeter about", "Join 1 Ω, 2 Ω and 3 Ω in series with a 6 V battery. Put the ammeter at different places. Then put a voltmeter across the whole, and across each one.", "The **current is the same everywhere**. The voltages across each **add up** to the battery's.", "One path means the same current in every part."],
            ["Equation", "V = V₁ + V₂ + V₃", "The voltage is shared out."],
            ["Order", "Where does the formula come from?", "V = V₁ + V₂ + V₃", "IR = IR₁ + IR₂ + IR₃", "Divide by I", "**Rₛ = R₁ + R₂ + R₃**"],
            ["Think", "Is the total larger or smaller than each one?", "**Larger than the largest.** It is like making one long wire."],
            ["Example", "A 20 Ω lamp and a 4 Ω conductor in series on 6 V. R = **24 Ω**. I = 6 ÷ 24 = **0.25 A**. Lamp: 0.25 × 20 = **5 V**. Conductor: **1 V**. Check: 5 + 1 = 6."],
            ["Check", "In a series circuit, which is the same for all resistors?", ["Voltage", "Current", "Resistance", "Power"], 1, "There is only one path, so the same charge goes through all of them."]
        ],
        tell: ["Explain resistors in series, and get the formula.", [
            "**Series**: joined **end to end**, with one path.",
            "**Current is the same** through each.",
            "**V = V₁ + V₂ + V₃**.",
            "So **Rₛ = R₁ + R₂ + R₃**.",
            "The total is **greater than any single** resistance."
        ]]
    },
    {
        title: "Resistors in parallel",
        see: 5,
        read: [
            "Join resistors **between the same two points**, and they are **in parallel**. Now the current has several paths.",
            ["Lab", "Measure each branch", "Join three resistors in parallel with a battery. Put the voltmeter across each. Then put the ammeter in the main line, and in each branch.", "The **voltage is the same** across each. The branch currents **add up** to the main current.", "I = I₁ + I₂ + I₃."],
            ["Order", "Where does the formula come from?", "I = I₁ + I₂ + I₃", "V/R = V/R₁ + V/R₂ + V/R₃", "Divide by V", "**1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃**"],
            ["Think", "Is the total larger or smaller than each one?", "**Smaller than the smallest.** More doors let more people through."],
            ["Example", "5 Ω, 10 Ω and 30 Ω in parallel on 12 V. Currents: 2.4, 1.2 and 0.4 A. Total **4 A**. 1/R = 1/5 + 1/10 + 1/30 = 1/3, so R = **3 Ω**."],
            ["Careful", "Don't forget to turn it over at the end. 1/R = 1/3 means R = **3**, not 1/3."],
            ["Think", "1 Ω and 1,000,000 Ω in parallel. About what is the total?", "A little **less than 1 Ω**. It is always smaller than the smallest."],
            ["Words", ["Equivalent resistance", "The **one** resistor that could take the place of the whole group and give the same current"], ["Reciprocal", "One divided by a number. In parallel you add the reciprocals."]],
            ["Check", "Two 10 Ω resistors in parallel give", ["20 Ω", "10 Ω", "5 Ω", "0.2 Ω"], 2, "For equal ones, divide by how many there are."]
        ],
        tell: ["Explain resistors in parallel, and get the formula.", [
            "**Parallel**: joined between the **same two points**.",
            "**Voltage is the same** across each.",
            "**I = I₁ + I₂ + I₃**.",
            "So **1/Rₚ = 1/R₁ + 1/R₂ + 1/R₃**.",
            "The total is **less than the smallest** resistance."
        ]]
    },
    {
        title: "Mixed circuits, and your home",
        see: 5,
        read: [
            "Many circuits have both. Work from the **inside out**: turn each parallel group into one resistor first, then add what is in series.",
            ["Order", "Together: 10 Ω and 40 Ω in parallel, then 30, 20 and 60 Ω in parallel, with the two groups in series on 12 V.", "First group: 1/R = 1/10 + 1/40 = 5/40, so **8 Ω**", "Second group: 1/R = 1/30 + 1/20 + 1/60 = 6/60, so **10 Ω**", "Total: 8 + 10 = **18 Ω**", "I = 12 ÷ 18 = **0.67 A**"],
            ["Think", "You have 2, 3 and 6 Ω. How do you make (a) 4 Ω, (b) 1 Ω?", "(a) 3 and 6 in parallel make 2, then add 2 in series: **4 Ω**. (b) All three in parallel: 1/2 + 1/3 + 1/6 = 1, so **1 Ω**."],
            ["Think", "With 4, 8, 12 and 24 Ω, what are the largest and smallest you can make?", "All in series: **48 Ω**. All in parallel: 1/4 + 1/8 + 1/12 + 1/24 = 12/24, so **2 Ω**."],
            ["List", "Why homes are wired in parallel:", "Every appliance gets the **full 220 V**.", "Each takes **the current it needs**. A heater and a bulb need very different ones.", "If one stops, the **others keep working**.", "Each has its **own switch**."],
            ["Example", "Old **fairy lights** were in series. One dead bulb put them all out, and the electrician had to test every one."],
            ["Order", "A 100 Ω lamp, a 50 Ω toaster and a 500 Ω water filter are in parallel on 220 V. An iron takes as much current as all three.", "1/R = 1/100 + 1/50 + 1/500 = 16/500", "**R = 31.25 Ω**", "I = 220 ÷ 31.25 = **7.04 A**"],
            ["Check", "One bulb in your home fuses. The others stay on because they are", ["In series", "In parallel", "Made of tungsten", "Of low power"], 1, "Each bulb has its own path."]
        ],
        tell: ["How do you work out a mixed circuit? Why are homes wired in parallel?", [
            "Replace each **parallel group** with one resistor, then **add** what is in series.",
            "All in **series** gives the **highest** resistance, and all in **parallel** gives the **lowest**.",
            "In parallel, every appliance gets the **same full voltage**.",
            "Each takes the **current it needs**.",
            "If one **fails**, the rest keep working. In series, **all stop**."
        ]]
    },
    {
        title: "Why wires get hot: Joule's law",
        see: 6,
        read: [
            "Leave a fan running for hours and it gets warm. Part of the energy did useful work, and the rest became **heat**.",
            "If a circuit has **only resistors**, **all** the energy becomes heat. This is the **heating effect of electric current**.",
            ["Order", "How much heat?", "Work to move charge Q through V is VQ.", "Q = It, so the energy is **VIt**.", "V = IR, so", "**H = I²Rt**"],
            ["List", "**Joule's law of heating**: the heat is directly proportional to", "the **square of the current** (for a given resistance)", "the **resistance** (for a given current)", "the **time**"],
            ["Think", "You double the current. How much more heat?", "**Four times**, because of the square."],
            ["Example", "A 20 Ω iron takes 5 A for 30 s: H = 5² × 20 × 30 = **15,000 J**. Moving 96,000 C through 50 V gives H = VQ = **4.8 × 10⁶ J**."],
            ["Think", "100 J of heat is made each second in a 4 Ω resistor. What is the voltage?", "I² = 100 ÷ 4 = 25, so I = 5 A. V = 5 × 4 = **20 V**."],
            ["Think", "Why does a heater's coil glow while its cord stays cool? The same current goes through both.", "The coil's **resistance is high**, and the cord's is very low. H goes with R."],
            ["Check", "The heat made in a resistor becomes 9 times as much when the current becomes", ["9 times", "3 times", "81 times", "4.5 times"], 1, "3 × 3 = 9."]
        ],
        tell: ["Explain the heating effect of current and Joule's law.", [
            "In a **purely resistive** circuit, all the energy from the source becomes **heat**.",
            "**H = VIt = I²Rt**.",
            "**Joule's law**: H is proportional to **I²**, to **R** and to **t**.",
            "A heater's **element glows** and its **cord doesn't**, because the element has a much **higher resistance**."
        ]]
    },
    {
        title: "Putting heat to work",
        see: { kind: 'sort', groups: ['Heat is useful', 'Heat is wasted'], items: [['Electric iron', 0, 'Joule heating does the job.'], ['Toaster', 0, 'Red-hot nichrome.'], ['Kettle', 0, 'It heats water.'], ['Fuse', 0, 'It melts to save the circuit.'], ['Fan motor getting warm', 1, 'You wanted only movement.'], ['Computer getting hot', 1, 'It can harm the parts.'], ['Power lines warming up', 1, 'Energy lost on the way.']], done: 'Every current makes some heat. Sometimes we want it, and sometimes we don\'t.' },
        read: [
            "Heating in a circuit **can't be avoided**. Often it is a waste, and it can damage parts. But it is useful in an **iron, toaster, oven, kettle or heater**.",
            "A **bulb** also works by heat. Its thin **filament** gets so hot that it gives off light.",
            ["List", "How a bulb is made:", "The filament is **tungsten**: strong, with a very high melting point (**3380°C**).", "It is held so that it **keeps its heat**.", "The bulb is filled with **nitrogen and argon**. They don't react, so the filament **lasts longer**."],
            ["Think", "Where does most of a filament bulb's energy go?", "Into **heat**. Only a small part becomes light."],
            "A **fuse** protects your home. It is a thin wire that **melts** if the current gets too large, and so breaks the circuit.",
            ["List", "About a fuse:", "It is joined in **series** with the appliance.", "It is made of a metal or alloy with a suitable **melting point**: aluminium, copper, iron or lead.", "It sits in a holder of **porcelain** with metal ends.", "It is rated: **1 A, 2 A, 3 A, 5 A, 10 A**..."],
            ["Example", "A 1 kW iron on 220 V takes 1000 ÷ 220 = **4.54 A**. So it needs a **5 A** fuse: just above the normal current."],
            ["Words", ["Cartridge fuse", "The fuse wire inside a small **porcelain** tube with metal ends"], ["Dissipated", "Given off as heat and lost"]],
            ["Check", "A fuse must be connected", ["In parallel", "In series", "To the earth", "Outside the house"], 1, "All the current has to pass through it, or it can't stop it."]
        ],
        tell: ["Describe uses of the heating effect, how a bulb is built, and how a fuse works.", [
            "Used in **irons, toasters, ovens, kettles and heaters**.",
            "**Bulb**: **tungsten** filament, with a high melting point (**3380°C**).",
            "Filled with **inactive nitrogen and argon** to make the filament last. Most power becomes **heat**, a little becomes **light**.",
            "**Fuse**: melts and **breaks the circuit** when the current is too high. Connected in **series**.",
            "Made of metal or alloy of a suitable **melting point**, in a **porcelain** holder. Rated 1 A, 2 A, 5 A and so on."
        ]]
    },
    {
        title: "Power and the electricity bill",
        see: 7,
        read: [
            "**Electric power** is how fast electrical energy is used.",
            ["Equation", "P = V I = I²R = V²/R", "Use the one that fits what you have been given. The unit is the **watt (W)**: **1 W = 1 V × 1 A**."],
            ["Example", "A bulb takes 0.50 A at 220 V: P = **110 W**. A motor takes 5 A at 220 V: P = **1100 W**, and in 2 hours it uses **2.2 kW h**."],
            "A watt is small, so we use the **kilowatt: 1 kW = 1000 W**.",
            ["Equation", "energy = power × time", "The electricity board counts in **kilowatt hours (kW h)**. One kW h is one '**unit**' on your bill."],
            ["Order", "How many joules are in 1 kW h?", "1 kW h = 1000 W × 3600 s", "**= 3.6 × 10⁶ J**"],
            ["Order", "A bill: a 400 W fridge runs 8 hours a day for 30 days, at ₹3 a unit.", "0.4 kW × 8 h × 30 = **96 kW h**", "96 × 3 = **₹288**"],
            ["Think", "An iron uses 840 W at its hottest and 360 W at its lowest, on 220 V. Current and resistance each time?", "Hottest: I = 840 ÷ 220 = **3.82 A**, R = **57.6 Ω**. Lowest: I = **1.64 A**, R = **134 Ω**. Less resistance, more heat."],
            ["Careful", "You don't pay for electrons. They aren't used up. You pay for the **energy** that moves them."],
            ["Check", "A 1000 W heater runs for 3 hours. How many units does it use?", ["3", "300", "3000", "0.33"], 0, "1 kW × 3 h = 3 kW h."]
        ],
        tell: ["Explain electric power and how an electricity bill is worked out.", [
            "**Power** is the rate at which energy is used. **P = VI = I²R = V²/R**.",
            "Unit: **watt**. **1 W = 1 V × 1 A**. **1 kW = 1000 W**.",
            "**Energy = power × time**.",
            "**1 kW h = 1 unit = 3.6 × 10⁶ J**.",
            "**Cost = units × price per unit**.",
            "Electrons **aren't used up**. We pay for the **energy**."
        ]]
    }
]);
