export const TARJETA = "(min-width: 1280px) 260px, (min-width: 1024px) 292px, (min-width: 768px) 334px, calc(100vw - 58px)";
export const DIALOGO = "(min-width: 1280px) 552px, (min-width: 1024px) 464px, (min-width: 768px) 620px, calc(100vw - 46px)";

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
