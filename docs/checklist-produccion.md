# Checklist de calidad previo a producción

Copia los controles relevantes a `docs/proyecto/revision.md`. Registra fecha, commit, entorno, rutas comprobadas, evidencias y responsable. Usa OK, FALLO, PENDIENTE o N/A con justificación. Marca los bloqueantes y repite las verificaciones tras corregirlos.

## Alcance, contenido y diseño

- [ ] Alcance, páginas, funcionalidades y dirección visual aprobados.
- [ ] Nombre comercial, servicios, precios, horario, ubicación/área de servicio y vías de contacto confirmados.
- [ ] Textos, traducciones, imágenes, logotipos y recursos definitivos. Derechos de uso revisados.
- [ ] Testimonios, certificaciones y datos comerciales auténticos. Ausencia de lorem ipsum y contenido de ejemplo.
- [ ] CTA principal visible y funcional. Navegación clara y estados de interacción completos.
- [ ] Textos legales, privacidad, tratamiento de datos e integraciones revisados por el responsable cuando apliquen.
- [ ] Sin contenido confidencial ni credenciales en archivos públicos o repositorio.

## Código y comportamiento

- [ ] Instalación reproducible con `npm ci`.
- [ ] `npm run check` sin errores y `npm run build` correcto.
- [ ] Playwright pasa sobre el build con las variables de la versión examinada.
- [ ] Cada página devuelve el estado esperado. Rutas, anclas y redirecciones verificadas.
- [ ] 404 propio con estado HTTP 404 y opción de volver al inicio.
- [ ] Consola, solicitudes, enlaces, recursos y errores de formularios/integraciones revisados.
- [ ] Contenido y navegación esenciales funcionan sin JS. Interacciones dependientes de JS verificadas.
- [ ] Las funcionalidades de conversión se prueban de extremo a extremo con datos de prueba acordados y cuentas autorizadas cuando proceda.
- [ ] Dependencias justificadas y salida estática compatible con el despliegue.

## Responsive y accesibilidad

- [ ] Probado a 320, 390, 768, 1024, 1440 y 1920 px, o en los anchos equivalentes relevantes.
- [ ] Sin desbordamiento horizontal ni contenido cortado. Zoom de texto y reflow revisados.
- [ ] Un encabezado principal claro, jerarquía coherente, landmarks y atributo lang correcto por página.
- [ ] Navegación con teclado, orden y foco visibles, enlace para saltar al contenido.
- [ ] Contraste de texto, UI y estados de foco suficiente.
- [ ] Controles operables y etiquetados. Errores y notificaciones accesibles.
- [ ] Alternativas de imágenes, iconos y multimedia correctas según su función.
- [ ] Movimiento reducido respetado y sin interacción esencial basada solo en movimiento, color o puntero.
- [ ] Objetivo WCAG 2.2 AA revisado con auditor automático disponible y comprobaciones manuales. Pendientes declarados. [WCAG 2.2](https://www.w3.org/TR/WCAG22/).
- [ ] Navegadores/dispositivos adicionales según público y necesidades.

## Rendimiento

- [ ] Medición Lighthouse u otra herramienta apropiada sobre el build y rutas representativas. Registrar entorno y métricas de laboratorio.
- [ ] Objetivo orientativo de Lighthouse móvil ≥90. Registrar desviaciones y sus causas.
- [ ] Datos de campo cuando existan (LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 al percentil 75).
- [ ] Imágenes adaptativas de tamaño apropiado, dimensiones reservadas y carga diferida bajo el pliegue. Recurso LCP priorizado.
- [ ] Fuentes, CSS y JS mínimos necesarios. Scripts e integraciones externas revisados por impacto.
- [ ] Compresión y caché del hosting comprobadas tras publicar.

## SEO técnico y local

- [ ] SITE_URL coincide con el origen HTTPS definitivo y SITE_INDEXABLE=true para producción indexable.
- [ ] Títulos y descripciones únicos y apropiados. Encabezados y contenido alineados con cada intención.
- [ ] Canonical absoluto por página, Open Graph e imagen social real cuando corresponda.
- [ ] Sitemap enumera todas las URL canónicas indexables. Robots referencia ese sitemap.
- [ ] Preview de acceso público con noindex y sin sitemap de producción. Acceso privado cuando haga falta confidencialidad.
- [ ] Hreflang recíproco y canonicals independientes cuando exista más de un idioma.
- [ ] Datos estructurados válidos y fieles al negocio. Nombre, dirección pública/área de servicio, teléfono y horarios consistentes con fuentes confirmadas.
- [ ] Redirecciones 301 de direcciones antiguas si aplica.
- [ ] Search Console y Perfil de Empresa de Google preparados o verificados si hay acceso autorizado y forman parte del alcance.

## GitHub y Cloudflare

- [ ] Repositorio y rama correctos. Pull request y CI de la versión revisados cuando proceda.
- [ ] Cuenta y nombre de Worker confirmados. `wrangler.jsonc` señala a dist.
- [ ] `npm run deploy -- --dry-run` correcto.
- [ ] Última versión operativa y método de recuperación identificados.
- [ ] Publicación autorizada y versión final confirmada por el responsable.
- [ ] En dominio real, HTTPS, redirecciones, 404, recursos, rutas principales, canonical, sitemap y conversiones comprobados.
- [ ] Cabeceras de seguridad y caché adecuadas al sitio. HTTPS y ajustes de DNS preservan correo y servicios ajenos.

## Entrega

- [ ] URL, commit publicado y evidencia de revisión guardados.
- [ ] Dominio, repositorio, cuentas e integraciones con titular y gestión de acceso clara.
- [ ] Guía para actualizar contenidos, ejecutar pruebas y publicar cambios.
- [ ] Procedimiento de recuperación, soporte, mantenimiento y pendientes acordados.
