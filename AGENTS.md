# Portafolio GeoAvila — instrucciones para agentes

## Proyecto
Portafolio estático de Ángel Ávila Arauco (GIS y desarrollo web), publicado
en https://portafolio.geoavila.work mediante Cloudflare Workers con Static
Assets desde `main`. GitHub Pages queda como respaldo y se conserva `CNAME`.
HTML, CSS y JavaScript vanilla, sin frameworks ni proceso de build.
El sitio, la comunicación, la documentación y los comentarios se escriben en español.

Documentos de seguimiento: [PLAN.md](PLAN.md) (qué se hace, decisiones y
registro de etapas) y [CONTEXTO.md](CONTEXTO.md) (estado actual para retomar
el trabajo en una conversación nueva). Se actualizan al cerrar cada etapa.

## Reparto de roles
- **Ángel** es el propietario del proyecto. Toma las decisiones, aprueba el
  alcance de cada etapa y valida el resultado final.
- **ChatGPT** se encarga de la arquitectura, la asesoría de diseño, la
  planificación estratégica y la revisión técnica independiente.
- **Codex** inspecciona el repositorio, prepara el plan técnico detallado,
  implementa, prueba y mantiene la documentación. Genera imágenes a petición
  de Ángel.

## Flujo obligatorio
1. Antes de ejecutar o editar, presentar un plan breve y esperar la aprobación
   de Ángel. Trabajar por etapas pequeñas con objetivo, archivos permitidos,
   textos exactos cuando corresponda y criterios de aceptación verificables.
2. Codex trabaja directamente en la etapa aprobada y usa las skills
   especializadas pertinentes. Puede resolver detalles menores, reversibles
   y de bajo riesgo dentro de ese alcance sin pedir otra aprobación.
3. Ampliar el alcance, añadir dependencias, cambiar la arquitectura o realizar
   operaciones destructivas requiere autorización expresa de Ángel.
4. Antes del cierre, Codex revisa `git diff`, prueba los cambios según los
   criterios acordados y presenta resultados, limitaciones y pendientes para
   la revisión independiente de ChatGPT y la validación final de Ángel.
5. Desarrollar en `portafolio-v3`. Reservar `main` para producción.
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
- Inicio, Sobre mí, Servicios y Contacto están cerrados: no se modifican salvo
  petición expresa de Ángel.

## Commits
- No incluir coautorías de asistentes de IA en los commits.
- Mensajes en español, en presente y descriptivos
  (ej.: "Separa el CSS en capas base, tema y componentes").
- Un commit por etapa aprobada; no mezclar cambios de etapas distintas.