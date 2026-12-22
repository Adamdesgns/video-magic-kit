# The Launch Video Playbook

**What this is:** the method we use to make launch films, promos and app videos, written so you can make them the same way and keep getting better at it. It comes from three months of real productions: showreels, product films, multi-app launch series, AI-generated story films, music videos cut from archive footage, and music-driven brand loops. Most rules in here exist because something went wrong without them, or because something worked and we wanted to keep it. The rest come from research and platform guides, and we say so.

**Last updated:** December 21, 2026. Tool prices, platform limits and licences change. Every place that matters says when it was checked. Check again before you rely on it.

**How to use it:**
- Read Sections 1-3 before your first film. They are the rules that stop the expensive mistakes.
- Use Sections 3-13 as the order of work for each film.
- Your first film: use the template in `template/` and skip to "Your first film" in the README. You learn more from one finished 15 seconds than from this whole file.
- Section 14 is how you keep improving. It's the part that turns this from our playbook into yours. Start the log files on day one (blank ones are in `job-files/`).
- Make this file your own. When you learn something general, add it. When a rule stops being true for you, change it and write down why.

**If you work with an AI assistant** (Claude, ChatGPT, Grok or another):
- Give it this file at the start of every video job, plus that project's `RESUME.md`.
- It can plan, write, code, render and measure. It cannot see motion or hear sound. You are the only judge of how a film looks and sounds (Rule 7).
- It never posts, publishes, sends or spends. It hands you files and exact prices, and you decide (Rules 1 and 2).
- Notes written for the assistant are marked **For the assistant**.

**Who decides, in order:**
1. Your own words, now.
2. The latest written decision in that project (`RESUME.md`, `BRIEF.md`).
3. This playbook. Section 1's rules sit above item 2, and only you can relax one.
4. Old notes, recipes and research.

A newer note only beats an older rule when both are about the same thing. A past exception is not a standing permission. For what a product actually does, the live product beats any note.

**Words used below:**

| Term | Meaning |
|---|---|
| **Remotion** | Renders React code to video, one frame per frame number |
| **HyperFrames** | Renders HTML plus a paused GSAP timeline to video |
| **Seedance 2.5** | ByteDance's video model. We ran it through **Higgsfield**, a paid service that charges in credits, until November 2026 |
| **Suno** | Song generator |
| **LUFS** | Loudness |
| **dBTP** | Peak level |
| **BPM** | Beats per minute |
| **Bar** | 4 beats, in 4/4 time |
| **Owner** | Whoever the film belongs to and who approves it. If you're making your own films, that's you |

---

## 1. The rules that override everything

| # | Rule | Why |
|---|---|---|
| 1 | **The owner posts, publishes, sends, downloads from their own accounts and approves every spend.** The assistant delivers files. | Nothing goes public, and no money moves, without a person deciding it. |
| 2 | **Every paid job gets a free price check, then the exact price, then a clear yes to THAT price.** Approving a prompt is not approving a spend. A retake is a new job with a new price and a new yes. Before paying for any new tool, check for a free option that does the job. | A job once went out on an argument instead of a yes. A "small jobs don't need asking" rule was tried and revoked. |
| 3 | **Pick your AI video generator on quality, then stay with it.** Never drop to a cheaper model, a shorter shot or a lower resolution to save credits on a final. Never use a generated shot where a real capture is the proof. | The free models we first tested at home could not reach the quality of the paid one. That is one studio's result on one set of hardware, so test your own. Code-built and real-footage films don't need a generator at all. |
| 4 | **Show only what is real.** Every claim traces to the live product, a log or a pricing page. Never fake product proof, a testimonial, a score, a sale, a customer, a user count, revenue or a rival. Label demo data as demo. | A script once promised a button the product didn't have. |
| 5 | **Decide where it runs, the shape, the size and the fps before anything is made.** | One film's shape was decided three shots in, twice. A 16:9 Reel on Facebook made viewers tap several times and turn their phone sideways. |
| 6 | **Never prompt exact words into a video or image model.** All on-screen type, logos, URLs, UI and numbers are built as pixels in code. | Gibberish, every time. |
| 7 | **An AI assistant cannot see motion or hear sound.** A person watches and listens. Every report says so. The assistant never writes that someone watched or liked something unless they said so. | Takes were called good without anyone looking. |
| 8 | **Don't record an approval until the person says they watched it,** on the device it's meant for. An approval covers only the exact version they saw. | A shot was marked approved by someone who had never seen it. |
| 9 | **Put a time estimate in every plan, and never skip checks to hurry.** Estimate the whole job (facts, assets, music, build, render, checks, delivery, a likely revision), not just the render. Say early when it changes. | A rushed render got rejected. Whole builds have run 2x over their estimates. |
| 10 | **Fill gaps inside the brief. Never invent layers nobody asked for** (narrators, characters, story frames). | An invented narrator over a clear brief got thrown out on sight. |
| 11 | **Keep everything.** Every take, prompt, cost and version (`out/v1`, `v2` ...). Download the moment a job finishes. Never overwrite. | Takes were left on a server and lost; prompts and costs went unrecorded. |
| 12 | **Sound must match the picture,** built one layer at a time. | Rain sound under a film with no rain in it ended with all the sound being dropped. |

---

## 2. Pick the film type first

| Type | When | Look | Length, fps, shape | Built with |
|---|---|---|---|---|
| **Showreel** | X posts, articles, build logs, stat reels | Iris cuts on the beat, kinetic type, tile waves, a depth tunnel | 15 s, 60 fps, 1920x1080, 120 BPM | Remotion or HyperFrames |
| **Product film** | Landing-page loop, calm product demo | The product's own design system: its colours, fonts and surfaces only, no glows or particles | 30-60 s, delivered at 60 fps. A 240 fps master blended down to 60 gives real motion blur. | Remotion |
| **Promo from a URL** | "Make a launch video for this site" | Real captured screens plus code motion. Voiceover only if the brief asks. | 30-90 s, 30 fps | HyperFrames |
| **Multi-app series** | One film per app, many apps at once | One or two fixed styles: e.g. gold "luxury" type with big stat numbers, or highlighted words on changing document types | 30 s, 30 fps, 16:9 and 9:16 | Remotion, one data file for every word |
| **Generated film** | People, places and stories a camera can't shoot | Generated shots + type built in code + real captures | Set per film, at the generator's own frame rate (often 24 fps) | Your video generator, then Remotion/ffmpeg assembly |
| **Kinetic trailer** | A launch that needs to hit hard | Stills or footage, hard cuts on the beat, short caption cards that act out their word (Section 8) | 15-45 s, 30 fps, 9:16 | Remotion: `template/`, the Montage |
| **Talking head or podcast cut** | One good moment out of a longer recording | The speaker, trimmed pauses, captions beside the face | 20-60 s at the source's frame rate | ffmpeg plus a word overlay |
| **Tutorial or explainer** | Teaching one thing | The real screen, one idea at a time | As short as it can be and still be clear | Screen capture plus code |
| **Loop or gag** | One joke or one satisfying move | One setup, one payoff. No end card forced onto it | 3-8 s | Any |
| **Real-footage film** | Tributes, music videos | Archive or product footage cut to a song | Whole song, 24 fps, 16:9 | ffmpeg plates + a Remotion word overlay |
| **Music-driven code film** | Brand mood pieces | The product's real assets (e.g. its own shaders) driven by the music | 30 s loops, 60 fps | Remotion + three.js |

**Rules for choosing:**
- **Don't blend the showreel and product-film looks.** They're different jobs. A calm 30 fps product look kills a showreel.
- **Mixed films are fine.** A marketplace teaser can alternate generated people shots with real phone captures and code-built type. Real captures are the proof; generated scenes carry atmosphere, story or metaphor. Never present a generated interface as proof that a feature works.
- **Stay on the engine the film type uses.** Don't switch because another tool is easier this time.

---

## 3. Phase 0: brief and spec (before a single frame exists)

Write the answers into `BRIEF.md` and `DELIVERY-SPEC.md`. Fill small gaps with a stated default. A line still blank means the project isn't ready.

| Decide | Default / rule |
|---|---|
| **Who it's for** | Ask this first. Then check every person, place, truck, desk and tool on screen against that viewer's real world. A shot of the wrong kind of worker loses the right kind of viewer. |
| **The one point** | One sentence. If the captions alone don't say it, the film doesn't have it yet. |
| **Why would they buy?** | They already own something that does this job. Name it (in the brief, never on screen) and write down why they would switch. A list of features isn't a reason. |
| **Where it runs** | X, Reels, TikTok, YouTube, LinkedIn, the website. The answer also decides which music licence works (Section 6). |
| **Shape** | **9:16 vertical master for social and ads**, cropped to 1:1 for feeds. You can crop tall to square, but you can't make square taller. 16:9 for YouTube, the website and archive footage. If 16:9 comes first, keep key content centred so a vertical edit can work, but every shape still gets its own layout and its own phone check. Never letterbox 16:9 into 9:16. |
| **Size** | 1080x1920, 1080x1080, 1920x1080, or 3840x2160 for 4K. Standard sizes only: an odd 704x1248 cost three hours at upload. |
| **Frame rate** | One rate per film; conform everything to it. 24 fps for most generated clips and film footage (24 to 30 judders on camera pushes). 30 fps for code-built films. 60 fps for showreels and music-driven code films. |
| **Length** | Organic social 20-40 s. Launch film 45-90 s. Paid ads 9-35 s (sources disagree). Whole song for music films. Make 30/15/6 s cut-downs only when a planned placement needs them, and put them in the plan with their time. |
| **Audio mode** | Silent first, then music. A voiceover only when the brief asks. |
| **Caption lane** | Where the one caption line sits in each shape (Section 8). |
| **CTA** | One action that is actually available today. |
| **Every word on screen** | List them all now (captions, wordmark, URL, legal line, numbers) with a source for each. One data file per film holds every word and its source. |
| **Every claim** | Check each against the LIVE product today and give it a status (Section 4). If the product is mid-rebuild, the owner's description of the coming version is the spec. |
| **Real footage needed** | List every capture and its exact layout. Capture early, then again right before the final render. Live sites change: one changed twice in an hour. |
| **Cast and looks** | Use the owner's existing reference images and characters; never invent a design they already have. Put heights in numbers. |
| **Music** | Source, licence and a ledger row (Section 6). |
| **Fonts** | Convert brand fonts to TTF at setup (`fontTools`). ffmpeg's `drawtext` can't read woff2. |
| **Time estimate** | Hours, not "quick" (real times in Section 12). |

**Project folder:**

**Using this kit?** Keep it simpler. The files from `job-files/` sit at the top of `videos/<name>/` (one `RIGHTS-LEDGER.md`, there), and films land in `film/out/` as `Montage-v1.mp4`, `-v2`, `-v3`. Put the delivery spec and the storyboard in `BRIEF.md`. The bigger layout below is for long films with generated shots.

```
RESUME.md          <- the ONE source of truth. Anything older gets a SUPERSEDED banner.
BRIEF.md  DELIVERY-SPEC.md  STORYBOARD.md  FINAL-CUT.md  RIGHTS-LEDGER.md
assets/fonts/ttf/
production/  approved-stills/ approved-motion/ takes-pending-review/ rejected-takes/
             alternates/ prompts/ captures/ captions/ assembly/
             audio/ (+ audio-map.json)
out/v1, out/v2 ...  (never overwrite a version)
```

**If more than one person or assistant works on a project:**
- Read `RESUME.md` first.
- If a note says a job is "running", confirm it has ended before touching its files. A second session once overwrote a running checker's rebuild.
- When you hand off, name the files you own.
- A handoff note being written doesn't mean anyone read it. Confirm the other side's reply.

---

## 4. Phase 1: facts, claims and captures

- **Collect the facts before asking the owner anything,** so your questions offer real options. A showreel works from 6-10 true numbers or lines, each with its source.
- **Fact sheet** (in `BRIEF.md`): name, live URL, who it's for, their situation, how they cope today, the outcome, what makes it different, proof, availability, price, what it needs to run, the one action. Price and dates stay off screen until the owner confirms them.
- **Claim status** (one column in the film's data file, next to the source):

| Status | Use it like this |
|---|---|
| Verified now | State it, with a capture |
| Owner describes it | Check it against the live product first. If it isn't live yet, treat it as Coming. Never fake proof of it |
| Coming or being rebuilt | Say it's coming. Ask whether the new UI exists before planning captures |
| Illustrative | Label it (demo data, concept) |
| Unknown or contradicted | Check it, narrow it or drop it. Flag it once, in one line |

- **Receipts stay honest.** A log excerpt shows lines from ONE run, in order. Never stitch two runs into one screen.
- **Speed stays honest.** Cutting waits is fine. The result shown must be what a user really gets. When speed is part of the claim, label it ("sped up 4x").
- **Urgency stays honest.** Earn it with a real launch, offer or availability change. Never invent scarcity or popularity.
- **Privacy.** Keep out of every frame: usernames, file paths with your name in them, tokens, phone numbers, emails, addresses, real people's names and photos, private tasks, other people's posts in a feed. Record on a page of your own content, or blur the strip. Never put your email in a tool's request headers; ours once leaked into a download tool's User-Agent.
- **Labels.** Fictional data says so ("DEMO USES FICTIONAL DATA"). Trading or finance frames say "not financial advice" and imply no profit.
- **Parody.** No rival logo or company name ("a certain AI lab"), and no other company's logo mark.
- **Check the address.** Some sites only work at the `www.` address. A bare domain failing is not "site down".
- **How to capture product screens:**
  - **Headless browser (puppeteer-core + Edge or Chrome):** viewport 1920x1080 at deviceScaleFactor 2. Wait for `document.fonts.ready`, then check the content actually rendered (a fixed wait proves nothing). For phone size, use device emulation at 390x844, 3x.
  - **Screen recording on Windows:** `ffmpeg -f lavfi -i ddagrab=...` works. `gdigrab` by window title gave black frames.
  - **Record big:** 2x pixels; 60 fps if it scrolls; browser zoom 125-150%; notifications off. UI text should end up at least 28 px tall in a 1080p frame.
  - **Never centre-crop a website screenshot to 9:16.** It cut a headline in half. If a whole screenshot doesn't fit, put it on a dark mat (#121212) at 78% width on 16:9 or 92% on 9:16. The mat is for that case only, never a border around every social video.
  - **Use whole screenshots, not crops.**
- **Stills** (storyboards, start frames, character references): use an image model whose terms allow commercial use. End the prompt with "No people. No text, no logos" when that applies.

---

## 5. Phase 2: story, hook and words

**Psychology brief** (a few lines in `BRIEF.md`). It fills gaps in the brief and never adds a layer nobody asked for. Treat it as a working hypothesis, not a proven effect.
- **Chain:** real capability, then what the viewer does differently, then the outcome, the feeling, the visible proof, and one next step.
- **Pick ONE main feeling** and at most two helpers.
- **Write down:** what the viewer believes now; the one belief the film changes; their main objection and the proof that answers it; a realistic scene of them using it.
- **Awareness sets the opening:** unaware gets a situation they recognise; problem-aware gets a better way; solution-aware gets how it works; product-aware gets an objection answered; ready-to-act gets the offer.
- **Share line:** "Someone would send this to ___ and say ___."
- **Guardrails:** no invented fear or humiliation, no fake praise or borrowed fame, no "effortless" while hiding what it needs, no rendered UI posing as proof, no making non-buyers look stupid.

| Feeling | Show |
|---|---|
| Relief | The chore done, and what they no longer juggle |
| Control | Someone reviewing, approving or pressing STOP |
| Competence | A hard task done in steps they can follow |
| Progress | An idea turning into a real result |
| Pride | Work worth showing off |
| Belonging | Real people taking part, with an honest invite |
| Curiosity | A specific question the film answers |
| Delight | A surprising result that still makes sense |
| Time saved | A measured drop in effort, never a guessed speed |
| Opportunity | A real launch, offer or availability change |

**Concepts** (only when the brief leaves the idea open)
- Work up three different concepts: a result shown, a situation they recognise, a founder or customer story.
- Recommend ONE, and give the others one line each.
- Test: if swapping the logo would let it sell any other product, make it more specific.

**The hook (the first 3 seconds)**
- **Default: frame 0 is the hook.** No logo sting, no title card, no "hey" or "in this video". Text on screen at t=0; the first visual change by about 1.5-2 s. Some strong films open on title cards or a slow fade from black, so follow the brief when it says otherwise.
- **Say the promise by 3.0 s.** The hook is done by 6.0 s.
- **Picture, spoken line and on-screen text make the same single point** in the first 2-3 s, because some viewers are muted and some don't read.
- **Hook workbench:** draft about 10 hooks, keep 3 that use different mechanisms (result first, a frustration they recognise, visible contrast, a surprise shown, a specific challenge). Each names the exact shot that pays it off. Pick one.
- **Show the danger in frame one.** The strongest short hooks let the viewer spot trouble before the person on screen does: a tool left on a hood as the truck pulls out, a hose still in the car at the pump. The stakes have to be visible in the first frame. A tidy, safe picture with a clever caption over it is boring. Fake danger is fine as an obvious gag, never as a claimed real event.
- **Hooks that worked for us:**
  - A breaking-news ticker snapping in at 0.03 s, the headline slamming at 0.35/0.58/0.84 s, a record-scratch freeze at 2.4 s.
  - "You built something good." over a warm face, no logo.
  - Line 1 already on screen at frame 0, line 2 on beat 2, the room going dark on bar 3 for the question the film answers.

**Structure**
- **One promise in 15 words or fewer:** "This video shows [who] that [what]."
- **Write shots and script together as cause and effect,** not a list of benefits joined by transitions.
- **Shapes that fit launches:** hook, problem, product, feature scenes of real UI, the big moment on the drop, proof, end card. Or Before, After, Bridge.
- **Other shapes:** Recognition (a moment they know, the friction, the change, the payoff). Builder confession (honest situation, escalation, self-aware humour, real result). Receipts (claim, method, visible result, what it means). Parody (deadpan exaggeration with a payoff tied to the product). Business (the work problem, the workflow shown, the fit, one action).
- **The picture shows what the caption names.** If a caption names a cut, a tool or a screen, that exact thing is on screen. No shot of it? Change the line or use the real app screen. Anyone in the trade spots a wrong tool in half a second and stops believing you.
- **Say the point, then prove it, then say what it is and where to get it.** The end card carries the last two.
- **Feature scenes:** ads and short promos show at most 3 features, each as feature, benefit, outcome. A 30-60 s product film can carry 3-6, each a 2-4 bar scene. A demo follows one workflow end to end, with the "aha" inside 30 s.
- **One CTA per video,** verb + object, after the proof, on the end card.
- **When the owner writes the brief section by section with times,** the brief IS the storyboard. Build inside it.

**Words**
- Write in the owner's voice. Keep a short voice guide (Section 14) and follow it.
- Our house style: short caps punchlines of 6 words or fewer, never more than 7 words on a card. No em-dashes, no semicolons, no three-part slogans, no rhetorical question-and-answer, no clever closer. No hype phrases ("seamless", "unlock the power of") and no engagement bait.
- **Narration is not the default.** Add a voiceover only when the brief asks.
- **Voiceover length:** speech runs 150-160 words a minute; keep 10-20% for pauses. About 120-144 words in 60 s, 60-72 in 30 s, 30-36 in 15 s. Time the real recording and cut words if it runs long. Write it as separate cues, one per reveal.
- Reveal each thing when the voice names it. Never dump everything on screen and freeze.

**Questions before building**
- **For the assistant:** ask one question at a time, with your recommendation first. Write down sensible defaults for small gaps and say which you took. A blank field in a template is not a reason to ask. "Just build it" means skip the questions and list the defaults you took in one line.

---

## 6. Phase 3: music first, then picture

**Pick and map the song early,** because the picture is cut to it. Mix the final sound after the picture is locked (Section 10). Sources are in Section 18.

**Licence and track rules**
- **Every track gets a row in `RIGHTS-LEDGER.md`:** source, licence, allowed use.
- **Check you have the licensed file, not a preview.** We once found a voice-tagged preview, and a 128 kbps file that clipped when decoded.
- **Never reuse a track within a campaign.** One track ended up on three ads.
- **The owner picks by ear.** Put auditions on a numbered page; they answer with a number.
- **If you generate a song with Suno:** write a prompt file (style line, exclusions, structure tags like [Intro] [Build] [Drop] [Breakdown] [Outro], Instrumental on). Cut the picture to the song's REAL beats: Suno ignores the tempo you ask for (120 BPM requested came back 123.05). Check that your plan gives you commercial rights.
- **Never:** CC-BY-NC, "personal use only", or a platform-locked library used off its platform (Section 18).

**Map the song before building anything**
1. Decode to WAV.
2. Run librosa: tempo, beat times, loudness per half-second, low-band (under 150 Hz) and high-band energy, section changes, strong accents.
3. Find the drops (low end jumps), breakdowns (low end falls away), risers (highs climb) and the outro.
4. Fit a straight grid to the kicks and confirm bar 1 from the structure. A first pass once locked onto an off-beat bass, half a beat off. A good fit: 581 kicks matched with 8.3 ms mean error.
5. Take hit times from the loudness step, not an onset picker. The picker once grabbed a tick 0.16 s early.
6. For lyrics, align to the lyric sheet, not a Whisper transcript (Whisper heard "dream" for "try"). Use isolated vocal stems (Demucs `htdemucs_ft`) for timing. A 60 ms miss reads late.
7. Save the map as `production/audio/audio-map.json`. Each event gets its song time, its film time, what it is, how sure you are, and the picture moment meant to land on it. Keep both times current after every trim. A map made only by analysis is marked "inferred, not heard" until someone checks the key hits by ear.

**Edit the music to the film's length**
- Cut on bar lines with 5-50 ms crossfades, and keep the grid unbroken.
- Start where the energy is. Slow intros lose viewers.
- End on the track's real last chord or ring-out, landing on the end card. If you must fade, fade 1-2 s and finish on a bar line.
- When the brief leaves length open, make it a whole number of bars. When the brief fixes it, edit the music to fit. Never stretch or pad the picture to make the bars come out even.

**Sync picture to music**
- **Work out every hit from absolute time:** `frame = round((t0 + n * 60 / BPM) * fps)`, where t0 is the confirmed first downbeat and n the beat number. Never keep adding a rounded frames-per-beat: 123.05 BPM is 14.63 frames a beat at 30 fps, and rounding to 15 drifts 1.5 s over 60 s. When the tempo moves, use measured beat times. Count the track's real meter.
- Cuts and hits land on the beat or 1-2 frames before it, never after.
- Big moments go on downbeats and 4- or 8-bar phrase starts. The hero reveal goes on the drop.
- Only half to two-thirds of montage cuts need to sit on beats.
- Something small moves on every beat (a click, a counter tick, a small push), so no bar sits dead. Proof and words still stay up for their full reading time.
- During proof, simplify the motion and competing sound. Give the payoff a deliberate hold.
- Map story to song: calm intro under the hook; first punchlines where the drums enter; busy feature scenes on the full groove; a stripped-back moment on the breakdown; the reveal on the drop; the end card on the ring-out.
- **Silence is a tool.** Hard-cut the sound where a drop is expected, hold, then hit. Two beats of silence before a final chord works.
- Place sound effects at `cue - measured peak` from the picture's own timing, never by ear. A riser ends ON the cut, then 2-6 frames of near-silence, then the hit.
- For tracks with fixed hits, nudge the type onto the hits and keep an original-timing cut so the owner can choose.

---

## 7. Phase 4: plan, storyboard and approval

**From an idea to a moving rough cut**

This is the order that stops you polishing a film nobody wanted.

1. **Pitch in plain text.** Three short ideas, one recommended. No pictures yet.
2. **Agree the limits.** Length, shape, budget, and two rounds of changes.
3. **Board it.** Approve the storyboard as stills.
4. **Build the hardest shot first.** If that one can't work, you want to know today.
5. **Make the whole film rough.** Every shot, low resolution, real timing, real words, music in. It has to move. Stills in a row hide every timing problem.
6. **Watch it once at full speed with the sound on.** Fix the story and the timing here, while it's cheap.
7. **Then polish, and only then run the long render.**

Judge a look at the film's real length. A two-second sample of a caption style feels great and gets tiring by second twenty.

**The plan and the board**


1. **Present the plan.** Open with "This video tells [audience] that [message]". Then a short table: time, what's on screen, exact words, source (real capture, code or generated), and why. Include the music, the shape and fps, the price of any paid shots, and **the time estimate**. Ask ONE question.
2. **Style frames or a storyboard page.** 4 style frames (opening, one proof scene, the strongest moment, the end card), or a full board for bigger films. A 13-frame HTML storyboard built from real captures works well.
3. **`STORYBOARD.md` carries the detail:** claim ID, music or beat cue, camera move, viewer thought before and after, mechanism, readable hold. Every shot must orient, hook, clarify, prove, lift the payoff or point to the next step. Cut a shot that does none, unless the owner asked for it.
4. **Board checks:** the times add up exactly to the film length. Every shot fits its slot (a letter slam that lands at 1.34 s can't live in a 1.10 s slot). Anything that must stay readable for more than ~1.5 s is type over a clean plate, never under a generated pass. Mark honestly what's missing.
5. **Wait for "go".** Approving the storyboard approves the board, not the finished film.

---

## 8. Phase 5: build (code-built films)

**Engine rules**
- **Every frame is a pure function of time.** No CSS transitions or keyframes, no timers, no `Date.now()`, no `Math.random()` (use a seeded hash), no network, no state carried between frames.
- **Remotion:** pin `remotion` and every `@remotion/*` to one exact version (the template uses 4.0.551 with React 18.3.1). With 4.0.300 and a newer Edge, our render drew frames twice and crashed at "462 of 450". The current version drew 450 of 450. `spring` bounces by default, so set damping on purpose. Never put `will-change` on anything the camera scales; it blurs text.
- **HyperFrames:** `data-start` and a duration on every timed element, plus `class="clip"`; one paused timeline on `window.__timelines`. No `repeat`/`yoyo`; entrances use `fromTo`; never `tl.call()` for state. No CSS transform on a GSAP-animated element. A failed `capture` is a hard stop; use no partial files. Pass the TTS provider and voice explicitly, or the voice is silently ignored.
- **Timing lives in one place.** Every moment is `bar, beat, fraction` from the beat grid; scene code never holds a literal frame number. If a script generates the scene files, edit the script, not its output.
- **Use the real brand assets.** Copy a product's real shaders or components verbatim. Never rebuild a launched product's UI; show the captured real thing.

**Motion recipes that worked**
- **Iris cuts:** a colour circle grows 0 to 160% over 14 frames, starting 12 frames before the beat so the scene swap hides under it. Vary colour and origin per cut.
- **Kinetic type:** letters drop with a masked rise plus a 12° skew, staggered 3 frames. Numbers count up, then squash and stretch. Words blur in from 16 px, rise 36 px and land in 0.3 s on `cubic-bezier(0.22,1,0.36,1)`.
- **Showreel slams** (heavier than the C12 caption below): scale 3.2 to 1.0 over 5 frames with 3 ghost copies; settle 1 to 1.05 to 0.985 to 1 over 12 frames; a decaying shake per hit (6-20 px over 12 frames) and a small flash per hit, inside the flash limit below. The biggest hit goes on the biggest beat.
- **Letter slam on a real scene:** cut the letters out of an approved still, drop each word group in 0.2 s with a fall blur, a small squash and a flash, then cross-fade to the finished still under the last flash. This beat a generated pass of the same idea by a mile.
- **Fly-through loop:** the world flies toward the camera (star dust, warp streaks, gates that leave the frame on each kick); caption letters pour out of the logo and burst apart on the next downbeat.
- **Document page swaps:** every swap is a different kind of document (book, newspaper, magazine, website, code editor, PDF, memo, notebook), with no skin repeating within 3 swaps and one highlight colour throughout.
- **Calm, push, drop:** 3 s calm, 1 s push, a hard cut exactly on 4.0 s into a 4 s over-the-top drop with a punchline; a second, bigger angle at 6.0 s.
- **Music-video cutting:** fast cuts on the struggle (2 beats, never under 1), long holds on the payoffs (4 beats or more). Slow motion at most 0.7x; never speed up real footage. Fill gaps with a shot in the scene's own grey, because pure black looks broken.

**Effect test:** finish the sentence "This movement helps the viewer ___." If the only answer is "stay stimulated", give it a story job or drop it. In a music-led montage, landing the beat counts as a job.

**Motion numbers**
- **Easing:** ease out to enter and ease in to leave; never linear on foreground. No `back.out`, `bounce` or `elastic` in product films. Never scale a foreground element from 0; start at 0.85-0.95 (reveal masks like the iris are different).
- **Durations:** small motion 100-200 ms; entrances 300-600 ms; large moves 500-1000 ms; exits 60-75% of the entrance. Hold 0.7-1.0 s after the last entrance. Stagger 1-3 frames per item. One new element at a time, 0.2-0.3 s apart.
- **Camera:** push-in 3-8% over 3-6 s. Punch-in 115-130% (under 110% reads as a mistake). Speed ramps land at 100% on a beat. One camera move per shot, sprung heavy with no overshoot (stiffness 120, damping 30, mass 1.2).
- **Transitions:** in product films and montages, hard cuts are 90%+ of joins, with at most 2 other styles, each with a meaning (showreel iris cuts are the exception). Social transitions take 0.2-0.4 s; a blur-crossfade 0.6 s. A 10 px blur for text, 18-20 px only for full-frame surfaces. Cut at peak speed, with matched direction on both sides.
- **Motivated transitions:** electrical arcs become interface borders, waveforms become progress lines, one recurring shape links scenes. Keep glitch effects brief, and keep product demos clean.

**Flash safety (WCAG 2.3.1):** no more than 3 flashes in any 1 s.
- **A flash** is a pair of opposite brightness swings, each at least 10% of full white in relative luminance, with the darker state below 0.80. Saturated-red flashes count on their own.
- **Size:** only a tiny flash is exempt, under a quarter of a 10° patch of view: about 21,800 CSS px, roughly 1-2% of a monitor and about 7% of a phone screen. Treat anything bigger as counting.
- **Check the FINAL encode** in rolling 1 s windows, including lattices, textures and camera moves, not just flash layers. A passing count is a screen, not a promise that every viewer is safe.
- A dense lattice zooming with a logo punch once produced 6 flashes in a second at the drop. A full-frame white flash dropped text contrast to 1.29:1; a hard cut to a light frame is better.

**Captions: three styles, and when to use them**

The Caption Lookbook in `libraries/` shows 32. These are the three we keep going back to, and all three are built in `template/src/captions.tsx`.

| Style | What it does | Use it for |
|---|---|---|
| **C12 Slam-in with shake** | The word hits from 185% down to full size in about five frames, and the whole frame jumps. This is how the template is set. The lookbook demo starts bigger, at about 280% | The hook, the product name, a number |
| **C19 Kinetic typography** | Two or three stacked lines in mixed sizes, each arriving its own way | Most of a trailer |
| **C31 Text behind subject** | A huge word sits between the background and a cut-out of the subject | One or two hero shots |

- **Trailers want big.** One to three words a line, up to three lines, one loud line a card, all caps, hard cuts, coming at the viewer. The small caption line further down is for films where the picture carries the story. We put the small line on a trailer once and it was sent straight back.
- **Let the word act.** SPIN spins to a stop. DRAG catches twice on its way in, like something on a winch. DOOR swings on its edge. SPIKE jumps like a needle. If a word has nothing to act out, slam it or slide it. Don't invent a reason.
- **One loud word a card.** The other words are half the size and quieter. If every line moves, nothing does.
- **Captions never cover a face.** On a close shot they go beside it. Over a crowd they go in the bottom band. The centre is only for scenery.
- **When characters are the show, words go behind them,** not in front.
- **For music films, dance on the drums.** Split the voice from the band, then read the low end (the "bom") and the high end (the "ch") separately. Big words swell on the bom and tick on the ch. Quiet lines barely move.
- **Cut-outs:** `template/tools/cutout.py` makes a first pass. Zoom in on hair, hands and thin edges before you trust it. Only the edge the word touches has to be perfect.

**Type and layout**

| Item | Size and rules |
|---|---|
| **Captions in a story film** | ONE small line, never slabs. (Trailers are different: see the three styles above.) 9:16: 56-64 px, weight 650-700. 16:9: 27-58 px in the bottom strip. A fixed band that never covers UI. |
| **Caption height on 9:16** | Rulebooks say keep its bottom edge above y 1248 (65%), sweet spot 55-65% down. Some of our films sit at 69-70% on purpose. Test with a real upload. The template's `low` puts the bottom edge at 74%, which clears the app buttons but sits inside the bottom 35% Meta wants empty. For a paid Meta ad, use `mid`. |
| **Headlines** | 100-160 px at 1080 wide (hooks up to 230 px; stats 230-300 px). At most 6 words and 2 lines. Line-height 1.0-1.15, tracking -1% to -5%. |
| **Floor** | Nothing important under 36-40 px at 1080p. Fewer words beat smaller words. |
| **Fonts** | 2 families and 3 weights at most, with high contrast (900 vs 400). Bold sans by default. Magazine-style serif only when the brief or a reference calls for it. A fit step shrinks any line wider than the frame. |
| **Colour** | One accent colour, reserved. Off-white (#F2F2F2) on near-black (#0A0A0A-#121212), not pure black or white for large fills. Contrast at least 4.5:1, and 7:1 on words in music films, tested on the worst frame. |
| **Readable time** | A card stays up max(1.0 s, 0.3 s per word). Headlines 0.4-0.5 s per word, technical UI longer. The clock starts when the text is fully readable. |
| **Phone test** | Scale the frame to 360 px wide; every key word must still read. |
| **Text safety** | Never covered by a cursor or texture. Never crosses other text in a move. A line never re-centres while it builds. Glow behind type, never through it. A dark shadow over busy backgrounds (`0 0 40px #07070b, 0 0 14px #07070b, 0 6px 0 #07070b`). |

**Safe zones**
- **9:16:** words, faces and logos in the centre square (y 420-1500) so a 1:1 crop survives. About 17% (180 px) clear on the right for the button rail. Nothing important below about y 1594. Meta's ad guide: top 14% and bottom 35% clear. Platform maps disagree by 100+ px, so test one real upload.
- **16:9:** graphics inside 5% of the edges (96 px left and right, 54 px top and bottom). If a vertical edit will follow, put everything essential in the centre third.

**End card**
- **Hold:** at least 3 s for launch films; research says 2-3 s for ads. Ours have held 5-6 s. Follow the brief.
- **Contents:** wordmark, one line, a URL readable on a phone, a status line ("WINDOWS · COMING SOON").
- **Timing:** land the logo on the final chord or hit; lines land a beat apart.
- **Launch-day wording stays editable.** No date, price or "Download now" until confirmed. Build "Coming soon" and "Now open" versions when both will be needed.

---

## 9. Phase 5b: generated shots (only when a shot must be generated)

**Read this first.** We learned most of this section on Seedance 2.5 through Higgsfield, from September to November 2026, and a few of the traps on Wan 2.2, a free model we ran on our own PC. We don't use Seedance any more, so its settings and prices are not a live test. The shot loop, the still checks and the prompt template carry over to most image-to-video tools. Settings, limits and prices don't, so check yours the day you use it. You can make a full film with this kit and never generate a shot.

**Before any credits**
- **Read the live balance.** A balance written in a note is stale.
- **One approved still per shot,** in the delivery shape. Check each still for what motion can't fix: count the cast (at most 3 characters per shot); the still shows the START of the action, never the aftermath; where the subject is going is visible; no words that must survive. **Fix it in the still, not the prompt.**

**The shot loop**
1. Check the model's current limits, because they change.
2. Upload ONE start still as the reference, for look only, and confirm it arrived intact (compare a hash).
3. Write the prompt from the template below.
4. Save the prompt file (`production/prompts/shot-NN-vN.md`) BEFORE submitting.
5. Run the free price check with the real prompt and media.
6. Show the owner the prompt word for word and the exact price. Wait for a yes.
7. Submit ONCE and wait. 2-6 minutes is normal and slow is not failed. Never resubmit; on a timeout, check the same job.
8. Download immediately to `takes-pending-review/`.
9. **Review gate:** probe the real size, length, fps and codec (a take once came back HEVC 10-bit; conform to 8-bit H.264); a 2 fps contact sheet; frame 0 vs the still, and the last frame vs the next shot; count the cast in every frame; face crops; track the subject's position; check the first second; read every word.
10. The owner watches it. Then log the real charge (quotes aren't promises) and file the take under approved, rejected or alternates.

**Settings, every time**
- The mode that uses your reference image (on Higgsfield, "omni reference"; the default is text-only and ignores your still).
- An explicit aspect ratio (never auto), resolution and duration.
- Generated audio OFF (it defaults on).
- High bitrate when it's free.
- One take per job.
- If the service suggests a preset, decline it explicitly on every call, including the price check. Otherwise a preset can swallow the price.

**Prompt template**
1. "One continuous N-second shot, vertical 9:16, real-time, no cuts."
2. The subject, using a fixed cast description, "already X when the shot begins".
3. ONE action with a whole-second milestone ("By 2 seconds ..."), with the end pose held to the end.
4. ONE camera move ("very slow push in").
5. One sentence of ambient motion.
6. A look line ("35mm film look ... same woman as the reference image").
7. "No text, no music, no dialogue."

**Prompt traps**
- Never describe the old failure; it makes it more likely.
- No words with two meanings: "toast" (bread), "tap" (faucet), "can" (drink), "cheers" (speech). Say "stylus", not "pen".
- One number per measurement plus a real-world anchor.
- Describe a facial change as movement, never "laughs", and give it its own close shot.
- Phones always show their plain back.
- "Forward" is vague. Say where the subject goes compared to the camera and to something you can see: "toward the garage door, away from us".
- Show an object before it matters. A key nobody has seen can't open the door.
- Match the action to the still. Don't ask a closed door to close.
- To move an object, show a hand on it in both the start and end stills, keep the move small, and keep the whole object in frame. Otherwise it slides on its own like it's haunted.
- Shots through a windshield may grow wipers even when you say no wipers. Plan to cut before they sweep.

**How clips behave**
- Good in the middle, unreliable at the ends. Generate 6 s for a 4 s slot and use it from 0.5 s in.
- Frame 0 is usually re-composed. "End the shot here" is ignored. Minimum length is 4 s.
- Seedance keeps the widescreen pixel count: a "720p" square comes back 960x960 and a "1080p" square 1440x1440. Conform with `scale=W:H:flags=lanczos,fps=24`.

**Price, as history only.** This is what Seedance cost us on Higgsfield in credits per second in October 2026. It had gone up before. Always approve the live quote for the exact job, never this table.

| | Per second | 4 s | 6 s | 10 s |
|---|---|---|---|---|
| 480p | 3 | 12 | 18 | 30 |
| 720p | 7 | 28 | 42 | 70 |
| 1080p | 16 | 64 | 96 | 160 |

- 480p is only for testing whether a motion idea works. Nothing from it reaches the film.
- The final is generated once, at the delivery resolution.
- A good benchmark: a 30 s marketplace teaser used 6 generated shots, every one accepted on its first take, because each still was fixed before any credits were spent.
- **When a take is wrong:** watch it before writing the next prompt. Change one thing at a time. Every retake is a new paid job. The same defect twice means change the approach (fix the still, split the shot, make it do less), not the wording. Words wrong means it's a type job.

---

## 10. Phase 6: sound mix

**Order**
1. Lock the picture first (silent). Its timing already comes from the song map.
2. Add sound one layer at a time: picture-synced hits first, then the music bed, then ambience last and low, and only if the frames show its source.
3. Keep music, voice and effects as separate stems, so a rejected layer can be pulled without a rebuild.

**Targets**

| What | Level |
|---|---|
| **Integrated loudness** | -14 LUFS ±1 (music-led shorts up to -12; never hotter than -10) |
| **True peak** | -1.0 dBTP, or -1.5 when the platform re-encodes |
| **Delivery audio** | AAC stereo 48 kHz: 192k minimum, 256-320k for music-led films, 384k for YouTube |
| **Voice** | Peaks under -6 dBFS. High-pass at 80-100 Hz. Music 15-20 dB below the voice, ducked 8-12 dB (20 ms attack, 400 ms release). Carve 3-6 dB at 2-5 kHz. No lead vocals under a voiceover. |
| **Sound effects** | 6-12 dB under the voice, short and dry. One per meaningful event, never two identical in a row. |

**Commands**
- **Loudness, two passes:** pass 1 measures with `loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json`. Pass 2 applies pass 1's numbers: `loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=<input_i>:measured_TP=<input_tp>:measured_LRA=<input_lra>:measured_thresh=<input_thresh>:offset=<target_offset>:linear=true:print_format=json`, then `-ar 48000 -c:a aac -b:a 256k`. Pin `-ar 48000`, because loudnorm upsamples to 192 kHz.
- **If pass 2 reports `dynamic`,** find which limit refused the single gain change: the range is wider than the target (raise `LRA` to at least the measured `input_lra`), or the gain would push the peak past `TP` (limit the mix's peaks first). Measure again. If it still says dynamic, change the mix and listen; don't loop.
- **Measure:** `ffmpeg -nostats -i final.mp4 -af ebur128=peak=true -f null -`.
- **Mix:** always `amix ... normalize=0`, because the default silently turns inputs down. With it off the inputs add up and can clip, so leave headroom and check the true peak before loudnorm.
- **Mux the bed without re-encoding the picture:** cut or pad the bed to the film's exact length first (change the WAV, never the picture), then `ffmpeg -i silent.mp4 -i bed.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 256k -ar 48000 -movflags +faststart out.mp4`. Don't rely on `-shortest`; a short bed cuts off the end card. Check that video and audio durations match within one frame.
- **Mono check:** fold to mono; losing more than 3 LU fails.

**Voices:** only real recordings or the owner's own voice, written consent for any other real face or voice, and for AI voices one voice per brand, one line per generation, with every line transcribed back to catch garbled names.

---

## 11. Phase 7: checks before anyone sees it

**Measured checks (run them all):**
- **File:** `ffprobe` for size, fps, duration, codec, `yuv420p`, `tv` range, `bt709` tags and audio present. Then a full decode.
- **Count the frames.** `ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of csv=p=0 final.mp4`. A render once came back with 230 frames for a 226-frame film, no error, and every word after the repeats was late. `template/tools/check.mjs` does this plus size, colour tags, black gaps, freezes, silent spots and loudness, and makes the sheet of frames. It does not check flashes, contrast or privacy. Those and the rest of this list are still on you.
- **Black frames and freezes** (`blackdetect=d=0.2:pix_th=0.10`, `freezedetect=n=0.003:d=1.5`). These only find candidates; sort each into intended (a fade-up, an end-card hold) or a fault.
- **Flash count** per rolling second, on the final encode. `template/tools/flashes.py` gives you a rough count.
- **Contrast** on every word at its worst frame.
- **Sound:** loudness and true peak; no silence where sound is intended; head and tail intact.
- **Loop seam** (for loops): in a moving loop, the jump from the last frame to frame 0 must look like one normal frame step, so the last frame must NOT repeat frame 0.
- **Dark frame:** decode one and confirm the background isn't lifted to grey or crushed. A Remotion render without `--color-space=bt709` uses the BT.601 matrix. A `#0a0a0a` background coming back near `#171717` means limited range was read as full. Probe the file and convert from what it really is.
- **Privacy scan** on the finished frames (Section 4).
- **Stills every 0.5 s** in every shape, tiled into contact sheets, plus frames pulled around every cut from the FINISHED file. Contact-sheet timestamps can run ~0.6 s early, so pin cuts from real frame grabs.
- **Package check:** reopen the editable source and confirm its assets, fonts, timing map and version match the file being delivered.
- **Cold-viewer check:** someone who never saw the post caption can name the product, the benefit and the next action. One of our films failed this: it read as the maker selling their own apps instead of the platform it was for.
- **Independent review** in a fresh context: a reviewer plus a skeptic who tries to refute each finding. Check brief compliance, phone readability, beat sync from the grid numbers, truth of every claim and safe zones. On one music video, skeptics caught five real errors (a landing cut away before touchdown, events out of order). If one person runs both passes, call them self-checks, not independent review.
- **Four passes by a person:** full speed, muted, audio only, phone size.

**Then report plainly:** what was checked, what passed, what didn't, and that motion and sound are unverified until a person watches and listens.

---

## 12. Phase 8: render, and how long things take

- **Draw pictures, then join them.** Render a numbered PNG sequence, count it, then encode with ffmpeg. That's what `template/tools/render.mjs` does. It's a little slower than going straight to mp4 and you always know every frame is there.
- **The direct Remotion render,** for quick looks:
  ```
  npx remotion render src/index.ts <Comp> out/v1/<name>.mp4 --codec=h264 --crf=14 --pixel-format=yuv420p --color-space=bt709 --timeout=120000 --audio-codec=aac --audio-bitrate=320k --log=error
  ```
  Three.js scenes need `--gl=angle`. On Windows, if headless Chrome fails to launch from one shell, try PowerShell and pass `--browser-executable` pointing at Edge.
- **Long or heavy renders hang on a font `delayRender`.** Embed fonts as base64 (or load no web font), bundle once, and render 150-200 frame chunks with 3 retries, two or three at a time. One long render left 243 browser pages open and slowed to 0.2 frames a second. Join only matching chunks with `-c copy -bsf:v h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1`.
- **Footage-heavy films:** let Remotion render ONLY the words, as a ProRes 4444 alpha overlay (about 7 min), then join plates, overlay and song in ffmpeg (about 3 min). Full Remotion with video ran at 1.4 frames per second (about 50 min).
- **HyperFrames:** `npx hyperframes lint`, `check`, `snapshot --at <times>`, then `render --quality high`. Render only after the preview is approved.
- **Colour tags:** ffmpeg has dropped BT.709 tags on us twice. Set them inside the filter graph with `setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv`, then probe. These only LABEL the video; they don't fix pixels made with the wrong matrix or range. Wrong pixels need a real conversion (`scale=in_range=...:in_color_matrix=...:out_range=tv:out_color_matrix=bt709`).
- **Before blaming a slow render:** check the laptop's charge (at 6% battery the GPU throttled about 20x). Windows holds background jobs to about 1 core, so set your own render process to High priority. Don't run audio analysis beside a render.

**Real times (use them in your estimates):**

| Job | Time |
|---|---|
| 900-frame 1080p Remotion render | 65-75 s (concurrency 6) |
| 30 s music-driven three.js loop | about 8 min |
| HyperFrames 15 s render | about 3.5 min |
| 44 s film, both shapes, chunked | about 9 min |
| Product-film 240 fps master | about 10 min per 50 s |
| An independent review pass | 30-60 min |
| A footage scout, plan and verify pass | about 1 h, plus about 1 h to build |
| Whole builds | A 15 s showreel about 45 min. A polish pass 94 min against a 40 min estimate. A 3-minute music video 2 h 07 min against 1-1.5 h. |

Render speed is not the finish time. If time is short, offer the faster route up front, or send a first look clearly labelled "not checked yet". Never skip checks quietly.

---

## 13. Phase 9: show, deliver, record

**Showing work**
- Send the actual mp4, one file per message, to the device the owner will judge it on (usually a phone). A private review page that keeps the same link across versions helps.
- **Phone copy:** Full HD at `-crf 20 -maxrate 3.5M -bufsize 7M` with `+faststart`. A 30 s cut comes out at 6-13 MB. Many chat apps cap files around 25-30 MB, and some play video silently in the preview, so caption it "download first".
- Say which shots are generated and which are real captures, so a jump doesn't read as a missing shot.
- Nothing is approved until the owner says they watched it.

**Delivering finals**
- `<App> - <Style> - <16x9|9x16>.mp4` in a finals folder, plus `CREDITS.txt` (music, footage, tools).
- Keep the editable source and the rights ledger with the project, so the exact file that was approved can be rebuilt.
- Export each platform's file fresh from the master. Burn captions in, and export an SRT when the platform takes one.

**Platform specs** (checked September-October 2026; re-check the one you're publishing to):

| Platform | Spec |
|---|---|
| **Vertical master** | 1080x1920, H.264 High, yuv420p, MP4 + faststart |
| **16:9** | 8 Mbps or more at 1080p; 35-45 Mbps at 4K |
| **YouTube Shorts / Instagram Reels** | 3:00 or less. Facebook has treated every video as a Reel since June 2025 |
| **X** | 30 or 60 fps, at least 5,000 kbps. Non-Premium accounts play 720p, Premium 1080p. Editing a live X article takes it offline until you publish it again, so check the preview first |
| **LinkedIn** | MP4, 10 min / 5 GB or less |
| **TikTok business accounts** | Can't use TikTok's general music library for commercial posts. Use its Commercial Music Library, or a track whose licence covers commercial use on TikTok |
| **App store previews** | Apple: 15-30 s of in-app footage, no hands, no prices. Google Play: real app within 10 s |

- Realistic generated people or scenes need the platform's AI label.

**Recording what happened** (this feeds Section 14)
- **States in `RESUME.md`:** planned, assets ready, rough cut, checked, delivered, watched, approved. "Posted" is its own line, written only when it was posted. An approval belongs to the exact version that was watched; storyboard approval is not film approval.
- **A paused project names** the next exact step, the missing input, any running job ID, and which files are done.
- **Revision log** (in `RESUME.md`): version, the feedback word for word, the problem seen, the exact change, the checked result, the state.
- **The verdict goes in the project files the day it's given.** We once found nine finished pieces with no recorded verdict, and every lesson in them was lost.

---

## 14. How to get better every film

This is the part that makes the playbook yours. Our rules came from writing down every failure and every verdict as they happened, then turning the general ones into rules. Do the same and in a month your playbook will fit your taste better than ours does.

**Keep five files from day one:**

| File | What goes in it | When |
|---|---|---|
| `RESUME.md` (one per project) | State, decisions, revision log, verdicts word for word | Every session that changes the project |
| `FAILURE-LOG.md` | Every failed take, wasted spend, wrong assumption or near miss: what happened, the cost, the cause, the rule that prevents it. Number them (F-001, F-002 ...) | The day it happens |
| `TASTE.md` | What the owner loved and hated, in their own words, with the film and date | Every time they react to a cut |
| `VOICE.md` | How the owner writes: words they use, words they never use, punctuation, swearing level, examples | Start it from 5-10 of their real posts |
| `RESULTS.md` | For each posted film: goal, one hypothesis, one metric, and what actually happened | Before posting, then after enough views |

**Before each shot:** what should the viewer understand or feel, and what real thing earns it?
**Before each cut:** what changes, and why does it deserve attention?
**Before delivery:** did the opening keep its promise, and could a stranger name the product and the next step?

**After every film (10 minutes):**
1. What did the owner say when they watched it? Copy it into `RESUME.md` and `TASTE.md`.
2. What went wrong or cost more than planned? One row each in `FAILURE-LOG.md`.
3. How long did it really take against the estimate? Update the times in Section 12.
4. Which lessons are general, not just about this film? Add each one here, in the right section, with the failure number as its "why".

**Turning lessons into rules:**
- One failure is a note. The same failure twice is a rule in Section 1 or the right phase.
- A rule needs a "why" from a real event, or it gets argued away later.
- When a rule changes, search every copy of it (this file, templates, project notes, assistant instructions). A revoked rule once survived in five places.
- Mark anything you're unsure about as **(contested)** and list it in Section 17 until you decide.
- Never turn a one-off exception into a standing permission.

**Learning from results** (once the films are posting):
- Write the goal, one hypothesis and one metric before posting.
- Keep these apart: views, watch time and retention, completion, shares, clicks, signups, purchases. Views are not customers.
- A hook test changes the hook only. Body, offer and link stay the same.
- Different reach on two posts is not proof the edit made the difference. Judge after enough views, not after a set number of hours, and never call a winner from a tiny sample.

| Seen | Ask about |
|---|---|
| Early drop | The hook, the first frame, the wrong audience |
| Drop during proof | Small UI, too much to read, a missing cause and effect |
| Strong watch, weak action | The offer, trust, the CTA |
| Clicks but no signups | The landing page, the price, sign-up friction |
| Views but no relevant replies | A joke not tied to the product, or the wrong audience |

- Keep taste, audience numbers, hypotheses and measured results in separate places. Taste is what the owner likes; results are what the audience did. Both matter and they're not the same thing.

**Once a month:** reread `TASTE.md` and `FAILURE-LOG.md` end to end, and promote anything that keeps showing up into this playbook.

---

## 15. Working with an AI assistant

**For the assistant:**
- **Propose, then build.** Describe the plan with the time estimate and get an OK. Then lead every message with the step, not a lecture.
- **One question at a time,** with your recommendation first. No option menus. When the owner has to click something, name the exact button and where it is.
- **When the owner pushes back,** check whether they're right on the facts before anything else.
- **Scale the work to the request.** Extra openings, cut-downs, poster options or post copy only when asked.
- **What each request means:**

| They say | You deliver |
|---|---|
| "Give me the prompt" | The prompt only. No render, no spend |
| "Develop the concept" | Brief, ONE recommended concept, timed script, time estimate |
| "Build it" / "do it" | A playable file. Give the time estimate first, and still stop at every gate (storyboard approval, preview). Paid jobs still need the price and a yes |
| "Review this" | Time-stamped notes ranked by impact, saying which you saw in frames and which need a person's eyes and ears |
| "Improve this version" | Keep the approved parts, make the change as a new version, re-check the changed beats and their neighbours |
| A file with no instruction | Ask what to do with it, and stop |

**What Adam likes** (one person's taste, not audience numbers. Use it as a starting point, then replace it with your own `TASTE.md`):
- Bold, type-led, hard-cut montages: plain bold sans, centred, a few words per card, one accent colour, a quiet end card after the loud part.
- Music with a real build and a decisive final beat; cuts on the beat; the hit on the reveal.
- Full-bleed native shape; believable light and motion; real product proof.
- Commanding copy, deadpan humour.
- Captions that act out their word.
- One cut Adam approved, as an energy benchmark: 21 shots in 30 s, median shot about 1.2 s, about 25 loud seconds then a quiet end card, at -13.5 LUFS.

**What Adam sends back:**
- A small fading subtitle line on a trailer.
- A film with no clear point. "What's the point of the video?" is the worst note you can get.
- Weak or reused music; generated music nobody asked for.
- Text drawn by a video model; unnatural AI motion.
- Brand colour flooding a scene; borders around social videos.
- Big caption slabs; stock-looking scenery as the body of a film.
- Invented layers; unsupported claims; long answers to short questions.

---

## 16. Tool and machine gotchas

| Thing | What happens | Do this |
|---|---|---|
| Video generator audio | Often defaults ON | Always turn it off |
| Failed or refused generation jobs | May leave no trace in the job list | Write down the exact error that minute |
| Paid reframe and upscale tools | Returned a smaller size than asked, and charged differently from the quote. Some have no price check | Probe every output; ask before using one for delivery |
| HyperFrames `capture` | Failed with EBUSY on a temp `chrome_debug.log` | Capture with puppeteer-core instead |
| HyperFrames Studio safe box | 10% broadcast inset, wrong for vertical social | Use the 9:16 safe zones in Section 8 |
| Straight-to-mp4 renders | Can repeat frames with no error | Render pictures, count them, then encode |
| Remotion stills | Re-bundle on every call; console logs don't show | Batch stills; print measurements into the frame, then remove them before the final |
| `interpolateColors` | Can't read `color-mix()` | Hex tokens for anything that animates |
| ffmpeg `drawtext` | Can't read woff2 | TTF via fontTools |
| `.mkv` intermediates | Millisecond timestamps put captions one frame late | `settb=1/<fps>,setpts=N` before overlaying, but only when every clip is already at the film's constant fps. On other media it changes the timing, so conform with `fps=` first |
| Feathered masks | Left 0.4 opacity at the box edge | The mask must reach zero before its edge |
| Scaled previews | Make quality look better or worse than it is | Judge crops at 1:1 |
| Shell heredocs on Windows | Mangle backslashes in paths | Write scripts to files |
| Wikimedia downloads | Rate-limit fast downloaders (429 for 600 s) | One file at a time; `yt-dlp` for video |
| Downloaded folders | Can contain files that run when Python starts there | Run Python isolated (`python -I`), never from inside a download |
| ffmpeg's built-in Whisper | `C:` in a filter-string path breaks the option parser | Write the model path without the drive letter and run from that drive |

---

## 17. Known disagreements (decide these for your studio)

Our own films and the research rulebooks disagree on these. Pick an answer, write it in this playbook, and note why.

1. **Default shape for X:** 9:16 everywhere, or 16:9 for X, YouTube and the website.
2. **Caption height on 9:16:** 55-65% down (rulebooks) or about 70% (some of our films).
3. **Frame-0 hook vs a short fade-in or title card.**
4. **End-card hold:** 2-3 s (ad research) or 3-6 s (our launch films).
5. **Code-generated synth scores:** keep or drop. The template ships with one so it plays out of the box. Swap it for a real song as soon as you can.
6. **Upscaling generated video for delivery:** allowed, or generate at delivery resolution only.
7. **Loudness and safe-zone numbers:** these are tuned defaults until your own results say otherwise.

---

## 18. Where media and tools come from

**Before you reach for any of these:**
- **Look for a free option that does the job before paying for anything new.**
- **Stock footage is not the body of a film.** Stock-looking scenery as the main picture reads cheap. Real product captures come first; stock only fills a gap the brief leaves, and never stands in for a shot the plan says must be generated.
- **"Tested"** means we used it. **"Read"** means its licence page was read on that date. Licences change, so re-read the page before a paid ad or client job.
- **Ledger:** every file you use gets a row in `RIGHTS-LEDGER.md` with its source link and licence. Save the licence page, or a screenshot of it, next to the file.

**Paid tools we have used** (none of them are needed to use this kit)

| What | Use it for | Notes |
|---|---|---|
| **Epidemic Sound** (Business plan) | Film-grade music and sound effects. We had it from October to December 2026 and don't now | When we had it, the plan covered client work, digital ads, apps, streaming and events, and content published while subscribed stayed cleared. Read the current terms. Previews are low quality and only for timing; download the full file while signed in. |
| **Seedance 2.5 on Higgsfield** | AI-generated moving shots. We used it until November 2026 | Paid per job in credits (Section 9). |
| **Suno** (paid plan) | Custom songs, when you want one | Check that your plan includes commercial rights. |
| **An image model with commercial terms** | Stills: storyboards, start frames, character references | Any model whose terms allow commercial use of the output. |

**Free stock footage and photos**

| Source | Licence in short | Watch-outs | Status |
|---|---|---|---|
| [Pexels](https://www.pexels.com/license/) | Free, commercial and ads OK, no credit | Don't show identifiable people in a bad light or imply they endorse anything. No reselling unchanged files. Free API for scripted search. | Read Sep 2026 |
| [Pixabay](https://pixabay.com/service/license-summary/) | Free, commercial OK, no credit, can be changed | No commercial use of shots showing a recognisable brand or logo. No reselling raw files. | Read Sep 2026 |
| [Coverr](https://coverr.co/license) | Free, commercial OK, no credit | No reselling, no AI training. Trademarks and landmarks in shot are your problem. | Read Sep 2026 |
| [Mixkit](https://mixkit.co/license/) video | Items marked "Free": commercial OK, no credit | Use only items marked Free. "Restricted" items are non-commercial. | Read Sep 2026 |
| [NASA media](https://www.nasa.gov/nasa-brand-center/images-and-media/) | Generally usable | No NASA logos, no implied endorsement. Identifiable people need permission for commercial use. | Read Sep 2026 |
| [Prelinger Archives](https://archive.org/details/prelinger) | NOT blanket public domain | Check the rights on each film. | Read Sep 2026 |
| [Wikimedia Commons](https://commons.wikimedia.org/) | Licence is per file | Read each file's licence and credit line. Download one file at a time. | Tested |
| [Poly Haven](https://polyhaven.com/license) | CC0: HDRIs, textures, 3D models | A great reference for light and materials, too. | Read Sep 2026 |

**Free music** (never any NC licence, never "personal use only", never a library locked to one platform used anywhere else)

| Source | Licence in short | Watch-outs | Status |
|---|---|---|---|
| [Pixabay music](https://pixabay.com/service/license-summary/) | Free, commercial OK, no credit | Same brand and logo rule as Pixabay footage. Quality varies a lot. | Read Sep 2026 |
| [Mixkit music](https://mixkit.co/license/) | Free, no credit | Web, social, podcasts and online ads only. No TV, radio, games or physical media. | Read Sep 2026 |
| [Incompetech](https://incompetech.com/music/royalty-free/faq.html) (Kevin MacLeod) | CC-BY 4.0, commercial OK | The exact credit line is required: track title, "Kevin MacLeod (incompetech.com)", licence link. | Read Sep 2026 |
| [Free Music Archive](https://freemusicarchive.org/License_Guide) | Per track | Only CC BY, CC BY-SA and CC0 allow commercial use. ND only if used unchanged. Every NC licence is out. | Read Sep 2026 |
| [YouTube Audio Library](https://support.google.com/youtube/answer/3376882) | Safe on YouTube only | Not cleared for X, TikTok, ads or client work. Some tracks need credit. | Read Sep 2026 |
| Uppbeat free tier | Your own channels only | 3 downloads a month. Not for client work or paid ads. Needs its credit line in the description. | Read Sep 2026 |
| Facebook Sound Collection | Meta apps only | Barred on X, YouTube and TikTok. | Read Sep 2026 |

**Free sound effects**

| Source | Licence in short | Watch-outs | Status |
|---|---|---|---|
| [Sonniss GameAudioGDC bundles](https://sonniss.com/gameaudiogdc) | Royalty-free, commercial OK, no credit | The best free SFX source we found. Not for AI training. No reselling the raw files. | Read Sep 2026 |
| [Mixkit SFX](https://mixkit.co/license/) | Free, no credit | A wider licence than Mixkit music. | Read Sep 2026 |
| [Freesound](https://freesound.org/help/faq/) | Per sound | Only CC0 and CC-BY (with credit). Anything NC is out. Its API can filter to CC0. | Read Sep 2026 |
| [Pixabay SFX](https://pixabay.com/service/license-summary/) | Free, no credit | Same rules as Pixabay footage. | Read Sep 2026 |

**Free fonts**
- [Google Fonts](https://github.com/google/fonts): mostly the SIL Open Font License. Copy each family's licence file into the project with the font. Read Sep 2026.
- Check any other font's licence before paid or client work.

**Production tools** (all free unless marked)

| Tool | What it does here | Status |
|---|---|---|
| **Remotion** | Code-built films and word overlays. Free for individuals and small teams; check its licence for larger companies | Tested |
| **HyperFrames** (`npx hyperframes`) | HTML-to-video promos | Tested |
| **ffmpeg 8** | Cut, convert, mux, loudness, frame grabs, black/freeze/flash checks. Whisper built in | Tested |
| **Whisper** (`ggml-large-v3-turbo`, inside ffmpeg) | Lyric and speech timing | Tested |
| **librosa** (Python) | Beat grid, sections, drops and accents. `template/tools/beats.py` uses it | Tested |
| **rembg** (Python) | Cuts a subject out of a still. `template/tools/cutout.py` uses it | Tested |
| **Demucs** `htdemucs_ft` | Splits vocals out for lyric timing. Set it to High priority on Windows | Tested |
| **puppeteer-core** + Edge or Chrome | Headless product captures at 2x | Tested |
| **ffmpeg `ddagrab`** | Windows screen recording | Tested |
| **OpenCV YuNet + MediaPipe Pose** | Automatic face blur, including side-on heads (pose points find the head when the face detector loses it). About 50 s for a 14 s 720p clip | Tested |
| **fontTools** | woff2 to TTF | Tested |
| **auto-editor** | Cuts silences from talking footage; exports to Resolve, Premiere and Final Cut | Read Sep 2026 |
| **Blender** | 3D; can run headless from scripts | Not used yet |

---

## 19. Handoff and review note (copy this)

Paste it at the top of `RESUME.md`, or into a handoff:

```
VERSION / FILE / EDITABLE SOURCE:
What changed and why:
Hook, and where it pays off:
Can a new viewer name the product, benefit and CTA?
Checks actually run, and what they can't prove:
Unverified: motion and sound until a person watches and listens
State (planned / assets ready / rough cut / checked / delivered / watched / approved):
Posted (only if it was):
Next exact step / files owned / running job IDs:
For a handoff: who receives it, what tools they have, which files, what "done" looks like:
```

---

## 20. Who made this

Adam at [adamdesgns.com](https://adamdesgns.com) made the films and made the calls. Claude wrote the code and kept the logs. Other people's work we leaned on is listed in `CREDITS.md`.
