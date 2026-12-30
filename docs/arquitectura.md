# Arquitectura y estándares técnicos

## Referencia y versiones

Web Starter adopta la arquitectura estática comprobada en Adestramento PL. El análisis se hizo sobre el merge `d19cc75` de la migración a Astro. La referencia superó Astro Check, un build de ocho páginas más 404, 50 pruebas de Playwright y el dry-run de Wrangler.

La plantilla usa las versiones directas instaladas en la referencia para Astro (7.5.2), TypeScript (6.0.3), Tailwind CSS y @tailwindcss/vite (4.3.5), Lucide Astro (1.93.0), Playwright (1.66.0), Astro Check (0.9.12) y Wrangler (4.174.0). Node 24.16.0 es la versión de referencia. El mínimo es Node 24.14. Se añade axe-core 4.14.1 como dependencia de desarrollo para auditorías automáticas de accesibilidad.

Las dependencias están fijadas en package.json y el lockfile. Las actualizaciones se validan por separado y se documentan cuando cambia la referencia.

La identidad de PL, sus imágenes, textos, CSS, rutas gl/es y redirecciones de la migración pertenecen a ese proyecto. El test de comparación con su commit histórico se reemplaza aquí por pruebas independientes sobre el build de la nueva web.

## Directorios

| Ruta | Uso |
|---|---|
| `src/pages/` | Rutas estáticas por defecto, endpoints prerenderizados y 404 |
| `src/layouts/` | Estructura común, metadatos y slots |
| `src/components/` | Componentes Astro por responsabilidad |
| `src/config/site.ts` | Identidad inicial, idioma y rutas canónicas indexables |
| `src/assets/` | Archivos que Astro debe optimizar |
| `src/styles/global.css` | Tema del cliente, estilos globales y utilidades compartidas |
| `public/` | Archivos que deben copiarse a dist tal cual |
| `tests/` | Pruebas independientes de comportamiento y diseño |
| `docs/proyecto/` | Decisiones del cliente durante el proyecto |

Para un blog, catálogo editorial o proyecto multilingüe, evalúa colecciones de contenido o getStaticPaths según la escala. Los componentes pueden quedar localizados en su página mientras no haya una repetición o responsabilidad separada que justifique extraerlos.

## Decisiones técnicas

| Necesidad | Implementación inicial |
|---|---|
| Navegación, anclas, acordeones o formularios simples | HTML/CSS nativos |
| Secciones y vistas repetidas | Componentes Astro |
| Menú, estados simples o preferencias del navegador | Script TypeScript local |
| Estado complejo y controles interactivos relacionados | Isla React con integración Astro y directiva client apropiada |
| Reservas, pagos o recepción real de formularios | Servicio especializado si encaja con el negocio y la privacidad |
| Funcionalidad que exige servidor o almacenamiento propio | Evaluar alcance, coste y mantenimiento con el cliente |

Usa scripts Astro en la zona que los necesita. La página deberá mantener contenido y navegación esenciales disponibles sin JS. Una isla React requiere una razón concreta y estrategia de carga. Véase [arquitectura Islands de Astro](https://docs.astro.build/en/concepts/islands/).

El servidor de Astro es para desarrollo y preview. En producción, Cloudflare sirve el resultado de `astro build` desde `dist/`. No se necesita un adapter ni un proceso de aplicación para estas páginas estáticas.

## Diseño

El layout de ejemplo proporciona slots de cabecera y pie y un enlace de salto al contenido. El componente SeoHead maneja el documento y sus metadatos. Los estilos globales incluyen un tema mínimo y la página de ejemplo es reemplazable.

Al comenzar, define los colores, tipografía, escala, espaciado, estados y movimiento de la nueva marca. Usa `@theme` de Tailwind o CSS de componente cuando resulte apropiado. Los valores visuales del ejemplo no constituyen una identidad corporativa que deba heredarse.

Para imágenes usa `astro:assets` con `Image` o `Picture` donde haga falta. Declara dimensiones y tamaños adaptativos, prioriza el LCP y difiere las imágenes inferiores. Conserva los originales de cliente en su espacio autorizado.

## SEO estático

`SeoHead.astro` permite título, descripción, ruta canónica, imagen social y noindex por página. `BaseLayout.astro` permite definir idioma. Las rutas SEO generadas en build son `robots.txt` y `sitemap.xml`.

Actualiza `siteConfig.indexablePaths` para cada nueva página, listando únicamente rutas canónicas indexables del sitio. El sitemap artesanal es suficiente para una web pequeña con rutas explícitas. Si aumenta la escala o las páginas dinámicas, considera la integración oficial [Astro Sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/) y reemplaza la ruta y la referencia de robots de forma coherente.

`SITE_URL` es el origen HTTPS sin rutas ni parámetros y `SITE_INDEXABLE=true` habilita las páginas indexables. Sin ambas variables, las páginas públicas del ejemplo incluyen noindex o se bloquea la configuración inválida. El sitemap de preview no enumera URL, el 404 conserva noindex y los datos estructurados se añaden para el negocio real. Las previews confidenciales requieren control de acceso.

## Calidad y rendimiento

- WCAG 2.2 AA como objetivo, con auditoría automática y manual. [W3C WCAG](https://www.w3.org/TR/WCAG22/).
- Lighthouse móvil ≥90 como objetivo orientativo, con condiciones de ensayo registradas.
- LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1. Los umbrales de campo se evalúan en el percentil 75 cuando existan datos suficientes. Las simulaciones de laboratorio miden otras señales de carga e interacción, como TBT, y se identifican como tales. [Web Vitals](https://web.dev/articles/vitals).

Playwright prueba la versión generada usando el preview HTTP. En CI se instala Chromium. En local puede elegirse Chrome o Edge mediante PLAYWRIGHT_CHANNEL. La prueba de ejemplo cubre seis anchuras, teclado, navegación sin JS, metadatos, robots, sitemap y 404. También ejecuta axe-core en el inicio y en la página de error. Sustitúyela y amplíala para los recorridos del cliente. Comprueba los estados HTTP y cabeceras reales una vez desplegado.

`public/_headers` tiene una política de referencia y evita el MIME sniffing para archivos estáticos. Define CSP y otras cabeceras según integraciones y contenido reales, validándolas. Añade `public/_redirects` con reglas específicas si migras rutas antiguas.

La CI ejecuta npm ci, check, build y pruebas en PR a main y push a main con permisos de lectura. Publicar es una fase separada.
