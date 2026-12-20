/* ==================================================
   FORMULARIO DE CONTACTO
   ================================================== */

const ASUNTO_PREDETERMINADO = "Nueva consulta desde GEOAVILA";
const LIMITE_ESPERA_MS = 15000;
const MENSAJE_EXITO = "Gracias, tu mensaje fue enviado. Te responderé pronto.";
const MENSAJE_RECHAZO = "No se pudo enviar el mensaje. Inténtalo nuevamente o escríbeme a geoavilasac@gmail.com.";
const MENSAJE_SIN_CONFIRMAR = "No se pudo confirmar el envío. Es posible que tu mensaje haya llegado. Si prefieres, puedes escribirme a geoavilasac@gmail.com.";

// Éxito: 2xx con success === true. Rechazo: 2xx o 4xx con JSON del proveedor y success === false.
// Sin confirmar: 5xx, redirecciones, cuerpos ilegibles y cualquier otro caso.
function clasificarRespuesta(response, datosRespuesta) {
    if (response.redirected) {
        return "sin_confirmar";
    }
    const respuestaValida = datosRespuesta !== null && typeof datosRespuesta === "object";
    if (response.ok && respuestaValida && datosRespuesta.success === true) {
        return "exito";
    }
    const esRechazoExplicito = respuestaValida && datosRespuesta.success === false;
    const esError4xx = response.status >= 400 && response.status <= 499;
    if (esRechazoExplicito && (response.ok || esError4xx)) {
        return "rechazo";
    }
    return "sin_confirmar";
}

export function fijarAsunto(texto, idServicio = "general") {
    const asunto = document.querySelector("#contact-subject");
    asunto.value = texto;
    asunto.dataset.servicio = idServicio;
}

export function restablecerAsunto() {
    fijarAsunto(ASUNTO_PREDETERMINADO);
    document.querySelector("#service-subject-announcement").textContent = "";
}

export function initContacto() {
    const form = document.querySelector("#contact-form");
    const status = document.querySelector("#contact-status");

    if (!form || !status) {
        return;
    }

    const submitButton = form.querySelector(".contact-submit");
    let enviando = false;

    form.addEventListener("reset", restablecerAsunto);

    document.addEventListener("click", (event) => {
        const enlace = event.target.closest('a[href="#contact"]');
        if (enlace && !enlace.classList.contains("service-dialog-cta")) {
            restablecerAsunto();
        }
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (enviando) {
            return;
        }
        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        enviando = true;
        submitButton.disabled = true;
        status.classList.remove("is-success", "is-error");
        status.textContent = "Enviando mensaje…";

        const datos = Object.fromEntries(new FormData(form));
        delete datos.redirect;

        const controlador = new AbortController();
        const temporizador = setTimeout(() => controlador.abort(), LIMITE_ESPERA_MS);

        try {
            const response = await fetch(form.action, {
                method: "POST",
                headers: { "Content-Type": "application/json", Accept: "application/json" },
                body: JSON.stringify(datos),
                signal: controlador.signal
            });
            const cuerpo = await response.text();
            let datosRespuesta;
            try {
                datosRespuesta = JSON.parse(cuerpo);
            } catch {
                datosRespuesta = null;
            }

            const resultado = clasificarRespuesta(response, datosRespuesta);
            if (resultado === "exito") {
                const idServicio = document.querySelector("#contact-subject").dataset.servicio || "general";
                form.reset();
                restablecerAsunto();
                status.textContent = MENSAJE_EXITO;
                status.classList.add("is-success");
                document.dispatchEvent(new CustomEvent("geoavila:consulta-enviada", { detail: { idServicio } }));
            } else {
                status.textContent = resultado === "rechazo" ? MENSAJE_RECHAZO : MENSAJE_SIN_CONFIRMAR;
                status.classList.add("is-error");
            }
        } catch {
            status.textContent = MENSAJE_SIN_CONFIRMAR;
            status.classList.add("is-error");
        } finally {
            clearTimeout(temporizador);
            enviando = false;
            submitButton.disabled = false;
        }
    });
}
