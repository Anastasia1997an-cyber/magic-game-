from pathlib import Path
import base64, json, hashlib, re, sys, io
from zipfile import ZipFile
D=Path(__file__).parent
ALIASES={
 'customer_mira':'./assets/culture-hero.webp',
 'customer_nanny':'./assets/nanny-idle-v50.webp',
 'customer_friend1':'./assets/5a6da15c55a8a1e92042ab3fb7bddb7d3b95530e5885f309f32b247520ece991.webp',
 'customer_friend2':'./assets/fd5e786078f824491ce765710262dcc29bdb219ec7990b6c70e592b299a08196.webp',
 'customer_cat':'./assets/a412d67e3dbb712923919f6dd9764c9086f3bcb9adc45199127060034fe7b7ca.webp',
 'customer_dog':'./assets/c3644b5b434a01626e19c2f3646663a3a71214d18f8750c37daa31f470ff6bb1.webp',
 'customer_rabbit':'./assets/e952cb3ad87aa8b86ecf22ab267660a9f054d2454a91656db28e7b47b4518c2f.webp',
 'customer_horse':'./assets/6524244be737bd8f1f7d1314d0ba8a123f669cf9571aa28effd850b22d76dc6a.webp',
 'customer_sheep':'./assets/011a1db7dc6a7b3331c6490a7ef1ea60f740bae4dac3628ec873385f7e8fe58b.webp',
 'customer_pony':'./assets/f21ca27724f479fa487f092bc5244723a1335a038b3e265bc5efc693953bdac3.webp',
 'ingredient_water':'./assets/e3614e4253d012caa87c381b508ab5fcf29d005b0784206f3965fe0a65751f5b.webp',
}
def get_assets():
 manifest=json.loads((D/'assets-manifest.json').read_text())
 parts=sorted(D.glob('studio-assets-part-*.bin'))
 if parts:
  raw=b''.join(p.read_bytes() for p in parts)
  assert hashlib.sha256(raw).hexdigest()==manifest['zip_sha256']
  with ZipFile(io.BytesIO(raw)) as z:
   assert len(z.namelist())==len(set(z.namelist()))==len(manifest['files']) and set(z.namelist())==set(manifest['files'])
   src={name:z.read(name) for name in z.namelist()}
 else:src={p.name:p.read_bytes() for p in (D/'assets').iterdir() if p.suffix in ('.mp3','.webp')}
 assert set(src)==set(manifest['files'])
 for name,data in src.items():
  assert re.fullmatch(r'culture-[A-Za-z0-9-]+\.(webp|mp3)',name),name
  assert hashlib.sha256(data).hexdigest()==manifest['files'][name],name
  if name.endswith('.webp'):assert data[:4]==b'RIFF' and data[8:12]==b'WEBP',name
 return src
def asset_map(s,name,ext,offline,base,src):
 start=s.index('const '+name+'=')+len('const '+name+'=')
 obj,length=json.JSONDecoder().raw_decode(s[start:])
 for fn,data in src.items():
  if not fn.endswith('.'+ext):continue
  if ext=='webp':key=Path(fn).stem.replace('culture-','').replace('-','_')
  else:key=Path(fn).stem.removeprefix('culture-kitchen-')
  mime='image/webp' if ext=='webp' else 'audio/mpeg'
  obj[key]=('data:'+mime+';base64,'+base64.b64encode(data).decode()) if offline else './assets/'+fn
 if name=='ASSETS':
  for k,v in ALIASES.items():
   f=base/v[2:];assert f.exists(),f
   obj[k]='data:image/webp;base64,'+base64.b64encode(f.read_bytes()).decode() if offline else v
  obj['ingredient_noodles']=obj['ingredient_pasta']
  obj['kitchen_modern_counter']=obj['kitchen_counter']
 return s[:start]+json.dumps(obj,ensure_ascii=False,separators=(',',':'))+s[start+length:]
def patch_culture(s,offline,base,src):
 start=s.index("/* Offline children's cooking play.")
 end=s.index('renderHome();',start)
 new=(D/'kitchen.js').read_text()
 s=s[:start]+new+'\n'+s[end:]
 s=asset_map(s,'ASSETS','webp',offline,base,src)
 s=asset_map(s,'KITCHEN_AUDIO','mp3',offline,base,src)
 s=s.replace("name:'Кухня народов',desc:'Приготовь виртуальное угощение и порадуй гостей.'","name:'Королевская кухня',desc:'Приготовь вкусное блюдо и порадуй гостей.'")
 s=s.replace("art:'kitchen_room'","art:'kitchen_modern_room'",1)
 s=s.replace("<h2>Кухня народов</h2>","<h2>Королевская кухня</h2>").replace("v=53.27","v=53.28")
 s=s.replace("renderHome();","renderHome();\nif(new URLSearchParams(location.search).get('room')==='kitchen')openRoom('kitchen');",1)
 return s
if __name__=='__main__':
 root=Path(sys.argv[1]);src=get_assets()
 if root.is_file():
  base=Path(sys.argv[2]);root.write_text(patch_culture(root.read_text(),True,base,src));sys.exit(0)
 p=root/'culture.html';p.write_text(patch_culture(p.read_text(),False,root,src))
 for name,data in src.items():
  f=root/'assets'/name
  assert not f.exists() or f.read_bytes()==data,name
  f.write_bytes(data)
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text()
  if name=='game.html':
   anchor='{id:"culture",title:"Мир традиций",url:"culture.html",kind:"games",built:!0}'
   assert s.count(anchor)==1
   s=s.replace(anchor,anchor+', {id:"cook",title:"Королевская кухня",url:"culture.html?room=kitchen",kind:"games",built:!0}',1)
   anchor='if(a.id==="culture"){const pic=el("img");'
   assert s.count(anchor)==1
   s=s.replace(anchor,'if(a.id==="cook"){const pic=el("img");pic.src="assets/culture-dish-cupcake.webp";pic.alt="";pic.draggable=false;const label=el("small");label.textContent="Кухня";r.replaceChildren(pic,label);r.setAttribute("aria-label",a.title)}else '+anchor,1)
  p.write_text(s.replace("const release='53.27'","const release='53.28'").replace('v=53.27','v=53.28'))
