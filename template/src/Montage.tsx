// A hard-cut montage on the beat. Everything it says and shows lives in film.json. You shouldn't need to edit this file.
// Layers, back to front: picture, word behind the subject, the subject's cut-out, captions.
import React from "react";
import { AbsoluteFill, Audio, Img, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BackWord, Caption, capShake, type Back, type Cap } from "./captions";
import { beatFrame, shake, type Theme } from "./engine";
import { Scene, type SceneName } from "./scenes";

export type Shot = {
  beat: number; // when it cuts in, counted in beats from the start of the song
  scene?: SceneName; // a picture drawn in code
  image?: string; // or your own still or screenshot, a file in public/
  cutout?: string; // the subject cut out of that still, same size, see-through background
  fit?: "cover" | "contain"; // "contain" shows a whole screenshot
  look?: [number, number]; // the point of the image to keep in view, 0 to 1
  zoom?: [number, number]; // size at the start and end of the shot
  dim?: number; // darkens the picture so words read, 0 to 1
  caption?: Cap;
  back?: Back;
};
// firstBeat is the second the song's first beat lands on. Keep fps at 30: the caption moves are timed for it.
export type Film = { fps: number; bpm: number; beats: number; firstBeat?: number; music?: string | null; fadeOut?: number; theme: Theme; shots: Shot[] };

export const filmFrames = (film: Film) => beatFrame(film.beats, film.bpm, film.fps, film.firstBeat ?? 0);

export const Montage: React.FC<{ film: Film }> = ({ film }) => {
  const f = useCurrentFrame();
  const { width: W, height: H, durationInFrames } = useVideoConfig();
  const starts = film.shots.map((s) => beatFrame(s.beat, film.bpm, film.fps, s.beat === 0 ? 0 : film.firstBeat ?? 0));
  const i = Math.max(0, starts.filter((s) => s <= f).length - 1);
  const shot = film.shots[i], t = f - starts[i], len = (starts[i + 1] ?? durationInFrames) - starts[i];
  const k = Math.min(W, H) / 1080, [z0, z1] = shot.zoom ?? [1.04, 1.1];
  const zoom = z0 + (z1 - z0) * (t / Math.max(1, len));
  const cap = capShake(shot.caption, t), hit = shot.back ? shake(t, 26) : shake(t, i ? 8 : 0);
  const [sx, sy] = [(cap[0] + hit[0]) * k, (cap[1] + hit[1]) * k];
  const [lx, ly] = shot.look ?? [0.5, 0.5];
  const pic = (src: string) => <Img src={staticFile(src)} style={{ width: "100%", height: "100%", objectFit: shot.fit ?? "cover", objectPosition: `${lx * 100}% ${ly * 100}%` }} />;
  const room = shot.image && shot.fit !== "contain" ? -60 * k : 0; // spare picture past every edge, so a shake never shows the background
  const move = { inset: room, width: "auto", height: "auto", transform: `translate(${sx}px,${sy}px) scale(${zoom})`, transformOrigin: `${lx * 100}% ${ly * 100}%` };
  return (
    <AbsoluteFill style={{ background: film.theme.ink, overflow: "hidden" }}>
      <AbsoluteFill style={move}>
        {shot.image ? pic(shot.image) : <Scene name={shot.scene ?? "plain"} t={t} theme={film.theme} layer="back" />}
        {shot.dim ? <AbsoluteFill style={{ background: film.theme.ink, opacity: shot.dim }} /> : null}
      </AbsoluteFill>
      {shot.back && <AbsoluteFill style={{ transform: `translate(${sx}px,${sy}px)` }}><BackWord back={shot.back} t={t} theme={film.theme} /></AbsoluteFill>}
      <AbsoluteFill style={move}>
        {shot.cutout ? pic(shot.cutout) : !shot.image && <Scene name={shot.scene ?? "plain"} t={t} theme={film.theme} layer="front" />}
      </AbsoluteFill>
      {shot.caption && <AbsoluteFill style={{ transform: `translate(${sx}px,${sy}px)` }}><Caption cap={shot.caption} t={t} theme={film.theme} /></AbsoluteFill>}
      {film.music && <Audio src={staticFile(film.music)} />}
    </AbsoluteFill>
  );
};
