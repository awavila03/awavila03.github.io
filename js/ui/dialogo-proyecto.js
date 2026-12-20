import { renderProjectMap, removeProjectMap } from "../mapas/mapa-proyecto.js";
import { atributosImagen, DIALOGO } from "./imagenes.js";
import { crearGaleria } from "./galeria.js";

const ENCABEZADOS = {
    challenge: "El reto",
    contribution: "Mi aporte",
    solution: {
        interferencias: "Solución GIS",
        "desarrollo-gis": "Componentes del sistema",
        "desarrollo-web": "Características"
    },
    outcome: "Resultados"
};
const ESTADOS = {
    "en-desarrollo": "En desarrollo",
    entregado: "Entregado",
    finalizado: "Finalizado"
};
const ENLACES = {
    demo: "Demo interactiva",
    repositorio: "Repositorio",
    sitio: "Sitio web",
    prototipo: "Prototipo de diseño"
};

function setHidden(element, oculto) {
    element.hidden = oculto;
    element.style.display = oculto ? "none" : "";
}

function hasContent(value) {
    return Array.isArray(value)
        ? value.length > 0
        : typeof value === "string" && value.trim() !== "";
}

function fechaLegible(value) {
    if (typeof value !== "string" || !/^\d{4}-(0[1-9]|1[0-2])(?:-(0[1-9]|[12]\d|3[01]))?$/.test(value)) return "";
    const [year, month] = value.split("-").map(Number);
    return new Intl.DateTimeFormat("es-PE", { month: "long", year: "numeric" })
        .format(new Date(year, month - 1, 1));
}

function completarLista(lista, valores) {
    lista.replaceChildren();
    for (const valor of valores ?? []) {
        const item = document.createElement("li");
        item.textContent = valor;
        lista.append(item);
    }
}

function completarSeccion(id, value) {
    const elemento = document.querySelector(id);
    const visible = hasContent(value);
    elemento.textContent = visible ? value : "";
    setHidden(elemento.closest(".project-case-section"), !visible);
}

function completarEnlaces(proyecto) {
    const seccion = document.querySelector(".project-case-links");
    const lista = document.querySelector("#project-dialog-links");
    const nota = document.querySelector("#project-dialog-links-note");
    lista.replaceChildren();
    for (const enlace of proyecto.enlaces ?? []) {
        let url;
        try {
            url = new URL(enlace.url);
        } catch {
            console.warn("URL de recurso inválida:", enlace);
            continue;
        }
        if (url.protocol !== "https:" || !Object.hasOwn(ENLACES, enlace.tipo)) {
            console.warn("Recurso no admitido:", enlace);
            continue;
        }
        const item = document.createElement("li");
        const ancla = document.createElement("a");
        ancla.href = url.href;
        ancla.target = "_blank";
        ancla.rel = "noopener noreferrer";
        ancla.append(document.createTextNode(
            typeof enlace.etiqueta === "string" && enlace.etiqueta.trim()
                ? enlace.etiqueta.trim()
                : ENLACES[enlace.tipo]
        ));
        const aviso = document.createElement("span");
        aviso.className = "visually-hidden";
        aviso.textContent = " (se abre en una pestaña nueva)";
        const icono = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        icono.setAttribute("viewBox", "0 0 24 24");
        icono.setAttribute("aria-hidden", "true");
        const trazo = document.createElementNS("http://www.w3.org/2000/svg", "path");
        trazo.setAttribute("d", "M14 4h6v6m0-6-9 9m7 1v5H5V6h5");
        trazo.setAttribute("fill", "none");
        trazo.setAttribute("stroke", "currentColor");
        trazo.setAttribute("stroke-width", "2");
        trazo.setAttribute("stroke-linecap", "round");
        trazo.setAttribute("stroke-linejoin", "round");
        icono.append(trazo);
        ancla.append(icono, aviso);
        item.append(ancla);
        lista.append(item);
    }
    nota.textContent = hasContent(proyecto.notaEnlaces) ? proyecto.notaEnlaces : "";
    setHidden(nota, !hasContent(proyecto.notaEnlaces));
    setHidden(seccion, lista.children.length === 0);
}

export function initDialogoProyecto(sortedProjects) {
    const projectsList = document.querySelector("#projects-list");
    const projectDialog = document.querySelector("#project-dialog");
    const container = document.querySelector(".project-dialog-container");
    const close = document.querySelector("#project-dialog-close");
    const gallerySection = document.querySelector(".project-gallery");
    const gallery = crearGaleria(gallerySection);
    let trigger = null;

    function abrir(id) {
        const project = sortedProjects.find((item) => item.id === id);
        if (!project?.caseStudy) return;
        const caseStudy = project.caseStudy;
        document.querySelector("#project-dialog-category").textContent = project.categoria;
        document.querySelector("#project-dialog-title").textContent = project.titulo;
        const tagline = document.querySelector("#project-dialog-tagline");
        tagline.textContent = caseStudy.tagline ?? "";
        setHidden(tagline, !hasContent(caseStudy.tagline));
        if (hasContent(caseStudy.tagline)) projectDialog.setAttribute("aria-describedby", tagline.id);
        else projectDialog.removeAttribute("aria-describedby");

        const dialogImage = document.querySelector("#project-dialog-image");
        const { src, ...imageAttributes } = atributosImagen(project.imagen, DIALOGO);
        Object.assign(dialogImage, imageAttributes);
        dialogImage.style.objectFit = project.imagen.encuadre === "contain" ? "contain" : "";
        dialogImage.alt = `Vista del proyecto ${project.titulo}`;
        dialogImage.src = src;

        const inicio = fechaLegible(project.fecha_inicio);
        const fin = fechaLegible(project.fecha_final);
        const periodo = inicio && fin ? `${inicio} — ${fin}`
            : inicio && !project.fecha_final && project.estado === "en-desarrollo"
                ? `${inicio} — actualidad` : "";
        const estado = project.estado ? ESTADOS[project.estado] : "";
        if (project.estado && !estado) console.warn("Estado de proyecto desconocido:", project.estado, project.id);
        for (const [idCampo, valor] of [
            ["#project-dialog-dates", periodo],
            ["#project-dialog-state", estado],
            ["#project-dialog-client", project.cliente],
            ["#project-dialog-company", project.empresa],
            ["#project-dialog-role", caseStudy.role]
        ]) {
            const campo = document.querySelector(idCampo);
            campo.textContent = valor ?? "";
            setHidden(campo.parentElement, !hasContent(valor));
        }
        const metadata = document.querySelector(".project-case-metadata");
        setHidden(metadata, ![...metadata.children].some((item) => !item.hidden));

        const filtro = project.filtro ?? "interferencias";
        for (const key of ["challenge", "contribution", "solution", "outcome"]) {
            const general = ENCABEZADOS[key];
            document.querySelector(`#project-dialog-${key}-title`).textContent =
                caseStudy.encabezados?.[key] ?? (typeof general === "string" ? general : general[filtro] ?? general.interferencias);
        }
        completarSeccion("#project-dialog-challenge", caseStudy.challenge);
        completarSeccion("#project-dialog-outcome", caseStudy.outcome);
        let contribution = document.querySelector("#project-dialog-contribution");
        const isList = Array.isArray(caseStudy.contribution);
        if (isList !== (contribution.tagName === "UL")) {
            const replacement = document.createElement(isList ? "ul" : "p");
            replacement.id = contribution.id;
            if (isList) replacement.className = "project-case-solution";
            contribution.replaceWith(replacement);
            contribution = replacement;
        }
        if (isList) completarLista(contribution, caseStudy.contribution);
        else contribution.textContent = caseStudy.contribution ?? "";
        setHidden(contribution.closest(".project-case-section"), !hasContent(caseStudy.contribution));
        const solution = document.querySelector("#project-dialog-solution");
        completarLista(solution, caseStudy.solution);
        setHidden(solution.closest(".project-case-section"), !hasContent(caseStudy.solution));
        const narrative = document.querySelector(".project-case-narrative");
        setHidden(narrative, ![...narrative.children].some((item) => !item.hidden));
        const technologies = document.querySelector("#project-dialog-technologies");
        completarLista(technologies, caseStudy.technologies);
        setHidden(technologies.closest(".project-case-technologies"), !hasContent(caseStudy.technologies));
        completarEnlaces(project);

        const contenido = document.querySelector(".project-dialog-content");
        const tieneMapa = Array.isArray(project.centro) && project.centro.length === 2;
        contenido.insertBefore(gallerySection, tieneMapa
            ? document.querySelector(".project-case-technologies")
            : narrative);
        gallery.mostrar(project.galeria, project.titulo, tieneMapa);

        projectDialog.scrollTop = 0;
        container.scrollTop = 0;
        projectDialog.showModal();
        document.dispatchEvent(new CustomEvent("geoavila:proyecto-abierto", { detail: { id: project.id } }));
        document.body.classList.add("dialog-open");
        requestAnimationFrame(() => {
            projectDialog.scrollTop = 0;
            container.scrollTop = 0;
            close.focus({ preventScroll: true });
            renderProjectMap(project);
        });
    }

    projectsList.addEventListener("click", (event) => {
        const link = event.target.closest(".project-link");
        if (!link) return;
        trigger = link;
        abrir(link.dataset.projectId);
    });
    close.addEventListener("click", () => projectDialog.close());
    projectDialog.addEventListener("click", (event) => {
        if (event.target !== projectDialog) return;
        const bounds = projectDialog.getBoundingClientRect();
        if (event.clientX < bounds.left || event.clientX > bounds.right ||
            event.clientY < bounds.top || event.clientY > bounds.bottom) projectDialog.close();
    });
    projectDialog.addEventListener("close", () => {
        document.body.classList.remove("dialog-open");
        removeProjectMap();
        gallery.vaciar();
        projectDialog.scrollTop = 0;
        container.scrollTop = 0;
        if (trigger) {
            trigger.focus({ preventScroll: true });
            trigger = null;
        }
    });
}
