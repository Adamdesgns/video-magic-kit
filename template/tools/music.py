# Original 15 s score for the Showreel, synthesized from scratch (no samples, no licence).
# 120 BPM, so a beat is 0.5 s and every scene cut (2.5, 4.5 ... 12.5 s) lands on a beat.
#   uv run --with numpy python tools/music.py
# Or score your own film: its length, its tempo, and a hit on every cut in film.json (leave firstBeat out, or at 0).
#   uv run --with numpy python tools/music.py src/film.json public/film-music.wav
import json, sys, numpy as np, wave

SR, BPM, DUR, OUT = 48000, 120, 15.0, "public/music.wav"
CUTS = [2.5, 4.5, 6.5, 8.5, 10.5, 12.5]
if len(sys.argv) == 3:
    film, OUT = json.load(open(sys.argv[1], encoding="utf-8")), sys.argv[2]
    BPM, DUR = film["bpm"], film["beats"] * 60 / film["bpm"]
    CUTS = [s["beat"] * 60 / BPM for s in film["shots"] if s["beat"] * 60 / BPM >= 0.9]  # a riser needs 0.9 s of room
N = int(SR * DUR)
beat = 60 / BPM
t_all = np.arange(N) / SR
mix = np.zeros((N, 2))
rng = np.random.default_rng(7)

def place(sig, at, gain=1.0, pan=0.0):
    i = int(at * SR)
    if i >= N: return
    s = sig[: N - i] * gain
    mix[i:i + len(s), 0] += s * (1 - max(0, pan))
    mix[i:i + len(s), 1] += s * (1 + min(0, pan))

def env(n, a=0.002, d=0.2):
    t = np.arange(n) / SR
    return np.minimum(t / a, 1) * np.exp(-t / d)

def kick():
    n = int(0.45 * SR); t = np.arange(n) / SR
    f = 42 + 110 * np.exp(-t * 28)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * env(n, 0.001, 0.22) * 1.1

def clap():
    n = int(0.25 * SR); x = rng.standard_normal(n)
    x = np.convolve(x, np.ones(6) / 6, "same") - np.convolve(x, np.ones(40) / 40, "same")
    return x * env(n, 0.001, 0.07) * 0.55

def hat(open_=False):
    n = int((0.18 if open_ else 0.05) * SR); x = rng.standard_normal(n)
    x = x - np.convolve(x, np.ones(8) / 8, "same")
    return x * env(n, 0.0005, 0.06 if open_ else 0.012) * 0.22

def saw(freq, n):
    t = np.arange(n) / SR
    return sum(np.sin(2 * np.pi * freq * k * t) / k for k in range(1, 9))

def bass(freq, length):
    n = int(length * SR)
    return np.tanh(saw(freq, n) * 1.6) * env(n, 0.004, length * 0.7) * 0.28

def pluck(freq, length=0.24):
    n = int(length * SR); t = np.arange(n) / SR
    s = (np.sin(2 * np.pi * freq * t) + 0.5 * np.sin(2 * np.pi * freq * 2.01 * t) + 0.25 * np.sin(2 * np.pi * freq * 3 * t))
    return s * env(n, 0.002, 0.09) * 0.13

def riser(length):
    n = int(length * SR); t = np.arange(n) / SR
    x = rng.standard_normal(n); lp = np.cumsum(x); lp = x - np.convolve(x, np.ones(30) / 30, "same")
    sweep = np.sin(2 * np.pi * np.cumsum(300 + 2600 * (t / length) ** 2) / SR) * 0.25
    return (lp * 0.35 + sweep) * (t / length) ** 2 * 0.35

def impact():
    n = int(1.2 * SR); t = np.arange(n) / SR
    boom = np.sin(2 * np.pi * np.cumsum(30 + 90 * np.exp(-t * 9)) / SR) * env(n, 0.001, 0.5)
    noise = rng.standard_normal(n) * env(n, 0.001, 0.12) * 0.3
    return (boom + noise) * 0.7

note = lambda m: 440 * 2 ** ((m - 69) / 12)
roots = [45, 45, 41, 41, 48, 48, 43, 43]          # A  A  F  F  C  C  G  G (per 2 beats... per bar below)
arp = [0, 7, 12, 15, 12, 7, 3, 7]

bars = int(DUR / (beat * 4)) + 1
for b in range(bars):
    root = roots[b % len(roots)]
    for q in range(4):
        at = (b * 4 + q) * beat
        if at >= DUR - 0.2: continue
        intro = at < 2.0
        place(kick(), at, 0.0 if intro and q % 2 else 1.0)
        if q in (1, 3) and not intro: place(clap(), at, 0.9, 0.1)
        for e in range(2):
            place(hat(open_=(e == 1 and q == 3)), at + e * beat / 2, 0.9 if e else 0.6, -0.3 if e else 0.3)
        if not intro:
            place(bass(note(root - 12 + (7 if q == 3 else 0)), beat * 0.9), at, 1.0)
        for s in range(2):
            m = root + 12 + arp[(q * 2 + s + b) % len(arp)]
            place(pluck(note(m)), at + s * beat / 2, 1.0, 0.5 if s else -0.5)

# Transitions: a riser into each cut and an impact on it (cuts at 2.5, 4.5 ... 12.5 s).
for cut in CUTS:
    place(riser(0.9), cut - 0.9, 0.8)
    place(impact(), cut, 0.55)
place(impact(), DUR - 0.25, 0.9)                          # the end flash

# Sidechain-style pump on everything but the kick, then master.
pump = 1 - 0.35 * np.exp(-((t_all % beat) / 0.09))
mix *= pump[:, None]
mix[-int(0.4 * SR):] *= np.linspace(1, 0, int(0.4 * SR))[:, None]
mix = np.tanh(mix * 1.2)
mix /= np.max(np.abs(mix)) / 0.89

with wave.open(OUT, "wb") as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
print("wrote", OUT, DUR, "s")
