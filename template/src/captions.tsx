// The three caption styles we use most, from the Caption Lookbook:
//   C12 Slam-in with shake    one row, in: "slam"
//   C19 Kinetic typography    stacked rows in mixed sizes, each arriving its own way, some acting out their word
//   C31 Text behind subject   <BackWord>, drawn between the picture and a cut-out of the subject
// t = frames since the caption started. The hand-set lists below are written for 30 fps.
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { SANS } from "./font";
import { key, shake, widthEm, type Theme } from "./engine";

export type In = "slam" | "slideL" | "slideR" | "drag" | "up" | "cut";
export type Act = "swing" | "steps" | "hum" | "spin" | "pitch" | "spike" | "stamp";
export type Tone = "type" | "accent" | "second" | "ink";
export type Row = { text: string; size?: number; tone?: Tone; in?: In; act?: Act; at?: number };
export type Cap = { rows: Row[]; pos?: "top" | "mid" | "low"; max?: number };
export type Back = { text: string; tone?: Tone; y?: number; width?: number; tall?: number };

const SLAM = [1.85, 1.28, 1.04, 0.965, 0.99, 1];
const SLIDE = [620, 210, 10, -34, -10, 0];
const DRAG = [760, 430, 400, 150, 130, 0]; // pull, catch, pull, catch, like something heavy on a winch
const UP = [420, 130, -22, -6, 0];
const SMEAR = [60, 34, 8, 0];
const STAMP = [2.5, 1.55, 0.9, 1.05, 0.98, 1];
const SPIKE = [2.2, 0.7, 1.2, 0.96, 1]; // a needle jumping and settling
const PITCH = [0.05, 0.45, 1.18, 0.93, 1.03, 1]; // popping up from the floor
const TALL = 1.12, EDGE = 80, MAX = 330;

const push = (t: number) => 1 + 0.0035 * Math.min(16, Math.max(0, t - 4));
const at = (r: Row, i: number) => r.at ?? 3 * i;
const lands = (r: Row) => r.in === "slam" || ["stamp", "spike", "pitch", "swing"].includes(r.act ?? "");

// how far the whole frame should jump for this caption at time t
export const capShake = (cap: Cap | undefined, t: number): [number, number] => {
  let x = 0, y = 0;
  const add = ([a, b]: [number, number]) => { x += a; y += b; };
  cap?.rows.forEach((r, i) => {
    const tt = t - at(r, i);
    if (lands(r)) add(shake(tt, (r.size ?? 1) < 0.7 ? 12 : 24));
    if (r.act === "steps") [...r.text].forEach((c, n) => c !== " " && add(shake(tt - n, 6)));
  });
  return [x, y];
};

const Letters: React.FC<{ text: string; size: number; color: string; shadow: string }> = ({ text, size, color, shadow }) => (
  <span style={{ display: "block", fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1, color, whiteSpace: "pre", transform: `scaleY(${TALL})`, textShadow: shadow }}>{text}</span>
);

const RowView: React.FC<{ r: Row; tt: number; size: number; cx: number; cy: number; k: number; theme: Theme; shadow: string }> = ({ r, tt, size, cx, cy, k, theme, shadow }) => {
  const color = theme[r.tone ?? "type"];
  let x = 0, y = 0, scale = push(tt), sy = 1, rot = 0, skew = 0, smear = 0, origin = "50% 50%", persp = "";
  if (r.in === "slam") scale = key(SLAM, tt) * push(tt);
  if (r.in === "slideL" || r.in === "slideR") { x = (r.in === "slideL" ? -1 : 1) * key(SLIDE, tt) * k; skew = x / -18; smear = key(SMEAR, tt); }
  if (r.in === "drag") { x = key(DRAG, tt) * k; skew = x / -60; }
  if (r.in === "up") y = key(UP, tt) * k;
  switch (r.act) {
    case "swing": persp = `perspective(${1400 * k}px) rotateY(${-82 * Math.exp(-tt / 4.5) * Math.cos(tt * 0.5)}deg)`; origin = "0% 50%"; break; // a door on its hinge
    case "hum": x += Math.sin(tt * 5.3) * 4 * k; y += Math.cos(tt * 7.1) * 2.5 * k; sy = 1 + 0.025 * Math.sin(tt * 9.7); break; // an engine idling
    case "spin": rot = tt >= 12 ? 0 : 360 * Math.exp(-tt / 2.2) * (1 - tt / 12); scale *= 1 + 0.4 * Math.exp(-tt / 3); break; // a wheel stopping
    case "pitch": sy = key(PITCH, tt); origin = "50% 100%"; break;
    case "spike": sy = key(SPIKE, tt); origin = "50% 100%"; break;
    case "stamp": scale = key(STAMP, tt); rot = -7; break;
  }
  const box = (opacity: number, s: number, inner: React.ReactNode) => (
    <div style={{ position: "absolute", left: cx + x, top: cy + y, opacity, transformOrigin: origin, filter: smear ? `url(#smear${smear})` : undefined,
      transform: `translate(-50%,-50%) ${persp} scale(${scale * s}) rotate(${rot}deg) skewX(${skew}deg) scale(1,${sy})` }}>{inner}</div>
  );
  if (r.act === "steps") // footsteps: one letter thuds down per frame
    return box(1, 1, (
      <div style={{ display: "flex" }}>
        {[...r.text].map((c, n) => {
          const q = tt - n;
          return <span key={n} style={{ display: "inline-block", opacity: q < 0 ? 0 : 1, transform: q < 0 ? undefined : `translateY(${key([-90, 14, -4, 0], q) * k}px) scale(${key([1.5, 0.94, 1.02, 1], q)})` }}><Letters text={c} size={size} color={color} shadow={shadow} /></span>;
        })}
      </div>
    ));
  if (r.act === "stamp")
    return box(1, 1, (
      <div style={{ border: `${size * 0.07}px solid ${color}`, borderRadius: size * 0.1, padding: `${size * 0.08}px ${size * 0.22}px` }}><Letters text={r.text} size={size} color={color} shadow="none" /></div>
    ));
  return <>
    {r.in === "slam" && tt < 2 && box(0.25, 1.25, <Letters text={r.text} size={size} color={color} shadow="none" />)}
    {box(1, 1, <Letters text={r.text} size={size} color={color} shadow={shadow} />)}
  </>;
};

export const Caption: React.FC<{ cap: Cap; t: number; theme: Theme; shadow?: boolean }> = ({ cap, t, theme, shadow = true }) => {
  const { width: W, height: H } = useVideoConfig();
  const k = Math.min(W, H) / 1080, room = Math.min(W, H * 1.35) - EDGE * 2 * k;
  let sizes = cap.rows.map((r) => {
    const s = r.size ?? 1;
    return Math.min((cap.max ?? MAX) * k * s, (room * Math.min(1, s)) / (widthEm(r.text) + (r.act === "stamp" ? 0.65 : 0)));
  });
  // a stamp needs room for its border and for the corners that swing out when it tilts
  let heights = sizes.map((z, i) => z * 0.92 * TALL + (cap.rows[i].act === "stamp" ? z * 0.3 + 0.12 * z * (widthEm(cap.rows[i].text) + 0.6) : 0)), gap = 24 * k;
  let block = heights.reduce((a, b) => a + b, 0) + gap * (heights.length - 1);
  // too many rows for the height: shrink them all together so nothing runs off the top or bottom
  const top = H * (cap.pos === "top" ? 0.14 : 0.07), bottom = H * (cap.pos === "low" && W <= H ? 0.74 : 0.93), shrink = Math.min(1, (bottom - top) / block);
  sizes = sizes.map((z) => z * shrink); heights = heights.map((z) => z * shrink); gap *= shrink; block *= shrink;
  // on a tall frame "low" stays above the bottom quarter, where phone apps put their buttons and post text
  let y = cap.pos === "top" ? H * 0.14 : cap.pos === "low" ? H * (W > H ? 0.93 : 0.74) - block : (H - block) / 2;
  const css = shadow ? `0 ${10 * k}px ${44 * k}px rgba(0,0,0,.55), 0 ${4 * k}px ${10 * k}px rgba(0,0,0,.45)` : "none";
  return (
    <AbsoluteFill>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        {SMEAR.filter(Boolean).map((n) => <filter key={n} id={`smear${n}`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation={`${n / 2} 0`} /></filter>)}
      </svg>
      {cap.rows.map((r, i) => {
        const cy = y + heights[i] / 2;
        y += heights[i] + gap;
        const tt = t - at(r, i);
        return tt < 0 ? null : <RowView key={i} r={r} tt={tt} size={sizes[i]} cx={W / 2} cy={cy} k={k} theme={theme} shadow={css} />;
      })}
    </AbsoluteFill>
  );
};

// A huge word that slams in behind the subject. Put it between the picture and the cut-out.
export const BackWord: React.FC<{ back: Back; t: number; theme: Theme }> = ({ back, t, theme }) => {
  const { width: W, height: H } = useVideoConfig();
  const tall = back.tall ?? 1.4, k = Math.min(W, H) / 1080;
  const size = Math.min((W * (back.width ?? 0.92)) / widthEm(back.text), (H * 0.46) / (0.7 * TALL * tall)); // fills the width, but never more than about half the height
  return (
    <div style={{ position: "absolute", left: W / 2, top: H * (back.y ?? 0.4) + key([70, 26, 8, 0], t) * k, transform: `translate(-50%,-50%) scale(${key(SLAM, t) * push(t)}) scaleY(${tall})` }}>
      <Letters text={back.text} size={size} color={theme[back.tone ?? "type"]} shadow="none" />
    </div>
  );
};
