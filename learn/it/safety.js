// IT (CBSE Class 10, code 402), chapters 13 to 15: a healthy and safe workplace. How this is written is explained in learn-data.js.
LearnAdd('it', {
    id: '13',
    notes: [
        { table: [['Word', 'Meaning'], ['**Health**', 'Physical, mental and social well-being'], ['**Safety**', 'A workplace free from hazards and risks'], ['**Security**', 'Freedom from possible harm: for people, computers and equipment'], ['**Hazard**', 'Something that **can cause** harm, such as a wet floor'], ['**Risk**', 'How **likely** it is that somebody gets hurt']] },
        { point: 'A **health, safety and security policy** is a written promise by the employer to protect the people who work there.' },
        { point: 'Why have one? Fewer **injuries**, clear **responsibilities**, better work, and it follows the **law**.' },
        { heading: 'Hazards at work' },
        { table: [['Kind', 'Example'], ['**Physical**', 'Slips, trips, falls, electricity, fire, noise'], ['**Ergonomic**', 'Bad sitting posture, the same movement again and again'], ['**Chemical**', 'Fumes, cleaning liquids'], ['**Biological**', 'Germs, mould'], ['**Stress**', 'Long hours, arguments, bullying']] },
        { heading: 'At the computer' },
        { point: 'Bad posture and sitting too long cause **pain and strain**. **Glare** is bad for your eyes. Stretch often.' },
        { point: 'Put the screen at a **right angle to the window**, use blinds, and avoid lamps that shine into your eyes.' },
        { heading: 'Three steps to control a hazard' },
        { point: '**1. Eliminate** it: take it away. **2. Isolate** it: keep people away from it. **3. Minimise** the harm: gloves, goggles, fresh air, training.' },
        { point: 'Everyone is responsible, not only the safety officer. **Report** anything unsafe to your supervisor.' }
    ],
    cards: [
        ['Hazard', 'Something that can cause harm'],
        ['Risk', 'How likely it is that the harm happens'],
        ['Ergonomic hazard', 'Bad posture, or repeating the same movement'],
        ['Health and safety policy', 'A written promise by the employer to protect the people at work'],
        ['Three steps of hazard control', 'Eliminate, isolate, minimise'],
        ['Best place for a screen', 'At a right angle to the window, so there is no glare'],
        ['Security', 'Freedom from possible harm']
    ],
    questions: [
        ['A wet floor is', ['a risk', 'a hazard', 'an accident', 'a policy'], 1, 'The hazard is the thing. The risk is how likely somebody is to slip.'],
        ['What should you try first with a hazard?', ['Wear gloves', 'Put up a sign', 'Take it away completely', 'Ignore it'], 2, 'If the hazard is gone, nobody can get hurt.'],
        ['Sitting badly for hours is which kind of hazard?', ['Ergonomic', 'Chemical', 'Biological', 'Fire'], 0, 'Ergonomics is about how your body fits the work.'],
        ['Where should a screen be?', ['Facing the window', 'With the window behind it', 'On the floor', 'At a right angle to the window'], 3, 'Then the light doesn\'t shine into your eyes or onto the screen.'],
        ['Who is responsible for safety at work?', ['Only the safety officer', 'Everyone', 'Only the boss', 'Only the police'], 1, 'You see things that others don\'t, so report them.'],
        ['Good security procedures increase', ['accidents', 'insurance costs', 'the earnings of a company', 'liabilities'], 2, 'Costs such as insurance and compensation go down.'],
        ['You see a broken plug. What do you do?', ['Don\'t use it, and report it', 'Use it carefully', 'Tape it and go on', 'Hide it'], 0, 'Damaged wires are a common cause of electric shocks.'],
        ['Which of these is a physical hazard?', ['An argument', 'Bad posture', 'Germs', 'A slippery staircase'], 3, 'It is part of the place itself.'],
        ['Food and water near a computer are a problem because', ['they smell', 'liquid and electricity are dangerous together', 'they are heavy', 'it is rude'], 1, 'Keep them away from all electrical equipment.'],
        ['Health at work means', ['only not being ill', 'having a gym', 'physical, mental and social well-being', 'a high salary'], 2, 'All three matter.']
    ],
    written: [
        [2, 'How is a hazard different from a risk?', ['A **hazard** is something that **can cause harm**, such as a loose wire.', 'A **risk** is **how likely** that harm is.']],
        [2, 'Name two hazards of working at a computer, and how to avoid them.', ['**Bad posture**: sit straight, and stretch often.', '**Glare**: turn the screen away from the window, or use blinds.']],
        [2, 'What is a health, safety and security policy?', ['A **written statement** by the employer.', 'It promises to **protect the health, safety and security** of the people at work.']],
        [4, 'Explain how hazards are controlled, with examples.', ['**Eliminate**: remove it, for example mop up the spill.', '**Isolate**: keep people away from it, for example cover a noisy machine.', '**Minimise**: use **protective clothing**, fresh air and training.', 'Always try the **first** one first.']],
        [4, 'Write any four safety rules for a workplace.', ['Keep **water and food away** from electrical equipment.', 'Don\'t use **damaged wires or plugs**.', 'Clean up **spills** at once.', '**Report** unsafe things to your supervisor. (Good lighting and protective clothing also count.)']]
    ],
    lesson: {
        steps: [
            {
                title: 'Hazard or risk?',
                say: ['Someone spilled water near the door. Nobody has slipped yet. The water is a **hazard**: it can hurt someone. The **risk** is how likely that is.', 'Slide to see how more people change the risk, even though the hazard stays the same.'],
                see: { kind: 'scale', label: 'People walking past', unit: ' people', from: 0, to: 100, stops: [[0, 'No risk right now', 'The hazard is there, but nobody can slip.', '#9BD67D'], [10, 'Low risk', 'A few people pass. Somebody might slip.', '#FFE07A'], [40, 'High risk', 'Many people, and nobody is looking down.', '#FFB55A'], [80, 'Very high risk', 'With this many people, a fall is only a matter of time. Mop it up!', '#FF7A6B']] },
                ask: ['You put up a "wet floor" sign. What did you change?', ['The hazard', 'The risk', 'Nothing', 'Both are gone'], 1, 'Is the water still there?', 'The water is still there, but people are careful now, so a fall is less likely.']
            },
            {
                title: 'What kind of hazard?',
                say: ['Hazards hide in many places, even in a quiet office. Some are in the **building**, some are in **how you sit**, and some are in **how people treat each other**.', 'Sort what you see in this office.'],
                see: { kind: 'sort', groups: ['Physical', 'Ergonomic', 'Stress'], items: [['A loose cable on the floor', 0, 'Someone can trip.'], ['A chair that is far too low', 1, 'Your back and shoulders pay for it.'], ['Working until midnight', 2, 'Long hours wear you out.'], ['A plug with a bare wire', 0, 'It can give you a shock.'], ['Typing for hours without a break', 1, 'The same movement again and again.'], ['A colleague who bullies others', 2, 'It hurts people too.']], done: 'Building, body, mind: all three can be hurt at work.' },
                ask: ['Your neck hurts because your screen is too low. Which kind is it?', ['Chemical', 'Ergonomic', 'Biological', 'Fire'], 1, 'The desk doesn\'t fit your body.', 'Ergonomic hazards come from how the workplace fits you.']
            },
            {
                title: 'Three ways to fight it',
                say: ['There is an order. First try to make the hazard **disappear**. If you can\'t, keep it **away from people**. Only then **protect** the people.', 'A noisy, hot machine stands in the office. Go down the steps.'],
                see: { kind: 'flow', start: 'Tap the boxes from top to bottom.', rows: [{ items: [{ name: '1. Eliminate', formula: 'take it away', about: 'Buy a quiet machine, or move it out of the building. Then there is nothing left to hurt anyone.' }] }, { arrow: 'not possible?', items: [{ name: '2. Isolate', formula: 'keep it apart', about: 'Put it in its own room, or build a box around it.' }] }, { arrow: 'still dangerous?', items: [{ name: '3. Minimise', formula: 'protect people', about: 'Ear protection, goggles, gloves, fresh air and training.' }] }] },
                ask: ['Workers get gloves and goggles. Which step is that?', ['Eliminate', 'Isolate', 'Minimise', 'None'], 2, 'The hazard is still there, and people are still near it.', 'Protective clothing makes the harm smaller. It comes last.']
            },
            {
                title: 'Light without glare',
                say: ['Have you ever squinted at a screen because the sun was on it? That is **glare**, and it tires your eyes.', 'Where should the screen stand?'],
                see: { kind: 'sort', groups: ['Good for your eyes', 'Bad for your eyes'], items: [['Screen at a right angle to the window', 0, 'The light comes from the side.'], ['Window right behind the screen', 1, 'The bright light behind it makes the screen look dark.'], ['Blinds on a sunny day', 0, 'They soften the light.'], ['A lamp shining into your face', 1, 'Turn it away, or use a shade.'], ['Soft light all over the room', 0, 'No big difference between light and dark.']], done: 'Light from the side, and never into your eyes.' },
                ask: ['You can\'t move the desk, and the sun shines on the screen. What do you do?', ['Turn the brightness off', 'Close the blinds', 'Wear a cap', 'Work faster'], 1, 'Stop the light before it comes in.', 'Blinds or curtains take away the glare.']
            }
        ],
        recap: ['A **hazard** can cause harm. A **risk** is how likely it is.', 'Control it in order: **eliminate, isolate, minimise**.', 'At the computer: watch your **posture**, and avoid **glare**.', 'Safety is **everyone\'s job**. Report what is unsafe.']
    }
});

LearnAdd('it', {
    id: '14',
    notes: [
        { heading: 'Clean air and water' },
        { point: 'Air and water samples are checked in three ways: **physical** (temperature), **chemical** (gases, **pH**) and **biological** (tiny living things).' },
        { point: 'Cleaner air: less **dust**, fewer **vehicles** (a no-vehicle day every week), less **ozone**. Cleaner water: no **waste water** or **fertilisers** in it.' },
        { heading: 'A clean workplace' },
        { point: 'Clean up **spills at once**, keep floors and the space around machines **clear**, and report **broken lights**.' },
        { heading: 'Office ergonomics' },
        { point: '**Ergonomics** is the science of arranging things so that people can use them **easily and safely**.' },
        { table: [['Body part', 'How it should be'], ['**Eyes**', 'The top of the screen at eye level, about an arm\'s length away'], ['**Neck**', 'Straight, with the screen right in front'], ['**Back**', 'Against the backrest, with support for the lower back'], ['**Elbows**', 'Open at 100° to 110°, and close to your body'], ['**Wrists**', 'Straight, with the mouse next to the keyboard'], ['**Feet**', 'Flat on the floor, or on a footrest']] },
        { heading: 'Problems and what helps' },
        { table: [['Problem', 'What helps'], ['**RSI** (repetitive strain injury, or occupational overuse)', 'Breaks, a light grip on the mouse'], ['**Carpal tunnel syndrome**: numb, tingling hands', 'Straight wrists'], ['**Computer Vision Syndrome**: tired, dry eyes', 'Blink, and look far away for 30 seconds every 30 minutes'], ['**Sleeping badly**', 'No screen just before bed: its light holds back **melatonin**'], ['**Obesity, stress**', 'Exercise and breaks']] },
        { heading: 'Careful with electricity' },
        { point: 'Use a **surge protector**. Take off **rings and watches**, and **unplug** before you open a computer. Never touch it with **wet hands**. Mark cables that cross a path.' }
    ],
    cards: [
        ['Ergonomics', 'Arranging things so that people can use them easily and safely'],
        ['RSI', 'Repetitive strain injury, from making the same movement too often'],
        ['Carpal tunnel syndrome', 'Pain, numbness and tingling in the hand and arm'],
        ['Computer Vision Syndrome', 'Tired, dry, burning eyes from the screen'],
        ['Right elbow angle', '100° to 110°'],
        ['Top of the screen', 'At eye level'],
        ['Surge protector', 'Protects a computer from sudden jumps in the electricity'],
        ['Melatonin', 'It helps you sleep, and screen light holds it back']
    ],
    questions: [
        ['What is ergonomics about?', ['Saving electricity', 'Making work fit people', 'Cleaning screens', 'Typing faster'], 1, 'Furniture and tools are arranged for the body.'],
        ['Where should the top of the screen be?', ['Above your head', 'At your waist', 'At eye level', 'On your knees'], 2, 'Then your neck stays straight.'],
        ['Your hand tingles and feels numb after much typing. What could it be?', ['Carpal tunnel syndrome', 'Obesity', 'Computer Vision Syndrome', 'Glare'], 0, 'It comes from using the wrist too much.'],
        ['What causes a sore lower back?', ['A bright screen', 'A small mouse', 'Loud music', 'No support for the lower back'], 3, 'Use the backrest, or put a small cushion there.'],
        ['How do you rest your eyes?', ['Look at your phone', 'Look far away every now and then', 'Make the screen brighter', 'Move closer'], 1, 'Blinking often helps with dry eyes too.'],
        ['How is the pH of water found?', ['By looking at it', 'With a thermometer', 'With a chemical test', 'By weighing it'], 2, 'Temperature is a physical test.'],
        ['Why should you take off your rings before working inside a computer?', ['Metal conducts electricity', 'They are heavy', 'They get dirty', 'They are too loud'], 0, 'A spark can damage the parts and hurt you.'],
        ['A cable has to cross a path. What do you do?', ['Leave it', 'Hide it under paper', 'Cut it', 'Mark it with hazard tape'], 3, 'Then people see it, and don\'t trip.'],
        ['Why does a screen before bed make it hard to sleep?', ['It is heavy', 'Its light holds back melatonin', 'It makes noise', 'It is cold'], 1, 'Your brain thinks that it is still day.'],
        ['Why is a laptop hard to use well for hours?', ['It has no mouse', 'It is too slow', 'Screen and keyboard are too close together', 'It has a battery'], 2, 'If one is at the right height, the other is not.']
    ],
    written: [
        [2, 'What is ergonomics?', ['The **science of arranging things** at work.', 'People can then use them **easily and safely**, with less pain and fewer injuries.']],
        [2, 'What is Computer Vision Syndrome? Give one way to avoid it.', ['Tired, dry or burning **eyes**, and headaches, from **glare and poor light**.', '**Blink** and look far away often. (Less glare and the right distance also count.)']],
        [2, 'What is repetitive strain injury?', ['**Pain in muscles and tendons** of the neck, shoulder, wrist or fingers.', 'It comes from making the **same movement** again and again.']],
        [4, 'Describe the right way to sit at a computer.', ['The **top of the screen at eye level**, an arm\'s length away.', '**Back** against the backrest.', '**Elbows** open at 100° to 110°, and **wrists** straight.', '**Feet** flat on the floor, or on a footrest.']],
        [4, 'What should you be careful about when you work on a computer\'s hardware?', ['**Unplug** it from the power first.', 'Take off **rings, watches and necklaces**.', 'Keep **water** away, and never touch it with **wet hands**.', 'Use a **surge protector** when you plug it in.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Sit like this',
                say: ['You will spend thousands of hours at a desk. Small things, like the height of a screen, decide if it hurts.', 'Go through your body from top to bottom. Try it right now, where you are.'],
                see: { kind: 'flow', start: 'Tap each part, and check how you are sitting.', rows: [{ items: [{ name: 'Eyes', formula: 'top of the screen', about: 'They should be level with the top of the screen, and about an arm\'s length away.' }, { name: 'Neck', formula: 'straight', about: 'The screen is right in front of you, not off to one side.' }] }, { arrow: 'further down', items: [{ name: 'Elbows', formula: '100° to 110°', about: 'A little more open than a right angle, and close to your body.' }, { name: 'Wrists', formula: 'straight', about: 'Not bent up or sideways. The mouse is next to the keyboard.' }, { name: 'Back', formula: 'on the backrest', about: 'With support for the lower back. A small cushion helps.' }] }, { arrow: 'and at the bottom', items: [{ name: 'Feet', formula: 'flat', about: 'On the floor, or on a footrest if the chair is high.' }] }] },
                ask: ['Your feet don\'t reach the floor. What helps?', ['A footrest', 'A brighter screen', 'A smaller mouse', 'Crossing your legs'], 0, 'Something has to come up to your feet.', 'A footrest gives your legs support, and the chair can stay at the right height.']
            },
            {
                title: 'Your body sends warnings',
                say: ['Pain is a message. A sore spot tells you what is wrong with your desk.', 'Match each warning with its cause.'],
                see: { kind: 'sort', groups: ['Chair', 'Screen', 'Keyboard and mouse'], items: [['Sore lower back', 0, 'There is no support for the lower back.'], ['Dry eyes', 1, 'You forget to blink while you stare at it.'], ['Tingling fingers', 2, 'Bent wrists, and the same movement again and again.'], ['Stiff neck', 1, 'It is off to one side, or too low.'], ['Numb legs', 0, 'The seat is too high, and your feet hang.'], ['Sore shoulders', 2, 'You keep reaching forward for them.']], done: 'Change the desk, and the pain often goes away.' },
                ask: ['You hold the phone between your ear and your shoulder all day. What will hurt?', ['Your feet', 'Your neck', 'Your eyes', 'Your knees'], 1, 'Which way is your head bent?', 'Your neck is bent for hours. A headset helps.']
            },
            {
                title: 'Give your eyes a break',
                say: ['You blink far less when you stare at a screen, so your eyes dry out. And the same distance for hours tires them.', 'Slide through an hour of work.'],
                see: { kind: 'scale', label: 'Minutes at the screen', unit: ' min', from: 0, to: 60, stops: [[0, 'Fresh', 'Everything is sharp.', '#9BD67D'], [15, 'Still fine', 'Remember to blink.', '#C9E07A'], [30, 'Time for a break', 'Look at something 30 metres away for 30 seconds.', '#FFE07A'], [45, 'Tired', 'Your eyes feel dry. That break would have helped.', '#FFB55A'], [60, 'Burning', 'Blurry letters and maybe a headache. This is Computer Vision Syndrome.', '#FF7A6B']] },
                ask: ['What is the best break for your eyes?', ['Scrolling on your phone', 'Looking far out of the window', 'A brighter screen', 'Reading a book'], 1, 'Your eyes need another distance.', 'Looking far away lets the muscles in your eyes relax.']
            },
            {
                title: 'Before you open the computer',
                say: ['You want to put a new part into a computer. Electricity and metal don\'t forgive mistakes.', 'What is safe, and what isn\'t?'],
                see: { kind: 'sort', groups: ['Safe', 'Dangerous'], items: [['Pull the plug first', 0, 'No power, no shock.'], ['Keep your ring and watch on', 1, 'Metal conducts electricity.'], ['Work with wet hands', 1, 'Water helps the current flow through you.'], ['Use a surge protector', 0, 'It stops sudden jumps in the electricity.'], ['Put a glass of water next to it', 1, 'One push, and it is inside.'], ['Mark cables on the floor with tape', 0, 'Nobody trips.']], done: 'Plug out, jewellery off, hands dry.' },
                ask: ['The power often goes off where you live. What protects your work best?', ['A battery backup', 'A longer cable', 'A bigger screen', 'A cushion'], 0, 'Something has to give power when the socket doesn\'t.', 'A battery backup gives a steady supply, so you can save and shut down.']
            }
        ],
        recap: ['**Ergonomics** makes work fit people.', 'Screen at **eye level**, elbows at **100° to 110°**, wrists straight, feet flat.', 'Same movement too often: **RSI**. Too much screen: **Computer Vision Syndrome**.', '**Unplug**, take off **metal**, and keep **water** away.']
    }
});

LearnAdd('it', {
    id: '15',
    notes: [
        { table: [['Word', 'Meaning', 'Example'], ['**Accident**', 'An unplanned event that causes injury or damage', 'Someone slips on the stairs'], ['**Emergency**', 'A serious situation that needs **action at once**', 'A fire, a heart attack']] },
        { heading: 'Common accidents' },
        { point: '**Trip and fall** (loose wires), **slip and fall** (wet floor), **lifts and escalators**, **falling goods**, **moving objects** such as trolleys.' },
        { heading: 'If someone gets hurt' },
        { point: '**Help the person** at once, **tell your supervisor**, then help to **find the cause**. Give medical help only if you are **trained**.' },
        { heading: 'Getting out (evacuation)' },
        { point: 'Leave **at once** by the nearest exit. Use the **stairs, never the lift**. Help people who need it. Go to the **assembly point**, and say if anyone is missing. **Don\'t go back** for your things.' },
        { heading: 'Fire: four classes' },
        { table: [['Class', 'What burns'], ['**A**', 'Wood, paper, cloth'], ['**B**', 'Liquids, grease, gas'], ['**C**', 'Electrical equipment'], ['**D**', 'Metals such as magnesium, potassium, sodium']] },
        { trap: 'Water is only for class A. On burning oil it **spreads** the fire, and on electrical things it can **shock** you.' },
        { point: 'Using an extinguisher: **pull the pin**, **aim** at the bottom of the fire, **squeeze** the lever, **sweep** from side to side.' },
        { heading: 'Someone gets an electric shock' },
        { point: '**Don\'t touch them** while the power is on. **Switch it off** and call **108**. If you can\'t switch it off, push them free with something that **doesn\'t conduct**, such as dry wood. Then first aid, and **CPR** by a trained person.' }
    ],
    cards: [
        ['Accident', 'An unplanned event that causes injury or damage'],
        ['Emergency', 'A serious situation that needs action at once'],
        ['Evacuation', 'Getting everyone out of a building safely'],
        ['Class A fire', 'Wood, paper, cloth'],
        ['Class B fire', 'Liquids, grease, gas'],
        ['Class C fire', 'Electrical equipment'],
        ['Class D fire', 'Metals such as magnesium and sodium'],
        ['CPR', 'Cardio-Pulmonary Resuscitation'],
        ['108', 'The number to call for an ambulance']
    ],
    questions: [
        ['Which of these is an emergency?', ['A broken cup', 'A lost pen', 'A fire in the office', 'A late bus'], 2, 'It needs action at once.'],
        ['The fire alarm rings. Which way do you take?', ['The stairs', 'The lift', 'You wait', 'The window'], 0, 'A lift can stop when the power fails.'],
        ['Burning paper belongs to which class?', ['Class B', 'Class A', 'Class D', 'Class C'], 1, 'Wood, paper and cloth are class A.'],
        ['A computer is on fire. What must you NOT use?', ['CO₂', 'ABC powder', 'Dry powder', 'Water'], 3, 'Water conducts electricity, and you could get a shock.'],
        ['Magnesium and sodium are in which class?', ['A', 'B', 'D', 'C'], 2, 'D is for metals that burn.'],
        ['What do you do first with a fire extinguisher?', ['Pull the pin', 'Squeeze the lever', 'Sweep', 'Shake it'], 0, 'The lever doesn\'t move while the pin is in.'],
        ['Someone is stuck to a live wire. What is the first thing to do?', ['Pull them away', 'Switch off the power', 'Pour water', 'Take a photo'], 1, 'If you touch them, the current goes through you too.'],
        ['You are safe outside, but your bag is inside. What do you do?', ['Run back quickly', 'Send a friend', 'Use the lift', 'Leave it until the area is declared safe'], 3, 'A bag can be replaced.'],
        ['Why is a wet floor sign useful?', ['It dries the floor', 'It is the law to have ten', 'People walk carefully', 'It looks nice'], 2, 'Slips are one of the most common accidents.'],
        ['Who may give medical help to an injured person?', ['Someone trained to do it', 'Anyone', 'Only the boss', 'Nobody'], 0, 'Wrong help can make an injury worse. Everyone else calls for help.']
    ],
    written: [
        [2, 'How is an accident different from an emergency?', ['An **accident** is an unplanned event that causes injury or damage, such as a fall.', 'An **emergency** is a serious situation that needs **action at once**, such as a fire.']],
        [2, 'Why should you not use a lift during a fire?', ['The **power can fail**, and you would be **trapped** inside.', 'Use the **stairs**.']],
        [2, 'Name two types of accidents at work, and one way to prevent each.', ['**Slip and fall**: clean up spills, and put up a sign.', '**Trip and fall**: keep wires and boxes off the floor.']],
        [4, 'Write the four classes of fire, with an example of each.', ['**Class A**: wood, paper, cloth.', '**Class B**: liquids, grease, gas.', '**Class C**: electrical equipment.', '**Class D**: metals such as magnesium.']],
        [4, 'Write the steps to use a fire extinguisher.', ['Find the **safety pin** in the handle.', 'Break the seal, and **pull out the pin**.', '**Squeeze the lever**, and aim at the **bottom** of the fire.', '**Sweep** from side to side.']],
        [4, 'Someone in your office gets an electric shock. What do you do?', ['**Don\'t touch** them while the power is on.', '**Switch off** the power, and call **108**.', 'If you can\'t, push them away with something **dry that doesn\'t conduct**.', 'Then **first aid**, and CPR by a trained person if it is needed.']]
    ],
    lesson: {
        steps: [
            {
                title: 'Accident or emergency?',
                say: ['Both are bad surprises. But one of them needs **everyone to act at once**.', 'Which is which?'],
                see: { kind: 'sort', groups: ['Accident', 'Emergency'], items: [['A glass falls and breaks', 0, 'Unplanned, but nobody is in danger.'], ['Smoke fills the corridor', 1, 'Everyone has to get out now.'], ['Somebody trips on a cable', 0, 'They need help, and the cable needs fixing.'], ['A customer has a heart attack', 1, 'Every minute counts.'], ['A box falls off a shelf', 0, 'It was stacked badly.'], ['A gas leak', 1, 'It can explode.']], done: 'An emergency can\'t wait.' },
                ask: ['A colleague falls and hurts a knee. What is the best order?', ['Tell the boss, go home, help', 'Help the person, tell your supervisor, find the cause', 'Find the cause, then help', 'Take a photo first'], 1, 'People come first.', 'First the person, then the supervisor, then the cause, so that it doesn\'t happen again.']
            },
            {
                title: 'Everybody out',
                say: ['The alarm is ringing. Do you know what to do without thinking? That is why schools have **fire drills**.', 'Follow the way out.'],
                see: { kind: 'cycle', once: true, centre: 'Evacuation', button: 'The alarm rings', start: 'Press the button.', items: [{ name: 'Go now', about: 'leave your work, and walk to the nearest exit.' }, { name: 'Stairs', about: 'never the lift. It can stop when the power fails.' }, { name: 'Help', about: 'guide visitors, and help anyone who can\'t walk easily.' }, { name: 'Meet', about: 'go to the assembly point, and see if anyone is missing.' }, { name: 'Stay out', about: 'don\'t go back in until somebody says that it is safe.' }] },
                ask: ['At the assembly point, you notice that a friend is missing. What do you do?', ['Run back in', 'Tell the person in charge at once', 'Wait and see', 'Go home'], 1, 'Who can go in safely?', 'Tell the person in charge. The fire brigade has the right equipment.']
            },
            {
                title: 'What is burning?',
                say: ['Not every fire can be put out with water. So first ask: **what is burning?** There are four classes.', 'Put each fire in its class.'],
                see: { kind: 'sort', groups: ['A: wood, paper', 'B: liquids, gas', 'C: electrical', 'D: metals'], items: [['A bin full of paper', 0, 'Paper, wood and cloth.'], ['Petrol', 1, 'A liquid that burns.'], ['A computer', 2, 'Anything with electricity in it.'], ['Magnesium', 3, 'A metal that burns very hot.'], ['A curtain', 0, 'Cloth.'], ['Oil in a pan', 1, 'Oil and grease are class B.'], ['A switchboard', 2, 'Never use water here.']], done: 'Water is only for class A.' },
                ask: ['Oil in a pan is on fire. Why is water a bad idea?', ['It is too cold', 'It spreads the burning oil', 'It costs money', 'It is too slow'], 1, 'Oil floats, and water turns to steam in an instant.', 'The steam throws burning oil everywhere.']
            },
            {
                title: 'Pull, aim, squeeze, sweep',
                say: ['A fire extinguisher only helps if you know how to use it. There are **four moves**.', 'Practise them in order.'],
                see: { kind: 'cycle', once: true, centre: 'Extinguisher', button: 'Use it', start: 'Press the button to begin.', items: [{ name: 'Pull', about: 'break the seal, and pull out the safety pin.' }, { name: 'Aim', about: 'point it at the bottom of the fire, not at the flames.' }, { name: 'Squeeze', about: 'press the lever.' }, { name: 'Sweep', about: 'move from side to side until the fire is out.' }] },
                ask: ['You squeeze the lever, and nothing happens. What did you forget?', ['To shake it', 'To pull out the pin', 'To sweep', 'To call a friend'], 1, 'What was the very first move?', 'The pin stops the lever from moving, so nobody sets it off by accident.']
            },
            {
                title: 'Don\'t become the second victim',
                say: ['Someone touches a live wire and can\'t let go, because the current makes their muscles cramp. You want to pull them away. **Stop!** The current would go through you too.', 'What helps, and what makes it worse?'],
                see: { kind: 'sort', groups: ['Helps', 'Makes it worse'], items: [['Switch off the power', 0, 'This is always the first thing to try.'], ['Grab their arm', 1, 'Now there are two victims.'], ['Push them free with a dry wooden stick', 0, 'Dry wood doesn\'t conduct.'], ['Use a metal rod', 1, 'Metal conducts electricity.'], ['Call 108', 0, 'Do it as early as you can.'], ['Stand in a puddle', 1, 'Water conducts too.']], done: 'Power off, call 108, and only then touch them.' },
                ask: ['The power is off, and the person isn\'t breathing. What is needed?', ['A glass of water', 'CPR by a trained person', 'A walk', 'Sleep'], 1, 'The heart and lungs need help.', 'CPR keeps blood and air moving until the ambulance comes.']
            }
        ],
        recap: ['An **accident** is unplanned. An **emergency** needs action **now**.', 'Out by the **stairs**, to the **assembly point**, and **don\'t go back**.', 'Fire classes: **A** paper, **B** liquids, **C** electrical, **D** metals. Water is only for A.', '**Pull, aim, squeeze, sweep**. With electric shock, switch the **power off** first.']
    }
});
