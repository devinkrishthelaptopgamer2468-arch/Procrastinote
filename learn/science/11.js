// Science chapter 11: Electricity. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '11',
    notes: [
        { heading: 'Current and voltage' },
        { table: [['Quantity', 'Formula', 'Unit', 'Measured with'], ['**Current, I**', '**I = Q/t**', 'ampere (A)', '**Ammeter**, in **series**'], ['**Potential difference, V**', '**V = W/Q**', 'volt (V)', '**Voltmeter**, in **parallel**'], ['**Resistance, R**', '**R = V/I**', 'ohm (Ω)', ''], ['**Charge, Q**', 'Q = n × e', 'coulomb (C)', '']] },
        { point: 'Current is the flow of **electrons**, but by convention its direction is from **+ to −**, opposite to the electrons.' },
        { point: '1 electron = 1.6 × 10⁻¹⁹ C, so 1 C is about **6 × 10¹⁸ electrons**.' },
        { heading: 'Ohm\'s law and resistance' },
        { point: '**Ohm\'s law**: V is directly proportional to I, if the **temperature stays the same**. **V = IR**. The V–I graph is a **straight line through the origin**.' },
        { point: '**R = ρl/A**. Longer wire, more resistance. Thicker wire, less resistance. It also depends on the **material** and temperature.' },
        { point: '**Resistivity ρ** (unit Ω m) depends only on the material. Metals: very low. Insulators: very high. **Alloys** are higher than their metals and **don\'t burn easily** when hot, so they are used in toasters and irons.' },
        { point: '**Tungsten** for bulb filaments (very high melting point). **Copper and aluminium** for power lines (low resistivity).' },
        { heading: 'Joining resistors' },
        { table: [['', 'Series', 'Parallel'], ['Total', '**R = R₁ + R₂ + R₃**', '**1/R = 1/R₁ + 1/R₂ + 1/R₃**'], ['Same for all', '**Current**', '**Voltage**'], ['Splits up', 'Voltage', 'Current'], ['Compared with each', 'Bigger than the biggest', 'Smaller than the smallest']] },
        { point: 'Homes use **parallel**: every appliance gets 220 V, works on its own, and the rest stay on if one fails.' },
        { heading: 'Heating and power' },
        { point: '**Joule\'s law**: **H = I²Rt**. Used in heaters, irons, bulbs and **fuses**.' },
        { point: 'A **fuse** is a wire that melts when the current is too high. It is put in **series** with the appliance.' },
        { point: '**P = VI = I²R = V²/R**. Unit: watt (W).' },
        { point: 'Energy = power × time. **1 kWh = 1 unit = 3.6 × 10⁶ J**.' },
        { trap: 'To halve a wire\'s diameter makes its area a quarter, so R becomes 4 times. Use the area, not the diameter.' },
        { trap: 'For a bulb on a different voltage, its resistance stays the same but its power changes. Find R from V²/P first.' },
        { remember: 'Series: Same current. Parallel: same Potential.' }
    ],
    cards: [
        ['Electric current', 'Rate of flow of charge: I = Q/t'],
        ['1 ampere', '1 coulomb of charge flowing each second'],
        ['Potential difference', 'Work done to move a unit charge: V = W/Q'],
        ['1 volt', '1 joule of work to move 1 coulomb'],
        ['Ohm\'s law', 'V is proportional to I at a constant temperature: V = IR'],
        ['Resistance', 'How much a conductor opposes the flow of charge. Unit: ohm'],
        ['Resistivity', 'A property of the material itself. Unit: ohm metre'],
        ['R in terms of length and area', 'R = ρl/A'],
        ['Rheostat', 'A variable resistor, used to change the current'],
        ['Resistors in series', 'R = R₁ + R₂ + R₃. Same current in all'],
        ['Resistors in parallel', '1/R = 1/R₁ + 1/R₂ + 1/R₃. Same voltage across all'],
        ['How an ammeter is connected', 'In series'],
        ['How a voltmeter is connected', 'In parallel, across the two points'],
        ['Joule\'s law of heating', 'H = I²Rt'],
        ['Electric power', 'P = VI = I²R = V²/R'],
        ['1 kilowatt hour', '3.6 × 10⁶ J. It is the "unit" on an electricity bill'],
        ['Fuse', 'A wire that melts and breaks the circuit if the current is too high'],
        ['Why filaments are tungsten', 'It has a very high melting point (3380°C)'],
        ['Why toasters use alloys', 'Higher resistivity, and they don\'t burn easily when hot']
    ],
    questions: [
        ['A wire of resistance R is cut into five equal parts, which are joined in parallel. If the new resistance is R′, then R/R′ is', ['1/25', '1/5', '5', '25'], 3, 'Each part is R/5. Five in parallel give R/25.', 'Based on a textbook question'],
        ['Which does NOT give electric power?', ['I²R', 'IR²', 'VI', 'V²/R'], 1, 'The current is squared, not the resistance.', 'Based on a textbook question'],
        ['A bulb is marked 220 V, 100 W. On 110 V it uses', ['25 W', '50 W', '75 W', '100 W'], 0, 'Half the voltage gives a quarter of the power, since P = V²/R.', 'Based on a textbook question'],
        ['Two identical wires are joined first in series, then in parallel, across the same voltage. The ratio of heat in series to parallel is', ['1 : 2', '2 : 1', '1 : 4', '4 : 1'], 2, 'Series is 2R and parallel is R/2. Heat = V²t/R, so the ratio is 1 : 4.', 'Based on a textbook question'],
        ['A voltmeter is always connected', ['In series', 'To earth', 'In place of the battery', 'In parallel'], 3, 'It measures the difference between two points.', 'Based on a textbook question'],
        ['A current of 0.5 A flows for 10 minutes. The charge is', ['5 C', '300 C', '50 C', '20 C'], 1, 'Q = It = 0.5 × 600 = 300 C. Change minutes to seconds.', 'Based on a textbook question'],
        ['A 12 V battery sends 2.5 mA through a resistor. Its resistance is', ['4800 Ω', '30 Ω', '4.8 Ω', '480 Ω'], 0, 'R = 12 ÷ 0.0025 = 4800 Ω.', 'Based on a textbook question'],
        ['If a wire is made twice as long, its resistance becomes', ['Half', 'The same', 'Double', 'Four times'], 2, 'R is proportional to length.'],
        ['If a wire\'s diameter is doubled, its resistance becomes', ['Double', 'Half', 'Four times', 'One quarter'], 3, 'The area becomes four times bigger.', 'Based on a textbook question'],
        ['Resistors of 2 Ω, 3 Ω and 6 Ω in parallel give', ['11 Ω', '1 Ω', '2 Ω', '0.5 Ω'], 1, '1/2 + 1/3 + 1/6 = 1.'],
        ['In a series circuit, what is the same through every part?', ['Current', 'Voltage', 'Power', 'Heat'], 0, 'There is only one path.'],
        ['How many 176 Ω resistors in parallel draw 5 A from 220 V?', ['2', '3', '4', '8'], 2, 'R needed = 220 ÷ 5 = 44 Ω, and 176 ÷ 44 = 4.', 'Based on a textbook question'],
        ['1 kWh is equal to', ['3600 J', '1000 J', '3.6 × 10³ J', '3.6 × 10⁶ J'], 3, '1000 W × 3600 s.'],
        ['The cord of a heater doesn\'t glow while its coil does, because the cord has', ['More resistance', 'Less resistance', 'More current', 'No current'], 1, 'The same current flows, so less resistance means less heat.', 'Based on a textbook question'],
        ['The V–I graph of a metal wire at a steady temperature is a', ['Straight line through the origin', 'Curve', 'Circle', 'Line along the V axis'], 0, 'V is proportional to I.'],
        ['A heater of 44 Ω draws 5 A. The rate of producing heat is', ['220 W', '880 W', '1100 W', '8.8 W'], 2, 'P = I²R = 25 × 44 = 1100 W.', 'Based on a textbook question'],
        ['Which uses more energy: a 250 W TV in 1 hour, or a 1200 W toaster in 10 minutes?', ['The toaster', 'Both the same', 'Neither uses any', 'The TV'], 3, 'TV: 250 Wh. Toaster: 1200 ÷ 6 = 200 Wh.', 'Based on a textbook question'],
        ['Household circuits are in parallel because each appliance then', ['Shares the voltage', 'Gets the full voltage and its own switch', 'Has the same current', 'Uses no power'], 1, 'If one is off or fails, the others keep working.']
    ],
    written: [
        [2, 'What does it mean to say that the potential difference between two points is 1 V?', ['**1 joule** of work is done...', '...to move a charge of **1 coulomb** from one point to the other.'], 'Based on a textbook question'],
        [2, 'Why are the coils of toasters and irons made of an alloy and not a pure metal?', ['Alloys have a **higher resistivity**, so they produce more heat.', 'They **don\'t oxidise (burn) easily** at high temperatures.'], 'Based on a textbook question'],
        [2, 'A 9 V battery is joined in series with 0.2 Ω, 0.3 Ω, 0.4 Ω, 0.5 Ω and 12 Ω. What current flows through the 12 Ω resistor?', ['Total R = 0.2 + 0.3 + 0.4 + 0.5 + 12 = **13.4 Ω**.', 'I = 9 ÷ 13.4 = **0.67 A**. It is the same everywhere in series.'], 'Based on a textbook question'],
        [2, 'State Ohm\'s law. What condition does it need?', ['The potential difference across a conductor is **directly proportional to the current** through it: V = IR.', 'Its **temperature must stay the same**.']],
        [3, 'How would you connect three 6 Ω resistors to get (a) 9 Ω and (b) 4 Ω?', ['(a) **Two in parallel** give 3 Ω. Add the third **in series**: 3 + 6 = **9 Ω**.', '(b) **Two in series** give 12 Ω. Put the third **in parallel** with them.', '1/R = 1/12 + 1/6 = 3/12, so R = **4 Ω**.'], 'Based on a textbook question'],
        [3, 'Why isn\'t a series arrangement used for the circuits in a house?', ['The **voltage is shared**, so appliances don\'t get the 220 V they need.', 'If **one fails or is switched off**, all of them stop.', 'All get the **same current**, but different appliances need different amounts.'], 'Based on a textbook question'],
        [3, 'A 100 W lamp and a 60 W lamp are joined in parallel to a 220 V supply. What current is drawn?', ['First lamp: I = P/V = 100 ÷ 220 = **0.45 A**.', 'Second lamp: 60 ÷ 220 = **0.27 A**.', 'Total = 160 ÷ 220 = **0.73 A**.'], 'Based on a textbook question'],
        [3, 'A 400 W refrigerator runs 8 hours a day. What does it cost for 30 days at ₹3 per kWh?', ['Energy = 400 W × 8 h × 30 = 96,000 Wh.', 'That is **96 kWh** (96 units).', 'Cost = 96 × 3 = **₹288**.'], 'Based on a textbook question'],
        [5, 'What does the resistance of a wire depend on? A copper wire has diameter 0.5 mm and resistivity 1.6 × 10⁻⁸ Ω m. What length gives 10 Ω? What if the diameter is doubled?', ['R depends on **length** (more), **area** (less), **material** and temperature: **R = ρl/A**.', 'A = πr² = 3.14 × (0.25 × 10⁻³)² = **1.96 × 10⁻⁷ m²**.', 'l = RA/ρ = 10 × 1.96 × 10⁻⁷ ÷ 1.6 × 10⁻⁸ = about **122.7 m**.', 'Twice the diameter means **4 times the area**.', 'So the resistance becomes **one quarter**, 2.5 Ω.'], 'Based on a textbook question'],
        [5, 'A hot plate on 220 V has two coils, each of 24 Ω, that can be used alone, in series or in parallel. Find the current in each case. Which gives the most heat?', ['Formula: **I = V/R**.', 'Alone: 220 ÷ 24 = **9.2 A**.', 'Series: R = 48 Ω, so I = **4.6 A**.', 'Parallel: R = 12 Ω, so I = **18.3 A**.', '**Parallel** gives the most heat, because P = VI and the voltage is the same.'], 'Based on a textbook question']
    ],
    lesson: {
        steps: [
            {
                title: 'What flows in a wire?',
                say: [
                    'A metal is full of loose **electrons**, wandering about. Connect a battery and they all start drifting one way. That flow is **current**.',
                    'Current is counted like traffic: how much charge passes in one second. **I = Q ÷ t**, in **amperes**.'
                ],
                see: { kind: 'scene', label: 'Electrons in a wire', button: 'Connect the battery', before: 'No battery: the electrons are not going anywhere. No current.', after: 'They all moved the same way, towards the + end. That is a current.', atoms: [[90, 60], [180, 90], [270, 55], [360, 95], [130, 150], [220, 160], [310, 140]].map(([x, y]) => ({ s: 'e⁻', x, y, x2: x + 130, y2: y, r: 17, c: '#FFD84D' })) },
                ask: ['10 coulombs pass a point in 5 seconds. The current is', ['50 A', '0.5 A', '2 A', '15 A'], 2, 'How much passes each second?', 'I = Q ÷ t = 10 ÷ 5 = 2 A.']
            },
            {
                title: 'The push and the squeeze',
                say: [
                    'Think of water in a pipe. The pump\'s push is **voltage (V)**. A narrow pipe that makes it hard to flow is **resistance (R)**. The flow you get is **current (I)**.',
                    'More push, more flow. More squeeze, less flow. That is **Ohm\'s law: I = V ÷ R**. Play with both.'
                ],
                see: { kind: 'circuit', mode: 'ohm' },
                ask: ['You double the voltage and keep the resistance the same. The current', ['Doubles', 'Halves', 'Stays the same', 'Becomes zero'], 0, 'Try 3 V, then 6 V.', 'I = V ÷ R, so twice the push gives twice the flow.']
            },
            {
                title: 'What makes a wire hard to get through?',
                say: [
                    'Electrons bump into atoms on the way. A **longer** wire means more bumps. A **thicker** wire gives more room. And some **materials** are simply more crowded.',
                    'Together: **R = ρ × length ÷ area**.'
                ],
                see: { kind: 'sort', groups: ['More resistance', 'Less resistance'], items: [['Make the wire longer', 0, 'More atoms to bump into.'], ['Make it thicker', 1, 'More room to pass.'], ['Change copper to nichrome', 0, 'Nichrome is an alloy with a high resistivity.'], ['Make it shorter', 1, 'A shorter trip.'], ['Heat a metal wire', 0, 'Hot atoms shake more and get in the way.'], ['Make it thinner', 0, 'Less room.']], done: 'So power lines are thick copper or aluminium, and heater coils are long thin nichrome.' },
                ask: ['A wire is stretched to be longer and thinner. Its resistance', ['Drops', 'Rises', 'Stays the same', 'Becomes zero'], 1, 'Check both changes in the sorting game.', 'Longer and thinner both raise it.']
            },
            {
                title: 'One path or two?',
                say: [
                    'Two resistors can sit one after the other (**series**) or side by side (**parallel**).',
                    'Adding a second one in parallel makes the total resistance go **down**. Odd? Think of a second checkout opening in a shop.'
                ],
                see: { kind: 'circuit', mode: 'join', a: 6, b: 3, volts: 6 },
                ask: ['Two 10 Ω resistors in parallel give a total of', ['20 Ω', '10 Ω', '0 Ω', '5 Ω'], 3, 'Two equal paths are twice as easy as one.', '1/R = 1/10 + 1/10 = 2/10, so R = 5 Ω.']
            },
            {
                title: 'Why your house is wired in parallel',
                say: ['If your fan and light were in series, switching off the light would stop the fan. Match each fact to the right kind of circuit.'],
                see: { kind: 'sort', groups: ['Series', 'Parallel'], items: [['Same current everywhere', 0, 'There is only one path.'], ['Every appliance gets 220 V', 1, 'Each one connects straight to the supply.'], ['One bulb fails and all go off', 0, 'The single path is broken.'], ['Each has its own switch', 1, 'Each has its own path.'], ['Resistances simply add up', 0, 'R = R₁ + R₂.'], ['Total is less than the smallest', 1, 'More paths, easier flow.']], done: 'Series: Same current. Parallel: same Potential difference.' },
                ask: ['A fuse must be able to cut off the whole circuit. So it is placed in', ['Parallel', 'Either', 'Series', 'The battery'], 2, 'Which arrangement stops everything when one part breaks?', 'In series, all the current goes through it, so when it melts everything stops.']
            },
            {
                title: 'Electricity makes heat',
                say: [
                    'All those bumps make the wire hot. How hot? **H = I² × R × t**. The current is **squared**, so doubling it makes **four times** the heat.',
                    'That is great in an iron, but dangerous in a wall. A **fuse** is a thin wire that melts first and saves the rest.'
                ],
                see: { kind: 'scale', label: 'Current through a wire', unit: ' A', from: 1, to: 5, stops: [[1, '1 × the heat', 'Slightly warm.', '#FFE9A8'], [2, '4 × the heat', 'Twice the current, four times the heat.', '#FFD84D'], [3, '9 × the heat', 'Getting hot.', '#F9A23B'], [4, '16 × the heat', 'Glowing.', '#F0623A'], [5, 'The fuse melts!', '25 times the heat. The circuit breaks and the house is safe.', '#D7263D']] },
                ask: ['The current in a heater is tripled. The heat each second becomes', ['3 times', '9 times', '6 times', 'The same'], 1, 'The current is squared.', '3 × 3 = 9.']
            },
            {
                title: 'Power, and the electricity bill',
                say: [
                    '**Power** is how fast energy is used: **P = V × I**, in watts. A 1000 W heater uses energy ten times faster than a 100 W bulb.',
                    'The bill counts **kilowatt hours**: power in kW × hours. One of those is called one **unit**.'
                ],
                see: { kind: 'flow', begin: 'Tap each to see how long 1 unit lasts.', rows: [{ items: [{ name: 'LED bulb', formula: '10 W', about: '1000 ÷ 10 = 100 hours for one unit.' }, { name: 'Fan', formula: '50 W', about: '20 hours for one unit.' }, { name: 'TV', formula: '100 W', about: '10 hours for one unit.' }] }, { arrow: 'now the hungry ones', items: [{ name: 'AC', formula: '1500 W', about: 'about 40 minutes for one unit.' }, { name: 'Geyser', formula: '2000 W', about: 'only 30 minutes for one unit.' }] }] },
                ask: ['A 2 kW heater runs for 3 hours. How many units is that?', ['6', '1.5', '5', '6000'], 0, 'Units = kW × hours.', '2 × 3 = 6 kWh, which is 6 units.']
            }
        ],
        recap: [
            '**I = Q/t** and **V = W/Q**.',
            '**Ohm\'s law: V = IR**, if the temperature stays the same.',
            '**R = ρl/A**: long and thin means more, short and thick means less.',
            'Series: add them, **same current**. Parallel: add 1/R, **same voltage**.',
            'Homes are in **parallel**. A fuse is in **series**.',
            '**H = I²Rt** and **P = VI = I²R = V²/R**.',
            '1 unit = **1 kWh** = 3.6 × 10⁶ J.'
        ]
    }
});
