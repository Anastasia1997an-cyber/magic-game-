from pathlib import Path
import sys
f=Path(sys.argv[1])/'game.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
replace('o?.dataset.pet&&window.CastleCareGaze?.wait(o,e.clientX,e.clientY),t.target!==o', 'window.CastleCareGaze?.waitFood(o?.dataset.pet?o:null,e.clientX,e.clientY),t.target!==o')
replace('foodDrag=null,window.CastleCareGaze?.end(e.target),e.ghost?.remove()', 'foodDrag=null,window.CastleCareGaze?.finishFood(),e.ghost?.remove()')
replace(" function hold(a,t){\n  if(!eligible(a)||weatherPetMode()||visiting()||!shade.hidden)return false;\n  // All awake pets wait while a portion is carried or selected, so a child does not have to chase them.\n  const waiting=(expectUntil.get(a.node)||0)>t||room.id==='kitchen'&&(!!foodDrag?.active||Number.isInteger(actionState?.food));",r''' /* PET_FOCUS_ONLY_V556: a food gesture belongs to exactly one animal. */
 let foodWatchTarget=null;
 function releaseFoodTarget(n,fast){if(!n)return;end(n);if(fast){expectUntil.delete(n);const a=actors.get(n.dataset.pet),now=performance.now();if(a&&a.node===n&&a.state==='idle'&&eligible(a))a.until=Math.min(a.until,now+180)}}
 function waitFood(n,x,y){
  if(foodWatchTarget!==n){releaseFoodTarget(foodWatchTarget,true);foodWatchTarget=n}
  if(n)wait(n,x,y);
 }
 function finishFood(){const n=foodWatchTarget;foodWatchTarget=null;releaseFoodTarget(n,false);}
 function hold(a,t){
  if(!eligible(a)||weatherPetMode()||visiting()||!shade.hidden)return false;
  // Only the pet under the held portion or the individual pet just moved waits.
  const waiting=(expectUntil.get(a.node)||0)>t||(room.id==='kitchen'&&foodDrag?.active&&foodWatchTarget===a.node);''')
replace('window.CastleCareGaze={look,end,clear:clearAll,wait,hold,drop,react};','window.CastleCareGaze={look,end,clear:clearAll,wait,waitFood,finishFood,hold,drop,react};')
f.write_text(s)
