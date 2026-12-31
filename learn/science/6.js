// Science chapter 6: Control and Coordination. How this is written is explained in learn-data.js.
LearnAdd('science', {
    id: '6',
    notes: [
        { heading: 'Nerves' },
        { point: '**Receptors** in the sense organs detect changes: **gustatory** (taste), **olfactory** (smell), and others for light, sound and touch.' },
        { point: 'A **neuron** carries the message: **dendrite** → **cell body** → **axon** → nerve ending.' },
        { point: 'Inside a neuron the message is **electrical**. At the **synapse** (the gap between two neurons) it crosses as a **chemical**.' },
        { heading: 'Reflex action' },
        { point: 'A **reflex** is a sudden, automatic response, like pulling your hand off something hot.' },
        { point: '**Reflex arc**: receptor → **sensory neuron** → **spinal cord** (relay neuron) → **motor neuron** → effector (muscle).' },
        { point: 'It goes through the spinal cord, not the thinking brain, so it is **faster**. The brain is told as well.' },
        { heading: 'The brain' },
        { table: [['Part', 'Contains', 'Controls'], ['**Fore-brain**', '**Cerebrum**', 'Thinking, memory, sight, hearing, smell, hunger, voluntary actions'], ['**Mid-brain**', '', 'Some reflexes'], ['**Hind-brain**', '**Cerebellum**', '**Balance**, posture and precise movement (cycling, picking up a pencil)'], ['**Hind-brain**', '**Medulla**', '**Involuntary actions**: blood pressure, salivation, vomiting'], ['**Hind-brain**', '**Pons**', 'Helps with breathing']] },
        { point: '**Central nervous system** = brain + spinal cord. **Peripheral** = cranial nerves (from the brain) + spinal nerves.' },
        { point: 'Protection: the brain has the **skull** and a **fluid-filled balloon** that absorbs shocks. The spinal cord has the **vertebral column**.' },
        { point: '**Muscles** move because special proteins change shape and arrangement, which makes the cells shorter.' },
        { heading: 'Plants: quick movement and growth' },
        { point: '**Touch-me-not** folds quickly without growing: cells **change their amount of water** and so their shape.' },
        { table: [['Tropism', 'Responds to', 'Example'], ['**Phototropism**', 'Light', 'Shoots bend towards light, roots away'], ['**Geotropism**', 'Gravity', 'Roots grow down, shoots up'], ['**Hydrotropism**', 'Water', 'Roots grow towards water'], ['**Chemotropism**', 'Chemicals', 'Pollen tube grows towards the ovule']] },
        { heading: 'Plant hormones' },
        { table: [['Hormone', 'What it does'], ['**Auxin**', 'Makes cells grow **longer**. Made at the shoot tip, moves to the **shady side**, so the shoot bends to the light'], ['**Gibberellin**', 'Helps the **stem** grow'], ['**Cytokinin**', '**Cell division**. High in fruits and seeds'], ['**Abscisic acid**', '**Stops** growth, makes leaves wilt']] },
        { heading: 'Animal hormones' },
        { table: [['Hormone', 'Gland', 'Job'], ['**Adrenaline**', 'Adrenal', 'Fight or flight: faster heart and breathing'], ['**Thyroxin**', 'Thyroid', 'Controls metabolism. Needs **iodine**, or you get **goitre**'], ['**Growth hormone**', 'Pituitary', 'Growth. Too little in childhood causes **dwarfism**'], ['**Insulin**', 'Pancreas', 'Lowers blood sugar. Too little causes **diabetes**'], ['**Testosterone**', 'Testes', 'Changes at puberty in boys'], ['**Oestrogen**', 'Ovaries', 'Changes at puberty in girls, menstrual cycle'], ['**Releasing hormones**', 'Hypothalamus', 'Tell the pituitary to release its hormones']] },
        { point: '**Feedback**: sugar goes up → pancreas makes more insulin → sugar goes down → less insulin.' },
        { trap: 'Reflex and involuntary aren\'t the same. A reflex is a response to a sudden event through the spinal cord. An involuntary action, like the heartbeat, goes on all the time under the hind-brain.' },
        { remember: '"SAME DAVE": Sensory = Afferent (arrives at the spinal cord), Motor = Efferent (exits to the muscle).' }
    ],
    cards: [
        ['Receptor', 'A special cell in a sense organ that detects a change'],
        ['Gustatory receptors', 'Detect taste'],
        ['Olfactory receptors', 'Detect smell'],
        ['Neuron', 'A nerve cell that carries messages as electrical impulses'],
        ['Dendrite', 'The end of a neuron that picks up the message'],
        ['Axon', 'The long part of a neuron that carries the impulse away from the cell body'],
        ['Synapse', 'The gap between two neurons, crossed by chemicals'],
        ['Reflex arc', 'Receptor → sensory neuron → spinal cord → motor neuron → effector'],
        ['Cerebrum', 'The main thinking part of the brain'],
        ['Cerebellum', 'Controls balance, posture and precise movement'],
        ['Medulla', 'Controls involuntary actions such as blood pressure, salivation and vomiting'],
        ['Tropism', 'Growth of a plant part towards or away from something'],
        ['Phototropism', 'Growth in response to light'],
        ['Geotropism', 'Growth in response to gravity'],
        ['Chemotropism', 'Growth in response to a chemical, like a pollen tube to the ovule'],
        ['Auxin', 'The plant hormone that makes cells grow longer'],
        ['Abscisic acid', 'The plant hormone that stops growth and wilts leaves'],
        ['Cytokinin', 'The plant hormone that promotes cell division'],
        ['Adrenaline', 'Gets the body ready to fight or run'],
        ['Thyroxin', 'Controls metabolism. The body needs iodine to make it'],
        ['Goitre', 'A swollen neck caused by lack of iodine'],
        ['Insulin', 'The pancreas hormone that lowers blood sugar'],
        ['Feedback mechanism', 'The effect of a hormone tells the gland to make more or less of it']
    ],
    questions: [
        ['Which of these is a plant hormone?', ['Insulin', 'Thyroxin', 'Oestrogen', 'Cytokinin'], 3, 'The other three are made in our bodies.', 'Based on a textbook question'],
        ['The gap between two neurons is called a', ['Dendrite', 'Synapse', 'Axon', 'Impulse'], 1, 'Chemicals carry the message across it.', 'Based on a textbook question'],
        ['The brain is responsible for', ['Only thinking', 'Only the heartbeat', 'Thinking, the heartbeat and balance', 'Only balance'], 2, 'Different parts do each one.', 'Based on a textbook question'],
        ['Which part of the brain keeps your balance on a bicycle?', ['Cerebellum', 'Cerebrum', 'Medulla', 'Pons'], 0, 'It handles posture and precise movement.'],
        ['In a reflex arc, the message to the muscle is carried by the', ['Sensory neuron', 'Relay neuron', 'Receptor', 'Motor neuron'], 3, 'Motor means movement.'],
        ['Reflex actions are quick because the signal', ['Travels as light', 'Turns round in the spinal cord', 'Doesn\'t use nerves', 'Skips the receptor'], 1, 'It doesn\'t wait for the thinking part of the brain.'],
        ['An impulse in a neuron travels from', ['Axon to dendrite', 'Synapse to axon only', 'Dendrite to cell body to axon', 'Cell body to dendrite'], 2, 'It is picked up at the dendrite and leaves through the axon.'],
        ['A shoot bends towards light because auxin', ['Collects on the shady side', 'Collects on the bright side', 'Is destroyed', 'Stops the roots'], 0, 'The shady side grows longer and bends the shoot over.'],
        ['The leaves of a touch-me-not fold because cells', ['Grow', 'Change their amount of water', 'Divide', 'Die'], 1, 'Losing water makes the cells go limp. No growth is involved.'],
        ['A pollen tube growing towards an ovule is an example of', ['Phototropism', 'Geotropism', 'Hydrotropism', 'Chemotropism'], 3, 'It follows a chemical.'],
        ['Iodised salt is recommended because iodine is needed to make', ['Insulin', 'Adrenaline', 'Thyroxin', 'Growth hormone'], 2, 'Without it the thyroid swells: goitre.'],
        ['Which hormone is released when you are suddenly frightened?', ['Adrenaline', 'Insulin', 'Thyroxin', 'Oestrogen'], 0, 'Your heart beats faster to send more oxygen to your muscles.'],
        ['Diabetes is caused by too little', ['Growth hormone', 'Insulin', 'Testosterone', 'Thyroxin'], 1, 'Without enough insulin, blood sugar stays high.'],
        ['Which plant hormone makes leaves wilt and stops growth?', ['Auxin', 'Gibberellin', 'Cytokinin', 'Abscisic acid'], 3, 'The other three promote growth.'],
        ['The spinal cord is protected by the', ['Skull', 'Ribs', 'Vertebral column', 'Skin'], 2, 'You can feel it as the bumps down your back.'],
        ['Food has no taste when you have a cold because', ['Taste depends a lot on smell', 'Your tongue is frozen', 'The brain stops', 'Saliva dries up'], 0, 'A blocked nose shuts off the olfactory receptors.'],
        ['Which signal would a spinal cord injury NOT stop?', ['A reflex in the leg', 'A thought in the brain', 'Pain from the foot', 'An order to move the foot'], 1, 'Thinking happens in the brain itself. The others pass through the spinal cord.', 'Based on a textbook question'],
        ['Which gland makes growth hormone?', ['Thyroid', 'Pancreas', 'Adrenal', 'Pituitary'], 3, 'It is a small gland at the base of the brain.'],
        ['Salivation when you see food is controlled by the', ['Cerebellum', 'Spinal cord', 'Medulla', 'Pituitary'], 2, 'Involuntary actions are handled in the hind-brain.']
    ],
    written: [
        [2, 'What happens at the synapse between two neurons?', ['The electrical impulse reaches the end of the axon and makes it release **chemicals**.', 'The chemicals **cross the gap** and start a new electrical impulse in the next neuron.']],
        [2, 'How is the movement of a touch-me-not leaf different from the movement of your leg?', ['The plant uses **changes in water** in its cells. It has no nerves or muscles.', 'Your leg moves with **muscle cells** whose proteins change shape, controlled by **nerves**.'], 'Based on a textbook question'],
        [2, 'Why is the use of iodised salt advised?', ['**Iodine** is needed by the thyroid gland to make **thyroxin**.', 'Without it, metabolism is affected and the neck swells: **goitre**.']],
        [2, 'What is the function of receptors? Give an example of a problem if they fail.', ['They **detect changes** around us and start a nerve impulse.', 'If touch or heat receptors fail, you might not feel a **burn** and be badly hurt.'], 'Based on a textbook question'],
        [3, 'How does phototropism happen in a shoot?', ['The shoot tip makes **auxin**, which makes cells grow longer.', 'With light from one side, auxin moves to the **shady side**.', 'The shady side **grows longer**, so the shoot bends **towards the light**.'], 'Based on a textbook question'],
        [3, 'How are involuntary actions and reflex actions different?', ['A reflex is a **sudden response to a stimulus**. An involuntary action **goes on by itself**, like the heartbeat.', 'Reflexes are mostly controlled by the **spinal cord**. Involuntary actions are controlled by the **mid- and hind-brain**.', 'Reflexes often use **skeletal muscles**. Involuntary actions use heart or smooth muscles.'], 'Based on a textbook question'],
        [3, 'How is the amount of insulin controlled? What if it isn\'t enough?', ['When **blood sugar rises**, the pancreas detects it and releases **more insulin**.', 'When sugar falls, insulin release is **reduced**. This is a **feedback mechanism**.', 'With too little insulin, blood sugar stays high: **diabetes**.']],
        [3, 'Compare nervous and hormonal control in animals.', ['Nerves use **electrical impulses**. Hormones are **chemicals** carried by blood.', 'Nerves act **fast** and for a short time. Hormones are **slower** but last longer.', 'Nerves reach only the **cells they connect to**. Hormones can reach **every cell**.'], 'Based on a textbook question'],
        [5, 'Explain a reflex arc using the example of touching a hot plate.', ['**Receptors** in the skin detect the heat.', 'A **sensory neuron** carries the impulse to the **spinal cord**.', 'A **relay neuron** in the spinal cord passes it on.', 'A **motor neuron** carries the order to the arm **muscle**, which pulls the hand away.', 'The **brain** gets the message too, a moment later, so you feel the pain.']],
        [5, 'Name the main parts of the brain and what each controls.', ['**Cerebrum** (fore-brain): thinking, memory, senses and voluntary action.', '**Mid-brain**: some reflexes.', '**Cerebellum** (hind-brain): balance, posture and precise movement.', '**Medulla** (hind-brain): involuntary actions such as blood pressure, salivation and vomiting.', 'The brain is protected by the **skull** and a cushion of **fluid**.']]
    ],
    lesson: {
        steps: [
            {
                title: 'A message with somewhere to be',
                say: [
                    'A ball flies at your face. Before you have thought anything, your eyes shut. Something carried a message from your eye to your eyelid in a blink.',
                    'That messenger is the **neuron**. The message enters at the **dendrite** and leaves through the long **axon**.'
                ],
                see: { kind: 'cycle', once: true, centre: 'One neuron to the next', button: 'Send a message', items: [{ name: 'Dendrite', about: 'picks up the message and starts an electrical impulse.' }, { name: 'Cell body', about: 'the impulse passes through it.' }, { name: 'Axon', about: 'a long wire that carries the impulse along.' }, { name: 'Nerve ending', about: 'the impulse makes it release a chemical.' }, { name: 'Synapse', about: 'the chemical crosses the tiny gap and starts an impulse in the next neuron.' }] },
                ask: ['How does the message cross a synapse?', ['As light', 'As a chemical', 'As sound', 'It jumps as electricity'], 1, 'What did the nerve ending release?', 'It is electrical inside a neuron, and chemical across the gap.']
            },
            {
                title: 'Too hot to think about',
                say: [
                    'If you touch a hot pan and your brain has to think it over, you will be burnt. So your body has a shortcut: the message turns round in the **spinal cord**.',
                    'The path is called a **reflex arc**.'
                ],
                see: { kind: 'cycle', once: true, centre: 'Reflex arc', button: 'Touch the hot pan', items: [{ name: 'Receptor', about: 'heat sensors in your skin fire.' }, { name: 'Sensory neuron', about: 'carries the message in.' }, { name: 'Spinal cord', about: 'a relay neuron turns it straight round.' }, { name: 'Motor neuron', about: 'carries the order out.' }, { name: 'Muscle', about: 'your arm pulls back. Only now does your brain say "ouch".' }] },
                ask: ['Why doesn\'t a reflex wait for the thinking brain?', ['The brain is asleep', 'It would be too loud', 'It would take too long', 'The brain can\'t feel heat'], 2, 'What would happen to your hand meanwhile?', 'Turning round in the spinal cord saves precious time.']
            },
            {
                title: 'Who runs what in the brain',
                say: [
                    'The brain has departments. The **cerebrum** thinks. The **cerebellum** keeps you steady. The **medulla** runs what you never think about.',
                    'Who is in charge of each of these?'
                ],
                see: { kind: 'sort', groups: ['Cerebrum', 'Cerebellum', 'Medulla'], items: [['Solving a sum', 0, 'Thinking.'], ['Walking in a straight line', 1, 'Balance and posture.'], ['Blood pressure', 2, 'It goes on without you.'], ['Remembering a face', 0, 'Memory.'], ['Riding a bicycle', 1, 'Balance again.'], ['Mouth watering', 2, 'You can\'t decide to do it.'], ['Threading a needle', 1, 'Precise movement.']], done: 'Cerebrum thinks, cerebellum balances, medulla keeps you running.' },
                ask: ['A person who is drunk can\'t walk straight. Which part is most affected?', ['Medulla', 'Spinal cord', 'Pituitary', 'Cerebellum'], 3, 'Which part deals with balance?', 'The cerebellum controls balance and posture.']
            },
            {
                title: 'Plants move without muscles',
                say: [
                    'Touch a touch-me-not and it folds within a second. It has no nerves and no muscles, so how?',
                    'Certain cells at the base of each leaf **push out their water** and go limp, like a balloon losing air.'
                ],
                see: { kind: 'scene', label: 'Leaf cells losing water', button: 'Touch the leaf', before: 'The cells are full of water, so they are firm and hold the leaf open.', after: 'Water rushed out. The cells shrank and the leaf folded.', atoms: [...[[220, 110], [300, 110], [380, 110]].map(([x, y]) => ({ s: 'cell', x, y, x2: 300 + (x - 300) * 0.62, y2: y, r: 38, k2: 0.6, c: '#8CD07A', c2: '#B9CF9A' })), ...[[220, 64], [300, 60], [380, 64], [250, 158], [350, 158]].map(([x, y], i) => ({ s: '', x, y, x2: [110, 220, 480, 130, 470][i], y2: [50, 36, 60, 175, 170][i], r: 9, c: '#7FC4FF' }))] },
                ask: ['When the touch-me-not folds, does it grow?', ['No, only the water in its cells changes', 'Yes, very quickly', 'Yes, but it is hidden', 'Only at night'], 0, 'What moved in the picture?', 'It is a quick movement caused by water, not growth.']
            },
            {
                title: 'Why plants lean towards the window',
                say: [
                    'Other plant movements are slow, because they really are **growth**. The shoot tip makes **auxin**, which makes cells grow longer.',
                    'Here is the clever part. Auxin **hides from light**. So where does it collect, and which side grows more?'
                ],
                see: { kind: 'scene', label: 'Auxin moving to the shady side of a shoot', button: 'Shine light from the right', before: 'A is auxin, spread evenly. Both sides grow the same, so the shoot is straight.', after: 'Auxin moved to the shady left side. Those cells grew longer and pushed the tip towards the light.', atoms: [{ s: 'Sun', x: 480, y: 60, x2: 480, y2: 60, r: 34, c: '#E9EDF5', c2: '#FFD84D' }, { s: 'Left', x: 220, y: 118, x2: 208, y2: 118, r: 42, k2: 1.35, c: '#A7D98B' }, { s: 'Right', x: 304, y: 118, x2: 304, y2: 122, r: 42, c: '#A7D98B' }, ...[[200, 68, 170, 84], [240, 68, 200, 62], [284, 68, 236, 72], [324, 68, 186, 172]].map(([x, y, x2, y2]) => ({ s: 'A', x, y, x2, y2, r: 13, c: '#FF9FB5' }))] },
                ask: ['Light comes from the left. Auxin gathers on the', ['Left side', 'Top only', 'Right side', 'Roots'], 2, 'It hides from light.', 'It goes to the shady right side, which grows longer and bends the shoot left.']
            },
            {
                title: 'Growing towards what?',
                say: ['A bend caused by growth is a **tropism**. The first part of the name tells you what the plant is responding to: **photo** is light, **geo** is earth (gravity), **hydro** is water, **chemo** is a chemical.'],
                see: { kind: 'sort', groups: ['Photo', 'Geo', 'Hydro', 'Chemo'], items: [['Shoot leans to a window', 0, 'It responds to light.'], ['Root grows down in the dark', 1, 'Gravity guides it.'], ['Roots reach a leaking pipe', 2, 'They follow water.'], ['Pollen tube finds the ovule', 3, 'It follows a chemical.'], ['A fallen plant\'s stem turns upwards', 1, 'It grows against gravity.']], done: 'Towards something is positive, and away from it is negative. Roots are positively geotropic.' },
                ask: ['Roots grow away from light. This is', ['Positive phototropism', 'Negative phototropism', 'Hydrotropism', 'Chemotropism'], 1, 'Away means...', 'Away from the stimulus is negative.']
            },
            {
                title: 'Four plant hormones',
                say: ['Plants have no brain, so chemicals do the organising. Three say "grow", and one says "stop".'],
                see: { kind: 'flow', begin: 'Tap a hormone.', rows: [{ start: 'Grow!', items: [{ name: 'Auxin', about: 'makes cells longer. It bends shoots to the light.' }, { name: 'Gibberellin', about: 'makes stems grow tall.' }, { name: 'Cytokinin', about: 'makes cells divide. There is a lot in fruits and seeds.' }] }, { start: 'Stop!', items: [{ name: 'Abscisic acid', about: 'slows growth and wilts leaves, which helps in hard times.' }] }] },
                ask: ['Which hormone would you find a lot of in a growing fruit?', ['Abscisic acid', 'Insulin', 'Adrenaline', 'Cytokinin'], 3, 'A growing fruit needs new cells.', 'Cytokinins promote cell division.']
            },
            {
                title: 'Hormones: letters to every cell',
                say: [
                    'A nerve is like a phone call: quick, but only to one place. A **hormone** is like a letter sent to everyone. It travels in the **blood** and reaches every cell.',
                    'Tap each gland to read its letter.'
                ],
                see: { kind: 'flow', begin: 'Tap a gland.', rows: [{ items: [{ name: 'Adrenal', formula: 'adrenaline', about: '"Danger! Heart faster, breathe faster, blood to the muscles."' }, { name: 'Thyroid', formula: 'thyroxin', about: '"Burn food at the right speed." It needs iodine to write this letter.' }, { name: 'Pituitary', formula: 'growth hormone', about: '"Grow." Too little in childhood means a very short adult.' }] }, { arrow: 'and more', items: [{ name: 'Pancreas', formula: 'insulin', about: '"Too much sugar in the blood. Take it in."' }, { name: 'Testes and ovaries', formula: 'testosterone, oestrogen', about: '"Time to grow up." They bring the changes of puberty.' }] }] },
                ask: ['Your heart is racing before an exam. Which gland did that?', ['Adrenal', 'Thyroid', 'Pancreas', 'Ovary'], 0, 'Which letter says "Danger!"?', 'Adrenaline gets your body ready to act.']
            },
            {
                title: 'Knowing when to stop',
                say: [
                    'How does the pancreas know how much insulin to make? It keeps checking the **result**. High sugar means make more. Low sugar means make less.',
                    'This is a **feedback mechanism**, like an AC that turns off once the room is cool.'
                ],
                see: { kind: 'cycle', centre: 'Blood sugar', button: 'Eat a gulab jamun', items: [{ name: 'Sugar rises', about: 'the sweet has been digested, and glucose enters the blood.' }, { name: 'Pancreas notices', about: 'it releases more insulin.' }, { name: 'Cells take in sugar', about: 'insulin tells them to.' }, { name: 'Sugar falls', about: 'back to normal, so the pancreas slows down.' }] },
                ask: ['In a person with diabetes, what goes wrong?', ['Sugar is never eaten', 'The heart stops', 'There isn\'t enough insulin, so sugar stays high', 'There is too much iodine'], 2, 'Which step in the ring is missing?', 'Without enough insulin, the ring can\'t bring sugar down.']
            }
        ],
        recap: [
            'Message in a neuron: **dendrite, cell body, axon**. It crosses the **synapse** as a chemical.',
            '**Reflex arc**: receptor, sensory neuron, spinal cord, motor neuron, muscle.',
            '**Cerebrum** thinks, **cerebellum** balances, **medulla** runs the automatic jobs.',
            'Touch-me-not moves with **water**. Tropisms are **growth**.',
            '**Auxin** collects on the shady side, so the shoot bends to the light.',
            'Iodine for **thyroxin**. **Insulin** lowers blood sugar. **Adrenaline** for danger.',
            '**Feedback** keeps hormones at the right level.'
        ]
    }
});
