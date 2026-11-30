/**
 * Configuración de SVGO para images/hero-cartography.svg (curvas de nivel
 * del hero, usadas como máscara CSS).
 *
 * Versión fijada: SVGO 4.1.0. No se instala nada en el repositorio (sin
 * package.json ni node_modules); se ejecuta desde la caché de npm.
 *
 * El original editable de Inkscape NO se guarda en el repositorio: está en el
 * respaldo privado de originales, con la misma estructura de carpetas
 * (<respaldo>/images/hero-cartography.svg) y su suma en SHA256SUMS.
 *
 * Uso, desde la raíz del repositorio:
 *
 *   npm exec --ignore-scripts --package=svgo@4.1.0 -- svgo \
 *     --config scripts/svgo.config.mjs \
 *     -i <respaldo>/images/hero-cartography.svg \
 *     -o images/hero-cartography.svg
 *
 * Qué hace:
 * - Conserva viewBox, width y height (SVGO 4 ya no elimina viewBox en
 *   preset-default y removeDimensions no está activo): la proporción y el
 *   encuadre de mask-size: cover no cambian.
 * - Elimina metadatos del editor (inkscape:*, sodipodi:*), comentarios e ids.
 * - Pasa el atributo style a atributos de presentación para que los estilos
 *   repetidos de los trazados se unifiquen y se eliminen los valores por
 *   defecto.
 * - Redondea las coordenadas a FLOAT_PRECISION decimales (en un lienzo de
 *   2784 px). Se compararon 3, 2 y 1 decimales dibujando el SVG aislado y el
 *   hero con la máscara opaca: 1 decimal deformaba curvas en pantallas
 *   grandes; 2 es indistinguible del original (ver PLAN.md, etapa 3.4).
 * - mergePaths está desactivado: unir los 175 trazados solo ahorraba 0,3 KB
 *   comprimidos y añadía diferencias en los solapamientos de los trazos.
 *   Además, los trazados separados siguen siendo editables.
 */

const FLOAT_PRECISION = 2;

export default {
    multipass: true,
    floatPrecision: FLOAT_PRECISION,
    js2svg: {
        pretty: false,
    },
    plugins: [
        {
            name: "preset-default",
            params: {
                overrides: {
                    mergePaths: false,
                },
            },
        },
        "convertStyleToAttrs",
    ],
};
