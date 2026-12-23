# PLAN.md — Portafolio GeoAvila v3

Ángel, propietario del proyecto, decide, aprueba cada etapa y valida su
resultado. ChatGPT se encarga de la arquitectura, la asesoría de diseño,
la planificación estratégica y la revisión técnica independiente. Codex
inspecciona el repositorio, detalla el plan técnico, implementa, prueba y
mantiene la documentación. El flujo vigente se define en [AGENTS.md](AGENTS.md).

Origen: auditoría de noviembre de 2026 (`auditoria/informe-codex.md`, local y
fuera de git) revisada por Claude Code.

---

## Objetivo

1. Reorganizar el sitio en ES modules y CSS por capas sin cambiar su aspecto.
2. Corregir accesibilidad, contraste, tema y rendimiento.
3. Integrar la identidad visual de GEOAVILA.
4. Un único posicionamiento profesional (GIS + desarrollo), servicios
   profesionales y proyectos de infraestructura y de desarrollo.
5. Publicar una política de privacidad y la nueva versión. GitHub aloja el
   repositorio y Cloudflare Workers con Static Assets sirve el portafolio.
6. Después de publicar: identidad pendiente, libro de
   reclamaciones y mapas por proyecto con GeoJSON y COG.

## Estado vigente al 22-12-2026

- Desarrollo en `portafolio-v3` y producción desde `main`. Cloudflare Workers
  con Static Assets sirve el sitio desde la etapa 6. GitHub Pages queda como
  respaldo y se conserva el archivo `CNAME`.
- 4.3b y 4.3c cerradas y publicadas el 04-12. La etapa 5 completa, incluidas
  5.1 y 5.2, se publicó el 19-12. Se cerraron 5.5 y 9a con la validación
  en producción de `2edd8ff`. Sigue pendiente la validación legal de privacidad.
- 3b.6 publicada en `d3c49bc` el 20-12 y cerrada el 22-12 tras comprobar
  la imagen y sus metadatos en producción.
- Sigue la 4.3 de contenido. Primero NaviFiber, después las demás fichas
  pendientes y el CV. Doctor del Agua y el diseño del catálogo y los
  diálogos están cerrados. Ver [CONTEXTO.md](CONTEXTO.md).

### Antecedentes históricos

> **Estado del repositorio (03-12-2026):** rama de desarrollo
> `portafolio-v3`; último commit funcional publicado: 4.3b-R; `main`,
> `portafolio-v3` y sus remotas sincronizadas; sitio publicado en
> https://portafolio.geoavila.work (GitHub Pages, `CNAME`). Inicio, Sobre mí
> y Servicios están cerrados. La 4.3a (sección Proyectos) está completada
> y publicada. La 4.3b-R (optimización responsive vertical y simplificación
> de contenidos) está publicada y cerrada tras la validación de Ángel en su
> celular; sigue la 4.3b (diseño de diálogos). El contexto para retomar el
> trabajo está en [CONTEXTO.md](CONTEXTO.md).

> **Reorganización del 30-11-2026 (Ángel):** prioridad a terminar y publicar
> la v3 en GitHub Pages sin ampliar el alcance. Ver «Orden de trabajo» en
> Etapas. Las etapas postergadas no están canceladas.

---

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Tema claro/oscuro | Por defecto sigue al sistema (`prefers-color-scheme`); la elección del usuario se guarda y tiene prioridad. Sin parpadeo al cargar. |
| Color de CTA | Un solo verde de marca, con tokens de texto, enlace, foco y botón definidos por tema. Sin segundo color. |
| Curvas de nivel del hero | Se mantienen, con el SVG simplificado (hoy 75 KB) y menor intensidad. |
| Perfiles | ~~Selector de dos perfiles con `?perfil=`~~ **Descartado (30-11-2026):** un único posicionamiento que integra GIS y desarrollo. Sin selector, sin `?perfil=`, sin persistencia ni contenidos duplicados. Título: «Especialista y desarrollador GIS» (4.1). |
| Servicios | Sección de servicios en lugar de Workflow: seis servicios más «Soluciones GIS integrales» destacada (etapa 4.2, cerrada). |
| Anchos y alturas | Se mantiene el ancho máximo de los contenedores (`--content-width: 1200px`); otro ancho para Proyectos solo si su diseño lo justifica. No se fuerza que una sección quepa en una pantalla móvil a costa de la legibilidad. |
| Proyectos | Una sección con al menos dos tipos (infraestructura GIS; desarrollo web y aplicaciones GIS) y campos opcionales por tipo (etapa 4.3). La 4.3c sustituyó el proyecto destacado con miniaturas de la 4.3a por el carrusel de tarjetas con puntos. Se mantienen los filtros independientes (Interferencias, Desarrollo GIS, Desarrollo web) que solo aparecen si tienen proyectos; `filtro` opcional en el catálogo, `interferencias` por defecto (el trabajo en infraestructura fue la identificación, el inventario y el diagnóstico de interferencias). Orden cronológico automático: en desarrollo primero (por inicio), luego terminados (por fin; empate, por inicio) y sin fechas al final. |
| Identidad | Recursos aprobados en `geoavila-identidad/06-entregables/`; no se rediseñan. Solo se copian los necesarios, con procedencia y SHA-256 (etapa 3b.5). |
| Leaflet | Se conserva; se carga solo al abrir un proyecto (después de modularizar). |
| Imágenes sin uso | Se borran `images/Proyectos/Imagen6.jpg` e `images/ubicacion.png`. |
| Fuentes e iconos | Locales (WOFF2 propios y SVG); sin Google Fonts ni Font Awesome por CDN. |
| `@layer` | Se introduce en una etapa propia (1b), separada de la división de archivos (1a). |
| Alojamiento | Se publica la v3 en GitHub Pages (9a). La migración a Cloudflare (6) se pospone hasta después de publicar. **Actualización 15-12-2026:** la versión estable (28484ee) pasa a Cloudflare Workers con Static Assets antes de publicar la v3; GitHub Pages queda como respaldo. |
| Privacidad | Página de política de privacidad y aviso junto al formulario (Ley 29733). |
| Libro de reclamaciones | Worker + D1 con numeración correlativa; constancia descargable/imprimible **y** copia al correo del consumidor (lo exige el reglamento vigente). |

---

## Contratos que no se rompen

- El archivo `CNAME` del repositorio, mientras GitHub Pages sea el respaldo
  del alojamiento.
- URL canónica, Open Graph y metadatos de X (`index.html`, `<head>`).
- IDs y clases que usan HTML, CSS y JS a la vez.
- Los seis IDs originales de Interferencias de `js/datos/proyectos.js`.
- Ruta de la imagen Open Graph vigente, `images/social-preview-v4.png`
  (enmendado el 20-12-2026 con aprobación de Ángel). Si la imagen cambia, se
  publica con un nombre nuevo (`-v5`, `-v6`…) en lugar de `?v=N`. Se conserva
  `images/social-preview.jpg`, sin referencias en el HTML, para las vistas
  previas ya compartidas.
- Ruta del CV. El CV se sirve desde
  `documentos/CV-Angel-Avila-GIS.pdf` (enmendado en la 4.1 con aprobación de
  Ángel; antes `documentos/CV Angel Avila 2026.pdf`).
- Favicon (enmendado en la 3b.5 con aprobación de Ángel): `favicon.ico`,
  `images/marca/favicon.svg` e `images/marca/apple-touch-icon.png`.
- Rutas relativas; nada de rutas absolutas con `/` inicial.

---

## Verificación manual de la interfaz (según el alcance)

Aplicar las comprobaciones pertinentes en ambos temas y en los ocho tamaños
de referencia de [CONTEXTO.md](CONTEXTO.md) §7. La lista original usaba
anchos de 375, 768, 1024 y 1280 px.

- [ ] Menú móvil: abrir, cerrar, Escape, clic fuera, paso a escritorio.
- [ ] Tema: cambiar, recargar y comprobar que se recuerda.
- [ ] Carrusel: ocho tarjetas en el catálogo completo, flechas, puntos, arrastre, redimensionado.
- [ ] Diálogo de proyecto: abrir, cerrar, foco que vuelve a la tarjeta.
- [ ] Mapa de los proyectos que lo incluyen: mapa base y capas.
- [ ] Formulario de contacto: envío correcto y mensaje de estado.
- [ ] Consola del navegador sin errores.

---

## Etapas

Codex desarrolla una etapa aprobada a la vez, con archivos delimitados y
criterios verificables. Un commit por etapa con autorización expresa de Ángel.

Las fichas de etapas cerradas conservan los responsables, instrucciones y
criterios originales como registro histórico. Para retomar el trabajo se
aplican el estado vigente y las reglas de AGENTS.md.

### Orden de trabajo (desde el 30-11-2026)

| Bloque | Etapas |
|---|---|
| Completadas | 0, 1a, 1b, 2a, 2b, 3 (3.1–3.4); 3b.1–3b.4.2 en el repositorio de identidad; 3b.5; 4.1; 4.2; cierre de Inicio, Sobre mí y Servicios; 4.3a, 4.3b-R, 4.3b, 4.3c y Doctor del Agua; 5; 6; 9a; 3b.6 |
| **Prioritario** | 4.3 (contenido de las fichas, empezando por NaviFiber, y CV) |
| Posterior | 3b.4.3, 3b.4.4, 3b.4.5 (identidad), 7, 8, 9b |

Las etapas del bloque posterior quedan **postergadas, no canceladas**.

### Etapa 0 — Arreglo del formulario en `main`
**Rama:** `arreglo-formulario` (desde `main`). Excepción autorizada por Ángel.
- **Objetivo:** que el formulario funcione en producción y no exponga el correo.
- **Archivos:** `index.html` (atributo `action` del formulario), `js/main.js`
  (manejador de envío).
- **Cambios:** reemplazar el correo de la URL por el alias de FormSubmit;
  enviar con `fetch` al endpoint AJAX y mostrar pendiente, éxito o error en
  `#contact-status` (usar las clases `.is-success` / `.is-error` que ya
  existen); deshabilitar el botón mientras se envía; vaciar el formulario si
  el envío sale bien.
- **Fuera de alcance:** diseño del formulario, privacidad, otros módulos.
- **Terminado cuando:** un envío real llega al correo de Ángel, el visitante
  no sale de la página y los estados de error se anuncian (`role="status"`).
- **Requiere de Ángel:** el alias de FormSubmit.
- **Después:** merge a `main` y a `portafolio-v3`.

### Etapa 1a — Modularizar sin cambios visuales
- **Objetivo:** JS en ES modules nativos y CSS repartido en archivos, con
  exactamente el mismo resultado.
- **Archivos:** `index.html` (`<link>` y `<script>`), `js/` y `css/` completos.
- **Estructura JS:**
  ```text
  js/
    app.js                    # única entrada type="module"
    datos/proyectos.js        # export del catálogo actual, sin cambiar valores
    ui/menu.js
    ui/tema.js
    ui/carrusel.js
    ui/dialogo-proyecto.js
    ui/contacto.js            # manejador de la etapa 0
    mapas/mapa-proyecto.js
    vendor/leaflet.js         # script clásico (+ .map), se carga antes de app.js
  ```
  `app.js` llama a los `init` en el orden actual: proyectos → carrusel →
  diálogo → menú → tema → año del pie → contacto.
- **Estructura CSS** (en orden de carga, que es el orden actual de las
  secciones de `style.css`):
  ```text
  css/leaflet.css                       # no se mueve: sus url(../images/...) se romperían
  css/tema.css                          # style.css 1-81
  css/base.css                          # 82-141
  css/componentes/encabezado.css        # 143-311
  css/secciones/hero.css                # 312-606 (incluye .button y redes)
  css/secciones/sobre-mi.css            # 607-709
  css/secciones/flujo-trabajo.css       # 710-808
  css/secciones/proyectos.css           # 809-1056
  css/componentes/dialogo-proyecto.css  # 1057-1490
  css/secciones/contacto.css            # 1491-1684
  css/componentes/pie.css               # 1685-fin
  ```
  Cada bloque de `responsive.css` pasa al final de su archivo, dentro de su
  `@media`, conservando los umbrales de 768, 1024 y 1280 px. La `url()` del
  hero pasa a `../../images/hero-cartography.svg`.
- **Regla clave:** el orden final de las reglas en la cascada debe ser el
  mismo de hoy. **Sin `@layer` ni `@import`** en esta etapa. Una regla de
  `responsive.css` cuyo selector y propiedad también aparezcan en un archivo
  cargado después se queda en `css/responsive.css` (al final) y se anota.
- **Verificación:** Claude Code compara capturas de página completa antes y
  después (Chrome sin interfaz, 375/768/1024/1280 px, ambos temas).
- **Fuera de alcance:** cualquier corrección visual, de contraste o de
  accesibilidad, aunque se detecte (se anota para la etapa 2).
- **Terminado cuando:** capturas antes/después idénticas en los cuatro anchos
  y ambos temas; la verificación manual pasa; no quedan variables globales
  entre archivos propios.

### Etapa 1b — Capas CSS y reindentación del JS
- **Objetivo:** declarar `@layer tema, base, vendor, componentes, secciones;`
  en un `<style>` del `<head>` y envolver cada hoja en su capa.
- **Orden de capas:** `vendor` va **después** de `base`. El reinicio de
  `base.css` (`* { margin: 0; padding: 0 }`, `img`, `a`) anularía los
  márgenes y estilos de Leaflet si `vendor` quedara por debajo; hoy
  Leaflet le gana por especificidad.
- **Leaflet:** pasa a `css/vendor/leaflet.css`, envuelto en
  `@layer vendor { … }` y con rutas `../../images/`. Así funciona también
  cuando se cargue bajo demanda (etapa 3). Repetir ambos cambios al
  actualizar Leaflet.
- **Logo del pie:** se elimina `css/responsive.css`; `.site-logo` vuelve a
  `encabezado.css` y `pie.css` declara en escritorio
  `.footer-logo { grid-column: 1; font-size: 1.5rem; }`.
- **Reindentación:** el JS de `js/ui/` y `js/mapas/` se reindenta dentro
  de cada `init()`; `git diff -w -- js/` debe salir vacío.
- **Archivos:** `index.html` (`<head>`), `css/` completo, `js/` (solo
  espacios en blanco).
- **Riesgo:** con capas, el orden de capa manda sobre la especificidad.
  Revisar cada conflicto que cambie de ganador. Los conflictos se dan entre
  reglas que afectan al **mismo elemento**, aunque los selectores sean
  distintos (ej.: `.site-logo` y `.footer-logo` en el logo del pie).
- **Verificación:** Claude Code compara estilos calculados de todos los
  elementos (también con el diálogo abierto, el mapa cargado, incluidos
  los elementos de Leaflet, y el menú móvil abierto), capturas e
  interacción.
- **Terminado cuando:** estilos calculados y capturas iguales a los de
  antes, incluidos los controles del mapa.

### Etapa 2a — Tema y contraste
- **Objetivo:** cumplir WCAG AA de contraste en ambos temas y que el tema
  inicial siga al sistema sin parpadeo. #1CB698 sigue siendo el color de marca.
- **Archivos permitidos:** `index.html` (solo `<head>`: `<meta>` y script
  inicial), `css/tema.css`, `css/componentes/*.css`, `css/secciones/*.css`,
  `js/ui/tema.js`. Fuera: `css/vendor/`, `css/base.css`, resto del JS.
- **Tokens** (medidos con la herramienta de contraste de Claude Code):

  | Token | Oscuro | Claro | Uso |
  |---|---|---|---|
  | `--color-accent` | #1CB698 (7,03:1 fondo) | #0F745F (5,04 fondo · 5,44 superficie · 4,66 superficie alt.) | Texto verde: enlaces, números, categorías |
  | `--color-focus` | #1CB698 | #0F745F | Contornos de foco (≥3:1) |
  | `--color-primary-hover` | #48CDB0 | #48CDB0 | Fondo del CTA en *hover* (9,45:1 con #071512; antes #148A73, 4,37:1) |
  | `--color-error` | #FF8A80 (≥5,99:1) | #B42318 (≥5,37:1) | Mensaje de error (antes #d9534f: 3,61–4,55 / 3,24–3,96) |
  | `--color-input-border` | blanco 40 % (≥3,58:1) | #1A1D1C 55 % (≥3,62:1) | Borde de campos (antes 1,3–1,4:1) |

  Además: texto de «Enviar mensaje» con `--color-on-primary` (7,28:1; antes
  2,44:1); puntos del carrusel ≥3:1; enlace de atribución de Leaflet #005A80
  (5,12:1; antes 3,34:1) mediante una regla propia en `componentes`.
- **Tema:**
  - Script en línea en `<head>`, **antes de cualquier CSS**, que aplica
    `light-theme` sobre `document.documentElement` según la preferencia
    guardada o, si no hay, `prefers-color-scheme`. Acceso a `localStorage`
    protegido con `try/catch`. Misma clave (`geoavila-theme`) y valores
    (`"light"`/`"dark"`) que `tema.js`.
  - `<meta name="color-scheme" content="dark light">`; la propiedad CSS
    `color-scheme` de `:root` sigue al tema efectivo.
  - El botón alterna solo claro/oscuro. Sin preferencia guardada, el sitio
    sigue los cambios del sistema en vivo; con preferencia, los ignora.
- **Verificación (Claude Code):**
  - Contraste real en estados normal, *hover*, foco, activo y error,
    incluidos los controles de Leaflet: 0 fallos en ambos temas.
  - Estados importantes que no dependan solo del color (foco, error,
    página activa del carrusel, enlace actual).
  - Pruebas de tema: (1) primera visita con sistema claro; (2) con sistema
    oscuro; (3) preferencia guardada contraria al sistema; (4) persistencia
    tras recargar; (5) cambio del sistema sin preferencia; (6) cambio del
    sistema con preferencia; (7) `localStorage` no disponible; (8) icono y
    nombre accesible del botón coherentes con el tema.
  - Capturas de referencia tomadas antes (`auditoria/capturas/antes-2a/`):
    solo deben cambiar los elementos afectados por los tokens.
- **Criterios de aceptación:** todo lo anterior pasa, sin errores de consola,
  y la interacción (carrusel, diálogo, mapa, menú, formulario) sigue igual.
- **Resultados (2026-11-29):**
  - Contraste por estados (normal, *hover*, foco, activo, error, éxito;
    1280 y 375 px; página y diálogo con Leaflet): **70 fallos → 0**.
    Contraste estático de textos: **22 → 0**.
  - Pruebas de tema: **8/8** (el código anterior pasaba 3/8).
  - Añadido en revisión: foco de los controles de Leaflet con anillo de dos
    tonos (técnica WCAG C40: blanco + #071512, ≥9:1 entre ambos), porque el
    anillo del navegador daba 1,27:1 y un solo color no sirve sobre teselas
    claras y oscuras.
  - Estados que no dependen solo del color: foco (contorno), error y éxito
    (mensaje de texto con `role="status"`), punto activo del carrusel (más
    ancho y `aria-current`). La navegación no marca sección actual.
  - Capturas: en oscuro solo cambian puntos del carrusel y bordes de
    campos; en claro, los textos verdes que fallaban. Interacción igual.
  - Queda sin uso `--color-primary-dark`; se retira en la limpieza final.

### Etapa 2b — Carrusel, movimiento y navegación
- **Objetivo:** navegación accesible con teclado y lector de pantalla,
  respeto total a `prefers-reduced-motion` y mapas sin peticiones a capas
  inexistentes.
- **Archivos permitidos:**
  - `index.html`: enlace de salto, `tabindex="-1"` en `<main>`, atributos
    ARIA del carrusel y la paginación, región de anuncios y aviso de capas
    en el mapa del diálogo.
  - `css/base.css`: regla global de movimiento reducido y `.visually-hidden`.
  - `css/componentes/encabezado.css`: enlace de salto.
  - `css/secciones/proyectos.css`: transición del carrusel y puntos.
  - `css/componentes/dialogo-proyecto.css`: aviso de capas.
  - `css/secciones/hero.css`, `css/secciones/contacto.css`,
    `css/componentes/pie.css`, `css/componentes/dialogo-proyecto.css`,
    `css/secciones/proyectos.css`: **solo** para anular desplazamientos
    decorativos de *hover* con movimiento reducido.
  - `js/ui/carrusel.js`, `js/mapas/mapa-proyecto.js`.
  - `js/datos/proyectos.js`: **solo** retirar referencias a capas
    inexistentes (hoy, la única es la del Rímac).
  - Cualquier otro archivo requiere justificación y autorización de Ángel.
- **Cambios:**
  - **Carrusel:** `role="region"` + `aria-roledescription="carrusel"`;
    paginación `role="group"` con nombre; cada punto con nombre propio y
    `aria-current` en el activo. `inert` en las tarjetas fuera de vista,
    aplicado de forma síncrona al navegar, al terminar un arrastre y al
    redimensionar (nunca dependiente de `transitionend`). Puntos con
    objetivo ≥24 × 24 px.
  - **Foco:** se mantiene en flechas o puntos mientras sigan disponibles; se
    traslada solo si el elemento enfocado va a quedar oculto (`inert`),
    desactivado o eliminado.
  - **Anuncios:** región oculta que anuncia «Proyectos X a Y de N»,
    calculado con las tarjetas visibles y el total, solo ante acciones del
    usuario.
  - **Enlace «Saltar al contenido»** como primer elemento enfocable.
  - **Movimiento:** regla global con `prefers-reduced-motion: reduce`
    (duraciones 0,01 ms, `scroll-behavior: auto`); Leaflet sin animaciones
    de zoom, fundido ni `fitBounds` animado; sin desplazamientos
    decorativos en *hover*. Sin preferencia: carrusel a 250 ms *ease-out* y
    puntos sin animar `width`. Los cambios de estado (icono del menú, panel
    móvil) se mantienen.
  - **Capas:** se retiran del catálogo las referencias a archivos
    inexistentes, conservando centros, zoom y datos. Se mantiene la carga
    de varias capas. Tres casos: sin capas → sin peticiones ni aviso; fallo
    parcial → se conservan las válidas y se avisa «Algunas capas no
    pudieron cargarse. Se muestra la información disponible»; fallo total →
    «No se pudieron cargar las capas del proyecto. Se muestra solo el mapa
    base». El aviso se reinicia al abrir otro proyecto, y las peticiones de
    un proyecto cerrado se cancelan o ignoran (no tocan el mapa ni el aviso
    de otro).
- **Riesgos:** ancho de la paginación (capturas); zoom de Leaflet con la
  regla global (prueba de zoom); pérdida de foco al aplicar `inert`;
  anuncios excesivos; enlace de salto tapado por el encabezado fijo;
  `inert` desactualizado tras arrastre o cambios rápidos.
- **Pruebas (Claude Code):**
  1. El primer Tab enfoca el enlace de salto, visible; Enter lleva el foco a
     `<main>` y el siguiente Tab continúa dentro del contenido.
  2. «Ver caso» alcanzables = tarjetas visibles (1/2/3/4) en cada ancho,
     también tras «siguiente».
  3. `inert` correcto tras arrastrar, redimensionar y cambios rápidos.
  4. Foco: se queda en flechas y puntos; si la flecha enfocada se
     desactiva o el punto se elimina, pasa a un control disponible; si una
     tarjeta enfocada queda oculta, pasa a la primera visible.
  5. Anuncios: correctos ante acciones; vacíos al cargar y al redimensionar.
  6. Árbol de accesibilidad: región con *roledescription*, grupo de
     paginación con nombre, puntos con nombre, tarjetas `inert` ausentes.
  7. Puntos ≥24 × 24 px.
  8. Movimiento reducido emulado: carrusel ~0 ms, `scroll-behavior: auto`,
     diálogo sin animación, sin desplazamiento en *hover*, zoom del mapa
     funcional, carrusel e `inert` correctos.
  9. Sin preferencia: carrusel 250 ms; `width` fuera de la transición.
  10. Mapas: los 6 proyectos sin peticiones de capas ni avisos. Con datos
      temporales fuera del repositorio: carga correcta, fallo parcial, fallo
      total, aviso reiniciado al cambiar de proyecto y petición lenta de un
      proyecto cerrado que no afecta al siguiente.
  11. Regresión: contraste por estados y estático en 0 fallos, tema 8/8,
      interacción igual, capturas con cambios solo en los controles del
      carrusel y estados de accesibilidad; consola sin errores ni 404.
- **Criterios de aceptación:** las 11 pruebas pasan; diseño general, tokens
  y tema sin cambios; resultados registrados aquí.
- **Resultados (2026-11-29):**
  - Pruebas 1–9 (teclado, `inert`, foco, anuncios, árbol de accesibilidad,
    puntos, movimiento): **9/9**. El código anterior pasaba **0/9**.
  - Prueba 10, mapas: los 6 proyectos reales sin peticiones `.geojson` ni
    avisos (**1/1**); con datos temporales fuera del repositorio (copia
    borrada tras la prueba): carga correcta, fallo parcial, fallo total,
    aviso reiniciado y petición lenta de un proyecto cerrado (**5/5**).
  - Prueba 11, regresión: contraste por estados **0** fallos, contraste
    estático **0**, tema **8/8**, interacción igual (sin el 404 anterior),
    consola sin errores. Estilos calculados en 20 estados: solo cambian
    `inert` en tarjetas ocultas y los puntos/paginación (24 px); capturas
    con cambios solo en los controles del carrusel (más ruido de
    suavizado de texto).
  - Único caso encontrado en revisión: ninguno en el código; se corrigieron
    varias pruebas propias (Tab contaba puntos, arrastre fuera de pantalla,
    falso positivo de `transition: all` por defecto).
  - Solo el Rímac tenía capas declaradas; ahora `capas: []`.

### Etapa 3 — Optimización de recursos (bloques 3.1–3.4)
Se ejecuta en cuatro bloques, un commit por bloque. La etapa 3b (identidad
visual) va después de terminar los cuatro. Mediciones de partida (sin
caché): carga inicial 766 KB / 30 peticiones a 375 px y 757 KB / 29 a
1280 px, con 324–335 KB de terceros; al llegar a los proyectos, 3,2 MB
(375 px) y 8,1 MB (1280 px); LCP 0,8–1,1 s; CLS 0.

Decisiones de Ángel:
- WebP como formato principal de las imágenes rasterizadas; calidad por
  tipo, priorizando la calidad visual sobre un peso rígido.
- Iconos: SVG de Font Awesome Free (opción A), con atribución y licencia.
- Originales pesados: se eliminan del árbol de trabajo solo después de que
  Ángel confirme su respaldo privado y apruebe visualmente las variantes.
- Script de optimización en `scripts/imagenes.py`, documentado en español,
  sin rutas personales ni datos sensibles.
- Descargas (fuentes, iconos, SVGO) solo desde fuentes oficiales y en su
  bloque; SVGO en versión fija, sin dependencias permanentes ni build.
- `drenaje-tumbes` se usa con su resolución actual (794 px), sin ampliar.
- Sin cambios en `social-preview.jpg`, Open Graph, favicon, tokens ni
  diseño general. No se reescribe el historial ni se toca `main`.

#### 3.1 — Imágenes
- **Archivos permitidos:** `scripts/imagenes.py` (nuevo); `images/casos/`
  (nuevo, variantes de proyectos); `images/foto-angel-*.webp` (variantes
  del retrato; `foto-angel.webp` se conserva porque lo usan los datos
  estructurados); `js/datos/proyectos.js` (campo `imagen`);
  `js/ui/imagenes.js` (nuevo, `srcset` compartido); `js/ui/carrusel.js`;
  `js/ui/dialogo-proyecto.js`; `index.html` (solo `<img>` del hero y del
  diálogo).
- **Perfiles de calidad (WebP, cada variante desde el original):**

  | Imagen | Tipo | Calidad |
  |---|---|---|
  | defensa-rimac, Imagen3, defensa-chicama-viru | Fotografía de obra | 82 |
  | Imagen5, Imagen7 | Fotografía con texto incrustado | 85 |
  | drenaje-tumbes | Captura GIS (satélite + red de drenaje) | 92, o sin pérdida si las líneas se degradan |
  | foto-angel | Retrato | 88 |

- **Variantes:** proyectos 480/800/1200 px; retrato 400/800 px; nunca por
  encima del ancho original (si el original es menor, su propio ancho es la
  última variante). Anchos mostrados medidos: hero ≤360 px, tarjeta
  ≤332 px, diálogo ≤619 px.
- **Procesado:** formato real detectado por contenido; orientación EXIF
  aplicada antes de quitar metadatos; perfil de color convertido a sRGB si
  existe; sin EXIF/GPS en la salida; relación de aspecto y encuadre
  intactos. Informe por imagen: dimensiones, peso original y optimizado,
  calidad y reducción.
- **GPS del Rímac:** la foto apunta a −11,9246, −76,6874 (Rímac aguas
  arriba, ~36 km del centro configurado del mapa), con fecha y modelo de
  teléfono. Riesgo valorado como bajo (vía pública en zona de obra). Las
  nuevas variantes no llevan metadatos, pero el original sigue en el
  historial de Git y en `main` publicado; limpiarlo exigiría reescribir el
  historial, que no se hace sin autorización expresa.
- **Pruebas:** peso antes/después; `currentSrc` por ancho y densidad; las
  variantes grandes del diálogo no se descargan antes de abrirlo; sin
  EXIF/GPS; sin 404; CLS 0; capturas y hoja comparativa para revisión
  visual de Ángel; regresión (interacción, teclado, mapas, contraste).
- **Aceptación:** revisión visual aprobada por Ángel; pesos registrados.
- **Resultados (2026-11-29):**
  - 19 variantes WebP; originales 8119 KiB → variantes 1910 KiB en total.
    Detalle por imagen en `auditoria/informe-imagenes-3.1.md`.
  - Al llegar a los proyectos: 1280 px **8,06 MB → 251 KB**; 375 px
    **3,21 MB → 137 KB**. Carga inicial 757–766 KB → 716–725 KB (+1
    petición: el módulo `js/ui/imagenes.js`).
  - `currentSrc` correcto en 4 anchos × 1x/2x; la variante de 1200 px del
    diálogo solo se pide al abrirlo y una sola vez; 0 variantes con EXIF.
  - Regresión: interacción igual, teclado 9/9, mapas, contraste 0,
    estados 0, tema 8/8, consola sin errores. Capturas: cambios solo
    dentro de las fotos (más ruido de suavizado de texto).
  - Texto incrustado de Casma y Cansas igual de legible que el original;
    en tarjeta es pequeño por el tamaño de la tarjeta, no por la compresión.
    Casma muestra coordenadas UTM y dirección dentro de la propia foto.
  - `foto-angel.webp` ya era WebP con pérdida: sus variantes recomprimen
    esa fuente (no hay otro original).
  - Revisión visual aprobada por Ángel. Se mantienen el retrato actual, los
    textos incrustados de Casma y Cansas, `images/casos/`, `imagenes.js` y
    `scripts/imagenes.py`.
  - Originales respaldados fuera del repositorio (respaldo local privado de
    Ángel, con `SHA256SUMS` verificado contra Git) y eliminados del árbol de
    trabajo: `images/Proyectos/` (7 archivos) e `images/ubicacion.png`. Sin
    referencias activas en HTML, CSS, JS, metadatos ni datos estructurados.
    Siguen en el historial de Git (no se reescribe).
  - `scripts/imagenes.py` admite `--origen` (raíz del respaldo) y `--solo`, y
    documenta cómo incorporar imágenes nuevas. Regenerar desde el respaldo
    produce las 19 variantes idénticas byte a byte.
  - Tras el borrado: selección de variantes 0 fallos, interacción igual,
    teclado 9/9, mapas, sin 404 y capturas idénticas a las aprobadas.

#### 3.2 — Fuentes e iconos locales
- **Objetivo:** cero CDN y cero terceros en la carga inicial, con el mismo
  aspecto tipográfico y los mismos iconos.
- **Partida medida:** 3 dominios externos (324–335 KB); Font Awesome 272 KB
  para 7 iconos; Work Sans variable (un archivo para 400/500/600/700) y
  Righteous 400. Caracteres del sitio dentro del rango latino; ↑ → ☀ ☾ ya
  se dibujan hoy con fuente del sistema (fuera del rango de Google salvo ↑).
- **Decisiones de Ángel:** descargas autorizadas desde orígenes oficiales con
  integridad; carpeta `licencias/` en la raíz; iconos SVG en línea (sin
  sprite ni dependencias).
- **Recursos (descargados por Claude Code a `auditoria/descargas-3.2/`):**

  | Destino | Recurso y versión | Origen | SHA-256 |
  |---|---|---|---|
  | `fonts/work-sans-latin-v24.woff2` | Work Sans v24 (Google Fonts), latín, variable | fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_fKDp.woff2 | `1dd49afc07fb2231b2ff686cbf007725fb2742271bb1f28ebd98f22a0d817343` |
  | `fonts/righteous-latin-v18.woff2` | Righteous v18 (Google Fonts), latín | fonts.gstatic.com/s/righteous/v18/1cXxaUPXBpj2rGoU7C9WiHGF.woff2 | `17055c538efddf7a754a98bb7db3d15405316dfb4645c287421ed3e7f8769144` |
  | `fonts/righteous-latin-ext-v18.woff2` | Righteous v18, latin-ext | fonts.gstatic.com/s/righteous/v18/1cXxaUPXBpj2rGoU7C9WhnGFucE.woff2 | `5cdd7df84db547c59608d392341fd82e334e04562c0826ab4451942da40a0c50` |
  | `fonts/work-sans-latin-ext-v24.woff2` | Work Sans v24, latin-ext, variable | fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_cqDpp_k.woff2 | `2aa17fc7b072e46652e84bbe3dbba9ec57cdea320d89e8c951ed7cf3218c300b` |
  | `fonts/work-sans-vietnamese-v24.woff2` | Work Sans v24, vietnamese, variable | fonts.gstatic.com/s/worksans/v24/QGYsz_wNahGAdqQ43Rh_c6Dpp_k.woff2 | `b36b1cc3005352fac514c5703c55bc87b431663db8fbe94e5159d366ac1216b5` |
  | `licencias/OFL-WorkSans.txt` | SIL OFL 1.1 | github.com/google/fonts ofl/worksans/OFL.txt | `749aca05078664ce682dce1b1b10096ac397cb088c1a6df4e1bb56f0092a9272` |
  | `licencias/OFL-Righteous.txt` | SIL OFL 1.1 | github.com/google/fonts ofl/righteous/OFL.txt | `1c5bc055869d5e9151ec7774082727db720ec4293c65be67f91a4bdcaeb02998` |
  | `licencias/Leaflet-LICENSE.txt` | BSD-2, Leaflet 1.9.4 | github.com/Leaflet/Leaflet v1.9.4 LICENSE | `53e8dc25862014e4324741ca18fbe3611e11d42ef69f59f86ea8c5389647d4cb` |
  | `licencias/FontAwesome-Free-LICENSE.txt` | Font Awesome Free 6.1.2 | npm @fortawesome/fontawesome-free@6.1.2 (SHA-512 del paquete verificado) | `de784a808496d49f5f80dd9d1d6e9a51cff712cfbc339e7c25155631ae3cdb5d` |
  | `(en línea) github` | Font Awesome Free 6.1.2, brands | npm @fortawesome/fontawesome-free@6.1.2 | `4ba775155fa628efbcb7cd6087af3644168ecaaa2752d91524c0d8a2abf35bcf` |
  | `(en línea) linkedin-in` | Font Awesome Free 6.1.2, brands | npm @fortawesome/fontawesome-free@6.1.2 | `753fe5b6733ea46917cd80fa62264c33a8d59ff9de0c9817a7d05ac88bacc0c0` |
  | `(en línea) tiktok` | Font Awesome Free 6.1.2, brands | npm @fortawesome/fontawesome-free@6.1.2 | `0687eacd07436f08b45274a278c51ba82aba498da8d60dd3e9b3edc6983af001` |
  | `(en línea) youtube` | Font Awesome Free 6.1.2, brands | npm @fortawesome/fontawesome-free@6.1.2 | `a09b71446487b5045c8c2d98f2ca871cab66a2fc3950551698dfe0f73fa5e952` |
  | `(en línea) chevron-left` | Font Awesome Free 6.1.2, solid | npm @fortawesome/fontawesome-free@6.1.2 | `c870ac4e12eadbb720742a9c43e3f8eff4c9700bc834ac8b29149b2da17d3035` |
  | `(en línea) chevron-right` | Font Awesome Free 6.1.2, solid | npm @fortawesome/fontawesome-free@6.1.2 | `f65034f203516117b67a9e508d359e966c6958c1ef9fd158d86cea485b136f4b` |
  | `(en línea) xmark` | Font Awesome Free 6.1.2, solid | npm @fortawesome/fontawesome-free@6.1.2 | `43d7dd9e2bc4613dcdafc5ded7b27ef936589f5e5f17d39f0e837517cbcbc0a9` |

  El paquete npm se descargó del registro (sin `npm install` ni scripts) y
  solo se extrajeron los 7 SVG y `LICENSE.txt`.
  Los subconjuntos latin-ext y vietnamese se incluyen para reproducir
  exactamente las 14 declaraciones `@font-face` actuales de Google; no se
  descargan salvo que aparezcan esos caracteres. Los WOFF2 que el navegador
  recibe hoy de Google tienen el mismo SHA-256 que los descargados.
- **Archivos permitidos:** `fonts/` (nueva), `css/fuentes.css` (nuevo, dentro
  de la capa `base`), `licencias/` (nueva, con `README.md`), `index.html`
  (`<head>` y los 7 iconos), `css/base.css` (clase `.icono`).
- **Reglas:** mismas familias, pesos y `unicode-range` que hoy;
  `font-display: swap`; rutas relativas; comentarios de atribución de Font
  Awesome intactos; nombres accesibles de enlaces y botones intactos;
  ningún `preload` sin medición que lo justifique y sin peticiones dobles.
- **Pruebas:** red (0 terceros, cada WOFF2 una vez, ningún recurso de Font
  Awesome ni Google desde ningún archivo); dominios de terceros
  bloqueados; estado de `document.fonts`, peticiones WOFF2, SHA-256 de lo
  recibido y fuentes realmente usadas por el navegador
  (`CSS.getPlatformFontsForNode`); capturas y estilos calculados; árbol de
  accesibilidad; regresión completa; lámina de los 7 iconos.
- **Aceptación:** sin terceros; fuentes < 80 KB; texto idéntico; iconos
  aprobados por Ángel; licencias completas; pruebas superadas.
- **Resultados (2026-11-29):**
  - Carga inicial: 375 px **725 → 462 KB** (31 → 28 peticiones); 1280 px
    **716 → 452 KB** (30 → 27). Terceros **6 (335 KB) → 0**, también con los
    dominios de Google y cdnjs bloqueados. Fuentes **317 → 62 KB** (solo los
    dos WOFF2 latinos; latin-ext y vietnamese no se piden).
  - WOFF2 recibidos con el mismo SHA-256 que los de Google y los descargados;
    cada uno una sola vez. `css/fuentes.css` equivale regla a regla a las 14
    declaraciones de Google. `document.fonts`: mismas caras cargadas.
    `CSS.getPlatformFontsForNode`: mismas fuentes y mismo número de glifos en
    las 12 muestras de texto.
  - **Sin `preload`:** con red lenta (150 ms, 1,6 Mb/s) adelantaba las
    fuentes ~430 ms pero empeoraba FCP (+100–125 ms) y LCP (+100 ms a 375 px,
    +444 ms a 1280 px).
  - Capturas: texto idéntico píxel a píxel; diferencias solo dentro de los 6
    controles con icono (0 píxeles fuera). Lámina de iconos a 4x: misma forma,
    tamaño y posición; solo suavizado de bordes (glifo frente a trazado).
  - Estilos calculados (20 estados): solo desaparecen las variables
    `--fa-font-*` de Font Awesome; 0 diferencias más.
  - Accesibilidad: los 7 controles conservan sus nombres; los SVG tienen
    `aria-hidden="true"` y `focusable="false"`.
  - Regresión: interacción igual, teclado 9/9, mapas, contraste 0, estados 0,
    tema 8/8, consola sin errores.
  - Licencias: `licencias/` con README y 4 textos idénticos a los de origen.
  - Lámina de iconos revisada y aprobada por Ángel; etapa cerrada.

#### 3.3 — Carga diferida de Leaflet
- **Objetivo:** Leaflet (JS 144 KB + CSS 15 KB) se carga solo cuando el
  visitante abre un proyecto.
- **Decisiones de Ángel:** botón «Reintentar»; **sin precarga por intención**
  (hover, foco o `pointerdown` no descargan Leaflet); textos «Cargando
  mapa…», «No se pudo cargar el mapa. Inténtalo de nuevo.» y «Reintentar».
- **Archivos permitidos:** `index.html` (quitar `<link>`/`<script>` de
  Leaflet; añadir el botón «Reintentar» en la sección del mapa),
  `js/mapas/cargar-leaflet.js` (nuevo), `js/mapas/mapa-proyecto.js`,
  `css/componentes/dialogo-proyecto.css`. `js/ui/dialogo-proyecto.js` no se
  modifica.
- **Diseño:**
  - Carga paralela de CSS y JS; el mapa se crea solo cuando ambos están
    listos (el JS cuenta como listo si existe `window.L`).
  - Promesas por recurso y promesa compartida; si algo falla, se retira
    solo el elemento fallido, su promesa y la compartida vuelven a `null` y
    se puede reintentar; lo que cargó bien se conserva; nunca hay dos
    `<link>` ni dos `<script>` de Leaflet.
  - Contador de generación + `AbortController`: nada de un proyecto cerrado
    o anterior crea mapas ni escribe avisos.
  - Estado de carga: `aria-busy` en el mapa; «Cargando mapa…» solo si tarda
    más de 300 ms; el temporizador se cancela al terminar, fallar o cerrar.
  - Error de descarga **o de inicialización** del mapa: se limpia cualquier
    instancia parcial y el contenedor (sin «Map container is already
    initialized»); aviso en `#project-map-status` y botón «Reintentar»
    independiente de la región de estado. Durante el reintento el botón no
    se desactiva (`aria-disabled`), para no perder el foco; si se recupera y
    el botón desaparece con el foco dentro, el foco pasa al mapa.
  - El contenido del diálogo, el foco y el cierre nunca dependen del mapa.
  - Movimiento reducido y comportamiento de la 2b intactos.
- **Pruebas:** carga inicial sin Leaflet; una petición por recurso al abrir;
  ninguna nueva al reabrir o cambiar de proyecto; hover, foco y
  `pointerdown` sin abrir no descargan Leaflet; fallo de JS y de CSS con
  recuperación sin duplicados; fallo de inicialización con recuperación;
  foco durante el reintento; operaciones desfasadas y avisos tardíos;
  ciclos rápidos; movimiento reducido; estilos calculados de Leaflet;
  mapas 2b; regresión completa; capturas de los estados de carga y error.
- **Aceptación:** ~160 KB y 2 peticiones menos en la carga inicial; todas las
  pruebas pasan; sin duplicados; mapa idéntico cuando carga.
- **Resultados (2026-11-29):**
  - Carga inicial: 375 px **462 → 310 KB** (28 → 27 peticiones); 1280 px
    **452 → 301 KB** (27 → 26). Leaflet (144 + 15 KB) se pide solo al abrir
    el primer proyecto, una vez.
  - Pruebas de Leaflet **10/10**: carga inicial sin Leaflet; hover, foco y
    `pointerdown` sin abrir no descargan nada; una petición por recurso;
    sin peticiones nuevas al reabrir; fallo de JS y de CSS con recuperación
    sin duplicados ni repetir el recurso bueno; fallo de inicialización
    (instancia parcial) recuperado sin «already initialized»; foco del
    reintento al mapa; desfasadas y sin avisos tardíos; ciclos rápidos;
    movimiento reducido.
  - Estilos calculados (20 estados, 26 elementos de Leaflet): 0 diferencias.
    Capturas de página idénticas. Regresión: interacción igual, teclado 9/9,
    mapas 1/1 y 5/5 (datos temporales borrados), contraste 0, estados 0,
    tema 8/8.
  - Correcciones de Claude en revisión: (1) se revirtió un cambio no pedido
    de Codex en el texto visible («Leaflet» → «mapas interactivos») causado
    por un criterio de verificación mal planteado; (2) «Reintentar» detiene
    la propagación de su clic: activado con teclado, el clic llega con
    coordenadas (0, 0) y el diálogo lo tomaba como clic fuera y se cerraba.
  - **Corrección de raíz (autorizada por Ángel, alcance ampliado solo a
    `js/ui/dialogo-proyecto.js`):** el cierre por clic exterior exige ahora
    `event.target === projectDialog` además de coordenadas fuera de los
    límites. Con ello se retiró el `stopPropagation()` provisional de
    «Reintentar» (ya no es necesario). Sin otros cambios en el diálogo.
  - Pruebas del diálogo **8/8**: clic en el fondo cierra y devuelve el foco;
    zona vacía interior y elementos interiores no cierran; «Reintentar» con
    Enter y Espacio no cierra y recupera el mapa (foco al mapa); Cerrar con
    Enter y Espacio y Escape cierran y devuelven el foco a «Ver caso»;
    controles de Leaflet con ratón y teclado no cierran; toque dentro y en
    el zoom no cierra, toque en el fondo cierra. Control: con el manejador
    original la prueba de «Reintentar» falla (7/8).
  - Tras la corrección: Leaflet 10/10, estados de carga y error idénticos a
    los aprobados (Reintentar: texto 5,44–6,30:1, borde 3,74–3,78:1, foco
    5,44–6,30:1, 44 px), interacción igual, teclado 9/9, mapas, contraste 0,
    estados 0, tema 8/8, capturas de página idénticas.

#### 3.4 — SVG cartográfico del hero
- **Objetivo:** reducir el peso de `images/hero-cartography.svg` (74,9 KB;
  Inkscape 1.2.2, 2784 × 1536, 175 trazados) sin ningún cambio visible.
  Se usa solo como máscara del `::after` del hero (`mask-size: cover`); el
  color e intensidad los pone el CSS.
- **Excepción metodológica autorizada por Ángel:** Claude Code ejecuta SVGO
  directamente (Codex no tiene red y no hay código que escribir).
- **Herramienta:** SVGO 4.1.0 fijado, ejecutado con
  `npm exec --ignore-scripts --package=svgo@4.1.0`; sin `package.json`,
  `node_modules`, dependencias permanentes ni build.
- **Archivos permitidos:** `images/hero-cartography.svg`,
  `scripts/svgo.config.mjs` (nuevo, documentado, sin rutas personales),
  `PLAN.md`. Sin cambios en CSS, tokens, color, intensidad, posición ni
  diseño de las curvas (eso es de la etapa 4).
- **Procedimiento:** respaldo del original editable fuera del repositorio
  con SHA-256; tres variantes (precisión 3, 2 y 1) generadas cada una desde
  el original; si hay diferencias en solapamientos o bordes, probar sin
  `mergePaths` antes de descartar un nivel; elegir el nivel más agresivo
  sin diferencias visibles.
- **Pruebas:** SVG aislado a tamaño nativo y 2x; hero con máscara opaca
  (copia temporal) en 6 anchos × 2 temas × 1x/2x; hero real; estructura
  (`viewBox`, dimensiones); peso del archivo, con gzip y transferencia
  medida; regeneración reproducible; regresión; lámina amplificada y a
  tamaño real.
- **Aceptación:** fidelidad aprobada por Ángel; encuadre idéntico; ≥ 40 %
  de reducción como objetivo, subordinado a la fidelidad.
- **Entorno usado:** SVGO 4.1.0, Node.js v26.13.1, npm 11.20.0. Comando:
  `npm exec --ignore-scripts --package=svgo@4.1.0 -- svgo --config
  scripts/svgo.config.mjs -i <respaldo>/images/hero-cartography.svg -o
  images/hero-cartography.svg` (variantes de prueba con `--precision N`).
  Sin advertencias.
- **Respaldo:** original editable en el respaldo privado de originales
  (`images/hero-cartography.svg`), añadido a su `SHA256SUMS`; SHA-256
  `0d85ce27e1002c6e77f53063543c17837ac7afb1d957ff14e74a63dfc7a0a45d`,
  idéntico al de Git.
- **Comparación de niveles** (cada uno desde el original; `viewBox`,
  `width` y `height` intactos en todos):

  | Variante | Archivo | gzip -9 | Trazados | Hero amplificado: px >32 / >64 |
  |---|---:|---:|---:|---:|
  | Original | 74 872 B | 23 469 B | 175 | — |
  | Precisión 3 | 32 387 B | 15 339 B | 64 | 1 112 / 391 |
  | Precisión 2 | 27 831 B | 12 602 B | 64 | 4 011 / 289 |
  | **Precisión 2 sin `mergePaths`** | **32 828 B** | **12 927 B** | 175 | 3 605 / **184** |
  | Precisión 1 | 22 536 B | 9 908 B | 64 | 47 342 / 3 212 |

  (Hero amplificado: máscara opaca, 6 anchos × 2 temas × 1x/2x, 5 M px de
  máscara.) Precisión 1 descartada (11 veces más diferencias; hasta 813 px
  claros a 2560 px 2x). `mergePaths` solo ahorraba 0,3 KB comprimidos y
  añadía diferencias en solapamientos: se desactiva.
- **Resultado:** archivo **74,9 → 32,8 KB (−56 %)**; gzip -9 **23,5 → 12,9 KB**
  (referencia de compresión, no garantía del peso exacto que transfiere
  GitHub Pages, que depende de su nivel de compresión y cabeceras);
  transferencia medida en local (sin compresión) **73,3 → 32,2 KB**; carga
  inicial 301–311 → 260–270 KB.
- **Fidelidad:** hero real (24 capturas, 81,5 M px): 99,6 % de los píxeles
  que cambian lo hacen en 1–2 niveles de 255; máximo 18 en 35 px.
  Capturas de página: diferencias solo dentro del hero.
- **Reproducibilidad:** la configuración definitiva regenera el SVG byte a
  byte desde el respaldo.
- **Regresión:** interacción igual, teclado 9/9, diálogo 8/8, Leaflet 10/10,
  mapas, contraste 0, estados 0, tema 8/8, estilos calculados 0
  diferencias.
- Resultados técnicos y visuales aprobados por Ángel; etapa cerrada.

#### Balance de la etapa 3 (bloques 3.1–3.4)
Mediciones en el navegador con servidor local sin compresión y sin caché;
sirven para comparar, no son el peso exacto en producción.

| Medida | Antes de la etapa 3 | Después de 3.4 |
|---|---|---|
| Carga inicial, 375 px | 766 KB, 30 peticiones | **270 KB, 27 peticiones (−65 %)** |
| Carga inicial, 1280 px | 757 KB, 29 peticiones | **260 KB, 26 peticiones (−66 %)** |
| Peticiones a terceros en la carga | 6 (324–335 KB) | **0** |
| Al llegar a los proyectos, 1280 px | 8,06 MB | **251 KB (−97 %)** |
| Al llegar a los proyectos, 375 px | 3,21 MB | **137 KB (−96 %)** |
| Fuentes | 317 KB | **62 KB** |
| Leaflet (JS + CSS) | 159 KB en cada visita | Solo al abrir un proyecto, una vez |
| SVG del hero | 73,3 KB | **32,2 KB** |

Aportes por bloque: 3.1 imágenes WebP con variantes y sin EXIF/GPS;
3.2 fuentes e iconos locales (cero CDN); 3.3 Leaflet diferido con
recuperación ante fallos y corrección de raíz del cierre del diálogo;
3.4 SVG optimizado sin cambios visibles. Originales pesados respaldados
fuera del repositorio con SHA-256. Diseño, tokens y comportamiento sin
cambios en todo el bloque.

### Etapa 3b — Identidad visual de GEOAVILA
- **Objetivo:** identidad visual propia desarrollada con la skill
  `logo-design`.
- **Antes de ejecutarla:** Claude Code revisa las capacidades e
  instrucciones de la skill y propone a Ángel el proceso de diseño.
- **Entregables:**
  - Al menos tres propuestas conceptuales diferenciadas.
  - Marca horizontal para el encabezado.
  - Isotipo reconocible de forma independiente.
  - Variantes para fondos claros y oscuros, y versiones monocromáticas.
  - Favicon legible a 16 y 32 px.
  - Avatar para YouTube y redes sociales; banner del canal de YouTube.
  - Archivos vectoriales SVG y exportaciones PNG.
  - Guía breve de uso de marca.
- **Referencia:** #1CB698 y la tipografía actual (Righteous / Work Sans)
  como punto de partida; se admiten propuestas creativas justificadas.
- **Decisiones de Ángel:** selección del concepto y aprobación del diseño.
- **Restricción:** ningún logo se integra en el portafolio hasta que Ángel
  apruebe la propuesta visual definitiva.
- **Ejecución:** se desarrolló en el repositorio independiente
  `~/Proyectos/geoavila-identidad/` (brief propio y uso parcial de la skill
  `logo-design`). Cerradas allí 3b.1–3b.4.2 (concepto, geometría, paleta,
  composiciones y recursos digitales). Postergadas hasta publicar: 3b.4.3
  (redes y sistema gráfico), 3b.4.4 (manual) y 3b.4.5 (paquete final).

#### 3b.5 — Integración de la identidad en el portafolio
- **Archivos:** `index.html`, `css/tema.css`,
  `css/componentes/encabezado.css`, `css/componentes/pie.css`;
  nuevos `favicon.ico`, `images/marca/favicon.svg`,
  `images/marca/apple-touch-icon.png`, `scripts/social-preview.py`;
  se sustituye `images/social-preview.jpg` y se borra
  `images/logo_geoavila.png`.
- **Cambios:**
  - Cabecera: composición horizontal oficial en línea, trazados idénticos,
    oculta a lectores de pantalla y con nombre accesible en el enlace. Clases
    `ga-simbolo`, `ga-logotipo`, `ga-acento` coloreadas con
    `--color-marca-acento` y `--color-marca-logotipo` (claro: #0F745F /
    #121212; oscuro: #1CB698 / #FFFFFF). `CanvasText` en `forced-colors`.
  - Pie: logotipo tipográfico oficial (sin símbolo), tomado de la versión
    monocroma, con todos sus trazados (acentos incluidos) en
    `--color-marca-logotipo`; 140 px en todos los anchos.
  - Ancho definitivo de la cabecera: **180 px en todos los anchos**, con
    reducción fluida solo si faltara espacio (mínimo de contingencia 120 px),
    en una sola regla. Iteraciones visuales 240 → 220 → 200 → 180 px (240 px
    resultaba dominante frente al hero; 180 px en escritorio fue un ajuste
    manual de Ángel, luego unificado). Botones de 42 px intactos.
  - Cruz central sin cambios de geometría: nítida en 2x; en 1x sus brazos
    quedan por debajo de 1 px (cabecera a 180 px: contraste máximo 3,59:1 en
    claro y 4,34:1 en oscuro; en el pie, a 140 px, se percibe como un punto).
    Limitación aceptada por Ángel; sin más iteraciones de tamaño.
- **Resultado:** 180 px de cabecera y 140 px de pie de 320 a 1280 px en ambos
  temas, sin desbordamientos ni solapes; nombres accesibles «GEOAVILA, ir al
  inicio» y «GEOAVILA, volver al inicio»; SVG fuera del árbol de
  accesibilidad; `CanvasText` en `forced-colors`; favicon SVG sigue al
  sistema con el tema del sitio opuesto; imagen Open Graph de 17 KB con la
  tinta centrada (46 px de margen en el recorte cuadrado); página idéntica al
  commit base fuera de cabecera y pie. Procedencia y SHA-256 en el registro
  de transferencias de `geoavila-identidad`.
  - Favicon SVG adaptable (m3, sigue el tema del sistema, no el del sitio),
    ICO p81 (16, 32 y 48 px) en la raíz y Apple Touch.
  - `social-preview.jpg`: horizontal principal oscura sobre #121212, solo el
    logotipo, centrada en la zona segura del recorte cuadrado; `?v=3` en
    Open Graph, X y JSON-LD (no garantiza invalidar la caché al instante).
- **Fuera de alcance:** fondos y tokens funcionales (se evalúan en la 4.1),
  textos y título profesional, símbolo independiente.
- **Terminado cuando:** trazados idénticos al SVG oficial, colores por tema
  correctos, sin desbordamiento de 320 a 1280 px, favicons servidos,
  imagen Open Graph de 1200×630 y < 300 KB, sin regresiones.

#### 3b.6 — Imagen Open Graph definitiva (20-12-2026)
- **Evidencia histórica comunicada por Ángel.** Claude Code comprobó la
  publicación de `d3c49bc` y Ángel validó personalmente la vista previa
  en WhatsApp móvil.
- **Cierre del 22-12-2026.** Codex comprobó de forma independiente la
  portada y el PNG públicos por HTTPS con un agente de navegador (HTTP 200
  en ambos casos). Las etiquetas Open Graph y X y la imagen del JSON-LD
  coinciden con `index.html`. El PNG servido es idéntico al del repositorio
  en dimensiones, tamaño y SHA-256. Esta prueba no incluyó WhatsApp.
- **Objetivo:** sustituir la imagen Open Graph de la 3b.5 por el recurso
  definitivo de GEOAVILA Identidad (Carbón · masa, imagotipo, subtítulo
  «GIS, automatización y desarrollo» y dominio portafolio.geoavila.work).
- **Transferencia desde `geoavila-identidad` (commit ac47107):** copia exacta,
  sin modificar el proyecto de origen.
  - Origen: `06-entregables/04-redes/open-graph/geoavila-open-graph-1200x630.png`
  - Destino: `images/social-preview-v4.png`
  - PNG, 1200 × 630 px, 46 010 bytes. SHA-256:
    `d16e498ac1ebbbc86aca2528fefc9315cdfa01f4194071439434431cb22e8446`
- **Archivos:** `images/social-preview-v4.png`, `index.html` (`og:image`,
  `og:image:secure_url`, `og:image:type`, `og:image:alt`, `twitter:image`,
  `twitter:image:alt` e `image` del JSON-LD), PLAN.md y CONTEXTO.md.
- **Sin cambios:** título, descripción, canónicas, `robots.txt`,
  `sitemap.xml`, `dateModified` (no cambia el contenido visible), formulario,
  analítica y configuración de Cloudflare.
- `scripts/social-preview.py` genera solo la imagen anterior (JPEG); no
  produce la vigente.

### Etapa 4 — Posicionamiento, servicios y proyectos

> Sustituye a la etapa 4 original («Perfiles, servicios y jerarquía de CTA»),
> reorganizada el 30-11-2026. El selector de perfiles queda descartado.

#### 4.1 — Rediseño visual, posicionamiento profesional y CTA
- **Objetivo:** un único posicionamiento profesional que integre la
  experiencia GIS y el desarrollo.
- **Método:** evaluaciones independientes con agentes (UX/UI,
  reclutamiento, posicionamiento comercial y accesibilidad), consolidadas y
  aprobadas por Ángel el 30-11-2026.
- **Decisiones aprobadas:**
  - Título: «Especialista y desarrollador GIS», como etiqueta profesional
    (el h1 sigue siendo el nombre). Coherente, adaptado a cada uso, en
    `<title>`, descripción, Open Graph, X, JSON-LD y pie.
  - Propuesta de valor: «Diseño e implemento soluciones geoespaciales para
    la gestión de información, automatización de procesos y desarrollo de
    aplicaciones GIS.» Sin limitarla a infraestructura ni enumerar
    herramientas (van en Servicios y Proyectos).
  - CTA: principal «Ver proyectos» (relleno); secundario «Contactar»
    (contorno ≥ 3:1), misma forma y altura; terciario «Descargar CV (PDF)»
    como enlace con icono de descarga. Decisión definitiva (01-12-2026): el
    PDF se abre en una pestaña nueva (`target="_blank"`,
    `rel="noopener noreferrer"`, sin `download` ni peso visible) para que el
    visitante lo revise en el visor y decida si descargarlo; la apertura en
    pestaña nueva se anuncia solo a tecnologías de apoyo.
  - CV renombrado a `documentos/CV-Angel-Avila-GIS.pdf`, mismo contenido
    hasta la 4.3.
  - Sin indicadores en el hero (siguen en «Sobre mí»).
  - Redes (decisión definitiva del 01-12-2026, sustituye a la inicial de
    trasladar YouTube y TikTok al pie): YouTube y TikTok forman parte de la
    divulgación tecnológica y geoespacial de Ángel. El hero muestra las
    cuatro redes en círculos (LinkedIn, GitHub, YouTube, TikTok) en una
    fila. El pie repite las cuatro de forma discreta: icono de 12–14 px con
    el nombre de la red, sin círculos ni fondos, en texto secundario y
    acento en hover, con foco visible y área de interacción ≥ 24 px;
    horizontal en escritorio, hasta dos filas en móvil. El logotipo del pie
    no cambia.
  - Pie (decisión definitiva del 01-12-2026): se elimina «Volver al inicio»;
    el logotipo tipográfico sigue enlazando al inicio. La lista de redes se
    llama «Redes sociales». Copyright y redes en una fila en tablet y
    escritorio cuando quepan; centrado y natural en móvil.
  - Paleta: oscuro #121212 / #1A1C1B / #242726, borde decorativo #303030;
    claro #F2F4F3 / #FFFFFF / #E6EAE8, texto #121212. Botón principal en
    claro #0F745F con hover #0B5E4D (color funcional, no de identidad).
    #1CB698 nunca como texto o borde en el tema claro. Bordes decorativos
    distintos de los que identifican controles (≥ 3:1).
  - Hero: nombre en #FFFFFF / #121212 y turquesa reservado a la etiqueta y
    las acciones; h1 desde `clamp(2.75rem, 4vw, 3.75rem)` en escritorio;
    descripción más ligera; retrato móvil de 140–160 px (sustituido el
    02-12-2026: vuelve a `min(55vw, 210px)`, ver «Cierre»); primera pantalla
    de 375 × 667 con nombre, especialidad, propuesta y CTA sin forzar
    alturas; evaluar quitar el marco desplazado; radios unificados en los
    componentes afectados.
  - Fondo cartográfico: opacidad 0,05 (oscuro) y 0,06 (claro),
    desvanecimiento detrás del texto, resplandor por tema y sin sombras de
    texto si el contraste lo permite. El SVG optimizado no se toca.
  - Botón «Enviar mensaje»: se alinea con el botón principal (sin el borde
    de 1 px).
- **Fuera de alcance:** selector de perfiles, servicios y proyectos nuevos,
  logotipo, favicons, imagen Open Graph, carga diferida de Leaflet.

#### 4.2 — Servicios profesionales
- **Objetivo:** sustituir Workflow por una sección de servicios.
- **Categorías (nombres iniciales; los vigentes están en «Nombres
  definitivos»):** GIS móvil; Bases de datos espaciales; Automatización y
  desarrollo GIS; Procesamiento y producción cartográfica; Desarrollo Web
  GIS; Infraestructura y servidores GIS. Más una solución destacada de
  Servicios GIS integrales (Open Source, Esri o híbrida según el caso).
- **Diseño:** tres columnas en escritorio; dos en móvil por decisión de
  diseño; una solo si no cabe de forma legible. Evaluar tarjetas compactas
  (icono, título y acción) que dejen ver los seis servicios, y si es viable la
  solución integral, en una pantalla móvil habitual, sin forzar alturas ni
  sacrificar legibilidad, accesibilidad o áreas de interacción.
- **Arquitectura:** catálogo centralizado; un único `<dialog>` nativo
  reutilizable para el detalle; el CTA de cada servicio abre el formulario
  de contacto con el asunto correspondiente. Sin otro carrusel.
- **Formulario:** añadir el asunto «Oportunidad laboral» (canal para
  empleadores sin selector de perfiles; hallazgo de la 4.1).
- **Incluye:** «Cómo trabajo» (diagnóstico, propuesta, implementación,
  entrega y acompañamiento), dentro del diálogo de la solución integral.
- **Decisiones definitivas (01-12-2026):**
  - Seis categorías originales y «Servicios GIS integrales» destacada **al
    final**. Tecnologías del catálogo con React, Astro, ArcPy y GDAL; en
    Desarrollo Web GIS también HTML, CSS y FastAPI.
  - Tarjetas (ajuste definitivo): icono a la izquierda del título en todos
    los anchos (tres columnas en escritorio, dos por debajo de 1024 px);
    por debajo de 360 px, composición centrada (icono, título y acción)
    porque la columna de texto no admite «Procesamiento» o
    «Infraestructura». En móvil, altura igual por fila y acción alineada
    abajo; altura según contenido, sin alturas fijas.
  - Nombres definitivos (sustituyen a los de «Categorías»): GIS móvil;
    Bases de datos espaciales; Automatización GIS; Producción cartográfica;
    Desarrollo Web GIS; Servidores GIS; Soluciones GIS integrales. Se
    conservan los identificadores internos, los alcances y las tecnologías;
    los asuntos del formulario usan los mismos nombres. Descripción de la
    sección: «Servicios de implementación, automatización y desarrollo de
    sistemas de información geográfica.»
  - Escritorio (ajuste definitivo): cada tarjeta muestra icono y título,
    una descripción breve (`descripcionCorta` en el catálogo, distinta del
    `resumen` del diálogo) y la acción abajo; alturas iguales por fila,
    separación de ~18 px y relleno de ~22 px. La integral conserva una
    jerarquía superior (más relleno, icono y título mayores). En móvil la
    descripción breve no se muestra.
  - La sección ocupa al menos la altura visible menos la cabecera
    (`calc(100dvh - var(--header-height))`, mismo patrón que Sobre mí y
    Proyectos), con el contenido centrado verticalmente; crece si no cabe. Acción de apertura: pastilla sutil «Ver detalle» («Ver
    solución» en la integral), fondo de acento al 12 % (16 % en hover y
    foco), sin flecha, decorativa (`aria-hidden`); el único control es el
    botón del título, estirado a toda la tarjeta. Clase genérica
    `.accion-detalle`.
  - «Cómo trabajo» no es un bloque de la página: sus cinco pasos se muestran
    solo en el diálogo de «Soluciones GIS integrales».
  - Escritorio: tres columnas y diálogo centrado y compacto. Móvil: dos
    columnas y *bottom sheet* (desplazamiento interno, botón de cierre y CTA
    de contacto siempre visibles; sin gestos de arrastre, librerías ni
    animaciones complejas). Un único `<dialog>`, un único catálogo
    (`js/datos/servicios.js`) y un único controlador; la presentación se
    adapta con CSS. Alternativas de reserva, por orden (no se implementan):
    acordeón compacto, modal a pantalla completa, detalle expandible.
  - El diálogo de proyectos queda intacto (sin módulo común).
  - El asunto del formulario pasa a `<select>`: los seis servicios,
    «Servicios GIS integrales», «Oportunidad laboral» y «Otro asunto». El CTA
    del servicio lo preselecciona, lleva al formulario y enfoca «Mensaje».
  - Iconos de Font Awesome Free 6.1.2 (misma licencia que los de redes) en
    un sprite local `images/iconos/servicios.svg`.
  - Verificación acotada: funcional, responsive y accesibilidad de lo
    cambiado; servicios sin efecto en proyectos ni carga de Leaflet; cuatro
    láminas (sección y diálogo, escritorio y móvil, ambos temas).
- **Ajustes finales (02-12-2026, aprobados por Ángel):**
  - Textos definitivos de los siete diálogos (descripción, alcance y
    tecnologías), copiados literalmente; tarjetas sin cambios. En el
    diálogo integral el encabezado «Tecnologías» pasa a «Enfoque
    tecnológico» (campo opcional `encabezadoTecnologias` del catálogo).
  - «Cómo trabajo» como selector compacto: cinco botones con icono y título
    (`aria-pressed`, grupo etiquetado) y un panel compartido con
    `min-height` de dos líneas que crece si hace falta. Sin mensaje
    inicial: el panel solo existe visualmente con una etapa activa (oculto
    con `hidden`, sin espacio ni fondo); el anuncio lo hace un contenedor
    `aria-live` siempre presente. Sin etapa activa al abrir; pulsar la
    activa la desactiva y oculta el panel. Estado activo con borde
    de 2 px, fondo de acento, título en negrita e icono de acento; foco
    visible independiente. Cinco columnas desde 768 px, tres en móvil y dos
    por debajo de 360 px (con tres, «Implementación» se corta a 320 px); sin
    reducir la tipografía.
  - Iconos de etapa en el mismo sprite (Font Awesome Free 6.1.2):
    magnifying-glass, clipboard, gear, box-open (Entrega; la variante con
    verificación solo existe en Pro) y handshake.
  - Foto del hero en móvil: recupera el tamaño de `main`,
    `min(55vw, 210px)` (206 px a 375, 176 px a 320), que la 4.1 había
    reducido a 150 px; tratamiento visual y escritorio sin cambios.

#### Cierre de Inicio, Sobre mí y Servicios (02-12-2026)
Ángel da por cerradas las tres secciones. Resumen de lo vigente (el detalle
está en 4.1 y 4.2; este bloque prevalece donde difieran):

- **Inicio:** identidad visual de GEOAVILA (3b.5); etiqueta profesional
  «Especialista y desarrollador GIS»; acciones «Ver proyectos» y
  «Contactar», enlace «Descargar CV (PDF)» en pestaña nueva y cuatro redes
  (4.1). Fotografía móvil con las dimensiones de la v2:
  `min(55vw, 210px)` (206 px a 375, 176 px a 320); escritorio y tratamiento
  visual sin cambios.
- **Sobre mí:** tres párrafos definitivos (el primero en negrita: «Soy
  egresado de Ingeniería Ambiental, especialista y desarrollador GIS.»).
  Cuatro indicadores: +5 (años de experiencia profesional), 24 (técnicos
  coordinados en campo), +30k (registros espaciales levantados) y +85k
  (fotografías gestionadas). Cuatro columnas desde 768 px y dos en móvil;
  cifra en Righteous centrada sobre la descripción; borde de acento
  izquierdo; en escritorio cifra de 2,5 rem y tarjetas de ~136 px de alto
  mínimo; en móvil, tamaños compactos. Se conserva la altura mínima de una
  pantalla de la sección.
- **Servicios:** siete servicios con los textos y tecnologías de la 4.2
  (`js/datos/servicios.js`). Descripción general: «Soluciones geoespaciales
  adaptadas a las necesidades de cada proyecto.» La tarjeta integral usa su
  propia `descripcionCorta` («Diseño e implementación de sistemas GIS
  integrando diferentes herramientas, plataformas y tecnologías.»); el
  diálogo conserva su `resumen`. Selector «Cómo trabajo» con panel oculto
  hasta elegir una etapa; diálogo centrado en escritorio y *bottom sheet* en
  móvil; el CTA preselecciona el asunto del formulario.
- **Criterios generales:** ancho máximo actual de los contenedores; otro
  ancho para Proyectos solo si el diseño lo justifica; no forzar que una
  sección quepa en una pantalla móvil a costa de la legibilidad. Inicio,
  Sobre mí y Servicios no se reabren salvo petición de Ángel.

#### 4.3 — Proyectos, contenido profesional y CV
- **Objetivo:** distinguir al menos dos tipos de proyecto sin forzar un
  mismo esquema: A) infraestructura GIS; B) desarrollo web y aplicaciones
  GIS.
- **Por evaluar:** catálogo con categorías y filtros, dos grupos en una
  misma sección (preferencia inicial: una sola sección) u otra distribución
  con ventajas claras; comportamiento responsive, exploración y claridad.
- **Arquitectura:** reutilizar datos, carrusel y diálogo actuales; sin
  duplicar sistemas ni refactorizar por completo sin justificarlo.
- **Campos A:** empresa y cliente, periodo y responsabilidades, metodología
  y resultados, fotografías, tecnologías, mapa cuando corresponda.
- **Campos B:** problema y solución, alcance y funcionalidades, arquitectura
  no confidencial, tecnologías, capturas o galería, repositorio público
  autorizado, demostración o enlace.
- **Reglas:** campos y componentes opcionales; solo se muestran con datos
  válidos y autorizados. Mapa opcional: sin mapa no se descarga Leaflet.
- **Criterio de redacción (desde la 4.2, para proyectos, CV y todo el
  contenido profesional):** lenguaje humano, profesional y técnicamente
  preciso; descripciones concretas de las actividades realizadas; sin
  eslóganes, promesas exageradas ni fórmulas genéricas («de principio a
  fin», «de la captura a la publicación» y similares).
- **Patrón de apertura (desde la 4.2):** reutilizar en las tarjetas de
  proyectos la pastilla `.accion-detalle` con un único control por tarjeta
  (botón o enlace estirado), en lugar del actual «Ver caso →».
- **Proyectos nuevos** (información definitiva con Ángel):
  - *Doctor del Agua* (Web GIS): acuerdo de privacidad; sin repositorio ni
    código; revisar capturas y textos para no divulgar información
    confidencial.
  - *NaviFiber* (desarrollo web): repositorio publicable; caso de estudio
    con tecnologías, arquitectura, capturas y enlaces autorizados; no
    presentar funciones pendientes como terminadas.
- **Se conservan** los proyectos profesionales actuales; la captura de
  `drenaje-tumbes` sigue pendiente de sustitución. Incluye la actualización
  del CV (hallazgo de la 4.1: no incluye Doctor del Agua ni NaviFiber y deja
  un hueco desde mayo de 2026). Al sustituirlo se conserva la ruta
  `documentos/CV-Angel-Avila-GIS.pdf`.

#### 4.3a — Sección Proyectos: proyecto destacado y filtros (completada)
- **Exploración:** prototipos aislados en `auditoria/prototipo-43/` (A,
  carrusel de tarjetas; C, proyecto destacado). Ángel eligió C y aprobó tres
  rondas de refinado (filtros compactos, flechas de producción a los lados
  de las miniaturas, contador, reserva de líneas, 4:3 en tablet).
- **Producción:** `index.html` (interior de `#projects`),
  `css/secciones/proyectos.css` (reescrito), `js/ui/proyectos.js` (nuevo;
  sustituye a `js/ui/carrusel.js`), `js/app.js`, `js/ui/imagenes.js`
  (`DESTACADO`), `js/datos/proyectos.js` (Doctor del Agua y NaviFiber;
  fechas reales y orden cronológico automático) y `js/ui/dialogo-proyecto.js`
  (oculta lo ausente, renumera y usa `textContent`; sin cambios visuales).
- **Catálogo:** Doctor del Agua (`desarrollo-gis`, «Aplicaciones Web GIS»,
  2026-10-05 a 2026-11-24, entregado) y NaviFiber (`desarrollo-web`, «Sitio
  web corporativo», desde 2026-11-11, en desarrollo; sin fecha de fin).
  Orden resultante: NaviFiber, Doctor del Agua y los seis de interferencias.
- **Filtro «Interferencias»:** sustituye a «Infraestructura» como filtro e
  identificador (`interferencias`); las etiquetas específicas y la
  descripción de la sección no cambian.
  Imágenes provisionales `images/casos/provisional-{doctor-del-agua,navifiber}-*.webp`.
- **Diagnóstico del carrusel anterior:** solo «Ver caso» (81×32 px) abría el
  detalle; `setPointerCapture` sin umbral impedía que un toque sobre la
  tarjeta llegara a ser clic.
- **Ajustes finales (aprobados por Ángel):**
  - La fila de miniaturas no muestra la barra de desplazamiento nativa
    (`scrollbar-width: none` y `::-webkit-scrollbar`). Se sigue desplazando
    con gestos, con las flechas y al elegir una miniatura.
  - La reserva del título por debajo de 1024 px baja a 2 líneas. Los títulos
    más largos crecen sin truncarse y bajan la navegación unos 26 px por línea
    extra: Huarmey y Cansas entre 320 y 390 px, y además Tumbes y
    Chicama-Virú a 320 px. A 768 px la altura la fija la imagen 4:3 y la
    navegación no se mueve.
  - Las descripciones cortas pasan a ser «Desarrollo de geoportales y
    detector de fugas.» (Doctor del Agua) y «Diseño y desarrollo de un sitio
    web corporativo.» (NaviFiber). Los diálogos no cambian.
- **Fallo previo corregido (commit propio):** por debajo de 1024 px la
  imagen del diálogo tomaba la altura del atributo `height` (903 px);
  `height: auto` en `.project-dialog-image img` en
  `css/componentes/dialogo-proyecto.css`.
- **Pruebas:** `auditoria/herramientas/proyectos43a.mjs`, 88/88. Cada
  ancho comprueba tres cosas:
  - Los proyectos con títulos de hasta 2 líneas dejan la navegación
    exactamente en la misma posición; un título más largo solo puede bajarla
    lo que ocupan sus líneas extra.
  - Ningún título ni descripción corta se recorta.
  - La fila de miniaturas no tiene barra nativa y sigue siendo desplazable.

#### 4.3b-R — Optimización responsive vertical y simplificación de contenidos (cerrada)
Etapa independiente del rediseño de los diálogos, aprobada por Ángel con su
revisor técnico tras el diagnóstico a 360 × 688. Sustituye las propuestas
A1–A5 del diagnóstico.
- **Viewports de referencia** (ancho × alto), en ambos temas: 1440 × 900,
  1366 × 768, 1280 × 720, 768 × 1024, 390 × 844, 375 × 812, **360 × 688**
  (móvil prioritario, el dispositivo real de Ángel) y 320 × 568.
- **Inicio:** sin cambios.
- **Sobre mí:** nuevos párrafos 2 y 3 (texto literal aprobado), sin cambios
  de CSS. A 360 × 688 la sección completa, con los cuatro indicadores, cabe
  en los 616 px útiles.
- **Servicios:** «Bases de datos espaciales» pasa a «Bases de datos» (tarjeta,
  diálogo y etiquetas, que salen del catálogo). Sin otros cambios.
- **Proyectos:** compactación solo en pantallas de poca altura, con dos
  consultas de medios al final de `proyectos.css`:
  - `(max-width: 767px) and (max-height: 720px)`: menos espacio vertical e
    imagen 21:9. A 360 × 688 las flechas y las miniaturas entran en la
    primera pantalla; el contador queda justo debajo. La 2:1 no bastaba.
  - `(min-width: 1024px) and (max-height: 800px)`: imagen 2:1 y menos
    espacio vertical. Con `max-height: 720px`, imagen 21:9. A 1280 × 720 y
    1366 × 768 entran flechas, miniaturas y contador.
- **Contacto:**
  - Sin selector «Asunto»: Nombre, Correo y Mensaje (4 filas,
    `min-height: 7.5rem`).
  - Texto: «¿Tienes un proyecto o necesitas una solución tecnológica?
    Escríbeme.»
  - Separación móvil entre introducción y formulario: 1.5rem.
  - El asunto va en el campo oculto `_subject` (`#contact-subject`):
    «Nueva consulta desde GEOAVILA» por defecto y «Consulta sobre …» desde
    cada servicio (`asunto` en `js/datos/servicios.js`).
  - `contacto.js` exporta `fijarAsunto()` y `restablecerAsunto()`. Se
    restablece tras un envío correcto, al reiniciar el formulario y al
    entrar por cualquier enlace a `#contact` que no sea el del diálogo de
    Servicios. Hace falta restablecerlo a mano porque asignar `.value` a un
    `input hidden` cambia su valor por defecto.
- **Unidades de viewport:** no se cambia `dvh` por `svh` mientras no haya un
  problema real en el dispositivo.
- **Ajustes finales tras la prueba en el celular real (360 × 688):**
  - Títulos: «Landing page de NaviFiber» y «Aplicaciones web del Doctor del
    Agua». Los seis de Interferencias no cambian.
  - Móvil de poca altura: título de 1.2rem (19,2 px) con interlineado 1.15, en
    Righteous. La reserva de altura pasa del título y la descripción a la
    tarjeta (`min-height: 11rem`) y «Ver detalle» va al pie. Así se elimina el
    hueco bajo los títulos de una línea.
  - Título de Cansas abreviado: «Defensas Ribereñas de la Qda. Cansas
    (Paquete Q-03)». Ocupa 2 líneas y la navegación queda en la misma
    posición en los 8 proyectos.
  - A 360 × 688, las flechas y las miniaturas caben en los 8 proyectos; el
    contador queda 3 px por debajo.
  - Contacto: el relleno superior en móvil pasa de 3rem a 1.25rem. El botón
    «Enviar mensaje» queda visible a 360 × 688.
- **Cierre (03-12-2026):** Ángel validó la versión publicada en su celular y
  dio la etapa por cerrada. No se hacen más ajustes visuales en las secciones
  principales.
- **Reserva para la adecuación legal:** se conserva el espacio actual entre
  el campo Mensaje y el botón «Enviar mensaje»; ahí irán el aviso de política
  de privacidad y el consentimiento para el tratamiento de datos personales
  (etapa 5). No se implementa todavía.

#### 4.3b — Diseño de diálogos (completada y publicada el 04-12-2026)
- **Plan:** `auditoria/plan-4.3b.md` (prevalece su §13). Informe del prototipo:
  `auditoria/informe-4.3b-1.md`.
- **Decisiones aprobadas (03-12-2026):**
  - **D1:** la lista de la solución se titula «Componentes del sistema» en
    Desarrollo GIS y se puede cambiar por proyecto (p. ej. «Funcionalidades»).
  - **D2:** títulos «El reto», «Mi aporte», «Solución GIS», «Resultados» y
    «Tecnologías»; en Desarrollo web, «Características». Cada proyecto puede
    cambiarlos con `caseStudy.encabezados`.
  - **D3:** estados `en-desarrollo`, `entregado` y `finalizado` con etiquetas
    fijas; Interferencias sin estado por ahora.
  - **D4:** el botón de cierre reproduce el de Servicios, sin tocar Servicios.
  - **D5 (revisada por la 4.3c):** sin módulo compartido. `mostrarMiniatura`
    es una función privada de `js/ui/galeria.js`; `fila-miniaturas.js` no
    llegó a producción.
  - **D6:** «Recursos del proyecto», solo con enlaces `https:` reales.
  - **D7:** periodo abierto «noviembre de 2026 — actualidad».
- **Producción** (commit «Rediseña los diálogos de proyectos con estado,
  galería opcional y enlaces»): `index.html` (diálogo y enlace a
  `galeria.css`), `css/componentes/dialogo-proyecto.css` (reescrito),
  `css/componentes/galeria.css` (nuevo), `js/ui/dialogo-proyecto.js`,
  `js/ui/galeria.js` (nuevo), `js/ui/imagenes.js` (`GALERIA`,
  `atributosMiniatura`) y `js/datos/proyectos.js` (solo `estado`
  normalizado).
- **Sin galería ni enlaces en producción:** ningún proyecto los tiene hasta
  que haya recursos reales; sus bloques quedan ocultos. Los recursos
  temporales del prototipo (`temporales-43b.js`, el gancho de `app.js`,
  `images/temporales/`, `scripts/temporales-43b.py`) no se trasladaron.
- **Pruebas:** diálogo 44/44 en los 8 viewports, cierre 8/8, Leaflet 10/10,
  contraste y foco sin fallos; reducción media de altura −18,9 % a
  1280 × 720 y −12,9 % a 360 × 688.
- **Abierto para la revisión editorial:** capturas verticales (en móvil
  quedan de unos 91 px de ancho; se recomienda agruparlas en una imagen
  horizontal) y NaviFiber sin `solution` («Características» oculto).

#### 4.3c — Catálogo de Proyectos: carrusel de tarjetas con puntos (completada y publicada el 04-12-2026)
- **Motivo:** en una prueba con una persona que no conocía el portafolio,
  las miniaturas no resultaron intuitivas en móvil.
- **Prototipo:** `auditoria/prototipo-43c/` (desde `prototipo-43b/`).
  Informe: `auditoria/informe-4.3c-1.md`. Referencia: el prototipo A de la
  4.3a; `46a0e30` solo se consultó.
- **Comportamiento publicado:**
  - Tarjetas verticales: 1 por página por debajo de 768 px, 2 entre 768 y
    1023 px y 3 desde 1024 px. Todas en una fila flex, así que miden lo
    mismo y la navegación no se mueve entre páginas. Títulos y descripciones
    completos, sin `line-clamp`.
  - Controles centrados: anterior · puntos · siguiente, 0,75 rem entre
    controles (0,25 rem por debajo de 360 px). Puntos de 24 × 24 px fijos,
    el activo más ancho y con `aria-current`; etiquetas «Proyecto n de N:
    {título}» o «Página n de N, proyectos a a b». El contador «n / N» solo
    aparece si los puntos no caben.
  - Sin navegación circular: anterior deshabilitada en la primera página y
    siguiente en la última (opacidad 0,4). Si el foco estaba en la flecha
    que se deshabilita, pasa al punto activo.
  - El diálogo se abre **solo con «Ver detalle»** (decisión de Ángel del
    04-12-2026): es el único botón de la tarjeta (`button.project-link
    .accion-detalle`, nombre «Ver detalle de {título}», área táctil ampliada
    a unos 44 px sin cambiar su tamaño visual). Imagen, título y descripción
    no abren.
  - Gestos: arrastre tras 8 px horizontales dominantes; más de 40 px cambia
    de página, limitado a los extremos con resistencia; se suprime solo el
    clic posterior a un arrastre; `pointercancel` devuelve la página.
  - `inert`, anuncios y etiquetas usan el rango realmente visible (la última
    página se alinea al final y puede repetir tarjetas).
  - Filtros, orden cronológico e identidad visual sin cambios.
  - Compactación por altura de la 4.3b-R rehecha; se conserva
    `min-height: 11rem` (quitarlo solo ahorraba 2 px).
- **Producción** (commit «Sustituye las miniaturas de Proyectos por un
  carrusel de tarjetas con puntos»): `index.html` (interior de `#projects`),
  `css/secciones/proyectos.css`, `js/ui/proyectos.js`
  (`initCarruselProyectos`), `js/ui/imagenes.js` (`TARJETA` sustituye a
  `DESTACADO`) y `js/app.js` (nombre importado).
- **Correcciones de Claude en la revisión:** el foco se perdía al cambiar de
  página (se movía antes de quitar `inert`) y el deslizamiento táctil se
  cancelaba por el `lostpointercapture` de la captura implícita del hijo.
- **Pruebas:** `carrusel43c.mjs` 165/165 (prototipo con y sin datos
  temporales y copia de producción), cierre 8/8, Leaflet 10/10, contraste y
  foco sin fallos, contraste de los puntos ≥ 5,7:1. Primera pantalla a
  360 × 688: la navegación termina en el px 659 de 688 en todas las páginas
  y filtros; también caben a 1280 × 720 y 1366 × 768.
- **Imágenes:** nada del catálogo antes de llegar a Proyectos; en móvil
  nunca la variante de 800 px. Chrome precarga 1 o 2 tarjetas contiguas
  (480 px) por su propio `loading="lazy"`; no se añadió lógica propia.

#### Trabajos futuros de proyectos (documentados, no se implementan aún)
- **Doctor del Agua:** demo frontend independiente con datos simulados;
  reconstrucción de interfaces en Penpot para su presentación pública;
  diagramas técnicos y capturas. No publicar código ni información privada
  del cliente.
- **NaviFiber:** capturas definitivas; enlace al repositorio original;
  enlace al sitio oficial cuando se publique.
- **Geoportal de monitoreo de agua del río Rímac:** proyecto académico
  propio; categoría futura Desarrollo GIS; pendiente de mejoras,
  documentación y publicación. No se incorpora todavía al catálogo.

### Etapa 5 — Política de privacidad
- **Objetivo:** informar el tratamiento de datos del formulario (Ley 29733 y
  su reglamento de 2025).
- **Archivos:** `privacidad.html`, `index.html` (aviso y enlace junto al
  formulario, enlace en el pie), CSS correspondiente.
- **Ubicación en el formulario:** el aviso y el consentimiento van en el
  espacio entre el campo Mensaje y el botón «Enviar mensaje», que se reservó
  al cerrar la 4.3b-R (no se reduce entretanto).
- **Contenido:** responsable, finalidad, destinatarios (FormSubmit o el
  servicio que lo reemplace), conservación, derechos ARCO y cómo ejercerlos.
- **Requiere de Ángel:** validar el texto, idealmente con asesoría local.
- **Terminado cuando:** la página está enlazada desde el formulario y el pie.
- **Formulario (cierre de 5.1–5.2, 15-12-2026):** FormSubmit se sustituye por
  Web3Forms (`https://api.web3forms.com/submit`, `access_key` pública en el
  HTML). Con JS: POST JSON en la misma página; éxito solo con `response.ok` y
  `success === true`; rechazo con 2xx o 4xx y JSON del proveedor con
  `success === false`; envío sin confirmar ante 5xx, redirecciones, cuerpos
  ilegibles, fallo de red o tiempo agotado (15 s con `AbortController`, que
  cubre la lectura de la respuesta). Guardia contra envíos simultáneos, sin
  reintentos automáticos; los datos y la casilla solo se limpian con éxito
  confirmado. Sin JS: POST HTML con `redirect` a `#contact`. Honeypot
  `botcheck` (Web3Forms lo marca como obsoleto y recomienda un captcha).
- **Retención en Web3Forms (aclarada con su soporte, 19-12-2026):** los
  envíos se conservan 30 días en los sistemas activos; tras eliminarse de
  ellos, las copias de seguridad pueden conservarse hasta tres meses más y se
  sobrescriben en el ciclo habitual de respaldo. Recogido en los apartados 5
  y 10 de la política. Sin confirmar: el plazo de conservación y el contenido
  de los registros técnicos de cada envío (IP, navegador).
- **Fecha de publicación (19-12-2026, hora de Lima):** debe coincidir en
  todos los puntos: en `privacidad.html`, «Vigente desde el…» y la línea de
  «Historial»; en `index.html`, el campo oculto `version_politica`; en
  `sitemap.xml`, los `lastmod`.
- **5.3 (completada y publicada el 19-12-2026; commit 3655305):** aviso no modal «Analítica del sitio» y botón
  «Preferencias de cookies» en el pie de `index.html` y `privacidad.html`.
  La decisión se guarda en `geoavila-consentimiento-analitica`
  (`version`, `decision`, `fecha`, `expira`) durante 180 días, tanto al
  aceptar como al rechazar; un registro vencido o inválido vuelve a mostrar
  el aviso y, si falla la escritura, la elección se aplica solo a la página
  actual. Es independiente del tema y del formulario. Estado expuesto para
  la 5.4 en `js/consentimiento/estado-analitica.js`
  (`obtenerEstadoAnalitica`, `alCambiarConsentimiento` y el evento
  `geoavila:consentimiento-analitica`). A 320 px los enlaces legales del
  pie se apilan; mientras el aviso está abierto se reserva espacio al final
  de la página para que el pie siga accesible.
- **5.4 (completada y publicada el 19-12-2026; commit cce798f):**
  GA4 (`G-N1JC3LLYE8`, `js/consentimiento/analitica-ga4.js`) se carga solo
  en el host de producción y después de aceptar, con Consent Mode básico:
  los cuatro permisos en `denied` por defecto y solo `analytics_storage` en
  `granted` al aceptar. Los parámetros van con `gtag("set")` antes de `js` y
  `config`, porque la etiqueta ignora los de un `config` en la página:
  cookies `portafolio_ga*` solo en el host durante 180 días, `page_location`
  sin consulta ni fragmento, `page_referrer` limitado al origen, Google
  Signals y personalización de anuncios desactivados. Eventos propios:
  `ver_proyecto`, `ver_servicio`, `seleccionar_servicio` y `generate_lead`
  (solo con éxito confirmado del formulario). Al retirar el consentimiento:
  `ga-disable`, `analytics_storage` en `denied`, borrado de las cookies y
  recarga si el navegador permite guardar el rechazo o eliminar la
  aceptación anterior; si no, aviso y analítica detenida en esa página.
  Criterio aceptado: GA4 puede terminar de enviar un lote que ya tenía en
  cola; las acciones posteriores a la retirada no generan eventos. Ajustes
  del panel confirmados en la etiqueta descargada el 19-12-2026: sin vistas
  por cambios del historial ni datos proporcionados por usuarios;
  formularios, vídeo y búsqueda en el sitio desactivados. Validación: 51 de
  51 pruebas con la etiqueta y la recogida interceptadas (`ga4-54.mjs`),
  más las regresiones de consentimiento (82/82) y Web3Forms (49/49).
- **5.5 (cerrada y validada en producción el 19-12-2026, hora de Lima):**
  revisión final y publicación de la v3 desde `main` en 2edd8ff. Incorporados desde
  `publicar-portafolio-v3`: retención de Web3Forms en los apartados 5 y 10
  de la política, y `https://portafolio.geoavila.work/privacidad` como
  canónica y URL del `sitemap.xml` (los enlaces internos siguen relativos a
  `privacidad.html` para Live Server; Cloudflare redirige `/privacidad.html`
  a `/privacidad`). Validación en el dominio público:
  - `/privacidad` respondió 200 y `/privacidad.html` redirigió a
    `/privacidad`.
  - Web3Forms entregó el envío sin JavaScript con el consentimiento y la
    versión vigente de la política, y devolvió a `/#contact`.
  - GA4 respetó la aceptación y la retirada. DebugView mostró `page_view` y
    `ver_proyecto` con `id_proyecto=navifiber`.

### Etapa 6 — Migración a Cloudflare (completada el 15-12-2026)

El planteamiento original que sigue se conserva por historial. La decisión
final sobre GitHub Pages y `CNAME` figura en «Resultado».

- **Objetivo:** servir el sitio desde Cloudflare (Workers con recursos
  estáticos) en el mismo dominio.
- **Archivos:** `wrangler.jsonc` y configuración de despliegue; `CNAME` se
  retira solo cuando el dominio ya apunte a Cloudflare.
- **Opcional:** reemplazar Web3Forms por un Worker propio de contacto en el
  dominio (p. ej. `api/contacto`).
- **Ojo:** la redirección de Web3Forms en el plan gratuito exige el mismo
  dominio; hacer un envío de prueba tras el cambio de alojamiento.
- **Terminado cuando:** el dominio carga desde Cloudflare, la vista previa de
  WhatsApp y Open Graph sigue funcionando y GitHub Pages queda desactivado.
- **Resultado (15-12-2026):** el Worker `geoavila-portafolio` sirve
  https://portafolio.geoavila.work/. La configuración (`wrangler.jsonc`,
  `.assetsignore` y `_headers`, solo con recursos estáticos, sin script ni
  fallback de SPA) se integró en `main` con el commit f608817, sobre la
  versión estable 28484ee. El archivo `CNAME` del repositorio se conserva
  para el respaldo. El registro DNS CNAME anterior se retiró al asociar el
  dominio al Worker; sus valores quedan documentados para restaurarlo.
- **Verificado:** la portada responde 200 por HTTPS y HTTP redirige a HTTPS;
  URL canónica, `robots.txt` y `sitemap.xml` correctos. El `noindex` se
  aplica en la URL temporal de workers.dev y la portada pública se sirve sin
  él. Google Search Console confirmó en vivo que la portada se puede indexar
  y detectó un elemento válido de Página de perfil; Bing confirmó que la
  portada sigue indexada y que Bingbot puede rastrearla en la prueba en vivo.
  PageSpeed Insights igualó la referencia previa a GA4: 100 en rendimiento,
  accesibilidad, buenas prácticas y SEO, y 2/2 en navegación agéntica, en
  móvil y escritorio.
- **Reversión:** retirar la asociación del dominio al Worker y restaurar el
  registro DNS CNAME `portafolio` → `awavila03.github.io` en Solo DNS y con
  TTL Automático. GitHub Pages queda como respaldo (no se desactiva).
- **Integración en `portafolio-v3`:** configuración de Cloudflare
  incorporada con el merge 5e0c162 y referencia al alojamiento actualizada
  en `privacidad.html` (80387df).

### Etapa 7 — Libro de reclamaciones virtual (postergada)
- **Antes de ejecutarla:** verificar las obligaciones aplicables.
- **Objetivo:** libro virtual conforme a la normativa de Indecopi.
- **Archivos:** `libro-reclamaciones.html`, `js/ui/libro.js`, Worker y
  esquema D1, enlace en el pie.
- **Cambios:** formulario con los campos de la hoja oficial; el Worker asigna
  un número correlativo y lo guarda en D1; el navegador genera la constancia
  para descargar o imprimir; copia automática al correo del consumidor;
  forma de que Ángel consulte y responda los reclamos.
- **Pendiente de decidir:** servicio de envío de correo (los Email Workers de
  Cloudflare solo envían a direcciones verificadas); confirmar el plazo de
  respuesta en el reglamento vigente.
- **Terminado cuando:** un reclamo de prueba recibe número, constancia y
  correo, y queda registrado en D1.

### Etapa 8 — Mapas por proyecto con GeoJSON y COG (postergada)
- **Objetivo:** varias capas GeoJSON y ortofotos COG por proyecto.
- **Archivos:** `js/datos/proyectos.js` (lista de fuentes con tipo, URL y
  estilo), `js/mapas/`, Worker o R2 para los datos.
- **Pendiente de decidir:** si el Worker sirve teselas derivadas del COG o si
  se usa un lector COG en el navegador.
- **Terminado cuando:** al menos un proyecto muestra varias capas y una
  ortofoto, con estados de carga y error.
- **Revisar:** el centro del mapa del Rímac (−12,0287, −77,0022) está a
  ~36 km de la ubicación de la foto del proyecto; confirmar la ubicación.
- **Requisito de seguridad obligatorio:** revisar las ventanas emergentes
  que hoy se construyen con atributos GeoJSON interpolados en HTML
  (`js/mapas/mapa-proyecto.js`); usar nodos de texto o `textContent`, sin
  insertar datos no confiables como HTML. Detectado en la 2b, no se
  corrige ahí.

### Etapa 9a — Validación y publicación en Cloudflare Workers (cerrada el 19-12-2026)
- **Objetivo:** validar la v3 (semántica, accesibilidad, enlaces, metadatos,
  vista previa social, formulario) y publicarla en Cloudflare Workers con el
  dominio actual; README actualizado.
- **Requiere de Ángel:** autorización de merge a `main` y push.
- **Terminado cuando:** el dominio sirve la v3 sin hallazgos altos.
- **Cierre (19-12-2026, hora de Lima):** v3 publicada y validada en
  producción con 2edd8ff. La evidencia está en la 5.5 (etapa 5 y registro
  de etapas). Sigue pendiente la validación legal de privacidad.

### Etapa 9b — Auditoría definitiva (postergada)
- **Objetivo:** auditoría completa tras las etapas posteriores (6, 7, 8 e
  identidad pendiente), con lector de pantalla.

---

## Pendientes y preguntas abiertas

- **Próxima tarea de contenido:** NaviFiber. Revisión editorial, fechas e
  imágenes definitivas (4.3;
  primera versión incorporada en la 4.3a). Doctor del Agua quedó completa el
  14-12-2026, incluida su portada 4:3 definitiva.
- Validación legal de privacidad y libro de reclamaciones (etapas 5 y 7).
- ~~Adecuación legal del formulario (aviso de privacidad y consentimiento)~~:
  implementada en la etapa 5 y publicada el 19-12-2026.
- Servicio de correo para el libro (etapa 7).
- Lectura de COG: teselas en Worker o en navegador (etapa 8).
- ¿Existe una versión de mayor resolución de `drenaje-tumbes`? (etapa 3).
- Capas reales del Rímac (GeoJSON): se publican en la etapa 8.
- Imagen de `drenaje-tumbes` provisional (captura de 794 px): Ángel
  recuperará una del proyecto y se generarán sus variantes con
  `scripts/imagenes.py`. No bloquea ninguna etapa.
- ~~Prueba 8 intermitente de `teclado.mjs` (`inert` del carrusel)~~: deja de
  aplicar; el carrusel se eliminó en la 4.3a. `teclado.mjs` queda obsoleto y
  su cobertura de Proyectos pasa a `proyectos43a.mjs` (88 pruebas).
- Herramientas de auditoría (`auditoria/herramientas/`, fuera de git): se
  conservan para las siguientes etapas; posibilidad de versionarlas más
  adelante en un repositorio privado (sin ampliar el alcance actual).

### Consultas históricas resueltas en 4.3b y 4.3c

Ambas etapas se cerraron el 04-12-2026. Se conservan las preguntas de
planificación originales para documentar el proceso de los prototipos.

- Aprobación del prototipo 4.3b-1. Hay que decidir el tratamiento de las
  capturas verticales en móvil y reevaluar D5 a la luz de la 4.3c.
- Plan de la 4.3c (carrusel de tarjetas con puntos) y orden respecto del
  traslado de la 4.3b-2.

### Pendientes de diseño (fuera de la etapa 2a)

- **Animaciones:** propuesta visual pendiente de aprobación de Ángel; no se
  implementa hasta entonces.

1. **Jerarquía del CTA principal** y **botón primario/secundario:**
   decididos en la etapa 4.1.
2. **Logo GEOAVILA y sus variantes:** resuelto en el repositorio de
   identidad; integración en la 3b.5.

---

## Registro de etapas

Las entradas conservan las atribuciones históricas. La validación de la
v3 en `2edd8ff` y el cierre posterior de la imagen en `d3c49bc` se
documentan por separado.

| Etapa | Estado | Fecha | Commit | Notas de revisión |
|---|---|---|---|---|
| 0 | Completada | 2026-11-29 | e91a6d6 | Alias de FormSubmit, envío con `fetch`, campo trampa. Probado en local y en el dominio. |
| 1a | Completada | 2026-11-29 | 0858628 | Codex: módulos y CSS por secciones. Claude: corrigió `projectsList` sin declarar en `dialogo-proyecto.js` y devolvió `.site-logo` (escritorio) a `css/responsive.css`. Verificado con capturas, estilos calculados e interacción. |
| 1b | Completada | 2026-11-29 | bf44b00 | Codex: capas, Leaflet en `css/vendor/`, logo del pie explícito, JS reindentado. Claude: reubicó la declaración `@layer` bajo «Estilos». Estilos calculados iguales en 20 estados (incl. diálogo con mapa y menú). |
| 2a | Completada | 2026-11-29 | 2c826fe | Codex: tokens, script inicial, `tema.js`. Claude: anillo de foco C40 para Leaflet y `applyTheme` reutilizado al iniciar. Contraste 0 fallos, tema 8/8. |
| 2b | Completada | 2026-11-29 | 7c9a561 | Codex: implementación completa dentro de los archivos permitidos. Claude: sin correcciones de código. 9/9 + 6/6 mapas + regresión limpia. |
| 3.1 | Completada | 2026-11-29 | ca9687e | Codex: script, 19 variantes, srcset compartido. Claude: respaldo, borrado de originales, `--origen`/`--solo` y documentación del script. |
| 3.2 | Completada | 2026-11-29 | d61e6c9 | Codex: fuentes, 14 @font-face, 7 SVG, licencias. Claude: descargas verificadas, subconjuntos latin-ext/vietnamese para equivalencia exacta, medición que descarta preload. Sin correcciones de código. |
| 3.3 | Completada | 2026-11-29 | 8f13283 | Codex: cargador y estados. Claude: revirtió cambio de texto no pedido; corrección de raíz del cierre del diálogo. |
| 3.4 | Completada | 2026-11-29 | 261968d | Ejecutado por Claude (excepción autorizada): precisión 2 sin `mergePaths`, −56 %, sin cambios visibles. |
| 3b.1–3b.4.2 | Completadas | 2026-11-30 | (repositorio `geoavila-identidad`) | Identidad aprobada por Ángel con revisión de ChatGPT; ver el `PLAN.md` de ese repositorio. |
| Reorganización | Aprobada | 2026-11-30 | — | Prioridad a publicar: 3b.5, 4.1, 4.2, 4.3, 5, 9a. Postergadas (no canceladas): 3b.4.3–3b.4.5, 6, 7, 8, 9b. Perfiles descartados. |
| 3b.5 | Completada | 2026-11-30 | «Integra la identidad visual de GEOAVILA en la cabecera, el pie, los favicons y la vista previa social» | Codex: logo en línea, tokens, favicons, script Open Graph. Claude: ruta relativa en el script, iteraciones de escala (240 → 220 → 200 px; Ángel fija 180 px, unificado en todos los anchos) y logotipo tipográfico monocromo en el pie (140 px). Verificado: colores por tema, 320–1280 px sin desbordamientos, nombre accesible, `forced-colors`, favicons por esquema del sistema y regresión idéntica fuera de cabecera y pie. |
| 4.1 | Completada | 2026-12-01 | «Unifica el posicionamiento profesional, la jerarquía de CTA y la paleta oficial del sitio» | Codex: hero, metadatos, paleta, CTA, CV renombrado, redes y pie (tres entregas). Claude: decisiones en PLAN.md y verificación en navegador; sin correcciones de código. Ajustes de Ángel: cuatro redes en el hero y discretas en el pie, sin «Volver al inicio», CV en pestaña nueva. Verificado: 375 × 667 con nombre, propuesta y CTA visibles; contraste 0 fallos (texto y estados); tema 8/8, teclado 9/9, diálogo 8/8, Leaflet 10/10; CV servido y abierto en pestaña nueva. |
| 4.2 | Completada | 2026-12-02 | «Sustituye Workflow por la sección de servicios con diálogo adaptable y asunto preseleccionado»; foto del hero aparte: «Recupera las dimensiones originales de la fotografía del hero en móvil» | Codex: catálogo, tarjetas, diálogo adaptable, select de asunto, selector «Cómo trabajo» y ajustes finales. Claude: sprite de iconos, CTA al campo del asunto, regla compartida `.descripcion-seccion`, altura del panel y verificación. Verificado: textos exactos de 7 tarjetas y 7 diálogos; preselección de los 7 asuntos; selector con ratón y teclado; 320–1280 en ambos temas sin desbordamiento; diálogo de proyectos 8/8; consola sin errores. |
| Cierre 4.1–4.2 | Completado | 2026-12-02 | 942252b, c657e81, 8b4181d | Descripción general de Servicios, `descripcionCorta` propia de la tarjeta integral (Claude, cambio menor) y nueva redacción e indicadores de Sobre mí (Codex). Verificado: textos exactos, 4 indicadores uniformes en 1280/375/320, ambos temas, sin desbordamiento, contraste AA. |
| Documentación | Completada | 2026-12-02 | «Actualiza documentación y contexto de continuidad para la etapa 4.3» | PLAN.md, README.md, AGENTS.md, licencias y CONTEXTO.md al día. |
| 4.3a | Completada | 2026-12-02 | «Implementa el proyecto destacado con miniaturas, filtros y orden cronológico»; «Corrige la altura de las imágenes en los diálogos de proyectos» | Codex: prototipos A y C, refinados, traslado a producción, catálogo, «Interferencias», fechas, orden cronológico y altura de la imagen del diálogo. Claude: correcciones menores (supresión de clic tras arrastre en A, altura de miniaturas, `scroll-snap` de la fila, proporción 4:3 en tablet, orden `srcset`/`src` que evitaba descargar 800 px en móvil), pruebas y documentación. Ajustes finales: sin barra nativa en las miniaturas, reserva de título de 2 líneas y descripciones cortas de Doctor del Agua y NaviFiber. Verificado: 88/88, diálogo 8/8, contraste y estados 0 fallos, Inicio, Sobre mí, Servicios y Contacto idénticos a la base, sin errores de consola. |
| 4.3b-R | Cerrada (validada en el celular de Ángel el 2026-12-03) | 2026-12-02 | «Optimiza la altura en móvil y simplifica Sobre mí, Servicios y Contacto»; «Ajusta los títulos de los proyectos de desarrollo y compacta Proyectos y Contacto en móvil»; «Abrevia «Quebrada» en el título del proyecto de Cansas» | Codex: textos, catálogo de servicios, formulario sin selector y asunto oculto, CSS de Contacto y consultas por altura en Proyectos. Claude: diagnóstico a 360 × 688, simulación de proporciones (2:1 insuficiente en móvil) y verificación. Verificado en 8 viewports y ambos temas: a 360 × 688 caben Sobre mí completa, la tarjeta destacada de Servicios y la navegación de Proyectos; Inicio sin cambios; asunto 34/34 con FormSubmit interceptado; proyectos 88/88; sin títulos recortados ni desbordamiento. |
| 4.3b | Completada y publicada | 2026-12-04 | «Rediseña los diálogos de proyectos con estado, galería opcional y enlaces» | Codex construyó el prototipo con dos rondas (tipografía y alineación; controles fijos de la galería). Claude: verificación y traslado. D5 sin módulo compartido. Verificado: diálogo 44/44 en 8 viewports, cierre 8/8, Leaflet 10/10, contraste y foco sin fallos, sin recursos temporales en producción. |
| 4.3c | Completada y publicada | 2026-12-04 | «Sustituye las miniaturas de Proyectos por un carrusel de tarjetas con puntos» | Codex: prototipo y dos rondas (controles centrados y sin vuelta circular; apertura solo con «Ver detalle»). Claude: correcciones de foco y de captura táctil, pruebas y traslado. Verificado: carrusel 165/165, cierre 8/8, Leaflet 10/10, contraste y foco sin fallos; a 360 × 688 la navegación cabe en todas las páginas y filtros. |
| 4.3 Doctor del Agua | Completada y publicada | 2026-12-14 | «Completa la ficha de Doctor del Agua con textos, portada, galería y enlaces»; «Amplía los textos del diálogo de proyectos a todo el ancho disponible» | Ángel aprobó los textos y la revisión visual. Claude: imágenes (1920 px copia del original; 480/800/1200 a calidad 92), revisión y ajustes menores (posición de la galería, `encuadre` de la portada, textos reducidos, ancho de los textos). Codex: datos de la ficha, `etiqueta` de enlaces y `notaEnlaces`. Verificado en navegador a 360 y 1280: orden de secciones, metadatos, enlaces, nota, galería 8/8, Rímac sin cambios, sin errores de consola. Después: portada 4:3 definitiva (sin `encuadre`, como las demás), marco de la galería 16:9 y pie centrado bajo la imagen principal, antes de las miniaturas; diálogo con radio de 36 px desde 768 px (16 px en móvil), portada de 28 px y botón de cierre circular retraído 6 px. Cerrados la ficha y el ajuste estético de los diálogos. |
| 4.3 (resto) | Pendiente | | | Contenido de las fichas de proyecto (descripciones, imágenes, galerías, tecnologías y enlaces reales) y CV. Ver CONTEXTO.md §8. |
| SEO 1 | Completada y publicada | 2026-12-14 | «Añade robots.txt y sitemap.xml y completa los datos estructurados» | `robots.txt` (rastreo permitido y sitemap), `sitemap.xml` solo con la URL canónica y JSON-LD con `sameAs` (LinkedIn y GitHub) y `dateModified`. Open Graph y Twitter intactos. Pendiente de Ángel: Search Console y Bing Webmaster Tools. Siguientes opciones evaluadas sin aprobar: resumen estático de servicios y proyectos, `404.html`, precarga de fuentes según PageSpeed. |
| SEO 2 | Completada y publicada | 2026-12-14 | «Corrige el contraste de «Ver detalle» en las tarjetas de proyectos del tema claro»; «Recomprime las imágenes de Tumbes desde el original como fotografía» | PageSpeed Insights del 14-12-2026 (referencia previa a Google Analytics), móvil y escritorio: rendimiento 100, accesibilidad 96, prácticas recomendadas 100, SEO 100, navegación agéntica 2/2; FCP 0,9 / 0,2 s, LCP 1,1 / 0,3 s, TBT 0 / 0 ms, CLS 0 / 0,005, Speed Index 0,9 / 0,3 s. Ajustes: «Ver detalle» de las tarjetas de proyecto en tema claro con `--color-primary-hover` (4,02 → 5,43:1; activo 3,80 → 5,14:1); tema oscuro (4,86 y 4,51) y Servicios (≥ 4,54) ya cumplían. `drenaje-tumbes` regenerada desde el original como «foto» a calidad 82: 794 px 221,2 → 143,8 KiB y 480 px 87,5 → 58,5 KiB. Descartada la variante de 640 px (20–50 KiB por tarjeta con rendimiento ya en 100). **Validación final (14-12-2026, commit 28484ee), referencia definitiva previa a Google Analytics:** 100 en rendimiento, accesibilidad, prácticas recomendadas y SEO, y navegación agéntica 2/2, en móvil y escritorio. Etapa de optimización y accesibilidad cerrada. |
| 5.1–5.2 | Completadas y publicadas | 2026-12-19 | — | Política de privacidad y cookies (`privacidad.html`), casilla de consentimiento con `consentimiento` y `version_politica`, enlace en el pie y `sitemap.xml`. Formulario migrado de FormSubmit a Web3Forms (Codex: formulario, manejador y política; Claude: correcciones tras la revisión de ChatGPT en la clasificación de respuestas, el mensaje de envío sin confirmar y los textos del proveedor). Verificado: 49 pruebas simuladas (`web3forms.mjs`: éxito, rechazos 400/429/200, 5xx, 4xx con HTML, redirección, cuerpo ilegible, fallo de red, tiempo agotado también durante la lectura, doble envío y POST nativo sin JS) y un envío real desde Live Server con entrega en Gmail, Reply-To correcto, registro en Submissions y ambos campos de consentimiento. El envío real usó el asunto general; el asunto por servicio se verificó solo en simulación. Tiempo de respuesta no medido. Cerradas en local el 15-12-2026; fecha, retención y retorno sin JavaScript resueltos en la 5.5. |
| 5.3 | Completada y publicada | 2026-12-19 | 3655305 «Añade el gestor de consentimiento de analítica» | Codex: estado, aviso, estilos y pie. Claude: espaciados compactos en móvil, apilado de los enlaces legales por debajo de 360 px y reserva de espacio al final mientras el aviso está abierto. Aviso no modal y «Preferencias de cookies» en ambas páginas; decisión de 180 días, independiente del tema y del formulario. Validación: 82 de 82 pruebas (`consentimiento53.mjs`: primera visita, persistencia entre páginas, cambio de decisión, vencimiento y registros inválidos, fallo de almacenamiento, teclado, 8 viewports con uso funcional a 320 × 568, contraste AA en ambos temas, tema y formulario); sin solicitudes a GA4. Altura del aviso a 320 × 568 (279 px, 49 %) aceptada por Ángel. |
| 5.4 | Completada y publicada | 2026-12-19 | cce798f «Integra Google Analytics con el consentimiento del portafolio» | Codex: módulo de GA4, eventos propios y retirada. Claude: parámetros con `set` antes de `js` (la etiqueta ignoraba los del `config`), pruebas interceptadas y textos de la política. Consent Mode básico; cookies `portafolio_ga*` solo en el host, 180 días; URLs sin consulta ni fragmento y referente limitado al origen. Retirada: sin eventos nuevos, cookies borradas y recarga solo si se guarda el rechazo o se elimina la aceptación; un lote ya en cola puede salir (criterio aceptado). Etiqueta del 19-12-2026 sin vistas por historial ni datos proporcionados por usuarios. Validación: 51/51 (`ga4-54.mjs`), 82/82 de consentimiento y 49/49 de Web3Forms; nada salió hacia Google. |
| 5.5 | Cerrada y validada en producción | 2026-12-19 | 0298d5e «Prepara la publicación del portafolio v3»; 2edd8ff «Actualiza la fecha de modificación del portafolio» | v3 publicada desde `main` en 2edd8ff (fecha en hora de Lima). Retención de Web3Forms (apartados 5 y 10) y canónica `/privacidad` en la política y el sitemap. En el dominio público: `/privacidad` 200 y `/privacidad.html` redirige a `/privacidad`; Web3Forms entregó el envío sin JavaScript con el consentimiento y la versión vigente de la política, y devolvió a `/#contact`; GA4 respetó la aceptación y la retirada, y DebugView mostró `page_view` y `ver_proyecto` con `id_proyecto=navifiber`. |
| 9a | Cerrada: publicada y validada en producción | 2026-12-19 | 2edd8ff | v3 publicada y validada (fecha en hora de Lima). Evidencia en la fila 5.5. Sigue pendiente la validación legal de privacidad. |
| 3b.6 | Publicada y cerrada el 22-12-2026 | 2026-12-20 | d3c49bc «Actualiza la imagen Open Graph con la identidad visual GEOAVILA» | Implementada por Claude Code a petición directa de Ángel. `images/social-preview-v4.png`, copia exacta del recurso aprobado (SHA-256 en la 3b.6). Verificado en local: PNG de 1200 × 630, JSON-LD válido y cambios en `index.html` limitados a los metadatos de imagen. |
| 3b.4.3–3b.4.5 | Postergadas | | | En el repositorio de identidad. |
| 6 | Completada y publicada | 2026-12-15 | f608817 «Configura Cloudflare Workers con Static Assets» | El Worker `geoavila-portafolio` sirve https://portafolio.geoavila.work/ sobre la versión estable 28484ee. Verificado: portada 200 por HTTPS y redirección de HTTP a HTTPS; URL canónica, `robots.txt` y `sitemap.xml`; `noindex` solo en la URL temporal de workers.dev. Search Console: portada indexable en vivo y elemento válido de Página de perfil. Bing: portada indexada y rastreable por Bingbot en la prueba en vivo. PageSpeed Insights igual a la referencia previa a GA4: 100 en rendimiento, accesibilidad, buenas prácticas y SEO, y 2/2 en navegación agéntica, en móvil y escritorio. El archivo `CNAME` del repositorio se conserva; el registro DNS CNAME anterior se retiró al asociar el dominio al Worker. Reversión: retirar la asociación del dominio al Worker y restaurar el registro DNS CNAME `portafolio` → `awavila03.github.io` (Solo DNS, TTL Automático); GitHub Pages queda como respaldo. |
| 7 | Postergada | | | |
| 8 | Postergada | | | |
| 9b | Postergada | | | |
