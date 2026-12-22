import React from "react";
import { Composition } from "remotion";
import { Montage, filmFrames, type Film } from "./Montage";
import { Reel } from "./Reel";
import film from "./film.json";

const data = film as unknown as Film;
export const Root: React.FC = () => (
  <>
    <Composition id="Montage" component={Montage} defaultProps={{ film: data }} durationInFrames={filmFrames(data)} fps={data.fps} width={1080} height={1920} />
    <Composition id="MontageWide" component={Montage} defaultProps={{ film: data }} durationInFrames={filmFrames(data)} fps={data.fps} width={1920} height={1080} />
    <Composition id="Reel" component={Reel} durationInFrames={900} fps={60} width={1920} height={1080} />
  </>
);
