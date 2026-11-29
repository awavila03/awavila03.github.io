export function initTema() {
    /* ==================================================
       CAMBIO DE TEMA
       ================================================== */

    const rootElement = document.documentElement;
    const themeToggle = document.querySelector("#theme-toggle");
    const themeIcon = document.querySelector(".theme-icon");
    const savedTheme = localStorage.getItem("geoavila-theme");


    function applyTheme(theme) {
        const isLightTheme = theme === "light";

        rootElement.classList.toggle("light-theme", isLightTheme);

        themeIcon.textContent = isLightTheme ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            isLightTheme
                ? "Activar tema oscuro"
                : "Activar tema claro"
        );
    }


    /* Aplicar el tema guardado o utilizar oscuro por defecto */

    applyTheme(savedTheme ?? "dark");


    /* Cambiar y guardar el tema */

    themeToggle.addEventListener("click", () => {
        const isLightTheme =
            rootElement.classList.contains("light-theme");

        const newTheme = isLightTheme ? "dark" : "light";

        applyTheme(newTheme);
        localStorage.setItem("geoavila-theme", newTheme);
    });


}
