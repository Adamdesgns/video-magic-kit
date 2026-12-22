"""Cut the subject out of a still, for words that stand behind it.
  uv run --python 3.12 --with "rembg[cpu]" python tools/cutout.py public/pics/shot.jpg public/pics/shot-cut.png
The first run downloads a free model (about 170 MB). Always look at the result: hair, hands and thin things go wrong first.

The model is named on purpose. rembg's own default is BRIA RMBG, which is close to 1 GB and isn't free for commercial work.
isnet-general-use is a smaller free download. Its code is Apache 2.0, but its authors haven't said what licence the model
file is under, so get your own answer before you use a cut-out in a paid ad."""
import sys
from PIL import Image
from rembg import new_session, remove

src, dst = sys.argv[1:3]
im = Image.open(src).convert("RGB")
cut = remove(im, session=new_session("isnet-general-use"))
cut.save(dst)
alpha = cut.getchannel("A")
print(f"{dst}: {im.size[0]}x{im.size[1]}, subject fills {sum(alpha.histogram()[128:]) / (im.size[0] * im.size[1]):.0%} of the picture")
