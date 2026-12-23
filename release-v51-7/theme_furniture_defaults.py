"""Full theme defaults, with independent per-item choices preserved."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(a,b):
 global s
 n=s.count(a)
 assert n==1,(a[:120],n)
 s=s.replace(a,b,1)
replace("function ownFurnitureChoices(){return normalizeFurnitureChoices(json('furnitureDesigns.v1',{}))}", """function ownFurnitureOverrides(){
 const stored=json('furnitureDesignOverrides.v2',null);
 if(stored&&typeof stored==='object'&&!Array.isArray(stored))return stored;
 // v51.6 saved every key on a click. Nonzero entries are known deliberate choices;
 // zero entries otherwise inherit the selected overall theme. Preserve the old save.
 const old=normalizeFurnitureChoices(json('furnitureDesigns.v1',{}));return Object.fromEntries(Object.entries(old).filter(([id,n])=>n!==0));
}
function ownFurnitureChoices(){const n=ownCastleTheme()==='celestial'?1:ownCastleTheme()==='floral'?2:0,raw=ownFurnitureOverrides();return normalizeFurnitureChoices(Object.fromEntries(furnitureVariantsCatalog.map(([id])=>[id,Object.hasOwn(raw,id)?raw[id]:n])));}
function updateFurniturePickerSelection(){try{const choices=ownFurnitureChoices();for(const b of document.querySelectorAll('.furnitureDesignChoice[data-design-key]'))b.setAttribute('aria-pressed',String(choices[b.dataset.designKey]===Number(b.dataset.designValue)));}catch{}}
""")
replace("btn.type='button';btn.setAttribute('aria-label',label+': '+name);", "btn.type='button';btn.dataset.designKey=id;btn.dataset.designValue=String(n);btn.setAttribute('aria-label',label+': '+name);")
replace("const v=ownFurnitureChoices();v[id]=n;putJSON('furnitureDesigns.v1',v);", "const v=ownFurnitureOverrides();v[id]=n;putJSON('furnitureDesignOverrides.v2',v);")
replace("const intro=el('p');intro.textContent='У каждого предмета — три разных вида. Выбирай независимо от оформления замка.';root.append(intro);", "const intro=el('p');intro.textContent='Мебель подходит к замку автоматически. Любой предмет можно выбрать отдельно.';root.append(intro);const match=plain('Подобрать всё под замок',()=>{putJSON('furnitureDesignOverrides.v2',{});refreshFurnitureVariants();updateFurniturePickerSelection();tone('tap');});root.append(match);")
replace("applyCastleTheme();\n group?.querySelectorAll('button[data-theme]')", "applyCastleTheme();refreshFurnitureVariants();updateFurniturePickerSelection();\n group?.querySelectorAll('button[data-theme]')")
p.write_text(s)
