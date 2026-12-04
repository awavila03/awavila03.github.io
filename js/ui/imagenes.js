export const TARJETA = "(min-width: 1232px) 361px, (min-width: 1024px) calc((100vw - 150px) / 3), (min-width: 768px) calc((100vw - 104px) / 2), calc(100vw - 58px)";
export const DIALOGO = "(min-width: 1280px) 552px, (min-width: 1024px) 464px, (min-width: 768px) 620px, calc(100vw - 46px)";
export const GALERIA = "(min-width: 768px) min(88svh, 820px, calc(100vw - 128px)), min(72svh, 614px, calc(100vw - 48px))";

export function atributosMiniatura(imagen) {
    const ancho = imagen.anchos.includes(480) ? 480 : Math.min(...imagen.anchos);
    return {
        src: `${imagen.base}-${ancho}.webp`,
        width: ancho,
        height: Math.round(imagen.alto * ancho / imagen.ancho)
    };
}

export function atributosImagen(imagen, sizes) {
    const mayor = imagen.anchos.at(-1);
    const principal = imagen.anchos.includes(800) ? 800 : mayor;

    return {
        src: `${imagen.base}-${principal}.webp`,
        srcset: imagen.anchos
            .map((ancho) => `${imagen.base}-${ancho}.webp ${ancho}w`)
            .join(", "),
        sizes,
        width: imagen.ancho,
        height: imagen.alto
    };
}
