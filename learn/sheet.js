// Turns notes into a PDF, right here in the browser: the notes and formula sheets in Exam prep.
//   LearnSheet.download({ title, sub, name: 'file name', blocks, fit: true })
// blocks are the same as in the notes (see learn-data.js), plus { chapter: 'Title' } for a big heading.
// fit: true is for the sheets: columns, and letters just small enough to get it on one page.
// Each page is drawn as a picture, because a PDF with letters in it would need its own fonts for Tamil, fractions and roots.
(function () {
    'use strict';

    const PAGE = { w: 794, h: 1123, side: 44, top: 40, bottom: 46 }, SHARP = 2; // A4, twice as fine as on the screen
    const INK = '#1B2030', SOFT = '#5C6478', LINE = '#D9DDE8', MAIN = '#4353D9', TINT = '#EEF0FD';
    const FONT = '"Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", "Noto Sans Tamil", "Nirmala UI", Arial, sans-serif';

    const pen = document.createElement('canvas').getContext('2d'); // only for measuring
    const fontOf = (size, bold) => `${bold ? 700 : 400} ${size}px ${FONT}`;
    const widthOf = (text, size, bold) => { pen.font = fontOf(size, bold); return pen.measureText(text).width; };

    // ---------- Reading **bold**, {3|4} and √(x + 1) ----------
    // Gives a list of pieces: { text, bold }, { over: [top, bottom] } or { root }
    function closing(s, i, open, close) {
        for (let deep = 0, k = i; k < s.length; k++) {
            if (s[k] === open) deep++;
            else if (s[k] === close && !--deep) return k;
        }
        return -1;
    }
    function read(s, bold = false) {
        const out = [];
        let text = '';
        const flush = () => { if (text) out.push({ text, bold }); text = ''; };
        for (let i = 0; i < s.length; i++) {
            if (s.startsWith('**', i)) { flush(); bold = !bold; i++; continue; }
            if (s.startsWith('√(', i)) {
                const end = closing(s, i + 1, '(', ')');
                if (end > 0) { flush(); out.push({ root: read(s.slice(i + 2, end), bold) }); i = end; continue; }
            }
            if (s[i] === '{') {
                const end = closing(s, i, '{', '}');
                let deep = 0, mid = -1;
                for (let k = i + 1; k < end && mid < 0; k++) { if (s[k] === '{') deep++; else if (s[k] === '}') deep--; else if (s[k] === '|' && !deep) mid = k; }
                if (mid > 0) { flush(); out.push({ over: [read(s.slice(i + 1, mid), bold), read(s.slice(mid + 1, end), bold)] }); i = end; continue; }
            }
            text += s[i];
        }
        flush();
        return out;
    }

    // ---------- Measuring and drawing one piece ----------
    // { w, up, down, draw(ctx, x, baseline) }
    function box(piece, size, colour) {
        if (piece.text !== undefined) {
            return {
                w: widthOf(piece.text, size, piece.bold), up: size * 0.8, down: size * 0.24,
                draw(ctx, x, y) { ctx.font = fontOf(size, piece.bold); ctx.fillStyle = colour; ctx.fillText(piece.text, x, y); }
            };
        }
        if (piece.root) {
            const inside = row(piece.root, size, colour), hook = size * 0.62;
            return {
                w: inside.w + hook + size * 0.15, up: inside.up + size * 0.16, down: inside.down,
                draw(ctx, x, y) {
                    inside.draw(ctx, x + hook, y);
                    const top = y - inside.up - size * 0.06;
                    ctx.beginPath();
                    ctx.moveTo(x + size * 0.04, y - size * 0.28);
                    ctx.lineTo(x + size * 0.2, y - size * 0.34);
                    ctx.lineTo(x + size * 0.36, y + inside.down * 0.7);
                    ctx.lineTo(x + hook - size * 0.06, top);
                    ctx.lineTo(x + hook + inside.w + size * 0.08, top);
                    ctx.strokeStyle = colour;
                    ctx.lineWidth = size * 0.075;
                    ctx.stroke();
                }
            };
        }
        const small = size * 0.86, top = row(piece.over[0], small, colour), under = row(piece.over[1], small, colour);
        const w = Math.max(top.w, under.w) + size * 0.3, bar = size * 0.28, gap = size * 0.14;
        return {
            w: w + size * 0.16, up: bar + gap + top.down + top.up, down: gap + under.up + under.down - bar,
            draw(ctx, x, y) {
                const left = x + size * 0.08;
                top.draw(ctx, left + (w - top.w) / 2, y - bar - gap - top.down);
                under.draw(ctx, left + (w - under.w) / 2, y - bar + gap + under.up);
                ctx.fillStyle = colour;
                ctx.fillRect(left, y - bar - size * 0.035, w, size * 0.07);
            }
        };
    }
    // Pieces next to each other, on one line
    function row(pieces, size, colour) {
        const boxes = pieces.map(p => box(p, size, colour));
        return {
            w: boxes.reduce((sum, b) => sum + b.w, 0), up: Math.max(size * 0.8, ...boxes.map(b => b.up)), down: Math.max(size * 0.24, ...boxes.map(b => b.down)),
            draw(ctx, x, y) { boxes.forEach(b => { b.draw(ctx, x, y); x += b.w; }); }
        };
    }

    // ---------- Lines ----------
    // Words that touch stay together, so the x in {3|4}x never lands on the next line
    function wordsOf(text, bold) {
        const words = [[]];
        read(String(text), bold).forEach(piece => {
            if (piece.text === undefined) { words[words.length - 1].push(piece); return; }
            piece.text.split(/(\s+)/).forEach(bit => {
                if (!bit) return;
                if (/^\s+$/.test(bit)) words.push([]);
                else words[words.length - 1].push({ text: bit, bold: piece.bold });
            });
        });
        return words.filter(w => w.length);
    }

    function lay(text, width, { size, colour = INK, bold = false }) {
        const space = widthOf(' ', size, bold), lines = [];
        let line = null;
        const put = word => {
            if (line && line.w + space + word.w > width) line = null;
            if (!line) lines.push(line = { w: -space, up: 0, down: 0, words: [] });
            line.words.push([word, line.w + space]);
            line.w += space + word.w;
            line.up = Math.max(line.up, word.up);
            line.down = Math.max(line.down, word.down);
        };
        wordsOf(text, bold).forEach(pieces => {
            const word = row(pieces, size, colour);
            if (word.w <= width || pieces.some(p => p.text === undefined)) return put(word);
            let part = ''; // one word wider than the column: cut it
            pieces.forEach(p => [...p.text].forEach(c => {
                if (part && widthOf(part + c, size, p.bold) > width) { put(row([{ text: part, bold: p.bold }], size, colour)); part = ''; }
                part += c;
            }));
            if (part) put(row([{ text: part, bold }], size, colour));
        });
        const gap = size * 0.4;
        lines.forEach(l => { l.h = l.up + l.down + gap; });
        return {
            w: Math.max(0, ...lines.map(l => l.w)), h: lines.reduce((sum, l) => sum + l.h, 0), base: lines.length ? gap / 2 + lines[0].up : 0, // where the first line stands
            draw(ctx, x, y) {
                lines.forEach(l => {
                    l.words.forEach(([word, at]) => word.draw(ctx, x + at, y + gap / 2 + l.up));
                    y += l.h;
                });
            }
        };
    }

    // ---------- Blocks ----------
    // Each becomes one or more strips: { h, draw(ctx, x, y), stay: true if it must not be the last thing on a page }
    function stripsOf(blocks, width, size) {
        const strips = [], gap = h => strips.push({ h, blank: true, draw() {} });
        const words = (text, more = {}) => lay(text, more.width || width, { size, ...more });
        blocks.forEach(b => {
            if (b.chapter) {
                gap(size * 1.1);
                const t = words(b.chapter, { size: size * 1.35, bold: true, colour: MAIN });
                strips.push({ h: t.h + size * 0.55, stay: true, draw(ctx, x, y) { t.draw(ctx, x, y); ctx.fillStyle = MAIN; ctx.fillRect(x, y + t.h + size * 0.12, width, 1.4); } });
            } else if (b.heading) {
                gap(size * 0.6);
                const t = words(b.heading, { size: size * 1.12, bold: true });
                strips.push({ h: t.h + size * 0.1, stay: true, draw(ctx, x, y) { t.draw(ctx, x, y); } });
            } else if (b.point !== undefined) {
                const t = words(b.point, { width: width - size * 1.15 });
                strips.push({ h: t.h + size * 0.12, draw(ctx, x, y) { ctx.fillStyle = MAIN; ctx.beginPath(); ctx.arc(x + size * 0.4, y + t.base - size * 0.28, size * 0.16, 0, 7); ctx.fill(); t.draw(ctx, x + size * 1.15, y); } });
            } else if (b.trap || b.remember) {
                const t = words(`**${b.trap ? 'Exam trap' : 'Remember'}:** ${b.trap || b.remember}`, { width: width - size * 1.5 });
                gap(size * 0.25);
                strips.push({ h: t.h + size * 0.6, draw(ctx, x, y) { ctx.fillStyle = TINT; ctx.fillRect(x, y, width, t.h + size * 0.5); ctx.fillStyle = MAIN; ctx.fillRect(x, y, 3, t.h + size * 0.5); t.draw(ctx, x + size * 0.9, y + size * 0.25); } });
                gap(size * 0.25);
            } else if (b.example) {
                gap(size * 0.3);
                const inner = { width: width - size * 1.5 };
                [words(`**Example:** ${b.example}`, inner), ...b.steps.map((s, i) => words(`${i + 1}. ${s}`, { ...inner, colour: SOFT })), words(`**Answer:** ${b.answer}`, inner)].forEach((t, i, all) => {
                    strips.push({ h: t.h, stay: i < all.length - 1 && (i === 0 || i === all.length - 2), draw(ctx, x, y) { ctx.fillStyle = LINE; ctx.fillRect(x, y, 2.500, t.h); t.draw(ctx, x + size * 0.9, y); } });
                });
                gap(size * 0.3);
            } else if (b.table) tableStrips(b.table, width, size, strips, gap);
        });
        return strips;
    }

    function tableStrips(rows, width, size, strips, gap) {
        const small = size * 0.94, pad = size * 0.5, columns = Math.max(...rows.map(r => r.length)), inside = width - pad * 2 * columns;
        const wide = [], narrow = []; // how wide each column would like to be, and how wide it has to be
        for (let c = 0; c < columns; c++) {
            const cells = rows.map((r, i) => [String(r[c] ?? ''), !i]);
            wide[c] = Math.max(8, ...cells.map(([t, head]) => lay(t, 1e6, { size: small, bold: head }).w)) + 1;
            narrow[c] = Math.max(8, ...cells.flatMap(([t, head]) => wordsOf(t, head).map(w => Math.min(inside / 2, row(w, small, INK).w)))) + 1;
        }
        const sum = list => list.reduce((a, b) => a + b, 0), spare = inside - sum(narrow);
        const widths = sum(wide) <= inside ? wide.map(w => w * inside / sum(wide))
            : spare > 0 ? narrow.map((n, c) => n + spare * (wide[c] - n) / Math.max(1, sum(wide) - sum(narrow))) : narrow.map(n => n * inside / sum(narrow));
        gap(size * 0.35);
        rows.forEach((r, i) => {
            const cells = widths.map((w, c) => lay(r[c] ?? '', w, { size: small, bold: !i, colour: i ? INK : SOFT }));
            const base = Math.max(...cells.map(c => c.base)), h = Math.max(...cells.map(c => c.h + base - c.base)) + pad * 0.7; // words line up with the fractions next to them
            strips.push({
                h, stay: !i || rows.length < 9 && i < rows.length - 1, // a short table stays in one piece
                draw(ctx, x, y) {
                    if (!i) { ctx.fillStyle = TINT; ctx.fillRect(x, y, width, h); }
                    let at = x;
                    cells.forEach((cell, c) => { cell.draw(ctx, at + pad, y + pad * 0.35 + base - cell.base); at += widths[c] + pad * 2; });
                    ctx.fillStyle = LINE;
                    ctx.fillRect(x, y + h - 1, width, 1);
                }
            });
        });
        gap(size * 0.5);
    }

    // ---------- Pages ----------
    // Puts the strips one under the other, in columns: [[{ strip, x, y }], ...]
    function paginate(strips, columns, width, between, first) {
        const pages = [[]], end = PAGE.h - PAGE.bottom;
        let column = 0, y = first;
        const turn = () => {
            if (++column === columns) { column = 0; pages.push([]); }
            y = pages.length === 1 ? first : PAGE.top;
        };
        strips.forEach((strip, i) => {
            let need = strip.h; // a heading also needs room for what comes after it
            for (let k = i; strips[k]?.stay || strips[k]?.blank; k++) need += strips[k + 1]?.h || 0;
            if (y + Math.min(need, end - PAGE.top) > end && y > (pages.length === 1 ? first : PAGE.top)) turn();
            if (strip.blank && (y === first && pages.length === 1 || y === PAGE.top)) return; // no gap at the top
            pages[pages.length - 1].push({ strip, x: PAGE.side + column * (width + between), y });
            y += strip.h;
        });
        return { pages, used: column };
    }

    function layout(sheet) {
        const full = PAGE.w - PAGE.side * 2, between = 26;
        const title = lay(sheet.title, full, { size: 25, bold: true }), sub = lay(sheet.sub || '', full, { size: 12, colour: SOFT });
        const first = PAGE.top + title.h + sub.h + 12;
        const head = ctx => {
            title.draw(ctx, PAGE.side, PAGE.top - 6);
            sub.draw(ctx, PAGE.side, PAGE.top - 6 + title.h);
            ctx.fillStyle = MAIN;
            ctx.fillRect(PAGE.side, first - 10, full, 2);
        };
        const attempt = (size, columns) => {
            const width = (full - between * (columns - 1)) / columns;
            return { head, size, columns, ...paginate(stripsOf(sheet.blocks, width, size), columns, width, between, first) };
        };
        if (!sheet.fit) return attempt(13.5, 1);
        for (const size of [14, 13, 12.5, 12, 11.5, 11, 10.5]) {
            const sheetNow = attempt(size, 2);
            if (sheetNow.pages.length === 1) return sheetNow;
        }
        return attempt(12, 2); // too much for one page, so at least easy to read
    }

    // ---------- The PDF itself ----------
    // One picture on each page. The list at the end says where in the file every object starts
    function pdfOf(pictures, title) {
        const parts = [], starts = [], encode = new TextEncoder();
        let length = 0;
        const add = bit => { const bytes = typeof bit === 'string' ? encode.encode(bit) : bit; parts.push(bytes); length += bytes.length; };
        const object = (id, inside) => { starts[id] = length; add(`${id} 0 obj\n`); [].concat(inside).forEach(add); add('\nendobj\n'); };
        const hex = [...title].map(c => c.codePointAt(0)).flatMap(c => (c > 0xFFFF ? [0xD800 + (c - 0x10000 >> 10), 0xDC00 + (c - 0x10000 & 1023)] : [c])).map(c => c.toString(16).padStart(4, '0')).join('');
        add('%PDF-1.4\n');
        add(new Uint8Array([37, 226, 227, 207, 211, 10])); // says that there's more than plain text in here
        object(1, '<< /Type /Catalog /Pages 2 0 R >>');
        object(2, `<< /Type /Pages /Count ${pictures.length} /Kids [${pictures.map((_, i) => `${4 + i * 3} 0 R`).join(' ')}] >>`);
        object(3, `<< /Title <FEFF${hex}> /Producer (Procrastinote) >>`);
        pictures.forEach((p, i) => {
            const id = 4 + i * 3, draw = 'q 595.28 0 0 841.89 0 0 cm /P Do Q';
            object(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /P ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
            object(id + 1, `<< /Length ${draw.length} >>\nstream\n${draw}\nendstream`);
            object(id + 2, [`<< /Type /XObject /Subtype /Image /Width ${p.w} /Height ${p.h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${p.bytes.length} >>\nstream\n`, p.bytes, '\nendstream']);
        });
        const list = length;
        add(`xref\n0 ${starts.length}\n0000000000 65535 f \n${starts.slice(1).map(s => `${String(s).padStart(10, '0')} 00000 n \n`).join('')}`);
        add(`trailer\n<< /Size ${starts.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${list}\n%%EOF`);
        return new Blob(parts, { type: 'application/pdf' });
    }

    // onPage(page, of) is called before each page, so a long one can say how far it is
    async function make(sheet, onPage) {
        const { pages, head, size, columns } = layout(sheet), pictures = [];
        const canvas = document.createElement('canvas');
        canvas.width = PAGE.w * SHARP;
        canvas.height = PAGE.h * SHARP;
        const ctx = canvas.getContext('2d');
        for (let n = 0; n < pages.length; n++) {
            onPage?.(n + 1, pages.length);
            await new Promise(done => setTimeout(done)); // lets the page breathe
            ctx.setTransform(SHARP, 0, 0, SHARP, 0, 0);
            ctx.fillStyle = '#fff';
            ctx.fillRect(0, 0, PAGE.w, PAGE.h);
            if (!n) head(ctx);
            pages[n].forEach(({ strip, x, y }) => strip.draw(ctx, x, y));
            ctx.font = fontOf(10, false);
            ctx.fillStyle = SOFT;
            ctx.fillText(`Procrastinote · ${sheet.title}`, PAGE.side, PAGE.h - 22);
            const count = `${n + 1} of ${pages.length}`;
            ctx.fillText(count, PAGE.w - PAGE.side - ctx.measureText(count).width, PAGE.h - 22);
            const blob = await new Promise(done => canvas.toBlob(done, 'image/jpeg', 0.9));
            pictures.push({ w: canvas.width, h: canvas.height, bytes: new Uint8Array(await blob.arrayBuffer()) });
        }
        return { blob: pdfOf(pictures, sheet.title), pages: pages.length, size, columns };
    }

    async function download(sheet, onPage) {
        const made = await make(sheet, onPage), link = document.createElement('a');
        link.href = URL.createObjectURL(made.blob);
        link.download = `${sheet.name.replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim()}.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
        return made;
    }

    window.LearnSheet = { make, download };
})();
