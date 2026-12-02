# Portafolio GeoAvila — instrucciones para agentes

## Proyecto
Portafolio estático de Ángel Ávila Arauco (GIS y desarrollo web), publicado
con GitHub Pages en dominio propio (https://portafolio.geoavila.work, ver
CNAME). HTML, CSS y JavaScript vanilla, sin frameworks ni proceso de build.
Idioma del sitio y de toda comunicación: español.

Documentos de seguimiento: [PLAN.md](PLAN.md) (qué se hace, decisiones y
registro de etapas) y [CONTEXTO.md](CONTEXTO.md) (estado actual para retomar
el trabajo en una conversación nueva). Se actualizan al cerrar cada etapa.

## Reparto de roles
- **Claude Code**: audita, planifica, divide en etapas, redacta las tareas
  para Codex y revisa cada resultado. No escribe el código de implementación,
  salvo correcciones menores tras la revisión.
- **Codex**: implementa una etapa a la vez según PLAN.md y genera imágenes
  cuando se le pida.
- **ChatGPT**: arquitecto, asesor de diseño y revisor técnico independiente;
  sus dictámenes los trae Ángel y no sustituyen su aprobación.
- **Ángel**: aprueba el plan, cada etapa y hace todos los commits.

## Flujo obligatorio
1. Antes de editar o ejecutar algo, presentar el plan y esperar el OK de Ángel.
2. Trabajar por etapas pequeñas, indicando los archivos que se tocarán.
3. Delegar a Codex así (con un timeout amplio, hasta 10 minutos):
   `codex exec -s workspace-write -c model_reasoning_effort="medium" "<tarea>" < /dev/null`
   (sin `< /dev/null` puede quedarse esperando entrada). La tarea empieza
   con la línea «APROBACIÓN: Ángel ya aprobó…» (si no, Codex se detiene a
   pedir OK por este archivo) y cita la etapa de PLAN.md, los archivos
   permitidos, los textos exactos si los hay y el criterio de terminado.
4. Al terminar Codex, Claude Code revisa `git diff`, verifica el resultado y
   lo presenta a Ángel con un resumen.
5. Se trabaja en la rama `portafolio-v3`; nunca en `main`.
6. Commits y push: solo cuando Ángel lo pida explícitamente en ese momento.
   Antes de hacer el commit, mostrar los archivos incluidos y el mensaje
   propuesto. Nunca hacer merge a `main` sin que Ángel lo pida.
7. Publicación (solo con autorización expresa de Ángel): push de
   `portafolio-v3`, comprobar que `main` no diverge, `git merge --ff-only`
   en `main`, push de `main` y volver a `portafolio-v3` con el árbol limpio.
   Si hay divergencia, detenerse e informar. Nunca force push.

## Reglas técnicas
- JS modular con ES modules nativos (`type="module"`); CSS separado por capas
  (base, tema, componentes, secciones).
- Usar rutas relativas, nunca absolutas con `/` inicial.
- Sin dependencias por CDN; si hace falta una librería, se descarga a `js/vendor/`.
- Tema claro/oscuro con variables CSS y respeto a `prefers-color-scheme`.
- Animaciones sobrias; respetar siempre `prefers-reduced-motion`.
- Contraste mínimo WCAG AA.
- No romper el CNAME ni los metadatos de vista previa (Open Graph/WhatsApp).

## Contenido
- Redacción humana, profesional y técnicamente precisa; actividades
  concretas; sin eslóganes, promesas exageradas ni fórmulas genéricas.
- Los textos que aprueba Ángel se copian literalmente, con su puntuación.
- Inicio, Sobre mí y Servicios están cerrados: no se modifican salvo
  petición expresa de Ángel.

## Commits
- Mensajes en español, en presente y descriptivos
  (ej.: "Separa el CSS en capas base, tema y componentes").
- Un commit por etapa aprobada; no mezclar cambios de etapas distintas.