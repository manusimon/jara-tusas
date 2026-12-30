# Flujo de trabajo para cada cliente

## Registro de decisiones

Crea `docs/proyecto/` para los documentos técnicos y de coordinación del cliente durante el trabajo. Una copia del cuestionario con datos confidenciales, credenciales u otra información privada debe mantenerse en el espacio autorizado, fuera del repositorio compartido cuando corresponda.

Los archivos de salida esperados son `requisitos.md`, `diseno.md`, `revision.md` y `entrega.md`. El principal puede distribuirlos en documentos más pequeños si la escala lo justifica. Mantén en cada uno estado, fecha, decisiones confirmadas, pendientes y responsable.

## Documentos comerciales

En el espacio desarrollo-web, aplica directamente la skill documentos-comerciales desde la raíz para gestionar cuestionario A4, propuesta, presupuesto versionado, mantenimiento y entrega. Su identidad procede de identidad-corporativa. Los expedientes y PDFs se mantienen en recursos, fuera del repositorio de la web. Durante las fases 1–2 se prepara el cuestionario y la propuesta, antes del desarrollo se acuerda el presupuesto y en la fase 9 se generan entrega y mantenimiento. Los documentos técnicos de cada cliente utilizan únicamente la información necesaria para desarrollar su web.

## Nueve fases

| Fase | Entradas | Skills según necesidad | Entregable y paso siguiente |
|---|---|---|---|
| 1. Requisitos | Cuestionario y materiales | project-intake | Alcance preliminar, público, conversión, restricciones y dudas |
| 2. Negocio y competencia | Requisitos preliminares, fuentes públicas | competitor-research, local-seo si procede | Mapa de páginas, intenciones, oportunidades y alcance confirmado |
| 3. Identidad y estructura | Alcance confirmado, marca | visual-direction | Dirección visual propia, jerarquía, referencias y contenido necesario |
| 4. Diseño | Dirección visual | visual-direction y criterios de accesibilidad | Diseño responsive, estados, recursos y aprobación de la dirección |
| 5. Desarrollo | Diseño y contenido aprobados | astro-development, asset-optimization | Web funcional en preview, código y pruebas actualizadas |
| 6. Optimización y SEO | Build y datos de negocio | local-seo, asset-optimization | Mediciones y controles específicos con evidencia, correcciones revisadas |
| 7. Pruebas y revisión | Build candidato, alcance | quality-audit | Checklist, defectos corregidos y versión final aprobada |
| 8. Despliegue | Versión revisada, acceso y destino autorizados | cloudflare-deployment | URL, commit, CI, dry-run y validación en producción |
| 9. Entrega y mantenimiento | Web operativa, responsables | Según la incidencia | Documentación, titularidad, mantenimiento y recuperación |

Las revisiones con el cliente se centran en confirmar el alcance, el diseño y la versión final. Pueden agruparse para encargos pequeños. Si cambian requisitos o dirección, actualiza el documento correspondiente y acuerda el impacto.

## Verificación

El principal aplica las skills necesarias según el alcance. Para delegación expresa rige [AGENTS.md](../AGENTS.md). En cambios pequeños revisa solo las áreas afectadas.

Comparte una misma compilación y sus evidencias por versión y entorno. Reutiliza resultados válidos y completa solo la cobertura pendiente. Reserva el checklist completo para la revisión final previa a producción. Tras corregir, revalida lo afectado y confirma que el candidato final conserva toda la cobertura.

Clasifica los hallazgos como bloqueante, alto, medio o bajo. Incluye ruta, evidencia, impacto, pasos y propuesta. En revisiones independientes, informa antes de editar. Publicar o modificar recursos externos requiere autorización.

## Criterios de traspaso entre fases

| Documento | Contenido mínimo |
|---|---|
| requisitos.md | Objetivo, datos confirmados, público, servicios, páginas, conversión, alcance, prioridades, fuentes, integraciones y aceptación |
| diseno.md | Identidad, recorrido, contenido y acciones por vista, tamaños, estados, recursos, decisiones y referencia aprobada |
| revision.md | Commit, entorno, comandos, resultados, checklist, hallazgos, severidad, correcciones, pendientes y aprobación |
| entrega.md | URL y commit, titularidad, configuración sin secretos, pruebas posteriores, publicación, recuperación, contactos y mantenimiento |

Los defectos que rompen una ruta o conversión crítica, exponen información indebida o impiden el uso esencial del sitio bloquean el lanzamiento hasta que se resuelvan. Para otros hallazgos, registra los pendientes y su impacto con el responsable del proyecto.

## Referencias

- [Agentes personalizados de Codex](https://developers.openai.com/codex/subagents)
- [AGENTS.md](https://developers.openai.com/codex/guides/agents-md)
- [Skills](https://developers.openai.com/codex/skills)
