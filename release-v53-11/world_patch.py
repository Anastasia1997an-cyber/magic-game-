from pathlib import Path
import json,sys,re,hashlib
game,school=map(Path,sys.argv[1:3])
d=json.loads((Path(__file__).parent/'world-costumes.json').read_text())
raw=json.dumps(d,ensure_ascii=False,separators=(',',':'))
version=hashlib.sha256(raw.encode()).hexdigest()[:12]
js="""// World costume collection: original assets inspired by documented historical clothing.
(function(){'use strict';const world="""+raw+""";const base=window.CastleNational;if(!base)return;
for(const k of ['cards','variants','records'])Object.assign(base[k],world[k]);
for(const c of world.clothes)if(!base.clothes.some(i=>i.id===c.id))base.clothes.push(c);
base.worldGroups=Object.keys(world.cards);
try{localStorage.setItem("cloud-castle.world-catalog-v1",JSON.stringify(world));localStorage.setItem("cloud-castle.national-catalog-v1",JSON.stringify(base))}catch{}
})();
"""
def replace(s,a,b):
 assert s.count(a)==1,(a[:120],s.count(a));return s.replace(a,b,1)
def loadworld(s):
 a=re.search(r'<script src="\./national-costumes\.js\?v=[^"]+"></script><script>if\(!window\.CastleNational\).*?</script>',s,re.S);assert a
 return replace(s,a[0],a[0]+'<script src="./world-costumes.js?v='+version+'"></script><script>if(window.CastleNational&&!window.CastleNational.worldGroups){try{const w=JSON.parse(localStorage.getItem("cloud-castle.world-catalog-v1")||"null"),b=window.CastleNational;if(w&&w.cards&&w.variants&&w.records&&Array.isArray(w.clothes)){for(const k of ["cards","variants","records"])Object.assign(b[k],w[k]);for(const c of w.clothes)if(!b.clothes.some(i=>i.id===c.id))b.clothes.push(c);b.worldGroups=Object.keys(w.cards)}}catch{}}</script>')
s=loadworld(game.read_text()); q=loadworld(school.read_text())
# tab 1 is the world section, with the same detailed outfit picker and ID-based dressing as Russia.
s=replace(s,'["culture","Национальные","Народы"],','["culture","Народы России","Россия"],["world","Народы мира","Мир"],')
s=replace(s,'dressingTab(0),tone("tap"))}function cultureTile','dressingTab(t.tabIndex),tone("tap"))}function cultureTile')
s=replace(s,'"culture"===dressingRoom.tab&&detailsFor(e)','["culture","world"].includes(dressingRoom.tab)&&detailsFor(e)')
s=replace(s,'if("culture"===t.tab)if(t.culture&&cultureCards[t.culture]&&wearAssets(t.culture)?.idle)','const isWorld=g=>window.CastleNational?.worldGroups?.includes(g)===true,visible=g=>isWorld(g)===("world"===t.tab);if(["culture","world"].includes(t.tab))if(t.culture&&visible(t.culture)&&cultureCards[t.culture]&&wearAssets(t.culture)?.idle)')
s=replace(s,'for(const e of Object.keys(cultureCards).sort','for(const e of Object.keys(cultureCards).filter(visible).sort')
s=replace(s,'else if(e<3)for(const e of dressingGroup(t.tab))','else if(["ball","day"].includes(t.tab))for(const e of dressingGroup(t.tab))')
s=replace(s,'t.hint.textContent="culture"===t.tab?t.culture?detailsFor(t.cultureFocus||t.culture).label+" · "+detailsFor(t.cultureFocus||t.culture).short:"Выбери народ, чтобы открыть его коллекцию."','t.hint.textContent=["culture","world"].includes(t.tab)?t.culture&&visible(t.culture)?detailsFor(t.cultureFocus||t.culture).label+" · "+detailsFor(t.cultureFocus||t.culture).short:"Выбери народ, чтобы открыть его коллекцию."')
# Clear an incompatible previous selection when changing between culture and world tabs.
s=replace(s,'t.tabIndex=e,t.tab=mirrorTabs[e][0],','t.tabIndex=e,t.tab=mirrorTabs[e][0],["culture","world"].includes(t.tab)&&t.culture&&((window.CastleNational?.worldGroups?.includes(t.culture)===true)!==("world"===t.tab))&&(t.culture=null,t.cultureFocus=null,trimCultureAssets()),')
(game.parent/'world-costumes.js').write_text(js)
game.write_text(s);school.write_text(q)
print('World catalog',len(d['records']),'outfits;',len(d['cards']),'countries')
