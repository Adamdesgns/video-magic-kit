// Pictures drawn in code, so the template plays before you add a single photo.
// Swap any of them for your own still by setting "image" (and "cutout") on a shot in film.json.
import React from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { hash, type Theme } from "./engine";

export type SceneName = "plain" | "rays" | "road" | "ridge" | "ticks";

// jagged hills across the frame, the same every time for one seed
const hills = (W: number, H: number, base: number, amp: number, seed: number) => {
  const n = 14, pts = Array.from({ length: n + 1 }, (_, i) => `${(i / n) * W},${H * (base - amp * (i % 2 ? hash(seed + i) : hash(seed + i) * 0.35))}`);
  return `0,${H} ${pts.join(" ")} ${W},${H}`;
};

export const Scene: React.FC<{ name: SceneName; t: number; theme: Theme; layer: "back" | "front" }> = ({ name, t, theme, layer }) => {
  const { width: W, height: H } = useVideoConfig();
  if (layer === "front") return name !== "ridge" ? null : (
    <AbsoluteFill><svg width={W} height={H}><polygon points={hills(W, H, 0.52, 0.12, 5)} fill={theme.ink} transform={`translate(0 ${-t * 0.5})`} /><rect y={H * 0.51} width={W} height={H} fill={theme.ink} /></svg></AbsoluteFill>
  );
  return (
    <AbsoluteFill style={{ background: name === "ridge" ? theme.second : theme.ink }}>
      <svg width={W} height={H}>
        {name === "rays" && Array.from({ length: 24 }, (_, i) => {
          const a = (i / 24) * Math.PI * 2 + t / 160, b = a + Math.PI / 24, R = W + H;
          return <polygon key={i} points={`${W / 2},${H / 2} ${W / 2 + Math.cos(a) * R},${H / 2 + Math.sin(a) * R} ${W / 2 + Math.cos(b) * R},${H / 2 + Math.sin(b) * R}`} fill={theme.type} opacity={0.055} />;
        })}
        {name === "road" && <>
          {Array.from({ length: 13 }, (_, i) => <line key={i} x1={W / 2} y1={H * 0.45} x2={W / 2 + (i - 6) * W * 0.42} y2={H} stroke={theme.type} strokeWidth={3} opacity={0.16} />)}
          {Array.from({ length: 10 }, (_, i) => { const z = ((i + t / 9) % 10) / 10; return <line key={`h${i}`} x1={0} x2={W} y1={H * (0.45 + 0.55 * z ** 2.4)} y2={H * (0.45 + 0.55 * z ** 2.4)} stroke={theme.type} strokeWidth={1 + z * 6} opacity={0.05 + z * 0.2} />; })}
        </>}
        {name === "ridge" && <>
          <circle cx={W / 2} cy={H * 0.36 - t * 0.8} r={Math.min(W, H) * 0.36} fill={theme.accent} />
        </>}
        {name === "ticks" && Array.from({ length: 121 }, (_, i) => {
          const c = i % 11, r = Math.floor(i / 11), on = t * 9 > i;
          return <rect key={i} x={W * (0.06 + c * 0.0815)} y={H * (0.06 + r * 0.0815)} width={W * 0.066} height={H * 0.066} fill={theme.type} opacity={on ? 0.11 : 0.03} />;
        })}
      </svg>
    </AbsoluteFill>
  );
};
