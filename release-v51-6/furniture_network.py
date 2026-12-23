#!/usr/bin/env python3
"""Synchronize only allowlisted furniture choices from the host, using existing visit state."""
from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'game.html';s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b)
repl('{castleTheme:ownCastleTheme()}','{castleTheme:ownCastleTheme(),castleFurniture:ownFurnitureChoices()}')
repl('e.castleTheme=validCastleTheme(t.castleTheme),','e.castleTheme=validCastleTheme(t.castleTheme),e.castleFurniture=normalizeFurnitureChoices(t.castleFurniture),')
repl('function visitsHUD(e=!1){applyCastleTheme();','function visitsHUD(e=!1){applyCastleTheme();const variants=JSON.stringify(effectiveFurnitureChoices());if(visitsHUD.lastFurniture!==variants){visitsHUD.lastFurniture=variants;refreshFurnitureVariants();}')
repl('castleTheme:displayCastleTheme(),after:visit.after','castleTheme:displayCastleTheme(),castleFurniture:effectiveFurnitureChoices(),after:visit.after')
p.write_text(s)
p=root/'peer'/'visit-api.mjs';s=p.read_text()
keys="['slide','swing','sofa','chair','petbed','teapot','table','dreamBed','lamp','pillow','rug','chest','bath','mirror']"
repl("const castleTheme=x=>CASTLE_THEMES.has(x)?x:'rose';", "const castleTheme=x=>CASTLE_THEMES.has(x)?x:'rose';\nconst FURNITURE_KEYS="+keys+";\nconst castleFurniture=x=>Object.fromEntries(FURNITURE_KEYS.map(k=>[k,Number.isInteger(x?.[k])&&x[k]>=0&&x[k]<=2?x[k]:0]));")
repl('castleTheme:castleTheme(s.castleTheme),self:self(m)','castleTheme:castleTheme(s.castleTheme),castleFurniture:castleFurniture(s.castleFurniture),self:self(m)')
repl('castleTheme:castleTheme(d.castleTheme),celebrated:0','castleTheme:castleTheme(d.castleTheme),castleFurniture:castleFurniture(d.castleFurniture),celebrated:0')
repl('if(host&&d.castleTheme!==undefined)s.castleTheme=castleTheme(d.castleTheme);','if(host&&d.castleTheme!==undefined)s.castleTheme=castleTheme(d.castleTheme);\n       if(host&&d.castleFurniture!==undefined)s.castleFurniture=castleFurniture(d.castleFurniture);')
p.write_text(s)
for p,old,new in [(root/'peer'/'transport.mjs',"./visit-api.mjs?v=51.5","./visit-api.mjs?v=51.6"),(root/'index.html',"./peer/transport.mjs?v=51.5","./peer/transport.mjs?v=51.6")]:
 s=p.read_text();repl(old,new);p.write_text(s)
