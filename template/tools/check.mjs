// Measure a finished film and lay its frames out on one sheet.   node tools/check.mjs out/Montage-v1.mp4 [expected frames]
import { spawnSync } from "node:child_process";

const [file, want] = process.argv.slice(2);
if (!file) throw new Error("Give it a video file");
const run = (cmd, args) => { const r = spawnSync(cmd, args, { encoding: "utf8", maxBuffer: 1 << 27 }); if (r.status !== 0) throw new Error(`${cmd} failed: ${r.stderr}`); return r.stdout + r.stderr; };
const info = JSON.parse(spawnSync("ffprobe", ["-v", "error", "-count_frames", "-show_streams", "-show_format", "-of", "json", file], { encoding: "utf8" }).stdout);
if (!info?.streams?.some((s) => s.codec_type === "video")) { console.error(`Can't find or read a video at ${file}`); process.exit(1); }
const v = info.streams.find((s) => s.codec_type === "video"), a = info.streams.find((s) => s.codec_type === "audio");
const bad = [], line = (name, value, ok = true, fix = "") => { console.log(`${ok ? "ok  " : "LOOK"} ${name}: ${value}`); if (!ok) bad.push(`${name}. ${fix}`); };

console.log(`\n${file}`);
line("size", `${v.width}x${v.height}`, ["1080x1920", "1920x1080", "1080x1080", "2160x3840", "3840x2160"].includes(`${v.width}x${v.height}`), "Odd sizes cause trouble at upload");
line("frames", v.nb_read_frames, !want || v.nb_read_frames === want, `Expected ${want}. Repeated or missing frames put words off the beat`);
line("length", `${Number(info.format.duration).toFixed(2)} s at ${v.r_frame_rate}`);
line("colour", `${v.pix_fmt} ${v.color_space} ${v.color_range}`, v.pix_fmt === "yuv420p" && v.color_space === "bt709" && v.color_range === "tv", "Colours can shift on phones");
const log = run("ffmpeg", ["-hide_banner", "-nostats", "-i", file, "-vf", "blackdetect=d=0.2:pix_th=0.05,freezedetect=n=0.001:d=1.5", ...(a ? ["-af", "ebur128=peak=true,silencedetect=noise=-50dB:d=1"] : ["-an"]), "-f", "null", "-"]);
const black = [...log.matchAll(/black_start:([\d.]+)/g)].map((m) => m[1]), still = [...log.matchAll(/freeze_start: ([\d.]+)/g)].map((m) => m[1]);
const hold = still.length > (log.match(/freeze_end/g) ?? []).length ? still.pop() : null; // a freeze that never ends is the last shot holding
line("black gaps", black.length ? `at ${black.join(", ")} s` : "none", !black.length, "Fine if you meant it");
line("frozen spots", still.length ? `at ${still.join(", ")} s` : "none", !still.length, "Fine if you meant it");
if (hold) line("end card", `holds still from ${Number(hold).toFixed(1)} s to the end`, hold > info.format.duration - 4, "That's a long time with nothing moving");
if (a) {
  const tail = log.slice(log.lastIndexOf("Summary:")), loud = Number(tail.match(/I:\s+(-?[\d.]+)/)[1]), peak = Number(tail.match(/Peak:\s+(-?[\d.]+)/)?.[1] ?? -Infinity);
  const quiet = [...log.matchAll(/silence_start: (-?[\d.]+)/g)].map((m) => Math.max(0, Number(m[1])).toFixed(1));
  line("silent spots", quiet.length ? `from ${quiet.join(", ")} s` : "none", !quiet.length, "The song may be shorter than the film");
  line("loudness", `${loud} LUFS`, loud > -16 && loud < -10, "Aim for about -14");
  line("peak", `${peak} dBTP`, peak <= -0.9, "Keep it at -1 or lower so it doesn't crackle");
} else line("sound", "none");
const sheet = file.replace(/\.[^.]+$/, "-sheet.jpg"), n = Math.ceil(Number(info.format.duration) * 2), cols = v.width > v.height ? 5 : 10;
run("ffmpeg", ["-v", "error", "-y", "-i", file, "-vf", `fps=2,scale=${v.width > v.height ? 384 : 200}:-2,tile=${cols}x${Math.ceil(n / cols)}`, "-frames:v", "1", "-update", "1", sheet]);
console.log(`\nSheet of frames: ${sheet}\n${bad.length ? `Look at these:\n- ${bad.join("\n- ")}` : "All the numbers pass. This doesn't check for flashing, hard-to-read words or private info."}\nNumbers can't tell you if it's any good. Watch it with the sound on before you call it done.`);
