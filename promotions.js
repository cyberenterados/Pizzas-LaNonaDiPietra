const Promotions = (() => {
    const key = 'nona_promotions_v1';
    const images = ['pizza-muestra.jpg', 'pizza-muestra-tomate.jpg', 'pizza-muestra-especial.jpg'];
    const fields = ['title', 'pizza', 'pizzaSize', 'drink', 'drinkSize', 'message'];
    const defaults = [
        { title: 'Combo de la nona', pizza: 'Muzzarella', pizzaSize: 'Grande', drink: 'Gaseosa a elección', drinkSize: '1,5 L', price: 25900, message: 'Precios de muestra', image: 0, active: true },
        { title: 'Noche siciliana', pizza: 'Napolitana', pizzaSize: 'Grande', drink: 'Limonada', drinkSize: '500 ml', price: 28900, message: 'Precios de muestra', image: 1, active: true },
        { title: 'Pizza entre amigos', pizza: 'Jamón y morrones', pizzaSize: 'Grande', drink: 'Gaseosa a elección', drinkSize: '2 L', price: 32900, message: 'Precios de muestra', image: 2, active: true }
    ];
    const money = new Intl.NumberFormat('es-AR');
    const source = index => 'assets/images/' + (images[index] || images[0]);

    function read() {
        try {
            const saved = JSON.parse(localStorage.getItem(key));
            return defaults.map((item, index) => ({ ...item, ...saved?.[index] }));
        } catch {
            return defaults.map(item => ({ ...item }));
        }
    }

    const price = item => Number(item.price) > 0 ? '$' + money.format(item.price) : '';
    const detail = (name, size) => [name, size].filter(Boolean).join(' · ');

    function renderPublic() {
        const root = document.getElementById('publicPromotions');
        if (!root) return;
        const cards = root.querySelector('.promo-grid');
        cards.replaceChildren();
        for (const item of read().filter(promotion => promotion.active)) {
            const card = document.createElement('article');
            card.className = 'promo-card';
            card.innerHTML = '<img alt="" width="525" height="350" loading="lazy"><div class="promo-copy"><h3></h3><p class="promo-pizza"></p><p class="promo-drink"></p><strong></strong><p class="promo-message"></p></div>';
            card.querySelector('img').src = source(item.image);
            card.querySelector('h3').textContent = item.title;
            card.querySelector('.promo-pizza').textContent = detail(item.pizza, item.pizzaSize);
            card.querySelector('.promo-drink').textContent = detail(item.drink, item.drinkSize);
            const priceTag = card.querySelector('strong');
            priceTag.textContent = price(item);
            priceTag.hidden = !priceTag.textContent;
            card.querySelector('.promo-message').textContent = item.message;
            cards.append(card);
        }
        root.hidden = !cards.children.length;
    }

    const imageCache = new Map();
    function loadImage(path) {
        if (!imageCache.has(path)) {
            const image = new Image();
            image.src = path;
            imageCache.set(path, image.decode().then(() => image).catch(() => null));
        }
        return imageCache.get(path);
    }

    function cover(ctx, image, x, y, w, h) {
        const scale = Math.max(w / image.width, h / image.height);
        const sw = w / scale;
        const sh = h / scale;
        ctx.drawImage(image, (image.width - sw) / 2, (image.height - sh) / 2, sw, sh, x, y, w, h);
    }

    function lines(ctx, text, width) {
        const result = [];
        for (const word of String(text || '').trim().split(/\s+/).filter(Boolean)) {
            const last = result.at(-1);
            if (last && ctx.measureText(last + ' ' + word).width <= width) result[result.length - 1] += ' ' + word;
            else if (ctx.measureText(word).width <= width) result.push(word);
            else {
                let part = '';
                for (const char of word) {
                    if (ctx.measureText(part + char).width > width) {
                        result.push(part);
                        part = '';
                    }
                    part += char;
                }
                if (part) result.push(part);
            }
        }
        return result;
    }

    function block(ctx, text, y, size, family, color, maxLines, width = 800) {
        ctx.fillStyle = color;
        let wrapped;
        do {
            ctx.font = 'bold ' + size + 'px ' + family;
            wrapped = lines(ctx, text, width);
            if (wrapped.length <= maxLines || size <= 20) break;
            size -= 2;
        } while (true);
        wrapped.forEach((line, index) => ctx.fillText(line, 500, y + index * size * 1.08, width));
    }

    async function draw(canvas, item, width) {
        const [photo, tile] = await Promise.all([loadImage(source(item.image)), loadImage('assets/images/ceramica-siciliana.jpg')]);
        canvas.width = width;
        canvas.height = Math.round(width * 22 / 17);
        const ctx = canvas.getContext('2d');
        ctx.scale(width / 1000, width / 1000);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillStyle = '#F6E9D6';
        ctx.fillRect(0, 0, 1000, 1295);
        if (tile) {
            for (let i = 0; i < 1000; i += 50) {
                ctx.drawImage(tile, i, 0, 50, 50);
                ctx.drawImage(tile, i, 1245, 50, 50);
            }
        }
        ctx.strokeStyle = '#A62828';
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 61, 956, 1172);
        ctx.strokeStyle = '#C9A65A';
        ctx.lineWidth = 2;
        ctx.strokeRect(32, 70, 936, 1155);
        block(ctx, 'La Nona di Pietra', 85, 50, 'Georgia', '#A62828', 1);
        block(ctx, 'PIZZERÍA ITALIANA  ·  HORNO A LA PIEDRA', 150, 23, 'Arial', '#3E4B2E', 1);
        ctx.fillStyle = '#C9A65A';
        ctx.fillRect(407, 194, 186, 3);
        block(ctx, item.title, 219, 73, 'Georgia', '#3E4B2E', 2);
        ctx.fillStyle = '#C9A65A';
        ctx.fillRect(54, 380, 892, 467);
        if (photo) cover(ctx, photo, 60, 386, 880, 455);
        block(ctx, detail(item.pizza, item.pizzaSize), 872, 34, 'Georgia', '#2E2E2E', 2);
        block(ctx, detail(item.drink, item.drinkSize), 946, 30, 'Arial', '#3E4B2E', 2);
        if (price(item)) {
            ctx.fillStyle = '#A62828';
            ctx.beginPath();
            ctx.roundRect(310, 1017, 380, 92, 28);
            ctx.fill();
            ctx.strokeStyle = '#C9A65A';
            ctx.lineWidth = 4;
            ctx.stroke();
            block(ctx, price(item), 1034, 55, 'Georgia', '#FFF8EE', 1, 360);
        }
        block(ctx, item.message, 1123, 28, 'Arial', '#2E2E2E', 2);
        block(ctx, 'PALERMO  ·  VILLA ORTÚZAR  ·  CABA', 1200, 22, 'Arial', '#3E4B2E', 1);
    }

    function download(blob, filename) {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    }

    async function printDensity(blob, format) {
        const bytes = new Uint8Array(await blob.arrayBuffer());
        if (format === 'jpg') {
            // Replace the standard JFIF density or insert a JFIF header after SOI.
            const jfif = bytes[2] === 255 && bytes[3] === 224 &&
                String.fromCharCode(...bytes.slice(6, 11)) === 'JFIF\0';
            if (jfif) {
                bytes.set([1, 1, 44, 1, 44], 13);
                return new Blob([bytes], { type: blob.type });
            }
            const header = Uint8Array.of(255, 224, 0, 16, 74, 70, 73, 70, 0, 1, 1, 1, 1, 44, 1, 44, 0, 0);
            return new Blob([bytes.slice(0, 2), header, bytes.slice(2)], { type: blob.type });
        }
        const chunk = new Uint8Array(21);
        const view = new DataView(chunk.buffer);
        view.setUint32(0, 9);
        chunk.set([112, 72, 89, 115], 4); // pHYs
        view.setUint32(8, 11811);
        view.setUint32(12, 11811);
        chunk[16] = 1;
        let crc = 0xffffffff;
        for (const byte of chunk.subarray(4, 17)) {
            crc ^= byte;
            for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
        }
        view.setUint32(17, (crc ^ 0xffffffff) >>> 0);
        const parts = [bytes.slice(0, 33), chunk];
        const sourceView = new DataView(bytes.buffer);
        for (let i = 33; i + 12 <= bytes.length;) {
            const end = i + 12 + sourceView.getUint32(i);
            if (String.fromCharCode(...bytes.subarray(i + 4, i + 8)) !== 'pHYs') parts.push(bytes.subarray(i, end));
            i = end;
        }
        return new Blob(parts, { type: blob.type });
    }

    function initEditor(form) {
        const select = document.getElementById('promoSlot');
        const status = document.getElementById('promoStatus');
        const preview = document.getElementById('promoPreview');
        const published = read();
        const drafts = published.map(item => ({ ...item }));
        let storageSnapshot = localStorage.getItem(key);
        let slot = 0;
        let drawing = 0;

        function values() {
            const item = {};
            for (const field of fields) item[field] = form.elements[field].value.trim();
            item.price = form.elements.price.valueAsNumber || 0;
            item.image = Number(form.elements.image.value);
            item.active = form.elements.active.checked;
            return item;
        }

        async function refreshPreview() {
            const revision = ++drawing;
            const canvas = document.createElement('canvas');
            await draw(canvas, drafts[slot], 425);
            if (revision !== drawing) return;
            preview.width = canvas.width;
            preview.height = canvas.height;
            preview.getContext('2d').drawImage(canvas, 0, 0);
        }

        function refreshSlotLabels() {
            published.forEach((item, index) => {
                select.options[index].textContent = (index + 1) + ' · ' + item.title + (item.active ? '' : ' (oculta)');
            });
        }

        function openSlot() {
            const item = drafts[slot];
            for (const field of [...fields, 'price', 'image']) form.elements[field].value = item[field];
            form.elements.active.checked = item.active;
            status.textContent = JSON.stringify(item) === JSON.stringify(published[slot]) ? '' : 'Cambios sin guardar.';
            refreshPreview();
        }

        form.addEventListener('input', event => {
            if (!fields.includes(event.target.name) && !['price', 'image', 'active'].includes(event.target.name)) return;
            drafts[slot] = values();
            status.textContent = 'Cambios sin guardar.';
            refreshPreview();
        });
        select.addEventListener('change', () => {
            slot = Number(select.value);
            openSlot();
        });
        form.addEventListener('submit', event => {
            event.preventDefault();
            const item = values();
            if (!item.title) {
                status.textContent = 'Escribí un título antes de guardar.';
                return;
            }
            if (localStorage.getItem(key) !== storageSnapshot) {
                status.textContent = 'Otra pestaña cambió las promos. Recargá antes de guardar.';
                return;
            }
            try {
                const next = published.map((entry, index) => index === slot ? item : entry);
                const serialized = JSON.stringify(next);
                localStorage.setItem(key, serialized);
                storageSnapshot = serialized;
                drafts[slot] = published[slot] = item;
                refreshSlotLabels();
                status.textContent = item.active ? 'Promoción guardada y visible en el menú.' : 'Promoción guardada y oculta en el menú.';
            } catch {
                status.textContent = 'No se pudo guardar la promoción en este navegador.';
            }
        });
        document.getElementById('exportPromotion').addEventListener('click', async event => {
            if (!form.reportValidity()) return;
            const button = event.currentTarget;
            const { format, pageSize } = form.elements;
            const selectedFormat = format.value;
            const selectedSize = pageSize.value;
            const number = slot + 1;
            button.disabled = true;
            try {
                const canvas = document.createElement('canvas');
                await draw(canvas, values(), selectedSize === 'carta' ? 2550 : 1275);
                const blob = await new Promise(resolve => canvas.toBlob(resolve, selectedFormat === 'png' ? 'image/png' : 'image/jpeg', .93));
                if (!blob) throw new Error('No se pudo generar la imagen.');
                download(await printDensity(blob, selectedFormat), 'La-Nona-Promo-' + number + '-' + selectedSize + '.' + selectedFormat);
                status.textContent = 'Banner listo para descargar.';
            } catch {
                status.textContent = 'No se pudo preparar la imagen. Intentá de nuevo.';
            } finally {
                button.disabled = false;
            }
        });
        refreshSlotLabels();
        openSlot();
    }

    renderPublic();
    window.addEventListener('storage', event => { if (event.key === key) renderPublic(); });
    return { initEditor, lines, download };
})();
