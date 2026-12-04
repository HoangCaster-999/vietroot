"""Làm nét ảnh món ăn bằng Real-ESRGAN (x4) rồi lưu lại dạng .webp.

Cách dùng (chạy từ thư mục gốc dự án):
    python scripts/upscale-images.py "C:/duong/dan/realesrgan-ncnn-vulkan.exe"
    python scripts/upscale-images.py <exe> nem bunbohue   # chỉ vài ảnh

- Ảnh gốc được sao lưu vào images/_original/ (chỉ lần đầu), và ảnh luôn
  được upscale từ bản gốc đó, nên chạy lại nhiều lần cũng không bị giảm chất lượng.
- Ảnh kết quả rộng tối đa 1600 px, kích thước w/h trong src/data/images.mjs
  được cập nhật tự động.
- Không đụng tới logo, ảnh hero, ảnh đồ uống (pdf-*).
Cần: Pillow (pip install pillow).
"""
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
IMG = ROOT / "images"
BACKUP = IMG / "_original"
REGISTRY = ROOT / "src" / "data" / "images.mjs"
MAX_W = 1600
SKIP = ("pdf-", "logo", "favicon", "lattice", "hero-", "cover-")
# Quadratische Ausschnitte aus der PDF haben links einen orangen Seitenrand-Streifen (~14 px im Original)
TRIM_LEFT = {"bunnem", "bunthitnuong", "chaca", "phoxao", "udonxao", "baoburger", "bolalot", "gaxiensate", "gyoza", "tomchiencom"}


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    exe = Path(sys.argv[1]).resolve()
    if not exe.is_file():
        sys.exit(f"Không thấy {exe}")
    only = set(sys.argv[2:])

    keys = [p.stem for p in sorted(IMG.glob("*.webp")) if not p.stem.startswith(SKIP)]
    if only:
        keys = [k for k in keys if k in only]
    BACKUP.mkdir(exist_ok=True)
    registry = REGISTRY.read_text(encoding="utf-8")

    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        for key in keys:
            src = BACKUP / f"{key}.webp"
            if not src.exists():
                shutil.copy2(IMG / f"{key}.webp", src)
            png_in, png_out = tmp / f"{key}.png", tmp / f"{key}_x4.png"
            Image.open(src).convert("RGB").save(png_in)
            subprocess.run(
                [str(exe), "-i", str(png_in), "-o", str(png_out), "-n", "realesrgan-x4plus"],
                cwd=exe.parent, check=True, capture_output=True,
            )
            im = Image.open(png_out).convert("RGB")
            if key in TRIM_LEFT:
                im = im.crop((60, 0, im.width, im.height))
            if im.width > MAX_W:
                im = im.resize((MAX_W, round(im.height * MAX_W / im.width)), Image.LANCZOS)
            im.save(IMG / f"{key}.webp", "WEBP", quality=82, method=6)

            pat = re.compile(rf"(\b{re.escape(key)}:\s*\{{[^}}]*?\bw:\s*)\d+(,\s*h:\s*)\d+")
            registry, n = pat.subn(rf"\g<1>{im.width}\g<2>{im.height}", registry, count=1)
            print(f"{key:16} -> {im.width}x{im.height}" + ("" if n else "  (không tìm thấy trong images.mjs)"))

    REGISTRY.write_text(registry, encoding="utf-8")
    print("Xong. Chạy: npm run preview")


if __name__ == "__main__":
    main()
