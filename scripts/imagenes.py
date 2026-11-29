"""Genera variantes WebP de las imágenes del portafolio y un informe.

Requisitos: Python 3 y Pillow con soporte WebP e ImageCms. No usa la red.

Los originales pesados NO se guardan en el repositorio; se conservan en un
respaldo privado que reproduce la misma estructura de carpetas (por ejemplo,
<respaldo>/images/Proyectos/Imagen3.jpg). Las rutas "original" de la tabla
IMAGENES son relativas a esa raíz. Si un original no está en --origen, se
busca en el propio repositorio (es el caso de images/foto-angel.webp).

Uso:
    python3 scripts/imagenes.py --origen <carpeta-del-respaldo> \
        --informe auditoria/informe-imagenes.md [--solo <id> ...]

    --origen   raíz donde están los originales (por defecto, el repositorio).
    --informe  ruta del informe Markdown, relativa al repositorio.
    --solo     genera solo las imágenes con esos identificadores.

Cómo incorporar una imagen nueva:
    1. Guarda el original (sin editar) en el respaldo privado, por ejemplo en
       <respaldo>/images/Proyectos/<archivo>, y añádelo a su SHA256SUMS.
    2. Añade una fila a IMAGENES con:
       - id: nombre de salida; para proyectos, el mismo id de js/datos/proyectos.js.
       - original: ruta relativa dentro del respaldo.
       - tipo y calidad: "foto" 80–85, "foto-texto" 85, "retrato" 85–90,
         "captura" (GIS, geoportales) 90–95 o sin_perdida=True si las líneas
         o textos se degradan.
       - anchos: proyectos [480, 800, 1200]; nunca se amplía el original.
       - salida: images/casos para proyectos.
    3. Ejecuta: python3 scripts/imagenes.py --origen <respaldo> --informe
       auditoria/informe-imagenes.md --solo <id>
    4. Copia en js/datos/proyectos.js el objeto imagen con los anchos y las
       dimensiones REALES de la variante mayor que indica el informe:
       imagen: { base: "images/casos/<id>", anchos: [...], ancho: ..., alto: ... }
    5. Revisa visualmente las variantes antes de publicarlas.

Cada variante se genera directamente desde el original (sin recompresiones
sucesivas), con la orientación EXIF aplicada, color convertido a sRGB si hay
perfil ICC y sin metadatos (EXIF, GPS).
"""

import argparse
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageCms, ImageOps


RAIZ = Path(__file__).resolve().parent.parent

# Correspondencia verificada con los campos imagen de js/datos/proyectos.js.
IMAGENES = [
    {"id": "defensa-rio-rimac", "original": "images/Proyectos/defensa-rimac.JPG", "tipo": "foto", "calidad": 82, "anchos": [480, 800, 1200], "salida": "images/casos", "sin_perdida": False},
    {"id": "drenaje-tumbes", "original": "images/Proyectos/drenaje-tumbes.jpg", "tipo": "captura", "calidad": 92, "anchos": [480, 800, 1200], "salida": "images/casos", "sin_perdida": False},
    {"id": "via-huarmey-salaverry-viru", "original": "images/Proyectos/Imagen3.jpg", "tipo": "foto", "calidad": 82, "anchos": [480, 800, 1200], "salida": "images/casos", "sin_perdida": False},
    {"id": "via-casma", "original": "images/Proyectos/Imagen5.jpg", "tipo": "foto-texto", "calidad": 85, "anchos": [480, 800, 1200], "salida": "images/casos", "sin_perdida": False},
    {"id": "defensa-qda-cansas", "original": "images/Proyectos/Imagen7.jpg", "tipo": "foto-texto", "calidad": 85, "anchos": [480, 800, 1200], "salida": "images/casos", "sin_perdida": False},
    {"id": "defensa-rio-chicama-viru", "original": "images/Proyectos/defensa-chicama-viru.jpg", "tipo": "foto", "calidad": 82, "anchos": [480, 800, 1200], "salida": "images/casos", "sin_perdida": False},
    {"id": "foto-angel", "original": "images/foto-angel.webp", "tipo": "retrato", "calidad": 88, "anchos": [400, 800], "salida": "images", "sin_perdida": False},
]


def convertir_color(imagen):
    """Aplica el perfil ICC de origen y preserva alfa solo cuando existe."""
    perfil = imagen.info.get("icc_profile")
    tiene_alfa = "A" in imagen.getbands() or "transparency" in imagen.info
    alfa = imagen.convert("RGBA").getchannel("A") if tiene_alfa else None
    rgb = imagen.convert("RGB")
    if perfil:
        rgb = ImageCms.profileToProfile(
            rgb,
            ImageCms.ImageCmsProfile(BytesIO(perfil)),
            ImageCms.createProfile("sRGB"),
            outputMode="RGB",
        )
    if alfa is not None:
        rgb.putalpha(alfa)
    return rgb


def buscar_original(origen, relativa):
    """Devuelve la ruta del original: primero en --origen, luego en el repositorio."""
    for raiz in (origen, RAIZ):
        ruta = raiz / relativa
        if ruta.is_file():
            return ruta
    raise FileNotFoundError(f"No se encontró el original {relativa} en --origen ni en el repositorio")


def variantes(configuracion, informe, origen):
    ruta_original = buscar_original(origen, configuracion["original"])
    peso_original = ruta_original.stat().st_size
    with Image.open(ruta_original) as archivo:
        formato = archivo.format
        imagen = convertir_color(ImageOps.exif_transpose(archivo))

    ancho_original, alto_original = imagen.size
    anchos = [ancho for ancho in configuracion["anchos"] if ancho <= ancho_original]
    if ancho_original < max(configuracion["anchos"]) and ancho_original not in anchos:
        anchos.append(ancho_original)

    carpeta = RAIZ / configuracion["salida"]
    carpeta.mkdir(parents=True, exist_ok=True)
    peso_variantes = 0
    for ancho in anchos:
        alto = round(alto_original * ancho / ancho_original)
        variante = imagen.resize((ancho, alto), Image.Resampling.LANCZOS)
        ruta_salida = carpeta / f"{configuracion['id']}-{ancho}.webp"
        variante.save(
            ruta_salida,
            format="WEBP",
            quality=configuracion["calidad"],
            method=6,
            lossless=configuracion["sin_perdida"],
        )
        peso = ruta_salida.stat().st_size
        peso_variantes += peso
        calidad = "sin pérdida" if configuracion["sin_perdida"] else str(configuracion["calidad"])
        informe.append(
            f"| {configuracion['id']} | {configuracion['tipo']} | {formato} | "
            f"{ancho_original}×{alto_original} | {peso_original / 1024:.1f} | "
            f"{ancho}×{alto} | {calidad} | {peso / 1024:.1f} | "
            f"{(1 - peso / peso_original) * 100:.1f} |"
        )
    return peso_original, peso_variantes


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--informe", required=True, type=Path, help="Ruta relativa del informe Markdown")
    parser.add_argument("--origen", type=Path, default=RAIZ, help="Raíz del respaldo con los originales")
    parser.add_argument("--solo", nargs="+", metavar="ID", help="Genera solo estas imágenes")
    argumentos = parser.parse_args()
    origen = argumentos.origen.expanduser().resolve()
    seleccion = [c for c in IMAGENES if not argumentos.solo or c["id"] in argumentos.solo]
    if argumentos.solo and len(seleccion) != len(set(argumentos.solo)):
        parser.error("Algún identificador de --solo no existe en IMAGENES")
    if argumentos.informe.is_absolute() or ".." in argumentos.informe.parts:
        parser.error("La ruta del informe debe ser relativa al repositorio")

    filas = []
    total_original = total_variantes = 0
    for configuracion in seleccion:
        original, optimizado = variantes(configuracion, filas, origen)
        total_original += original
        total_variantes += optimizado

    filas.append(
        f"| **Total** | — | — | — | **{total_original / 1024:.1f}** | "
        f"— | — | **{total_variantes / 1024:.1f}** | "
        f"**{(1 - total_variantes / total_original) * 100:.1f}** |"
    )
    contenido = [
        "# Informe de imágenes",
        "",
        "Pesos en KiB (1024 bytes). La reducción de cada fila compara la variante con su original. "
        "El total suma cada original una sola vez y todas sus variantes.",
        "",
        "| Imagen | Tipo | Formato real | Original (px) | Original (KiB) | Variante (px) | Calidad | Variante (KiB) | Reducción (%) |",
        "|---|---|---|---:|---:|---:|---:|---:|---:|",
        *filas,
        "",
    ]
    ruta_informe = RAIZ / argumentos.informe
    ruta_informe.parent.mkdir(parents=True, exist_ok=True)
    ruta_informe.write_text("\n".join(contenido), encoding="utf-8")
    print(f"Generadas {len(filas) - 1} variantes. Informe: {argumentos.informe}")


if __name__ == "__main__":
    main()
