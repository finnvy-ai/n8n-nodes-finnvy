import shutil
from pathlib import Path

src = Path("nodes/Finnvy")
dst = Path("dist/nodes/Finnvy")
dst.mkdir(parents=True, exist_ok=True)
for ext in ("*.svg", "*.json"):
    for f in src.glob(ext):
        shutil.copy2(f, dst / f.name)
