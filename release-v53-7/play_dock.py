from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
a='</head>'
assert s.count(a)==1
style="""<style id="castlePlayDockClearPetsV537">
/* Keep all playroom tools beneath the global pet notebook, not behind it. */
@media (orientation:landscape) and (min-height:511px),(orientation:portrait) and (min-width:1101px){
 #world #stage[data-room=pillows] .playControlDock{top:calc(65px + env(safe-area-inset-top,0px))!important}
}
</style>"""
p.write_text(s.replace(a,style+a))
