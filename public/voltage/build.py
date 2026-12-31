#!/usr/bin/env python3
"""Build a browser bundle from the ordered source fragments and GLSL files."""
from pathlib import Path
import json
root = Path(__file__).resolve().parent
pieces = sorted((root / "src").glob("[0-9][0-9]*.js"))
assert len(pieces) == 14, "Missing source fragment"
source = "\n".join(p.read_text(encoding="utf-8") for p in pieces)
for marker, name in [
    ("__SHADER_xa__", "crowd.vert.glsl"),
    ("__SHADER_La__", "crowd.frag.glsl"),
    ("__FOG__", "fog.frag.glsl"),
    ("__BEAMVERT__", "beam.vert.glsl"),
    ("__BEAMFRAG__", "beam.frag.glsl"),
    ("__LASERFRAG__", "laser.frag.glsl"),
    ("__BEAMVERT_LASER__", "beam.vert.glsl"),
    ("__REFLECTFRAG__", "reflect.frag.glsl"),
]:
    assert source.count(marker) == 1, marker
    source = source.replace(marker, json.dumps((root / "shaders" / name).read_text(encoding="utf-8")))
out = root / "js" / "game.js"
out.parent.mkdir(exist_ok=True)
bundle = "(()=>{\n" + source + "\n})();\n"
out.write_text(bundle, encoding="utf-8")
print(out)
