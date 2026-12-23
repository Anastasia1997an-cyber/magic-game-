"""Keep every internal module on release 53.15, without changing save origin."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);version='53.15'
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=root/name;s=p.read_text();p.write_text(s.replace('v=53.14','v='+version))
p=root/'index.html';s=p.read_text();assert s.count("const release='53.14'")==1;s=s.replace("const release='53.14'","const release='"+version+"'",1);p.write_text(s)
assert 'href="game.html?v=53.15"' in (root/'zoo.html').read_text()
assert 'game|art|sound|school|zoo' in s
