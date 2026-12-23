"""Reset age play furniture gracefully and avoid duplicate playpen art."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
a="if(q){delete q.dataset.ellaInPen;if(!q.classList.contains('ellaDreamSleeping')&&!nurseryHeld)q.style.zIndex=String(Math.round(parseFloat(q.style.top)||80)+3);}"
b="if(q){const seated=q.dataset.ellaInPen==='true';delete q.dataset.ellaInPen;if(seated&&room.id==='nursery'&&q.isConnected&&!nurseryHeld){const b=babyState();if(b)positionBaby(q,...babyPos(stageOf(b,nowSafe()),false));}if(!q.classList.contains('ellaDreamSleeping')&&!nurseryHeld)q.style.zIndex=String(Math.round(parseFloat(q.style.top)||80)+3);}"
assert s.count(a)==1;s=s.replace(a,b)
a="nurseryShowAccessory('blocks',1500);"
assert s.count(a)==1;s=s.replace(a,"// The actual blocks already sit in the illustrated playpen; no duplicate miniature crib on her face.")
p.write_text(s)
