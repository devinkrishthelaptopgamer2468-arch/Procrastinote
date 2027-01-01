LearnAdd('english', {
    id: 's1',
    notes: [
        { heading: 'About the story' },
        { point: 'Written by **James Herriot**, a vet. He tells the story himself.' },
        { point: 'Theme: **too much love can harm**. Good care means food, exercise and saying no.' },
        { heading: 'What happens' },
        { point: '**Tricki**, a small dog, has become very fat because **Mrs Pumphrey**, his rich owner, overfeeds him.' },
        { point: 'She gives him extra snacks, cream cakes and chocolates, and he gets hardly any exercise.' },
        { point: 'He stops eating, vomits and pants. Mr Herriot takes him to his surgery for **a fortnight**.' },
        { point: 'The treatment: **no food for two days, only plenty of water**. No medicine at all.' },
        { point: 'Tricki starts to run and play with the other dogs, and gets well fast.' },
        { point: 'Mrs Pumphrey sends **eggs, wine and brandy** for Tricki. The vets enjoy them.' },
        { point: 'When she takes home a strong, happy dog, she calls it **a triumph of surgery**.' },
        { heading: 'People' },
        { table: [['Who', 'What they are like'], ['Mrs Pumphrey', 'Rich, loving, worried, but foolish about food'], ['Mr Herriot', 'Practical, strict, kind, and honest with us about the treats'], ['Tricki', 'Greedy and lazy at first, lively by the end']] },
        { heading: 'For your exam' },
        { remember: 'The title is ironic. There was no surgery, only water, less food and exercise.' },
        { trap: 'Mr Herriot didn\'t give Tricki any medicine or an operation.' }
    ],
    cards: [
        ['Tricki\'s real problem', 'Greed and overfeeding, with no exercise'],
        ['Mrs Pumphrey', 'Tricki\'s rich, loving and foolish owner'],
        ['The treatment', 'No food for two days, only water, then play and simple meals'],
        ['A fortnight', 'Two weeks'],
        ['What Mrs Pumphrey sent', 'Fresh eggs, then wine, then brandy'],
        ['Who enjoyed the eggs, wine and brandy', 'Mr Herriot and his partners'],
        ['Why the title is ironic', 'There was no surgery at all'],
        ['Listless', 'With no energy or interest']
    ],
    questions: [
        ['Why was Mr Herriot worried when he saw Tricki?', ['He had become hugely fat', 'He had a broken leg', 'He was very thin', 'He bit someone'], 0, 'Tricki looked like a bloated sausage with a leg at each corner.'],
        ['Why did Mrs Pumphrey give Tricki extra food?', ['The vet told her to', 'She thought he was weak and hungry', 'He was going to a show', 'She had too much food'], 1, 'She thought he had malnutrition, so she added more snacks.'],
        ['What was the main cause of Tricki\'s illness?', ['A bad tooth', 'Cold weather', 'Greed', 'A fight'], 2, 'He never refused food, at any hour of the day.'],
        ['How long did Mr Herriot want to keep Tricki?', ['Two days', 'A week', 'A month', 'A fortnight'], 3, 'He asked for about two weeks in the surgery.'],
        ['For the first two days, Tricki got', ['only water', 'soup and bread', 'medicine', 'eggs'], 0, 'No food, but plenty of water.'],
        ['Why did the staff wake up when Tricki was taken away?', ['There was a fire', 'They had to pack his beds, toys and bowls', 'The car broke down', 'Guests had come'], 1, 'They ran in and out with his day bed, night bed, cushions, toys and bowls.'],
        ['What helped Tricki to get well?', ['An operation', 'Wine', 'Less food and playing with other dogs', 'Sleeping all day'], 2, 'He ran, played and competed for his food like the other dogs.'],
        ['Why did Mrs Pumphrey send eggs?', ['For the vets\' breakfast', 'To sell them', 'For the other dogs', 'To build up Tricki\'s strength'], 3, 'She thought they would help him to recover.'],
        ['Why was Mr Herriot tempted to keep Tricki longer?', ['He was enjoying the eggs, wine and brandy', 'Tricki was still ill', 'Mrs Pumphrey asked him to', 'Tricki didn\'t want to go'], 0, 'He says honestly that those were days of deep content.'],
        ['What did Mrs Pumphrey call Tricki\'s recovery?', ['A miracle', 'A triumph of surgery', 'Good luck', 'A mistake'], 1, 'She believed the vet had cured him with great skill.']
    ],
    written: [
        [3, 'Why is Mrs Pumphrey responsible for Tricki\'s illness?', ['She gave him extra snacks, cakes and chocolates', 'She stopped his regular exercise', 'She couldn\'t say no to him']],
        [3, 'How did Mr Herriot treat Tricki?', ['He took him away from his owner for a fortnight', 'No food for two days, but plenty of water', 'Then simple food and lots of running with other dogs']],
        [3, 'Is Mr Herriot a tactful man? Give reasons.', ['He is firm and warns Mrs Pumphrey that Tricki must go to hospital', 'He never blames her directly or tells her that Tricki was only overfed', 'He lets her go on sending the eggs, wine and brandy']],
        [6, '"Too much love can do harm." Discuss with reference to A Triumph of Surgery.', ['Mrs Pumphrey truly loves Tricki', 'She shows it with food and comfort', 'He becomes fat, lazy and ill', 'Mr Herriot\'s strict care makes him healthy', 'Real love sets limits', 'A link to life: children, pets or friends']]
    ],
    lesson: {
        cast: {
            lady: { like: 'queen', hat: 'bonnet', top: '#B07BE0', dress: '#B07BE0', style: 'bun', hair: '#C8CEDA', sash: '' },
            vet: { like: 'man', skin: '#F2C9A0', hair: '#8E5633', top: '#8FA36B', low: '#6E4529', tie: '#D9483B' },
            partner: { like: 'man', skin: '#F2C9A0', hair: '#C98E3E', top: '#5B8DEF', low: '#4A5570' },
            maid: { like: 'eurow', top: '#2B2A3A', dress: '#2B2A3A' },
            fat: { kind: 'beast', top: '#EBC08A', low: '#B98550', ears: 'floppy', fat: 1.75, collar: '#E5484D', tail: 'curl', size: 0.85 },
            tricki: { kind: 'beast', top: '#EBC08A', low: '#B98550', ears: 'floppy', fat: 0.95, collar: '#E5484D', tail: 'curl', size: 0.8 },
            joe: { kind: 'beast', top: '#9AA1AE', low: '#6B7280', ears: 'point', fat: 0.8, size: 1.15 },
            pup: { kind: 'beast', top: '#8E5633', low: '#5E3327', ears: 'floppy', size: 0.8 }
        },
        cover: { at: 'garden', lady: '34 love hug', fat: '64 happy left' },
        steps: [
            {
                title: 'A very round little dog',
                say: ['Tricki has too many treats and no exercise. Mrs Pumphrey thinks he needs even **more** food.'],
                see: { kind: 'toon', shots: [
                    ['Mr Herriot, a vet, met Mrs Pumphrey out with her dog, Tricki. He was shocked.', { at: 'town', lady: '60 happy left', fat: '76 sad left', vet: '26 shock in-left' }],
                    ['Tricki had become so fat that he looked like a sausage with a leg at each corner.', { fat: '78 sad' }],
                    ['lady: He seemed so weak, so I gave him a few little extras. Some cake, and chocolates.', { lady: '60 happy point', things: [['cake', 44, 0, 1.1, 'pop']] }],
                    ['vet: You must cut down his food, and give him more exercise!', { vet: '30 angry point', things: [] }],
                    ['lady: Oh, he does love his walks, but the gardener has had a bad back.', { lady: '60 sad hug left' }],
                    ['She meant to be strict. But she couldn\'t say no to him.', { do: 'lady give food fat > fat eat', lady: '66 love', things: [['food', 88, 0, 1, 'pop']], fat: '78 happy right' }]
                ] },
                ask: ['What was really wrong with Tricki?', ['He was starving', 'He was overfed and got no exercise', 'He had a cold', 'He missed his friends'], 1, 'Count the treats he was given.', 'Food all day and no running made him fat and ill.']
            },
            {
                title: 'Off to the surgery',
                say: ['Tricki stops eating and only lies on his rug. Mr Herriot takes him away for **a fortnight**.'],
                see: { kind: 'toon', shots: [
                    ['A few days later, the phone rang. Mrs Pumphrey was in tears.', { do: 'lady hold phone', at: 'room', lady: '36 cry', fat: '66 sad lie', things: [['phone', 16, -60, 0.9, 'shake']] }],
                    ['lady: He won\'t eat a thing! He just lies on his rug and pants.', { lady: '36 cry hug' }],
                    ['vet: He must come to our hospital for a fortnight.', { vet: '14 plain in-left point', things: [] }],
                    ['lady: But he will die without me!', { lady: '40 cry up' }],
                    ['The maids ran about with his beds, his toys and his special bowls. He had one for every meal.', { do: 'maid run 30 > maid run 80 > maid run 34', maid: '88 scared run in-right left', things: [['ball', 52, 0, 1, 'pop'], ['food', 78, 0, 0.9, 'pop']] }],
                    ['As the car drove off, everyone was in tears, even the maids.', { do: 'car go', at: 'road', lady: '24 cry wave', maid: '40 cry wave', things: [['car', 78, 0, 1.4, 'float']] }]
                ] },
                ask: ['How long is a fortnight?', ['Four nights', 'One week', 'Two weeks', 'Forty days'], 2, 'It comes from "fourteen nights".', 'A fortnight is two weeks.']
            },
            {
                title: 'The simplest cure',
                say: ['**No food for two days**, only water. Then Tricki starts to run and play with the others.'],
                see: { kind: 'toon', shots: [
                    ['At the surgery, the other dogs sniffed Tricki and decided he was rather boring.', { do: 'joe walk 40, pup walk 60', at: 'green', fat: '50 sad lie', joe: '24 happy', pup: '76 happy left' }],
                    ['For two days, Mr Herriot gave him no food at all. Only plenty of water.', { do: '-', vet: '10 plain point', things: [['drop', 34, 0, 0.8, 'pop']], joe: '76 happy left', pup: '92 happy left' }],
                    ['By the third day, Tricki wanted to join the dogs outside.', { fat: 'off', tricki: '46 happy', things: [], vet: 'off' }],
                    ['He ran with them all day. He was bowled over, squashed, and he loved it.', { tricki: '70 happy run', joe: '86 happy run', pup: '52 happy run' }],
                    ['At dinner he had to push in and compete for his food, like everyone else.', { do: 'tricki eat, joe eat, pup eat', tricki: '40 happy', joe: '26 happy', pup: '62 happy left', things: [['food', 48, 6, 1.3]] }],
                    ['He got better day by day, and never had any medicine.', { tricki: '46 happy dance', things: [['medicine', 74, 0, 1], ['no', 74, 0, 1.1]] }]
                ] },
                ask: ['What medicine did Tricki get?', ['None', 'Sleeping pills', 'Brandy', 'A tonic'], 0, 'Think about how simple the treatment was.', 'He only had water, less food, and exercise with other dogs.']
            },
            {
                title: 'Eggs, wine and brandy',
                say: ['Mrs Pumphrey sends eggs, wine and brandy to make Tricki strong. The vets enjoy them all.'],
                see: { kind: 'toon', shots: [
                    ['Mrs Pumphrey phoned a dozen times a day, asking about his cushions and his coat.', { do: 'lady hold phone', at: 'garden', lady: '50 sad hug', things: [['phone', 66, -50, 0.8, 'shake']] }],
                    ['To build up his strength, she sent fresh eggs, two dozen at a time.', { do: 'vet hold food', at: 'kitchen', vet: '34 happy', partner: '66 happy left', things: [['food', 50, -10, 1.2, 'pop']] }],
                    ['partner: Two eggs each for breakfast again!', { partner: '66 happy up left' }],
                    ['Then bottles of wine came, to make his blood rich. And after that, brandy.', { do: 'vet eat tea, partner eat tea', vet: '34 love', partner: '66 love left' }],
                    ['vet: Those were happy days. I almost wanted to keep Tricki for ever.', { vet: '34 happy hug' }]
                ] },
                ask: ['Who really enjoyed the eggs, wine and brandy?', ['Tricki', 'The other dogs', 'Mrs Pumphrey', 'Mr Herriot and his partners'], 3, 'Look at who is smiling at the breakfast table.', 'The vets did. This is the funny side of the story.']
            },
            {
                title: 'A triumph of surgery',
                say: ['Tricki goes home fit and happy. Mrs Pumphrey thanks the vet for a **triumph of surgery**, though there was no surgery.'],
                see: { kind: 'toon', shots: [
                    ['After two weeks, Mr Herriot knew that Mrs Pumphrey was suffering. He asked her to come.', { do: 'car come', at: 'town', vet: '24 happy', things: [['car', 82, 0, 1.4]] }],
                    ['lady: Mr Herriot, please tell me the truth. Is he really better?', { lady: '64 scared left' }],
                    ['vet: He\'s fine. I\'ll get him for you.', { vet: '24 happy point' }],
                    ['Tricki saw her, leaped out, and landed right in her lap. She was amazed.', { do: 'tricki jump > lady hug tricki', tricki: '54 happy in-left run', lady: '66 shock up left' }],
                    ['He had become a strong little dog with hard muscles.', { tricki: '54 happy dance', lady: '68 love hug left' }],
                    ['lady: How can I ever thank you? This is a triumph of surgery!', { lady: '68 love pray left', sky: 'party' }]
                ] },
                ask: ['Why is the title ironic?', ['Tricki died', 'There was no surgery at all', 'The vet was not a real vet', 'Mrs Pumphrey did the surgery'], 1, 'What did the vet actually do?', 'Only less food, water and exercise. She thinks it was great medical skill.']
            }
        ],
        recap: [
            'Tricki falls ill because of **greed and overfeeding**.',
            'The cure: **no food for two days, plenty of water**, then exercise.',
            'The **vets** enjoyed the eggs, wine and brandy.',
            'The title is **ironic**: there was no surgery.',
            'The lesson: **real love knows when to say no**.'
        ]
    }
});
