"""Share read-only scene metadata between the existing separate game modules."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(a,b,n=1):
 global s
 assert s.count(a)==n,(a[:120],s.count(a),n)
 s=s.replace(a,b)
replace("return GENERATED_SCENERY[roomId]?.[theme]||null;\n}\nfunction refreshGeneratedScenery", "return GENERATED_SCENERY[roomId]?.[theme]||null;\n}\n// Read-only geometry bridge for the separately scoped vanity and nursery modules.\nwindow.CastleGeneratedScenery=(id)=>generatedScenery(id);\nfunction refreshGeneratedScenery")
replace("if(roomId==='nursery'&&typeof updateNurseryThemeAnchors==='function')updateNurseryThemeAnchors();", "if(roomId==='nursery')window.CastleNurseryThemeAnchors?.();")
replace("typeof generatedScenery==='function'?generatedScenery('nursery'):null", "window.CastleGeneratedScenery?.('nursery')||null")
replace("function nurseryHot(x,y,w,h,title,act){", "window.CastleNurseryThemeAnchors=updateNurseryThemeAnchors;\nfunction nurseryHot(x,y,w,h,title,act){")
replace("typeof generatedScenery==='function'?generatedScenery('wardrobe')?.wardrobeFit:null", "window.CastleGeneratedScenery?.('wardrobe')?.wardrobeFit||null",2)
# A generated rim uses its own backdrop and clips; hide it while a child is carried, where no occlusion is necessary.
replace("</head>","<style>#stage[data-room=nursery]:has(.nurseryBaby.babyHeld) .nurseryCradleRim{display:none!important}</style></head>")
p.write_text(s)
