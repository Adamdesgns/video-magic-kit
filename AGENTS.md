# Instructions for the AI assistant

You're helping someone make a video with the Video Magic kit. They may have never opened a terminal. Do the work yourself and talk to them in plain words.

## Read first

1. `PLAYBOOK.md` Section 1, always. It holds the 12 rules.
2. Then only the section for the stage you're on: 3 brief, 4 facts and screenshots, 5 story, 6 music, 7 plan, 8 build and captions, 10 mix, 11 checks, 12 render, 13 deliver.
3. `libraries/LOOKS.md` when picking a look. Codes like C12, S05, L03 and E10 come from there.
4. The video's own `RESUME.md`, if there is one. It is the truth about that video.

If the playbook and this file name different folders or files, this file wins.

## Rules you can't bend

- Never spend money, post, publish or send anything. Quote the exact price and wait for a yes to that price.
- Only show what's real. No made-up numbers, reviews, users, quotes or screens. Label demo data.
- Before you install anything, say what it is and wait for an OK.
- You can't see motion or hear sound. Say so. Never write that they watched or liked something unless they told you.
- Never overwrite a version. The render script makes `-v2`, `-v3` on its own.
- Ask one question at a time, with your pick first. If they push back, check whether they're right before you defend it.
- Don't add narrators, characters or story they didn't ask for.
- Use music, photos, clips and fonts only when you know the licence. Write each one in `RIGHTS-LEDGER.md`.
- Never put a real person's name, face, email, address or phone number on screen unless the owner says that person agreed.

## Starting a video

1. Make `videos/<name>/` and copy the files from `job-files/` into it.
2. Copy `template/` to `videos/<name>/film/`, without `node_modules` and `out`. Run `npm install` there. Work in the copy, so the template stays clean.
3. Fill in `BRIEF.md` from the real product and their answers. Show the plan with a time estimate. Wait for "go".

## The template

Everything a video says and shows is in one data file. Most videos never need a code change.

| Command (run it in the film folder) | What you get | Edit this |
|---|---|---|
| `npm run montage` | 9:16, 30 fps, hard cuts on the beat, the three caption styles | `src/film.json` |
| `npm run montage:wide` | The same film laid out 16:9 | `src/film.json` |
| `npm run reel` | 15 s, 16:9, 60 fps showreel of numbers | `src/reel.json` |
| `npm run studio` | A live preview in the browser | |
| `node tools/check.mjs out/<file>.mp4` | Frame count, size, colour, black gaps, freezes, loudness, a sheet of frames | |

**A shot in `film.json`:**

```json
{
  "beat": 9,
  "image": "pics/truck.jpg",
  "cutout": "pics/truck-cut.png",
  "look": [0.5, 0.4],
  "zoom": [1.0, 1.08],
  "dim": 0.3,
  "back": { "text": "LOUD", "tone": "accent", "y": 0.26 },
  "caption": { "pos": "low", "rows": [
    { "text": "IT'S NOT", "size": 0.5, "in": "slideL" },
    { "text": "QUIET", "tone": "accent", "in": "slam", "at": 5 }
  ] }
}
```

- `beat`: when the shot cuts in, counted in beats. The film ends at `beats`.
- Picture: `image` (a file in `public/`), or `scene`: `plain`, `rays`, `road`, `ridge`, `ticks`. `"fit": "contain"` shows a whole screenshot without cropping it.
- `cutout`: the subject alone on a see-through background, the same size as `image`. `back` is the word that stands behind it. Check the back word and the caption don't overlap. In 16:9, make the back word smaller with `width` or use a one-row caption.
- `look` is the point to keep in frame. `zoom` is the start and end size. `dim` darkens the picture so words read.
- Caption `pos`: `top`, `mid`, `low`. Keep it off faces.
- Row `in`: `slam`, `slideL`, `slideR`, `drag`, `up`, `cut`. Row `act`: `swing`, `steps`, `hum`, `spin`, `pitch`, `spike`, `stamp`. An act should match what the word means.
- Row `at`: frames after the cut. `size`: 1 is loud, 0.5 is quiet. `tone`: `type`, `accent`, `second`, `ink`.
- Keep `fps` at 30 for the montage. The moves are hand-set for it.
- For the whole film: `bpm` and `firstBeat` (seconds to the song's first beat) come from `tools/beats.py`. `music` is a file in `public/`, or `null` for silent. `fadeOut` is the seconds of fade when the song is longer than the film: 1 if you leave it out, 0 for a hard stop. `theme` holds the four colours.
- Less common: caption `max` is the biggest letter size (330 if you leave it out). Back word `width` is how much of the frame it fills (0.92) and `tall` is how far it stretches (1.4).
- The demo song is 15 s and its hits are fixed at 2.5, 4.5, 6.5, 8.5, 10.5 and 12.5 s. If your film is longer or cuts anywhere else, make a new score with the helper below or use another song. Leave `music.wav` alone, the reel uses it.
- The reel is fixed at 15 s and 120 bpm, cut to `public/music.wav`. To use another song in it you have to replace that file and move the cut times in `src/Reel.tsx`.

**Helpers** (they need [uv](https://docs.astral.sh/uv/), which fetches Python for you):

| Job | Command |
|---|---|
| Find a song's beat | `uv run --python 3.12 --with librosa python tools/beats.py public/song.mp3` |
| Cut out a subject | `uv run --python 3.12 --with "rembg[cpu]" python tools/cutout.py public/pics/a.jpg public/pics/a-cut.png` |
| Measure a new font | `uv run --with pillow python tools/letter-widths.py public/fonts/Font.ttf` |
| Make a score with a hit on every cut (then set `"music": "film-music.wav"`) | `uv run --with numpy python tools/music.py src/film.json public/film-music.wav` |
| Rough check for flashing | `uv run --with numpy python tools/flashes.py out/Montage-v1.mp4` |

The first cut-out downloads its tools and a free model (about 170 MB for the model). Tell them and wait for an OK. After that it runs on their computer and the photo never leaves it. The model's authors haven't said what licence it is under, so say that before a cut-out goes in a paid ad.

**Screenshot a page** (Edge or Chrome, nothing to install. Use full paths, and a new empty folder for the profile):

```
"<path to msedge or chrome>" --headless --disable-gpu --hide-scrollbars --user-data-dir="<full path>/shot-profile" --force-device-scale-factor=2 --window-size=1280,800 --virtual-time-budget=4000 --screenshot="<full path>/film/public/pics/home.png" "https://the-page"
```

In PowerShell, put `&` and a space in front. Open the picture and check the page really loaded. It can take up to a minute. For a page behind a login, ask them for a screenshot.

## Before you show it

1. Run the check script and the flash check, and read what they say.
2. Open the sheet of frames and look at every one. Check spelling, words off the edge, words on faces, and pictures that don't match their caption.
3. Read the captions alone, in order. If they don't make the point, fix the words before the look.
4. Send the mp4. Say what you checked, and that motion and sound need their eyes and ears.
5. Update `RESUME.md`.

## When something breaks

- **PowerShell says running scripts is disabled:** type `npm.cmd` in place of `npm`.
- **Chrome or Edge won't start:** set `BROWSER_PATH` to the browser's full path. On Windows, try PowerShell instead of Git Bash.
- **The render crawls:** check the laptop is plugged in, then close other heavy apps.
- **A word is cut off or too small:** use fewer words. If the font changed, measure it again.
- **The frame count is wrong:** don't ship it. Render again.
