# Vuelta · M5

Landing page responsive para **Vuelta**, una tienda conceptual de ropa de segunda mano seleccionada por estilo. La página presenta la marca, ocho prendas de muestra con filtros por categoría y el proceso de selección de las prendas.

## Cómo arrancar

Necesitas Node.js y npm. Desde esta carpeta:

```bash
npm install
npm run dev
```

Vite muestra la dirección local en la terminal. Para preparar la versión de producción:

```bash
npm run build
```

Para comprobar el código con Oxlint:

```bash
npm run lint
```

## Estructura y decisiones técnicas

- `src/App.jsx` reúne las secciones de la landing y gestiona el tema claro/oscuro.
- `src/components/SiteHeader.jsx` contiene la navegación responsive, el menú móvil y el control del tema.
- `src/components/ProductCard.jsx` presenta cada prenda de muestra.
- `src/data/products.js` mantiene separados los datos de las tarjetas.
- `src/index.css` importa Tailwind CSS v4 y define la paleta y la animación `fade-up` con `@theme`; no se usa `tailwind.config.js`.
- React y Vite. El diseño parte de móvil y se adapta a 360, 768 y 1280 px.
- El tema oscuro sigue la preferencia del sistema en la primera visita y guarda el cambio manual en `localStorage`.
- La animación de entrada es breve y se desactiva cuando el sistema solicita reducir el movimiento.

Las fotografías se han descargado de Unsplash y se sirven desde `public/images` para que la página no dependa de cargar imágenes remotas en cada visita.

## Uso de IA

Se usó Copilot en VS Code para leer el enunciado, planificar la landing, proponer conceptos y crear la primera implementación. Prompts relevantes:

- «Lee el documento completo, no hagas nada aún y dime que has entendido de ello».
- «Planifica lo pasos que vamos a seguir para el proyecto, no hagas nada aún».

Yo elegí el tema de ropa circular y la dirección editorial, revisé la propuesta y modificar el diseño y el contenido. La IA también ayudó a organizar los componentes y a preparar las comprobaciones;

## Autopsia

1. Catálogo de muestra sin compra real. La página enseña prendas y precios ficticios, pero no incluye carrito, pagos ni inventario. Se priorizó el objetivo de landing page y se evitó aparentar una tienda operativa. La alternativa sería crear un flujo de compra con datos reales.
2. Filtros por categoría. Añadí filtros para que se puedan encontrar prendas sin salir del catálogo: al elegir una categoría, la cuadrícula muestra solo sus productos, y «Todas» permite volver a verlos todos. Así se puede explorar una colección más amplia sin llenar la página de secciones separadas.
