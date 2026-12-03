/* ==================================================
   FORMULARIO DE CONTACTO
   ================================================== */

const ASUNTO_PREDETERMINADO = "Nueva consulta desde GEOAVILA";

export function fijarAsunto(texto) {
    document.querySelector("#contact-subject").value = texto;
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

    form.addEventListener("reset", restablecerAsunto);

    document.addEventListener("click", (event) => {
        const enlace = event.target.closest('a[href="#contact"]');
        if (enlace && !enlace.classList.contains("service-dialog-cta")) {
            restablecerAsunto();
        }
    });

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const ajaxUrl = new URL(form.action);
        ajaxUrl.pathname = `/ajax${ajaxUrl.pathname}`;

        submitButton.disabled = true;
        status.classList.remove("is-success", "is-error");
        status.textContent = "Enviando mensaje…";

        try {
            const response = await fetch(ajaxUrl.toString(), {
                method: "POST",
                body: new FormData(form),
                headers: { Accept: "application/json" }
            });
            const data = await response.json();

            if (!response.ok || (data.success !== true && data.success !== "true")) {
                throw new Error("No se pudo enviar el mensaje");
            }

            form.reset();
            restablecerAsunto();
            status.classList.remove("is-success", "is-error");
            status.textContent = "Gracias, tu mensaje fue enviado. Te responderé pronto.";
            status.classList.add("is-success");
        } catch (error) {
            status.classList.remove("is-success", "is-error");
            status.textContent = "No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme por WhatsApp.";
            status.classList.add("is-error");
        } finally {
            submitButton.disabled = false;
        }
    });
}
