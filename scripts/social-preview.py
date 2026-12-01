"""Genera la imagen Open Graph de GEOAVILA a partir del SVG oficial.

Requisitos: Python 3, Pillow y rsvg-convert instalados localmente. No usa la red.

Uso:
    python3 scripts/social-preview.py [--origen RUTA_SVG] [--salida RUTA_JPG]

Las rutas relativas se interpretan desde la raíz del repositorio. Por defecto
usa el logotipo horizontal principal oscuro de los entregables oficiales y
guarda images/social-preview.jpg.
"""

import argparse
from io import BytesIO
from pathlib import Path
import subprocess

from PIL import Image


RAIZ = Path(__file__).resolve().parent.parent
# Repositorio de identidad junto a este (../geoavila-identidad).
SVG_OFICIAL = (RAIZ.parent / "geoavila-identidad" / "06-entregables" / "01-logotipos"
               / "svg" / "geoavila-horizontal-principal-oscura.svg")
ANCHO, ALTO = 1200, 630
ANCHO_LOGO = 560
LIMITE_BYTES = 300_000


def ruta_absoluta(ruta):
    """Resuelve las rutas relativas desde el repositorio."""
    return ruta if ruta.is_absolute() else RAIZ / ruta


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--origen", type=Path, default=SVG_OFICIAL,
                        help="Ruta del SVG oficial de origen")
    parser.add_argument("--salida", type=Path, default=Path("images/social-preview.jpg"),
                        help="Ruta del JPEG de salida")
    argumentos = parser.parse_args()
    origen = ruta_absoluta(argumentos.origen)
    salida = ruta_absoluta(argumentos.salida)

    raster = subprocess.run(
        ["rsvg-convert", "--format", "png", "--width", str(ANCHO_LOGO), str(origen)],
        check=True,
        capture_output=True,
    ).stdout
    with Image.open(BytesIO(raster)) as archivo:
        logo = archivo.convert("RGBA")
    if logo.width != ANCHO_LOGO:
        raise ValueError(f"El logo rasterizado mide {logo.width} px de ancho")

    lienzo = Image.new("RGB", (ANCHO, ALTO), "#121212")
    posicion = ((ANCHO - logo.width) // 2, (ALTO - logo.height) // 2)
    lienzo.paste(logo, posicion, logo)

    salida.parent.mkdir(parents=True, exist_ok=True)
    lienzo.save(salida, format="JPEG", quality=90, optimize=True, progressive=True)
    peso = salida.stat().st_size
    if peso >= LIMITE_BYTES:
        salida.unlink()
        raise ValueError(f"El JPEG supera el límite de 300 KB: {peso} bytes")
    print(f"Generada {salida}: {ANCHO}×{ALTO} px, {peso} bytes; "
          f"logo {logo.width}×{logo.height} px en {posicion}")


if __name__ == "__main__":
    main()
