"""Advance all routes together."""
from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'index.html';s=p.read_text();assert s.count("const release='53.18'")==1;s=s.replace("const release='53.18'","const release='53.19'",1);p.write_text(s)
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=root/name;s=p.read_text();assert 'v=53.18' in s,name;p.write_text(s.replace('v=53.18','v=53.19'))
