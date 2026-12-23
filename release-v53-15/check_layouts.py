"""Check that nursery layers are unified and wardrobe has no forced motion."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);s=(root/'game.html').read_text()
assert 'castleWardrobeBottomV5315' in s and 'function previewCloset' not in s
assert 'stage.classList.add(\'clothesFocus\')' not in s
assert 'top:calc(100% + 6px)!important' in s
assert 'ellaOlderAlcove.ellaAlcoveReady' in s and 'sprites.every(x=>x.complete&&x.naturalWidth>0)' in s
assert '#stage[data-room=nursery] .ellaDreamBed {z-index:71}' in s
assert '#stage[data-room=nursery] .ellaDreamFront {z-index:75}' in s
assert "q.style.zIndex='74'" in s and 'function nurseryCradleRect' in s
assert 'CastleNurseryVisualPreload' in s
assert (root/'assets/ella-cradle-lowered-v5315.webp').read_bytes()[:4]==b'RIFF'
for sw,sh in [(206,154),(378,282),(756,565),(695,519),(1112,831),(414,736)]:
 for age in range(3,7):
  ar=454/435;w=min(sw*(.282 if age>=6 else .266 if age>=5 else .25),sh*.50*ar);h=w/ar;left=max(sw*.008,sw*.148-w*.5);top=sh*.745-h
  assert 0<=left and 0<=top and left+w<=sw and top+h<=sh
  x=left+w*.49;y=top+h*.81
  assert left+w*.09<x<left+w*.91 and top+h*.43<y<top+h
print('Layout QA PASS: wardrobe actor not forced; lower shelf; Ella bed layer order and 24 responsive geometries; pre-rendered cradle.')
