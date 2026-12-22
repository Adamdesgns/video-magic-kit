// Small shared pieces. Every frame is a pure function of the frame number: no timers, no Math.random, no CSS animation.
import { Easing, interpolate } from "remotion";
import WIDTHS from "./caps.json";

export type Theme = { ink: string; type: string; accent: string; second: string };
export const outExpo = Easing.bezier(0.16, 1, 0.3, 1);
export const inOut = Easing.bezier(0.65, 0, 0.35, 1);
export const ramp = (f: number, a: number, b: number, from = 0, to = 1, easing = outExpo) =>
  interpolate(f, [a, b], [from, to], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing });
export const hash = (n: number) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
// a hand-set list of values, one per frame, held at the last one
export const key = (list: number[], t: number) => list[Math.max(0, Math.min(list.length - 1, Math.floor(t)))];
// how wide a line is, in font sizes, so any line can be fitted to the frame
export const widthEm = (s: string) => [...s].reduce((a, c) => a + ((WIDTHS as Record<string, number>)[c] ?? 0.5), 0);
// beat number to frame, worked out from absolute time so it never drifts
export const beatFrame = (beat: number, bpm: number, fps: number, offset = 0) => Math.round((offset + (beat * 60) / bpm) * fps);
// camera shake in px, h frames after a hit
export const shake = (h: number, amp: number): [number, number] =>
  h < 0 || h > 14 ? [0, 0] : [amp * Math.exp(-h / 3) * Math.cos(h * 2.4), amp * Math.exp(-h / 3) * Math.sin(h * 3.1)];
