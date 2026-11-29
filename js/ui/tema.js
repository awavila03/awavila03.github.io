// Deben coincidir con la clave y los valores del script inicial en index.html.
const STORAGE_KEY = "geoavila-theme";
const TEMA_CLARO = "light";
const TEMA_OSCURO = "dark";

function leerTemaGuardado() {
    try {
        const tema = localStorage.getItem(STORAGE_KEY);
        return tema === TEMA_CLARO || tema === TEMA_OSCURO ? tema : null;
    } catch {
        return null;
    }
}

function guardarTema(tema) {
    try {
        localStorage.setItem(STORAGE_KEY, tema);
    } catch {
        // El cambio de tema funciona aunque el almacenamiento no esté disponible.
    }
}

export function initTema() {
    /* ==================================================
       CAMBIO DE TEMA
       ================================================== */

    const rootElement = document.documentElement;
    const themeToggle = document.querySelector("#theme-toggle");
    const themeIcon = document.querySelector(".theme-icon");
    const systemTheme = window.matchMedia("(prefers-color-scheme: light)");


    function applyTheme(theme) {
        const isLightTheme = theme === TEMA_CLARO;

        rootElement.classList.toggle("light-theme", isLightTheme);

        themeIcon.textContent = isLightTheme ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            isLightTheme
                ? "Activar tema oscuro"
                : "Activar tema claro"
        );
    }


    /* El script inicial ya aplicó el tema; aquí solo se sincronizan icono y etiqueta. */
    applyTheme(
        rootElement.classList.contains("light-theme") ? TEMA_CLARO : TEMA_OSCURO
    );


    /* Cambiar y guardar el tema */

    themeToggle.addEventListener("click", () => {
        const isLightTheme =
            rootElement.classList.contains("light-theme");

        const newTheme = isLightTheme ? TEMA_OSCURO : TEMA_CLARO;

        applyTheme(newTheme);
        guardarTema(newTheme);
    });

    systemTheme.addEventListener("change", (event) => {
        if (leerTemaGuardado() === null) {
            applyTheme(event.matches ? TEMA_CLARO : TEMA_OSCURO);
        }
    });
}
