import { proyectos } from "../datos/proyectos.js";
import { SERVICIOS } from "../datos/servicios.js";
import { alCambiarConsentimiento, obtenerEstadoAnalitica } from "./estado-analitica.js";

const ID_MEDICION = "G-N1JC3LLYE8";
const HOST_PRODUCCION = "portafolio.geoavila.work";
const PREFIJO_COOKIES = "portafolio";
const DURACION_COOKIES_S = 15552000;
const CLAVE_BLOQUEO = `ga-disable-${ID_MEDICION}`;
const idsProyectos = new Set(proyectos.map((proyecto) => proyecto.id));
const idsServicios = new Set(SERVICIOS.map((servicio) => servicio.id));

let iniciada = false;
let bloqueada = false;

function origenReferente() {
    try {
        const referente = new URL(document.referrer);
        return referente.origin !== location.origin ? `${referente.origin}/` : "";
    } catch {
        return "";
    }
}

function cargarEtiqueta() {
    if (location.hostname !== HOST_PRODUCCION || iniciada || bloqueada) {
        return;
    }

    iniciada = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
        window.dataLayer.push(arguments);
    };

    window.gtag("consent", "default", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: "denied"
    });
    window.gtag("consent", "update", { analytics_storage: "granted" });
    // La etiqueta se configura sola al cargar e ignora los parámetros de un
    // "config" en la página; con "set" antes de "js" sí se aplican.
    window.gtag("set", {
        cookie_prefix: PREFIJO_COOKIES,
        cookie_domain: "none",
        cookie_expires: DURACION_COOKIES_S,
        cookie_update: false,
        page_location: location.origin + location.pathname,
        page_referrer: origenReferente(),
        allow_google_signals: false,
        allow_ad_personalization_signals: false
    });
    window.gtag("js", new Date());
    window.gtag("config", ID_MEDICION);

    const etiqueta = document.createElement("script");
    etiqueta.id = "etiqueta-ga4";
    etiqueta.async = true;
    etiqueta.src = `https://www.googletagmanager.com/gtag/js?id=${ID_MEDICION}`;
    document.head.append(etiqueta);
}

function enviarEvento(nombre, parametros) {
    if (iniciada && !bloqueada && obtenerEstadoAnalitica() === "aceptado"
        && typeof window.gtag === "function") {
        window.gtag("event", nombre, parametros);
    }
}

function borrarCookiesAnaliticas() {
    for (const cookie of document.cookie.split(";")) {
        const nombre = cookie.split("=")[0].trim();
        if (nombre === "portafolio_ga" || nombre.startsWith("portafolio_ga_")) {
            document.cookie = `${nombre}=; Max-Age=0; path=/`;
        }
    }
}

function bloquearAnalitica() {
    window[CLAVE_BLOQUEO] = true;
    bloqueada = true;

    if (typeof window.gtag === "function") {
        window.gtag("consent", "update", { analytics_storage: "denied" });
    }
    borrarCookiesAnaliticas();
}

export function initAnaliticaGa4() {
    if (obtenerEstadoAnalitica() === "aceptado") {
        cargarEtiqueta();
    } else {
        borrarCookiesAnaliticas();
    }

    document.addEventListener("geoavila:proyecto-abierto", ({ detail }) => {
        if (idsProyectos.has(detail?.id)) {
            enviarEvento("ver_proyecto", { id_proyecto: detail.id });
        }
    });
    document.addEventListener("geoavila:servicio-abierto", ({ detail }) => {
        if (idsServicios.has(detail?.id)) {
            enviarEvento("ver_servicio", { id_servicio: detail.id });
        }
    });
    document.addEventListener("geoavila:servicio-seleccionado", ({ detail }) => {
        if (idsServicios.has(detail?.id)) {
            enviarEvento("seleccionar_servicio", { id_servicio: detail.id });
        }
    });
    document.addEventListener("geoavila:consulta-enviada", ({ detail }) => {
        const idServicio = idsServicios.has(detail?.idServicio) ? detail.idServicio : "general";
        enviarEvento("generate_lead", { id_servicio: idServicio });
    });

    alCambiarConsentimiento(({ detail }) => {
        if (detail.estado === "aceptado") {
            cargarEtiqueta();
        } else if (iniciada) {
            bloquearAnalitica();
            if (!detail.aceptacionPersistente) {
                location.reload();
            }
        } else {
            borrarCookiesAnaliticas();
        }
    });
}
