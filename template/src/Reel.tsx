// The 15 second showreel: iris cuts on the beat, counting numbers, a tile wave, bars, a depth tunnel.
// 60 fps, 120 BPM, cuts at 2.5, 4.5, 6.5, 8.5, 10.5 and 12.5 s, matched to public/music.wav.
// Every word and number lives in reel.json. Use real numbers you can point to.
import React from "react";
import { AbsoluteFill, Audio, Easing, Sequence, staticFile, useCurrentFrame } from "remotion";
import { SANS } from "./font";
import { hash, inOut, ramp, widthEm, type Theme } from "./engine";
import data from "./reel.json";

const T = data.theme as Theme, PAL = [T.accent, T.second, T.type];
const W = 1920, H = 1080;
const num = (n: number, d = 0) => n.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const places = (n: number) => (String(n).split(".")[1] ?? "").length; // 4.9 stays 4.9
const fit = (s: string, max: number, room = 1640) => Math.min(max, room / widthEm(s.replace(/\d/g, "4"))); // digits are all drawn as wide as the widest one, 4
const type = (size: number, color: string): React.CSSProperties => ({ fontFamily: SANS, fontWeight: 700, fontSize: size, lineHeight: 1, color, whiteSpace: "pre", fontVariantNumeric: "tabular-nums" });
const center: React.CSSProperties = { justifyContent: "center", alignItems: "center" };

const Iris: React.FC<{ at: number; color: string; x?: number; y?: number }> = ({ at, color, x = 50, y = 50 }) => {
  const f = useCurrentFrame();
  if (f < at || f > at + 26) return null;
  const grow = ramp(f, at, at + 14, 0, 160, inOut), hole = ramp(f, at + 8, at + 24, 0, 160, inOut);
  return <AbsoluteFill style={{ background: color, clipPath: `circle(${grow}% at ${x}% ${y}%)`, WebkitMaskImage: `radial-gradient(circle at ${x}% ${y}%, transparent ${hole}%, black ${hole + 0.5}%)` }} />;
};

const Hook: React.FC = () => {
  const f = useCurrentFrame(), burst = ramp(f, 10, 40), { headline, sub } = data.hook, size = fit(headline, 330);
  return (
    <AbsoluteFill style={{ background: T.ink, ...center }}>
      <svg width={W} height={H} style={{ position: "absolute" }}>
        {Array.from({ length: 48 }, (_, i) => {
          const a = (i / 48) * Math.PI * 2, r0 = 90 + burst * 330, r1 = r0 + burst * (120 + hash(i) * 460);
          return <line key={i} x1={W / 2 + Math.cos(a) * r0} y1={H / 2 + Math.sin(a) * r0} x2={W / 2 + Math.cos(a) * r1} y2={H / 2 + Math.sin(a) * r1} stroke={PAL[i % 3]} strokeWidth={5} opacity={burst * (1 - ramp(f, 40, 70))} />;
        })}
      </svg>
      <div style={{ display: "flex", position: "relative" }}>
        {[...headline].map((c, i) => {
          const p = ramp(f, i * 3, 22 + i * 3);
          return <div key={i} style={{ overflow: "hidden", height: size * 1.08 }}><div style={{ ...type(size, T.type), transform: `translateY(${(1 - p) * size * 1.1}px) skewY(${(1 - p) * 12}deg)` }}>{c}</div></div>;
        })}
      </div>
      <div style={{ ...type(fit(sub, 76), T.second), position: "relative", marginTop: 26, opacity: ramp(f, 50, 66) }}>{sub}</div>
    </AbsoluteFill>
  );
};

const Hero: React.FC = () => {
  const f = useCurrentFrame(), h = data.hero, squash = Math.sin(ramp(f, 50, 76, 0, 1, inOut) * Math.PI);
  const shown = `${h.before}${num(ramp(f, 4, 50, 0, h.value), places(h.value))}${h.after}`, final = `${h.before}${num(h.value, places(h.value))}${h.after}`;
  return (
    <AbsoluteFill style={{ background: T.accent, overflow: "hidden", ...center }}>
      {Array.from({ length: 16 }, (_, i) => <div key={i} style={{ position: "absolute", left: -500 + i * 180 + ((f * 6) % 180), top: -200, width: 70, height: 1600, background: T.ink, opacity: 0.12, transform: "rotate(24deg)" }} />)}
      <div style={{ ...type(fit(final, 460), T.ink), transform: `translateY(${ramp(f, 0, 20, 500, 0)}px) scale(${1 + squash * 0.1},${1 - squash * 0.12}) rotate(${ramp(f, 80, 108, 0, -3, inOut)}deg)` }}>{shown}</div>
      <div style={{ ...type(fit(h.label, 84), T.ink), marginTop: 20, opacity: ramp(f, 34, 48) }}>{h.label}</div>
    </AbsoluteFill>
  );
};

const Tiles: React.FC = () => {
  const f = useCurrentFrame(), cols = 16, rows = 9, w = W / cols, h = H / rows, gone = ramp(f, 98, 118, 0, 1, inOut);
  const each = 88 / data.counts.length, n = Math.min(data.counts.length - 1, Math.max(0, Math.floor((f - 10) / each))), t = f - 10 - n * each, c = data.counts[n];
  return (
    <AbsoluteFill style={{ background: T.ink }}>
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = i % cols, y = Math.floor(i / cols), d = (x + y) * 2.2, flip = ramp(f, d, d + 22, 0, 1, inOut), step = Math.floor(ramp(f, d, d + 70, 0, 2.99, Easing.linear));
        return <div key={i} style={{ position: "absolute", left: x * w + 3, top: y * h + 3, width: w - 6, height: h - 6, background: PAL[(x + y + step) % 3], opacity: 0.2 * (1 - gone), transform: `scaleX(${Math.max(0.04, Math.abs(Math.cos(flip * Math.PI)))})` }} />;
      })}
      <AbsoluteFill style={{ ...center, opacity: ramp(t, 0, 3) }}>
        <div style={{ ...type(fit(num(c.value, places(c.value)), 420), T.type), transform: `scale(${ramp(t, 0, 10, 0.8, 1)})` }}>{num(ramp(t, 0, 16, 0, c.value), places(c.value))}</div>
        <div style={{ ...type(fit(c.label, 110), T.second), marginTop: 14 }}>{c.label}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

const Bars: React.FC = () => {
  const f = useCurrentFrame(), { title, rows, note } = data.bars, top = Math.max(...rows.map((r) => r.value));
  return (
    <AbsoluteFill style={{ background: T.type, padding: "0 150px", justifyContent: "center" }}>
      <div style={{ ...type(fit(title, 130), T.ink), marginBottom: 44, opacity: ramp(f, 0, 12) }}>{title}</div>
      {rows.map((r, i) => {
        const p = ramp(f, 10 + i * 8, 50 + i * 8, 0, 1, inOut);
        return (
          <div key={r.name} style={{ display: "grid", gridTemplateColumns: "380px 1fr", alignItems: "center", marginBottom: 24 }}>
            <span style={type(fit(r.name, 64, 356), T.ink)}>{r.name}</span>
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ height: 84, width: `${(r.value / top) * 78 * p}%`, background: i ? T.ink : T.accent }} />
              <span style={{ ...type(72, T.ink), marginLeft: 22 }}>{num(r.value * p, places(r.value))}</span>
            </div>
          </div>
        );
      })}
      <div style={{ ...type(fit(note, 44), T.ink), marginTop: 20, opacity: ramp(f, 56, 72, 0, 0.75) }}>{note}</div>
    </AbsoluteFill>
  );
};

const Tunnel: React.FC = () => {
  const f = useCurrentFrame(), { headline, lines } = data.tunnel;
  return (
    <AbsoluteFill style={{ background: T.ink, overflow: "hidden", ...center }}>
      {Array.from({ length: 14 }, (_, i) => {
        const z = (i / 14 + f / 90) % 1;
        return <div key={i} style={{ position: "absolute", width: 240, height: 240, border: `${3 + z * 6}px solid ${PAL[i % 3]}`, transform: `scale(${z ** 2.4 * 9}) rotate(${z * 140 + f * 0.6}deg)`, opacity: 0.24 * Math.min(1, z * 3) * Math.min(1, (1 - z) * 6) }} />;
      })}
      <div style={{ ...type(fit(headline, 220), T.type), position: "relative", letterSpacing: ramp(f, 0, 40, 40, 0), marginBottom: 40, textShadow: `0 0 40px ${T.ink}` }}>{headline}</div>
      <div style={{ position: "relative", background: T.ink, padding: "30px 48px", border: `4px solid ${T.type}` }}>
        {lines.map((l, i) => <div key={i} style={{ ...type(fit(l, 64, 1500), i === lines.length - 1 ? T.second : T.type), minHeight: 80 }}>{l.slice(0, Math.max(0, Math.floor((f - 14 - i * 16) * 2.4)))}</div>)}
      </div>
    </AbsoluteFill>
  );
};

// Rows drop in one at a time, then crawl. Big dark letters racing over yellow broke the flash rule, so keep the crawl slow.
const Wall: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: T.second, overflow: "hidden" }}>
      {Array.from({ length: 6 }, (_, r) => (
        <div key={r} style={{ ...type(190, r % 3 === 1 ? T.accent : T.ink), position: "absolute", top: -10 + r * 184, left: -1600 + (r % 2 ? 1 : -1) * (f * 2) + r * 120, opacity: f < 8 + r * 8 ? 0 : 1 }}>
          {Array.from({ length: 8 }, (_, i) => data.wall[(i + r) % data.wall.length]).join("  ·  ")}
        </div>
      ))}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(), { title, link } = data.end;
  return (
    <AbsoluteFill style={{ background: T.ink, ...center }}>
      <div style={{ ...type(fit(title, 300), T.type), transform: `scale(${ramp(f, 0, 22, 1.5, 1)})`, opacity: ramp(f, 0, 5) }}>{title}</div>
      <div style={{ width: ramp(f, 16, 44, 0, 900, inOut), height: 10, background: T.accent, margin: "34px 0" }} />
      <div style={{ ...type(fit(link, 96), T.second), opacity: ramp(f, 30, 44) }}>{link}</div>
    </AbsoluteFill>
  );
};

const SCENES: [number, number, React.FC][] = [[0, 150, Hook], [150, 120, Hero], [270, 120, Tiles], [390, 120, Bars], [510, 120, Tunnel], [630, 120, Wall], [750, 150, End]];
export const Reel: React.FC = () => (
  <AbsoluteFill style={{ background: T.ink }}>
    <Audio src={staticFile("music.wav")} />
    {SCENES.map(([from, dur, El]) => <Sequence key={from} from={from} durationInFrames={dur}><El /></Sequence>)}
    <Iris at={138} color={T.second} />
    <Iris at={258} color={T.type} x={20} y={80} />
    <Iris at={378} color={T.accent} x={80} y={20} />
    <Iris at={498} color={T.second} />
    <Iris at={618} color={T.type} x={50} y={100} />
    <Iris at={738} color={T.accent} />
  </AbsoluteFill>
);
