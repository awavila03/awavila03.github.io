import { initProyectos } from "./datos/proyectos.js";
import { initCarruselProyectos } from "./ui/proyectos.js";
import { initDialogoProyecto } from "./ui/dialogo-proyecto.js";
import { initMenu } from "./ui/menu.js";
import { initTema } from "./ui/tema.js";
import { initContacto } from "./ui/contacto.js";
import { initServicios } from "./ui/servicios.js";
import { initAvisoAnalitica } from "./ui/aviso-analitica.js";
import { initAnaliticaGa4 } from "./consentimiento/analitica-ga4.js";

const sortedProjects = initProyectos();
initCarruselProyectos(sortedProjects);
initDialogoProyecto(sortedProjects);
initMenu();
initTema();
initServicios();
initAnaliticaGa4();
initAvisoAnalitica();

/* ==================================================
   CURRENT YEAR
   ================================================== */

const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

initContacto();
