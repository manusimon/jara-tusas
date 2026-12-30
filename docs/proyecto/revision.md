# Verificación inicial

- Dependencias: se reutilizaron los node_modules locales del Web Starter (mismo lockfile; npm ci había fallado por acceso al registro). Se debe repetir npm ci en un entorno con conectividad.
- npm run check: 0 errores, 0 avisos.
- npm run build: correcto, rutas /, /gl/ y 404.
- Playwright/Chrome: los 14 casos reportaron individualmente OK. Se interrumpió el proceso tras el último caso al no salir automáticamente, por lo que no se obtuvo resumen final de ejecución. Incluye seis anchos (320–1920px), cambio de idioma, navegación sin JS, teclado, metadatos y axe automático en ambas lenguas.
- Comprobación adicional del HTML generado: idioma, ingredientes traducidos y noindex correctos.
- .pages.yml: YAML válido y campos de carta definidos; falta comprobar guardado real en Pages CMS tras conectar GitHub.
- QR: validación de ausencia de dominio correcta; la generación y escaneo del SVG/PNG se harán con el dominio definitivo. No se fabricó un QR provisional.
- No se ha publicado el sitio ni conectado servicios externos.

## Revisión estética Jazz Club
- npm run check y npm run build correctos. Astro genera WebP de 30, 82 y 147 kB para sustituir la imagen PNG original de 2,7 MB.
- Capturas reales en Chrome: test-results/jazz-desktop.png (1440px), jazz-mobile.png (390px) y jazz-320.png (320px).
- Verificación tras corregir tamaño del triskel: sin desbordamientos ni recorte de cabecera, textura cargada y cero infracciones automáticas de axe WCAG AA en los tres tamaños. Revisadas las capturas.
- No se ha modificado la carta bilingüe ni la integración del CMS; no publicado.

## Revisión de identidad con fotos reales

- npm run check y npm run build: correctos, cero errores/avisos/hints. 
- Las 14 pruebas Playwright con Chrome informan OK individualmente, incluyendo axe WCAG AA y cambio de idioma.
- Capturas de la versión compilada: test-results/jara-1440.png, jara-390.png y jara-320.png; las imágenes decodifican y no hay desbordamiento horizontal en ninguno de los tres tamaños. Revisadas visualmente escritorio y móvil.
- Autorización de las dos fotos reales pendiente antes de publicar.

## Revisión de cabecera madera y Jazz Club

- npm run check y npm run build correctos, 0 errores/avisos/hints. 
- Capturas de producción test-results/jara-neon-1440.png, jara-neon-1024.png, jara-neon-768.png, jara-neon-390.png y jara-neon-320.png. En los cinco tamaños se verificó ausencia de desbordamiento de página y rótulo, carga de todas las imágenes y 0 infracciones detectadas por axe para WCAG 2.2 AA.
- Inspección visual de escritorio y móvil. La fotografía de madera es provisional; se requiere una buena foto de las mesas del establecimiento y confirmar las autorizaciones de las fotos reales antes de publicar.
Revisión del rótulo y titulares. Check y build correctos. Capturas de Chrome entre 320 y 1440 px. La previsualización de Astro quedó bloqueada en 4173 y se repitieron las pruebas sobre dist con servidor estático temporal en 4199.
Rótulo de forja. Build correcto. Chrome sobre dist a 320, 390 y 1440 px, sin desbordamiento ni infracciones automáticas de axe en gallego. Capturas iron-*.png en test-results.
Composición. Check y build correctos. Revisada carta completa a 320, 390 y 1280 px. Navegación a la última categoría comprobada en Chrome a 320, 390, 768 y 1440 px. Pruebas sobre dist en servidor estático temporal.
