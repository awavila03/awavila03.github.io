let projectMap = null;
let projectMapRequests = null;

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

export function renderProjectMap(project) {
    const mapSection = document.querySelector(
        ".project-case-map"
    );

    const mapElement = document.querySelector(
        "#project-dialog-map"
    );

    const mapStatus = document.querySelector(
        "#project-map-status"
    );

    if (!mapSection || !mapElement || !mapStatus) {
        return;
    }

    removeProjectMap();
    mapStatus.textContent = "";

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

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const currentMap = L.map(mapElement, {
        maxZoom: 18,
        scrollWheelZoom: false,
        zoomAnimation: !reduceMotion,
        fadeAnimation: !reduceMotion,
        markerZoomAnimation: !reduceMotion
    }).setView(
        project.centro,
        project.zoom ?? 12
    );

    projectMap = currentMap;
    const requests = new AbortController();
    projectMapRequests = requests;

    configureControlledMapZoom(
        currentMap,
        mapElement
    );

    L.tileLayer(
        "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
        {
            maxZoom: 19,
            attribution:
                "&copy; OpenStreetMap contributors"
        }
    ).addTo(currentMap);

    const layers = project.capas ?? [];
    const layerRequests = layers.map(async (layerInfo) => {
        const response = await fetch(
            layerInfo.archivo,
            { signal: requests.signal }
        );

        if (!response.ok) {
            throw new Error(
                `No se pudo cargar ${layerInfo.archivo}`
            );
        }

        return {
            layerInfo,
            data: await response.json()
        };
    });

    if (layerRequests.length) {
        Promise.allSettled(layerRequests)
            .then((results) => {
                if (projectMap !== currentMap || requests.signal.aborted) {
                    return;
                }

                const overlays = {};
                const validLayers = [];
                let failedLayers = 0;

                results.forEach((result) => {
                    if (
                        result.status !== "fulfilled"
                    ) {
                        if (result.reason?.name !== "AbortError") {
                            failedLayers++;
                        }
                        return;
                    }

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
            });
    }

    window.setTimeout(() => {
        if (projectMap === currentMap) {
            currentMap.invalidateSize();
        }
    }, 100);
}


export function removeProjectMap() {
    if (projectMapRequests) {
        projectMapRequests.abort();
        projectMapRequests = null;
    }

    if (projectMap) {
        projectMap.remove();
        projectMap = null;
    }
}
