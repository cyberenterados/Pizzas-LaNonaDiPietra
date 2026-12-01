const MenuPDF = (() => {
    const labels = { mostrador: 'Mostrador', delivery: 'Delivery', salon: 'Salón' };
    const sizes = { p: 'Porción', c: 'Chica', g: 'Grande', u: 'Unidad' };
    const money = new Intl.NumberFormat('es-AR');

    function groups(items, mode) {
        const categories = new Map();
        for (const item of items) {
            if (item.status !== 'active') continue;
            const options = Object.entries(sizes).filter(([key]) => Number(item.prices?.[mode]?.[key]) > 0)
                .map(([key, label]) => label + ' $' + money.format(item.prices[mode][key]));
            if (!options.length) continue;
            if (!categories.has(item.category)) categories.set(item.category, []);
            categories.get(item.category).push({ name: item.name, description: item.desc, prices: options.join('  ·  ') });
        }
        return categories;
    }

    function literal(text) {
        return String(text).normalize('NFC').replace(/[–—]/g, '-').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
            .replace(/[^\x20-\x7E\xA0-\xFF]|[()\\]|[\xA0-\xFF]/g, char => {
                const code = char === '•' ? 149 : char.charCodeAt(0);
                return code <= 255 ? '\\' + code.toString(8).padStart(3, '0') : '?';
            });
    }

    const pageWidth = 612;
    const pageHeight = 792;
    const fonts = { F1: 'Arial, sans-serif', F2: 'Times New Roman, serif' };
    const fontStyle = (size, font) => (font === 'F2' ? 'bold ' : '') + size + 'px ' + fonts[font];

    function layout(items, mode) {
        const pages = [];
        const cream = '0.965 0.914 0.839';
        const olive = '0.243 0.294 0.180';
        const red = '0.651 0.157 0.157';
        const gold = '0.788 0.651 0.353';
        const ink = '0.18 0.18 0.18';
        let page;
        let y;
        const box = (x, bottom, width, height, color) => page.push({ x, bottom, width, height, color });
        const text = (value, x, baseline, size, font, color) => page.push({ value, x, baseline, size, font, color });

        function startPage() {
            page = [];
            pages.push(page);
            box(0, 0, pageWidth, pageHeight, cream);
            box(24, 18, 564, 751, red);
            box(26, 20, 560, 747, gold);
            box(27, 21, 558, 745, cream);
            box(42, 672, 528, 1, gold);
            text('La Nona di Pietra', 42, 730, 28, 'F2', red);
            text('PIZZERÍA ITALIANA  ·  HORNO A LA PIEDRA', 42, 708, 10, 'F1', olive);
            text('Carta de ' + labels[mode] + '  ·  Precios en pesos argentinos', 42, 688, 10, 'F1', ink);
            text('Palermo  ·  Villa Ortúzar  ·  CABA', 42, 33, 9, 'F1', olive);
            text(String(pages.length), 550, 33, 9, 'F1', olive);
            y = 657;
        }

        function categoryHeader(category) {
            box(42, y - 8, 528, 25, olive);
            text(category, 52, y, 13, 'F2', '1 1 1');
            y -= 31;
        }

        const measure = document.createElement('canvas').getContext('2d');
        const wrap = (value, size, font) => {
            measure.font = fontStyle(size, font);
            return Promotions.lines(measure, value, 508);
        };
        startPage();
        const categories = groups(items, mode);
        if (!categories.size) text('No hay productos disponibles para esta modalidad.', 42, y, 12, 'F1', ink);
        for (const [category, products] of categories) {
            if (y < 115) startPage();
            categoryHeader(category);
            for (const product of products) {
                const rows = [
                    ...wrap(product.name, 13, 'F2').map(line => [line, 13, 'F2', ink, 15]),
                    ...wrap(product.description, 10, 'F1').map(line => [line, 10, 'F1', ink, 13]),
                    ...wrap(product.prices, 10, 'F1').map(line => [line, 10, 'F1', red, 13])
                ];
                const height = rows.reduce((sum, row) => sum + row[4], 9);
                if (y - height < 54 && y < 626) {
                    startPage();
                    categoryHeader(category + ' (continuación)');
                }
                for (const [line, size, font, color, advance] of rows) {
                    if (y < 54) {
                        startPage();
                        categoryHeader(category + ' (continuación)');
                    }
                    text(line, 52, y, size, font, color);
                    y -= advance;
                }
                box(52, y + 2, 508, .45, gold);
                y -= 9;
            }
            y -= 9;
        }

        return pages;
    }

    function preview(root, items, mode) {
        const pages = layout(items, mode);
        root.replaceChildren(...pages.map((commands, index) => {
            const canvas = document.createElement('canvas');
            canvas.className = 'letter-sheet';
            canvas.width = pageWidth * 2;
            canvas.height = pageHeight * 2;
            canvas.setAttribute('role', 'img');
            canvas.setAttribute('aria-label', 'Carta de ' + labels[mode] + ', página ' + (index + 1) + ' de ' + pages.length);
            const ctx = canvas.getContext('2d');
            ctx.scale(2, 2);
            for (const command of commands) {
                const { value, x, baseline, size, font, color, bottom, width, height } = command;
                ctx.fillStyle = 'rgb(' + color.split(' ').map(channel => Number(channel) * 255).join(' ') + ')';
                if (value === undefined) {
                    ctx.fillRect(x, pageHeight - bottom - height, width, height);
                } else {
                    ctx.font = fontStyle(size, font);
                    ctx.fillText(value, x, pageHeight - baseline);
                }
            }
            return canvas;
        }));
        return pages.length;
    }

    function build(items, mode) {
        const pages = layout(items, mode);
        const objects = [
            '<< /Type /Catalog /Pages 2 0 R >>',
            '<< /Type /Pages /Count ' + pages.length + ' /Kids [' + pages.map((_, i) => (5 + i * 2) + ' 0 R').join(' ') + '] >>',
            '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
            '<< /Type /Font /Subtype /Type1 /BaseFont /Times-Bold /Encoding /WinAnsiEncoding >>'
        ];
        for (const [index, commands] of pages.entries()) {
            const stream = commands.map(({ value, x, baseline, size, font, color, bottom, width, height }) => {
                if (value === undefined) return color + ' rg ' + [x, bottom, width, height].join(' ') + ' re f';
                return 'BT /' + font + ' ' + size + ' Tf ' + color + ' rg ' + x + ' ' + baseline + ' Td (' + literal(value) + ') Tj ET';
            }).join('\n') + '\n';
            objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ' + (6 + index * 2) + ' 0 R >>');
            objects.push('<< /Length ' + stream.length + ' >>\nstream\n' + stream + 'endstream');
        }
        const parts = ['%PDF-1.4\n'];
        let offset = parts[0].length;
        const offsets = ['0000000000 65535 f \n'];
        for (const [index, object] of objects.entries()) {
            offsets.push(String(offset).padStart(10, '0') + ' 00000 n \n');
            const part = (index + 1) + ' 0 obj\n' + object + '\nendobj\n';
            parts.push(part);
            offset += part.length;
        }
        parts.push('xref\n0 ' + offsets.length + '\n' + offsets.join('') + 'trailer\n<< /Size ' + offsets.length + ' /Root 1 0 R >>\nstartxref\n' + offset + '\n%%EOF\n');
        return new Blob(parts, { type: 'application/pdf' });
    }

    function download(items, mode) {
        Promotions.download(build(items, mode), 'Carta-La-Nona-' + mode + '.pdf');
    }
    return { preview, build, download };
})();

function generateFlyerPDF(mode = 'mostrador') {
    const menu = JSON.parse(localStorage.getItem('italia_menu_crud')) ||
        (typeof menuList !== 'undefined' ? menuList : typeof defaultCatalog !== 'undefined' ? defaultCatalog : []);
    MenuPDF.download(menu, mode);
}

