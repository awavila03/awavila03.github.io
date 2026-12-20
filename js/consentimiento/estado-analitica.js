const CLAVE_CONSENTIMIENTO = "geoavila-consentimiento-analitica";
const VERSION_CONSENTIMIENTO = 1;
const DURACION_MS = 180 * 24 * 60 * 60 * 1000;
const EVENTO_CONSENTIMIENTO = "geoavila:consentimiento-analitica";

let decisionEnMemoria = null;

function leerRegistro() {
    let valor;

    try {
        valor = localStorage.getItem(CLAVE_CONSENTIMIENTO);
    } catch {
        return null;
    }

    if (valor === null) {
        return null;
    }

    try {
        const registro = JSON.parse(valor);
        const fecha = typeof registro?.fecha === "string" ? Date.parse(registro.fecha) : NaN;
        const expira = typeof registro?.expira === "string" ? Date.parse(registro.expira) : NaN;
        const ahora = Date.now();

        if (registro && typeof registro === "object" && !Array.isArray(registro)
            && registro.version === VERSION_CONSENTIMIENTO
            && (registro.decision === "aceptado" || registro.decision === "rechazado")
            && !Number.isNaN(fecha) && !Number.isNaN(expira)
            && fecha <= ahora + 5 * 60 * 1000
            && expira > ahora
            && Math.abs(expira - fecha - DURACION_MS) <= 60 * 1000) {
            return registro;
        }
    } catch {
        // Un JSON incorrecto se trata igual que cualquier registro no válido.
    }

    try {
        localStorage.removeItem(CLAVE_CONSENTIMIENTO);
    } catch {
        // El almacenamiento puede estar bloqueado; el estado sigue pendiente.
    }

    return null;
}

function emitirCambio(estado, origen, aceptacionPersistente) {
    document.dispatchEvent(new CustomEvent(EVENTO_CONSENTIMIENTO, {
        detail: { estado, origen, aceptacionPersistente }
    }));
}

export function hayAceptacionAlmacenada() {
    return leerRegistro()?.decision === "aceptado";
}

export function obtenerEstadoAnalitica() {
    return decisionEnMemoria ?? leerRegistro()?.decision ?? "pendiente";
}

export function guardarDecisionAnalitica(decision) {
    if (decision !== "aceptado" && decision !== "rechazado") {
        throw new TypeError("La decisión de analítica debe ser aceptado o rechazado.");
    }

    const fecha = Date.now();
    const registro = {
        version: VERSION_CONSENTIMIENTO,
        decision,
        fecha: new Date(fecha).toISOString(),
        expira: new Date(fecha + DURACION_MS).toISOString()
    };
    let guardado = false;

    try {
        localStorage.setItem(CLAVE_CONSENTIMIENTO, JSON.stringify(registro));
        guardado = true;
    } catch {
        // La elección permanece vigente en esta página si no se puede guardar.
        if (decision === "rechazado") {
            try {
                localStorage.removeItem(CLAVE_CONSENTIMIENTO);
            } catch {
                // Si no se puede borrar, la aceptación anterior puede seguir almacenada.
            }
        }
    }

    const aceptacionPersistente = hayAceptacionAlmacenada();
    decisionEnMemoria = decision;
    emitirCambio(decision, "decision", aceptacionPersistente);

    return { guardado, aceptacionPersistente };
}

export function alCambiarConsentimiento(funcion) {
    document.addEventListener(EVENTO_CONSENTIMIENTO, funcion);
    return () => document.removeEventListener(EVENTO_CONSENTIMIENTO, funcion);
}

window.addEventListener("storage", (evento) => {
    if (evento.key !== CLAVE_CONSENTIMIENTO) {
        return;
    }

    decisionEnMemoria = null;
    emitirCambio(obtenerEstadoAnalitica(), "almacenamiento", hayAceptacionAlmacenada());
});
