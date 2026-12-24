#!/usr/bin/env python3
"""Add the standalone choir director to the existing sound studio in a release site."""
from pathlib import Path
import sys
here=Path(__file__).resolve().parent
dest=Path(sys.argv[1]) if len(sys.argv)>1 else Path('integrated59/site')
dest=dest/'sound.html' if dest.is_dir() else dest
s=dest.read_text()
if 'CLOUD_CHOIR_V1' in s:
    print('Cloud choir already installed');sys.exit(0)
css=(here/'choir.css').read_text();js=(here/'choir.js').read_text();html=(here/'choir.html').read_text()
anchor='<button id="liveRecord" class="ctl" aria-pressed="false">● Запись песни</button>'
assert s.count(anchor)==1,'Transport anchor not found'
s=s.replace(anchor,anchor+'<button id="cloudChoirOpen" class="ctl" type="button">♬ Хор облаков</button>',1)
assert s.count('</head>')==1 and s.count('</body>')==1
s=s.replace('</head>','<style>'+css+'</style></head>',1)
s=s.replace('</body>',html+'<script>'+js+'</script></body>',1)
dest.write_text(s)
print('Cloud choir installed:',dest)
