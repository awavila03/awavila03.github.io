import {
    alCambiarConsentimiento,
    guardarDecisionAnalitica,
    obtenerEstadoAnalitica
} from "../consentimiento/estado-analitica.js";

let avisoInicializado = false;

function crearElemento(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    elemento.className = clase;
    elemento.textContent = texto;
    return elemento;
}

function enfocarContenidoPrincipal() {
    const contenido = document.querySelector("#main-content");
    if (!contenido) {
        return;
    }

    const necesitaTabindex = !contenido.hasAttribute("tabindex");
    if (necesitaTabindex) {
        contenido.setAttribute("tabindex", "-1");
        contenido.addEventListener("blur", () => contenido.removeAttribute("tabindex"), { once: true });
    }

    contenido.focus();
}

export function initAvisoAnalitica() {
    if (avisoInicializado) {
        return;
    }
    avisoInicializado = true;

    const aviso = document.createElement("section");
    aviso.id = "aviso-analitica";
    aviso.className = "aviso-analitica";
    aviso.setAttribute("role", "region");
    aviso.setAttribute("aria-labelledby", "aviso-analitica-titulo");
    aviso.hidden = true;

    const titulo = crearElemento("h2", "aviso-analitica-titulo", "Analítica del sitio");
    titulo.id = "aviso-analitica-titulo";
    titulo.tabIndex = -1;

    const texto = crearElemento(
        "p",
        "aviso-analitica-texto",
        "Utilizo Google Analytics para conocer cómo se visita el portafolio y mejorar la experiencia de navegación. Solo se activa con tu autorización y puedes cambiar tu decisión en cualquier momento."
    );

    const enlace = crearElemento("a", "aviso-analitica-enlace", "Política de privacidad y cookies");
    enlace.href = "privacidad.html#analitica";

    const acciones = document.createElement("div");
    acciones.className = "aviso-analitica-acciones";

    for (const [decision, etiqueta] of [["rechazado", "Rechazar"], ["aceptado", "Aceptar"]]) {
        const boton = crearElemento("button", "aviso-analitica-boton", etiqueta);
        boton.type = "button";
        boton.dataset.decision = decision;
        acciones.append(boton);
    }

    const error = crearElemento("p", "aviso-analitica-error", "");
    error.setAttribute("role", "alert");
    error.hidden = true;

    aviso.append(titulo, texto, enlace, acciones, error);
    document.body.prepend(aviso);

    // Mientras la tarjeta está visible, reserva su altura al final de la página
    // para que no tape el último contenido (el pie) al desplazarse hasta abajo.
    const raiz = document.documentElement;
    function actualizarReserva() {
        const reserva = aviso.hidden ? 0 : Math.ceil(window.innerHeight - aviso.getBoundingClientRect().top);
        raiz.style.setProperty("--reserva-aviso-analitica", `${Math.max(reserva, 0)}px`);
    }
    new ResizeObserver(actualizarReserva).observe(aviso);
    window.addEventListener("resize", actualizarReserva);

    const botonPreferencias = document.querySelector("[data-preferencias-cookies]");
    botonPreferencias?.closest("li")?.removeAttribute("hidden");
    let abiertoDesdePie = false;

    function cerrarAviso(devolverAlPie = false) {
        const focoDentro = aviso.contains(document.activeElement);
        aviso.hidden = true;

        if (devolverAlPie && botonPreferencias) {
            botonPreferencias.focus();
        } else if (focoDentro) {
            enfocarContenidoPrincipal();
        }
        abiertoDesdePie = false;
    }

    if (obtenerEstadoAnalitica() === "pendiente") {
        aviso.hidden = false;
    }

    botonPreferencias?.addEventListener("click", () => {
        abiertoDesdePie = true;
        error.hidden = true;
        error.textContent = "";
        aviso.hidden = false;
        titulo.focus();
    });

    acciones.addEventListener("click", (evento) => {
        const boton = evento.target.closest("button[data-decision]");
        if (!boton) {
            return;
        }

        const decision = boton.dataset.decision;
        const resultado = guardarDecisionAnalitica(decision);
        if (decision === "rechazado" && resultado.aceptacionPersistente) {
            error.textContent = "No se pudo guardar el rechazo. La analítica está detenida en esta página, pero podría volver a activarse si la recargas.";
            error.hidden = false;
            return;
        }

        error.hidden = true;
        error.textContent = "";
        cerrarAviso(abiertoDesdePie);
    });

    aviso.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && aviso.contains(document.activeElement)
            && obtenerEstadoAnalitica() !== "pendiente") {
            evento.preventDefault();
            cerrarAviso(true);
        }
    });

    alCambiarConsentimiento(({ detail }) => {
        if (detail.origen !== "almacenamiento") {
            return;
        }

        if (detail.estado === "pendiente") {
            aviso.hidden = false;
        } else {
            cerrarAviso(abiertoDesdePie);
        }
    });
}
