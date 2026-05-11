from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
IMG = ROOT / "assets/images"

BACKGROUND_MAX = (1366, 768)
CHARACTER_MAX = (560, 840)
ITEM_MAX = (160, 160)
UI_MAX = (384, 384)


def fit(image: Image.Image, size: tuple[int, int]) -> Image.Image:
    image = image.copy()
    image.thumbnail(size, Image.Resampling.LANCZOS)
    return image


def save_webp(source: Path, max_size: tuple[int, int], quality: int) -> None:
    image = Image.open(source)
    if image.mode not in ("RGB", "RGBA"):
        image = image.convert("RGBA" if "A" in image.getbands() else "RGB")
    image = fit(image, max_size)
    target = source.with_suffix(".webp")
    image.save(target, "WEBP", quality=quality, method=6)
    print(f"Wrote {target.relative_to(ROOT)}")


def main() -> None:
    for source in sorted(IMG.glob("bg_*.png")):
        save_webp(source, BACKGROUND_MAX, 78)

    for source in sorted(IMG.glob("char_*.png")):
        save_webp(source, CHARACTER_MAX, 82)

    for source in sorted(IMG.glob("item_*.png")):
        save_webp(source, ITEM_MAX, 82)

    for source in sorted(IMG.glob("ui_*.png")):
        save_webp(source, UI_MAX, 74)


if __name__ == "__main__":
    main()
