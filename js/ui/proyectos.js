import { atributosImagen, DESTACADO } from "./imagenes.js";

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

export function initProyectosDestacados(sortedProjects) {
    const filtros = document.querySelector("#projects-filters");
    const lista = document.querySelector("#projects-list");
    const miniaturas = document.querySelector("#projects-thumbs");
    const navegacion = document.querySelector(".projects-section .projects-nav");
    const anterior = document.querySelector("#projects-previous");
    const siguiente = document.querySelector("#projects-next");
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
    let seleccionado = 0;

    function mostrar(indice, anunciar = true, desplazar = true) {
        if (proyectosActuales.length === 0) return;

        seleccionado = (indice + proyectosActuales.length) % proyectosActuales.length;
        const proyecto = proyectosActuales[seleccionado];
        const tarjeta = crearElemento("article", "project-card");
        const imagenContenedor = crearElemento("div", "project-image");
        const imagen = crearElemento("img");
        // src va al final: si se asigna antes que srcset y sizes, se descarga la variante de 800 px.
        const { src, ...atributos } = atributosImagen(proyecto.imagen, DESTACADO);
        imagen.alt = proyecto.titulo;
        imagen.loading = "lazy";
        imagen.decoding = "async";
        imagen.draggable = false;
        Object.assign(imagen, atributos);
        imagen.src = src;
        imagenContenedor.append(imagen);

        const contenido = crearElemento("div", "project-content");
        const categoria = crearElemento("span", "project-category", proyecto.categoria);
        const titulo = crearElemento("h3", "project-title");
        const enlace = crearElemento("button", "project-link", proyecto.titulo);
        enlace.type = "button";
        enlace.dataset.projectId = proyecto.id;
        enlace.setAttribute("aria-haspopup", "dialog");
        titulo.append(enlace);
        const resumen = crearElemento("p", "project-summary", proyecto.descripcionCorta);
        const accion = crearElemento("span", "accion-detalle", "Ver detalle");
        accion.setAttribute("aria-hidden", "true");
        contenido.append(categoria, titulo, resumen, accion);
        tarjeta.append(imagenContenedor, contenido);
        lista.replaceChildren(tarjeta);

        [...miniaturas.children].forEach((boton, posicion) => {
            if (posicion === seleccionado) boton.setAttribute("aria-current", "true");
            else boton.removeAttribute("aria-current");
        });

        const miniatura = miniaturas.children[seleccionado];
        if (desplazar && miniatura) {
            const margen = parseFloat(getComputedStyle(miniaturas).paddingLeft) || 0;
            const izquierda = miniatura.offsetLeft - miniaturas.offsetLeft;
            const derecha = izquierda + miniatura.offsetWidth;
            const visibleIzquierda = miniaturas.scrollLeft + margen;
            const visibleDerecha = miniaturas.scrollLeft + miniaturas.clientWidth - margen;
            if (izquierda < visibleIzquierda || derecha > visibleDerecha) {
                // El destino coincide con un anclaje de scroll-snap.
                const anclajes = [...miniaturas.children].map((boton) =>
                    boton.offsetLeft - miniaturas.offsetLeft - margen
                );
                const minimo = derecha - miniaturas.clientWidth + margen;
                const destino = izquierda < visibleIzquierda
                    ? izquierda - margen
                    : anclajes.find((anclaje) => anclaje >= minimo - 1) ?? miniaturas.scrollWidth;
                const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
                miniaturas.scrollTo({ left: Math.max(0, destino), behavior });
            }
        }

        contador.textContent = `${seleccionado + 1} / ${proyectosActuales.length}`;
        if (anunciar) estado.textContent = `Proyecto ${seleccionado + 1} de ${proyectosActuales.length}: ${proyecto.titulo}`;
    }

    function renderizar(proyectos) {
        proyectosActuales = proyectos;
        seleccionado = 0;
        miniaturas.replaceChildren();

        for (const [indice, proyecto] of proyectosActuales.entries()) {
            const boton = crearElemento("button", "projects-thumb");
            boton.type = "button";
            boton.setAttribute("aria-label", `Mostrar ${proyecto.titulo}`);
            const imagen = crearElemento("img");
            const ancho = proyecto.imagen.anchos.includes(480)
                ? 480
                : Math.min(...proyecto.imagen.anchos);
            imagen.src = `${proyecto.imagen.base}-${ancho}.webp`;
            imagen.width = ancho;
            imagen.height = Math.round(proyecto.imagen.alto * ancho / proyecto.imagen.ancho);
            imagen.alt = "";
            imagen.loading = "lazy";
            imagen.decoding = "async";
            imagen.draggable = false;
            const titulo = crearElemento("span", "projects-thumb-title", proyecto.titulo);
            titulo.setAttribute("aria-hidden", "true");
            boton.append(imagen, titulo);
            boton.addEventListener("click", () => mostrar(indice));
            miniaturas.append(boton);
        }

        navegacion.hidden = proyectosActuales.length <= 1;
        miniaturas.scrollLeft = 0;
        if (proyectosActuales.length) mostrar(0, false, false);
        else {
            lista.replaceChildren();
            contador.textContent = "";
        }
    }

    anterior.addEventListener("click", () => mostrar(seleccionado - 1));
    siguiente.addEventListener("click", () => mostrar(seleccionado + 1));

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
