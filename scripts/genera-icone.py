"""Genera le icone del sito dalla fotocamera del logo (TASK-011).

Uso, dalla cartella del progetto:  python scripts/genera-icone.py
Serve Pillow (pip install pillow). Scrive in public/:
  favicon.ico           16, 32 e 48 px, per i browser e le schede
  favicon-192.png       per Android e il manifest, se arriverà
  apple-touch-icon.png  180 px, quando si salva il sito sulla schermata di iPhone e iPad

Perché solo la fotocamera: il nome «Michele De Marco» a 16 px non si legge.
Perché le linee ingrossate: a 16-48 px le linee sottili del logo sparirebbero.
"""
from pathlib import Path
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
LOGO = ROOT / 'src/assets/wetransfer_main-logo-6-copia-png_2026-05-08_1049/Logo/Main Logo (6)nero.png'
OUT = ROOT / 'public'

# Il riquadro della fotocamera nel logo da 1563 px (misurato con getbbox)
CAMERA_BOX = (634, 600, 930, 732)

INK = (0x2B, 0x2A, 0x27)        # --text-primary
PAPER = (0xF4, 0xF5, 0xF0)      # --bg-primary


def camera_mask(thicken: int) -> Image.Image:
    """La fotocamera come maschera (bianco = linea), con le linee ingrossate di `thicken` px."""
    alpha = Image.open(LOGO).convert('RGBA').crop(CAMERA_BOX).getchannel('A')
    if thicken > 1:
        alpha = alpha.filter(ImageFilter.MaxFilter(thicken))
    return alpha


def icon(size: int, thicken: int, margin: float) -> Image.Image:
    """Un'icona quadrata: fondo chiaro, fotocamera antracite al centro."""
    mask = camera_mask(thicken)
    inner = int(size * (1 - 2 * margin))
    w, h = mask.size
    scale = inner / w
    mask = mask.resize((inner, max(1, round(h * scale))), Image.LANCZOS)
    canvas = Image.new('RGB', (size, size), PAPER)
    ink = Image.new('RGB', mask.size, INK)
    # Un po' più in basso del centro: la fotocamera ha la gobba in alto
    top = (size - mask.size[1]) // 2 + size // 40
    canvas.paste(ink, ((size - inner) // 2, top), mask)
    return canvas


def main() -> None:
    # Per le misure piccole le linee si ingrossano di più: 25 px sul logo grande ≈ 2 px a 32 px
    small = {s: icon(s, 25, 0.08) for s in (16, 32, 48)}
    # Si salva dalla più grande: Pillow scrive solo le misure fino a quella di partenza,
    # e con append_images usa le versioni disegnate apposta invece di rimpicciolire la grande
    small[48].save(OUT / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)],
                   append_images=[small[16], small[32]])
    icon(192, 13, 0.16).save(OUT / 'favicon-192.png', optimize=True)
    icon(180, 13, 0.16).save(OUT / 'apple-touch-icon.png', optimize=True)
    print('Icone scritte in', OUT)


if __name__ == '__main__':
    main()
