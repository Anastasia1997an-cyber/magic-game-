from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text();assert s.count('</head>')==1
old='heroY=(g.top+g.height*(small?.68:.72)-r.top)/r.height*100;';assert s.count(old)==1;s=s.replace(old,'heroY=(g.top+g.height*(small?.80:.84)-r.top)/r.height*100;')
s=s.replace('</head>','''<style id="generatedLampAlignment">
/* New tall generated lanterns have their glass at the top; the old floor-lamp cutout
   belongs only to the original sprite. Keep the existing touch guard/toggle unchanged. */
#stage .glassFloorLamp:has(img.furnitureVariantApplied) .floorLantern{display:none!important}
#stage .glassFloorLamp:has(img.furnitureVariantApplied) .piece::after{content:'';position:absolute;left:25%;right:19%;top:13%;height:23%;border-radius:50%;pointer-events:none;background:radial-gradient(ellipse,#fff5c85f 0%,#ffdd9c30 42%,transparent 73%);opacity:.75;mix-blend-mode:screen;z-index:2}
#stage .glassFloorLamp[aria-pressed=false]:has(img.furnitureVariantApplied) .piece::after{background:radial-gradient(ellipse,#56435990 0%,#5643593b 44%,transparent 74%);mix-blend-mode:multiply;opacity:.85}
#stage[data-phase=night] .glassFloorLamp[aria-pressed=true]:has(img.furnitureVariantApplied) .piece::after{background:radial-gradient(ellipse,#fff9bdad 0%,#ffd58d45 49%,transparent 78%);opacity:1;filter:drop-shadow(0 0 7px #ffd58f80)}
/* Cabinet icon art may have a large intrinsic size; constrain it to the actual touch tile. */
#stage[data-room=nursery] .nurseryToolButton{position:relative;overflow:hidden!important;display:block!important;box-sizing:border-box}
#stage[data-room=nursery] .nurseryToolButton .nurseryToolArt{position:absolute!important;inset:2px!important;width:auto!important;height:auto!important;min-width:0!important;min-height:0!important;overflow:hidden!important;display:block!important}
#stage[data-room=nursery] .nurseryToolButton .nurseryToolArt :is(img,svg){position:absolute!important;inset:0!important;max-width:100%!important;max-height:100%!important;width:100%!important;height:100%!important;object-fit:contain!important}
</style></head>''');p.write_text(s)
