// Barlow Condensed Bold (SIL Open Font License, public/fonts/Barlow-OFL.txt).
// To use your own font: drop the TTF in public/fonts, change the file name here, then run
//   uv run --with pillow python tools/letter-widths.py public/fonts/YourFont.ttf
// There is no fallback on purpose. A frame drawn in the wrong font should fail, not slip through.
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";

export const SANS = '"Kit Sans"';
const wait = delayRender("Loading the caption font", { timeoutInMilliseconds: 30000, retries: 3 });
new FontFace("Kit Sans", `url(${staticFile("fonts/BarlowCondensed-Bold.ttf")})`, { weight: "700" })
  .load()
  .then((face) => {
    (document.fonts as unknown as { add(f: FontFace): void }).add(face);
    continueRender(wait);
  })
  .catch(cancelRender);
