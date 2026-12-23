#!/usr/bin/env python3
"""Keep generated wardrobe furniture visible and all dressing interactions active."""
from pathlib import Path
import sys
p=Path(sys.argv[1]); s=p.read_text()
def replace(old,new):
 global s
 n=s.count(old)
 if n!=1: raise RuntimeError(f'expected one wardrobe anchor, got {n}: {old[:80]}')
 s=s.replace(old,new,1)
replace("if(base&&base.src!==asset.closed.url)base.src=asset.closed.url;", "if(base&&!base.getAttribute('data-generated-scenery')&&base.src!==asset.closed.url)base.src=asset.closed.url;")
# Geometry can be calibrated independently for each generated wardrobe. Rose remains unchanged.
replace("const x=(g.x+g.w*.837)/w*100,y=(g.y+g.h*(hemOnly?.586:.636))/h*100;", "const fit=typeof generatedScenery==='function'?generatedScenery('wardrobe')?.wardrobeFit:null;const x=(g.x+g.w*(fit?.seatX??.837))/w*100,y=(g.y+g.h*(hemOnly?(fit?.hemY??.586):(fit?.feetY??.636)))/h*100;")
replace("const closetVisible=box(v.closetHot,g,.018,.13,.255,.49);\n const stoolVisible=box(v.stoolHot,g,.778,.51,.125,.129);\n const drawerVisible=box(v.drawerHot,g,.875,.462,.071,.078);", "const fit=typeof generatedScenery==='function'?generatedScenery('wardrobe')?.wardrobeFit:null;\n const closetVisible=box(v.closetHot,g,...(fit?.closet||[.018,.13,.255,.49]));\n const stoolVisible=box(v.stoolHot,g,...(fit?.stool||[.778,.51,.125,.129]));\n const drawerVisible=box(v.drawerHot,g,...(fit?.drawer||[.875,.462,.071,.078]));")
# Keep panel functionality and the visual interaction cue, without overlaying pink crops.
replace("v.wardrobePatch.hidden=!v.clothes;v.drawerPatch.hidden=!v.drawer;", "const themed=stage.querySelector('.paintBackdrop')?.getAttribute('data-generated-scenery');\n v.wardrobePatch.hidden=!v.clothes||themed;v.drawerPatch.hidden=!v.drawer||themed;\n v.closetHot.classList.toggle('themedOpen',!!themed&&v.clothes);v.drawerHot.classList.toggle('themedOpen',!!themed&&v.drawer);")
replace("window.CastleVanity={mount,reset,refresh(){if(active())layout();}};", "window.CastleVanity={mount,reset,refresh(){if(active())layout();},syncBackdrop(){if(!active())return;const base=stage.querySelector('.paintBackdrop');if(base&&!base.getAttribute('data-generated-scenery')&&base.getAttribute('src')!==asset.closed.url)base.src=asset.closed.url;layout();}};")
css='''\n<style id="wardrobeThemeGenerated">\n#stage[data-room=wardrobe] .vanityHotspot.themedOpen{border:1.5px solid #fff4bb!important;box-shadow:inset 0 0 18px #fffae155,0 0 10px #e6c5769e!important;animation:themedWardOpen .35s ease-out both;background:transparent!important;border-radius:20px}\n#stage[data-room=wardrobe] .vanityHotspot.themedOpen .vanityCue{color:#ffebaf;text-shadow:0 2px 6px #806b56;opacity:1}\n@keyframes themedWardOpen{0%{opacity:.3}65%{opacity:1}100%{opacity:.85}}\n/* When a fresh theme is chosen without remounting the room, never allow the old rose overlays to flash. */\n#stage[data-room=wardrobe]:has(.paintBackdrop[data-generated-scenery]:not([data-generated-scenery=""])) .vanityRoomOverlay{display:none!important}\n</style>\n'''
replace('</head>',css+'</head>')
p.write_text(s)
