# La Nona di Pietra · Prompt maestro de identidad digital

Actuá como director creativo, diseñador UI/UX y desarrollador frontend de una pizzería de estilo siciliano con horno a la piedra en Palermo y Villa Ortúzar, CABA. Aplicá esta identidad al proyecto existente mediante cambios incrementales. Reutilizá estas pautas para futuras secciones, pedidos, aplicaciones y campañas.

## Implementación

1. Inspeccioná las entradas, los estilos y los datos. El menú QR parte de `index.html`, `style.css` y `script.js`. Identificá también qué páginas de carta y administración se usan.
2. Aplicá la identidad primero al menú público. Reutilizá el HTML, CSS y JavaScript. Preservá rutas, categorías, búsqueda, carrito, mostrador, delivery, salón y flujos de administración. Conservá la clave y el formato de los datos de `localStorage`.
3. Diseñá para móvil. Priorizá nombres y precios legibles, una acción principal por pantalla, foco visible y controles táctiles cómodos. Usá «Tradición siciliana en Buenos Aires» como frase de marca y «Los secretos de la nona en cada pizza» para campañas.
4. Tratá «La Nona di Pietra» como nombre propuesto. Aplicalo en una vista preliminar identificada o cuando esté aprobado para uso público. Conservá la grafía «Nona». Verificá platos, precios, promociones, horarios y contactos con los datos del negocio.

## Tokens

Centralizá los valores en los tokens existentes o en `:root`. Dejá que el crema predomine. Usá pomodoro para acciones principales, oliva para secciones, carbón para lectura y dorado para ornamentos. Aplicá el azul y el amarillo en la guarda cerámica. Reservá las texturas para zonas de bajo contenido.

```css
:root {
  --color-terracotta: #B5523B;
  --color-olive: #3E4B2E;
  --color-cream: #F6E9D6;
  --color-pomodoro: #A62828;
  --color-charcoal: #2E2E2E;
  --color-gold: #C9A65A;
  --color-paper: #FFF8EE;
  --color-wood: #65432E;
  --color-ceramic-blue: #24578C;
  --color-lemon: #E4B83F;

  --color-primary: var(--color-pomodoro);
  --color-secondary: var(--color-olive);
  --color-background: var(--color-cream);
  --color-surface: var(--color-paper);
  --color-text: var(--color-charcoal);
  --color-accent: var(--color-gold);
  --color-border: #D8C5A7;

  --font-display: "Playfair Display", Georgia, serif;
  --font-body: "Montserrat", Arial, sans-serif;
  --font-editorial: "Cormorant Garamond", Georgia, serif;

  --radius-small: 4px;
  --radius-medium: 8px;
  --radius-large: 12px;
  --shadow-soft: 0 4px 16px rgba(46, 46, 46, 0.08);
  --shadow-card: 0 8px 24px rgba(46, 46, 46, 0.12);
  --transition: 250ms ease;
}
```

Usá Playfair Display para títulos, Montserrat para interfaz y precios, y Cormorant Garamond para detalles editoriales.

## Referencias en img-Pizzas/

| Archivo | Aplicación |
|---|---|
| Diseño-Identidad.png | Sistema visual, logo, sello y packaging |
| frente-Local.png | Ambientación y materiales |
| Promocion.png | Campañas, fotografía comercial y acción |
| Diseño-Menu.png | Categorías y jerarquía de la carta |
| Publicidad y redes.png | Banners, historias y publicaciones |

La nona frente al horno y la guarda de cerámica son los motivos principales. Las ofertas, precios y productos de los bocetos son ilustrativos. Mantené los contenidos del sitio como texto editable.

## Recursos

Adaptá esta estructura a las rutas actuales e incorporá los recursos a medida que se necesiten. Reutilizá los originales disponibles. Si falta el logo final, usá una composición tipográfica provisional.

```text
assets/
  brand/
    logo-horizontal.svg
    logo-vertical.svg
    logo-monochrome.svg
    isotipo.svg
    favicon.ico
  images/
    hero-pizza.webp
    horno-piedra.webp
    nuestra-historia.webp
    productos/
    sucursales/
  textures/
    papel-artesanal.webp
    ceramica-siciliana.svg
    piedra-natural.webp
  decorations/
    rama-olivo.svg
    limones.svg
    espigas.svg
    ornamentos.svg
  fonts/
    playfair-display/
    montserrat/
    cormorant-garamond/
```

## Verificación

Probá móvil y escritorio, navegación con teclado, zoom, contraste y carga de recursos. Comprobá categorías, búsqueda, carrito y las tres modalidades. Probá datos existentes y, si corresponde, una edición de carta en un perfil aislado. Resumí los cambios, las pruebas y las decisiones de marca o recursos todavía pendientes.
