"""Clear, gentle princess eating and sad voice reactions; no gameplay-state changes."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(a,b):
 global s
 n=s.count(a);assert n==1,(a,n);s=s.replace(a,b,1)
replace('"princess-sigh":"./assets/4c4049d0365871e42424ecab4adeae08e0a9a485dac210537723074560a2052f.mp3"','"princess-sigh":"./assets/princess-sigh-v523.mp3"')
replace('"princess-pleased":"./assets/bfa2107c76d8dc31f50ead02532a7eff44cd865bf080198a470f52bf2882d983.mp3"','"princess-pleased":"./assets/princess-yum-v523.mp3"')
replace("a.volume=who==='ella'?.29:kind==='giggle'?.52:.32;reactionAudio=a;", "a.volume=who==='ella'?.29:kind==='sigh'?.43:kind==='pleased'?.55:.52;reactionAudio=a;")
p.write_text(s)
