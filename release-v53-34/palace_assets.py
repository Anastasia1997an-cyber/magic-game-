from pathlib import Path
import base64, json, hashlib, sys, io
from zipfile import ZipFile
D=Path(__file__).parent
def get_assets():
 m=json.loads((D/'assets-manifest.json').read_text())
 parts=sorted(D.glob('palace-assets-part-*.bin'))
 if parts:
  raw=b''.join(p.read_bytes() for p in parts)
  assert hashlib.sha256(raw).hexdigest()==m['zip_sha256']
  with ZipFile(io.BytesIO(raw)) as z:
   assert len(z.namelist())==len(set(z.namelist()))==len(m['files']) and set(z.namelist())==set(m['files'])
   src={n:z.read(n) for n in z.namelist()}
 else:src={p.name:p.read_bytes() for p in (D/'assets').glob('*.webp')}
 assert set(src)==set(m['files'])
 for n,b in src.items():
  assert '/' not in n and n.endswith('.webp') and hashlib.sha256(b).hexdigest()==m['files'][n],n
  assert b[:4]==b'RIFF' and b[8:12]==b'WEBP',n
 return src
def asset_map(s,src,offline=False):
 start=s.index('const ASSETS=')+len('const ASSETS=')
 obj,length=json.JSONDecoder().raw_decode(s[start:])
 for fn,data in src.items():
  key=Path(fn).stem
  if key=='royal_workstation_palace':key='royal_workstation'
  if offline:
   from PIL import Image
   im=Image.open(io.BytesIO(data));im.thumbnail((1060,720) if key=='royal_workstation' else (240,240),Image.Resampling.LANCZOS)
   out=io.BytesIO();im.save(out,format='WEBP',quality=69,method=4);data=out.getvalue()
   obj[key]='data:image/webp;base64,'+base64.b64encode(data).decode()
  else:obj[key]='./assets/'+fn
 for old,new in {'kitchen_whisk':'kitchen_royal_whisk','kitchen_ladle':'kitchen_royal_ladle','kitchen_spatula':'kitchen_royal_spatula','ingredient_bowl':'kitchen_royal_bowl'}.items():obj[old]=obj[new]
 result=s[:start]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[start+length:]
 return result.replace("art:'kitchen_modern_room'","art:'royal_workstation'",1)
if __name__=='__main__':
 root=Path(sys.argv[1]);src=get_assets()
 if root.is_file():root.write_text(asset_map(root.read_text(),src,True));sys.exit(0)
 p=root/'culture.html';p.write_text(asset_map(p.read_text(),src))
 for name,data in src.items():
  f=root/'assets'/name
  assert not f.exists() or f.read_bytes()==data,name
  f.write_bytes(data)
