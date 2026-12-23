from pathlib import Path
import base64,json,re,sys
D=Path(__file__).parent
def asset_map(s,name,ext,offline):
  start=s.index('const '+name+'=')+len('const '+name+'=')
  obj,length=json.JSONDecoder().raw_decode(s[start:])
  for f in (D/'assets').glob('*.'+ext):
    if ext=='webp':key=f.stem.replace('culture-','').replace('-','_')
    else:key=f.stem.removeprefix('culture-kitchen-')
    mime='image/webp' if ext=='webp' else 'audio/mpeg'
    obj[key]=('data:'+mime+';base64,'+base64.b64encode(f.read_bytes()).decode()) if offline else './assets/'+f.name
  return s[:start]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[start+length:]
def patch_culture(s,offline=False):
 old_start=s.index("/* Offline children's cooking play.")
 old_end=s.index('renderHome();',old_start)
 new=(D/'kitchen.js').read_text()
 s=s[:old_start]+new+'\n'+s[old_end:]
 s=asset_map(s,'ASSETS','webp',offline)
 s=asset_map(s,'KITCHEN_AUDIO','mp3',offline)
 return s.replace('v=53.25','v=53.26')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():
  root.write_text(patch_culture(root.read_text(),True));sys.exit(0)
 p=root/'culture.html';p.write_text(patch_culture(p.read_text()))
 for src in (D/'assets').glob('*'):
  if src.suffix in ('.mp3','.webp'):(root/'assets'/src.name).write_bytes(src.read_bytes())
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.25'","const release='53.26'").replace('v=53.25','v=53.26'))
