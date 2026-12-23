"""Validate the new module, routes, executable JavaScript, and media before deploy."""
from pathlib import Path
from html.parser import HTMLParser
import hashlib,sys,tempfile,subprocess,re
root=Path(sys.argv[1]); zoo=(root/'zoo.html').read_text(); main=(root/'game.html').read_text(); idx=(root/'index.html').read_text()
assert 'id:"zoo",title:"Сказочный зоопарк",url:"zoo.html"' in main
assert "module:'zoo.html'" in main and "zoo:'zoo.html'" in idx
assert 'game|art|sound|school|zoo' in idx and "const release='53.14'" in idx
assert 'href="game.html?v=53.14"' in zoo
for x in ('mammoth','scene','pet','feed','play','learn','closeFact','fact','bubble'):
 assert zoo.count('id="'+x+'"')==1,x
for n in ('zoo-mammoth.webp','zoo-north-meadow.webp'):
 raw=(root/'assets'/n).read_bytes();assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP' and n in zoo and len(raw)<400_000,n
assert 'localStorage' not in zoo and 'indexedDB' not in zoo and 'fetch(' not in zoo and 'http://' not in zoo
js=re.search(r'<script>(.*?)</script>',zoo,re.S)[1]
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'script.js';p.write_text(js);subprocess.run(['node','--check',str(p)],check=True)
 subprocess.run(['node',str(Path(__file__).with_name('test_zoo.cjs')),str(p)],check=True)
print('Zoo QA PASS: 2 images, 5 actions, isolated save state, shell route, storybook and mini-game paths.')
