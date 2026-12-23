from pathlib import Path
import base64, json, hashlib, sys, io
from zipfile import ZipFile
D=Path(__file__).parent
def get_assets():
 manifest=json.loads((D/'assets-manifest.json').read_text())
 parts=sorted(D.glob('royal-assets-part-*.bin'))
 if parts:
  raw=b''.join(p.read_bytes() for p in parts)
  assert hashlib.sha256(raw).hexdigest()==manifest['zip_sha256']
  with ZipFile(io.BytesIO(raw)) as z:
   assert len(z.namelist())==len(set(z.namelist()))==len(manifest['files']) and set(z.namelist())==set(manifest['files'])
   src={name:z.read(name) for name in z.namelist()}
 else:src={p.name:p.read_bytes() for p in (D/'assets').glob('*.webp')}
 assert set(src)==set(manifest['files'])
 for name,data in src.items():
  assert '/' not in name and name.endswith('.webp') and hashlib.sha256(data).hexdigest()==manifest['files'][name],name
  assert data[:4]==b'RIFF' and data[8:12]==b'WEBP',name
 return src
def asset_map(s,src,offline=False):
 start=s.index('const ASSETS=')+len('const ASSETS=')
 obj,length=json.JSONDecoder().raw_decode(s[start:])
 for fn,data in src.items():
  key=Path(fn).stem
  if offline:
   from PIL import Image
   im=Image.open(io.BytesIO(data)); maxsz=(1060,720) if key=='royal_workstation' else (300,300)
   im.thumbnail(maxsz,Image.Resampling.LANCZOS)
   out=io.BytesIO();im.save(out,format='WEBP',quality=69,method=4);data=out.getvalue()
   obj[key]='data:image/webp;base64,'+base64.b64encode(data).decode()
  else:obj[key]='./assets/'+fn
  if key.endswith('_3'):
   dish=key[:-2]
   if dish.startswith('royal_'):obj['dish_'+dish]=obj[key]
   else:obj['food_'+dish]=obj[key]
 return s[:start]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[start+length:]
if __name__=='__main__':
 root=Path(sys.argv[1]); src=get_assets()
 if root.is_file():root.write_text(asset_map(root.read_text(),src,True));sys.exit(0)
 p=root/'culture.html';p.write_text(asset_map(p.read_text(),src))
 for name,data in src.items():
  f=root/'assets'/name
  assert not f.exists() or f.read_bytes()==data,name
  f.write_bytes(data)
