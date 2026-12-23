"""Extract national costume art and descriptions into a shared metadata-only JS module.
The posed image files remain individual external WEBPs loaded only when selected.
Usage: python3 catalog_patch.py game.html school.html [new-costumes.json]
"""
from pathlib import Path
import json,re,sys,hashlib
p=Path(sys.argv[1]);school=Path(sys.argv[2]);root=Path(__file__).parent
new=json.loads(Path(sys.argv[3] if len(sys.argv)>3 else root/'new-costumes.json').read_text())
s=p.read_text();q=school.read_text()
def replace(s,a,b):
 assert s.count(a)==1,(a[:100],s.count(a));return s.replace(a,b,1)
# Preserve every old manifest byte-for-byte as structured JSON, with unchanged paths and IDs.
pat=r'<script type="application/json" id="culture-([A-Za-z0-9]+)">(.*?)</script>'
found=list(re.finditer(pat,s,re.S));assert len(found)==18,len(found)
records={m[1]:json.loads(m[2]) for m in found}
assert not (records.keys() & new['records'].keys())
records.update(new['records'])
# Replace all embedded culture manifests by one small shared module. No image bytes in the file.
version=hashlib.sha256(json.dumps(new,sort_keys=True,ensure_ascii=False).encode()).hexdigest()[:12]
script='<script src="./national-costumes.js?v='+version+'"></script><script>if(!window.CastleNational){try{let c=JSON.parse(localStorage.getItem("cloud-castle.national-catalog-v1")||"null");if(c&&c.records&&c.cards&&c.variants&&Array.isArray(c.clothes))window.CastleNational=c;}catch{}}</script>'
s=s[:found[0].start()]+script+re.sub(pat,'',s[found[0].end():],flags=re.S)
assert len(re.findall(pat,s,re.S))==0
# Extract the exact three legacy culture card literals and variants, retaining descriptions.
m=re.search(r'const cultureCards=(\{.*?\});(?=function wearAssets)',s,re.S);assert m,'cultureCards'
card=m[1];s=replace(s,m[0],"const cultureCards=window.CastleNational?.cards||{};")
# These assignments are consecutive near cultureVariants and dressLooks and never computed.
parts=[]
for before in ['const cultureVariants=', 'const dressLooks=']:
 matches=list(re.finditer(r'Object\.assign\(cultureCards,(\{.*?\})\);(?='+re.escape(before)+r')',s,re.S))
 assert len(matches)==1,(before,len(matches));m=matches[0];parts.append(m[1]);s=replace(s,m[0],'')
m=re.search(r'const cultureVariants=(\{.*?\}),cultureGroupOf=',s,re.S);assert m,'cultureVariants'
variants=m[1];s=replace(s,m[0],"const cultureVariants=window.CastleNational?.variants||{},cultureGroupOf=")
# artwork lookup is synchronous (the registry is loaded before the game script), so the
# selected ID and its standing/sitting art survive a room change, reload, or school visit.
old='function wearAssets(e){const t=BUILTIN.paint.clothes[e];if(t?.idle)return t;const o=document.getElementById("culture-"+e);if(!o)return t;try{const a=JSON.parse(o.textContent);return a?.art?.idle?.url?(BUILTIN.paint.clothes[e]=a.art,BUILTIN.paint.mirrorFaces[e]=a.face,a.art):t}catch{return t}}'
new_fn='function wearAssets(e){const t=BUILTIN.paint.clothes[e];if(t?.idle)return t;const a=window.CastleNational?.records?.[e];return a?.art?.idle?.url?(BUILTIN.paint.clothes[e]=a.art,BUILTIN.paint.mirrorFaces[e]=a.face,a.art):t}'
s=replace(s,old,new_fn)
s=replace(s,'&&document.getElementById("culture-"+o)&&(delete BUILTIN.paint.clothes[o],delete BUILTIN.paint.mirrorFaces[o])','&&window.CastleNational?.records?.[o]&&(delete BUILTIN.paint.clothes[o],delete BUILTIN.paint.mirrorFaces[o])')
s=replace(s,'document.getElementById("culture-"+e)&&o.push(cultureTile(cultureCards[e],e))','window.CastleNational?.records?.[e]&&o.push(cultureTile(cultureCards[e],e))')
s=replace(s,'else for(const e of Object.keys(cultureCards))window.CastleNational?.records?.[e]','else for(const e of Object.keys(cultureCards).sort((a,b)=>cultureCards[a].label.localeCompare(cultureCards[b].label,\"ru\")))window.CastleNational?.records?.[e]')
s=replace(s,'const completeLooks=[','clothes.push(...(window.CastleNational?.clothes||[]));const completeLooks=[')
# Keep a worn culture outfit as a deliberate current selection at the ballroom; explicit
# ordinary party-dress choices still behave exactly as the previous v53.6 robe fix.
s=replace(s,'let e=json("partyDress","rose");partyDresses.some(t=>t[0]===e)||(e="rose"),openPanel("party","Волшебный вечер")','let e=json("partyDress","rose");const nationalWorn=dressingOutfit().id,keepNational=!!detailsFor(nationalWorn);if(keepNational)e=nationalWorn;else if(!partyDresses.some(t=>t[0]===e))e="rose";openPanel("party","Волшебный вечер")')
s=replace(s,'for(const t of partyDresses){const a=choice(o,t[1],"",()=>{e=t[0],putJSON("partyDress",e),partyWearChoice(e);','for(const t of (keepNational?[[nationalWorn,"Текущий национальный наряд"],...partyDresses]:partyDresses)){const a=choice(o,t[1],"",()=>{e=t[0];if(!detailsFor(e)){putJSON("partyDress",e);partyWearChoice(e);}')
# Add same art module to the classroom; preserve the robe and custom-avatar paths and IDs.
q=replace(q,'<script id="school-assets" type="application/json">',script+'<script id="school-assets" type="application/json">')
a="$('teacherImage').src=A.heroes[robe?'robe':look]||A.heroes.rose;"
b="$('teacherImage').src=robe?(A.heroes.robe||A.heroes.rose):(window.CastleNational?.records?.[look]?.art?.idle?.url||A.heroes[look]||A.heroes.rose);"
q=replace(q,a,b)
# External module includes all wardrobe information and URLs, not actual image bytes.
raw=lambda a:json.dumps(a,ensure_ascii=False,separators=(',',':'))
js='''// National costumes: original game artwork inspired by museum-documented clothing.
// This metadata-only file is shared by the castle and school. Individual art files are lazy.
(function(){'use strict';\nconst cards='''+card+';\nObject.assign(cards,'+parts[0]+');\nObject.assign(cards,'+parts[1]+');\nconst variants='+variants+';\nconst records='+raw(records)+';\nconst extras='+raw(new)+';\nObject.assign(cards,extras.cards);for(const [id,v] of Object.entries(extras.variants)){variants[id]=Object.assign(variants[id]||{},v);}\nwindow.CastleNational={cards,variants,records,clothes:extras.clothes};try{localStorage.setItem("cloud-castle.national-catalog-v1",JSON.stringify(window.CastleNational))}catch{};\n})();\n'
# Do not duplicate image metadata in extras.
js=js.replace('const extras='+raw(new)+';','const extras='+raw({k:v for k,v in new.items() if k!='records'})+';')
# Catalog source text is small and can be verified at build-time without a browser.
assert 'data:image' not in js
(p.parent/'national-costumes.js').write_text(js)
p.write_text(s);school.write_text(q)
print('National catalog:',len(records),'costumes; their original assets remain independent WEBPs.')
