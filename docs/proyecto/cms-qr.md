# Edición de la carta y QR

## CMS
Pages CMS (https://pagescms.org/) utiliza .pages.yml para editar src/data/cocktails.json. Conectar e instalar su aplicación de GitHub únicamente en el repositorio de Jara-Tusas (cuando exista y se apruebe el acceso). Configurar el despliegue automático de Cloudflare de forma que cada cambio confirmado vuelva a compilar el sitio.

- Añadir/eliminar/reordenar categorías y cócteles.
- Un solo precio por bebida; ingredientes y títulos de secciones en ambos idiomas.
- El nombre gallego opcional reutiliza el nombre común si falta.
- Ocultar temporalmente una bebida desactivando Mostrar en carta.
- Introducir alérgenos reales en ambos idiomas si corresponde; no inferirlos.
- Revisar y aprobar contenido antes de establecer MENU_APPROVED=true e indexar la web.

## QR
No contiene el menú: contiene la URL HTTPS definitiva.
Una vez confirmado el dominio, ejecutar:

    npm run qr -- https://dominio-real/

El script usa node-qrcode 1.5.4 mediante npm exec (requiere acceso al registro la primera vez) y guarda SVG vectorial y PNG de 1024 px en docs/proyecto/qr/.
Comprobar el escaneo con dos móviles, luz tenue y desde la distancia prevista; imprimir con contraste alto, margen libre y sin deformaciones. Mantener el dominio y la URL estables; actualizar recetas y precios no requiere reimprimir los QR.
