const modeLabels = { mostrador: 'Mostrador', delivery: 'Delivery', salon: 'Salón' };
const variantLabels = { p: 'Porción', c: 'Chica', g: 'Grande', u: 'Unidad' };
const money = new Intl.NumberFormat('es-AR');
const catalogData = JSON.parse(localStorage.getItem('italia_menu_crud')) || defaultCatalog;
const menu = document.getElementById('dynamicMenuContainer');
const categoryNav = document.getElementById('categoryNav');
const cartDrawer = document.getElementById('cartDrawer');
const preview = document.getElementById('orderPreview');
const floatingCart = document.querySelector('.floating-cart-bar');
const orderPhone = ''; // Cargar el número real en formato internacional para habilitar WhatsApp.
let activeMode = 'mostrador';
let cart = [];
let cartTrigger;

function changeOrderMode(mode, selected) {
    if (mode === activeMode) return;
    const available = cart.every(({ product, variant }) => product.prices[mode]?.[variant] > 0);
    if (!available) {
        alert('Hay productos que no están disponibles en esa modalidad. Revisá tu pedido antes de cambiar.');
        return;
    }

    activeMode = mode;
    document.querySelectorAll('.tab-btn').forEach(button => {
        button.classList.toggle('active', button === selected);
        button.setAttribute('aria-pressed', String(button === selected));
    });
    filterMobileMenu();
    updateCartUI();
}

function renderMobileMenu(filteredList = catalogData) {
    const products = filteredList.filter(item => item.status === 'active');
    const categories = [...new Set(products.map(item => item.category))];
    categoryNav.innerHTML = categories.map((category, index) =>
        `<button class="cat-chip ${index === 0 ? 'active' : ''}" type="button" data-category="${index}">${escapeText(category)}</button>`
    ).join('');

    menu.innerHTML = categories.map((category, index) => {
        const cards = products.filter(item => item.category === category).map(item => {
            const productIndex = catalogData.indexOf(item);
            const prices = item.prices[activeMode] || {};
            const variants = Object.entries(variantLabels).filter(([key]) => prices[key] > 0).map(([key, label]) =>
                `<button type="button" class="btn-add-variant" data-product="${productIndex}" data-variant="${key}" aria-label="Agregar ${escapeText(item.name)}, ${label}">
                    ${label}<strong class="variant-price">$${money.format(prices[key])} <span aria-hidden="true">+</span></strong>
                </button>`
            ).join('');

            return `<article class="product-mobile-card">
                ${ProductPhotos.markup(item)}
                <div>
                    <h4 class="p-name">${escapeText(item.name)}</h4>
                    ${item.desc ? `<p class="p-desc">${escapeText(item.desc)}</p>` : ''}
                </div>
                ${variants ? `<div class="variant-selector-grid">${variants}</div>` : '<p class="p-desc">Sin precio para esta modalidad.</p>'}
            </article>`;
        }).join('');

        return `<section id="cat-sec-${index}">
            <h3 class="category-block-title">${escapeText(category)}</h3>
            <div class="product-grid">${cards}</div>
        </section>`;
    }).join('') || '<p class="menu-empty">No encontramos productos para esta búsqueda.</p>';
    ProductPhotos.hydrate(menu);
}

categoryNav.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    categoryNav.querySelector('.active')?.classList.remove('active');
    button.classList.add('active');
    document.getElementById(`cat-sec-${button.dataset.category}`).scrollIntoView();
});

menu.addEventListener('click', event => {
    const button = event.target.closest('[data-product]');
    if (!button) return;
    const product = catalogData[Number(button.dataset.product)];
    const variant = button.dataset.variant;
    const existing = cart.find(item => item.product === product && item.variant === variant);
    if (existing) existing.qty++;
    else cart.push({ product, variant, qty: 1 });
    updateCartUI();
});

function unitPrice(item) {
    return Number(item.product.prices[activeMode][item.variant]);
}

function totalPrice() {
    return cart.reduce((sum, item) => sum + unitPrice(item) * item.qty, 0);
}

function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const total = `$${money.format(totalPrice())}`;
    document.getElementById('cart-badge').textContent = totalQty;
    document.getElementById('floatingCartCount').textContent = totalQty;
    document.getElementById('floatingCartTotal').textContent = total;
    document.getElementById('cartTotal').textContent = total;
    document.getElementById('cartMode').textContent = modeLabels[activeMode];
    document.getElementById('orderAction').disabled = !totalQty;
    floatingCart.hidden = !totalQty;
    preview.hidden = true;

    document.getElementById('cartItemsContainer').innerHTML = cart.map((item, index) => `
        <div class="cart-item-row">
            <div class="cart-item-info">
                <strong>${escapeText(item.product.name)} · ${variantLabels[item.variant]}</strong>
                <span>$${money.format(unitPrice(item))} c/u</span>
            </div>
            <div class="cart-item-controls">
                <button type="button" class="qty-btn" aria-label="Quitar una unidad" onclick="changeQty(${index}, -1)">−</button>
                <span>${item.qty}</span>
                <button type="button" class="qty-btn" aria-label="Agregar una unidad" onclick="changeQty(${index}, 1)">+</button>
            </div>
        </div>`
    ).join('') || '<p class="cart-empty">Todavía no agregaste productos.</p>';
}

function changeQty(index, delta) {
    cart[index].qty += delta;
    const removed = cart[index].qty <= 0;
    if (removed) cart.splice(index, 1);
    updateCartUI();
    const rows = cartDrawer.querySelectorAll('.cart-item-controls');
    const nextRow = rows[Math.min(index, rows.length - 1)];
    (nextRow?.querySelector(delta < 0 ? 'button:first-child' : 'button:last-child')
        || cartDrawer.querySelector('.btn-close-drawer')).focus();
}

function toggleCart(trigger) {
    if (cartDrawer.open) {
        cartDrawer.close();
        return;
    }
    cartTrigger = trigger;
    cartDrawer.showModal();
}

cartDrawer.addEventListener('close', () => {
    const target = cartTrigger?.hidden ? document.querySelector('.cart-trigger') : cartTrigger;
    target?.focus();
});

cartDrawer.addEventListener('click', event => {
    if (event.target !== cartDrawer) return;
    const rect = cartDrawer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top) cartDrawer.close();
});

function filterMobileMenu() {
    const query = document.getElementById('mobileSearch').value.trim().toLocaleLowerCase('es-AR');
    renderMobileMenu(catalogData.filter(item => [item.name, item.category].some(text => text.toLocaleLowerCase('es-AR').includes(query))));
}

function sendWhatsAppOrder() {
    if (!cart.length) return;
    const lines = cart.map(item => `${item.qty} × ${item.product.name} (${variantLabels[item.variant]}) · $${money.format(unitPrice(item) * item.qty)}`);
    const message = ['Pedido para La Nona di Pietra', `Modalidad: ${modeLabels[activeMode]}`, '', ...lines, '', `Total estimado: $${money.format(totalPrice())}`].join('\n');
    if (orderPhone) {
        window.open(`https://wa.me/${orderPhone}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    } else {
        preview.textContent = message;
        preview.hidden = false;
        preview.scrollIntoView({ block: 'nearest' });
    }
}

if (orderPhone) {
    document.getElementById('orderAction').textContent = 'Pedir por WhatsApp';
    document.getElementById('orderPreviewNote').hidden = true;
}
renderMobileMenu();
updateCartUI();

const studioPhone = '5491124926302'; // WhatsApp comercial de EfectoLocal en formato internacional, solo dígitos.
const studioMessage = 'Hola, EfectoLocal. Estuve viendo la web de la pizzería La Nona di Pietra y me gustaría que me asesoren para proyectar mi negocio en internet.';

if (/^[1-9][0-9]{7,14}$/.test(studioPhone)) {
    const studioContactUrl = 'https://wa.me/' + studioPhone + '?text=' + encodeURIComponent(studioMessage);
    for (const link of document.querySelectorAll('[data-studio-contact]')) {
        link.href = studioContactUrl;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.hidden = false;
    }
    document.getElementById('studioContactNote').hidden = true;
}
