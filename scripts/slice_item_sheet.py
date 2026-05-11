from pathlib import Path

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets/images/source/item_hotspot_sheet_source.png"
OUT_DIR = ROOT / "assets/images"

NAMES = [
    "item_boat.png",
    "item_water_ripple.png",
    "item_fallen_petals.png",
    "item_peach_branch.png",
    "item_cave_light.png",
    "item_bamboo_lamp.png",
    "item_field.png",
    "item_pond.png",
    "item_wine_table.png",
    "item_child_toy.png",
    "item_old_scroll.png",
    "item_timeline_tokens.png",
    "item_stone_gate.png",
    "item_promise_branch.png",
    "item_tree_mark.png",
    "item_old_boat.png",
    "item_lost_mark.png",
    "item_official_case.png",
    "item_unfinished_map.png",
    "item_peach_reflection.png",
]


def chroma_to_alpha(image: Image.Image) -> Image.Image:
    rgba = image.convert("RGBA")
    pixels = rgba.load()
    width, height = rgba.size

    corner_samples = [
        pixels[2, 2],
        pixels[width - 3, 2],
        pixels[2, height - 3],
        pixels[width - 3, height - 3],
    ]
    key = tuple(sum(sample[channel] for sample in corner_samples) // len(corner_samples) for channel in range(3))

    for y in range(height):
        for x in range(width):
            r, g, b, a = pixels[x, y]
            distance = abs(r - key[0]) + abs(g - key[1]) + abs(b - key[2])
            if distance < 80 and g > 145 and g > r * 1.45 and g > b * 1.25:
                pixels[x, y] = (r, g, b, 0)
            elif distance < 180 and g > 120 and g > r * 1.22 and g > b * 1.12:
                alpha = max(0, min(255, int((distance - 80) * 2.55)))
                pixels[x, y] = (r, min(g, max(r, b) + 16), b, min(a, alpha))

    bbox = rgba.getbbox()
    if bbox:
        pad = 18
        left = max(0, bbox[0] - pad)
        top = max(0, bbox[1] - pad)
        right = min(width, bbox[2] + pad)
        bottom = min(height, bbox[3] + pad)
        rgba = rgba.crop((left, top, right, bottom))

    canvas = Image.new("RGBA", (256, 256), (0, 0, 0, 0))
    rgba.thumbnail((220, 220), Image.Resampling.LANCZOS)
    x = (256 - rgba.width) // 2
    y = (256 - rgba.height) // 2
    canvas.alpha_composite(rgba, (x, y))
    return canvas


def main() -> None:
    sheet = Image.open(SOURCE)
    width, height = sheet.size
    cols, rows = 5, 4

    for index, name in enumerate(NAMES):
        col = index % cols
        row = index // cols
        left = round(col * width / cols)
        top = round(row * height / rows)
        right = round((col + 1) * width / cols)
        bottom = round((row + 1) * height / rows)
        crop = sheet.crop((left, top, right, bottom))
        icon = chroma_to_alpha(crop)
        icon.save(OUT_DIR / name, optimize=True)
        print(f"Wrote {OUT_DIR / name}")


if __name__ == "__main__":
    main()
