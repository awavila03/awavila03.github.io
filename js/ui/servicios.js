import { SERVICIOS, PASOS_TRABAJO } from "../datos/servicios.js";

function crearIcono(id, clase = "icono-servicio") {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    const use = document.createElementNS("http://www.w3.org/2000/svg", "use");
    svg.setAttribute("class", clase);
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    use.setAttribute("href", `images/iconos/servicios.svg#${id}`);
    svg.append(use);
    return svg;
}

function crearLista(textos, clase) {
    const lista = document.createElement("ul");
    if (clase) lista.className = clase;
    textos.forEach((texto) => {
        const item = document.createElement("li");
        item.textContent = texto;
        lista.append(item);
    });
    return lista;
}

export function initServicios() {
    const lista = document.querySelector(".servicios-lista");
    const dialog = document.querySelector("#service-dialog");
    const cierre = dialog.querySelector(".service-dialog-close");
    const cuerpo = dialog.querySelector(".service-dialog-body");
    const proceso = dialog.querySelector(".service-dialog-process");
    const etapas = dialog.querySelector(".etapas-trabajo");
    const panelEtapa = dialog.querySelector("#etapa-panel");
    const asunto = document.querySelector("#contact-subject");
    const mensaje = document.querySelector("#contact-message");
    const anuncio = document.querySelector("#service-subject-announcement");
    const contacto = document.querySelector("#contact");
    const porId = new Map(SERVICIOS.map((servicio) => [servicio.id, servicio]));
    let disparador = null;
    let devolverFoco = true;
    let servicioActual = null;

    // El catálogo y las opciones del formulario deben mantenerse sincronizados.
    const opciones = new Set([...asunto.options].map((opcion) => opcion.textContent));
    SERVICIOS.forEach(({ asunto: nombre }) => {
        if (!opciones.has(nombre)) console.warn(`Falta la opción de asunto: ${nombre}`);
    });

    SERVICIOS.forEach((servicio) => {
        const tarjeta = document.createElement("li");
        tarjeta.className = servicio.destacado
            ? "servicio-card servicio-card--destacado"
            : "servicio-card";
        tarjeta.append(crearIcono(servicio.icono));

        const titulo = document.createElement("h3");
        titulo.className = "servicio-titulo";
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "servicio-boton";
        boton.setAttribute("aria-haspopup", "dialog");
        boton.dataset.servicio = servicio.id;
        boton.textContent = servicio.titulo;
        titulo.append(boton);
        const contenido = document.createElement("div");
        contenido.className = "servicio-card-contenido";
        contenido.append(titulo);

        if (servicio.destacado) {
            const resumen = document.createElement("p");
            resumen.className = "servicio-resumen";
            resumen.textContent = servicio.descripcionCorta;
            contenido.append(resumen);
        } else {
            const descripcion = document.createElement("p");
            descripcion.className = "servicio-descripcion";
            descripcion.textContent = servicio.descripcionCorta;
            contenido.append(descripcion);
        }

        const accion = document.createElement("span");
        accion.className = "accion-detalle";
        accion.setAttribute("aria-hidden", "true");
        accion.textContent = servicio.destacado ? "Ver solución" : "Ver detalle";
        contenido.append(accion);
        tarjeta.append(contenido);
        lista.append(tarjeta);
    });

    PASOS_TRABAJO.forEach((paso, indice) => {
        const boton = document.createElement("button");
        const titulo = document.createElement("span");
        boton.type = "button";
        boton.className = "etapa-boton";
        boton.setAttribute("aria-pressed", "false");
        boton.setAttribute("aria-controls", "etapa-panel");
        boton.dataset.etapa = indice;
        titulo.className = "etapa-titulo";
        titulo.textContent = paso.titulo;
        boton.append(crearIcono(paso.icono, "icono-etapa"), titulo);
        etapas.append(boton);
    });

    etapas.addEventListener("click", (event) => {
        const boton = event.target.closest(".etapa-boton");
        if (!boton || !etapas.contains(boton)) return;
        const activar = boton.getAttribute("aria-pressed") !== "true";
        etapas.querySelectorAll(".etapa-boton").forEach((etapa) => {
            etapa.setAttribute("aria-pressed", String(activar && etapa === boton));
        });
        panelEtapa.textContent = activar
            ? PASOS_TRABAJO[Number(boton.dataset.etapa)].texto
            : "";
        panelEtapa.hidden = !activar;
    });

    lista.addEventListener("click", (event) => {
        const boton = event.target.closest(".servicio-boton");
        if (!boton) return;
        const servicio = porId.get(boton.dataset.servicio);
        if (!servicio) return;

        disparador = boton;
        devolverFoco = true;
        servicioActual = servicio;
        dialog.querySelector(".service-dialog-icon").replaceChildren(crearIcono(servicio.icono));
        dialog.querySelector("#service-dialog-title").textContent = servicio.titulo;
        dialog.querySelector("#service-dialog-summary").textContent = servicio.resumen;
        dialog.querySelector("#service-dialog-scope").replaceChildren(...crearLista(servicio.alcance).children);
        dialog.querySelector("#service-dialog-technologies").replaceChildren(...crearLista(servicio.tecnologias).children);
        dialog.querySelector("#service-dialog-technologies-title").textContent = servicio.encabezadoTecnologias ?? "Tecnologías";
        etapas.querySelectorAll(".etapa-boton").forEach((etapa) => etapa.setAttribute("aria-pressed", "false"));
        panelEtapa.textContent = "";
        panelEtapa.hidden = true;
        proceso.hidden = servicio.id !== "integral";

        dialog.showModal();
        document.body.classList.add("dialog-open");
        cuerpo.scrollTop = 0;
        cierre.focus({ preventScroll: true });
        requestAnimationFrame(() => { cuerpo.scrollTop = 0; });
    });

    cierre.addEventListener("click", () => dialog.close());

    dialog.addEventListener("click", (event) => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right ||
            event.clientY < rect.top || event.clientY > rect.bottom) {
            dialog.close();
        }
    });

    dialog.addEventListener("close", () => {
        document.body.classList.remove("dialog-open");
        cuerpo.scrollTop = 0;
        if (devolverFoco && disparador) disparador.focus({ preventScroll: true });
        disparador = null;
    });

    dialog.querySelector(".service-dialog-cta").addEventListener("click", (event) => {
        event.preventDefault();
        if (!servicioActual) return;
        devolverFoco = false;
        dialog.close();
        asunto.value = servicioActual.asunto;
        anuncio.textContent = `Asunto seleccionado: ${servicioActual.asunto}`;
        // Se desplaza al campo del asunto (no al inicio de la sección) para que
        // el asunto elegido y el mensaje queden visibles también en móvil.
        (asunto.closest(".contact-field") ?? contacto).scrollIntoView({
            block: "start",
            behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"
        });
        requestAnimationFrame(() => mensaje.focus({ preventScroll: true }));
    });
}
