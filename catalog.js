const defaultCatalog = [
    // Pizzas Clásicas
    { name: "Muzzarella", category: "Pizzas Clásicas", status: "active", desc: "Salsa de tomate, muzzarella y aceitunas.", prices: { mostrador: { p: 3200, c: 23000, g: 24000 }, delivery: { p: 3600, c: 25000, g: 27000 }, salon: { p: 3600, c: 25000, g: 27000 } } },
    { name: "Muzzarella con Jamón y Morrones", category: "Pizzas Clásicas", status: "active", desc: "Salsa de tomate, muzzarella, jamón cocido y morrones asados.", prices: { mostrador: { p: 4500, c: 27000, g: 34000 }, delivery: { p: 5000, c: 30000, g: 38000 }, salon: { p: 5000, c: 30000, g: 38000 } } },
    { name: "Fugazza", category: "Pizzas Clásicas", status: "active", desc: "Abundante cebolla y aceite de oliva.", prices: { mostrador: { p: 2500, c: 12000, g: 16000 }, delivery: { p: 2800, c: 13000, g: 18000 }, salon: { p: 2800, c: 13000, g: 18000 } } },
    { name: "Fugarella", category: "Pizzas Clásicas", status: "active", desc: "Cebolla y queso muzzarella.", prices: { mostrador: { p: 3600, c: 23000, g: 28000 }, delivery: { p: 4000, c: 26000, g: 31000 }, salon: { p: 4000, c: 26000, g: 31000 } } },
    { name: "Anchoas", category: "Pizzas Clásicas", status: "active", desc: "Salsa de tomate, anchoas de calidad y aceitunas.", prices: { mostrador: { p: 3200, c: 20000, g: 25000 }, delivery: { p: 3600, c: 22000, g: 28000 }, salon: { p: 3600, c: 22000, g: 28000 } } },
    { name: "Verdura y Salsa Blanca", category: "Pizzas Clásicas", status: "active", desc: "Espinaca/acelga con salsa blanca gratinada.", prices: { mostrador: { p: 4300, c: 23000, g: 32000 }, delivery: { p: 4800, c: 26000, g: 35000 }, salon: { p: 4800, c: 26000, g: 35000 } } },
    { name: "Napolitana", category: "Pizzas Clásicas", status: "active", desc: "Salsa de tomate, muzzarella, rodajas de tomate fresco, ajo y perejil.", prices: { mostrador: { p: 4500, c: 27000, g: 32000 }, delivery: { p: 5000, c: 30000, g: 36000 }, salon: { p: 5000, c: 30000, g: 36000 } } },
    { name: "Fugazzeta con Jamón", category: "Pizzas Clásicas", status: "active", desc: "Rellena de queso cremoso y jamón cocido, cubierta con cebolla.", prices: { mostrador: { p: 5800, c: 32000, g: 41000 }, delivery: { p: 6400, c: 36000, g: 46000 }, salon: { p: 6400, c: 36000, g: 46000 } } },
    { name: "Fainá", category: "Pizzas Clásicas", status: "active", desc: "Tradicional porción de fainá a la piedra.", prices: { mostrador: { p: 1600 }, delivery: { p: 1800 }, salon: { p: 1800 } } },
    { name: "Fainá con Jamón y Queso", category: "Pizzas Clásicas", status: "active", desc: "Fainá cubierta con abundante jamón y muzzarella.", prices: { mostrador: { p: 4800 }, delivery: { p: 5300 }, salon: { p: 5300 } } },
    { name: "Fainá con Longaniza y Queso", category: "Pizzas Clásicas", status: "active", desc: "Fainá con longaniza artesanal y muzzarella.", prices: { mostrador: { p: 4800 }, delivery: { p: 5300 }, salon: { p: 5300 } } },
    { name: "Pan de Pizza", category: "Pizzas Clásicas", status: "active", desc: "Porción de saboroso pan horneado al piso de piedra.", prices: { mostrador: { p: 1600 }, delivery: { p: 1550 }, salon: { p: 1550 } } },
    
    // Pizzas Especiales
    { name: "Bruschetta", category: "Pizzas Especiales", status: "active", desc: "Tomate en cubos, provolone en hebras, albahaca, ajo y aceite de oliva.", prices: { mostrador: { c: 19500, g: 26000 }, delivery: { c: 24000, g: 29000 }, salon: { c: 24000, g: 29000 } } },
    { name: "Calabresa", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella, longaniza, ají molido y aceitunas negras.", prices: { mostrador: { c: 21500, g: 29000 }, delivery: { c: 26000, g: 32000 }, salon: { c: 26000, g: 32000 } } },
    { name: "Cancha", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate especial, ajo picado y aceite de oliva.", prices: { mostrador: { c: 11500, g: 14000 }, delivery: { c: 13000, g: 15500 }, salon: { c: 13000, g: 15500 } } },
    { name: "Cuatro Quesos", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella, roquefort, sardo, provolone y aceitunas negras.", prices: { mostrador: { c: 20500, g: 29000 }, delivery: { c: 25000, g: 32000 }, salon: { c: 25000, g: 32000 } } },
    { name: "Fugazza al Gratín", category: "Pizzas Especiales", status: "active", desc: "Abundante cebolla y queso provolone rallado y gratinado.", prices: { mostrador: { c: 12500, g: 23000 }, delivery: { c: 15000, g: 25000 }, salon: { c: 15000, g: 25000 } } },
    { name: "Fugazzeta con Queso", category: "Pizzas Especiales", status: "active", desc: "Rellena de generoso queso cremoso y cebolla gratinada.", prices: { mostrador: { c: 23000, g: 29000 }, delivery: { c: 26000, g: 32000 }, salon: { c: 26000, g: 32000 } } },
    { name: "La Continental / La Piedra", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella, jamón, morrones, palmitos, huevo duro y aceitunas verdes.", prices: { mostrador: { c: 26000, g: 36000 }, delivery: { c: 32000, g: 40000 }, salon: { c: 32000, g: 40000 } } },
    { name: "Margarita", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella y frescas hojas de albahaca.", prices: { mostrador: { c: 20500, g: 25000 }, delivery: { c: 25000, g: 28000 }, salon: { c: 25000, g: 28000 } } },
    { name: "Palmitos", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella, palmitos y suave salsa golf.", prices: { mostrador: { c: 24500, g: 32000 }, delivery: { c: 30000, g: 36000 }, salon: { c: 30000, g: 36000 } } },
    { name: "Primavera", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella, tomate en rodajas, huevo duro y aceitunas verdes.", prices: { mostrador: { c: 22500, g: 33000 }, delivery: { c: 28000, g: 37000 }, salon: { c: 28000, g: 37000 } } },
    { name: "Provolone", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella y queso provolone gratinado.", prices: { mostrador: { c: 20500, g: 29000 }, delivery: { c: 26000, g: 32000 }, salon: { c: 26000, g: 32000 } } },
    { name: "Roquefort", category: "Pizzas Especiales", status: "active", desc: "Salsa de tomate, muzzarella y queso azul roquefort.", prices: { mostrador: { c: 20500, g: 29000 }, delivery: { c: 26000, g: 32000 }, salon: { c: 26000, g: 32000 } } },

    // Calzones
    { name: "Calzone Tradicional", category: "Calzones", status: "active", desc: "Relleno con queso cremoso, rodajas de tomate fresco y jamón cocido.", prices: { mostrador: { p: 27000 }, delivery: { p: 30000 }, salon: { p: 30000 } } },
    { name: "Calzone Calabrés", category: "Calzones", status: "active", desc: "Relleno con queso cremoso, rodajas de tomate y longaniza.", prices: { mostrador: { p: 27000 }, delivery: { p: 30000 }, salon: { p: 30000 } } },

    // Empanadas y Tartas
    { name: "Empanada Clásica", category: "Empanadas y Tartas", status: "active", desc: "Carne, Pollo, Jamón y Queso, Queso y Cebolla.", prices: { mostrador: { p: 3200 }, delivery: { p: 3600 }, salon: { p: 3600 } } },
    { name: "Empanada Doble de Verdura", category: "Empanadas y Tartas", status: "active", desc: "Verdura fresca, queso cremoso y huevo duro.", prices: { mostrador: { p: 4700 }, delivery: { p: 5200 }, salon: { p: 5200 } } },
    { name: "Porción Tarta Jamón, Queso y Tomate", category: "Empanadas y Tartas", status: "active", desc: "Masa hojaldrada rellena de queso fundido, jamón y tomate.", prices: { mostrador: { p: 4700 }, delivery: { p: 5200 }, salon: { p: 5200 } } },

    // Pastas Artesanales
    { name: "Tallarines al Huevo", category: "Pastas Artesanales", status: "active", desc: "Pastas frescas elaboradas en el día.", prices: { mostrador: { p: 11700 }, delivery: { p: 13000 }, salon: { p: 13000 } } },
    { name: "Ñoquis de Papa / Tricolor", category: "Pastas Artesanales", status: "active", desc: "Suaves ñoquis artesanales de papa.", prices: { mostrador: { p: 12200 }, delivery: { p: 13600 }, salon: { p: 13600 } } },
    { name: "Ravioles de Pollo y Verdura", category: "Pastas Artesanales", status: "active", desc: "Abundante relleno de pollo y verduras de estación.", prices: { mostrador: { p: 13400 }, delivery: { p: 14900 }, salon: { p: 14900 } } },
    { name: "Ravioles de Ricota", category: "Pastas Artesanales", status: "active", desc: "Rellenos de ricota fresca de primera calidad.", prices: { mostrador: { p: 13400 }, delivery: { p: 14900 }, salon: { p: 14900 } } },
    { name: "Canelones de Pollo, Verdura y Jamón", category: "Pastas Artesanales", status: "active", desc: "Rellenos generosos bañados en salsa.", prices: { mostrador: { p: 14900 }, delivery: { p: 16600 }, salon: { p: 16600 } } },
    { name: "Crepe de Verdura (Sin T.A.C.C.)", category: "Pastas Artesanales", status: "active", desc: "Con salsa blanca apta para celíacos.", prices: { mostrador: { p: 22000 }, delivery: { p: 24400 }, salon: { p: 24400 } } },
    
    // Minutas y Carnes
    { name: "Milanesa de Ternera", category: "Minutas y Carnes", status: "active", desc: "Acompañada de pan de pizza y salsa tradicional.", prices: { mostrador: { p: 19200 }, delivery: { p: 21300 }, salon: { p: 21300 } } },
    { name: "Milanesa Napolitana de Ternera", category: "Minutas y Carnes", status: "active", desc: "Con muzzarella, salsa de tomate y jamón.", prices: { mostrador: { p: 23000 }, delivery: { p: 25500 }, salon: { p: 25500 } } },
    { name: "Promo Pastel de Papas", category: "Minutas y Carnes", status: "active", desc: "Receta casera de carne picada y puré gratinado.", prices: { mostrador: { p: 14000 }, delivery: { p: 14000 }, salon: { p: 14000 } } },

    // Promociones & Combos
    { name: "Menú Muzza", category: "Promociones & Combos", status: "active", desc: "2 porciones de Muzzarella + 1 Gaseosa 350ml o Aquarius 500ml.", prices: { mostrador: { p: 9000 }, delivery: { p: 10000 }, salon: { p: 10000 } } },
    { name: "Menú Empanadas", category: "Promociones & Combos", status: "active", desc: "2 empanadas a elección + 1 Gaseosa 350ml o Aquarius 500ml.", prices: { mostrador: { p: 8700 }, delivery: { p: 9700 }, salon: { p: 9700 } } },
    { name: "Pizza Grande Muzza + 2 Bebidas", category: "Promociones & Combos", status: "active", desc: "Pizza Grande Muzzarella + 2 Gaseosas 350ml / Aquarius 500ml.", prices: { mostrador: { p: 28500 }, delivery: { p: 31500 }, salon: { p: 31500 } } },

    // Postres & Dulces
    { name: "Flan de Huevo Casero", category: "Postres & Dulces", status: "active", desc: "Receta tradicional.", prices: { mostrador: { p: 6200 }, delivery: { p: 6900 }, salon: { p: 6900 } } },
    { name: "Mousse de Chocolate", category: "Postres & Dulces", status: "active", desc: "Textura cremosa e intensa.", prices: { mostrador: { p: 6500 }, delivery: { p: 7200 }, salon: { p: 7200 } } },
    { name: "Chocotorta / Tiramisú / Lemon Pie", category: "Postres & Dulces", status: "active", desc: "Porción de pastelería artesanal.", prices: { mostrador: { p: 6100 }, delivery: { p: 6800 }, salon: { p: 6800 } } },

    // Bebidas
    { name: "Gaseosa 500ml / 350ml", category: "Bebidas", status: "active", desc: "Coca-Cola, Coca Zero, Fanta, Sprite.", prices: { mostrador: { p: 3800 }, delivery: { p: 4200 }, salon: { p: 4200 } } },
    { name: "Gaseosa 1.75 Litros", category: "Bebidas", status: "active", desc: "Línea Coca-Cola botellón.", prices: { mostrador: { p: 6050 }, delivery: { p: 6700 }, salon: { p: 6700 } } },
    { name: "Cerveza Imperial Lata 473cc", category: "Bebidas", status: "active", desc: "Rubia o Negra.", prices: { mostrador: { p: 6500 }, delivery: { p: 7200 }, salon: { p: 8100 } } }
];

function escapeText(value) {
    return String(value ?? '').replace(/[&<>"']/g, character => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[character]);
}
