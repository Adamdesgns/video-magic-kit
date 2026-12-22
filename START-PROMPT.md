# The prompt

Open [Claude Code](https://claude.com/claude-code) in an empty folder. Paste everything in the box. That's the whole setup.

Codex and other coding assistants that can run commands on your computer can use it too. A plain chat window can't, because it has no way to make the video file.

```text
Set up the Video Magic kit and make my first video with me.

The kit: https://github.com/Adamdesgns/video-magic-kit

1. Get the kit into this folder. Use git if I have it. If I don't, download the ZIP from that page and unpack it.
2. Read AGENTS.md in the kit and follow it for this whole project.
3. Check that I have Node 20 or newer and ffmpeg. If something is missing, tell me what it is in plain words, give me the exact install step for my computer, and wait for my OK before you install it.
4. In the template folder, run npm install, then npm run montage. Show me the finished video and its sheet of frames so I know the kit works.
5. Then ask me these, one at a time, and wait for each answer:
   - What is the video for? A link, a folder or a sentence is fine.
   - Who is it for, and what do they use today instead?
   - Where will you post it?
6. Look at the real product before you write a word about it. Then show me the plan: the one point, every caption, what's on screen for each one, the look, the music, and how long it will take you. Don't build until I say go.

Rules: only show what's real. Never make up a number, a review or a user. Ask me before anything costs money. Never post anything. You can't see motion or hear sound, so don't call it done until I've watched it.
```

## Prompts for later

**Change something**

```text
Read RESUME.md for this video. Keep everything I approved. Change only this: [say it how you'd say it to a friend]. Make it a new version and show me the parts that changed.
```

**Use a look from the library**

```text
Open libraries/LOOKS.md. Use C12 for the hook, C19 for the rest and C31 on the hero shot. Tell me if any of them fight each other.
```

**Cut it to my song**

```text
My song is public/song.mp3 and I have the rights to use it. Run tools/beats.py on it, put the numbers in film.json, and move every cut onto the beat. Tell me where the biggest hit is and put the reveal there.
```

**Get better after every film**

```text
The video is done. Ask me what I liked and what I hated. Write my exact words in TASTE.md, log anything that went wrong in FAILURE-LOG.md, and tell me if any of it should become a rule in PLAYBOOK.md.
```
