export function initCarrusel(sortedProjects) {
    /* ==================================================
       PROYECTOS SELECCIONADOS
       ================================================== */

    const projectsList = document.querySelector("#projects-list");


    /* Crear las tarjetas */

    function renderProjects() {
        if (!projectsList) {
            return;
        }

        projectsList.innerHTML = sortedProjects
            .map((project, index) => {
                const projectNumber = String(index + 1)
                    .padStart(2, "0");

                return `
                <article
                    class="project-card"
                    data-project-id="${project.id}"
                >
                    <div class="project-image">
                        <img
                            src="${project.imagen}"
                            alt="${project.titulo}"
                            loading="lazy"
                            draggable="false"
                        >
                    </div>

                    <div class="project-content">
                        <div class="project-identification">
                            <span class="project-number">
                                ${projectNumber}
                            </span>

                            <span class="project-category">
                                ${project.categoria}
                            </span>
                        </div>

                        <h3 class="project-title">
                            ${project.titulo}
                        </h3>

                        <p class="project-summary">
                            ${project.descripcionCorta}
                        </p>

                        <button
                            class="project-link"
                            type="button"
                            data-project-id="${project.id}"
                            aria-label="Ver el caso ${project.titulo}"
                        >
                            Ver caso
                            <span aria-hidden="true">→</span>
                        </button>
                    </div>
                </article>
            `;
            })
            .join("");
    }


    renderProjects();


    /* ==================================================
       NAVEGACIÓN DEL CARRUSEL
       ================================================== */

    const previousButton = document.querySelector(
        "#projects-previous"
    );

    const nextButton = document.querySelector(
        "#projects-next"
    );

    const projectsPagination = document.querySelector(
        "#projects-pagination"
    );

    const projectsViewport = document.querySelector(
        ".projects-viewport"
    );

    let currentProjectPage = 0;
    let visibleProjects = getVisibleProjects();


    /* Cantidad de tarjetas visibles según el breakpoint */

    function getVisibleProjects() {
        if (window.matchMedia("(min-width: 1280px)").matches) {
            return 4;
        }

        if (window.matchMedia("(min-width: 1024px)").matches) {
            return 3;
        }

        if (window.matchMedia("(min-width: 768px)").matches) {
            return 2;
        }

        return 1;
    }


    /* Cantidad total de páginas */

    function getTotalProjectPages() {
        return Math.ceil(
            sortedProjects.length / getVisibleProjects()
        );
    }


    /* Crear los puntos de navegación */

    function createProjectPagination() {
        const totalPages = getTotalProjectPages();

        projectsPagination.innerHTML = Array.from(
            { length: totalPages },
            (_, index) => `
            <button
                class="projects-dot"
                type="button"
                data-project-page="${index}"
                aria-label="Mostrar grupo ${index + 1} de proyectos"
            ></button>
        `
        ).join("");

        projectsPagination
            .querySelectorAll(".projects-dot")
            .forEach((dot) => {
                dot.addEventListener("click", () => {
                    currentProjectPage = Number(
                        dot.dataset.projectPage
                    );

                    updateProjectsCarousel();
                });
            });
    }


    /* Actualizar posición y controles */

    function updateProjectsCarousel() {
        const firstCard = projectsList.querySelector(
            ".project-card"
        );

        if (!firstCard) {
            return;
        }

        const visibleCount = getVisibleProjects();
        const totalPages = getTotalProjectPages();

        currentProjectPage = Math.min(
            currentProjectPage,
            totalPages - 1
        );

        const listStyles = getComputedStyle(projectsList);
        const gap = parseFloat(listStyles.columnGap) || 0;

        const lastPossibleIndex = Math.max(
            sortedProjects.length - visibleCount,
            0
        );

        const firstVisibleIndex = Math.min(
            currentProjectPage * visibleCount,
            lastPossibleIndex
        );

        const displacement =
            firstVisibleIndex *
            (
                firstCard.getBoundingClientRect().width +
                gap
            );

        projectsList.style.transform =
            `translateX(-${displacement}px)`;

        previousButton.disabled =
            currentProjectPage === 0;

        nextButton.disabled =
            currentProjectPage === totalPages - 1;

        projectsPagination
            .querySelectorAll(".projects-dot")
            .forEach((dot, index) => {
                const isActive =
                    index === currentProjectPage;

                dot.classList.toggle(
                    "is-active",
                    isActive
                );

                if (isActive) {
                    dot.setAttribute(
                        "aria-current",
                        "true"
                    );
                } else {
                    dot.removeAttribute(
                        "aria-current"
                    );
                }
            });
    }


    /* Flechas */

    previousButton.addEventListener("click", () => {
        if (currentProjectPage > 0) {
            currentProjectPage--;
            updateProjectsCarousel();
        }
    });

    nextButton.addEventListener("click", () => {
        if (
            currentProjectPage <
            getTotalProjectPages() - 1
        ) {
            currentProjectPage++;
            updateProjectsCarousel();
        }
    });


    /* Recalcular al cambiar el tamaño de pantalla */

    window.addEventListener("resize", () => {
        const newVisibleProjects =
            getVisibleProjects();

        if (newVisibleProjects !== visibleProjects) {
            visibleProjects = newVisibleProjects;
            currentProjectPage = 0;

            createProjectPagination();
        }

        updateProjectsCarousel();
    });


    /* ==================================================
       ARRASTRE CON MOUSE Y GESTO TÁCTIL
       ================================================== */

    let isDraggingProjects = false;
    let dragStartX = 0;
    let dragCurrentX = 0;
    let initialTrackPosition = 0;


    /* Posición horizontal actual de la pista */

    function getTrackPosition() {
        const transform =
            getComputedStyle(projectsList).transform;

        if (transform === "none") {
            return 0;
        }

        return new DOMMatrixReadOnly(transform).m41;
    }


    /* Comenzar el arrastre */

    function startProjectsDrag(event) {
        /*
         * No iniciar el arrastre desde controles
         * interactivos.
         */
        if (event.target.closest("button, a")) {
            return;
        }

        if (
            event.pointerType === "mouse" &&
            event.button !== 0
        ) {
            return;
        }

        isDraggingProjects = true;
        dragStartX = event.clientX;
        dragCurrentX = event.clientX;
        initialTrackPosition = getTrackPosition();

        projectsList.classList.add("is-dragging");

        projectsViewport.setPointerCapture(
            event.pointerId
        );
    }


    /* Mover la pista junto con el puntero */

    function moveProjectsDrag(event) {
        if (!isDraggingProjects) {
            return;
        }

        dragCurrentX = event.clientX;

        const dragDistance =
            dragCurrentX - dragStartX;

        projectsList.style.transform =
            `translateX(${
            initialTrackPosition + dragDistance
        }px)`;
    }


    /* Finalizar el arrastre */

    function finishProjectsDrag(event) {
        if (!isDraggingProjects) {
            return;
        }

        const dragDistance =
            dragCurrentX - dragStartX;

        const dragThreshold = Math.min(
            projectsViewport.clientWidth * 0.15,
            80
        );

        if (
            dragDistance <= -dragThreshold &&
            currentProjectPage <
                getTotalProjectPages() - 1
        ) {
            currentProjectPage++;
        }

        if (
            dragDistance >= dragThreshold &&
            currentProjectPage > 0
        ) {
            currentProjectPage--;
        }

        isDraggingProjects = false;

        projectsList.classList.remove(
            "is-dragging"
        );

        if (
            projectsViewport.hasPointerCapture(
                event.pointerId
            )
        ) {
            projectsViewport.releasePointerCapture(
                event.pointerId
            );
        }

        requestAnimationFrame(
            updateProjectsCarousel
        );
    }


    /* Cancelar y regresar a la página actual */

    function cancelProjectsDrag(event) {
        if (!isDraggingProjects) {
            return;
        }

        isDraggingProjects = false;

        projectsList.classList.remove(
            "is-dragging"
        );

        if (
            projectsViewport.hasPointerCapture(
                event.pointerId
            )
        ) {
            projectsViewport.releasePointerCapture(
                event.pointerId
            );
        }

        requestAnimationFrame(
            updateProjectsCarousel
        );
    }


    /* Eventos del gesto */

    projectsViewport.addEventListener(
        "pointerdown",
        startProjectsDrag
    );

    projectsViewport.addEventListener(
        "pointermove",
        moveProjectsDrag
    );

    projectsViewport.addEventListener(
        "pointerup",
        finishProjectsDrag
    );

    projectsViewport.addEventListener(
        "pointercancel",
        cancelProjectsDrag
    );


    /* Inicializar el carrusel */

    createProjectPagination();
    updateProjectsCarousel();


}
