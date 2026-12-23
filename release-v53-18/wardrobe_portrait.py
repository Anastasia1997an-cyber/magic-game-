"""Keep the complete wardrobe shelf visible, without resizing the tablet room."""
from pathlib import Path
import sys
root=Path(sys.argv[1]); p=root/'game.html'; s=p.read_text()
assert 'castleWardrobeLabelFixV5316' in s and 'Tablet portrait uses exactly' in s
css='''<style id="castleWardrobePortraitV5318">
/* V53.18: the older #stage.clothesOpen selector was more specific and left a
   108px cap on the whole tray. Override that exact selector on portrait tablets.
   The room keeps its normal dimensions, regardless of cupboard state. */
@media (min-width:601px) and (max-width:1100px) and (orientation:portrait){
 #world #stage[data-room=wardrobe].clothesOpen .wardrobePlay{
   top:max(0px,min(calc(100% + 6px),calc(100dvh - var(--m-board-top) - 180px - 122px - env(safe-area-inset-bottom,0px))))!important;
   bottom:auto!important;height:auto!important;max-height:none!important;min-height:0;
   overflow:visible!important;
 }
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack{
   height:auto!important;min-height:86px!important;max-height:none!important;
   align-items:stretch;flex-shrink:0;overflow-x:auto!important;overflow-y:hidden!important;
 }
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile{
   flex:0 0 94px!important;box-sizing:border-box;height:auto!important;min-height:84px!important;
   grid-template-rows:40px auto;align-content:center;align-items:center;
   padding:3px;gap:2px;
 }
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile small{
   font-size:11px;line-height:13px;min-height:13px;height:auto;white-space:normal;
   overflow-wrap:break-word;max-width:100%;text-align:center;
 }
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorNudge{min-height:84px}
}
</style>'''
assert s.count('</head>')==1 and 'castleWardrobePortraitV5318' not in s
p.write_text(s.replace('</head>',css+'\n</head>',1))
