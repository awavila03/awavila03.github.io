export const SERVICIOS = [
    {
        id: "gis-movil",
        titulo: "GIS móvil",
        icono: "gis-movil",
        descripcionCorta: "Configuración de proyectos y formularios para la captura y sincronización de datos en campo.",
        resumen: "Elaboro proyectos y formularios para que tu equipo registre geometrías, datos alfanuméricos y fotografías, incluso sin conexión.",
        alcance: [
            "Configuración de proyectos en QGIS y ArcGIS Online.",
            "Personalización de formularios, expresiones y reglas de validación.",
            "Despliegue de proyectos y formularios en aplicaciones GIS móviles.",
            "Configuración del trabajo sin conexión y sincronización de datos.",
            "Capacitación de los equipos de campo."
        ],
        tecnologias: ["QField", "QFieldCloud", "Mergin Maps", "Survey123", "Field Maps"],
        asunto: "Consulta sobre GIS móvil",
        destacado: false
    },
    {
        id: "bases-datos",
        titulo: "Bases de datos",
        icono: "bases-datos",
        descripcionCorta: "Diseño, implementación y administración de bases de datos geoespaciales.",
        resumen: "Diseño e implemento bases de datos espaciales para organizar, almacenar, consultar y gestionar información geográfica y alfanumérica.",
        alcance: [
            "Diseño y normalización de bases de datos.",
            "Migración e integración de información espacial y alfanumérica.",
            "Configuración de relaciones, restricciones y reglas de integridad.",
            "Desarrollo de consultas, vistas y funciones espaciales.",
            "Configuración de usuarios, roles y permisos.",
            "Gestión de respaldos y recuperación de datos."
        ],
        tecnologias: ["PostgreSQL", "PostGIS", "GeoPackage", "File Geodatabase", "SQL"],
        asunto: "Consulta sobre bases de datos",
        destacado: false
    },
    {
        id: "automatizacion",
        titulo: "Automatización GIS",
        icono: "automatizacion",
        descripcionCorta: "Desarrollo de scripts y herramientas para automatizar tareas y procesos GIS.",
        resumen: "Desarrollo scripts y herramientas personalizadas para automatizar el procesamiento de datos geoespaciales y la generación de productos GIS.",
        alcance: [
            "Desarrollo de scripts para procesos GIS recurrentes.",
            "Desarrollo de complementos para QGIS.",
            "Creación de herramientas de geoprocesamiento para ArcGIS Pro.",
            "Automatización de procesos mediante SQL.",
            "Optimización de ortofotos en formato COG para su publicación web."
        ],
        tecnologias: ["Python", "PyQGIS", "ArcPy", "GDAL", "SQL"],
        asunto: "Consulta sobre automatización GIS",
        destacado: false
    },
    {
        id: "cartografia",
        titulo: "Producción cartográfica",
        icono: "cartografia",
        descripcionCorta: "Procesamiento de datos espaciales, análisis y elaboración de mapas, planos y reportes.",
        resumen: "Elaboro productos cartográficos a partir del procesamiento y análisis de información geoespacial.",
        alcance: [
            "Geoprocesamiento y análisis espacial de datos vectoriales y ráster.",
            "Análisis y corrección topológica.",
            "Elaboración de mapas y planos temáticos.",
            "Generación de fichas y reportes por lotes mediante Atlas y Map Series."
        ],
        tecnologias: ["QGIS", "ArcGIS Desktop", "ArcGIS Pro", "GDAL"],
        asunto: "Consulta sobre producción cartográfica",
        destacado: false
    },
    {
        id: "web-gis",
        titulo: "Desarrollo Web GIS",
        icono: "web-gis",
        descripcionCorta: "Desarrollo de geoportales, visores de mapas y aplicaciones web geoespaciales.",
        resumen: "Desarrollo soluciones web para visualizar, consultar y gestionar información geoespacial desde cualquier dispositivo.",
        alcance: [
            "Desarrollo de geoportales y visores cartográficos interactivos.",
            "Desarrollo de aplicaciones web a medida.",
            "Desarrollo de APIs REST y consumo de servicios WMS y WFS."
        ],
        tecnologias: ["HTML", "CSS", "JavaScript", "React", "Astro", "Leaflet", "FastAPI", "ArcGIS Online"],
        asunto: "Consulta sobre desarrollo Web GIS",
        destacado: false
    },
    {
        id: "servidores",
        titulo: "Servidores GIS",
        icono: "servidores",
        descripcionCorta: "Configuración de servidores y plataformas para alojar aplicaciones y publicar datos geoespaciales.",
        resumen: "Implemento infraestructura tecnológica para el funcionamiento de sistemas y aplicaciones geoespaciales en servidores locales y VPS.",
        alcance: [
            "Configuración y administración de servidores Linux.",
            "Despliegue de aplicaciones mediante contenedores Docker.",
            "Implementación de plataformas GIS autoalojadas.",
            "Publicación de servicios cartográficos WMS y WFS.",
            "Configuración de dominios, certificados SSL/TLS y proxies inversos.",
            "Mantenimiento y respaldo de servicios e infraestructura."
        ],
        tecnologias: ["Linux", "Docker", "Nginx", "GeoServer", "PostGIS", "Mergin Maps CE", "QFieldCloud"],
        asunto: "Consulta sobre servidores GIS",
        destacado: false
    },
    {
        id: "integral",
        titulo: "Soluciones GIS integrales",
        icono: "integral",
        descripcionCorta: "Diseño e implementación de sistemas GIS integrando diferentes herramientas, plataformas y tecnologías.",
        resumen: "Implemento sistemas GIS combinando diferentes herramientas y tecnologías, según los requerimientos del proyecto y los recursos disponibles.",
        alcance: [
            "Sistemas de captura y gestión de información geoespacial.",
            "Integración de bases de datos y procesos de automatización.",
            "Desarrollo de aplicaciones y servicios geoespaciales.",
            "Implementación de infraestructura para el funcionamiento del sistema."
        ],
        tecnologias: ["Open Source", "Esri", "Soluciones híbridas"],
        encabezadoTecnologias: "Enfoque tecnológico",
        asunto: "Consulta sobre soluciones GIS integrales",
        destacado: true
    }
];

export const PASOS_TRABAJO = [
    { titulo: "Diagnóstico", icono: "etapa-diagnostico", texto: "Reviso las necesidades, los datos y las herramientas existentes." },
    { titulo: "Propuesta", icono: "etapa-propuesta", texto: "Defino el alcance, la tecnología y los plazos." },
    { titulo: "Implementación", icono: "etapa-implementacion", texto: "Desarrollo y configuro los componentes del sistema." },
    { titulo: "Entrega", icono: "etapa-entrega", texto: "Entrego la solución y su documentación." },
    { titulo: "Soporte", icono: "etapa-soporte", texto: "Brindo soporte y realizo ajustes según lo acordado." }
];
