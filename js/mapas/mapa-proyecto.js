import { cargarLeaflet } from "./cargar-leaflet.js";

let projectMap = null;
let projectMapRequests = null;
let currentProject = null;
let generation = 0;
let loadingTimer = null;
let retryListenerAdded = false;

function cancelLoadingTimer() {
    if (loadingTimer !== null) {
        window.clearTimeout(loadingTimer);
        loadingTimer = null;
    }
}

function cleanMapElement(mapElement) {
    mapElement.replaceChildren();
    mapElement.className = "project-dialog-map";
    delete mapElement._leaflet_id;

    for (const attribute of [...mapElement.attributes]) {
        if (!["id", "class", "role", "aria-label"].includes(attribute.name)) {
            mapElement.removeAttribute(attribute.name);
        }
    }
}

function failMap(mapElement, mapStatus, retryButton, partialMap) {
    cancelLoadingTimer();

    if (projectMapRequests) {
        projectMapRequests.abort();
        projectMapRequests = null;
    }

    try {
        partialMap?.remove();
    } catch {
        // La inicialización pudo fallar antes de completar Leaflet.
    }

    projectMap = null;
    cleanMapElement(mapElement);
    mapStatus.textContent = "No se pudo cargar el mapa. Inténtalo de nuevo.";
    retryButton.hidden = false;
    retryButton.removeAttribute("aria-disabled");
}

/* Configurar Ctrl + scroll para el mapa */

function configureControlledMapZoom(
    map,
    mapElement
) {
    let lastZoomTime = 0;

    const handleControlledZoom = (event) => {
        if (!event.ctrlKey) {
            return;
        }

        event.preventDefault();
        event.stopPropagation();

        const currentTime = performance.now();

        /*
         * Evita que un trackpad o una rueda sensible
         * genere demasiados cambios seguidos.
         */
        if (currentTime - lastZoomTime < 100) {
            return;
        }

        lastZoomTime = currentTime;

        if (event.deltaY === 0) {
            return;
        }

        const zoomDirection =
            event.deltaY < 0 ? 1 : -1;

        const nextZoom = Math.min(
            map.getMaxZoom(),
            Math.max(
                map.getMinZoom(),
                map.getZoom() + zoomDirection
            )
        );

        map.setZoomAround(
            map.mouseEventToContainerPoint(event),
            nextZoom
        );
    };

    mapElement.addEventListener(
        "wheel",
        handleControlledZoom,
        { passive: false }
    );

    mapElement.setAttribute(
        "title",
        "Mantén presionada la tecla Ctrl y usa la rueda para controlar el zoom"
    );

    /*
     * Al destruir el mapa también se elimina
     * el evento del elemento.
     */
    map.once("unload", () => {
        mapElement.removeEventListener(
            "wheel",
            handleControlledZoom
        );
    });
}


/* Construir el mapa del proyecto */

export async function renderProjectMap(project, retry = false) {
    const mapSection = document.querySelector(
        ".project-case-map"
    );

    const mapElement = document.querySelector(
        "#project-dialog-map"
    );

    const mapStatus = document.querySelector(
        "#project-map-status"
    );

    const retryButton = document.querySelector(
        "#project-map-retry"
    );

    if (!mapSection || !mapElement || !mapStatus || !retryButton) {
        return;
    }

    if (!retry) {
        removeProjectMap();
    }

    const turn = ++generation;
    currentProject = project;

    if (!retryListenerAdded) {
        retryButton.addEventListener("click", () => {
            if (retryButton.getAttribute("aria-disabled") === "true" || !currentProject) {
                return;
            }

            retryButton.setAttribute("aria-disabled", "true");
            void renderProjectMap(currentProject, true);
        });
        retryListenerAdded = true;
    }

    cancelLoadingTimer();
    mapStatus.textContent = "";

    if (!retry) {
        retryButton.hidden = true;
        retryButton.removeAttribute("aria-disabled");
    }

    const hasValidCenter =
        Array.isArray(project.centro) &&
        project.centro.length === 2;

    if (!hasValidCenter) {
        mapSection.hidden = true;
        return;
    }

    mapSection.hidden = false;

    mapElement.setAttribute(
        "aria-label",
        `Mapa del proyecto ${project.titulo}`
    );

    mapElement.setAttribute("aria-busy", "true");
    loadingTimer = window.setTimeout(() => {
        if (turn === generation) {
            mapStatus.textContent = "Cargando mapa…";
        }
        loadingTimer = null;
    }, 300);

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let currentMap = null;
    let L;

    try {
        L = await cargarLeaflet();

        if (turn !== generation) {
            return;
        }

        currentMap = L.map(mapElement, {
            maxZoom: 18,
            scrollWheelZoom: false,
            zoomAnimation: !reduceMotion,
            fadeAnimation: !reduceMotion,
            markerZoomAnimation: !reduceMotion
        });

        projectMap = currentMap;
        currentMap.setView(project.centro, project.zoom ?? 12);

        configureControlledMapZoom(currentMap, mapElement);

        L.tileLayer(
            "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
            {
                maxZoom: 19,
                attribution: "&copy; OpenStreetMap contributors"
            }
        ).addTo(currentMap);

        cancelLoadingTimer();
        mapElement.removeAttribute("aria-busy");
        mapStatus.textContent = "";

        if (retry) {
            if (document.activeElement === retryButton) {
                if (!mapElement.hasAttribute("tabindex")) {
                    mapElement.tabIndex = 0;
                }
                mapElement.focus({ preventScroll: true });
            }
            retryButton.hidden = true;
            retryButton.removeAttribute("aria-disabled");
        }
    } catch {
        if (turn === generation) {
            failMap(mapElement, mapStatus, retryButton, currentMap);
        }
        return;
    }

    const requests = new AbortController();
    projectMapRequests = requests;

    const layers = project.capas ?? [];
    const layerRequests = layers.map(async (layerInfo) => {
        const response = await fetch(
            layerInfo.archivo,
            { signal: requests.signal }
        );

        if (turn !== generation) {
            return null;
        }

        if (!response.ok) {
            throw new Error(
                `No se pudo cargar ${layerInfo.archivo}`
            );
        }

        const data = await response.json();

        if (turn !== generation) {
            return null;
        }

        return {
            layerInfo,
            data
        };
    });

    if (layerRequests.length) {
        Promise.allSettled(layerRequests)
            .then((results) => {
                if (turn !== generation || projectMap !== currentMap || requests.signal.aborted) {
                    return;
                }

                try {
                    const overlays = {};
                    const validLayers = [];
                    let failedLayers = 0;

                    results.forEach((result) => {
                        if (
                            result.status !== "fulfilled" ||
                            result.value === null
                        ) {
                            if (result.reason?.name !== "AbortError") {
                                failedLayers++;
                            }
                            return;
                        }

                        try {
                            const {
                                layerInfo,
                                data
                            } = result.value;

                            const geoJsonLayer = L.geoJSON(
                                data,
                                {
                                    style: {
                                        color:
                                            layerInfo.color ??
                                            "#1CB698",
                                        weight: 3,
                                        fillOpacity: 0.25
                                    },

                                    pointToLayer(
                                        feature,
                                        latlng
                                    ) {
                                        return L.circleMarker(
                                            latlng,
                                            {
                                                radius: 6,
                                                color:
                                                    layerInfo.color ??
                                                    "#1CB698",
                                                weight: 2,
                                                fillOpacity: 0.75
                                            }
                                        );
                                    },

                                    onEachFeature(
                                        feature,
                                        layer
                                    ) {
                                        const properties =
                                            feature.properties ?? {};

                                        const popupContent = [];

                                        if (properties.tipo) {
                                            popupContent.push(
                                                `<strong>${properties.tipo}</strong>`
                                            );
                                        }

                                        if (properties.foto) {
                                            popupContent.push(
                                                `<img
                                                    src="${properties.foto}"
                                                    alt=""
                                                    style="
                                                        display: block;
                                                        max-width: 180px;
                                                        margin-top: 0.5rem;
                                                    "
                                                >`
                                            );
                                        }

                                        if (popupContent.length) {
                                            layer.bindPopup(
                                                popupContent.join("")
                                            );
                                        }
                                    }
                                }
                            ).addTo(currentMap);

                            overlays[layerInfo.nombre] =
                                geoJsonLayer;

                            validLayers.push(
                                geoJsonLayer
                            );
                        } catch {
                            failedLayers++;
                        }
                    });

                    if (validLayers.length) {
                        const completeGroup =
                            L.featureGroup(validLayers);

                        currentMap.fitBounds(
                            completeGroup.getBounds(),
                            {
                                padding: [20, 20],
                                animate: !reduceMotion
                            }
                        );
                    }

                    if (failedLayers) {
                        mapStatus.textContent = validLayers.length
                            ? "Algunas capas no pudieron cargarse. Se muestra la información disponible."
                            : "No se pudieron cargar las capas del proyecto. Se muestra solo el mapa base.";
                    }

                    if (
                        Object.keys(overlays).length > 1
                    ) {
                        L.control.layers(
                            null,
                            overlays
                        ).addTo(currentMap);
                    }
                } catch {
                    if (turn === generation) {
                        failMap(mapElement, mapStatus, retryButton, currentMap);
                    }
                }
            });
    }

    window.setTimeout(() => {
        if (turn === generation && projectMap === currentMap) {
            currentMap.invalidateSize();
        }
    }, 100);
}


export function removeProjectMap() {
    ++generation;
    currentProject = null;
    cancelLoadingTimer();

    if (projectMapRequests) {
        projectMapRequests.abort();
        projectMapRequests = null;
    }

    if (projectMap) {
        try {
            projectMap.remove();
        } catch {
            // Un mapa parcialmente inicializado puede no desmontarse bien.
        }
        projectMap = null;
    }

    const mapElement = document.querySelector("#project-dialog-map");
    const mapStatus = document.querySelector("#project-map-status");
    const retryButton = document.querySelector("#project-map-retry");

    if (mapElement) {
        cleanMapElement(mapElement);
    }
    if (mapStatus) {
        mapStatus.textContent = "";
    }
    if (retryButton) {
        retryButton.hidden = true;
        retryButton.removeAttribute("aria-disabled");
    }
}
