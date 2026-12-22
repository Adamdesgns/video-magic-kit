"""Find the beat of a song, so the cuts can land on it.
  uv run --python 3.12 --with librosa python tools/beats.py public/song.mp3
Prints the bpm and firstBeat to paste into src/film.json, plus the loudest hits."""
import sys
import librosa
import numpy as np

y, sr = librosa.load(sys.argv[1], sr=22050, mono=True)
hop = 128
onset = librosa.onset.onset_strength(y=y, sr=sr, hop_length=hop)
onset = np.maximum(onset - np.median(onset), 0)
length = len(y) / sr
guess = float(np.atleast_1d(librosa.feature.tempo(onset_envelope=onset, sr=sr, hop_length=hop))[0])
frame_t = librosa.frames_to_time(np.arange(len(onset)), sr=sr, hop_length=hop)


def score(bpm, first):  # how hard the song hits on this steady grid
    return np.interp(np.arange(first, length - 0.05, 60 / bpm), frame_t, onset).mean()


# Try every steady grid near the guess and keep the one the song hits hardest on: rough first, then fine.
best = max(((score(b, f), b, f) for b in np.arange(guess * 0.94, guess * 1.06, 0.1) for f in np.arange(0, 60 / b, 0.01)))
_, b0, f0 = best
best = max(((score(b, f), b, f) for b in np.arange(b0 - 0.12, b0 + 0.12, 0.01) for f in np.arange(max(0, f0 - 0.02), f0 + 0.02, 0.002)))
top, bpm, first = best
beat = 60 / bpm
# The kick drum lives in the low end, so the low end decides which half of the beat is the beat.
low = librosa.onset.onset_strength(S=librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=sr, hop_length=hop, n_fft=2048, n_mels=8, fmax=160)), sr=sr, hop_length=hop)
onset_all, onset = onset, np.maximum(low - np.median(low), 0)
first = max(np.arange(0, beat, 0.002), key=lambda f: score(bpm, f)) - 0.015  # it reads about 15 ms late on a song with a known beat
onset = onset_all
first %= beat
if first > beat - 0.03 or first < 0.03:  # a hair either side of the start means it starts on zero
    first = 0.0
strength = top / (onset.mean() + 1e-9)
print(f'"bpm": {bpm:.2f},\n"firstBeat": {first:.3f},')
print(f"length {length:.2f} s, about {int((length - first) / beat)} beats. The grid lands on hits {strength:.1f} times harder than average.")
if strength < 2:
    print("LOOK: weak match. The song may speed up and slow down, or have no clear drums. Cut it by ear, or pick another.")
# The big moments are the beats where the low end booms and keeps ringing after the kick is gone.
power = np.abs(librosa.stft(y, n_fft=1024, hop_length=hop)) ** 2
boom = power[librosa.fft_frequencies(sr=sr, n_fft=1024) <= 160].sum(axis=0)


def ring(k):
    t = first + k * beat
    return boom[int((t + 0.15) * sr / hop):int((t + 0.45) * sr / hop)].mean()


picked = []
for k in sorted(range(int((length - 0.5 - first) / beat) + 1), key=ring, reverse=True):
    if len(picked) < 6 and all(abs(k - o) >= 4 for o in picked):
        picked.append(k)
print("biggest hits, strongest first:", ", ".join(f"beat {k} ({first + k * beat:.2f} s)" for k in picked))
print("It can hear double or half time. Tap along before you trust it.")
