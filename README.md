# Video Magic

My whole kit for making launch videos with Claude. The playbook, the captions, the effects and two video templates that run. Free.

**[Read the story and see it move on adamdesgns.com](https://adamdesgns.com/how-to/make-videos-with-claude/)**

![Frames from the 9:16 montage template](docs/montage.jpg)

## Start here

1. Open [Claude Code](https://claude.com/claude-code) in an empty folder.
2. Paste the prompt from **[START-PROMPT.md](START-PROMPT.md)**.
3. Answer three questions.

Claude gets the kit, renders the demo so you know it works, then shows you a plan for your video before he builds it.

## Your first film

Want to do it by hand? You need [Node 20 or newer](https://nodejs.org) and [ffmpeg](https://ffmpeg.org/download.html).

Get the kit: press the green **Code** button at the top of this page, then **Download ZIP**, and unpack it. Open a terminal in the unpacked folder and run:

```
cd template
npm install
npm run montage
```

The video lands in `template/out`. Now change the words in `template/src/film.json` and run it again.

## What's in it

| | |
|---|---|
| [PLAYBOOK.md](PLAYBOOK.md) | The whole method, from the first question to the finished file. Most of the rules are there because something went wrong or something worked. |
| [libraries/](libraries/) | 30 shots, 18 lighting looks, 41 effects and 32 caption styles. Download the kit and open `libraries/index.html` to watch them play. Each one has a line you can paste to Claude. |
| [template/](template/) | Two videos you change by editing a text file: a 9:16 montage (it does 16:9 too) and a 15 second showreel. |
| [job-files/](job-files/) | Blank files for the brief, your taste, your voice, what went wrong and what you're allowed to use. |
| [AGENTS.md](AGENTS.md) | What the AI reads so it works the way the playbook says. |

![Frames from the 16:9 showreel template](docs/reel.jpg)

## Good to know

- **It costs nothing to use.** The templates don't need a video generator, a music plan or a stock site. You do need your own Claude or Codex plan if you want one of them to drive.
- **The demo music is made by a script** so you can use it anywhere. A real song will beat it. Section 18 of the playbook lists where to get one.
- **Claude can't see motion or hear sound.** You have to watch it.
- Remotion is free for individuals and small companies. Bigger companies need a licence. See [CREDITS.md](CREDITS.md).

MIT licensed. Use it, change it, sell what you make with it.
