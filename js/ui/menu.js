export function initMenu() {
    /* ==================================================
       MENÚ DE NAVEGACIÓN MÓVIL
       ================================================== */

    const menuToggle = document.querySelector("#menu-toggle");
    const mainNavigation = document.querySelector("#main-navigation");
    const navigationLinks = document.querySelectorAll(".navigation-link");


    function openMenu() {
        mainNavigation.classList.add("is-open");

        menuToggle.setAttribute("aria-expanded", "true");
        menuToggle.setAttribute("aria-label", "Cerrar menú");
    }


    function closeMenu() {
        mainNavigation.classList.remove("is-open");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menú");
    }


    function toggleMenu() {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    }


    /* Abrir y cerrar desde el botón */

    menuToggle.addEventListener("click", toggleMenu);


    /* Cerrar después de seleccionar una sección */

    navigationLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });


    /* Cerrar al hacer clic fuera del encabezado */

    document.addEventListener("click", (event) => {
        const clickedInsideHeader = event.target.closest(".header-container");

        if (!clickedInsideHeader) {
            closeMenu();
        }
    });


    /* Cerrar con la tecla Escape */

    document.addEventListener("keydown", (event) => {
        const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

        if (event.key === "Escape" && isOpen) {
            closeMenu();
            menuToggle.focus();
        }
    });


    /* Cerrar el menú al pasar a escritorio */

    const desktopBreakpoint = window.matchMedia(
        "(min-width: 1024px)"
    );

    desktopBreakpoint.addEventListener("change", (event) => {
        if (event.matches) {
            closeMenu();
        }
    });


}
