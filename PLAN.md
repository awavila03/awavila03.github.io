# PLAN.md — Portafolio GeoAvila v3

Plan de reestructuración del portafolio. Lo mantiene Claude Code (arquitecto),
lo implementa Codex etapa por etapa y lo aprueba Ángel. Las reglas de trabajo
están en [AGENTS.md](AGENTS.md); este archivo solo define **qué** se hace y en
**qué orden**.

Origen: auditoría de noviembre de 2026 (`auditoria/informe-codex.md`, local y
fuera de git) revisada por Claude Code.

---

## Objetivo

1. Reorganizar el sitio en ES modules y CSS por capas sin cambiar su aspecto.
2. Corregir accesibilidad, contraste, tema y rendimiento.
3. Añadir dos perfiles (Especialista GIS / Desarrollador GIS) con servicios.
4. Publicar una política de privacidad y un libro de reclamaciones virtual.
5. Migrar a Cloudflare y preparar mapas por proyecto con GeoJSON y COG.

---

## Decisiones tomadas

| Tema | Decisión |
|---|---|
| Tema claro/oscuro | Por defecto sigue al sistema (`prefers-color-scheme`); la elección del usuario se guarda y tiene prioridad. Sin parpadeo al cargar. |
| Color de CTA | Un solo verde de marca, con tokens de texto, enlace, foco y botón definidos por tema. Sin segundo color. |
| Curvas de nivel del hero | Se mantienen, con el SVG simplificado (hoy 75 KB) y menor intensidad. |
| Perfiles | Control visible de dos opciones; `?perfil=desarrollador` en la URL tiene prioridad sobre la elección guardada; por defecto «Especialista GIS». Independiente del tema. Un solo catálogo de proyectos. |
| Servicios | Tres tarjetas por perfil con resultado y entregable. Ángel valida el contenido. |
| Leaflet | Se conserva; se carga solo al abrir un proyecto (después de modularizar). |
| Imágenes sin uso | Se borran `images/Proyectos/Imagen6.jpg` e `images/ubicacion.png`. |
| Fuentes e iconos | Locales (WOFF2 propios y SVG); sin Google Fonts ni Font Awesome por CDN. |
| `@layer` | Se introduce en una etapa propia (1b), separada de la división de archivos (1a). |
| Alojamiento | Migración de GitHub Pages a Cloudflare (Workers con recursos estáticos). |
| Privacidad | Página de política de privacidad y aviso junto al formulario (Ley 29733). |
| Libro de reclamaciones | Worker + D1 con numeración correlativa; constancia descargable/imprimible **y** copia al correo del consumidor (lo exige el reglamento vigente). |

---

## Contratos que no se rompen

- `CNAME` mientras el sitio siga en GitHub Pages.
- URL canónica, Open Graph y metadatos de X (`index.html`, `<head>`).
- IDs y clases que usan HTML, CSS y JS a la vez.
- Los seis IDs de proyectos de `js/proyectos-data.js`.
- Rutas del CV, favicon y `images/social-preview.jpg`.
- Rutas relativas; nada de rutas absolutas con `/` inicial.

---

## Verificación manual (en cada etapa)

En tema claro y oscuro, a 375, 768, 1024 y 1280 px:

- [ ] Menú móvil: abrir, cerrar, Escape, clic fuera, paso a escritorio.
- [ ] Tema: cambiar, recargar y comprobar que se recuerda.
- [ ] Carrusel: seis tarjetas, flechas, puntos, arrastre, redimensionado.
- [ ] Diálogo de proyecto: abrir, cerrar, foco que vuelve a la tarjeta.
- [ ] Mapa de cada proyecto: mapa base y capas.
- [ ] Formulario de contacto: envío correcto y mensaje de estado.
- [ ] Consola del navegador sin errores.

---

## Etapas

Cada etapa se delega a Codex con su objetivo, archivos y criterio de
terminado. Una etapa = un commit.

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

### Etapa 2 — Accesibilidad y tema
- **Objetivo:** cumplir WCAG AA y respetar las preferencias del sistema.
- **Archivos:** `index.html`, `css/tema.css`, `css/base.css`, componentes
  afectados, `js/ui/tema.js`, `js/ui/carrusel.js`.
- **Cambios:**
  - Tokens por tema: texto de enlace, foco, borde, botón y su `hover`.
    Texto ≥ 4,5:1 y foco/bordes ≥ 3:1 en ambos temas.
  - Tema con tres estados efectivos (sistema, claro, oscuro), script mínimo
    en `<head>` antes de los CSS y `<meta name="color-scheme">`.
  - `inert` en las tarjetas fuera de vista del carrusel.
  - Movimiento solo con `prefers-reduced-motion: no-preference`; carrusel
    a ~200 ms; puntos sin animar el `width`.
  - Enlace de salto al contenido; nombre y rol del carrusel y la paginación;
    tamaño de los puntos.
  - Estado visible cuando una capa GeoJSON no carga.
- **Terminado cuando:** contrastes medidos y anotados aquí; navegación
  completa con teclado; sin parpadeo de tema al recargar.

### Etapa 3 — Recursos
- **Objetivo:** bajar el peso de la página y quitar dependencias por CDN.
- **Archivos:** `images/`, `js/datos/proyectos.js`, `index.html`, CSS de
  fuentes e iconos, `js/mapas/mapa-proyecto.js`.
- **Cambios:**
  - Variantes WebP para tarjeta (~700 px) y diálogo (~1600 px) con
    `srcset`/`sizes`, `width`/`height` y nombres descriptivos.
  - Corregir los PNG con extensión `.jpg`; quitar EXIF.
  - Borrar `Imagen6.jpg` y `ubicacion.png`.
  - Fuentes Righteous y Work Sans locales (solo los pesos usados) e iconos SVG.
  - Leaflet (JS y CSS) cargado al abrir el primer proyecto, con estado de carga.
  - SVG de curvas simplificado y con menor intensidad.
- **Terminado cuando:** ninguna petición a terceros salvo las teselas del
  mapa; peso total de imágenes anotado antes/después.

### Etapa 4 — Perfiles y servicios
- **Objetivo:** dos perfiles con hero, proyectos destacados y servicios propios.
- **Archivos:** `index.html`, `js/datos/perfiles.js`, `js/ui/perfil.js`,
  `css/secciones/servicios.css`.
- **Modelo:** objeto por perfil con `hero`, `proyectosDestacados` (IDs
  ordenados) y `servicios`. Sin duplicar proyectos.
- **Requiere de Ángel:** textos del hero y servicios de cada perfil.
- **Terminado cuando:** `?perfil=` funciona, la elección se recuerda, es
  independiente del tema y el cambio se anuncia de forma accesible.

### Etapa 5 — Política de privacidad
- **Objetivo:** informar el tratamiento de datos del formulario (Ley 29733 y
  su reglamento de 2025).
- **Archivos:** `privacidad.html`, `index.html` (aviso y enlace junto al
  formulario, enlace en el pie), CSS correspondiente.
- **Contenido:** responsable, finalidad, destinatarios (FormSubmit o el
  servicio que lo reemplace), conservación, derechos ARCO y cómo ejercerlos.
- **Requiere de Ángel:** validar el texto, idealmente con asesoría local.
- **Terminado cuando:** la página está enlazada desde el formulario y el pie.

### Etapa 6 — Migración a Cloudflare
- **Objetivo:** servir el sitio desde Cloudflare (Workers con recursos
  estáticos) en el mismo dominio.
- **Archivos:** `wrangler.jsonc` y configuración de despliegue; `CNAME` se
  retira solo cuando el dominio ya apunte a Cloudflare.
- **Opcional:** reemplazar FormSubmit por un Worker propio de contacto en el
  dominio (p. ej. `api/contacto`).
- **Ojo:** FormSubmit pide validar cada URL nueva desde la que se envía;
  hacer un envío de prueba tras el cambio de alojamiento.
- **Terminado cuando:** el dominio carga desde Cloudflare, la vista previa de
  WhatsApp y Open Graph sigue funcionando y GitHub Pages queda desactivado.

### Etapa 7 — Libro de reclamaciones virtual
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

### Etapa 8 — Mapas por proyecto
- **Objetivo:** varias capas GeoJSON y ortofotos COG por proyecto.
- **Archivos:** `js/datos/proyectos.js` (lista de fuentes con tipo, URL y
  estilo), `js/mapas/`, Worker o R2 para los datos.
- **Pendiente de decidir:** si el Worker sirve teselas derivadas del COG o si
  se usa un lector COG en el navegador.
- **Terminado cuando:** al menos un proyecto muestra varias capas y una
  ortofoto, con estados de carga y error.

### Etapa 9 — Revisión final
- **Objetivo:** semántica HTML, accesibilidad con lector de pantalla, README
  actualizado (URL, estructura, despliegue).
- **Terminado cuando:** revisión completa sin hallazgos altos pendientes.

---

## Pendientes y preguntas abiertas

- Textos de perfiles y servicios (etapa 4).
- Validación legal de privacidad y libro de reclamaciones (etapas 5 y 7).
- Servicio de correo para el libro (etapa 7).
- Lectura de COG: teselas en Worker o en navegador (etapa 8).
- ¿Existe una versión de mayor resolución de `drenaje-tumbes`? (etapa 3).

---

## Registro de etapas

| Etapa | Estado | Fecha | Commit | Notas de revisión |
|---|---|---|---|---|
| 0 | Completada | 2026-11-29 | e91a6d6 | Alias de FormSubmit, envío con `fetch`, campo trampa. Probado en local y en el dominio. |
| 1a | Completada | 2026-11-29 | 0858628 | Codex: módulos y CSS por secciones. Claude: corrigió `projectsList` sin declarar en `dialogo-proyecto.js` y devolvió `.site-logo` (escritorio) a `css/responsive.css`. Verificado con capturas, estilos calculados e interacción. |
| 1b | Revisada | 2026-11-29 | | Codex: capas, Leaflet en `css/vendor/`, logo del pie explícito, JS reindentado. Claude: reubicó la declaración `@layer` bajo «Estilos». Estilos calculados iguales en 20 estados (incl. diálogo con mapa y menú). |
| 2 | Pendiente | | | |
| 3 | Pendiente | | | |
| 4 | Pendiente | | | |
| 5 | Pendiente | | | |
| 6 | Pendiente | | | |
| 7 | Pendiente | | | |
| 8 | Pendiente | | | |
| 9 | Pendiente | | | |
