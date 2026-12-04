import { atributosImagen, TARJETA } from "./imagenes.js";

const FILTROS = [
    ["todos", "Todos"],
    ["interferencias", "Interferencias"],
    ["desarrollo-gis", "Desarrollo GIS"],
    ["desarrollo-web", "Desarrollo web"]
];

function crearElemento(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

export function initCarruselProyectos(sortedProjects) {
    const filtros = document.querySelector("#projects-filters");
    const lista = document.querySelector("#projects-list");
    const viewport = document.querySelector(".projects-section .projects-viewport");
    const navegacion = document.querySelector(".projects-section .projects-nav");
    const anterior = document.querySelector("#projects-previous");
    const siguiente = document.querySelector("#projects-next");
    const paginacion = document.querySelector("#projects-pagination");
    const contador = document.querySelector("#projects-counter");
    const estado = document.querySelector("#projects-status");

    const categorias = new Map();
    const valoresValidos = new Set(FILTROS.slice(1).map(([valor]) => valor));
    for (const proyecto of sortedProjects) {
        const categoria = proyecto.filtro ?? "interferencias";
        categorias.set(proyecto, categoria);
        if (!valoresValidos.has(categoria)) {
            console.warn(`Filtro de proyecto desconocido: ${categoria}`, proyecto.id);
        }
    }

    let proyectosActuales = sortedProjects;
    let pagina = 0;
    let visibles = 1;
    let puntero = null;
    let suprimirClic = false;

    const tarjetasPorPagina = () => window.innerWidth >= 1024 ? 3 : window.innerWidth >= 768 ? 2 : 1;
    const totalPaginas = () => Math.ceil(proyectosActuales.length / visibles);
    const primera = () => Math.min(pagina * visibles, Math.max(proyectosActuales.length - visibles, 0));

    function crearTarjeta(proyecto) {
        const tarjeta = crearElemento("article", "project-card");
        const imagenContenedor = crearElemento("div", "project-image");
        const imagen = crearElemento("img");
        const { src, ...atributos } = atributosImagen(proyecto.imagen, TARJETA);
        imagen.alt = proyecto.titulo;
        imagen.loading = "lazy";
        imagen.decoding = "async";
        imagen.draggable = false;
        Object.assign(imagen, atributos);
        imagen.src = src;
        imagenContenedor.append(imagen);

        const contenido = crearElemento("div", "project-content");
        const categoria = crearElemento("span", "project-category", proyecto.categoria);
        const titulo = crearElemento("h3", "project-title", proyecto.titulo);
        const resumen = crearElemento("p", "project-summary", proyecto.descripcionCorta);
        const accion = crearElemento("button", "project-link accion-detalle", "Ver detalle");
        accion.type = "button";
        accion.dataset.projectId = proyecto.id;
        accion.setAttribute("aria-haspopup", "dialog");
        accion.setAttribute("aria-label", `Ver detalle de ${proyecto.titulo}`);
        contenido.append(categoria, titulo, resumen, accion);
        tarjeta.append(imagenContenedor, contenido);
        return tarjeta;
    }

    function etiquetaPagina(indice, paginas) {
        const inicio = Math.min(indice * visibles, Math.max(proyectosActuales.length - visibles, 0));
        if (visibles === 1) return `Proyecto ${inicio + 1} de ${proyectosActuales.length}: ${proyectosActuales[inicio].titulo}`;
        return `Página ${indice + 1} de ${paginas}, proyectos ${inicio + 1} a ${Math.min(inicio + visibles, proyectosActuales.length)}`;
    }

    function actualizarPaginacion() {
        const paginas = totalPaginas();
        const focoEnFlecha = document.activeElement === anterior || document.activeElement === siguiente
            ? document.activeElement : null;
        if (paginacion.children.length !== paginas) {
            paginacion.replaceChildren();
            for (let indice = 0; indice < paginas; indice++) {
                const punto = crearElemento("button", "projects-dot");
                punto.type = "button";
                punto.setAttribute("aria-label", etiquetaPagina(indice, paginas));
                punto.addEventListener("click", () => irAPagina(indice));
                paginacion.append(punto);
            }
        }
        [...paginacion.children].forEach((punto, indice) => {
            punto.setAttribute("aria-label", etiquetaPagina(indice, paginas));
            if (indice === pagina) punto.setAttribute("aria-current", "true");
            else punto.removeAttribute("aria-current");
        });
        contador.textContent = `${pagina + 1} / ${paginas}`;
        anterior.disabled = pagina === 0;
        siguiente.disabled = pagina >= paginas - 1;
        navegacion.hidden = paginas <= 1;
        if (navegacion.hidden) {
            if (focoEnFlecha) lista.querySelector(".project-card:not([inert]) .project-link")?.focus({ preventScroll: true });
            return;
        }
        paginacion.hidden = false;
        contador.hidden = true;
        const sobra = paginacion.scrollWidth > paginacion.clientWidth;
        paginacion.hidden = sobra;
        contador.hidden = !sobra;
        if (focoEnFlecha?.disabled) {
            const destino = sobra ? (focoEnFlecha === anterior ? siguiente : anterior) : paginacion.children[pagina];
            destino.focus({ preventScroll: true });
        }
    }

    function actualizar({ anunciar = false, conservarFoco = true } = {}) {
        pagina = Math.min(pagina, Math.max(totalPaginas() - 1, 0));
        const inicio = primera();
        const tarjetas = [...lista.children];
        const tarjetaActiva = document.activeElement.closest?.(".project-card");
        // inert primero: una tarjeta que aún es inert no puede recibir el foco.
        tarjetas.forEach((tarjeta, indice) => {
            tarjeta.inert = indice < inicio || indice >= inicio + visibles;
        });
        if (conservarFoco && tarjetaActiva && lista.contains(tarjetaActiva)) {
            const indice = tarjetas.indexOf(tarjetaActiva);
            if (indice < inicio || indice >= inicio + visibles) {
                tarjetas[inicio]?.querySelector(".project-link")?.focus({ preventScroll: true });
            }
        }
        const ancho = tarjetas[0]?.getBoundingClientRect().width || 0;
        const espacio = parseFloat(getComputedStyle(lista).columnGap) || 0;
        lista.style.transform = `translateX(-${inicio * (ancho + espacio)}px)`;
        actualizarPaginacion();
        if (anunciar && tarjetas.length) {
            estado.textContent = visibles === 1
                ? `Proyecto ${inicio + 1} de ${tarjetas.length}: ${proyectosActuales[inicio].titulo}`
                : `Proyectos ${inicio + 1} a ${Math.min(inicio + visibles, tarjetas.length)} de ${tarjetas.length}`;
        }
    }

    function irAPagina(destino) {
        if (destino === pagina) return;
        pagina = destino;
        actualizar({ anunciar: true });
    }

    function renderizar(proyectos) {
        proyectosActuales = proyectos;
        pagina = 0;
        visibles = tarjetasPorPagina();
        lista.replaceChildren(...proyectos.map(crearTarjeta));
        actualizar();
    }

    anterior.addEventListener("click", () => irAPagina(pagina - 1));
    siguiente.addEventListener("click", () => irAPagina(pagina + 1));
    window.addEventListener("resize", () => {
        const inicioAnterior = primera();
        visibles = tarjetasPorPagina();
        pagina = Math.floor(inicioAnterior / visibles);
        lista.classList.add("is-dragging");
        actualizar();
        requestAnimationFrame(() => lista.classList.remove("is-dragging"));
    });

    viewport.addEventListener("pointerdown", (evento) => {
        suprimirClic = false;
        if (evento.button !== 0 || !evento.isPrimary) return;
        puntero = { id: evento.pointerId, x: evento.clientX, y: evento.clientY, inicio: pagina, arrastrando: false, vertical: false };
    });
    viewport.addEventListener("pointermove", (evento) => {
        if (!puntero || evento.pointerId !== puntero.id) return;
        const dx = evento.clientX - puntero.x;
        const dy = evento.clientY - puntero.y;
        if (!puntero.arrastrando && !puntero.vertical && Math.abs(dy) > 8 && Math.abs(dy) >= Math.abs(dx)) {
            puntero.vertical = true;
        }
        if (!puntero.arrastrando && !puntero.vertical && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) {
            puntero.arrastrando = true;
            viewport.setPointerCapture(evento.pointerId);
            lista.classList.add("is-dragging");
        }
        if (!puntero.arrastrando) return;
        const ancho = lista.firstElementChild?.getBoundingClientRect().width || 0;
        const espacio = parseFloat(getComputedStyle(lista).columnGap) || 0;
        const inicio = Math.min(puntero.inicio * visibles, Math.max(proyectosActuales.length - visibles, 0));
        const extremo = (puntero.inicio === 0 && dx > 0) || (puntero.inicio === totalPaginas() - 1 && dx < 0);
        lista.style.transform = `translateX(${(extremo ? dx * .25 : dx) - inicio * (ancho + espacio)}px)`;
    });
    viewport.addEventListener("pointerup", (evento) => {
        if (!puntero || evento.pointerId !== puntero.id) return;
        const dx = evento.clientX - puntero.x;
        const arrastrando = puntero.arrastrando;
        const destino = arrastrando && Math.abs(dx) > 40
            ? Math.max(0, Math.min(totalPaginas() - 1, puntero.inicio + (dx < 0 ? 1 : -1)))
            : pagina;
        puntero = null;
        if (arrastrando) {
            suprimirClic = true;
            if (viewport.hasPointerCapture(evento.pointerId)) viewport.releasePointerCapture(evento.pointerId);
        }
        lista.classList.remove("is-dragging");
        if (destino === pagina) actualizar();
        else irAPagina(destino);
    });
    function cancelar(evento) {
        if (!puntero || evento.pointerId !== puntero.id) return;
        puntero = null;
        suprimirClic = false;
        if (viewport.hasPointerCapture(evento.pointerId)) viewport.releasePointerCapture(evento.pointerId);
        lista.classList.remove("is-dragging");
        actualizar();
    }
    viewport.addEventListener("pointercancel", cancelar);
    // Con el tacto, el navegador captura el puntero en el elemento tocado; al pasar la captura al
    // viewport, ese hijo emite lostpointercapture, que sube hasta aquí y no es una cancelación.
    viewport.addEventListener("lostpointercapture", (evento) => {
        if (evento.target === viewport) cancelar(evento);
    });
    viewport.addEventListener("click", (evento) => {
        if (!suprimirClic) return;
        suprimirClic = false;
        evento.preventDefault();
        evento.stopPropagation();
    }, true);

    const disponibles = FILTROS.slice(1).filter(([valor]) =>
        sortedProjects.some((proyecto) => categorias.get(proyecto) === valor)
    );
    if (disponibles.length > 1) {
        let activo = "todos";
        const botones = [FILTROS[0], ...disponibles].map(([valor, texto]) => {
            const boton = crearElemento("button", "projects-filter", texto);
            boton.type = "button";
            boton.setAttribute("aria-pressed", String(valor === activo));
            boton.addEventListener("click", () => {
                if (activo === valor) return;
                activo = valor;
                for (const otro of filtros.children) {
                    otro.setAttribute("aria-pressed", String(otro === boton));
                }
                const proyectos = valor === "todos"
                    ? sortedProjects
                    : sortedProjects.filter((proyecto) => categorias.get(proyecto) === valor);
                renderizar(proyectos);
                estado.textContent = valor === "todos"
                    ? `${proyectos.length} proyectos`
                    : `${proyectos.length} ${proyectos.length === 1 ? "proyecto" : "proyectos"} de ${texto}`;
            });
            return boton;
        });
        filtros.append(...botones);
        filtros.hidden = false;
    }

    renderizar(sortedProjects);
}
