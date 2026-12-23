"""Install only the checksum-verified generated cultural assets into the staged site."""
import sys,json,hashlib
from pathlib import Path
from zipfile import ZipFile
root=Path(sys.argv[1]);release=Path(__file__).parent
manifest=json.loads((release/'assets-manifest.json').read_text())
raw=b''.join(p.read_bytes() for p in sorted(release.glob('culture-assets-part-*.bin')))
assert hashlib.sha256(raw).hexdigest()=='f96436c69ff8bf19cd0ee7f4cb7967333d3152cfdd80f22708fcbaf14deedca7'
from io import BytesIO
with ZipFile(BytesIO(raw)) as z:
 names=z.namelist();assert len(names)==len(set(names))==len(manifest)==31 and set(names)==set(manifest)
 for name in names:
  import re
  assert re.fullmatch(r'culture-[A-Za-z0-9-]+\.webp',name),name
  data=z.read(name);assert hashlib.sha256(data).hexdigest()==manifest[name] and data[:4]==b'RIFF' and data[8:12]==b'WEBP'
  p=root/'assets'/name
  assert not p.exists() or p.read_bytes()==data
  p.write_bytes(data)
(root/'culture.html').write_bytes((release/'culture.html').read_bytes())
print('Installed verified culture module + 31 assets')
