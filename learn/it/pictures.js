// Moving pictures only IT needs. They join the ones in learn/visuals.js and are used the same way: see: { kind, ... }
//   clicks - a LibreOffice window where you find something in the menus. app: 'Writer', 'Calc' or 'Base', task: what to
//            find, path: ['Insert', 'Image...'], lists: the items of each menu that opens, done: what happens then
//   table  - a table of records to tap. head, rows, asks: [[what to tap, 'row', 'col' or 'cell', which one (a number,
//            [row, column], or nothing when any will do), why], ...], done
//   sheet  - a spreadsheet that works itself out again as you slide. slides: [{ id, label, from, to, step, start }],
//            cells: values => rows, mark: [row, column] of the answer, formula, words: values => caption
//   page   - mode 'styles', 'wrap', 'stack' or 'track': a page of a document that changes as you press
(function () {
    'use strict';

    const { escape, captionHtml, say, pick } = window.LearnVisuals.kit;
    const celebrate = el => { el.classList.add('solved'); window.LearnVisuals.celebrate(el); };
    const windowHtml = (app, inside) => `<div class="it-window"><div class="it-bar"><i></i><i></i><i></i><span>Untitled 1 - LibreOffice ${escape(app)}</span></div>${inside}</div>`;

    // ---------- Finding it in the menus ----------
    const MENUS = {
        Writer: ['File', 'Edit', 'View', 'Insert', 'Format', 'Styles', 'Table', 'Tools', 'Help'],
        Calc: ['File', 'Edit', 'View', 'Insert', 'Format', 'Sheet', 'Data', 'Tools', 'Help'],
        Base: ['File', 'Edit', 'View', 'Insert', 'Tools', 'Window', 'Help']
    };
    function clicks(el, spec) {
        const items = (list, level) => list.map(name => `<button type="button" data-level="${level}" data-item="${escape(name)}">${escape(name)}</button>`).join('');
        el.innerHTML = `<p class="lv-task">${escape(spec.task)}</p>${windowHtml(spec.app, `
            <div class="it-menus" role="group" aria-label="Menu bar">${items(MENUS[spec.app], 0)}</div><div class="it-lists"></div>`)}
            ${captionHtml('Which menu would you open first?')}`;
        const lists = el.querySelector('.it-lists');
        let at = 0;
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-item]');
            if (!b || Number(b.dataset.level) !== at || at === spec.path.length) return;
            if (b.dataset.item !== spec.path[at]) {
                b.classList.add('no');
                say(el, `It isn't in ${b.dataset.item.replace('...', '')}. ${at ? 'Look down the same list again.' : 'Try another menu.'}`);
                return;
            }
            b.classList.add('yes');
            at++;
            if (at === spec.path.length) {
                say(el, spec.done);
                celebrate(el);
            } else {
                lists.insertAdjacentHTML('beforeend', `<div class="it-list" role="group" aria-label="${escape(b.dataset.item)}">${items(spec.lists[at - 1], at)}</div>`);
                say(el, `Yes, ${spec.path.slice(0, at).join(' > ')}. What's next?`);
            }
        });
    }

    // ---------- Tapping parts of a table ----------
    function table(el, spec) {
        let at = 0;
        el.innerHTML = `<p class="lv-task"></p><div class="it-scroll"><table class="it-table">
            <thead><tr>${spec.head.map((h, c) => `<th scope="col"><button type="button" data-r="-1" data-c="${c}">${escape(h)}</button></th>`).join('')}</tr></thead>
            <tbody>${spec.rows.map((row, r) => `<tr>${row.map((v, c) => `<td><button type="button" data-r="${r}" data-c="${c}">${escape(String(v))}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
            ${captionHtml('Tap it in the table.')}`;
        const task = el.querySelector('.lv-task');
        const next = () => { task.textContent = at < spec.asks.length ? spec.asks[at][0] : 'You know your way around this table'; };
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-c]');
            if (!b || at === spec.asks.length) return;
            const r = Number(b.dataset.r), c = Number(b.dataset.c), [, what, which, why] = spec.asks[at];
            const right = what === 'col' ? which === undefined || which === c : r < 0 ? false : what === 'row' ? which === undefined || which === r : !which || which[0] === r && which[1] === c;
            el.querySelectorAll('.it-table button').forEach(o => {
                const near = what === 'col' ? Number(o.dataset.c) === c : what === 'row' ? Number(o.dataset.r) === r : o === b;
                o.classList.toggle('on', near && right);
                o.classList.toggle('no', o === b && !right);
            });
            if (!right) {
                say(el, what === 'col' && r >= 0 ? 'Not that column. Read the headings again.' : what === 'row' ? 'Not that one. A row goes across.' : 'Not that one. Try again.');
                return;
            }
            at++;
            say(el, at === spec.asks.length ? `${why} ${spec.done}` : why);
            if (at === spec.asks.length) celebrate(el);
            next();
        });
        next();
    }

    // ---------- A spreadsheet that works itself out ----------
    function sheet(el, spec) {
        const values = {};
        spec.slides.forEach(s => { values[s.id] = s.start; });
        const letters = 'ABCDE';
        el.innerHTML = `${windowHtml('Calc', `<p class="it-formula"><b>fx</b> <span>${escape(spec.formula)}</span></p><div class="it-scroll"><table class="it-table it-cells"></table></div>`)}
            ${spec.slides.map(s => `<label class="lv-days"><span></span><input type="range" data-slide="${s.id}" min="${s.from}" max="${s.to}" step="${s.step || 1}" value="${s.start}"></label>`).join('')}
            ${captionHtml('')}`;
        const show = () => {
            const rows = spec.cells(values);
            el.querySelector('.it-cells').innerHTML = `<tr><th></th>${rows[0].map((_, c) => `<th>${letters[c]}</th>`).join('')}</tr>${rows.map((row, r) =>
                `<tr><th>${r + 1}</th>${row.map((v, c) => `<td class="${spec.mark[0] === r && spec.mark[1] === c ? 'mark' : ''}">${escape(typeof v === 'number' ? v.toLocaleString('en-IN') : v)}</td>`).join('')}</tr>`).join('')}`;
            spec.slides.forEach(s => { el.querySelector(`[data-slide="${s.id}"]`).previousElementSibling.textContent = `${s.label}: ${values[s.id].toLocaleString('en-IN')}`; });
            say(el, spec.words(values));
        };
        el.addEventListener('input', e => {
            values[e.target.dataset.slide] = Number(e.target.value);
            show();
        });
        show();
    }

    // ---------- A page of a document ----------
    const bars = n => Array.from({ length: n }, (_, i) => `<i style="width:${[96, 90, 98, 62, 94, 88][i % 6]}%"></i>`).join('');
    const PAGES = {
        styles: {
            start: 'Three headings, all plain. You want every one of them to look the same.',
            draw: () => `<div class="it-page it-styles">${['The water cycle', 'Clouds', 'Rain'].map(h => `<h5>${h}</h5><div class="it-lines">${bars(3)}</div>`).join('')}</div>`,
            modes: [['Format one by hand', 'hand', 'Only one heading changed. With 40 headings, you would do this 40 times.'],
                ['Change the style', 'all', 'You changed the Heading 1 style once, and every heading that uses it changed too.'],
                ['Change the style again', 'again', 'Changed your mind? One change, and the whole document follows.']]
        },
        wrap: {
            start: 'A picture and some lines of text. Pick how the text goes around it.',
            draw: () => `<div class="it-page"><svg class="it-wrap" viewBox="0 0 320 150" role="img" aria-label="Text around a picture">
                ${Array.from({ length: 9 }, (_, i) => `<rect class="a" x="10" y="${8 + i * 16}" height="6" rx="3"></rect><rect class="b" x="215" y="${8 + i * 16}" height="6" rx="3"></rect>`).join('')}
                <g><rect class="pic" x="110" y="36" width="100" height="76" rx="6"></rect><circle cx="136" cy="58" r="8" fill="#FFF1B8"></circle><path d="M112 108l28-30 18 18 20-26 30 38z" fill="#2F8F6B"></path></g></svg></div>`,
            // for each mode: how long the line beside the picture is, on its left and on its right
            lines: { off: [0, 0], page: [92, 95], left: [92, 0], right: [0, 95], through: [300, 0] },
            modes: [['Wrap Off', 'off', 'Wrap Off: the text stays above and below the picture, and the sides are empty.'],
                ['Page Wrap', 'page', 'Page Wrap: the text flows around both sides of the picture.'],
                ['Wrap Left', 'left', 'Wrap Left: the text is only on the left of the picture.'],
                ['Wrap Right', 'right', 'Wrap Right: the text is only on the right of the picture.'],
                ['Wrap Through', 'through', 'Wrap Through: the picture lies on top of the text, and covers some of it.']]
        },
        stack: {
            start: 'Three shapes on top of each other. Move the blue one.',
            draw: () => '<div class="it-page it-stack"><b data-z="1">1</b><b data-z="2">2</b><b data-z="3">3</b></div>'
        },
        track: {
            start: 'A friend edited your sentence with Track Changes on. Nothing is final yet.',
            draw: () => '<div class="it-page it-track"><p>The trip is on <del>Monday</del> <ins>Tuesday</ins>. Bring your lunch.</p><aside>Friend, 4:10 pm: the bus is free on Tuesday.</aside></div>',
            modes: [['Accept', 'yes', 'Accepted. Tuesday is now ordinary text, and Monday is gone.'], ['Reject', 'no', 'Rejected. Your own word, Monday, is back.'], ['Undo', '', 'Back to the marked change. Deleted words are struck through, and new ones are in another colour.']]
        }
    };
    function page(el, spec) {
        const p = PAGES[spec.mode];
        const moves = [['Bring to Front', 3], ['Forward One', 1], ['Back One', -1], ['Send to Back', -3]];
        el.innerHTML = `${p.draw()}<div class="lv-controls">${(p.modes || moves).map(m => `<button type="button" class="learn-mode" data-mode="${m[1]}">${escape(m[0])}</button>`).join('')}</div>${captionHtml(p.start)}`;
        const sheetOf = el.querySelector('.it-page'), buttons = [...el.querySelectorAll('[data-mode]')];
        const wrap = name => el.querySelectorAll('.it-wrap .a').forEach((a, i) => {
            const beside = i >= 2 && i <= 6, [left, right] = p.lines[name], b = a.nextElementSibling;
            a.style.width = `${beside ? left : i % 4 === 3 ? 210 : 300}px`;
            b.style.width = `${beside ? right : 0}px`;
        });
        if (spec.mode === 'wrap') wrap('off');
        let z = 1; // where the blue shape is: 1 at the back, 3 in front
        const stack = () => {
            const others = [1, 2, 3].filter(n => n !== z);
            sheetOf.children[0].style.zIndex = z;
            sheetOf.children[1].style.zIndex = others[0];
            sheetOf.children[2].style.zIndex = others[1];
        };
        if (spec.mode === 'stack') stack();
        el.addEventListener('click', e => {
            const b = e.target.closest('[data-mode]');
            if (!b) return;
            if (spec.mode === 'stack') {
                const was = z;
                z = Math.max(1, Math.min(3, z + Number(b.dataset.mode)));
                stack();
                say(el, was === z ? `It's already at the ${z === 3 ? 'front' : 'back'}, so nothing moved.` : z === 3 ? 'The blue shape is in front of everything.' : z === 1 ? 'The blue shape is behind everything.' : 'The blue shape moved one level, so it is in the middle.');
                return;
            }
            pick(buttons, b);
            const mode = p.modes.find(m => m[1] === b.dataset.mode);
            if (spec.mode === 'wrap') wrap(mode[1]);
            else sheetOf.dataset.now = mode[1];
            sheetOf.classList.toggle('through', mode[1] === 'through');
            say(el, mode[2]);
        });
    }

    Object.entries({ clicks, table, sheet, page }).forEach(([name, draw]) => window.LearnVisuals.add(name, draw));
})();
