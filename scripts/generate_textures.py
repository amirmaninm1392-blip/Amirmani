#!/usr/bin/env python3
"""Generate deterministic, reusable high-resolution school environment materials."""
from pathlib import Path
import logging
import numpy as np
from PIL import Image, ImageFilter

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")
OUT = Path("public/textures")
OUT.mkdir(parents=True, exist_ok=True)
SIZE = 3072
rng = np.random.default_rng(20261224)

# Material palettes are authored as reusable game textures, not arbitrary padding.
materials = {
    "plaster": ((184, 181, 169), 24, 0.18),
    "paint_blue": ((64, 91, 112), 20, 0.12),
    "concrete": ((105, 109, 111), 32, 0.24),
    "terrazzo": ((125, 124, 116), 38, 0.30),
    "oak": ((112, 76, 48), 27, 0.20),
    "dark_wood": ((65, 48, 39), 22, 0.16),
    "fabric": ((49, 75, 96), 30, 0.28),
    "carpet": ((104, 91, 74), 34, 0.30),
    "ceiling": ((207, 204, 190), 15, 0.10),
    "tile": ((163, 159, 146), 24, 0.18),
    "metal": ((111, 121, 127), 20, 0.14),
    "chalkboard": ((42, 67, 59), 18, 0.12),
}
yy, xx = np.mgrid[0:SIZE, 0:SIZE]
for name, (base, amplitude, grain) in materials.items():
    # Multi-scale variation gives surfaces visible detail at different distances.
    coarse = rng.normal(0, 1, (384, 384)).astype(np.float32)
    coarse_img = Image.fromarray(np.uint8(np.clip(coarse * 32 + 128, 0, 255))).resize((SIZE, SIZE), Image.Resampling.BICUBIC)
    broad = (np.asarray(coarse_img, dtype=np.float32) - 128) / 32
    fine = rng.normal(0, 1, (SIZE, SIZE)).astype(np.float32)
    if name in ("oak", "dark_wood"):
        grain_lines = np.sin(yy / 15 + np.sin(xx / 130) * 2.2) * 0.7
        variation = broad * 0.55 + fine * grain + grain_lines
    elif name in ("tile", "terrazzo"):
        variation = broad * 0.65 + fine * grain
        variation += ((xx % 512 < 8) | (yy % 512 < 8)) * -1.7
    else:
        variation = broad * 0.7 + fine * grain
    arr = np.empty((SIZE, SIZE, 3), dtype=np.uint8)
    for channel, value in enumerate(base):
        arr[:, :, channel] = np.clip(value + variation * amplitude, 0, 255)
    image = Image.fromarray(arr, "RGB")
    image.save(OUT / f"{name}.jpg", "JPEG", quality=92, optimize=True, progressive=True)
    logging.info("Generated %s (%d x %d)", name, SIZE, SIZE)
logging.info("Generated %d high-resolution environment materials", len(materials))
