# Cómo trabajar con Codex en una web de cliente

**Empieza por la decisión o el resultado que necesitas hoy.** El agente principal hace el trabajo y aplica directamente las skills pertinentes. Una skill es una guía de trabajo. Un subagente abre otro hilo para resolver un encargo concreto. Solo el principal puede abrirlo, por petición expresa tuya para esa tarea. Los subagentes tienen prohibido delegar.

## 1. Abre la carpeta adecuada

| Si vas a… | Abre en Codex | Primer encargo |
|---|---|---|
| Preparar cuestionario, propuesta, presupuesto o PDF de entrega | La raíz de `desarrollo-web` | «Aplica directamente la skill `documentos-comerciales`. Prepara un borrador de propuesta con el alcance confirmado y señala los datos pendientes». |
| Mejorar la plantilla compartida | `web-starter` | «Actualiza la convención de la plantilla y dime qué proyectos existentes necesitarían adaptarla». |
| Crear una web | El repositorio independiente del cliente, tras seguir [Nuevo proyecto](nuevo-proyecto.md) | «Aplica `project-intake` al cuestionario. Prepara el alcance y agrupa las dudas que condicionan el presupuesto». |
| Continuar una web existente | El repositorio de ese cliente, por ejemplo `clientes/bendita-maria` | «Consulta los pendientes de la última revisión. Identifica el siguiente cambio que podemos completar con los materiales aprobados». |

Conserva expedientes privados, importes y PDFs en el espacio comercial. Pasa al repositorio web únicamente las decisiones técnicas y los contenidos necesarios.

## 2. Formula un encargo acotado

Puedes pedir el resultado en lenguaje natural o nombrar la skill para indicar el procedimiento. Incluye la página o flujo, qué debe conservarse y cómo comprobar el resultado.

> En Bendita María, revisa la ficha de rosario a 320 px. Corrige el desbordamiento del botón de pedido respetando la dirección visual aprobada. Comprueba el flujo afectado con teclado y en móvil. Resume los archivos modificados, la evidencia y lo que quede pendiente.

Continúa en el mismo hilo mientras trabajes sobre el mismo objetivo. Si cambias de fase o retomas el proyecto en otro hilo, indica el documento y el apartado que recogen la decisión anterior. Evita pegar el historial completo.

## 3. Sigue este orden para una web nueva

Las fases son puntos de decisión. Para mantenimiento, entra directamente en la fase afectada. La [guía de flujo](flujo-de-trabajo.md) detalla los entregables.

| Momento | Qué pedir al principal | Cuándo avanzar |
|---|---|---|
| 1. Requisitos | **project-intake**. «Resume público, objetivo, acción principal, páginas, funciones, materiales y dudas». | Puedes explicar qué incluye el encargo y qué queda por decidir. |
| 2. Investigación | **competitor-research** si faltan referencias y **local-seo** si importa la búsqueda local. «Aprovecha las fuentes vigentes y justifica qué páginas necesita el negocio». | Confirma el alcance con el cliente, registra las decisiones en `docs/proyecto/requisitos.md` y acuerda el presupuesto antes de desarrollar. |
| 3. Dirección visual | **visual-direction**. «Propón jerarquía, paleta, tipografía e imágenes a partir de la marca y el recorrido principal». | El cliente valida la dirección visual. |
| 4. Diseño | Continúa con **visual-direction**. «Concreta móvil, escritorio, navegación, foco, errores y estados vacíos. Señala recursos pendientes». | Registra la aprobación en `docs/proyecto/diseno.md` y confirma el contenido necesario para implementar. |
| 5. Desarrollo | **astro-development** y **asset-optimization** cuando haya recursos. «Implementa primero el recorrido principal y enséñame cómo probarlo en local». | El recorrido funciona en la previsualización y las pruebas pertinentes cubren el cambio. |
| 6. Optimización | **local-seo** y **asset-optimization** según proceda. «Comprueba los metadatos de las páginas nuevas y mide la imagen principal sobre la compilación vigente». | Las correcciones tienen evidencia y se conocen las dependencias externas. |
| 7. Revisión final | **quality-audit**. «Sobre el candidato final, completa el checklist de producción y registra resultados, bloqueos y pendientes en `docs/proyecto/revision.md`». | Se han resuelto los bloqueantes, comprobado las correcciones y aprobado la versión final. |
| 8. Publicación | **cloudflare-deployment**. «Prepara el despliegue y ejecuta el ensayo sin publicar». Para publicar, autoriza expresamente versión, Worker y dominio. | Verifica en el dominio real HTTPS, rutas, 404, indexación y acción principal. |
| 9. Entrega | «Registra versión, responsables, accesos gestionados, mantenimiento y recuperación en `docs/proyecto/entrega.md`». Genera los PDF comerciales desde la raíz de negocio. | El responsable sabe actualizar la web, verificarla y recuperar la versión anterior. |

## 4. Decide cuánto revisar

- **Cambio de texto.** Revisa el contenido y su ajuste en las vistas afectadas. Si cambia un título o enlace, comprueba también sus metadatos o destino.
- **Cambio de componente compartido.** Identifica las rutas que lo usan y comprueba estados, teclado, móvil y flujos afectados. Aplica solo las partes pertinentes de `quality-audit`.
- **Cambio de dominio, indexación o entorno.** Vuelve a compilar con las variables del destino y prueba esa salida. Un resultado de previsualización con otras variables no valida producción.
- **Candidato final.** Usa el [checklist completo](checklist-produccion.md) únicamente en la revisión final previa a producción. Si corriges un defecto, actualiza las evidencias afectadas y confirma la cobertura del candidato corregido.

Para cambios de código comprueba `npm run check`, `npm run build` y las pruebas pertinentes con `npm test`. Antes de repetir un comando, contrasta versión, cambios locales, configuración, dependencias, datos, entorno y rutas cubiertas. Reutiliza lo que siga siendo válido. Si falta evidencia, ejecuta la comprobación pendiente. Playwright sirve el contenido compilado, así que actualiza la compilación antes de probar cambios que afecten a la web generada.

## 5. Cuándo pedir un especialista

Pide un subagente cuando necesites una segunda opinión independiente o un trabajo que puedas delimitar con precisión. Para aplicar una skill basta con pedírsela al principal. Cada hilo adicional consume contexto y requiere integrar su respuesta.

| Perfil opcional | Ejemplo de encargo independiente |
|---|---|
| `planner` | Detectar contradicciones entre el alcance aprobado y una nueva integración. |
| `ui-ux` | Revisar en capturas si se entiende el recorrido de compra en móvil. |
| `frontend` | Implementar un componente aislado con archivos y criterios de aceptación definidos. |
| `seo` | Revisar las URL canónicas y redirecciones de una migración. |
| `performance` | Investigar una regresión de LCP a partir de mediciones existentes. |
| `accessibility-qa` | Reproducir un fallo de foco o navegación por teclado en un flujo crítico. |
| `deployment` | Revisar el destino de Cloudflare y el procedimiento de recuperación antes de publicar. |

**Ejemplo de delegación expresa**

> Lanza un único subagente `accessibility-qa` para revisar con teclado el formulario de pedido en la previsualización actual. Reutiliza la compilación vigente. Solo lectura. Devuelve pasos, resultado esperado y observado y gravedad. El principal integrará los hallazgos.

Si luego quieres corregirlo, puedes pedir al principal «Corrige el fallo confirmado y repite la prueba de teclado afectada». La petición anterior queda limitada a esa revisión.

## 6. Cómo cerrar y retomar una tarea

> Resume qué cambió, qué se comprobó y sobre qué versión, qué sigue pendiente y cuál es la próxima decisión. Actualiza solo el apartado del proyecto que necesite conservar esa información.

En una sesión posterior, usa ese registro como punto de partida. Para comparar consumo, mantén el mismo modelo y esfuerzo de razonamiento y compara encargos de alcance similar. Anota si pediste especialistas y qué resultados se pudieron reutilizar.
