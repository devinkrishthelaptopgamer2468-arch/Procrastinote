LearnAdd('english', {
    id: 's8',
    notes: [
        { heading: 'About the story' },
        { point: 'Written by **K.A. Abbas**.' },
        { point: 'Theme: **education gives courage**. Girls deserve respect, not neglect.' },
        { heading: 'What happens' },
        { point: '**Sulekha** is called **Bholi**, the simpleton. She fell on her head as a baby, has **pock-marks** from small-pox, and **stammers**.' },
        { point: 'Her father **Ramlal**, a village official, is told by the **Tehsildar** to send his daughters to school. The parents send only Bholi, because they think she won\'t find a husband anyway.' },
        { point: 'A kind **teacher** speaks softly, praises her, and gives her a picture book. Bholi finds new hope.' },
        { point: 'Years later, **Bishamber Nath**, an old, lame, rich grocer, wants to marry her without dowry.' },
        { point: 'At the wedding he sees her pock-marks and demands **5,000 rupees**. Ramlal begs, then pays.' },
        { point: 'Bholi throws the garland into the fire and **refuses**, without a stammer.' },
        { point: 'She will serve her parents and **teach in the same school**.' },
        { heading: 'For your exam' },
        { remember: 'At the end she is called Sulekha again. She isn\'t a simpleton any more.' },
        { trap: 'She first agreed to the marriage for her father\'s honour. She refused because of his greed, not his age.' }
    ],
    cards: [
        ['Bholi', 'It means simpleton. Her real name is Sulekha'],
        ['Ramlal', 'Her father, the Numberdar of the village'],
        ['Tehsildar', 'The officer who told Ramlal to send his daughters to school'],
        ['Bishamber Nath', 'An old, lame, greedy grocer'],
        ['What he demanded', '5,000 rupees, after seeing her pock-marks'],
        ['What Bholi threw into the fire', 'The wedding garland'],
        ['What Bholi will do now', 'Care for her parents and teach in her school'],
        ['The teacher\'s look at the end', 'Like an artist who has finished a masterpiece']
    ],
    questions: [
        ['What was Bholi\'s real name?', ['Sulekha', 'Radha', 'Mangla', 'Champa'], 0, 'The others are her sisters.'],
        ['What left marks on her face?', ['A fall', 'Small-pox', 'A burn', 'An insect bite'], 1, 'She was two years old then.'],
        ['Why was Bholi sent to school?', ['She asked to go', 'She was clever', 'Her parents thought she would never marry', 'Her sisters went too'], 2, 'Her mother said: let the teachers worry about her.'],
        ['What did Bholi first think when her father took her hand?', ['She would get sweets', 'They were going to a fair', 'She would meet a friend', 'She would be sold, like their cow'], 3, 'The old cow, Lakshmi, had been sent away a few days before.'],
        ['What did she like on the classroom wall?', ['Colourful pictures of animals', 'A clock', 'A map', 'A mirror'], 0, 'One of the cows looked just like Lakshmi.'],
        ['How did the teacher help her?', ['She punished the other girls', 'She was gentle, and praised every try', 'She gave her money', 'She spoke to her father'], 1, 'Nobody had ever spoken to Bholi so softly.'],
        ['Why did her parents like Bishamber?', ['He was young', 'He was educated', 'He was rich and asked for no dowry', 'He was a teacher'], 2, 'They ignored his age, his limp and his grown-up children.'],
        ['What did Bishamber demand at the wedding?', ['A house', 'Gold', 'A horse', '5,000 rupees'], 3, 'He said so when he saw the marks on her face.'],
        ['What did Bholi do with the garland?', ['She threw it into the fire', 'She wore it', 'She gave it to her father', 'She hid it'], 0, 'Then she told her father to take back his money.'],
        ['Why did everyone fall silent?', ['The fire went out', 'She spoke clearly, without a stammer', 'The band stopped', 'It rained'], 1, 'School had given her confidence.']
    ],
    written: [
        [3, 'Why was Bholi called a simpleton?', ['She fell on her head as a baby', 'She learned to speak late, and stammered', 'Others made fun of her, so she spoke little']],
        [3, 'How did Bholi\'s teacher change her life?', ['She spoke softly and never laughed at her', 'She praised every small success', 'She promised that learning would bring her respect']],
        [3, 'Why did Bholi first agree to the marriage and then refuse it?', ['She agreed to protect her father\'s honour', 'Bishamber insulted her and demanded money', 'She would not marry a greedy, mean man']],
        [6, 'Education is the best gift for a girl. Discuss with reference to Bholi.', ['At home she is ignored and wears old clothes', 'At school she meets kindness for the first time', 'She learns to speak and to respect herself', 'She stands up against dowry in public', 'She plans to earn and to look after her parents', 'What every village can learn from her']]
    ],
    lesson: {
        cast: {
            bholi: { like: 'girl', top: '#B9A58A', dress: '#B9A58A', style: 'long' },
            sulekha: { like: 'woman', top: '#D9354A', dress: '#D9354A', sash: '#FFD23F', style: 'plait' },
            ramlal: { like: 'farmer' }, amma: { like: 'woman', top: '#B07BE0', dress: '#B07BE0' },
            groom: { like: 'old', skin: '#C98A5B', hat: 'turban', glasses: 0, top: '#FFF1CE', robe: '#FFF1CE', hair: '#9AA1AE', tache: '#9AA1AE' },
            girlb: { like: 'girl', top: '#5B8DEF', dress: '#5B8DEF' },
            tehsil: { like: 'boss' }
        },
        cover: { at: 'village', sulekha: '40 angry point', groom: '72 shock left', things: [['fire', 56, 0, 1]] },
        steps: [
            {
                title: 'The girl nobody listened to',
                say: ['Her name is Sulekha, but everyone calls her **Bholi**, the simpleton. She stammers, and people laugh.'],
                see: { kind: 'toon', shots: [
                    ['Her name was Sulekha. But everyone called her Bholi. It means simpleton.', { at: 'village', bholi: '40 sad' }],
                    ['As a baby she fell on her head. Then small-pox left marks on her face.', { bholi: '40 sad think' }],
                    ['bholi: I w-w-want to p-play.', { bholi: '34 sad', girlb: '62 happy left', boy: '76 happy left' }],
                    ['The other children copied her stammer and laughed. So she stopped talking.', { do: 'girlb laugh, boy laugh', girlb: '62 sly point left', boy: '76 happy dance left', bholi: '30 cry left' }],
                    ['Then a school for girls opened in the village.', { at: 'village', tehsil: '66 happy left', ramlal: '32 plain' }],
                    ['tehsil: Ramlal, you must set an example. Send your daughters to school!', { tehsil: '62 plain point left' }]
                ] },
                ask: ['Why did Bholi talk very little?', ['She was proud', 'She was told not to', 'She was always asleep', 'People made fun of her stammer'], 3, 'What happened whenever she spoke?', 'They copied her and laughed, so she became silent.']
            },
            {
                title: 'The first soft voice',
                say: ['Her parents send her to school only because they think she won\'t find a husband. There she meets a **kind teacher**.'],
                see: { kind: 'toon', shots: [
                    ['amma: If girls go to school, who will marry them? Send only Bholi.', { at: 'room', amma: '62 angry left', ramlal: '34 think plain' }],
                    ['Bholi was terrified. A few days ago, their old cow had been taken away and sold.', { do: '-', at: 'village', ramlal: '56 plain', bholi: '38 scared' }],
                    ['But that day she got a clean dress, and a bath. It must be a better place than home!', { do: '-', bholi: '40 happy', things: [['heart', 22, 0, 0.8, 'pop']] }],
                    ['teacher: What\'s your name, little one?', { at: 'class', teacher: '62 happy left', bholi: '36 scared' }],
                    ['bholi: Bh-Bho-Bho...', { bholi: '36 cry' }],
                    ['teacher: Well done! Put the fear out of your heart, and you will speak like everyone else.', { teacher: '54 love hug left', bholi: '38 shock' }],
                    ['bholi: Bh-Bho-Bholi!', { bholi: '38 love up' }]
                ] },
                ask: ['What was special about the teacher?', ['She spoke gently and praised her', 'She was strict', 'She was rich', 'She knew Bholi\'s family'], 0, 'How had others spoken to Bholi?', 'It was the first time anyone had spoken to her with such kindness.']
            },
            {
                title: 'A picture book and a promise',
                say: ['The teacher promises that when Bholi can read, **nobody will laugh** at her. A new life begins.'],
                see: { kind: 'toon', shots: [
                    ['teacher: Take this book. In one month, you\'ll be able to read it.', { at: 'class', teacher: '60 happy point left', bholi: '34 happy', things: [['book', 47, 0, 1, 'pop']] }],
                    ['teacher: One day you will know more than anyone in the village. Then nobody will laugh.', { teacher: '60 love left' }],
                    ['Bholi felt as if all the temple bells were ringing.', { at: 'village', sky: 'party', bholi: '46 love dance' }],
                    ['Years went by. The village became a town. And Bholi went on learning.', { at: 'class', sulekha: '40 happy write', things: [['book', 58, 0, 1.1]] }]
                ] },
                ask: ['What did the picture book mean to Bholi?', ['A toy', 'A new hope and a new life', 'A punishment', 'Homework'], 1, 'How did she feel when she walked home?', 'It was the start of a life in which she would be respected.']
            },
            {
                title: 'A bridegroom with a price',
                say: ['A rich old grocer comes to marry her. When he sees the marks on her face, he asks for **5,000 rupees**.'],
                see: { kind: 'toon', shots: [
                    ['Bishamber Nath was a rich grocer. He was old and lame, with grown-up children.', { at: 'village', groom: '50 happy in-left' }],
                    ['amma: He isn\'t asking for any dowry! We\'re so lucky.', { at: 'room', sky: 'late', amma: '60 happy left', ramlal: '36 think plain' }],
                    ['On the wedding day there was a band, and a decorated horse.', { at: 'village', crowd: 'up', sky: 'party', groom: '64 happy left', sulekha: '36 plain', things: [['fire', 50, 0, 0.9]] }],
                    ['He lifted the garland. Then he saw her face.', { do: 'groom hold garland > groom look', sky: '', groom: '64 shock left', things: [['fire', 50, 0, 0.9], ['garland', 78, -30, 0.8, 'pop']] }],
                    ['groom: She has pock-marks! I want five thousand rupees, or I\'m going back.', { groom: '64 angry point left', crowd: '' }],
                    ['ramlal: Please! Don\'t shame me in front of everyone.', { ramlal: '20 cry pray', groom: '64 sly hips left' }],
                    ['With tears on his face, Ramlal brought the money.', { do: 'ramlal hold money', ramlal: '26 cry', things: [['fire', 50, 0, 0.9], ['money', 80, 0, 0.9, 'pop']] }]
                ] },
                ask: ['What does his demand show?', ['He is greedy and mean', 'He is poor', 'He loves Bholi', 'He is joking'], 0, 'Did he need the money?', 'He already had a shop, a house and savings. He used her marks to get more.']
            },
            {
                title: 'No, I won\'t',
                say: ['Bholi throws the garland into the **fire** and speaks clearly. She will **teach**, and look after her parents.'],
                see: { kind: 'toon', shots: [
                    ['He smiled and lifted the garland again. But Bholi was looking straight at him.', { do: 'groom hold garland', at: 'village', groom: '66 sly left', sulekha: '38 angry', things: [['fire', 52, 0, 1], ['garland', 80, -30, 0.8]] }],
                    ['She threw the garland into the fire.', { do: 'sulekha hold garland > sulekha throw garland fire', sulekha: '42 angry up', groom: '70 shock left', things: [['fire', 52, 0, 1.3, 'shake'], ['garland', 52, -20, 0.6, 'drop']] }],
                    ['sulekha: Pitaji, take back your money. I will not marry this man!', { sulekha: '38 angry point', ramlal: '18 shock', things: [['fire', 52, 0, 1]] }],
                    ['Everyone was amazed. She hadn\'t stammered even once.', { do: 'groom flee', crowd: 'up', groom: '92 scared run right', sulekha: '38 plain hips' }],
                    ['ramlal: But who will marry you now?', { crowd: '', ramlal: '20 cry', groom: 'off' }],
                    ['sulekha: Don\'t worry, Pitaji. I\'ll look after you both. And I\'ll teach in my school.', { sulekha: '38 happy', teacher: '74 love in-right left' }]
                ] },
                ask: ['Why does the writer call her Sulekha at the end?', ['He forgot her name', 'It rhymes', 'She isn\'t a simpleton any more', 'She got married'], 2, 'What does "Bholi" mean?', 'She has become a confident woman, so she gets her real name back.']
            }
        ],
        recap: [
            '**Bholi** means simpleton. Her real name is **Sulekha**.',
            'Her parents sent her to school because they had **no hope** for her.',
            'A **kind teacher** gave her confidence.',
            'Bishamber asked for **5,000 rupees**, and she refused him.',
            'She will **teach**, and take care of her parents.'
        ]
    }
});
