"""Evaluate OCR on ordinary synthetic seat-label signs, entirely offline."""
import json
import shutil
import subprocess
import tempfile
import time
from pathlib import Path
from statistics import median
from PIL import Image, ImageDraw, ImageFont

def main():
    if not shutil.which("tesseract"):
        raise SystemExit("Install Tesseract first.")
    font = ImageFont.load_default(size=32)
    results = []
    with tempfile.TemporaryDirectory() as folder:
        for i in range(1, 61):
            expected = f"ROW {i:02d} SEAT {i % 12 + 1:02d}"
            img = Image.new("RGB", (420, 100), "white")
            ImageDraw.Draw(img).text((20, 25), expected, font=font, fill="black")
            path = Path(folder) / "label.png"
            img.save(path)
            start = time.perf_counter()
            output = subprocess.run(["tesseract", str(path), "stdout", "--psm", "7"], capture_output=True, text=True, check=True, timeout=15)
            elapsed = (time.perf_counter() - start) * 1000
            actual = " ".join(output.stdout.split())
            results.append((actual == expected, elapsed))
    times = sorted(t for _, t in results)
    print(json.dumps({"samples":len(results),"exact_matches":sum(ok for ok,_ in results),"accuracy":sum(ok for ok,_ in results)/len(results),"p50_ms":median(times),"p95_ms":times[56]},indent=2))

if __name__ == "__main__":
    main()
