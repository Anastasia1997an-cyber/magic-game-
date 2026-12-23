#!/usr/bin/env python3
"""Add the newly illustrated luxury purple/rainbow living furniture to existing artwork variants."""
from pathlib import Path
import json,re,sys
p=Path(sys.argv[1]);s=p.read_text();pack=json.loads(Path(__file__).with_name('living_pack.json').read_text())
m=re.search(r'const furnitureArtwork=(\{[^\n]*\});',s)
if not m:raise SystemExit('Missing base furnitureArtwork map')
orig=json.loads(m.group(1))
for k,vs in pack.items():
    orig.setdefault(k,{}).update(vs)
s=s[:m.start(1)]+json.dumps(orig,separators=(',',':'))+s[m.end(1):]
# Lamp artwork has individual glass centers; retain existing on/off controls and align soft glows.
css='''<style id="royalLivingGlow">
#stage .glassFloorLamp:has(img[src*="furniture-v52-lamp-1.webp"]) .piece::after {left:12%;right:42%;top:21%;height:25%}
#stage .glassFloorLamp:has(img[src*="furniture-v52-lamp-2.webp"]) .piece::after {left:29%;right:25%;top:18%;height:24%}
</style>'''
if '</head>' not in s:raise SystemExit('Missing head')
s=s.replace('</head>',css+'</head>',1)
p.write_text(s)
