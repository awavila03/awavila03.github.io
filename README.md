# GEOAVILA | Portafolio profesional GIS

Portafolio profesional de **Angel Williams Avila Arauco**, especialista y desarrollador GIS.

[Ver portafolio publicado](https://portafolio.geoavila.work/)

## Sobre el proyecto

GEOAVILA es un sitio web estático desarrollado con HTML, CSS y JavaScript vanilla, sin frameworks ni proceso de build. Se publica con dominio propio en Cloudflare Workers con Static Assets.

La versión 3 reorganiza el código en módulos, incorpora la identidad visual de GEOAVILA y presenta un único perfil profesional que integra la experiencia GIS en proyectos de infraestructura con el desarrollo de soluciones geoespaciales.

El sitio se organiza en cinco secciones:

- Inicio
- Sobre mí
- Servicios
- Proyectos
- Contacto

## Características

- **Diseño responsive** para celulares, tablets y escritorio.
- **Tema claro y oscuro:** sigue la preferencia del sistema y recuerda la elección del usuario.
- **Servicios:** siete servicios con un diálogo de detalle adaptable (centrado en escritorio y panel inferior en móvil); cada servicio puede preseleccionar el asunto del formulario de contacto.
- **Proyectos:** casos de estudio generados desde un catálogo central, presentados en un carrusel de tarjetas (1, 2 o 3 por página según el ancho) con puntos de paginación, flechas que se detienen en los extremos, deslizamiento táctil y filtros por tipo (Interferencias, Desarrollo GIS y Desarrollo web) que solo aparecen cuando hay proyectos de esa categoría, en orden cronológico automático (en desarrollo primero). Cada tarjeta se abre con «Ver detalle».
- **Diálogo de caso de estudio** con `<dialog>` nativo y gestión de foco: estado y periodo, apartados con títulos configurables, tecnologías, mapa interactivo opcional, galería de imágenes opcional y «Recursos del proyecto» (solo enlaces `https:`); cada bloque se muestra solo si el proyecto tiene datos.
- **Mapas con Leaflet**, que se cargan solo al abrir un proyecto.
- **Formulario de contacto** integrado con Web3Forms.
- **Rendimiento:** imágenes WebP responsivas, fuentes e iconos locales y ninguna petición a terceros en la carga inicial.
- **Accesibilidad:** estructura semántica, navegación por teclado, foco visible, contraste WCAG AA y respeto a `prefers-reduced-motion`.

## Estructura del proyecto

```text
├── css/
│   ├── tema.css, base.css, fuentes.css   # Tokens por tema, base y tipografías
│   ├── componentes/                      # Cabecera, pie y diálogos
│   ├── secciones/                        # Estilos por sección
│   └── vendor/leaflet.css
├── js/
│   ├── app.js                            # Punto de entrada (ES modules)
│   ├── datos/                            # Catálogos de servicios y proyectos
│   ├── ui/                               # Menú, tema, servicios, proyectos, diálogos y contacto
│   ├── mapas/                            # Carga diferida de Leaflet y mapa de cada proyecto
│   └── vendor/leaflet.js
├── fonts/                                # Work Sans y Righteous (WOFF2)
├── images/                               # Fotografía, marca, iconos, casos y vista previa social
├── documentos/CV-Angel-Avila-GIS.pdf
├── licencias/                            # Licencias de recursos de terceros
├── scripts/                              # Utilidades de imágenes y vista previa social
├── index.html
├── wrangler.jsonc                        # Configuración del Worker de Cloudflare
├── .assetsignore                         # Archivos que no se publican en Cloudflare
├── _headers                              # Cabeceras HTTP en Cloudflare
└── CNAME                                 # Dominio en GitHub Pages (respaldo)
```

Los contenidos de servicios y proyectos se editan en `js/datos/`, sin modificar la estructura HTML.

## Stack técnico

- HTML5, CSS3 (capas `@layer`) y JavaScript vanilla (ES modules)
- Leaflet y OpenStreetMap
- Web3Forms
- Git y GitHub
- Cloudflare Workers con Static Assets

Leaflet, las fuentes y los iconos se sirven desde el propio repositorio; sus licencias están en [`licencias/`](licencias/README.md). OpenStreetMap proporciona el mapa base y requiere conexión para cargar sus teselas.

## Alojamiento y despliegue

Cloudflare Workers con Static Assets sirve el portafolio en <https://portafolio.geoavila.work/>. El Worker está conectado al repositorio de GitHub y se despliega desde la rama `main`; su configuración está en [`wrangler.jsonc`](wrangler.jsonc).

GitHub aloja el repositorio y GitHub Pages queda como respaldo.

## Desarrollo

El plan de trabajo, las decisiones y el registro de etapas están en [`PLAN.md`](PLAN.md); las reglas para agentes, en [`AGENTS.md`](AGENTS.md).

## Autor

**Angel Williams Avila Arauco**
Especialista y desarrollador GIS

[portafolio.geoavila.work](https://portafolio.geoavila.work/)
