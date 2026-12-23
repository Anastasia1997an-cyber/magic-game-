from pathlib import Path
import sys,subprocess,re,tempfile
root=Path(sys.argv[1]);here=Path(__file__).parent
p=root/'zoo.html';s=p.read_text();assert 'mammoth-motion-v5315' in s;assert 'walkA' in s and 'reach' in s and 'chew' in s
for n in ('','-walk-a','-walk-b','-reach','-bite','-chew'):
 b=(root/'assets'/f'zoo-mammoth{n}.webp').read_bytes();assert b[:4]==b'RIFF' and b[8:12]==b'WEBP' and len(b)<100_000
assert 'localStorage' not in s and 'indexedDB' not in s
js=re.search(r'<script>(.*?)</script>',s,re.S)[1]
with tempfile.TemporaryDirectory() as d:
 p=Path(d)/'script.js';p.write_text(js);subprocess.run(['node','--check',str(p)],check=True);subprocess.run(['node',str(here/'test_mammoth.cjs'),str(p)],check=True)
print('Mammoth PASS: 6 sprite phases, no storage writes, animation and interaction logic.')
