# CONTEXTO.md — Continuidad del portafolio GEOAVILA v3

Resumen para retomar el trabajo en una conversación nueva. Actualizado el
22-12-2026 para reflejar el nuevo reparto de responsabilidades. La etapa
3b.6 se incorporó al repositorio el 20-12-2026 en `d3c49bc`. Se cerró el
22-12 tras verificar su despliegue público. La v3 se publicó el 19-12-2026 desde `main` en
2edd8ff, con la etapa 5 completa (política, formulario, consentimiento y
GA4). La próxima tarea de contenido es **NaviFiber** (sección 8).
Para el detalle de las decisiones y el registro de etapas, ver
[PLAN.md](PLAN.md); para las reglas de trabajo, [AGENTS.md](AGENTS.md).

## 1. Estado actual

- **Rama de desarrollo:** `portafolio-v3`. Se publica integrando en `main`
  por *fast-forward* cuando Ángel lo autoriza. La configuración de
  Cloudflare de `main` (f608817) se incorporó a `portafolio-v3` con el merge
  5e0c162, así que `main` puede avanzar de nuevo por *fast-forward*.
- **Publicación inicial de la v3 validada en producción (19-12-2026, hora de Lima):** portafolio v3
  desde `main` en 2edd8ff, con la etapa 5 completa. Antes (14-12-2026):
  ficha completa de Doctor del Agua y textos del diálogo a todo el ancho
  disponible; (04-12-2026): 4.3b y 4.3c.
- **Doctor del Agua:** completa. La portada 4:3 definitiva sustituyó a la
  16:9 el 14-12-2026 (sin mejoras pendientes).
- **Pendiente de Ángel:** la última comprobación de altura y distribución en
  su celular sobre la página publicada.
- **Alojamiento (desde el 15-12-2026):** el Worker `geoavila-portafolio`
  (Cloudflare Workers con Static Assets) sirve
  https://portafolio.geoavila.work/. Configuración integrada en `main` con
  f608817 sobre la versión estable 28484ee. Verificado: portada 200 por
  HTTPS y redirección de HTTP a HTTPS; URL canónica, `robots.txt` y
  `sitemap.xml`; `noindex` solo en la URL temporal de workers.dev, no en la
  portada pública. Search Console confirmó en vivo que la portada se puede
  indexar y detectó un elemento válido de Página de perfil; Bing confirmó
  que sigue indexada y que Bingbot puede rastrearla en la prueba en vivo.
  PageSpeed Insights igualó la referencia previa a GA4 (100 en las cuatro
  categorías y 2/2 en navegación agéntica, móvil y escritorio).
- **Reversión del alojamiento:** retirar la asociación del dominio al Worker
  y restaurar el registro DNS CNAME `portafolio` → `awavila03.github.io`, en
  Solo DNS y con TTL Automático. Ese registro se retiró al asociar el dominio
  al Worker; estos son sus valores documentados. GitHub Pages queda como
  respaldo.
- **Sitio publicado:** https://portafolio.geoavila.work (Cloudflare; GitHub
  Pages como respaldo, con el archivo `CNAME` del repositorio). Desde el 14-12-2026 tiene `robots.txt`,
  `sitemap.xml` (solo la URL canónica; con cada cambio significativo de contenido, actualizar
  `lastmod` como `AAAA-MM-DD` y el `dateModified` del JSON-LD en ISO 8601
  con hora y zona, tomada de ese commit con `git log -1 --format=%cI`) y
  JSON-LD con `sameAs`. Ángel
  configura Search Console y Bing Webmaster Tools.
- **PageSpeed Insights (14-12-2026, referencia previa a Google Analytics):**
  100 / 96 / 100 / 100 (rendimiento, accesibilidad, prácticas, SEO) en
  móvil y escritorio; LCP 1,1 s móvil y 0,3 s escritorio; CLS ≤ 0,005.
  Corregido después el contraste de «Ver detalle» en tema claro y
  recomprimida `drenaje-tumbes` (calidad 82).
- **Referencia definitiva previa a Google Analytics (14-12-2026, commit
  28484ee):** 100/100 en rendimiento, accesibilidad, prácticas
  recomendadas y SEO, y navegación agéntica 2/2, en móvil y escritorio.
  Etapa de optimización y accesibilidad cerrada.
- **Etapa 5: 5.1–5.2 completadas y publicadas el 19-12-2026,** con
  `privacidad.html`, casilla de consentimiento obligatoria y desmarcada,
  evidencia `consentimiento=Aceptado` y `version_politica`, y enlace en el
  pie. El formulario usa Web3Forms (`api.web3forms.com/submit`, `access_key`
  pública en el HTML) en lugar de FormSubmit. Verificado con 49 pruebas
  simuladas y un envío real desde Live Server: entrega en Gmail, Reply-To
  correcto, registro en Submissions y ambos campos de consentimiento. El
  envío real usó el asunto general; el asunto por servicio solo se verificó
  en simulación. El tiempo de respuesta no se midió.
- **Retención de Web3Forms:** aclarada con su soporte (30 días en sistemas
  activos y hasta tres meses más en copias de seguridad). El inventario de
  los puntos donde debe coincidir la fecha de la política está en PLAN.md.
- **5.3 (completada y publicada el 19-12-2026; commit 3655305):** aviso no modal «Analítica del sitio» y «Preferencias
  de cookies» en ambas páginas. La decisión dura 180 días y es
  independiente del tema y del formulario. Validación: 82 de 82 pruebas,
  sin solicitudes a GA4. A 320 px los enlaces legales se apilan; mientras
  el aviso está abierto se reserva espacio al final para que el pie siga
  accesible.
- **5.4 (completada y publicada el 19-12-2026; commit cce798f):**
  GA4 (`G-N1JC3LLYE8`) conectado al consentimiento con Consent Mode básico,
  cookies `portafolio_ga*` solo en el host (180 días), URLs limpias y
  eventos propios. Al retirar: sin eventos nuevos, cookies borradas y
  recarga solo si se guarda el rechazo o se elimina la aceptación; un lote
  ya en cola puede salir. Etiqueta del 19-12-2026 sin vistas por historial
  ni datos proporcionados por usuarios. Validación: 51 de 51 pruebas
  interceptadas, 82/82 de consentimiento y 49/49 de Web3Forms.
- **5.5 (cerrada y validada en producción el 19-12-2026, hora de Lima):**
  v3 publicada desde `main` en 2edd8ff. `/privacidad` respondió 200 y
  `/privacidad.html` redirigió a `/privacidad`. Web3Forms entregó el envío
  sin JavaScript con el consentimiento y la versión vigente de la política,
  y devolvió a `/#contact`. GA4 respetó la aceptación y la retirada;
  DebugView mostró `page_view` y `ver_proyecto` con
  `id_proyecto=navifiber`.
- **3b.6 (20-12-2026, commit d3c49bc):** imagen Open Graph definitiva,
  `images/social-preview-v4.png` (PNG, 1200 × 630, 46 010 bytes), copia
  exacta de
  `06-entregables/04-redes/open-graph/geoavila-open-graph-1200x630.png` de
  `geoavila-identidad` (commit ac47107). SHA-256:
  `d16e498ac1ebbbc86aca2528fefc9315cdfa01f4194071439434431cb22e8446`.
  La usan Open Graph, X y el JSON-LD. `images/social-preview.jpg` se
  conserva para las vistas previas ya compartidas.
  - Según confirmó Ángel, Claude Code comprobó la publicación y Ángel
    validó personalmente la vista previa en WhatsApp móvil.
  - El 22-12-2026 Codex verificó por separado la portada y el PNG en
    producción (HTTP 200), los metadatos Open Graph y X, la imagen del
    JSON-LD y la coincidencia exacta del PNG con el repositorio. Se cierra
    la 3b.6 sin repetir la prueba en WhatsApp.
- **Secciones cerradas:** Inicio, Sobre mí, Servicios y Contacto. La sección
  Proyectos (catálogo y diálogo) queda cerrada en estructura y diseño; lo
  que sigue es contenido.
- **Etapas completadas:** 0, 1a, 1b, 2a, 2b, 3 (3.1–3.4), 3b.1–3b.4.2 (en el
  repositorio de identidad), 3b.5, 3b.6, 4.1, 4.2, cierre de Inicio, Sobre mí y
  Servicios, 4.3a, 4.3b-R, 4.3b, 4.3c, 5 (5.1–5.5, 19-12-2026), 6
  (Cloudflare, 15-12-2026) y 9a (v3 publicada y validada el 19-12-2026, hora
  de Lima, con 2edd8ff; evidencia en la 5.5). Ver PLAN.md.
- **Siguiente:** contenido de NaviFiber (sección 8). Luego: las demás fichas
  de proyecto → CV.
- **Pendiente tras publicar:** validación legal de privacidad.
- **Propuesta pendiente de aprobación:** animaciones (propuesta visual); no
  se implementa hasta que Ángel la apruebe.
- **Postergadas, no canceladas:** 3b.4.3–3b.4.5, 7 (libro de
  reclamaciones), 8 (mapas con GeoJSON y COG) y 9b (auditoría definitiva).

## 2. Arquitectura técnica vigente

- **Base:** HTML, CSS y JavaScript vanilla, sin frameworks, build ni CDN.
  Rutas relativas. Las librerías se guardan en `js/vendor/` y
  `css/vendor/`; las fuentes Work Sans y Righteous son WOFF2 locales.
- **JavaScript:** ES modules. `js/app.js` inicia `js/ui/*` (menú, tema,
  servicios, carrusel de proyectos, diálogos, galería, contacto e imágenes). Los catálogos están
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
- **Consentimiento de analítica:** `js/consentimiento/estado-analitica.js`
  guarda y valida la decisión (`geoavila-consentimiento-analitica`, 180
  días) y la expone con `obtenerEstadoAnalitica()`,
  `alCambiarConsentimiento()` y el evento
  `geoavila:consentimiento-analitica`; `js/ui/aviso-analitica.js` crea el
  aviso y el botón «Preferencias de cookies»; `js/consentimiento/analitica-ga4.js`
  carga GA4 solo tras aceptar y lo detiene al retirar el consentimiento.
- **Formulario:** `js/ui/contacto.js` envía a Web3Forms con `fetch` (JSON,
  límite de 15 s, sin reintentos) y distingue éxito, rechazo y envío sin
  confirmar; sin JS queda el POST HTML del `action`.
- **Imágenes:** WebP responsivas generadas con `scripts/imagenes.py`, a 480,
  800 y 1200 px.
- **Iconos:** Font Awesome Free 6.1.2 locales, en línea o en el sprite
  `images/iconos/servicios.svg`.
- **Contratos que no se rompen:** el archivo `CNAME` del repositorio
  (respaldo de GitHub Pages),
  `wrangler.jsonc`, `.assetsignore` y `_headers` (Cloudflare), metadatos
  canónicos, Open Graph y X, los seis IDs originales de Interferencias, la ruta del CV
  (`documentos/CV-Angel-Avila-GIS.pdf`), la de `images/social-preview-v4.png`
  y los favicons (ver PLAN.md).

## 3. Identidad visual y criterios de diseño aprobados

- **Identidad:** logotipo, favicons e imagen Open Graph de GEOAVILA,
  aprobados (3b.5; imagen Open Graph vigente, 3b.6). No se rediseñan.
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
- **Patrón de tarjeta con detalle:**
  - **Servicios (desde la 4.2):** un único control por tarjeta, el botón del
    título estirado sobre toda la tarjeta; pastilla decorativa
    `.accion-detalle` («Ver detalle», acento al 12 %, 16 % en *hover* y
    foco); foco en la tarjeta con `:has(:focus-visible)`.
  - **Proyectos (desde la 4.3c, decisión de Ángel):** el único control es
    el propio «Ver detalle» (`button.project-link.accion-detalle`, nombre
    «Ver detalle de {título}», área táctil ampliada a unos 44 px). La
    imagen, el título y la descripción no abren el diálogo.
- **Diálogos:** `<dialog>` nativo. El foco vuelve al disparador al cerrar y
  `body.dialog-open` bloquea el desplazamiento de la página. Se cierra con
  la X, Escape o un clic en el fondo exterior.

## 4. Sección Proyectos: estructura actual (desde la 4.3c)

**Marcado** (`index.html`, `<section id="projects">`):
- Encabezado «Proyectos» y la descripción: «Trabajos que reflejan mi
  trayectoria profesional en infraestructura, programación y desarrollo
  tecnológico.»
- Filtros `#projects-filters` (ocultos con una sola categoría), carrusel
  `.projects-carousel` (`role="region"`, `aria-roledescription="carrusel"`)
  con `.projects-viewport > #projects-list`, navegación `.projects-nav`
  (anterior · `#projects-pagination` · `#projects-counter` alternativo ·
  siguiente) y región viva `#projects-status`.
- Diálogo `#project-dialog`.

**Carrusel** (`js/ui/proyectos.js`, `initCarruselProyectos`):
- 1 tarjeta por página por debajo de 768 px, 2 entre 768 y 1023 px y 3
  desde 1024 px. Tarjetas verticales (imagen 16:10; 21:9 o 2:1 en pantallas
  bajas) en una fila flex: todas miden lo que la más alta y la navegación no
  se mueve entre páginas. Títulos y descripciones completos.
- Puntos de 24 × 24 px (uno por página, `aria-current`), flechas que se
  deshabilitan en los extremos, todo centrado. Contador «n / N» solo si los
  puntos no caben.
- Deslizamiento táctil y arrastre con ratón con umbral de 8 px, cambio de
  página con más de 40 px, límites en los extremos y supresión del clic
  posterior al arrastre.
- `inert` fuera de la página visible; la última página se alinea al final.
- Se abre el diálogo solo con «Ver detalle».
- Imágenes con `TARJETA` (`js/ui/imagenes.js`), `loading="lazy"`; `src` se
  asigna después de `srcset` y `sizes`.

**Datos** (`js/datos/proyectos.js`): ocho proyectos ordenados por
`initProyectos()` (en desarrollo primero; después terminados por
`fecha_final` descendente; sin fechas, al final). Orden actual: NaviFiber,
Doctor del Agua, Rímac, Tumbes, Huarmey, Casma, Cansas y Chicama-Virú.
IDs: `navifiber`, `doctor-del-agua`, `defensa-rio-rimac`, `drenaje-tumbes`,
`via-huarmey-salaverry-viru`, `via-casma`, `defensa-qda-cansas` y
`defensa-rio-chicama-viru`. Campos que usa hoy el sitio (todos los
opcionales se ocultan si faltan):
- **Tarjeta:** `id`, `titulo`, `categoria` (etiqueta visible),
  `descripcionCorta`, `imagen` (`base`, `anchos`, `ancho`, `alto` y
  opcional `encuadre: "contain"` para ver completa la portada del diálogo,
  que por defecto recorta con `cover`; hoy no lo usa ningún proyecto) y
  `filtro`
  (`interferencias` por defecto, `desarrollo-gis` o `desarrollo-web`).
- **Metadatos:** `fecha_inicio`, `fecha_final` (`AAAA-MM` o `AAAA-MM-DD`; se
  muestran como mes y año; sin `fecha_final` y con `estado: "en-desarrollo"`
  se lee «… — actualidad»), `estado` (`en-desarrollo` | `entregado` |
  `finalizado`; Interferencias sin estado por ahora), `cliente`, `empresa` y
  `caseStudy.role`.
- **Narrativa** (`caseStudy`): `tagline` (descripción general), `challenge`,
  `contribution` (texto o lista), `solution[]`, `outcome`, `technologies[]`
  y `encabezados` para cambiar los títulos por proyecto. Títulos por
  defecto: «El reto», «Mi aporte», «Solución GIS» / «Componentes del
  sistema» (Desarrollo GIS) / «Características» (Desarrollo web),
  «Resultados» y «Tecnologías».
- **Mapa:** `centro`, `zoom` y `capas`; sin `centro` no se descarga Leaflet.
- **Galería** (`galeria[]`, solo Doctor del Agua por ahora): cada imagen con
  `base`, `anchos`, `ancho`, `alto`, `alt` (obligatorio; sin él se descarta)
  y opcionales `pie` y `encuadre` (`contain` por defecto; `cover` solo para
  fotografías). Va antes del reto si no hay mapa y después de Resultados si
  lo hay. Marco 16:9 de altura fija con `contain`; pie centrado bajo la
  imagen y, debajo, miniaturas y contador; con una sola imagen no hay
  controles.
- **Recursos del proyecto** (`enlaces[]`, solo Doctor del Agua por ahora):
  `{ tipo, url, etiqueta? }` con `tipo` `demo` | `repositorio` | `sitio` |
  `prototipo` («Demo interactiva», «Repositorio», «Sitio web», «Prototipo de
  diseño»; `etiqueta` sustituye ese texto); solo URL `https:`; se abren en
  otra pestaña. `notaEnlaces` (opcional) añade una nota bajo los enlaces.
- **Textos del diálogo:** párrafos, listas y nota ocupan todo el ancho
  interior (sin el límite de 70 caracteres desde el 14-12-2026).
- **Geometría del diálogo (cerrada el 14-12-2026):** radio del diálogo
  16 px en móvil y 36 px desde 768 px; portada con `--radius-large`
  (28 px); botón de cierre circular de 44 × 44 px, retraído 6 px de los
  bordes superior y derecho (concéntrico con la portada desde 1024 px) y
  fijo durante el desplazamiento.

**Imágenes:** WebP en `images/casos/<base>-<ancho>.webp` a 480, 800 y 1200
px, generadas con `scripts/imagenes.py` (originales fuera del repositorio,
en `~/Respaldos/geoavila-imagenes-originales-2026-11-29/`). La de
`navifiber` es provisional (`images/casos/provisional-navifiber-*.webp`) y
la de `drenaje-tumbes` también (794 px). Doctor del Agua (portada y
galería) tiene además la variante 1920 px, copia exacta del WebP original
(originales en `~/Proyectos/portafolio-capturas/doctor-del-agua/salida/
redisenio-final/portafolio/final/`); 480/800/1200 se derivaron de él con
calidad 92, fuera de `scripts/imagenes.py`.

**Archivos:** `index.html`, `js/datos/proyectos.js`, `js/ui/proyectos.js`,
`js/ui/dialogo-proyecto.js`, `js/ui/galeria.js`, `js/ui/imagenes.js`
(`TARJETA`, `DIALOGO`, `GALERIA`), `js/mapas/*`,
`css/secciones/proyectos.css`, `css/componentes/dialogo-proyecto.css`,
`css/componentes/galeria.css`, `images/casos/`, `scripts/imagenes.py`,
`documentos/CV-Angel-Avila-GIS.pdf`.

## 5. Decisiones aprobadas para la 4.3

- **Tipos de proyecto:** al menos dos, sin forzar un mismo esquema:
  - A) Infraestructura GIS (los proyectos profesionales actuales).
  - B) Desarrollo web y aplicaciones GIS.
- **Distribución (4.3a):** prototipo C, «proyecto destacado», elegido
  frente al carrusel de tarjetas tras comparar ambos en
  `auditoria/prototipo-43/`. **Revisada y publicada en la 4.3c:** carrusel
  de tarjetas con puntos. Una sola sección con filtros por tipo,
  independientes entre sí; se mantiene `--content-width: 1200px`.
- **Arquitectura:** un solo catálogo y un solo diálogo; `js/ui/proyectos.js`
  dibuja el carrusel. No se duplican sistemas.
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
- **Proyectos de Interferencias:** se conservan los seis originales.
- **CV:** se actualiza (falta Doctor del Agua y NaviFiber, y hay un hueco
  desde mayo de 2026) y conserva la ruta
  `documentos/CV-Angel-Avila-GIS.pdf`.

## 6. Pendiente en la 4.3

- **Contenido de las fichas de proyecto:** siguiente conversación (sección
  8). Doctor del Agua está completa.
- **Actualización del CV:** falta Doctor del Agua y NaviFiber y hay un hueco
  desde mayo de 2026; conserva la ruta `documentos/CV-Angel-Avila-GIS.pdf`.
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

Rige [AGENTS.md](AGENTS.md). Ángel es el propietario, decide, aprueba el
alcance y valida el resultado. ChatGPT se ocupa de la arquitectura, la
asesoría de diseño, la planificación estratégica y la revisión técnica
independiente. Codex inspecciona el repositorio, detalla el plan técnico,
implementa, prueba y actualiza la documentación.

- **Flujo por etapa**
  1. Presentar objetivo, archivos, textos aprobados y criterios verificables.
  2. Esperar la aprobación de Ángel.
  3. Codex ejecuta directamente lo aprobado con las skills pertinentes.
  4. Revisar el diff y comprobar los criterios de aceptación.
  5. Para cambios en la interfaz, validar lo cambiado en ambos temas y en los 8 viewports
     de referencia (ancho × alto): 1440 × 900, 1366 × 768, 1280 × 720,
     768 × 1024, 390 × 844, 375 × 812, **360 × 688** (prioritario) y
     320 × 568.
  6. Presentar resultados y pendientes para revisión de ChatGPT y validación de Ángel.
  7. Commit, push y *fast-forward* a `main`, solo con autorización expresa.
- **Sin ampliar el alcance:** no se repiten auditorías completas, no se
  lanzan agentes adicionales ni se proponen variantes salvo que Ángel lo
  pida.
- **Herramientas de verificación:** en `auditoria/herramientas/`, fuera de
  git: Chrome sin interfaz controlado por CDP, sin dependencias.
  - **Vigentes para Proyectos (4.3c):**
    - `carrusel43c.mjs` (165 pruebas): estructura, páginas y puntos en los 8
      viewports, rango visible e `inert`, flechas en los extremos, foco,
      gestos táctiles y de ratón, filtros, red de imágenes, movimiento
      reducido, Leaflet diferido y los 8 diálogos. `QUERY=?sin-temporales`
      para el prototipo.
    - `primera43c.mjs`: primera pantalla tras saltar a `#projects` en los 8
      viewports, en todas las páginas y filtros, más capturas.
    - `abrir-proyecto.mjs`: ayudante que abre un proyecto desde el catálogo
      (sirve con miniaturas y con carrusel); lo usan las de la 4.3b.
  - **Diálogo (4.3b):** `dialogo43b.mjs` (44 pruebas; necesita los datos
    temporales del prototipo para la galería y los recursos),
    `dialogo-cierre43b.mjs` (8), `leaflet43b.mjs` (10, pide carpeta de
    capturas), `medidas43b.mjs`, `galeria43b.mjs` y `secciones43b.mjs`
    (secciones y diálogo de Servicios píxel a píxel).
  - **Generales:** `contraste.mjs`, `estados.mjs`, `responsive43bR.mjs`,
    `asunto43bR.mjs` (asunto del formulario, aún con FormSubmit) y
    `web3forms.mjs` (49 pruebas del envío con respuestas simuladas y POST
    nativo sin JS) y `consentimiento53.mjs` (82 pruebas del aviso y las
    preferencias; pide la URL base y admite `CAPTURAS`) y `ga4-54.mjs` (51
    pruebas de GA4 con la etiqueta y la recogida interceptadas; uso
    `node ga4-54.mjs <puerto> <ruta-gtag.js>`). `cdp.mjs` →
    `cargar()` admite `{ alto }`; para medir alturas, fijar siempre el alto.
  - **Obsoletas (historial):** `proyectos43a.mjs`, `proyectos43b.mjs`,
    `dialogo.mjs`, `leaflet.mjs`, `teclado.mjs`. Originales de las
    herramientas adaptadas en `herramientas/respaldo-43b/`.
  - Para validar cambios sin commit, servir una copia del árbol de trabajo
    en `auditoria/` (`git ls-files -c -o --exclude-standard | tar …`),
    nunca la raíz del repositorio. Se sirven con `python3 -m http.server`;
    antes de medir, forzar `scrollBehavior = 'auto'`; esperar tras
    `dialog.close()` antes de reabrir.
- **Recursos de la 4.3b y la 4.3c** (fuera de git; no se borran):
  - `auditoria/prototipo-43b/` y `auditoria/prototipo-43c/` (este con los
    datos temporales: `js/datos/temporales-43b.js`, `images/temporales/`,
    activos salvo con `?sin-temporales`; sirven de banco de pruebas para
    galerías y recursos), `auditoria/base-43b/` (base `6a665fe`).
  - `auditoria/capturas-43b/` y `auditoria/capturas-43c/` (registros,
    capturas, versiones previas de los archivos de cada ronda).
  - Planes, informes y tareas: `auditoria/plan-4.3b.md`,
    `auditoria/informe-4.3b-1.md`, `auditoria/informe-4.3c-1.md`,
    `auditoria/tarea-etapa4.3b-1*.md`, `auditoria/tarea-etapa4.3c-1*.md` y
    los registros `auditoria/codex-etapa4.3{b,c}-1*-log.txt`.
  - Copia comprimida de la 4.3b: `auditoria/respaldos/43b-2026-12-03.tar.gz`
    y `~/Respaldos/GEOAVILA/`, con su `.sha256`.
  - **No ejecutar `git clean -x`:** `auditoria/` está ignorada y se
    borraría entera.

## 8. Siguiente conversación: contenido de las fichas de proyecto

**Próxima tarea:** NaviFiber.

**Alcance:** solo contenido de los ocho proyectos (y, si Ángel lo decide,
alta del geoportal académico del Rímac). La estructura, el diseño del
carrusel y del diálogo y el código no se reabren salvo error.

**Qué se trabaja por proyecto** (campos en la sección 4):
- Descripciones: `descripcionCorta` de la tarjeta, `caseStudy.tagline`,
  reto, aporte, solución o componentes, resultados y rol. Redacción humana,
  precisa y con actividades concretas (sección 3); los textos aprobados se
  copian literalmente.
- Metadatos: cliente, empresa, fechas y `estado` (decidir si Interferencias
  lo lleva).
- Imagen de portada definitiva: sustituir las provisionales de NaviFiber,
  `drenaje-tumbes`; variantes 480/800/1200 con `scripts/imagenes.py`.
- Galerías reales (`galeria[]`): `alt` obligatorio, pies opcionales,
  `encuadre: "cover"` solo para fotos. Las capturas móviles verticales
  conviene agruparlas en una imagen horizontal (en móvil quedan de unos
  91 px de ancho).
- Tecnologías (`technologies[]`) y, en NaviFiber, «Características»
  (`solution`), hoy vacío.
- Enlaces reales (`enlaces[]`, solo `https:`): repositorio y sitio de
  NaviFiber cuando estén publicados. Doctor del Agua enlaza las tres
  aplicaciones públicas del cliente, con nota de confidencialidad.

**Restricciones:**
- Doctor del Agua: acuerdo de privacidad. No publicar código, datos,
  capturas ni textos con información confidencial del cliente.
- NaviFiber: no presentar como terminadas funciones pendientes; Penpot solo
  se usó al inicio.
- No hay enlaces ficticios ni recursos temporales en producción.
- Inicio, Sobre mí, Servicios y Contacto cerrados. Política de privacidad
  publicada el 19-12-2026 (versión 1.0).
- Flujo de AGENTS.md: plan → OK de Ángel → Codex → revisión → commit solo
  cuando Ángel lo pida.

**Cómo probar:** cargar el contenido nuevo primero en una copia del árbol en
`auditoria/` y pasar `carrusel43c.mjs` (los títulos largos cambian la altura
de todas las tarjetas: revisar la primera pantalla a 360 × 688 con
`primera43c.mjs`) y `dialogo-cierre43b.mjs`. Para ver galerías y recursos
reales, abrir los diálogos en los 8 viewports; `dialogo43b.mjs` depende de
los datos temporales del prototipo.
