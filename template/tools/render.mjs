// Render one composition, then check the file.   node tools/render.mjs Montage
// Remotion draws numbered pictures and ffmpeg joins them. Straight-to-mp4 once handed us 230 frames for a 226-frame film with no error.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(here);
const id = process.argv[2] ?? "Montage";
const film = JSON.parse(fs.readFileSync("src/film.json", "utf8"));
const specs = { Montage: { fps: film.fps, music: film.music, frames: Math.round(((film.firstBeat ?? 0) + (film.beats * 60) / film.bpm) * film.fps) }, Reel: { fps: 60, music: "music.wav", frames: 900 } };
specs.MontageWide = specs.Montage;
const spec = specs[id];
if (!spec) throw new Error(`Unknown composition ${id}. Use one of: ${Object.keys(specs).join(", ")}`);

// Remotion uses its own Chrome unless a browser path is given. On Windows the installed Edge works and saves the download.
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const browser = process.env.BROWSER_PATH || (process.platform === "win32" && fs.existsSync(edge) ? edge : "");
const node = (args) => { const r = spawnSync(process.execPath, args, { stdio: "inherit" }); if (r.status !== 0) process.exit(r.status ?? 1); };

for (const tool of ["ffmpeg", "ffprobe"]) if (spawnSync(tool, ["-version"]).error) { console.error(`Can't find ${tool}. Install ffmpeg (it comes with both), open a new terminal and run this again.`); process.exit(1); }
const seconds = spec.frames / spec.fps;
let fade = 0;
if (spec.music) {
  const song = Number(spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", `public/${spec.music}`], { encoding: "utf8" }).stdout);
  if (!song) { console.error(`Can't read public/${spec.music}. Check the "music" name.`); process.exit(1); }
  if (song < seconds - 0.05) console.log(`LOOK: the song is ${song.toFixed(1)} s and the film is ${seconds.toFixed(1)} s, so the end will be silent. Use a longer song or fewer beats.`);
  if (song > seconds + 0.05) { fade = Math.min(film.fadeOut ?? 1, seconds); console.log(`The song is longer than the film, so it fades out over the last ${fade} s.`); }
}

let v = 1;
while (fs.existsSync(`out/${id}-v${v}.mp4`) || fs.existsSync(`out/frames-${id}-v${v}`)) v++; // never overwrite a version, never reuse a half-finished one
const out = `out/${id}-v${v}.mp4`, pics = `out/frames-${id}-v${v}`;
fs.mkdirSync("out", { recursive: true });
node(["node_modules/@remotion/cli/remotion-cli.js", "render", "src/index.ts", id, pics, "--sequence", "--image-format=png", "--log=error", "--timeout=120000", ...(browser ? [`--browser-executable=${browser}`] : [])]);

const files = fs.readdirSync(pics).filter((f) => f.endsWith(".png")).sort();
if (files.length !== spec.frames) throw new Error(`Expected ${spec.frames} pictures and got ${files.length}. They are in ${pics}.`);
const digits = files[0].match(/(\d+)\.png$/)[1].length, stem = files[0].replace(/\d+\.png$/, "");
execFileSync("ffmpeg", ["-v", "error", "-n", "-framerate", String(spec.fps), "-i", `${pics}/${stem}%0${digits}d.png`,
  ...(spec.music ? ["-i", `public/${spec.music}`] : []),
  "-vf", "scale=in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p,setparams=color_primaries=bt709:color_trc=bt709:colorspace=bt709:range=tv",
  "-c:v", "libx264", "-preset", "medium", "-crf", "16",
  ...(spec.music ? ["-af", `loudnorm=I=-14:TP=-1.5:LRA=11,apad,atrim=0:${seconds}${fade ? `,afade=t=out:st=${seconds - fade}:d=${fade}` : ""}`, "-ar", "48000", "-c:a", "aac", "-b:a", "256k"] : []),
  "-t", String(seconds), "-movflags", "+faststart", out], { stdio: "inherit" });
fs.rmSync(pics, { recursive: true }); // only the pictures this run just made
console.log(`\nMade ${out}`);
node(["tools/check.mjs", out, String(spec.frames)]);
