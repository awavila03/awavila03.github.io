import { atributosImagen, atributosMiniatura, GALERIA } from "./imagenes.js";

function mostrarMiniatura(fila, indice, behavior) {
    const miniatura = fila.children[indice];
    if (!miniatura) return;

    const margen = parseFloat(getComputedStyle(fila).paddingLeft) || 0;
    const izquierda = miniatura.offsetLeft - fila.offsetLeft;
    const derecha = izquierda + miniatura.offsetWidth;
    const visibleIzquierda = fila.scrollLeft + margen;
    const visibleDerecha = fila.scrollLeft + fila.clientWidth - margen;
    if (izquierda < visibleIzquierda || derecha > visibleDerecha) {
        // El destino coincide con un anclaje de scroll-snap.
        const anclajes = [...fila.children].map((boton) =>
            boton.offsetLeft - fila.offsetLeft - margen
        );
        const minimo = derecha - fila.clientWidth + margen;
        const destino = izquierda < visibleIzquierda
            ? izquierda - margen
            : anclajes.find((anclaje) => anclaje >= minimo - 1) ?? fila.scrollWidth;
        fila.scrollTo({ left: Math.max(0, destino), behavior });
    }
}

function crearElemento(etiqueta, clase, texto) {
    const elemento = document.createElement(etiqueta);
    if (clase) elemento.className = clase;
    if (texto !== undefined) elemento.textContent = texto;
    return elemento;
}

export function crearGaleria(seccion) {
    let indice = 0;

    function vaciar() {
        seccion.replaceChildren();
        seccion.hidden = true;
        seccion.style.display = "none";
        indice = 0;
    }

    function mostrar(imagenes, nombreProyecto, abajo = false) {
        vaciar();
        const validas = (imagenes ?? []).filter((imagen) => {
            const valida = imagen && typeof imagen.alt === "string" && imagen.alt.trim() &&
                typeof imagen.base === "string" && Array.isArray(imagen.anchos) && imagen.anchos.length > 0;
            if (!valida) console.warn("Imagen de galería incompleta:", nombreProyecto, imagen);
            return valida;
        });
        if (!validas.length) return;

        const titulo = crearElemento("h3", "project-gallery-title", "Galería del proyecto");
        const figura = crearElemento("figure", "project-gallery-figure");
        const marco = crearElemento("div", "project-gallery-frame");
        const principal = crearElemento("img");
        principal.decoding = "async";
        principal.draggable = false;
        if (abajo) principal.loading = "lazy";
        marco.append(principal);
        const pie = crearElemento("figcaption", "project-gallery-caption");
        const navegacion = crearElemento("div", "project-gallery-nav");
        const fila = crearElemento("div", "project-gallery-row");
        const miniaturas = crearElemento("div", "project-gallery-thumbs");
        const anterior = crearElemento("button", "project-gallery-arrow", "‹");
        const siguiente = crearElemento("button", "project-gallery-arrow", "›");
        anterior.type = siguiente.type = "button";
        anterior.setAttribute("aria-label", "Imagen anterior");
        siguiente.setAttribute("aria-label", "Imagen siguiente");
        const contador = crearElemento("p", "project-gallery-counter");
        const estado = crearElemento("p", "visually-hidden");
        estado.setAttribute("aria-live", "polite");
        estado.setAttribute("aria-atomic", "true");

        function seleccionar(nuevoIndice, anunciar = true, desplazar = true) {
            indice = (nuevoIndice + validas.length) % validas.length;
            const imagen = validas[indice];
            const { src, ...atributos } = atributosImagen(imagen, GALERIA);
            principal.removeAttribute("src");
            Object.assign(principal, atributos);
            principal.alt = imagen.alt;
            principal.style.objectFit = imagen.encuadre === "cover" ? "cover" : "contain";
            principal.src = src;
            pie.textContent = imagen.pie ?? "";
            pie.hidden = !imagen.pie;
            pie.style.display = imagen.pie ? "" : "none";
            [...miniaturas.children].forEach((boton, posicion) => {
                if (posicion === indice) boton.setAttribute("aria-current", "true");
                else boton.removeAttribute("aria-current");
            });
            contador.textContent = `${indice + 1} / ${validas.length}`;
            if (anunciar) estado.textContent = `Imagen ${indice + 1} de ${validas.length}`;
            if (desplazar) {
                const behavior = matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
                mostrarMiniatura(miniaturas, indice, behavior);
            }
        }

        validas.forEach((imagen, posicion) => {
            const boton = crearElemento("button", "project-gallery-thumb");
            boton.type = "button";
            boton.setAttribute("aria-label", `Mostrar imagen ${posicion + 1}: ${imagen.alt}`);
            const miniatura = crearElemento("img");
            const { src, ...atributos } = atributosMiniatura(imagen);
            miniatura.alt = "";
            miniatura.loading = "lazy";
            miniatura.decoding = "async";
            miniatura.draggable = false;
            Object.assign(miniatura, atributos);
            miniatura.src = src;
            boton.append(miniatura);
            boton.addEventListener("click", () => seleccionar(posicion));
            miniaturas.append(boton);
        });
        anterior.addEventListener("click", () => seleccionar(indice - 1));
        siguiente.addEventListener("click", () => seleccionar(indice + 1));
        fila.append(anterior, miniaturas, siguiente);
        navegacion.append(fila, contador);
        navegacion.hidden = validas.length === 1;
        navegacion.style.display = navegacion.hidden ? "none" : "";
        figura.append(marco, navegacion, pie);
        seccion.append(titulo, figura, estado);
        seccion.hidden = false;
        seccion.style.display = "";
        seleccionar(0, false, false);
    }

    return { mostrar, vaciar };
}
