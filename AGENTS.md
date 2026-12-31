# Estándares de desarrollo web

Aplicables a proyectos web profesionales para pequeñas empresas derivados de Web Starter. El objetivo es entregar una web útil para su negocio, fácil de mantener, rápida y accesible.

## Antes de trabajar

- Consulta las decisiones pertinentes de `docs/proyecto/` si existen. Usa [el flujo de trabajo](docs/flujo-de-trabajo.md) solo si necesitas situar una fase.
- Para un proyecto nuevo, comienza con el cuestionario, el análisis del negocio y el mapa de páginas. Confirma los requisitos que cambian el alcance y valida la dirección visual antes de desarrollar la interfaz.
- En cambios existentes, conserva las funcionalidades, URL públicas y decisiones de identidad aprobadas que no formen parte del encargo.

## Arquitectura

- Usa Astro 7 con generación estática, TypeScript estricto, Tailwind CSS 4 mediante Vite y npm con lockfile. Las versiones exactas están en `package.json` y `package-lock.json`. Node 24.14 o superior.
- Prioriza HTML semántico, CSS y componentes Astro. Usa TypeScript cliente para interacciones puntuales. Añade React y su integración de Astro solo cuando un requisito de interfaz complejo necesite estado o componentes interactivos. Hidrata únicamente la isla necesaria con la directiva `client:*` adecuada.
- Mantén `output: "static"`, salvo que un requisito confirmado justifique otro modo. Evalúa enlaces, integraciones externas o formularios gestionados antes de introducir backend, persistencia o SSR. Comprueba el coste, la privacidad y el mantenimiento.
- Las páginas están en `src/pages/`, los layouts en `src/layouts/`, componentes en `src/components/`, imágenes procesables en `src/assets/`, datos de negocio en `src/config/` y estilos globales en `src/styles/`. Crea colecciones o carpetas nuevas cuando el contenido lo requiera.
- Usa rutas explícitas como punto de partida, conserva las rutas públicas al editar y añade redirecciones 301 cuando cambien. Utiliza generación dinámica de rutas cuando exista una colección o variantes de idioma que lo justifiquen.
- Utiliza props tipadas, nombres descriptivos y funciones pequeñas. Extrae componentes por responsabilidad o repetición real. Evita abstracciones anticipadas, dependencias redundantes y cambios de estilo ajenos al encargo.
- Usa `astro:assets` para fotos en el código fuente, con dimensiones, `alt`, tamaños adaptativos y prioridad adecuada. Los archivos que deban copiarse tal cual van en `public/`.

## Separación de identidad y documentación comercial

- Esta plantilla comparte estándares técnicos. La identidad corporativa del estudio se mantiene en identidad-corporativa dentro del espacio desarrollo-web y se aplica únicamente a sus propias comunicaciones.
- Cada web de cliente define sus propios colores, fuentes, tokens, recursos y estilo. Evita importar los datos de marca, tokens, fuentes y documentos comerciales del estudio al repositorio de un cliente, salvo un requisito visual específico aprobado por ese cliente.
- Los presupuestos, propuestas, cuestionarios comerciales y entregas PDF se generan localmente desde recursos/documentos-comerciales del espacio de negocio. La skill documentos-comerciales está en la raíz de desarrollo-web. Conserva expedientes privados fuera del repositorio de la web. Usa el cuestionario técnico de esta plantilla para trabajar el alcance.

## Diseño y contenido

- Evita emojis como iconos de interfaz, enlaces o elementos decorativos. Utiliza iconos vectoriales o CSS con el color, trazo y proporciones del diseño de cada proyecto.
- Construye la dirección visual de cada cliente: paleta, tipografía, geometría, imágenes, jerarquía, densidad y movimiento según su identidad, sector, audiencia y objetivo. Los valores y la página de ejemplo de esta plantilla se sustituyen durante el diseño.
- Prioriza contenido auténtico, legible y acciones claras. Confirma los datos del negocio, testimonios, precios, derechos de imágenes, traducciones y textos legales antes del lanzamiento. Si algo falta, registra el pendiente.
- Usa variables semánticas de `@theme` y estilos locales cuando aporten claridad. Comprueba el diseño de 320 px a escritorio amplio, teclado, foco, contraste y preferencias de movimiento.

## Calidad y SEO

- Para cambios de código verifica el resultado de `npm run check`, `npm run build` y las pruebas pertinentes con `npm test`. Realiza la auditoría completa con [el checklist de producción](docs/checklist-produccion.md) únicamente en la revisión final previa a producción. Registra las comprobaciones y sus limitaciones.
- El HTML debe tener estructura semántica, un título principal claro, contenido y acciones esenciales disponibles sin JavaScript. Objetivo de accesibilidad WCAG 2.2 AA.
- Usa títulos, descripciones, URL canónicas, Open Graph, sitemap y robots coherentes con el dominio definitivo. Ajusta `src/config/site.ts` y el sitemap al mapa real de páginas. Añade SEO local y hreflang cuando procedan.
- Evita indexar la plantilla o una previsualización. `SITE_INDEXABLE=true` requiere `SITE_URL` con origen HTTPS y contenido listo; protege las previsualizaciones privadas con control de acceso.
- Mide rendimiento sobre compilación de producción. Objetivos orientativos: Lighthouse móvil ≥90, LCP ≤2,5 s, INP ≤200 ms y CLS ≤0,1. Documenta el entorno, los datos de campo cuando existan y las excepciones acordadas. Véase [arquitectura](docs/arquitectura.md).
- Conserva las credenciales fuera del repositorio. Usa las variables de entorno y mecanismos de GitHub/Cloudflare; valida las integraciones y permisos.

## Colaboración con Codex

- El principal ejecuta todas las fases con las skills pertinentes de `.agents/skills/`. Abre solo las secciones y archivos necesarios. Reutiliza decisiones y análisis vigentes.
- Solo el principal puede delegar y únicamente por petición expresa del usuario para la tarea actual. Los perfiles de `.codex/agents/` son opcionales. Ningún subagente puede delegar.
- Si se solicita ayuda, delimita objetivo, archivos, permisos y evidencias. Evita trabajo duplicado y escrituras concurrentes. El principal integra los resultados.
- Reutiliza compilaciones, pruebas y auditorías con cobertura suficiente mientras sigan vigentes el código, los datos, las dependencias y el entorno relevantes. Tras cambios, repite solo las comprobaciones afectadas.

## Desarrollo y entrega

- Instala con `npm ci`. Desarrolla con `npm run dev`. Revisa la versión estática con `npm run build` y `npm run preview`.
- Haz cambios revisables, conserva cambios del usuario y utiliza ramas y pull requests de GitHub cuando corresponda. CI verifica instalación, tipado, build y Playwright.
- Despliega archivos estáticos de `dist/` mediante Cloudflare Workers Static Assets. Verifica el resultado de `npm run deploy -- --dry-run` y usa el dominio y el Worker confirmados al publicar. Consulta [mantenimiento](docs/mantenimiento.md) según la operación.
- Publica, modifica DNS o recursos externos únicamente cuando el encargo autorice la operación. Entrega al responsable la versión publicada, resultados de pruebas, accesos gestionados, pendientes y procedimiento de mantenimiento.
