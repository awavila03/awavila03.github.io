# CONTEXTO.md — Continuidad del portafolio GEOAVILA v3

Resumen para retomar el trabajo en una conversación nueva. Actualizado el
02-12-2026, antes de iniciar la **etapa 4.3 — Proyectos**. Para el detalle
de las decisiones y el registro de etapas, ver [PLAN.md](PLAN.md); para las
reglas de trabajo, [AGENTS.md](AGENTS.md).

## 1. Estado actual

- **Rama de desarrollo:** `portafolio-v3`. Se publica integrando en `main`
  por *fast-forward* cuando Ángel lo autoriza.
- **Último commit funcional publicado:** `8b4181d` («Optimiza el contenido y
  la distribución de indicadores de Sobre mí»). Después solo hay un commit
  documental. `main`, `portafolio-v3` y sus remotas están sincronizadas.
- **Sitio publicado:** https://portafolio.geoavila.work (GitHub Pages con
  `CNAME`).
- **Secciones cerradas:** Inicio, Sobre mí y Servicios. No se reabren salvo
  que Ángel lo pida.
- **Etapas completadas:** 0, 1a, 1b, 2a, 2b, 3 (3.1–3.4), 3b.1–3b.4.2 (en el
  repositorio de identidad), 3b.5, 4.1, 4.2 y los ajustes de cierre de
  Inicio, Sobre mí y Servicios.
- **Siguiente:** 4.3 (Proyectos, contenido profesional y CV) → 5 (política
  de privacidad) → 9a (validación y publicación final).
- **Postergadas, no canceladas:** 3b.4.3–3b.4.5, 6 (Cloudflare), 7 (libro de
  reclamaciones), 8 (mapas con GeoJSON y COG) y 9b (auditoría definitiva).

## 2. Arquitectura técnica vigente

- **Base:** HTML, CSS y JavaScript vanilla, sin frameworks, build ni CDN.
  Rutas relativas. Las librerías se guardan en `js/vendor/` y
  `css/vendor/`; las fuentes Work Sans y Righteous son WOFF2 locales.
- **JavaScript:** ES modules. `js/app.js` inicia `js/ui/*` (menú, tema,
  servicios, carrusel, diálogos, contacto e imágenes). Los catálogos están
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

## 4. Sección Proyectos: estructura actual

**Marcado** (`index.html`, `<section id="projects">`):
- Encabezado con «Proyectos» y la descripción: «Estos proyectos muestran
  cómo he aplicado GIS ante distintos retos de infraestructura, equipos de
  trabajo y condiciones de campo.»
- Carrusel (`.projects-carousel`, `#projects-list`) con flechas e
  indicadores.
- Diálogo `#project-dialog`.

**Datos** (`js/datos/proyectos.js`): seis proyectos profesionales de
infraestructura, ordenados por `fecha_final` de más reciente a más antiguo.
Cada proyecto tiene estos campos:
- `id`, `titulo`, `categoria`, `empresa`, `cliente`, `descripcionCorta`.
- `imagen`: `base`, `anchos`, `ancho` y `alto`.
- `caseStudy`: `role`, `tagline`, `challenge`, `contribution`,
  `solution[]`, `outcome` y `technologies[]`.
- `capas`, `centro` y `zoom`.
- `fecha_inicio` y `fecha_final`.

Los seis IDs son: `defensa-rio-rimac`, `drenaje-tumbes`,
`via-huarmey-salaverry-viru`, `via-casma`, `defensa-qda-cansas` y
`defensa-rio-chicama-viru`.

**Tarjeta** (`js/ui/carrusel.js`):
- Muestra imagen, número, categoría, título, descripción corta y el botón
  «Ver caso →».
- Se genera con plantillas `innerHTML` a partir del catálogo local.
- El carrusel muestra 1, 2, 3 o 4 tarjetas según el ancho (4 desde
  1280 px). Funciona con arrastre, flechas e indicadores, y usa `inert`
  para las tarjetas no visibles.

**Diálogo** (`js/ui/dialogo-proyecto.js`):
- Muestra el `tagline` y el rol, y las secciones de reto, aporte, solución,
  resultado y tecnologías.
- Incluye un mapa de Leaflet (`renderProjectMap`), que se carga de forma
  diferida.

**Archivos relacionados:**
- `index.html` (sección y diálogo)
- `js/datos/proyectos.js`
- `js/ui/carrusel.js`
- `js/ui/dialogo-proyecto.js`
- `js/ui/imagenes.js`
- `js/mapas/cargar-leaflet.js`
- `js/mapas/mapa-proyecto.js`
- `css/secciones/proyectos.css`
- `css/componentes/dialogo-proyecto.css`
- `images/casos/`
- `scripts/imagenes.py`
- `documentos/CV-Angel-Avila-GIS.pdf`

## 5. Decisiones aprobadas para la 4.3

- **Tipos de proyecto:** al menos dos, sin forzar un mismo esquema:
  - A) Infraestructura GIS (los proyectos profesionales actuales).
  - B) Desarrollo web y aplicaciones GIS.
- **Arquitectura:** se reutilizan los datos, el carrusel y el diálogo
  actuales. No se duplican sistemas ni se refactoriza todo sin
  justificarlo.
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

## 6. Propuestas y decisiones pendientes para la 4.3

Nada de esta sección está aprobado todavía.

- **Distribución:**
  - Opciones: catálogo con categorías y filtros, dos grupos en una misma
    sección (preferencia inicial: una sola sección) u otra distribución con
    ventajas claras.
  - Hay que evaluar el comportamiento responsive, la exploración y la
    claridad.
- **Ancho de la sección:** decidir si Proyectos necesita un ancho distinto
  de 1200 px. Solo si el diseño lo justifica.
- **Carrusel:** decidir si se mantiene, y cómo, con dos tipos de proyecto.
- **Esquema de datos:** cómo representar los campos del tipo B sin romper
  los seis IDs ni el diálogo actual.
- **Contenido de los proyectos nuevos:** textos, capturas y enlaces
  definitivos de Doctor del Agua y NaviFiber, que debe aportar Ángel.
- **Descripción de la sección:** el texto actual habla solo de
  infraestructura; habría que revisarlo si se incorporan desarrollos.
- **Imagen de `drenaje-tumbes`:** es provisional (794 px). Ángel aportará
  una mejor, a la que se aplicará `scripts/imagenes.py`.
- **Riesgo técnico a considerar, sin decisión tomada:**
  - Las tarjetas se generan con `innerHTML`, y los *popups* del mapa
    interpolan atributos GeoJSON. Esto último debe corregirse en la etapa 8.
  - Si la 4.3 añade enlaces o textos externos, conviene generarlos con
    `textContent` o atributos asignados por DOM.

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
  5. Validación acotada a lo cambiado, con capturas en ambos temas a 1280,
     375 y 320 px.
  6. Informe breve.
  7. Commit, push y *fast-forward* a `main`, solo con autorización expresa.
- **Sin ampliar el alcance:** no se repiten auditorías completas, no se
  lanzan agentes adicionales ni se proponen variantes salvo que Ángel lo
  pida.
- **Herramientas de verificación:** están en `auditoria/herramientas/`,
  fuera de git: Chrome sin interfaz controlado por CDP, sin dependencias.
  - Útiles para la 4.3: `dialogo.mjs` (8 pruebas del diálogo de proyecto),
    `teclado.mjs`, `leaflet.mjs`, `contraste.mjs` y `estados.mjs`.
  - Se sirven con `python3 -m http.server`. Las copias base se sacan con
    `git archive HEAD | tar -x -C auditoria/base-X`.
  - Antes de medir, hay que forzar `scrollBehavior = 'auto'`.
- **Observación abierta para la 9a:** la prueba 8 de `teclado.mjs` (`inert`
  del carrusel con movimiento reducido) falló una vez de forma
  intermitente. No se ha reproducido.
