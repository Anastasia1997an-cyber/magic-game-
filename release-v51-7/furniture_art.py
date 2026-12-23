#!/usr/bin/env python3
"""Prefer the real hand-rendered transparent sprite designs over SVG when an atlas sprite exists."""
import pathlib,sys
p=pathlib.Path(sys.argv[1]);s=p.read_text()
anchor='function furnitureSvg(key,v){'
keys='chair sofa table teapot petbed cloudNest pillow chest lamp slide'.split()
# The actual availability of individual sprites is provided by the caller's validated pack.json.
import json
assets=json.loads((pathlib.Path(__file__).parent/'pack.json').read_text())
if s.count(anchor)!=1: raise SystemExit('Furniture SVG fallback anchor missing/ambiguous')
encoded=json.dumps(assets,separators=(',',':'))
s=s.replace(anchor,'const furnitureArtwork='+encoded+';\n'+anchor+'\n const artwork=furnitureArtwork[key]?.[String(v)];if(artwork)return artwork;')
p.write_text(s)
