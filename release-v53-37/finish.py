from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'game.html';s=p.read_text()
# Porcelain is the initial look for new players only, preserving every saved costume.
anchor="const saved=json('outfit','rose');"
assert s.count(anchor)==1
p.write_text(s.replace(anchor,"const saved=json('outfit','porcelainMira');",1))
for name in ['index.html','sw.js']:
 p=root/name;s=p.read_text();assert '53.36' in s
 p.write_text(s.replace('53.36','53.37'))
