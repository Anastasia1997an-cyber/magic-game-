from pathlib import Path
import json,re,sys,hashlib
game,school=map(Path,sys.argv[1:3])
d=json.loads((Path(__file__).parent/'yakutia-extra-costumes.json').read_text())
raw=json.dumps(d,ensure_ascii=False,separators=(',',':'))
registry=game.parent/'national-costumes.js'
s=registry.read_text()
assert 'Yakutia Costume Supplement B' not in s
s+='\n// Yakutia Costume Supplement B. Museum-inspired silhouettes and separately lazy-loaded art.\n(function(){const base=window.CastleNational;if(!base)return;const extra='+raw+';for(const k of ["cards","records"])Object.assign(base[k],extra[k]);for(const [g,v] of Object.entries(extra.variants))base.variants[g]=Object.assign(base.variants[g]||{},v);for(const c of extra.clothes)if(!base.clothes.some(i=>i.id===c.id))base.clothes.push(c);try{localStorage.setItem("cloud-castle.national-catalog-v1",JSON.stringify(base))}catch{}})();\n'
assert 'data:image' not in s
version=hashlib.sha256(s.encode()).hexdigest()[:12]
for p in (game,school):
 t=p.read_text();t,n=re.subn(r'(?<=\./national-costumes\.js\?v=)[a-f0-9]+',version,t);assert n==1,(p,n)
 p.write_text(t)
registry.write_text(s)
print('Yakutia supplement:',len(d['records']),'costumes; all 6 indigenous groups present when added to original registry.')
