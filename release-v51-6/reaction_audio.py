"""Use a naturally recorded short, CC0 chuckle instead of a surprised brushing sound."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(a,b):
 global s
 if s.count(a)!=1: raise SystemExit(f'Expected one {a[:80]} found {s.count(a)}')
 s=s.replace(a,b,1)
replace('"princess-giggle":"./assets/72ddf3613b12cfe24f623c859a7c4e3ff7c907d7a06be5f4663bf04a413622be.mp3"','"princess-giggle":"./assets/princess-giggle-v516.mp3"')
replace("kind=k==='brush'?'pleased':k==='food'?'pleased':'giggle'", "kind=k==='food'?'pleased':'giggle'")
replace("a.volume=who==='ella'?.29:.32;reactionAudio=a;", "a.volume=who==='ella'?.29:kind==='giggle'?.52:.32;reactionAudio=a;")
p.write_text(s)
