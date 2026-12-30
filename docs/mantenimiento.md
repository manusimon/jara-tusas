# Entrega, mantenimiento y recuperación

## Entrega al cliente

Registra en `docs/proyecto/entrega.md` la fecha de lanzamiento, URL, commit o etiqueta, cuenta y Worker responsables, dominio, rama, variables sin secretos, páginas, integraciones, pruebas y contactos. Incluye la ubicación autorizada de archivos de marca y contenidos, licencias y documentación de actualización.

Define quién es titular y quién administra el dominio, Cloudflare, GitHub, correo y servicios externos. Gestiona credenciales mediante mecanismos autorizados de acceso. Informa de los pendientes con su impacto, responsable y fecha acordada.

## Cambios de contenido o funcionalidad

1. Confirma la solicitud y el impacto. Identifica páginas, idiomas, enlaces, imágenes y metadatos afectados.
2. Crea una rama cuando corresponda y realiza cambios acotados. Comprueba derechos de los nuevos recursos y datos comerciales.
3. Ejecuta `npm ci` si cambian las dependencias. Reutiliza los resultados vigentes de `npm run check`, `npm run build` y las pruebas de los flujos afectados. Ejecuta solo las comprobaciones pendientes o invalidadas por cambios relevantes. Revisa las versiones de idioma y el mapa de rutas.
4. Si cambia una URL pública, prepara su redirección y actualiza enlaces, canonical y sitemap.
5. Revisa CI y el checklist aplicable. Despliega la versión revisada cuando esté autorizado, verifica dominio y conversiones y anota el cambio.

## Revisión periódica

Acordar con el cliente la frecuencia según actividad y criticidad. Como punto de partida:

| Frecuencia propuesta | Control |
|---|---|
| Mensual | Vías de contacto, horarios, enlaces, servicios, estado del dominio y errores visibles |
| Trimestral | Dependencias, build, pruebas, seguridad, rendimiento, accesibilidad y SEO |
| Ante cambios de negocio | Contenido, datos locales, precios, idiomas, integraciones y textos aplicables |
| Ante aviso de vulnerabilidad | Evaluar impacto y aplicar una actualización probada cuando proceda |

Consulta las versiones y notas oficiales antes de actualizar Astro, Tailwind, TypeScript, Playwright o Wrangler. Agrupa actualizaciones por compatibilidad y mantén el lockfile. Si cambias la plantilla central, verifica un proyecto de ejemplo y evita sobrescribir la marca y contenidos de clientes existentes.

## Recuperación de una versión

Antes del lanzamiento identifica la última versión operativa por commit o despliegue de Cloudflare. Conserva configuración y dependencias versionadas y los recursos originales en el espacio autorizado.

Si surge un problema, registra ruta, hora, síntoma e impacto. Comprueba si es de aplicación, Cloudflare, DNS o un servicio externo. Para un fallo de aplicación que afecte al servicio, recupera una versión comprobada mediante el mecanismo de rollback admitido en Cloudflare con la cuenta y Worker correctos, o recompila el commit conocido y despliega según el procedimiento autorizado. Verifica las rutas, HTTPS, 404 e integraciones tras recuperar.

Para una corrección posterior, emplea cambios revisados sin alterar el historial compartido innecesariamente. Documenta causa, versión recuperada o corregida y comprobaciones de funcionamiento. Los cambios de DNS se tratan como una actuación separada que preserva los registros existentes.

Referencias: [Workers Static Assets](https://developers.cloudflare.com/workers/static-assets/) y [versiones y despliegues de Workers](https://developers.cloudflare.com/workers/configuration/versions-and-deployments/).
