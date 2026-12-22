"""A rough check for flashing, which can hurt people with photosensitive epilepsy.
  uv run --with numpy python tools/flashes.py out/Montage-v1.mp4
It counts light-to-dark swings at every spot on the screen and finds the worst second. It is a screen, not a medical test."""
import subprocess
import sys
from fractions import Fraction
import numpy as np

W, H = 160, 160
rate = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=r_frame_rate", "-of", "csv=p=0", sys.argv[1]], capture_output=True, text=True, check=True).stdout.strip()
fps = round(Fraction(rate))
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", sys.argv[1], "-vf", f"scale={W}:{H}:flags=area", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
rgb = np.frombuffer(raw, np.uint8).reshape(-1, W * H, 3) / 255
light = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4) @ [0.2126, 0.7152, 0.0722]

# Follow each spot from peak to dip. A swing counts when it is at least 10% of full white and its dark side is under 0.80.
swings = np.zeros(light.shape, bool)
high, low, way = light[0].copy(), light[0].copy(), np.zeros(W * H, int)
for n, now in enumerate(light):
    high, low = np.maximum(high, now), np.minimum(low, now)
    up = (way <= 0) & (now - low >= 0.1) & (low < 0.8)
    down = (way >= 0) & (high - now >= 0.1) & (now < 0.8) & ~up
    swings[n] = up | down
    way = np.where(up, 1, np.where(down, -1, way))
    high, low = np.where(up | down, now, high), np.where(up | down, now, low)

total = np.vstack([np.zeros(W * H, int), np.cumsum(swings, axis=0)])
size = min(fps, len(light))
area = [((total[n + size] - total[n]) >= 7).mean() for n in range(len(light) - size + 1)]  # two swings make a flash, so 7 is more than 3 flashes
worst = int(np.argmax(area))
print(f"Worst second starts at {worst / fps:.1f} s. {area[worst]:.0%} of the picture flashes more than 3 times in it.")
print("LOOK: slow that part down, or bring its light and dark closer together." if area[worst] > 0.07 else "ok   under the 7% we use as our limit. That fits a phone. A big screen is stricter.")
