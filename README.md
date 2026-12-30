# Jara-Tusas

Carta digital bilingüe de cócteles para el bar Jara-Tusas (Noia).
Derivado de Web Starter: Astro estático, TypeScript, Tailwind CSS y Cloudflare Workers Static Assets.

## Desarrollo
- Node.js 24.14 o superior.
- npm ci
- npm run dev
- npm run check
- npm run build
- npm test

La ruta / muestra castellano y /gl/ gallego. La carta se edita en src/data/cocktails.json; Pages CMS se configura en .pages.yml. El precio y la disponibilidad son comunes a las dos versiones.

## QR
Generar únicamente para el dominio HTTPS permanente:

    npm run qr -- https://dominio-real/

Ver [CMS y QR](docs/proyecto/cms-qr.md).

## Publicación
Los datos actuales son de demostración. Mantener el sitio no indexado hasta que la carta real, la identidad y el dominio estén aprobados. Para producción, configurar SITE_URL, MENU_APPROVED=true y SITE_INDEXABLE=true. No publicar ni vincular el CMS sin autorización.

- [Requisitos](docs/proyecto/requisitos.md)
- [Dirección visual](docs/proyecto/diseno.md)
- [Guía de despliegue](docs/nuevo-proyecto.md)
