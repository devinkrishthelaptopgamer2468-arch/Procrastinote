// Small pictures for the videos (video.js). When a line says "farmer" or "ship", its picture pops up with the word.
// LearnPictures.find(text, most) gives [{ emoji, at }, ...], where at is the number of the word it belongs to.
// The first match in the list wins, so put exact words before general ones. No flags: Windows can't show them.
(function () {
    'use strict';

    const LIST = `
        kings?|monarch\\w*|emperors?|queens?|prince\\w*|princess\\w*=👑
        guillotine|execut\\w*=⚖️
        revolution\\w*|revolt\\w*|rebel\\w*|uprising\\w*=✊
        wars?|armies|army|soldiers?|troops?|battles?|fought|fights?|fighting|invad\\w*|conquer\\w*|military=⚔️
        gun|guns|pistol|shoot\\w*|shot|firing=💥
        parliament|lok sabha|rajya sabha|assembl\\w*|legislat\\w*=🏛️
        elect\\w*|vot\\w*|ballot\\w*=🗳️
        court\\w*|judges?|judiciary|justice|laws?|legal|constitution\\w*|act of=⚖️
        president|prime minister|ministers?|leaders?|mayor|politician\\w*=🧑‍💼
        part(?:y|ies)=🎪
        government\\w*|state power|union list=🏛️
        nations?|nationalis\\w*|countr(?:y|ies)|homeland=🗺️
        europe\\w*|africa\\w*|britain|british|england|france|french|germany|german|italy|italian|belgium|belgian|world=🌍
        america\\w*|usa|brazil\\w*|mexic\\w*=🌎
        india\\w*|china|chinese|japan\\w*|asia\\w*|sri lanka\\w*|sinhala|tamils?|nepal\\w*|bangladesh\\w*|bengal\\w*=🌏
        gandhi\\w*|khadi|spinning|charkha|weav\\w*=🧵
        salt=🧂
        freedom|liberty|independen\\w*|free=🕊️
        peace\\w*|non-?violen\\w*|ahimsa=🕊️
        march\\w*|walk\\w*|protest\\w*|rall(?:y|ies)|strike\\w*|movement\\w*=🚶
        boycott\\w*|ban|banned|refus\\w*|stopped|not allowed=🚫
        fire|burn\\w*|burnt|flames?=🔥
        prison\\w*|jail\\w*|arrest\\w*|police\\w*=🚓
        thie(?:f|ves)|rob\\w*|steal\\w*|stole|stolen=🦹
        spy|spies|secret\\w*|detective=🕵️
        slaves?|slavery|chains?=⛓️
        silk=🧣
        ships?|sail\\w*|voyage\\w*|ports?|harbour\\w*|sea route\\w*|colon(?:y|ies|ial|ised)\\w*=🚢
        oceans?|seas?|coast\\w*|waves?=🌊
        islands?|beach\\w*=🏝️
        boats?|fisher\\w*|fishing=🎣
        fish=🐟
        railways?|trains?|locomotive\\w*=🚂
        roads?|highways?|lorr\\w*|trucks?|transport\\w*=🚚
        bus|buses|conductor=🚌
        cars?|motor\\w*|driv\\w*=🚗
        cycle|bicycle\\w*=🚲
        aeroplanes?|planes?|flights?|airport\\w*|pilots?|airways|fly|flying|flew=✈️
        factor(?:y|ies)|industr\\w*|mills?|manufactur\\w*|production=🏭
        machines?|engines?|gears?|technolog\\w*=⚙️
        steam=♨️
        smoke|pollut\\w*|fumes=💨
        iron|steel|metals?|minerals?|ores?=🔩
        coal|mines?|mining|miners?=⛏️
        gold\\w*|jewel\\w*|necklace|diamonds?=💎
        petroleum|crude oil|oil|petrol=🛢️
        electric\\w*|power stations?|energy|current=⚡
        solar|sun|sunny|sunlight|summer|hot=☀️
        wind|windy|winds=🌬️
        dams?|reservoirs?|rivers?|canals?=🏞️
        wells?|water|groundwater|irrigat\\w*=💧
        rains?|rainfall|monsoon\\w*|shower=🌧️
        storms?|hail\\w*|thunder\\w*|lightning=⛈️
        snow\\w*|winter|ice|cold|frozen|glacier\\w*=❄️
        clouds?=☁️
        deserts?|dry|drought\\w*=🏜️
        mountains?|hills?|himalaya\\w*|peaks?=⛰️
        forests?|trees?|jungle\\w*|woods=🌳
        tigers?=🐅
        elephants?=🐘
        birds?|seagull\\w*|crow|crows=🐦
        butterfl\\w*|insects?|moths?=🦋
        dogs?=🐕
        otters?=🦦
        cats?=🐈
        cattle|cows?|buffalo\\w*|livestock|ox|oxen|dairy|milk=🐄
        sheep|goats?|wool\\w*=🐑
        horses?=🐎
        animals?|wildlife|species=🐾
        wheat|rice|paddy|crops?|grains?|harvest\\w*|corn|maize|millet\\w*=🌾
        farm\\w*|peasant\\w*|agricultur\\w*|plough\\w*|fields?=🚜
        tea|coffee|plantation\\w*=🍵
        sugar\\w*|sweets?|chocolate\\w*|cake\\w*=🍬
        cotton|cloth\\w*|textile\\w*|garment\\w*|shirts?|dress\\w*|coats?=👕
        shoes?|footwear=👞
        jute|sacks?=🧺
        bread|bak\\w*|biscuits?=🍞
        potato\\w*|food|hungry|hunger|famine\\w*|meals?|ate|eat|eating=🍲
        fruit\\w*|vegetable\\w*=🍎
        plants?|seeds?|soils?|grow|grows|growing|grew=🌱
        flowers?|garden\\w*=🌸
        money|rupees?|incomes?|wages?|salar\\w*|earn\\w*|paid|pays?|price\\w*|cheap\\w*|costs?=💰
        banks?|loans?|credit|debt\\w*|borrow\\w*|lend\\w*|interest=🏦
        coins?|pesos=🪙
        tax|taxes|bills?=🧾
        markets?|shops?|shopkeeper\\w*|buyers?|sellers?|sell\\w*|sold|buy\\w*|consumers?|trade\\w*|traders?=🛒
        workers?|labour\\w*|jobs?|employ\\w*|work=👷
        unemploy\\w*=😟
        women|woman|girls?|female=👩
        men|male=👨
        mothers?|mrs|aunt\\w*=👩
        fathers?|mr|uncle\\w*=👨
        boys?|son|sons|brothers?=👦
        child\\w*|bab(?:y|ies)|infant\\w*=🧒
        famil(?:y|ies)|marri\\w*|households?=👨‍👩‍👧
        wedding\\w*|bride\\w*|propos\\w*=💍
        old people|grand\\w*|old age=👵
        rich|wealth\\w*|palace\\w*=🏰
        poor|poverty|beggar\\w*=🪙
        schools?|students?|pupils?|class|college=🏫
        teach\\w*|lessons?|learn\\w*|educat\\w*=👩‍🏫
        books?|novels?|read\\w*|literacy|librar\\w*|stor(?:y|ies)|poems?=📖
        print\\w*|newspaper\\w*|press|pamphlet\\w*|journal\\w*|magazine\\w*=📰
        writ\\w*|wrote|essay\\w*|diary=✍️
        letters?|post office|postm\\w*|mail=✉️
        languages?|dutch|speak\\w*|spoke\\w*|talk\\w*|said|says|speech\\w*=💬
        hindus?|temple\\w*|muslim\\w*|islam\\w*|christian\\w*|church\\w*|pope|buddh\\w*|religio\\w*|god|faith|secular\\w*|communal\\w*=🙏
        castes?|equal\\w*|fair|unfair=⚖️
        doctors?|hospitals?|health\\w*|medicine\\w*|disease\\w*|ill|sick|plague|veterinar\\w*=🏥
        dead|death|die|dies|died|killed=🕯️
        scien\\w*|experiment\\w*|laborator\\w*|chemical\\w*=🔬
        computers?|internet|online|software|it services=💻
        phones?|telephone\\w*|calls?=📞
        television|films?|cinema|radio=📺
        music|songs?|sing\\w*|dance\\w*=🎵
        paint\\w*|art|artists?|picture\\w*=🎨
        maps?|routes?|borders?=🗺️
        villages?|huts?=🛖
        cit(?:y|ies)|towns?|urban=🏙️
        houses?|homes?|building\\w*|rooms?=🏠
        hotel\\w*|touris\\w*|travel\\w*=🧳
        keys?|locks?|locked=🔑
        time|years?|century|centuries|decades?|days?|hours?=⏳
        promise\\w*|agreement\\w*|treat(?:y|ies)|sign\\w*|contract\\w*=📜
        together|unit\\w*|join\\w*|shar\\w*|cooperat\\w*|groups?=🤝
        divid\\w*|split\\w*|separat\\w*|partition=✂️
        angry|anger|furious=😠
        happy|joy\\w*|glad|laugh\\w*=😄
        sad|sorrow\\w*|cr(?:y|ies|ied|ying)|tears?|grief=😢
        afraid|fear\\w*|scared|terrified=😨
        brave|courage\\w*|heroes|hero=🦸
        love\\w*|kind|kindness=❤️
        idea|ideas|think|thinker|imagine|guess=💡
        danger\\w*|risk\\w*|warn\\w*|damage\\w*|problem\\w*=⚠️
        waste|rubbish|recycl\\w*=♻️
        rose|rise|rises|rising|increase\\w*|growth=📈
        fall|fell|falls|falling|decline\\w*|less=📉
        rights?|demand\\w*=✊
        people|citizens?|crowd|communit\\w*|population=👥`.trim().split('\n').map(line => {
        const cut = line.lastIndexOf('=');
        return [new RegExp(`(?<![\\w])(?:${line.slice(0, cut).trim()})(?![\\w])`, 'i'), line.slice(cut + 1).trim()];
    });

    function find(text, most = 3) {
        const clean = String(text).replace(/\*\*/g, ''), found = [];
        // Longer phrases are tried on the whole line, so "sri lanka" and "power station" work
        for (const [words, emoji] of LIST) {
            const m = clean.match(words);
            if (!m || found.some(f => f.emoji === emoji || Math.abs(f.index - m.index) < 2)) continue;
            found.push({ emoji, index: m.index, at: (clean.slice(0, m.index).match(/\S+/g) || []).length });
        }
        return found.slice(0, most).sort((a, b) => a.index - b.index);
    }

    window.LearnPictures = { find };
})();
