# Jara-Tusas — alcance preliminar

Estado: alcance bilingüe, CMS y QR confirmados por Simón; contenido real y aprobación del negocio pendientes. Fecha: 29/12/2026.

## Información recogida

- Nombre de trabajo: Jara-Tusas (grafía del rótulo y perfiles públicos; confirmar logotipo).
- Bar de Noia, en el casco histórico. Tasca de piedra y madera, ambiente alternativo y música local en directo, incluidos micros abiertos (brief de Simón).
- Directorio público: Rúa Curro, 8, 15200 Noia; Instagram @jaratusas_. Confirmar con el titular antes de publicar.
- Objetivo: que quien escanee un QR en la mesa encuentre rápidamente una bebida, su descripción y precio en el móvil, sin descargar aplicaciones.

## Alcance propuesto

| Prioridad | Requisito |
|---|---|
| P0 | Carta web estática mobile-first, rápida, legible con poca luz y sin depender de JavaScript. |
| P0 | Listado por secciones, con nombre, descripción o ingredientes opcionales, precio y disponibilidad según contenido real. |
| P0 | URL estable / para el QR; no generar QR definitivo hasta confirmar dominio. |
| P0 | Datos de productos centralizados y separados de la interfaz. |
| P1 | Navegación por categorías, anclas y acceso a información de alérgenos confirmada. |
| P0 | CMS editable por el local mediante Pages CMS y GitHub. |
| Opcional | Landing independiente, eventos, reservas o pagos: no incluidos. |

Mapa mínimo: / (carta), 404. Añadir páginas legales únicamente cuando proceda y con datos del responsable confirmados. No se inventarán horarios, recetas, eventos, precios, redes ni información sobre alérgenos. Preview noindex.

## Pendientes que cambian el alcance

1. Confirmado el 02/01/2027: carta general de bebidas, incluyendo cócteles, ginebras, rones y otras categorías que gestione el titular.
2. Confirmar acceso de Brais al CMS y repositorio de GitHub.
3. Ambos idiomas confirmados; idioma inicial propuesto: castellano.
4. Recibir carta real (nombres, precios, ingredientes, alérgenos/disponibilidad), logotipo autorizado y fotos propias.
5. Confirmar dominio, responsable de actualizaciones y aprobación visual.

## Aceptación

- Abrir la carta directamente mediante URL/QR; contenido principal visible sin desplazamiento innecesario.
- Consultar categorías y precios con una sola mano, desde 320 px a escritorio sin overflow horizontal.
- Información real aprobada, contraste AA, navegación por teclado y noindex mientras sea preview.
- Publicación, QR físico y activación del CMS requieren dominio y accesos confirmados.

## Fuentes de investigación

- Google Imágenes: https://www.google.com/search?q=Jaratusas+Noia&udm=2
- https://www.paxinasgalegas.es/jaratusas-698974em.html (actividad, ubicación y perfil social públicos).
- https://jobtoday.com/es/company/bar-jara-tusas-e2z24D (ambiente y música alternativa).
- https://es.restaurantguru.com/Jaratusas-Noia (galería de referencia).
- https://www.instagram.com/jaratusas_/ (referencias de identidad y actuaciones; visto en resultados de Google).

## Actualización del alcance (confirmada por Simón)
- Carta en castellano y gallego, con selector visible y rutas / y /gl/; el idioma inicial propuesto es castellano.
- Pages CMS basado en GitHub: un solo fichero de carta, categorías y cócteles con traducciones, precio único y disponibilidad. No se requiere backend propio para esta funcionalidad.
- QR estático apuntando a la URL / del dominio de producción. Generación local en SVG y PNG para impresión. No se regenerará cuando se edite la carta.
- Falta confirmar dominio/URL, carta real, logo autorizado y acceso al repositorio de GitHub para habilitar el CMS; no publicar todavía.
