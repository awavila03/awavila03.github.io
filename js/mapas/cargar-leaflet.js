let promesaCss = null;
let promesaJs = null;
let promesaLeaflet = null;

function cargarCss() {
    if (promesaCss) {
        return promesaCss;
    }

    const href = "css/vendor/leaflet.css";
    let link = [...document.querySelectorAll('link[rel="stylesheet"]')]
        .find((element) => element.getAttribute("href") === href);

    if (link?.sheet) {
        promesaCss = Promise.resolve();
        return promesaCss;
    }

    promesaCss = new Promise((resolve, reject) => {
        link ??= document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        link.addEventListener("load", resolve, { once: true });
        link.addEventListener("error", () => {
            link.remove();
            promesaCss = null;
            promesaLeaflet = null;
            reject(new Error("No se pudo cargar el CSS de Leaflet"));
        }, { once: true });

        if (!link.isConnected) {
            document.head.append(link);
        }
    });

    return promesaCss;
}

function cargarJs() {
    if (window.L) {
        return Promise.resolve(window.L);
    }

    if (promesaJs) {
        return promesaJs;
    }

    const src = "js/vendor/leaflet.js";
    let script = [...document.querySelectorAll("script[src]")]
        .find((element) => element.getAttribute("src") === src);

    promesaJs = new Promise((resolve, reject) => {
        script ??= document.createElement("script");
        script.src = src;

        const fallar = () => {
            script.remove();
            promesaJs = null;
            promesaLeaflet = null;
            reject(new Error("No se pudo cargar el JS de Leaflet"));
        };

        script.addEventListener("load", () => {
            if (window.L) {
                resolve(window.L);
            } else {
                fallar();
            }
        }, { once: true });
        script.addEventListener("error", fallar, { once: true });

        if (!script.isConnected) {
            document.head.append(script);
        }
    });

    return promesaJs;
}

export function cargarLeaflet() {
    promesaLeaflet ??= Promise.all([cargarCss(), cargarJs()])
        .then(([, L]) => L);
    return promesaLeaflet;
}
