# Edición de la carta y QR

## CMS
Pages CMS (https://pagescms.org/) utiliza .pages.yml para editar src/data/cocktails.json. Conectar e instalar su aplicación de GitHub únicamente en el repositorio de Jara-Tusas (cuando exista y se apruebe el acceso). Configurar el despliegue automático de Cloudflare de forma que cada cambio confirmado vuelva a compilar el sitio.

- Añadir/eliminar/reordenar categorías y productos.
- Un solo precio por bebida; títulos de secciones en ambos idiomas; descripción o ingredientes opcionales en ambos idiomas.
- El nombre gallego opcional reutiliza el nombre común si falta.
- Ocultar temporalmente una bebida desactivando Mostrar en carta.
- Introducir alérgenos reales en ambos idiomas si corresponde; no inferirlos.
- Revisar y aprobar contenido antes de establecer MENU_APPROVED=true e indexar la web.

La estructura interna conserva las claves de datos originales para mantener la compatibilidad con Pages CMS. Cócteles es una categoría. Ginebras y Rones están preparadas en el editor, pero no se muestran mientras no tengan productos disponibles. Los precios, marcas y descripciones de las nuevas bebidas los facilita el titular.

## QR
No contiene el menú: contiene la URL HTTPS definitiva.
Una vez confirmado el dominio, ejecutar:

    npm run qr -- https://dominio-real/

El script usa node-qrcode 1.5.4 mediante npm exec (requiere acceso al registro la primera vez) y guarda SVG vectorial y PNG de 1024 px en docs/proyecto/qr/.
Comprobar el escaneo con dos móviles, luz tenue y desde la distancia prevista; imprimir con contraste alto, margen libre y sin deformaciones. Mantener el dominio y la URL estables; actualizar recetas y precios no requiere reimprimir los QR.
