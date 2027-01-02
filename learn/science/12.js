// Science chapter 12: Magnetic Effects of Electric Current. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '12',
    notes: [
        { heading: 'Magnetic field' },
        { point: '**Oersted** (1820) noticed that a current in a wire turns a compass needle, so **electricity and magnetism are linked**.' },
        { point: '**Magnetic field**: the region around a magnet where its force can be felt. It has both **size and direction**.' },
        { point: '**Field lines**: leave the **north** pole and enter the **south** pole outside, and go south to north **inside**, so they are **closed curves**. Closer lines = **stronger field**. They **never cross**.' },
        { heading: 'Field from a current' },
        { table: [['Shape', 'Field', 'Stronger when'], ['**Straight wire**', '**Circles** centred on the wire', 'More current, or closer to the wire'], ['**Circular loop**', 'Circles near the wire, nearly **straight at the centre**', 'More turns, more current'], ['**Solenoid** (long coil)', 'Like a **bar magnet**. Inside it is **uniform**: straight parallel lines', 'More turns, more current, soft iron core']] },
        { point: '**Right-hand thumb rule**: thumb along the current, and the curled fingers show the field.' },
        { point: '**Electromagnet**: soft iron inside a solenoid. It is a magnet only while the current flows.' },
        { heading: 'Force on a wire in a field' },
        { point: 'A current-carrying wire in a magnetic field feels a **force**. Reverse the current **or** the field and the force reverses.' },
        { point: 'The force is **largest when the wire is at right angles** to the field, and zero when parallel.' },
        { point: '**Fleming\'s left-hand rule**: **F**irst finger = **F**ield, se**C**ond finger = **C**urrent, thu**M**b = **M**otion (force).' },
        { point: 'Used in motors, loudspeakers, microphones and measuring instruments. **MRI** uses magnetism to make images of the body.' },
        { heading: 'Electricity at home' },
        { table: [['Wire', 'Colour', 'Job'], ['**Live**', '**Red**', 'Carries current in, at 220 V'], ['**Neutral**', '**Black**', 'Completes the circuit, at about 0 V'], ['**Earth**', '**Green**', 'Safety: joined to a metal plate deep in the ground']] },
        { point: 'India: **220 V, 50 Hz AC**. Two circuits: **15 A** for geysers and coolers, **5 A** for bulbs and fans.' },
        { point: '**Short circuit**: live and neutral touch, so the current jumps up suddenly. **Overloading**: too many appliances on one socket, a voltage rise, or damaged insulation.' },
        { point: 'A **fuse** melts and breaks the circuit. The **earth wire** lets leaked current go to the ground, so you don\'t get a severe shock from a metal body.' },
        { trap: 'For the direction of a field, use the right hand. For the direction of a force, use the left.' },
        { trap: 'An electron beam moves opposite to the current. Reverse its direction before using Fleming\'s rule.' },
        { remember: 'Left hand, from the thumb: "Father, Mother, Child" = Force, Magnetic field, Current.' }
    ],
    cards: [
        ['Oersted\'s discovery', 'A current in a wire turns a compass needle'],
        ['Magnetic field', 'The region around a magnet where its force can be felt'],
        ['Direction of field lines outside a magnet', 'From north to south'],
        ['Why field lines never cross', 'A compass can\'t point in two directions at once'],
        ['Right-hand thumb rule', 'Thumb = current, curled fingers = field'],
        ['Field around a straight wire', 'Circles with the wire at the centre'],
        ['Solenoid', 'A long coil of insulated wire. It acts like a bar magnet'],
        ['Field inside a solenoid', 'Uniform: straight, parallel lines'],
        ['Electromagnet', 'A soft iron core in a coil. It works only while current flows'],
        ['Fleming\'s left-hand rule', 'First finger = field, second = current, thumb = force'],
        ['When the force on a wire is largest', 'When the current is at right angles to the field'],
        ['Live wire', 'Red insulation, 220 V'],
        ['Neutral wire', 'Black insulation, about 0 V'],
        ['Earth wire', 'Green insulation. A safety path to the ground'],
        ['Short circuit', 'Live and neutral touch, and the current rises suddenly'],
        ['Overloading', 'Too much current is drawn, as with too many appliances on one socket'],
        ['Mains supply in India', '220 V, 50 Hz, alternating current'],
        ['Use of soft iron in an electromagnet', 'It becomes magnetic easily and loses it easily']
    ],
    questions: [
        ['The magnetic field near a long straight wire is made of', ['Straight lines parallel to the wire', 'Straight lines at right angles to it', 'Lines spreading out from the wire', 'Circles centred on the wire'], 3, 'Use the right-hand thumb rule.', 'Based on a textbook question'],
        ['At the time of a short circuit, the current', ['Drops a lot', 'Increases heavily', 'Stays the same', 'Keeps changing direction'], 1, 'The resistance falls almost to zero.', 'Based on a textbook question'],
        ['The insulation of an earth wire is usually', ['Green', 'Red', 'Black', 'Blue'], 0, 'Live is red and neutral is black.', 'Based on a textbook question'],
        ['Inside a long solenoid the magnetic field is', ['Zero', 'Weaker near one end', 'The same everywhere', 'Circular'], 2, 'The lines are straight and parallel.', 'Based on a textbook question'],
        ['The force on a current-carrying wire in a field is largest when the wire is', ['Parallel to the field', 'At 30°', 'At 45°', 'At right angles to the field'], 3, 'It is zero when they are parallel.', 'Based on a textbook question'],
        ['Which rule gives the direction of the force on a wire?', ['Right-hand thumb rule', 'Fleming\'s left-hand rule', 'Ohm\'s law', 'Joule\'s law'], 1, 'The thumb shows the force.'],
        ['Two magnetic field lines never cross because', ['A compass would point two ways', 'They repel', 'They are too thin', 'They are straight'], 0, 'At any point the field has only one direction.', 'Based on a textbook question'],
        ['Outside a bar magnet, field lines go from', ['South to north', 'East to west', 'North to south', 'The centre outwards'], 2, 'Inside they go back from south to north.'],
        ['Crowded field lines show', ['A weak field', 'No field', 'A changing field', 'A strong field'], 3, 'The poles have the most crowded lines.'],
        ['What happens if the current in a wire is reversed?', ['The field disappears', 'The field direction reverses', 'The field doubles', 'Nothing'], 1, 'Turn your right thumb round and your fingers curl the other way.'],
        ['The core of an electromagnet is made of', ['Soft iron', 'Steel', 'Copper', 'Plastic'], 0, 'It loses its magnetism as soon as the current stops.'],
        ['A fuse protects a circuit by', ['Lowering the voltage', 'Storing charge', 'Melting when the current is too high', 'Changing AC to DC'], 2, 'Joule heating melts the fuse wire.'],
        ['The potential difference between live and neutral wires in India is', ['110 V', '50 V', '440 V', '220 V'], 3, 'The frequency is 50 Hz.'],
        ['An electron beam goes from the back wall to the front wall and is pushed to your right. (Your back is to the back wall.) The field is', ['Upwards', 'Downwards', 'To the left', 'Forwards'], 1, 'The current is opposite to the electrons. Then use the left-hand rule.', 'Based on a textbook question'],
        ['Metal appliances are earthed so that', ['Leaked current goes to the ground', 'They work faster', 'They use less power', 'They become magnets'], 0, 'So the user doesn\'t get a severe shock.', 'Based on a textbook question'],
        ['Plugging many appliances into one socket can cause', ['A short beam', 'Dispersion', 'Overloading', 'Earthing'], 2, 'The total current becomes too high for the wires.'],
        ['A compass near a wire turns more when the current is', ['Smaller', 'Switched off', 'Steady at zero', 'Bigger'], 3, 'The field strength grows with the current.']
    ],
    written: [
        [2, 'Why don\'t two magnetic field lines cross each other?', ['The field at any point has only **one direction**.', 'If two lines crossed, a **compass needle** there would have to point in **two directions**, which is impossible.'], 'Based on a textbook question'],
        [2, 'What is the function of an earth wire? Why are metal appliances earthed?', ['It gives a **low-resistance path to the ground** for any leaked current.', 'So the metal body stays at the potential of the earth, and the user doesn\'t get a **severe shock**.'], 'Based on a textbook question'],
        [2, 'When does a short circuit happen?', ['When the **live and neutral wires touch**, because insulation is damaged or an appliance has a fault.', 'The resistance becomes very small, so the **current rises suddenly**.'], 'Based on a textbook question'],
        [2, 'State the right-hand thumb rule.', ['Hold the wire in your **right hand** with your **thumb along the current**.', 'Your **curled fingers** show the direction of the **magnetic field**.']],
        [3, 'List three properties of magnetic field lines.', ['They go from **north to south** outside the magnet and south to north inside, so they are **closed curves**.', 'They are **closer together where the field is stronger**.', 'They **never cross** each other.'], 'Based on a textbook question'],
        [3, 'How does a solenoid behave like a magnet? How can you find its poles?', ['With a current, its field has the **same pattern as a bar magnet**: one end is north and the other south.', 'Inside, the field is **uniform**.', 'Bring a **bar magnet** close: the end that **repels its north pole** is the north end.']],
        [3, 'State Fleming\'s left-hand rule. Name two devices that use this force.', ['Stretch the thumb, first finger and second finger of the **left hand** at **right angles** to each other.', 'First finger = **field**, second finger = **current**, thumb = **force** (motion).', 'It is used in **electric motors** and **loudspeakers**.']],
        [3, 'What can you do to avoid overloading a household circuit?', ['Don\'t connect **too many appliances** to one socket.', 'Use the **15 A circuit** for heavy appliances such as geysers.', 'Fit a proper **fuse or circuit breaker**, and replace damaged wires.'], 'Based on a textbook question'],
        [5, 'Describe the magnetic field due to a current in a straight wire, a circular loop and a solenoid.', ['Straight wire: **circles around the wire**. The direction is given by the **right-hand thumb rule**.', 'Its field is stronger with **more current** and weaker **further away**.', 'Circular loop: circles near the wire that become almost **straight at the centre**.', 'With **n turns**, the field of a loop is n times as strong.', 'Solenoid: like a **bar magnet**, with a **uniform** field inside.']],
        [5, 'Describe how electricity is supplied in a house and its safety features.', ['Three wires come in: **live** (red), **neutral** (black) and **earth** (green).', 'Live to neutral is **220 V at 50 Hz**.', 'There are usually two circuits: **15 A** for heavy appliances and **5 A** for lights and fans.', 'Appliances are in **parallel**, each with its **own switch on the live wire**.', 'A **fuse** guards against overloading and short circuits, and the **earth wire** guards against shocks.']]
    ],
    lesson: {
        steps: [
            {
                title: 'An invisible pattern',
                say: [
                    'Bring a pin near a magnet and it jumps before they touch. Something fills the space around the magnet: its **magnetic field**.',
                    'We draw it with **field lines**. Each shows the way a tiny compass would point.'
                ],
                see: { kind: 'field', mode: 'magnet' },
                ask: ['Where is a bar magnet\'s field strongest?', ['In the middle', 'Far away', 'Near the poles', 'It is the same everywhere'], 2, 'Where are the lines most crowded?', 'Crowded lines mean a strong field, and they crowd at the poles.']
            },
            {
                title: 'A wire that turns a compass',
                say: [
                    'In 1820 Oersted switched on a current and a compass on his table moved. There was no magnet, just a wire. **Electricity makes magnetism.**',
                    'The field goes **round** the wire. Hold out your **right hand**, thumb along the current, and your fingers curl along the field.'
                ],
                see: { kind: 'field', mode: 'wire' },
                ask: ['The shape of the field around a straight wire is', ['Circles', 'Straight lines', 'Squares', 'A single point'], 0, 'What did your fingers do?', 'Circles centred on the wire, and weaker further out.']
            },
            {
                title: 'Coil it up',
                say: [
                    'One wire gives a weak field. Wind it into many turns and the fields **add up**. A long coil is a **solenoid**, and it acts like a bar magnet you can **switch on and off**.',
                    'Put soft iron inside and it gets much stronger: an **electromagnet**.'
                ],
                see: { kind: 'field', mode: 'coil' },
                ask: ['A crane in a scrapyard uses an electromagnet, not an ordinary magnet, because it', ['Is lighter', 'Never gets hot', 'Is cheaper', 'Can be switched off to drop the load'], 3, 'How would you let go of the car?', 'Switch off the current and the magnetism goes.']
            },
            {
                title: 'Now the magnet pushes the wire',
                say: [
                    'If a wire can push a magnet, a magnet can push a wire. Put a current through a wire between two poles, and it **jumps sideways**.',
                    'Which way? Use your **left hand**: first finger is the **field**, second finger the **current**, and your thumb shows the **force**. Check it against the picture.'
                ],
                see: { kind: 'field', mode: 'force' },
                ask: ['You reverse both the current and the magnet. The force', ['Reverses', 'Stays the same way', 'Becomes zero', 'Doubles'], 1, 'Each reversal flips the push. What do two flips do?', 'One flip reverses it, and the second flips it back. This push is what turns every electric motor.']
            },
            {
                title: 'Three wires in the wall',
                say: ['Electricity comes into your home at 220 V through three wires, each with its own colour and job.'],
                see: { kind: 'sort', groups: ['Live', 'Neutral', 'Earth'], items: [['Red insulation', 0, 'Red for danger.'], ['Green insulation', 2, 'Green like the ground.'], ['Black insulation', 1, 'The return wire.'], ['Carries 220 V', 0, 'This is the one that can kill.'], ['Joined to a metal plate in the ground', 2, 'It leads leaked current away.'], ['Completes the circuit at about 0 V', 1, 'The current goes back through it.']], done: 'Switches and fuses always go on the live wire, so the appliance is really cut off.' },
                ask: ['The metal body of a fridge touches a loose live wire. What protects you?', ['The neutral wire', 'The door', 'The earth wire', 'The bulb'], 2, 'Which wire gives the leak an easy way out?', 'The current goes to the ground through the earth wire, not through you.']
            },
            {
                title: 'When things go wrong',
                say: [
                    '**Overloading**: too many things on one socket, so the wires carry more than they can take. **Short circuit**: live touches neutral, and the current shoots up.',
                    'Both heat the wires and can start a fire. The **fuse** melts first.'
                ],
                see: { kind: 'real', art: 'fuse', once: true, centre: 'A fuse at work', button: 'Plug in one more heater', items: [{ name: 'Too much current', about: 'everything on this socket together draws more than the wires can carry.' }, { name: 'Wires heat up', about: 'heat grows with the square of the current.' }, { name: 'Fuse melts', about: 'it is thin and has a low melting point, so it goes first.' }, { name: 'Circuit breaks', about: 'no current, no fire. Find the problem before you replace the fuse.' }] },
                ask: ['Someone replaces a fuse with thick copper wire. This is dangerous because it', ['Won\'t melt when it should', 'Has no colour', 'Is too expensive', 'Stops all current'], 0, 'What is a fuse meant to do?', 'Thick copper won\'t melt, so the house wiring burns instead.']
            }
        ],
        recap: [
            'Field lines: **north to south** outside, closed, never crossing, crowded where strong.',
            'A current makes a field. **Right hand**: thumb is current, fingers are field.',
            'A **solenoid** acts like a bar magnet, with a uniform field inside. Add iron: an **electromagnet**.',
            '**Left hand** for the push: field, current, thumb = force. Largest at right angles.',
            '**Live** red, **neutral** black, **earth** green. 220 V, 50 Hz.',
            'A **fuse** stops overloads and short circuits. The **earth wire** stops shocks.'
        ]
    }
});
