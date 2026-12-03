import { renderProjectMap, removeProjectMap } from "../mapas/mapa-proyecto.js";
import { atributosImagen, DIALOGO } from "./imagenes.js";

export function initDialogoProyecto(sortedProjects) {
    /* ==================================================
       DETALLE NARRATIVO DEL PROYECTO
       ================================================== */

    const projectsList = document.querySelector("#projects-list");

    const projectDialog = document.querySelector(
        "#project-dialog"
    );

    const projectDialogContainer = document.querySelector(
        ".project-dialog-container"
    );

    const projectDialogClose = document.querySelector(
        "#project-dialog-close"
    );

    let projectDialogTrigger = null;


    /* Formatear fechas YYYY-MM */

    function formatProjectDate(dateString) {
        const [year, month] = dateString.split("-");

        const date = new Date(
            Number(year),
            Number(month) - 1
        );

        return new Intl.DateTimeFormat("es-PE", {
            month: "long",
            year: "numeric"
        }).format(date);
    }

    function setHidden(element, hidden) {
        element.hidden = hidden;
        // Las reglas display del diálogo prevalecen sobre el atributo hidden.
        element.style.display = hidden ? "none" : "";
    }

    function hasContent(value) {
        return Array.isArray(value)
            ? value.length > 0
            : typeof value === "string" && value.trim() !== "";
    }

    function fillList(list, items) {
        list.replaceChildren();
        for (const item of items ?? []) {
            const element = document.createElement("li");
            element.textContent = item;
            list.append(element);
        }
    }

    function fillTextSection(id, value) {
        const content = document.querySelector(id);
        const visible = hasContent(value);
        content.textContent = visible ? value : "";
        setHidden(content.closest(".project-case-section"), !visible);
    }


    /* Abrir y completar el caso de estudio */

    function openProjectDialog(projectId) {
        const project = sortedProjects.find(
            (item) => item.id === projectId
        );

        if (!project || !project.caseStudy) {
            return;
        }

        document.querySelector(
            "#project-dialog-category"
        ).textContent = project.categoria;

        document.querySelector(
            "#project-dialog-title"
        ).textContent = project.titulo;

        const caseStudy = project.caseStudy;
        const tagline = document.querySelector("#project-dialog-tagline");
        tagline.textContent = caseStudy.tagline ?? "";
        setHidden(tagline, !hasContent(caseStudy.tagline));

        const dialogImage = document.querySelector(
            "#project-dialog-image"
        );

        const imagen = atributosImagen(project.imagen, DIALOGO);

        dialogImage.sizes = imagen.sizes;
        dialogImage.srcset = imagen.srcset;
        dialogImage.width = imagen.width;
        dialogImage.height = imagen.height;
        dialogImage.src = imagen.src;
        dialogImage.alt =
            `Vista del proyecto ${project.titulo}`;

        const metadata = document.querySelector(".project-case-metadata");
        const dates = document.querySelector("#project-dialog-dates");
        const hasDates = hasContent(project.fecha_inicio) && hasContent(project.fecha_final);
        dates.textContent = hasDates
            ? `${formatProjectDate(project.fecha_inicio)} — ${formatProjectDate(project.fecha_final)}`
            : "";
        setHidden(dates.parentElement, !hasDates);

        for (const [id, value] of [
            ["#project-dialog-client", project.cliente],
            ["#project-dialog-company", project.empresa],
            ["#project-dialog-role", caseStudy.role]
        ]) {
            const field = document.querySelector(id);
            field.textContent = value ?? "";
            setHidden(field.parentElement, !hasContent(value));
        }
        setHidden(metadata, ![...metadata.children].some((item) => !item.hidden));

        fillTextSection("#project-dialog-challenge", caseStudy.challenge);
        fillTextSection("#project-dialog-outcome", caseStudy.outcome);

        let contribution = document.querySelector("#project-dialog-contribution");
        const contributionIsList = Array.isArray(caseStudy.contribution);
        if (contributionIsList !== (contribution.tagName === "UL")) {
            const replacement = document.createElement(contributionIsList ? "ul" : "p");
            replacement.id = "project-dialog-contribution";
            if (contributionIsList) replacement.className = "project-case-solution";
            contribution.replaceWith(replacement);
            contribution = replacement;
        }
        if (contributionIsList) {
            fillList(contribution, caseStudy.contribution);
        } else {
            contribution.textContent = caseStudy.contribution ?? "";
        }
        setHidden(contribution.closest(".project-case-section"), !hasContent(caseStudy.contribution));

        const solution = document.querySelector("#project-dialog-solution");
        fillList(solution, caseStudy.solution);
        setHidden(solution.closest(".project-case-section"), !hasContent(caseStudy.solution));

        let sectionNumber = 0;
        for (const section of document.querySelectorAll(".project-case-narrative .project-case-section")) {
            if (!section.hidden) {
                section.querySelector(".project-case-number").textContent =
                    String(++sectionNumber).padStart(2, "0");
            }
        }

        const technologies = document.querySelector("#project-dialog-technologies");
        fillList(technologies, caseStudy.technologies);
        setHidden(technologies.closest(".project-case-technologies"), !hasContent(caseStudy.technologies));

        /*
         * Primer reinicio antes de abrir. Esto limpia
         * cualquier posición que conserve el contenedor.
         */
        projectDialog.scrollTop = 0;
        projectDialogContainer.scrollTop = 0;

        projectDialog.showModal();

        document.body.classList.add(
            "dialog-open"
        );

        /*
         * Segundo reinicio cuando el diálogo ya está
         * visible y el navegador calculó su distribución.
         */
        requestAnimationFrame(() => {
            projectDialog.scrollTop = 0;
            projectDialogContainer.scrollTop = 0;

            projectDialogClose.focus({
                preventScroll: true
            });

            renderProjectMap(project);
        });
    }


    /* Abrir desde el botón Ver caso */

    projectsList.addEventListener("click", (event) => {
        const projectLink = event.target.closest(
            ".project-link"
        );

        if (!projectLink) {
            return;
        }

        projectDialogTrigger = projectLink;

        openProjectDialog(
            projectLink.dataset.projectId
        );
    });


    /* Cerrar desde el botón */

    projectDialogClose.addEventListener(
        "click",
        () => {
            projectDialog.close();
        }
    );


    /* Cerrar al pulsar el fondo exterior */

    projectDialog.addEventListener(
        "click",
        (event) => {
            /*
             * Solo un clic sobre el propio <dialog> (su fondo) puede
             * cerrarlo. Los clics generados al activar controles con el
             * teclado llegan con coordenadas (0, 0) y su destino es el
             * control, no el diálogo.
             */
            if (event.target !== projectDialog) {
                return;
            }

            const dialogBounds =
                projectDialog.getBoundingClientRect();

            const clickedOutside =
                event.clientX < dialogBounds.left ||
                event.clientX > dialogBounds.right ||
                event.clientY < dialogBounds.top ||
                event.clientY > dialogBounds.bottom;

            if (clickedOutside) {
                projectDialog.close();
            }
        }
    );


    /* Restaurar la página después del cierre */

    projectDialog.addEventListener(
        "close",
        () => {
            document.body.classList.remove(
                "dialog-open"
            );

            removeProjectMap();

            /*
             * Dejar también el diálogo preparado para
             * la siguiente apertura.
             */
            projectDialog.scrollTop = 0;
            projectDialogContainer.scrollTop = 0;

            if (projectDialogTrigger) {
                projectDialogTrigger.focus({
                    preventScroll: true
                });

                projectDialogTrigger = null;
            }
        }
);}
