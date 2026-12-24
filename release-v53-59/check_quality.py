"""Release quality gate: validate all executable scripts and referenced critical game media.
Use --structure-only for an incomplete local development fixture; published builds always
check actual media bytes. No network, accounts, or player data are used.
"""
from pathlib import Path
from html.parser import HTMLParser
import base64, json, re, subprocess, sys, tempfile, xml.etree.ElementTree as ET
root=Path(sys.argv[1])
structure='--structure-only' in sys.argv[2:]
names=('index','game','art','sound','school')
docs={n:(root/(n+'.html')).read_text() for n in names}
class HTML(HTMLParser):
 def __init__(self):super().__init__(convert_charrefs=False);self.scripts=[];self.images=[];self.current=None
 def handle_starttag(self,tag,attrs):
  q=dict(attrs)
  if tag=='script':self.current=(q,[])
  if tag=='img':self.images.append(q)
 def handle_data(self,data):
  if self.current is not None:self.current[1].append(data)
 def handle_endtag(self,tag):
  if tag=='script' and self.current is not None:
   a,b=self.current;self.scripts.append((a,''.join(b)));self.current=None
def parse(src):
 h=HTML();h.feed(src);return h
tables={n:parse(s) for n,s in docs.items()}
script_count=0
with tempfile.TemporaryDirectory() as tmp:
 t=Path(tmp)
 for name,html in tables.items():
  for i,(a,js) in enumerate(html.scripts):
   kind=a.get('type','').lower()
   if a.get('src') or kind not in ('','text/javascript','application/javascript','module') or not js.strip():continue
   f=t/(f'{name}-{i}'+('.mjs' if kind=='module' else '.js'));f.write_text(js)
   subprocess.run(['node','--check',str(f)],check=True,capture_output=True)
   script_count+=1
 for name in ('national-costumes','world-costumes'):
  subprocess.run(['node','--check',str(root/(name+'.js'))],check=True,capture_output=True)
 # Evaluate only the known metadata-only registries in an isolated VM.
 registry_js="""const fs=require('fs'),vm=require('vm');const ctx={window:{},localStorage:{setItem(){},getItem(){return null}}};vm.createContext(ctx);
 for(const p of process.argv.slice(2))vm.runInContext(fs.readFileSync(p,'utf8'),ctx,{timeout:1000});
 console.log(JSON.stringify(ctx.window.CastleNational));"""
 runner=t/'metadata.cjs';runner.write_text(registry_js)
 registry=json.loads(subprocess.check_output(['node',str(runner),str(root/'national-costumes.js'),str(root/'world-costumes.js')],text=True))
assert script_count>=35,script_count
media_count=0
def art_file(url,expected=None,webp=False):
 global media_count
 assert isinstance(url,str) and url.startswith(('./assets/','assets/')),url
 path=(root/url).resolve()
 assert path.is_relative_to((root/'assets').resolve()),url
 if not structure:
  assert path.is_file(),f'Missing required media: {url}'
  if expected is not None:assert path.stat().st_size==expected,(url,path.stat().st_size,expected)
  if webp:
   with path.open('rb') as f:header=f.read(12)
   assert header[:4]==b'RIFF' and header[8:12]==b'WEBP',url
 media_count+=1
def embedded_webp(uri):
 assert uri.startswith('data:image/webp;base64,'),uri[:60]
 b=base64.b64decode(uri.split(',',1)[1],validate=True)
 assert b[:4]==b'RIFF' and b[8:12]==b'WEBP'
records=registry['records'];cards=registry['cards'];variants=registry['variants'];world=registry['worldGroups']
assert len(records)>=64 and len(cards)>=41
assert len(records)==74, len(records)
assert len(world)==10 and {cards[k]['label'] for k in world}=={'Белорусы','Казахи','Кыргызы','Узбеки','Египет','Япония','Индия','Корея','Монголия','Марокко'}
expected_variants={'Белорусы':1,'Казахи':1,'Кыргызы':1,'Узбеки':1,'Египет':1,'Япония':0,'Индия':0,'Корея':0,'Монголия':0,'Марокко':1}
assert all(len(variants.get(k,{}))==expected_variants[cards[k]['label']] for k in world)
assert all(c['cost']==0 for c in registry['clothes'] if c.get('group') in world), 'World wardrobe must remain free'
labels={c['label'] for c in cards.values()}
assert {'Саха','Эвенки','Эвены','Долганы','Чукчи','Юкагиры'}<=labels
for k in cards:assert k in records,k
for g,vs in variants.items():assert g in cards and set(vs)<=set(records),(g,set(vs)-set(records))
for k,r in records.items():
 for phase in ('idle','sit'):
  pose=r['art'][phase];assert pose['w']>0 and pose['h']>0,(k,phase)
  art_file(pose['url'],webp=True)
def json_at(s,key):
 i=s.index(key)+len(key);return json.JSONDecoder().raw_decode(s[i:].lstrip())[0]
# Each classroom letter has exactly one language-specific, valid MP3 asset.
school_manifest=next(json.loads(x) for a,x in tables['school'].scripts if a.get('id')=='school-assets')
audio=school_manifest['audio']
for lang,count in [('ru',33),('en',26)]:
 for i in range(count):
  url=audio[f'{lang}-{lang}letter{i}']
  art_file(url)
  if not structure:
   head=(root/url).read_bytes()[:3];assert head==b'ID3' or head[0]==0xff,(url,head)
# All real sound assets must exactly match their decoded PCM lengths.
sound=docs['sound'];recordings=json_at(sound,'const RECORDINGS=')
for m in re.finditer(r'Object\.assign\(RECORDINGS,',sound):
 recordings.update(json.JSONDecoder().raw_decode(sound[m.end():].lstrip())[0])
assert len(recordings)>=65
for k,v in recordings.items():
 art_file('./assets/studio-v50/'+k+'.pcm',expected=v['length'])
# Initial portraits are embedded as real HTML images, avoiding blank SVG compositing.
rest=[i for i in tables['sound'].images if 'mouthRest' in i.get('class','').split()]
assert len(rest)==6
for image in rest:embedded_webp(image['src'])
sound_art=json_at(sound,'const ART=')
assert len(sound_art['portraits3d'])==6
for pose in sound_art['portraits3d'].values():
 for phase in ('open','paw'):embedded_webp(pose[phase])
blink=json_at(sound,'const frames=')
assert set(blink)==set(sound_art['portraits3d'])
for u in blink.values():embedded_webp(u)
# All coloring templates have unique ids and are parseable local SVGs.
sheets=json_at(docs['art'],'const SHEETS=')
assert len(sheets)>=37 and len({d['id'] for d in sheets})==len(sheets)
for sheet in sheets:
 node=ET.fromstring(sheet['svg']);assert node.tag.endswith('svg') and len(node)>0,sheet['id']
print(f'QA PASS: {script_count+2} executable JS blocks/files, {len(records)} costume pairs, 59 alphabet clips, {len(recordings)} sound recordings, 6 portraits + blink poses, {len(sheets)} coloring templates, {media_count} critical media checks.')
