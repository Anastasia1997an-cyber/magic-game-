"""Install detailed generated royal swing art without touching the actual hinge, riding pose or motion."""
from pathlib import Path
import sys,json
p=Path(sys.argv[1]);s=p.read_text()
a="function furnitureSvg(key,v){"
assert s.count(a)==1,'swing image resolver is missing or ambiguous'
m={k:{str(v):f'./assets/royal-swing-{v}-{k}.webp' for v in [1,2]} for k in ['swingFrame','swingRopes']}
s=s.replace(a,'Object.assign(furnitureArtwork,'+json.dumps(m,separators=(',',':'))+');\n'+a,1)
p.write_text(s)
