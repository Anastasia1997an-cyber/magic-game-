from pathlib import Path
import sys
root=Path(sys.argv[1]);f=root/'game.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
start=s.index('/* CARE_GAZE_V551');end=s.index('</script>',start);js=s[start:end]
a=js.index(' const petIdle=');b=js.index(' function clearNode',a)
core=(Path(__file__).parent/'pupil-core.js').read_text().replace('__IRIS_MAP__',(Path(__file__).parent/'iris-map.json').read_text())
new=js[:a]+core+js[b:]
new=new.replace('/* CARE_GAZE_V551 — only registered source sprite pixels, no artificial eye decals. */','/* CARE_GAZE_V554 — fixed eye, iris interior only, manually registered source pixels. */')
new=new.replace('s.dx+=(targetX-s.dx)*.49;s.dy+=(targetY-s.dy)*.49;', '''// Gentle tracking, little dead zone at the face centre, no whole-eye motion.
   const quietX=Math.abs(targetX)<.095?0:targetX,quietY=Math.abs(targetY)<.12?0:targetY;
   s.dx+=(quietX-s.dx)*.22;s.dy+=(quietY-s.dy)*.22;''')
new=new.replace('if(now-lastPaint<28)','if(now-lastPaint<33)')
new=new.replace('until:performance.now()+850','until:performance.now()+1100')
# Do not lean, scale or move the head/body when gaze follows a tool. Context reaction still works.
new=new.replace("  if(n.classList.contains('vanitySeated')&&!reduced.matches){animate(n,'vanityTouched',340)}\n",'')
assert 'vanityTouched' not in new and 'CARE_GAZE_V554' in new
s=s[:start]+new+s[end:]
# No transition on individual eye image; no transform. Existing cosmetics/bath/pet hooks stay untouched.
f.write_text(s)
