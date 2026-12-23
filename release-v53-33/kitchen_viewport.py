from pathlib import Path
import sys
CSS="""<style id="royal-kitchen-viewport">
/* Preserve the same scene proportions and use one compact navigation row. */
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .roomHeader {
  position:absolute; top:3px; left:8px; z-index:11; margin:0;
}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .topbar {
  position:static; min-height:34px; padding:3px 8px; margin:0;
}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .shell{padding-top:0}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene {
  width:min(100%,max(300px,calc((100dvh - 310px) * 1.5)));
  height:auto;aspect-ratio:3/2;
}
.cultureKitchen .ckPanel {max-width:980px;width:100%;margin-inline:auto;padding:6px 9px!important}
.cultureKitchen .ckPanel .ckPanelTitle{margin:0 0 3px;font-size:16px}
.cultureKitchen .ckPanel .ckSteps{margin:0 0 4px;gap:4px}
.cultureKitchen .ckPanel .ckStep{padding:3px 6px}
.cultureKitchen .ckPanel h3{margin:2px 0;font-size:16px}
.cultureKitchen .ckPanel p{margin:2px 0;font-size:13px;line-height:1.28}
.cultureKitchen .ckPanel .ckIngredient{min-height:70px;padding:3px!important;}
.cultureKitchen .ckPanel .ckIngredientArt{height:43px;max-width:60px;}
.cultureKitchen .ckPanel .ckLive{min-height:0}
.cultureKitchen .ckPanel .ckFacts{margin-top:3px;padding:3px 6px}
.cultureKitchen .ckPanel .ckFacts details{font-size:11px}
.cultureKitchen .ckPanel .controls{margin-top:3px}
.cultureKitchen .ckPanel button.secondary,.cultureKitchen .ckPanel button.primary{min-height:34px;padding:5px 10px}
.cultureKitchen .ckPanel .ckGuests{margin:4px 0}
.cultureKitchen .ckKitchenScene>.ckMira{
 left:40.5%;bottom:40%;width:21%;height:43%;object-fit:contain;object-position:center bottom;
 clip-path:inset(0 0 35% 0);filter:drop-shadow(0 2px 3px #624d4220);
}
.cultureKitchen .ckMiraFallback{left:40.5%;bottom:55%}
.cultureKitchen .ckBowl.ckSpriteSlot{left:25%;top:48%;width:32%;height:25%}
.cultureKitchen .ckActionZone.ckHasSprite{left:25%;top:46%;width:32%;height:27%}
.cultureKitchen .ckActionZone.ckHasSprite.ckSlot-right{left:62%;top:43%;width:34%;height:27%}
@media (orientation:portrait) and (max-width:650px){
 body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene{width:100%}
 .cultureKitchen .ckPanel .ckStep{font-size:10px}
}
@media (orientation:landscape) and (max-height:620px){
 body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene{
   width:min(100%,max(220px,calc((100dvh - 205px)*1.5)));
 }
 .cultureKitchen .ckPanel .ckPanelTitle{font-size:14px}
 .cultureKitchen .ckPanel .ckFacts{display:none}
 .cultureKitchen .ckPanel .ckIngredient{min-height:58px}
 .cultureKitchen .ckPanel .ckIngredientArt{height:32px}
 .cultureKitchen .ckPanel .ckSteps{margin:0 0 1px}
 .cultureKitchen .ckPanel .ckStep{padding:1px 5px}
 .cultureKitchen .ckPanel .ckLive{font-size:10px}
 .cultureKitchen .ckPanel .ckScrollIngredients{font-size:18px}
}
</style>"""
def version(s):return s.replace("const release='53.32'","const release='53.33'").replace('v=53.32','v=53.33')
def patch(p):
 s=p.read_text()
 if "royal-kitchen-viewport" not in s and "culture-royal-kitchen-shell" in s:
  s=s.replace('</head>',CSS+'</head>',1)
 p.write_text(version(s))
if __name__=='__main__':
 p=Path(sys.argv[1])
 if p.is_file():patch(p)
 else:
  for name in ('index.html','game.html','culture.html','art.html','sound.html','school.html','zoo.html'):patch(p/name)
