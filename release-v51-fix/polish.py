"""Remove persistent animal labels; scale bedroom furnishings to the actual room board."""
from pathlib import Path
import sys
p=Path(sys.argv[1])
s=p.read_text()
anchor='</head>'
assert s.count(anchor)==1
css="""
<style id="castleBedroomAndNamesV511">
/* Names remain in the editor, accessible labels and pet chooser, not over live sprites. */
#stage :is(.pet[data-pet],.sleepPet,.petDancePet) > .characterSceneName,
#stage .castleNeedBubble .needPetName{display:none!important}
@media (max-width:1100px) and (orientation:portrait),(orientation:landscape) and (max-height:500px){
 /* Size by the actual game board, not the entire viewport. Keep both rows below the bed. */
 #world #stage[data-room=bedroom] .floatingBed{top:64%!important;height:56%!important;width:auto!important;max-width:64%!important;z-index:67!important}
 #world #stage[data-room=bedroom] .floatingNest{width:19%!important;max-width:19%!important;min-width:0!important;height:12.5%!important;z-index:89!important}
 #world #stage[data-room=bedroom] .floatingNest:is([data-nest="0"],[data-nest="1"],[data-nest="2"],[data-nest="3"]){top:80%!important}
 #world #stage[data-room=bedroom] .floatingNest:is([data-nest="4"],[data-nest="5"],[data-nest="6"],[data-nest="7"]){top:96%!important}
 #world #stage[data-room=bedroom] .floatingNest .hit{top:0!important;left:0!important;width:100%!important;height:100%!important;min-height:0!important}
}
</style>
"""
p.write_text(s.replace(anchor,css+anchor,1))
