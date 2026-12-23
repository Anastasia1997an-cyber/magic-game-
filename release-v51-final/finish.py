"""One real nonoverlapping playroom toolbar on large screens too, isolated care save."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(s.count(a),a)
 s=s.replace(a,b,1)
repl("const KEY='cloudCastle.careNeeds.v1';","const KEY='cloudCastle.careNeeds.v2',LEGACY_KEY='cloudCastle.careNeeds.v1';")
repl("const v=JSON.parse(localStorage.getItem(KEY));\n  if(!v||!Number.isFinite(v.clock)||v.clock<0)return make();","const v=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem(LEGACY_KEY));\n  if(!v||!Number.isFinite(v.clock)||v.clock<0)return make();")
repl("function ensure(id){\n return data.pets[id]??","save(); // persist migration once; older open tabs cannot overwrite the new timing key\nfunction ensure(id){\n return data.pets[id]??")
css="""
<style id="castleUnifiedPlayDockV514">
@media (orientation:landscape) and (min-height:511px),(orientation:portrait) and (min-width:1101px){
 #world #stage[data-room=pillows] .playControlDock{
  display:flex;position:absolute;z-index:114;top:calc(12px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);
  justify-content:center;align-items:center;gap:8px;width:max-content;max-width:96%;padding:5px 8px;box-sizing:border-box;
  background:#fff1e2e8;border:1px solid #fff3d4;border-radius:22px;box-shadow:0 4px 12px #825d7828;
 }
 #world #stage[data-room=pillows] .playControlDock :is(.toyBar,.toyZoneControls,.pillowBar){
  position:static!important;top:auto!important;bottom:auto!important;left:auto!important;right:auto!important;transform:none!important;
  width:auto!important;max-width:none!important;margin:0!important;gap:5px!important;padding:0!important;border:0;background:none;box-shadow:none;flex-wrap:nowrap!important;
 }
 #world #stage[data-room=pillows] .playControlDock .actionIcon{min-height:44px!important;height:44px!important;min-width:44px!important}
 #world #stage[data-room=pillows] .playControlDock .pillowBar .actionIcon{width:auto!important;min-width:105px!important;font-size:13px!important;gap:5px}
}
body[data-visiting] #world #stage[data-room=pillows] .playControlDock{display:none!important}
</style>
"""
repl('</head>',css+'</head>')
p.write_text(s)
