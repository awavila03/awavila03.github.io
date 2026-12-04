# CONTEXTO.md — Continuidad del portafolio GEOAVILA v3

Resumen para retomar el trabajo en una conversación nueva. Actualizado el
03-12-2026, al terminar el **prototipo 4.3b-1 (diálogos de proyecto)** y
registrar la **decisión de volver al carrusel de tarjetas con puntos
(4.3c)**. Para el detalle
de las decisiones y el registro de etapas, ver [PLAN.md](PLAN.md); para las
reglas de trabajo, [AGENTS.md](AGENTS.md).

## 1. Estado actual

- **Rama de desarrollo:** `portafolio-v3`. Se publica integrando en `main`
  por *fast-forward* cuando Ángel lo autoriza.
- **Último commit funcional publicado:** «Abrevia «Quebrada» en el título
  del proyecto de Cansas» (ajuste final de la 4.3b-R). Ángel validó la
  versión publicada en su celular y cerró la etapa el 03-12-2026. `main`,
  `portafolio-v3` y sus remotas están sincronizadas.
- **Sin más ajustes visuales** en las secciones principales salvo petición
  de Ángel.
- **Sitio publicado:** https://portafolio.geoavila.work (GitHub Pages con
  `CNAME`).
- **Secciones cerradas:** Inicio, Sobre mí y Servicios. No se reabren salvo
  que Ángel lo pida.
- **Etapas completadas:** 0, 1a, 1b, 2a, 2b, 3 (3.1–3.4), 3b.1–3b.4.2 (en el
  repositorio de identidad), 3b.5, 4.1, 4.2, los ajustes de cierre de
  Inicio, Sobre mí y Servicios, y la 4.3a (sección Proyectos con proyecto
  destacado y filtros) y la 4.3b-R (altura en móvil, textos de Sobre mí,
  «Bases de datos» y formulario sin selector de asunto). Ver PLAN.md.
- **En curso:** 4.3b. El prototipo 4.3b-1 está terminado y auditado, con las
  dos rondas de revisión consumidas. Falta la aprobación de Ángel y **no se
  ha trasladado a producción**. No hay cambios sin commit en el
  repositorio: todo está en `auditoria/`, fuera de git.
- **Decidido sin plan:** 4.3c, que sustituye las miniaturas del catálogo por
  un carrusel de tarjetas con puntos (sección 6).
- **Siguiente:** cerrar la 4.3b y planificar la 4.3c (el orden lo decide
  Ángel) → resto de la 4.3
  (revisión editorial de proyectos y CV) → 5 (política de privacidad) → 9a
  (validación y publicación final).
- **Postergadas, no canceladas:** 3b.4.3–3b.4.5, 6 (Cloudflare), 7 (libro de
  reclamaciones), 8 (mapas con GeoJSON y COG) y 9b (auditoría definitiva).

## 2. Arquitectura técnica vigente

- **Base:** HTML, CSS y JavaScript vanilla, sin frameworks, build ni CDN.
  Rutas relativas. Las librerías se guardan en `js/vendor/` y
  `css/vendor/`; las fuentes Work Sans y Righteous son WOFF2 locales.
- **JavaScript:** ES modules. `js/app.js` inicia `js/ui/*` (menú, tema,
  servicios, proyectos, diálogos, contacto e imágenes). Los catálogos están
  en `js/datos/` (`servicios.js`, `proyectos.js`) y los mapas en
  `js/mapas/` (`cargar-leaflet.js`, que carga Leaflet solo al abrir un
  proyecto, y `mapa-proyecto.js`).
- **CSS:** capas `tema, base, vendor, componentes, secciones`. Los tokens de
  los dos temas están en `css/tema.css`. Hay archivos por componente
  (`css/componentes/`) y por sección (`css/secciones/`).
  `.contenedor-seccion`, `.encabezado-seccion`, `.titulo-seccion` y
  `.descripcion-seccion` viven en `css/secciones/sobre-mi.css` y las
  comparten otras secciones.
- **Tema:** sigue `prefers-color-scheme` y guarda la elección del usuario
  (`geoavila-theme`), sin parpadeo al cargar.
- **Movimiento:** animaciones sobrias; se respeta `prefers-reduced-motion`.
- **Accesibilidad:** contraste mínimo WCAG AA y foco visible.
- **Imágenes:** WebP responsivas generadas con `scripts/imagenes.py`, a 480,
  800 y 1200 px.
- **Iconos:** Font Awesome Free 6.1.2 locales, en línea o en el sprite
  `images/iconos/servicios.svg`.
- **Contratos que no se rompen:** `CNAME`, metadatos canónicos, Open Graph
  y X, los seis IDs de proyecto, la ruta del CV
  (`documentos/CV-Angel-Avila-GIS.pdf`), la de `images/social-preview.jpg`
  y los favicons (ver PLAN.md).

## 3. Identidad visual y criterios de diseño aprobados

- **Identidad:** logotipo, favicons e imagen Open Graph de GEOAVILA,
  aprobados (3b.5). No se rediseñan.
- **Perfil:** «Especialista y desarrollador GIS».
- **Paleta:**
  - Tema oscuro: #121212, #1A1C1B y #242726; borde decorativo #303030.
  - Tema claro: #F2F4F3, #FFFFFF y #E6EAE8; texto #121212.
  - Acento turquesa #1CB698. En tema claro, el botón principal es #0F745F
    (#0B5E4D en *hover*), y #1CB698 nunca se usa allí como texto ni como
    borde.
- **Tipografía:** Righteous para títulos y cifras; Work Sans para el texto.
- **Ancho de contenido:** se mantiene `--content-width: 1200px`. Proyectos
  solo podría usar otro ancho si su diseño lo justifica.
- **Altura de las secciones:** no se fuerza que quepan en una pantalla móvil
  a costa de la legibilidad.
- **Redacción:** humana, profesional y técnicamente precisa, con
  actividades concretas. Sin eslóganes ni fórmulas genéricas («de principio
  a fin», «de la captura a la publicación»). Los textos aprobados se copian
  literalmente.
- **Patrón de tarjeta con detalle (desde la 4.2):**
  - Un único control por tarjeta: el botón del título, estirado sobre toda
    la tarjeta.
  - Una pastilla decorativa `.accion-detalle` («Ver detalle»), con fondo de
    acento al 12 % (16 % en *hover* y foco).
  - Foco en la tarjeta con `:has(:focus-visible)`.
- **Diálogos:** `<dialog>` nativo. El foco vuelve al disparador al cerrar y
  `body.dialog-open` bloquea el desplazamiento de la página. Se cierra con
  la X, Escape o un clic en el fondo exterior.

## 4. Sección Proyectos: estructura actual (desde la 4.3a)

**Marcado** (`index.html`, `<section id="projects">`):
- Encabezado con «Proyectos» y la descripción: «Trabajos que reflejan mi
  trayectoria profesional en infraestructura, programación y desarrollo
  tecnológico.»
- Barra de filtros `#projects-filters` (oculta si solo hay una categoría),
  proyecto destacado en `#projects-list`, navegación `.projects-nav`
  (flechas a los lados de la fila `#projects-thumbs` y contador «n / N»
  debajo) y región viva `#projects-status`.
- Diálogo `#project-dialog`.

**Datos** (`js/datos/proyectos.js`): ocho proyectos, ordenados por
`initProyectos()` de forma automática (el orden del array no importa):
1. En desarrollo (`fecha_inicio` sin `fecha_final`), por inicio descendente.
2. Terminados, por `fecha_final` descendente; empate, por inicio.
3. Sin fechas válidas, al final y en el orden del catálogo.
Fechas en `AAAA-MM` o `AAAA-MM-DD`. Orden actual: NaviFiber (desde
2026-11-11, en desarrollo), Doctor del Agua (2026-10-05 a 2026-11-24),
Rímac, Tumbes, Huarmey, Casma, Cansas y Chicama-Virú. Los filtros conservan
ese orden. Campos:
- `id`, `titulo`, `categoria` (etiqueta visible), `descripcionCorta`,
  `imagen` (`base`, `anchos`, `ancho`, `alto`).
- `filtro` (opcional): `interferencias` (valor por defecto),
  `desarrollo-gis` o `desarrollo-web`. «Interferencias» sustituye a
  «Infraestructura» como filtro porque el trabajo en esos proyectos fue la
  identificación, el inventario y el diagnóstico de interferencias; las
  etiquetas `categoria` («Infraestructura Vial», etc.) no cambian.
- Opcionales: `empresa`, `cliente`, `estado`, `fecha_inicio`,
  `fecha_final`, `capas`, `centro`, `zoom`.
- `caseStudy`: `tagline`, `role`, `challenge`, `contribution` (texto o
  lista), `solution[]`, `outcome`, `technologies[]`; todos opcionales.

IDs: `defensa-rio-rimac`, `drenaje-tumbes`, `via-huarmey-salaverry-viru`,
`via-casma`, `defensa-qda-cansas`, `defensa-rio-chicama-viru`,
`doctor-del-agua` y `navifiber`. Las imágenes de los dos últimos son
provisionales (`images/casos/provisional-<id>-*.webp`).

**Sección** (`js/ui/proyectos.js`, sustituye a `carrusel.js`):
- Filtros fijos (Todos, Interferencias, Desarrollo GIS, Desarrollo web);
  solo se muestran los que tienen proyectos y la barra se oculta con una
  sola categoría. Al cambiar de filtro se destaca el primer resultado.
- Destacado: un único control, `button.project-link` estirado sobre la
  tarjeta (`aria-haspopup="dialog"`), con la pastilla «Ver detalle».
- Miniaturas: botones que solo cambian el destacado (`aria-current`),
  imagen de 480 px, fila con `scroll-snap` y desplazamiento propio que
  mantiene visible la activa sin mover la página.
- La fila de miniaturas no muestra barra nativa. Se desplaza con gestos, con
  las flechas y al elegir una miniatura.
- Por debajo de 1024 px se reservan 2 líneas de título y 2 de descripción.
  Los títulos más largos crecen sin truncarse y bajan la navegación unos
  26 px por línea extra: Huarmey y Cansas en móvil, y además Tumbes y
  Chicama-Virú a 320 px. Es un movimiento aceptado por Ángel.
- DOM con `createElement`/`textContent`; `src` se asigna después de
  `srcset` y `sizes` para no descargar la variante de 800 px en móvil.

**Diálogo** (`js/ui/dialogo-proyecto.js`): oculta tagline, metadatos y
secciones sin datos, renumera las visibles y genera las listas con
`textContent`. El periodo solo se muestra con inicio y fin (NaviFiber no lo
muestra). El mapa solo aparece con `centro`; sin él no se descarga Leaflet.
Diseño sin cambios (el rediseño es la 4.3b). La imagen del diálogo ya no se
estira por debajo de 1024 px (`height: auto`; 4:3 en móvil, 16:9 en
tablet).

**Archivos relacionados:** `index.html`, `js/datos/proyectos.js`,
`js/ui/proyectos.js`, `js/ui/dialogo-proyecto.js`, `js/ui/imagenes.js`
(`DESTACADO`, `DIALOGO`), `js/mapas/*`, `css/secciones/proyectos.css`,
`css/componentes/dialogo-proyecto.css`, `images/casos/`,
`scripts/imagenes.py`, `documentos/CV-Angel-Avila-GIS.pdf`.

## 5. Decisiones aprobadas para la 4.3

- **Tipos de proyecto:** al menos dos, sin forzar un mismo esquema:
  - A) Infraestructura GIS (los proyectos profesionales actuales).
  - B) Desarrollo web y aplicaciones GIS.
- **Distribución (4.3a):** prototipo C, «proyecto destacado», elegido
  frente al carrusel de tarjetas tras comparar ambos en
  `auditoria/prototipo-43/`. **Revisada el 03-12-2026 (4.3c):** se vuelve a
  un carrusel de tarjetas con puntos. Una sola sección con filtros por tipo,
  independientes entre sí; se mantiene `--content-width: 1200px`.
- **Arquitectura:** se reutilizan los datos y el diálogo; el carrusel se
  sustituyó por `js/ui/proyectos.js`. No se duplican sistemas.
- **Campos del tipo A:** empresa y cliente, periodo y responsabilidades,
  metodología y resultados, fotografías, tecnologías y mapa cuando
  corresponda.
- **Campos del tipo B:** problema y solución, alcance y funcionalidades,
  arquitectura no confidencial, tecnologías, capturas o galería,
  repositorio público autorizado y demostración o enlace.
- **Campos opcionales:** solo se muestran con datos válidos y autorizados.
- **Mapa opcional:** si un proyecto no tiene mapa, no se descarga Leaflet.
- **Apertura del detalle:** las tarjetas de proyecto reutilizan el patrón
  `.accion-detalle` con un único control por tarjeta, en lugar de «Ver
  caso →».
- **Redacción:** el criterio de la sección 3 se aplica a proyectos y al CV.
- **Doctor del Agua** (Web GIS):
  - Tiene acuerdo de privacidad.
  - No se publica repositorio ni código.
  - Hay que revisar capturas y textos para no divulgar información
    confidencial.
- **NaviFiber** (desarrollo web):
  - Su repositorio es publicable.
  - Caso de estudio con tecnologías, arquitectura, capturas y enlaces
    autorizados.
  - No se presentan como terminadas funciones que están pendientes.
- **Proyectos actuales:** se conservan los seis.
- **CV:** se actualiza (falta Doctor del Agua y NaviFiber, y hay un hueco
  desde mayo de 2026) y conserva la ruta
  `documentos/CV-Angel-Avila-GIS.pdf`.

## 6. Pendiente en la 4.3

- **4.3b — Diseño de diálogos (prototipo 4.3b-1 terminado):**
  - **Plan:** `auditoria/plan-4.3b.md`. Si alguna parte contradice su §13,
    prevalece la §13.
  - **Informe:** `auditoria/informe-4.3b-1.md`, con decisiones, archivos,
    rondas, pruebas, medidas y observaciones.
  - **Decisiones aprobadas:**
    - D1: «Componentes del sistema», personalizable.
    - D2: títulos de apartado por filtro; «Características» en Desarrollo
      web; cambiables con `caseStudy.encabezados`.
    - D3: estados `en-desarrollo`, `entregado` y `finalizado`; Interferencias
      sin estado.
    - D4: cierre idéntico al de Servicios.
    - D5: módulo compartido de miniaturas (**reevaluar**).
    - D6: «Recursos del proyecto», solo con enlaces `https:` reales.
    - D7: «noviembre de 2026 — actualidad».
  - **Pruebas:**
    - Diálogo 44/44 en los 8 viewports.
    - Proyectos 88/88 con y sin datos temporales.
    - Cierre 8/8 y Leaflet 10/10.
    - Contraste y foco sin fallos.
    - Secciones idénticas a la base.
  - **Reducción de altura:** −18,9 % a 1280 × 720 y −12,9 % a 360 × 688.
  - **Sin cerrar:** la aprobación de Ángel y la decisión sobre las capturas
    verticales, que en móvil quedan de unos 91 px de ancho.
  - **Al trasladar:**
    - No pasan los recursos temporales: `js/datos/temporales-43b.js`, el
      gancho de `js/app.js`, `images/temporales/` y
      `scripts/temporales-43b.py`.
    - En producción ningún proyecto tendrá galería ni enlaces hasta que
      existan recursos reales.
    - Traslado, documentación y publicación van en una sola entrega, con
      autorización previa.
- **4.3c — Carrusel de tarjetas con puntos (decidido el 03-12-2026, sin
  plan):**
  - **Motivo:** una persona que no conocía el portafolio no entendió las
    miniaturas en móvil.
  - **Dirección:**
    - Carrusel horizontal de tarjetas con puntos, conservando las flechas
      circulares actuales.
    - Navegación táctil.
    - Se mantienen los filtros, el orden cronológico, los títulos
      completos, la identidad visual, la accesibilidad y la optimización
      de imágenes.
    - La galería de los diálogos se conserva.
  - **Referencias:**
    - Último commit con el carrusel de puntos: `46a0e30`, con
      `js/ui/carrusel.js`, `index.html` (líneas 495–565),
      `css/secciones/proyectos.css` (`.projects-dot`), `js/app.js` y
      `js/ui/imagenes.js` (`TARJETA`). Se eliminó en `abead1f`.
    - Prototipo A de la 4.3a, en `auditoria/prototipo-43/prototipo-a.html`,
      con `js/prototipo/carrusel-a.js`. Ya tenía filtros, puntos y un
      umbral de arrastre de 8 px.
  - **Fallos del carrusel antiguo que no deben volver:**
    - Solo «Ver caso» abría el detalle.
    - El puntero se capturaba sin umbral.
    - No tenía filtros.
  - **Reevaluar D5:** sin miniaturas en el catálogo, quizá no haga falta
    compartir `fila-miniaturas.js` con la galería.
  - **Volver a medir** la compactación por altura de la 4.3b-R.
  - **Recomendaciones del revisor (aceptadas):**
    - Usar como referencia preferente el prototipo A, sin restaurar
      archivos antiguos sin criterio.
    - D5: la lógica de miniaturas va dentro de `galeria.js`, sin módulo
      compartido, si solo la usa la galería.
    - Prototipar primero el carrusel e integrarlo con los diálogos. Después
      se trasladan ambos a producción.
    - No se reinician las rondas de revisión de los diálogos.
  - **No se implementa ni se restaura nada todavía.**
- **Corregido en la 4.3a (commit propio):** la imagen del diálogo medía
  903 px de alto por debajo de 1024 px; `height: auto` en
  `.project-dialog-image img`.
- **Adecuación legal pendiente (etapa 5):** conservar el espacio actual entre
  el campo Mensaje y el botón «Enviar mensaje»; ahí irán el aviso de política
  de privacidad y el consentimiento para el tratamiento de datos personales.
  No se implementa todavía.
- **Revisión editorial** de los ocho proyectos (Doctor del Agua y NaviFiber
  incluidos: textos, fechas e imágenes definitivas) y actualización del CV.
- **Imagen de `drenaje-tumbes`:** provisional (794 px).
- **Trabajos futuros documentados (no se implementan aún):**
  - Doctor del Agua: demo frontend independiente con datos simulados;
    reconstrucción de interfaces en Penpot para su presentación pública;
    diagramas técnicos y capturas. No publicar código ni información
    privada del cliente.
  - NaviFiber: capturas definitivas, enlace al repositorio original y al
    sitio oficial cuando se publique. Penpot solo se usó en la etapa
    inicial; no presentar un prototipado completo como entregable.
  - Geoportal de monitoreo de agua del río Rímac: proyecto académico
    propio, futura categoría Desarrollo GIS; pendiente de mejoras,
    documentación y publicación. No se incorpora todavía al catálogo.
- **Riesgo técnico:** los *popups* del mapa interpolan atributos GeoJSON
  (corregir en la etapa 8).

## 7. Metodología y restricciones

- **Roles:**
  - Claude Code planifica, coordina, redacta tareas para Codex, revisa el
    diff y verifica en el navegador. Solo hace correcciones menores.
  - Codex implementa lo autorizado.
  - ChatGPT asesora; sus dictámenes los trae Ángel.
  - Ángel aprueba cada paso y cada commit.
- **Flujo:**
  1. Plan breve.
  2. Aprobación de Ángel.
  3. Tarea a Codex: con la línea de aprobación, los archivos permitidos, los
     textos exactos y el criterio de terminado, lanzada con `< /dev/null`.
  4. Revisión del diff.
  5. Validación acotada a lo cambiado, en ambos temas y en los 8 viewports
     de referencia (ancho × alto): 1440 × 900, 1366 × 768, 1280 × 720,
     768 × 1024, 390 × 844, 375 × 812, **360 × 688** (prioritario) y
     320 × 568.
  6. Informe breve.
  7. Commit, push y *fast-forward* a `main`, solo con autorización expresa.
- **Sin ampliar el alcance:** no se repiten auditorías completas, no se
  lanzan agentes adicionales ni se proponen variantes salvo que Ángel lo
  pida.
- **Herramientas de verificación:** están en `auditoria/herramientas/`,
  fuera de git: Chrome sin interfaz controlado por CDP, sin dependencias.
  - Útiles para Proyectos: `proyectos43a.mjs` (88 pruebas). Cubre filtros
    y clasificación, orden cronológico, destacado, miniaturas, gestos,
    teclado, imágenes y Leaflet diferido. Comprueba también la estabilidad:
    los títulos de hasta 2 líneas fijan la posición y los más largos solo la
    bajan lo que ocupan sus líneas extra. Además verifica que no se recorte
    ningún texto, que la fila no tenga barra nativa y los ocho diálogos en
    cuatro anchos, con periodo y proporción de la imagen.
    Desde la 4.3b-R: `responsive43bR.mjs` (medidas y capturas de primera
    pantalla en los 8 viewports, con versiones `nombre=url`) y
    `asunto43bR.mjs` (34 pruebas del formulario con FormSubmit
    interceptado). `cdp.mjs` → `cargar()` fija 900 px de alto: para
    medir alturas, usar `Emulation.setDeviceMetricsOverride` con el alto.
    Otras herramientas: `proyectos43.mjs` (capturas de la
    sección), `dialogo.mjs` (8 pruebas), `leaflet.mjs`, `contraste.mjs` y
    `estados.mjs`. `teclado.mjs` quedó obsoleto con el carrusel.
  - Para validar cambios sin commit, servir una copia del árbol de trabajo
    en `auditoria/` (no la raíz del repositorio).
  - Se sirven con `python3 -m http.server`. Las copias base se sacan con
    `git archive HEAD | tar -x -C auditoria/base-X`.
  - Antes de medir, hay que forzar `scrollBehavior = 'auto'`.
- **Herramientas de la 4.3b** (en `auditoria/herramientas/`; uso en la
  §7 de `auditoria/informe-4.3b-1.md`):
  - `dialogo43b.mjs`: 44 pruebas del diálogo.
  - `proyectos43b.mjs`: las 88 de Proyectos; con `QUERY=?sin-temporales`,
    sin datos temporales.
  - `dialogo-cierre43b.mjs` y `leaflet43b.mjs`: sustituyen a `dialogo.mjs` y
    `leaflet.mjs`, que quedaron obsoletos porque abren la tarjeta
    destacada, NaviFiber, que no tiene mapa.
  - `medidas43b.mjs` y `unir-tramos.py`: alturas, primera pantalla y
    capturas por tramos unidas.
  - `galeria43b.mjs`: capturas y medidas de la galería.
  - `secciones43b.mjs`: secciones y diálogo de Servicios, píxel a píxel.
  - `comparacion43b.py`: genera `capturas-43b/comparacion.html`.
  - En pruebas, esperar tras `dialog.close()` antes de reabrir, porque el
    evento `close` es asíncrono.
- **Recursos de la 4.3b** (fuera de git; no se borran):
  - `auditoria/prototipo-43b/`: el prototipo.
  - `auditoria/base-43b/`: la base `6a665fe`.
  - `auditoria/capturas-43b/`: capturas, medidas JSON,
    `pruebas-finales.txt`, `comparacion.html` y `rondas/` (versiones
    intermedias).
  - `auditoria/plan-4.3b.md`, `auditoria/informe-4.3b-inventario.md` y
    `auditoria/informe-4.3b-1.md`.
  - `auditoria/tarea-etapa4.3b-1{,-r1,-r2}.md` y
    `auditoria/codex-etapa4.3b-1{,-r1,-r2}-log.txt`.
  - `auditoria/prompt-continuidad-4.3b.md`.
  - Copia comprimida: `auditoria/respaldos/43b-<fecha>.tar.gz`, con su
    `.sha256`.
  - **No ejecutar `git clean -x`:** `auditoria/` está ignorada y se
    borraría entera.
- **Observación cerrada:** la prueba 8 intermitente de `teclado.mjs`
  (`inert` del carrusel) deja de aplicar: el carrusel se eliminó en la 4.3a.
