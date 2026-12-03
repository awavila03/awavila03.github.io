import { initProyectos } from "./datos/proyectos.js";
import { initProyectosDestacados } from "./ui/proyectos.js";
import { initDialogoProyecto } from "./ui/dialogo-proyecto.js";
import { initMenu } from "./ui/menu.js";
import { initTema } from "./ui/tema.js";
import { initContacto } from "./ui/contacto.js";
import { initServicios } from "./ui/servicios.js";

const sortedProjects = initProyectos();
initProyectosDestacados(sortedProjects);
initDialogoProyecto(sortedProjects);
initMenu();
initTema();
initServicios();

/* ==================================================
   CURRENT YEAR
   ================================================== */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

initContacto();
