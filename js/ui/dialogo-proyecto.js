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

        document.querySelector(
            "#project-dialog-tagline"
        ).textContent =
            project.caseStudy.tagline;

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

        document.querySelector(
            "#project-dialog-dates"
        ).textContent =
            `${formatProjectDate(
            project.fecha_inicio
        )} — ${formatProjectDate(
            project.fecha_final
        )}`;

        document.querySelector(
            "#project-dialog-client"
        ).textContent = project.cliente;

        document.querySelector(
            "#project-dialog-company"
        ).textContent = project.empresa;

        document.querySelector(
            "#project-dialog-role"
        ).textContent =
            project.caseStudy.role;

        document.querySelector(
            "#project-dialog-challenge"
        ).textContent =
            project.caseStudy.challenge;

        document.querySelector(
            "#project-dialog-contribution"
        ).textContent =
            project.caseStudy.contribution;

        document.querySelector(
            "#project-dialog-outcome"
        ).textContent =
            project.caseStudy.outcome;

        document.querySelector(
            "#project-dialog-solution"
        ).innerHTML =
            project.caseStudy.solution
                .map((step) => `<li>${step}</li>`)
                .join("");

        document.querySelector(
            "#project-dialog-technologies"
        ).innerHTML =
            project.caseStudy.technologies
                .map(
                    (technology) =>
                        `<li>${technology}</li>`
                )
                .join("");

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
