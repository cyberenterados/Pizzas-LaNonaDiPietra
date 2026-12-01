const ProductPhotos = (() => {
    const maxBytes = 1_000_000;
    const formats = ['image/jpeg', 'image/png', 'image/webp'];
    const samplePhotos = new Map([
        ['Muzzarella', 'pizza-muestra.jpg'],
        ['Napolitana', 'pizza-muestra-tomate.jpg'],
        ['Muzzarella con Jamón y Morrones', 'pizza-muestra-especial.jpg']
    ]);
    let database;

    function open() {
        database ??= new Promise((resolve, reject) => {
            const request = indexedDB.open('italia_product_photos', 1);
            request.onupgradeneeded = () => request.result.createObjectStore('photos', { autoIncrement: true });
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        }).catch(error => {
            database = undefined;
            throw error;
        });
        return database;
    }

    async function access(mode, operation) {
        const db = await open();
        return new Promise((resolve, reject) => {
            const transaction = db.transaction('photos', mode);
            const request = operation(transaction.objectStore('photos'));
            transaction.oncomplete = () => resolve(request.result);
            transaction.onabort = () => reject(transaction.error);
        });
    }

    async function attach(image, blob) {
        if (!blob || !image.isConnected) return;
        const url = URL.createObjectURL(blob);
        try {
            image.src = url;
            await image.decode();
            image.hidden = false;
        } finally {
            URL.revokeObjectURL(url);
        }
    }

    async function store(file) {
        if (file.size > maxBytes) throw new Error('La foto supera el máximo de 1 MB.');
        if (!formats.includes(file.type)) throw new Error('Seleccioná una imagen JPG, PNG o WebP.');
        const url = URL.createObjectURL(file);
        try {
            const image = new Image();
            image.src = url;
            await image.decode();
        } catch {
            throw new Error('El archivo no se pudo abrir como imagen.');
        } finally {
            URL.revokeObjectURL(url);
        }
        return access('readwrite', photos => photos.add(file));
    }

    function remove(id) {
        if (Number.isSafeInteger(id)) {
            return access('readwrite', photos => photos.delete(id)).catch(console.warn);
        }
    }

    function markup(item) {
        if (Number.isSafeInteger(item.photoId)) {
            return `<img class="product-photo" data-photo="${item.photoId}" alt="" width="480" height="320" decoding="async" hidden>`;
        }
        const sample = samplePhoto(item);
        return sample ? `<figure class="sample-photo"><img class="product-photo" src="${sample}" alt="" width="480" height="320" loading="lazy" decoding="async"><figcaption>Foto ilustrativa</figcaption></figure>` : '';
    }

    function samplePhoto(item) {
        if (!item || item.hideSamplePhoto) return;
        const file = samplePhotos.get(item.name);
        return file && `assets/images/${file}`;
    }

    const observers = new WeakMap();

    function hydrate(root) {
        observers.get(root)?.disconnect();
        const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                load(entry.target.querySelector('[data-photo]'));
            }
        }, { rootMargin: '250px' }) : null;
        if (observer) observers.set(root, observer);

        function load(image) {
            access('readonly', photos => photos.get(Number(image.dataset.photo)))
                .then(blob => attach(image, blob)).catch(console.warn);
        }

        for (const image of root.querySelectorAll('[data-photo]')) {
            if (observer) observer.observe(image.parentElement);
            else load(image);
        }
    }

    function resetEditor(item) {
        const input = document.getElementById('productPhoto');
        const removal = document.getElementById('removeProductPhoto');
        const preview = document.getElementById('productPhotoPreview');
        const id = item?.photoId;
        const sample = samplePhoto(item);
        input.value = '';
        removal.checked = false;
        removal.parentElement.hidden = !id && !sample;
        preview.hidden = true;
        preview.removeAttribute('src');
        if (id) {
            access('readonly', photos => photos.get(id)).then(blob => {
                if (preview.dataset.currentPhoto === String(id)) return attach(preview, blob);
            }).catch(console.warn);
        } else if (sample) {
            preview.src = sample;
            preview.hidden = false;
        }
        preview.dataset.currentPhoto = id ?? '';
    }

    return { store, remove, markup, hydrate, resetEditor };
})();
