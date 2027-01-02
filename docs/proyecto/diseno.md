# Dirección visual — «Carta de tasca / cartel de concierto»

Estado: propuesta para aprobación. No es el diseño final ni la carta real.

## Referencias observadas

En Google Imágenes del Jaratusas se identifican la entrada bajo arco de granito, el rótulo oscuro de madera, taburetes y muebles de madera natural, vigas de techo oscuras, luces cálidas, barra con detalles de color y un interior íntimo con escenario improvisado. El perfil de Instagram aparece con actuaciones acústicas y un rótulo de lettering de carácter informal. La identidad debe reflejar precisamente ese espacio, no un cocktail club genérico.

No se incorporan las fotografías de terceros al prototipo: las referencias se emplean solo para investigación de estilo. Para la versión definitiva solicitar al dueño fotos propias/autorizadas y el archivo de logotipo.

## Principio visual

Una carta que parezca impresa en el programa de una pequeña sala de conciertos: tinta crema sobre carbón cálido, títulos expresivos, acentos de cobre y verde botella, separadores finos y bloques sin sombras ni tarjetas redondeadas. Priorizar legibilidad nocturna, calidad artesanal y autenticidad frente a un aspecto de lujo o un menú corporativo.

| Token | Valor | Función |
|---|---|---|
| Fondo carbón | #201C19 | Noche, interior del bar |
| Fondo carta | #F3E9D7 | Papel cálido, contraste |
| Tinta | #27211C | Texto en la carta |
| Texto secundario | #62554B | Ingredientes |
| Cobre | #DFA66F | Acento y detalle sobre fondo oscuro |
| Verde botella | #34483B | Navegación activa y acento heredado del local |
| Línea | #CDBEA9 | Separaciones sutiles |

Tipografía provisional: Georgia (serif gruesa, editorial) para nombre/títulos; Arial/system-ui para ingredientes y navegación. Ambas locales sin solicitudes externas. En producción, valorar una display de cartel musical con licencia abierta y sustituir el wordmark provisional por el logotipo autorizado.

## Composición

Móvil primero:
- Cabecera compacta, nombre del bar y título de carta en crema/carbón.
- Categorías en anclas de acceso directo, objetivos táctiles >=44 px.
- Lista de cócteles alineada por nombre y precio (numerales tabulares), descripción bajo nombre, divisorias discretas.
- Identidad musical en el cierre, sin ocultar la carta ni reproducir música.
- No carruseles, autoplay, popups, elementos de reserva ni hero a pantalla completa.

Escritorio: cartel de marca a la izquierda; carta a la derecha, con jerarquía editorial y secciones que pasan a una columna en móvil. Anchura máxima del contenido controlada, márgenes fluidos. Transiciones prescindibles y ningún movimiento obligatorio. Foco visible.

Fotografía: un único encuadre horizontal o vertical de la barra de piedra con luz cálida puede reforzar la identidad en escritorio, sin distraer en móvil. Fotos de cócteles solo si son del negocio, consistentes y disponibles. El prototipo es deliberadamente tipográfico y no afirma ser una fotografía del local.

## Prototipo

Abrir prototipo.html en el navegador; documento independiente de Astro, no se publica mediante el build. Cócteles, categorías y precios son exclusivamente ejemplos para probar el diseño. La estética se ha trasladado a una primera versión Astro después de la confirmación del alcance bilingüe. Pendientes: validación con el titular y carta real.

## Implementación
- El prototipo se traslada a Astro con selector visible de idioma; contenido central en src/data/cocktails.json.
- No se añaden fotografías ajenas ni logos no autorizados.
- Los precios y cócteles siguen siendo ejemplos; se marca la carta de demostración salvo aprobación explícita con MENU_APPROVED=true. No indexar antes de eso.

## Actualización visual: triskel, madera y ambiente Jazz Club

Simón solicita reforzar tres rasgos del lugar: el triskel presente en el cartel histórico, las mesas de madera y el ambiente de club de jazz. Se sustituye el fondo plano por una textura fotográfica de madera tostada, con el menú como una hoja de papel cálido apoyada sobre la mesa. La cabecera utiliza un triskel genérico de triple espiral en latón, tipografía editorial y un detalle discreto de surcos de vinilo. No copia de forma exacta el logotipo del bar; solicitar el original autorizado.
- Paleta: crema #F1E3CC, madera #59351E, carbón cálido #28190F, latón #EAC18A y tinta tostada #39291F.
- Textura decorativa generada con ImageGen, no fotografía real del establecimiento: src/assets/wood-table.png. Prompt: fotografía cenital de una mesa de una tasca gallega antigua, grandes tablones de castaño envejecidos, vetas, pequeñas marcas de uso, tonos tabaco y miel e iluminación cálida suave, sin objetos ni texto. Astro sirve variantes WebP adaptativas.
- Conserva selector de idiomas, categorías, precios, semántica y CMS. Sin música añadida ni nuevas funcionalidades. En móvil la identidad se compacta para llegar rápido a los cócteles.

## Referencia directa del titular — cartel y mesas
Simón facilitó tres imágenes: el letrero de madera con triskel dorado debajo del lettering, el wordmark oficial negro sobre fondo claro (image(1).webp), y el exterior con las mesas/taburetes de madera oscura y desgastada.
- No redibujar ni cambiar colores, proporciones ni contenido del logotipo. El WebP original se servirá sin transformación desde src/assets/logo-jara-tusas.png; la composición presenta el triskel por separado como motivo decorativo, no como modificación del archivo. El recorte de presentación solo enmarca el espacio vacío del fondo.
- Simón aportó el PNG original local. Se integra directamente sin retocar sus píxeles y se retira el nombre provisional.
- La textura decorativa actual se oscurece y desatura mediante CSS para acercarla a la madera sobria de las mesas.

## Revisión: cabecera con fotografías reales y logotipo blanco

- La textura generada de madera deja de utilizarse (se conserva su archivo fuente sin servirlo). Se usa una fotografía auténtica del interior del Jara-Tusas como fondo tenue y fotografía protagonista, junto a la del rótulo histórico coincidente con la referencia facilitada por Simón.
- Recursos fotográficos provisionales para la maqueta local: src/assets/jara-interior.jpg (foto de portada del perfil del establecimiento en [Job Today](https://jobtoday.com/es/company/bar-jara-tusas-e2z24D)), y src/assets/jara-rotulo.jpg (foto de Google incluida en [la ficha de Bogart](https://bogartbaar.es/bar-jaratusas/)). Confirmar autorización de uso con el titular o sustituir por sus copias propias antes de publicar. No se usan imágenes generativas para representar el local.
- El PNG original negro se conserva intacto. A petición de Simón se genera logo-jara-tusas-white.png, con RGB blanco y alfa derivado de la luminosidad de la tinta existente; no se redibuja, ni modifica la geometría del lettering. Se recorta solamente el espacio transparente.
- Cabecera inspirada en un letrero oscuro bajo arco, fotos yuxtapuestas y cartel editorial de actuaciones sobre verde botella #3F4A38. Triskel dorado decorativo separado. Enlace accesible a Instagram para consultar actuaciones en directo, sin inventar fechas.
- La carta de cócteles, estilos propios, información, idiomas y CMS se mantienen intactos.

## Refinamiento de cabecera: madera, triskel del rótulo y neón

- La cabecera de cobre y el cartel musical verde se sustituyen por madera fotografiada, con veta horizontal, y un rótulo luminoso turquesa Jazz Club inspirado en el neón con saxofonista facilitado por Simón. El enlace completo conduce a Instagram. No se inventan actuaciones ni fechas.
- La madera provisional (src/assets/jara-wood-photo.webp) es una fotografía de mobiliario de Monstera Production, [Pexels](https://www.pexels.com/photo/wooden-surface-of-shabby-brown-furniture-7794489/), rotada para simular una tabla horizontal; no es una foto literal de las mesas del negocio. Se probaron recortes de una mesa real de la fachada, pero el resultado era demasiado borroso para una cabecera. Sustituir por una foto cenital de una mesa del Jara-Tusas en cuanto esté disponible.
- El triskel genérico se sustituye por una máscara raster dorada extraída de la fotografía real del rótulo exterior existente, incluyendo los huecos y el punto central. Se corrige parcialmente la inclinación y se conserva la silueta visible; queda pendiente el archivo oficial de mayor resolución si lo tiene el titular.
- El neón se recrea como interpretación gráfica propia mediante tipografía, icono estilizado de saxofón y resplandor CSS, no como una fotografía del cartel. No se pudo materializar la fotografía adjunta en este entorno.
- Se mantienen intactos el lettering blanco, la composición fotográfica y la carta bilingüe.

## Rótulo y memoria de la tasca

Se conserva el PNG blanco y el símbolo del letrero sobre la tabla colgada. Las fotografías del local se presentan como copias de papel superpuestas. El enlace a Instagram utiliza una ilustración propia del saxofonista inspirada en el neón del bar, sin animación.
Curro Rótulo es una fuente local de titulares dibujada para las dos versiones actuales de la carta. Cubre las letras de esos encabezados. Para añadir glifos se puede editar scripts/rotulo.py y regenerar el TTF con fontTools. El build solo necesita el TTF incluido. Se mantienen los nombres de bebidas, ingredientes y precios en las fuentes de lectura anteriores.
El rótulo se inspira en la foto jara-rotulo.jpg. Se sustituyen las cuerdas por un brazo de forja dibujado con dos enganches cortos, se oscurece la madera y se deja la dirección en el pie de carta.
La versión actual utiliza el triskel dibujado en Triskel.astro con tres volutas completas y punto central. Sustituye la máscara fotográfica parcial anterior. ClubSign.astro representa el neón a partir de la segunda referencia de Simón con músico, letras en arco y base grabada. Ambos son interpretaciones vectoriales, no archivos oficiales.
La carta usa papel con grano, cinta como la de las fotos, triskel en tinta y secciones centradas en Curro. Los precios se conectan mediante puntos al nombre. Las categorías quedan visibles al desplazar la página.

Curro Rótulo cubre ahora el alfabeto completo, mayúsculas, minúsculas, acentos de castellano y gallego, cifras y signos habituales. Los títulos nuevos del CMS no dependen de las letras presentes en la carta inicial. Se mantienen los glifos originales y se prueba la fuente real utilizada por Chromium.

## Revisión tras la reunión con el titular

Se mantiene el papel, la tipografía y la composición de la carta. El ambiente exterior pasa a una madera fotográfica oscura con luz ambiental roja y verde localizada, rótulo blanco y triskel sobre madera con un borde sencillo, fotografías en marcos oscuros y el neón Jazz Club. Se eliminan las cintas y las inclinaciones del montaje fotográfico. La luz de color se representa mediante CSS, no como una fotografía nueva del local. La carta pasa a incluir todas las bebidas; la navegación de categorías admite desplazamiento horizontal cuando no caben.

Refinamiento posterior: logotipo y triskel directamente sobre la textura general, sin tablón ni marco propios. Se aclara la fotografía de madera existente y se intensifican los reflejos rojos y verdes independientes. Se conserva el diseño de la carta.

El fondo se sustituye por src/assets/jara-friso-abeto.webp, textura nueva generada a partir de una descripción de friso de abeto barnizado con tablas verticales, juntas y nudos. No utiliza los píxeles de la referencia aportada ni se presenta como fotografía del Jara-Tusas. Se ajusta su luminosidad mediante CSS para conservar la lectura del logo y los reflejos de color.

Se ajusta el fondo con src/assets/jara-pedra-friso.webp, una textura independiente generada de granito gallego en el tramo superior y friso de abeto con pátina y barniz cálido en el inferior. Se mantienen los reflejos rojos y verdes y el diseño de la carta. No se presenta la textura como una foto del interior del local.

Tras contrastar la fotografía del interior publicada en el perfil [Job Today](https://jobtoday.com/es/company/bar-jara-tusas-e2z24D) con la descripción de Simón, se corrige la textura superior: mampostería de granito irregular, piedras redondeadas de tamaños distintos, piezas pequeñas de relleno y juntas claras, sin hiladas rectangulares. Se mantiene la madera de la parte inferior y se recrea el material mediante una edición generativa de la textura propia.

Se afinan los bordes de las fotografías a un píxel de tono madera translúcido y se suavizan las sombras para integrarlas con el muro.

Se oscurece ligeramente el granito y se añade una pátina suave al friso en la misma textura, manteniendo su geometría, color cálido y distribución.
