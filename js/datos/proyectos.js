// Cada objeto es un proyecto de tu portafolio.
// Para agregar uno nuevo, copia un bloque {...} y cambia los valores.

export const proyectos = [
  {
    id: "defensa-rio-rimac",
    titulo: "Defensa Ribereña del Río Rímac (Paquete R-11)",
    categoria: "Soluciones Integrales",
    empresa: "Consorcio Soluciones Integrales Rímac S.A.C.",
    cliente: "Autoridad Nacional de Infraestructura (ANIN)",
    imagen: {
      base: "images/casos/defensa-rio-rimac",
      anchos: [480, 800, 1200],
      ancho: 1200,
      alto: 903
    },
    descripcionCorta: "Identificación y diagnóstico de interferencias",

    caseStudy: {
      role: "Especialista GIS de Interferencias",
      tagline:
        "Mantener en marcha un levantamiento de más de 30 000 registros, incluso en sectores sin señal.",
      challenge:
        "El levantamiento abarcó el río Rímac y sus quebradas, con sectores sin cobertura, más de 30 000 registros y cerca de 90 000 fotografías. El flujo inicial dependía de PostGIS en línea y de transferencias manuales de fotos.",
      contribution:
        "Organicé el trabajo GIS entre campo y gabinete para un despliegue inicial de 24 técnicos, que luego continuó con un equipo permanente de 10 personas. Cuando la falta de conectividad limitó el método inicial, dirigí la migración hacia una solución offline que mantuviera relacionados los registros y sus fotografías.",
      solution: [
        "Estructuré registros, relaciones y controles en PostgreSQL/PostGIS.",
        "Configuré los formularios de campo con QGIS y QField.",
        "Migré el levantamiento a Mergin Maps para operar sin conexión.",
        "Integré DB Sync y Media Sync para centralizar datos y fotografías.",
        "Preparé vistas PostGIS para agilizar planos y entregables."
      ],
      outcome:
        "El equipo pudo continuar trabajando en sectores sin cobertura y sincronizar la información al recuperar conexión. Esto eliminó las transferencias manuales y permitió que los datos y fotografías llegaran ordenados al equipo de gabinete para preparar los entregables.",
      technologies: [
        "QGIS",
        "QField",
        "PostgreSQL/PostGIS",
        "Tailscale",
        "Mergin Maps CE",
        "DB Sync",
        "Media Sync"
      ]
    },

    // Capas pendientes de publicar (etapa 8).
    capas: [],
    centro: [-12.0287, -77.0022],
    zoom: 12,
    fecha_inicio: "2024-06",
    fecha_final: "2026-05"
  },

  {
    id: "drenaje-tumbes",
    titulo: "Drenaje Pluvial en los distritos de Tumbes y Corrales",
    categoria: "Drenaje Pluvial",
    empresa: "Corporación PIZE S.A.C.",
    cliente: "Consorcio DOME del Norte",
    imagen: {
      base: "images/casos/drenaje-tumbes",
      anchos: [480, 794],
      ancho: 794,
      alto: 596
    },
    descripcionCorta: "Identificación y diagnóstico de interferencias",

    caseStudy: {
      role: "Coordinador GIS de Interferencias",
      tagline:
        "Un flujo GIS que evolucionó de la sincronización manual a la edición directa sobre PostGIS en campo.",
      challenge:
        "Los cambios de diseño exigieron varias campañas para concluir con el levantamiento. Con cinco técnicos debíamos gestionar 15 131 registros y alrededor de 45 000 fotografías. La información de las EPS era inconsistente y, en muchos casos, estaba desactualizada.",
      contribution:
        "Configuré en QGIS el modelo de captura, los formularios, las relaciones y los campos autocalculados. También coordiné la evolución del flujo desde la sincronización manual hasta la edición directa sobre PostGIS y el control del avance desde campo.",
      solution: [
        "Primera etapa: preparé proyectos de edición offline en QField y sincronicé diariamente los levantamientos en PostGIS.",
        "Segunda etapa: publiqué capas WFS con GeoServer, accesibles mediante una red privada Tailscale.",
        "Tercera etapa: conecté QField directamente a PostGIS mediante claves XML de autenticación.",
        "Durante las campañas, centralicé el control de calidad y el seguimiento del avance desde campo.",
        "Para los entregables, preparé capas y vistas PostGIS consumidas en ArcGIS mediante Data Interoperability."
      ],
      outcome:
        "El equipo de cinco técnicos completó 15 131 registros y cerca de 45 000 fotografías. La metodología madurada en Tumbes permitió visualizar avances compartidos y luego se reutilizó en los proyectos viales de AUNOR.",
      technologies: [
        "QGIS",
        "QField",
        "PostgreSQL/PostGIS",
        "pgAdmin",
        "Tailscale",
        "GeoServer",
        "ArcGIS"
      ]
    },

    centro: [-3.5669, -80.4515],
    zoom: 12,
    fecha_inicio: "2023-03",
    fecha_final: "2024-05"
  },

  {
    id: "via-huarmey-salaverry-viru",
    titulo:
      "Vía de Evitamiento de Huarmey y Virú, e Intercambio Vial de Salaverry",
    categoria: "Infraestructura Vial",
    empresa: "Corporación PIZE S.A.C.",
    cliente: "Autopista del Norte S.A.C.",
    imagen: {
      base: "images/casos/via-huarmey-salaverry-viru",
      anchos: [480, 800, 1200],
      ancho: 1200,
      alto: 900
    },
    descripcionCorta: "Inventario de interferencias",

    caseStudy: {
      role: "Coordinador GIS de Interferencias",
      tagline:
        "Tres obras, un mismo método y una forma sencilla de consultar cada estructura.",
      challenge:
        "Debíamos registrar las estructuras encontradas en Huarmey, Salaverry y Virú, y separar cuáles estaban dentro del derecho de vía y cuáles coincidían con las zonas donde se ejecutarían las obras. La información debía quedar ordenada y lista para entregarse en diferentes formatos.",
      contribution:
        "Organicé el trabajo del equipo y el procesamiento de la información para que los tres inventarios siguieran un mismo criterio. Además, creé un KMZ interactivo que permitía consultar los datos y la fotografía de cada estructura desde Google Earth.",
      solution: [
        "Preparé en QGIS y QField los formularios utilizados durante el levantamiento.",
        "Centralicé la información de los tres ámbitos en una base de datos PostGIS.",
        "Usé ST_Intersects para separar automáticamente las estructuras según su ubicación.",
        "Diseñé en HTML la ficha que mostraba los datos y la fotografía de cada registro.",
        "Organicé los planos, listados, informes y geodatabases correspondientes a cada obra."
      ],
      outcome:
        "El cliente recibió un inventario independiente para cada obra, acompañado de planos, listados, informes y geodatabases. El KMZ ofreció una manera más directa de recorrer las estructuras y revisar sus fotografías desde Google Earth.",
      technologies: [
        "QGIS",
        "QField",
        "PostgreSQL/PostGIS",
        "Tailscale",
        "ArcGIS",
        "Google Earth",
        "HTML"
      ]
    },

    centro: [-9.145, -78.569],
    zoom: 7,
    fecha_inicio: "2023-09",
    fecha_final: "2023-12"
  },

  {
    id: "via-casma",
    titulo: "Vía de Evitamiento de Casma",
    categoria: "Infraestructura Vial",
    empresa: "Corporación PIZE S.A.C.",
    cliente: "Autopista del Norte S.A.C.",
    imagen: {
      base: "images/casos/via-casma",
      anchos: [480, 800, 1200],
      ancho: 1200,
      alto: 900
    },
    descripcionCorta: "Inventario de interferencias",

    caseStudy: {
      role: "Coordinador GIS de Interferencias",
      tagline:
        "La primera versión de un KMZ personalizado para consultar cada estructura junto con sus datos y fotografía.",
      challenge:
        "El servicio debía completarse en pocos días con un equipo pequeño. Además de registrar las estructuras, debíamos distinguir cuáles se encontraban dentro del derecho de vía y cuáles coincidían con el ámbito constructivo de la obra.",
      contribution:
        "Coordiné el levantamiento y adapté la metodología utilizada en Tumbes a los requerimientos de Autopista del Norte. También diseñé la primera versión del KMZ personalizado para presentar los datos y la fotografía de cada estructura.",
      solution: [
        "Adapté los formularios y la base de datos al inventario solicitado para Casma.",
        "Centralicé la información levantada con QField en una base de datos PostGIS.",
        "Separé las estructuras según el derecho de vía y el ámbito constructivo.",
        "Utilicé las ortofotos en gabinete para revisar y corregir la ubicación de los registros.",
        "Diseñé una tabla HTML de dos columnas con la fotografía en la última fila de cada elemento del KMZ."
      ],
      outcome:
        "El cliente recibió planos, fichas, listados, informes, una geodatabase y un KMZ de consulta. Este primer diseño sirvió como base para la versión mejorada que posteriormente utilicé en Huarmey, Salaverry y Virú.",
      technologies: [
        "QGIS",
        "QField",
        "PostgreSQL/PostGIS",
        "GeoServer",
        "Tailscale",
        "ArcGIS",
        "HTML",
        "Google Earth"
      ]
    },

    centro: [-9.4739, -78.3006],
    zoom: 12,
    fecha_inicio: "2023-06",
    fecha_final: "2023-07"
  },

  {
    id: "defensa-qda-cansas",
    titulo: "Defensas Ribereñas de la Qda. Cansas (Paquete Q-03)",
    categoria: "Soluciones Integrales",
    empresa: "Gino Antonio Pigato Rodríguez",
    cliente: "Consorcio S&F",
    imagen: {
      base: "images/casos/defensa-qda-cansas",
      anchos: [480, 800, 1200],
      ancho: 1200,
      alto: 901
    },
    descripcionCorta: "Identificación y diagnóstico de interferencias",

    caseStudy: {
      role: "Coordinador Técnico de Campo – Interferencias",
      tagline:
        "Mi primer flujo profesional con QField para conectar ubicación, información y fotografías desde el campo.",
      challenge:
        "El diagnóstico requería recorrer una extensa zona de la quebrada Cansas para verificar directamente las estructuras existentes. Gran parte del terreno era eriazo, el trabajo debía realizarse sin conexión y contábamos con un equipo reducido.",
      contribution:
        "Realicé gran parte del recorrido de campo y coordiné un equipo de tres personas. Preparé el proyecto para QField, vinculé las fotografías con cada registro y organicé la información para elaborar mis primeras fichas de interferencias.",
      solution: [
        "Reuní la información secundaria disponible y preparé la base del levantamiento en QGIS.",
        "Registré las estructuras y sus fotografías con QField sin depender de conexión a internet.",
        "Revisé y completé en gabinete la información recopilada durante los recorridos.",
        "Exporté los registros a Excel y generé las fichas mediante correspondencia con Word.",
        "Preparé planos e insumos para el informe de diagnóstico de interferencias."
      ],
      outcome:
        "Cada estructura quedó identificada con su ubicación, información técnica y registro fotográfico. Este proyecto marcó el inicio de un flujo digital que luego fui mejorando en trabajos de mayor escala.",
      technologies: [
        "QGIS",
        "QField",
        "Microsoft Excel",
        "Microsoft Word",
        "ArcGIS"
      ]
    },

    centro: [-14.0253, -75.689],
    zoom: 12,
    fecha_inicio: "2022-10",
    fecha_final: "2023-02"
  },

  {
    id: "defensa-rio-chicama-viru",
    titulo: "Defensas Ribereñas de los Ríos Chicama y Virú (Paquete R-06)",
    categoria: "Soluciones Integrales",
    empresa: "Consorcio Hidráulico del Norte (CHN)",
    cliente: "Obrascón Huarte Lain S.A. (OHLA)",
    imagen: {
      base: "images/casos/defensa-rio-chicama-viru",
      anchos: [480, 800, 1200],
      ancho: 1200,
      alto: 900
    },
    descripcionCorta: "Levantamiento de interferencias",

    caseStudy: {
      role: "Coordinador Técnico de Campo de Interferencias",
      tagline:
        "Coordinar a 24 técnicos y convertir fotografías geoetiquetadas en dos inventarios completos.",
      challenge:
        "Me incorporé cuando el levantamiento ya estaba por comenzar y la metodología aprobada se apoyaba en fichas y croquis manuales. Sin equipos GPS ni una aplicación de captura, debíamos ubicar las estructuras encontradas en Chicama y Virú y preparar entregables independientes para cada río.",
      contribution:
        "Asumí la coordinación operativa de interferencias en ambos ríos y dirigí a un equipo de 24 técnicos. Para conservar una referencia de ubicación, establecí que todas las fotografías se tomaran con el GPS activado y posteriormente organicé la reconstrucción de cada registro.",
      solution: [
        "Organicé la distribución y los criterios de levantamiento para los dos ámbitos.",
        "Utilicé las coordenadas almacenadas en las fotografías para recuperar la ubicación de las estructuras.",
        "Contrasté las fotografías y los croquis con ortofotos durante el trabajo de gabinete.",
        "Optimicé el tamaño de las imágenes y las vinculé a cada registro mediante Attachments.",
        "Preparé planos, listados, informes y geodatabases independientes para Chicama y Virú."
      ],
      outcome:
        "Se completaron dos inventarios independientes, con cada estructura vinculada a su ubicación y registro fotográfico. Esta experiencia evidenció la necesidad de integrar datos, geometrías y fotografías desde el propio trabajo de campo, enfoque que adopté posteriormente con QField.",
      technologies: [
        "ArcGIS",
        "Timestamp",
        "Microsoft Excel",
        "Microsoft Word"
      ]
    },

    centro: [-8.1167, -78.95],
    zoom: 9,
    fecha_inicio: "2021-09",
    fecha_final: "2022-10"
  },

  {
    id: "doctor-del-agua",
    titulo: "Aplicaciones web del Doctor del Agua",
    filtro: "desarrollo-gis",
    categoria: "Aplicaciones Web GIS",
    estado: "entregado",
    cliente: "Doctor del Agua",
    imagen: { base: "images/casos/doctor-del-agua", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, encuadre: "contain" },
    descripcionCorta: "Geoportales hídricos y análisis de recibos con IA.",
    caseStudy: {
      role: "Desarrollador Full Stack",
      tagline:
        "Desarrollo de geoportales hídricos y un analizador de recibos con inteligencia artificial, integrados al sitio web del cliente mediante una infraestructura independiente.",
      challenge:
        "Mi primera contratación como desarrollador Full Stack implicó gestionar grandes volúmenes de información geoespacial, integrar inteligencia artificial para interpretar recibos de agua y resolver las limitaciones de navegación y adaptación responsive de las aplicaciones incrustadas en Wix.",
      contribution:
        "Asumí el desarrollo integral de las tres aplicaciones, desde la obtención y normalización de los datos hasta su despliegue. Diseñé el flujo del analizador de recibos, separando la extracción de información mediante inteligencia artificial de la evaluación del consumo mediante reglas de negocio programadas.",
      encabezados: { solution: "Solución tecnológica" },
      solution: [
        "Extraje información mediante ArcGIS REST y QGIS, reconstruyendo los catálogos de atributos.",
        "Diseñé y normalicé la base de datos espacial en PostgreSQL/PostGIS.",
        "Optimicé los geoportales mediante visibilidad por escalas y agrupación dinámica de pozos.",
        "Implementé consultas espaciales, filtros territoriales y navegación adaptada a aplicaciones incrustadas.",
        "Integré Gemini API para extraer datos en formato JSON y estimar el historial de consumo.",
        "Programé las reglas de evaluación de consumo y generación de alertas.",
        "Desplegué las aplicaciones en un VPS mediante FastAPI, Docker y Nginx, integrándolas con Wix."
      ],
      outcome:
        "Entregué tres aplicaciones web responsivas que permiten consultar más de 900 mil tramos de tuberías, aproximadamente 30 mil kilómetros de redes en Lima y Callao, y más de 52 mil pozos a nivel nacional. El analizador permite identificar consumos anómalos mediante reglas programadas, utilizando la IA exclusivamente para interpretar los recibos.",
      technologies: ["QGIS", "ArcGIS REST", "PostgreSQL", "PostGIS", "Leaflet", "HTML", "CSS", "JavaScript", "Python", "FastAPI", "Gemini API", "Debian", "Docker", "Nginx", "Wix"]
    },
    galeria: [
      { base: "images/casos/doctor-del-agua-pozos-general", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Inventario nacional de pozos", alt: "Geoportal de pozos en escritorio y móvil, con agrupaciones numeradas de pozos sobre el mapa del Perú y filtros por departamento, provincia y distrito." },
      { base: "images/casos/doctor-del-agua-pozos-consulta", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Consulta espacial de pozos", alt: "Consulta en el geoportal de pozos: radio de búsqueda de 5 km en Ica con los pozos encontrados y la ficha técnica del pozo seleccionado." },
      { base: "images/casos/doctor-del-agua-redes-general", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Cobertura de redes de agua y desagüe", alt: "Geoportal de redes en escritorio y móvil, con los límites distritales de Lima Metropolitana y Callao y el panel de información de la red." },
      { base: "images/casos/doctor-del-agua-redes-consulta", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Consulta de infraestructura cercana", alt: "Consulta en el geoportal de redes: tramos de agua y desagüe sobre manzanas y lotes, con el diámetro, el material y la distancia de la red más cercana al punto marcado." },
      { base: "images/casos/doctor-del-agua-analizador-flujo", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Flujo de análisis de recibos", alt: "Flujo del analizador de recibos en móvil: carga del recibo mediante foto o archivo y resultado con una alerta de consumo superior al límite del hogar." },
      { base: "images/casos/doctor-del-agua-analizador-resultados", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Historial de consumo y resultados", alt: "Resultados del analizador en escritorio y móvil: gráfico de consumo mensual frente al promedio, datos del recibo y recomendaciones." },
      { base: "images/casos/doctor-del-agua-analizador-movil", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Experiencia de usuario en dispositivos móviles", alt: "Analizador de recibos en tres pantallas móviles con la alerta de consumo, el historial mensual y las recomendaciones." },
      { base: "images/casos/doctor-del-agua-arquitectura", anchos: [480, 800, 1200, 1920], ancho: 1920, alto: 1080, pie: "Arquitectura tecnológica del sistema", alt: "Diagrama de arquitectura: el sitio en Wix integra mediante iframe las aplicaciones servidas por Nginx en un VPS, con FastAPI y PostgreSQL/PostGIS en Docker y un servicio externo de inteligencia artificial." }
    ],
    enlaces: [
      { tipo: "sitio", etiqueta: "Geoportal de redes de agua y desagüe", url: "https://app.doctordelagua.com/geoportalredes/" },
      { tipo: "sitio", etiqueta: "Geoportal de pozos", url: "https://app.doctordelagua.com/geoportalpozos/" },
      { tipo: "sitio", etiqueta: "Analizador de recibos", url: "https://app.doctordelagua.com/analizadorrecibos/" }
    ],
    notaEnlaces: "El código fuente no se publica por motivos de confidencialidad. Las aplicaciones enlazadas están actualmente bajo la administración del cliente y pueden incluir modificaciones posteriores a mi entrega.",
    fecha_inicio: "2026-10-05",
    fecha_final: "2026-11-17"
  },
  // Imágenes provisionales; contenido pendiente de revisión editorial.
  {
    id: "navifiber",
    titulo: "Landing page de NaviFiber",
    filtro: "desarrollo-web",
    categoria: "Sitio web corporativo",
    estado: "en-desarrollo",
    imagen: { base: "images/casos/provisional-navifiber", anchos: [480, 800, 1200], ancho: 1200, alto: 750, provisional: true },
    descripcionCorta: "Diseño y desarrollo de un sitio web corporativo.",
    caseStudy: {
      tagline: "Desarrollo de un sitio web corporativo orientado a la presentación de servicios, productos y proyectos de un taller especializado en trabajos de fibra de vidrio y a facilitar el contacto con clientes potenciales.",
      contribution: [
        "Diseño de identidad visual.",
        "Diseño y desarrollo de interfaces adaptables.",
        "Implementación de un catálogo de servicios y proyectos.",
        "Implementación de temas claro y oscuro.",
        "Transiciones fluidas entre páginas.",
        "Integración de canales de contacto mediante WhatsApp.",
        "Desarrollo mediante Astro con salida estática."
      ],
      outcome: "En desarrollo. El desarrollo está en pausa a la espera del material fotográfico definitivo del cliente.",
      technologies: ["Astro", "HTML", "CSS", "JavaScript"]
    },
    fecha_inicio: "2026-11-11"
  }
];

function fechaValida(fecha) {
    return typeof fecha === "string" && /^\d{4}-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?$/.test(fecha);
}

// En desarrollo, terminados y sin fechas válidas, en ese orden.
function grupoProyecto(proyecto) {
    if (fechaValida(proyecto.fecha_final)) return 1;
    if (fechaValida(proyecto.fecha_inicio)) return 0;
    return 2;
}

function compararFechasDesc(fechaA, fechaB) {
    if (fechaA === fechaB) return 0;
    return fechaA > fechaB ? -1 : 1;
}

// sort es estable: los proyectos sin fechas conservan el orden del catálogo.
function compararProyectos(proyectoA, proyectoB) {
    const grupoA = grupoProyecto(proyectoA);
    const grupoB = grupoProyecto(proyectoB);
    if (grupoA !== grupoB) return grupoA - grupoB;
    if (grupoA === 2) return 0;
    if (grupoA === 0) return compararFechasDesc(proyectoA.fecha_inicio, proyectoB.fecha_inicio);

    const porFinal = compararFechasDesc(proyectoA.fecha_final, proyectoB.fecha_final);
    if (porFinal !== 0) return porFinal;
    const inicioA = fechaValida(proyectoA.fecha_inicio) ? proyectoA.fecha_inicio : "";
    const inicioB = fechaValida(proyectoB.fecha_inicio) ? proyectoB.fecha_inicio : "";
    return compararFechasDesc(inicioA, inicioB);
}

export function initProyectos() {
    return [...proyectos].sort(compararProyectos);
}
