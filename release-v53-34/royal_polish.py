from pathlib import Path
import sys
CSS="""<style id="royal-kitchen-palace-refinement">
/* Explicit positioning avoids intrinsic image size extending a grid track. */
.cultureKitchen .ckSpriteSlot>.ckStageSprite,.cultureKitchen .ckSpriteActive>.ckStageSprite{
 position:absolute;inset:0;width:100%;height:100%;min-height:0;min-width:0;max-height:100%;max-width:100%;
 object-fit:contain;object-position:center;
}
.cultureKitchen .ckSpriteActive{min-width:0;min-height:0;overflow:visible}
.cultureKitchen .ckMenuBottom{max-width:980px;width:100%;margin-inline:auto;margin-top:3px}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene{
 width:min(100%,max(300px,calc((100dvh - 350px)*1.5)));
}
@media (orientation:portrait) and (max-width:650px){
 body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene{width:100%}
}
@media (orientation:landscape) and (max-height:620px){
 body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene{
 width:min(100%,max(220px,calc((100dvh - 205px)*1.5)));
 }
}
</style>"""
def update_version(s):return s.replace("const release='53.33'","const release='53.34'").replace('v=53.33','v=53.34')
def patch(p):
 s=p.read_text()
 if "royal-kitchen-viewport" in s and "royal-kitchen-palace-refinement" not in s:s=s.replace('</head>',CSS+'</head>',1)
 p.write_text(update_version(s))
if __name__=='__main__':
 p=Path(sys.argv[1])
 if p.is_file():patch(p)
 else:
  for name in ('index.html','game.html','culture.html','art.html','sound.html','school.html','zoo.html'):patch(p/name)
