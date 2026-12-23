"""Use the illustrated, theme-specific pet loungers in the living room."""
from pathlib import Path
import sys
p=Path(sys.argv[1])
s=p.read_text()
def replace(old,new):
 global s
 assert s.count(old)==1, (old[:120],s.count(old))
 s=s.replace(old,new,1)
replace("const artwork=furnitureArtwork[key]?.[String(v)];",
"""// The three living-room beds share the painted petbed variants, not SVG fallbacks.
 const artwork=furnitureArtwork[/^storybed[0-2]$/.test(key)?'petbed':key]?.[String(v)];""")
# Update aspect ratio using actual illustrated asset dimensions, including when a
# guest's room design changes while the player is still in the living room.
replace('l.dataset.drag="furniture",l.dataset.storyBed=a,l.setAttribute("aria-label","Лежанка для питомца "+(a+1))',
'''l.dataset.drag="furniture",l.dataset.storyBed=a,storyLoungerRatio(l),l.setAttribute("aria-label","Лежанка для питомца "+(a+1))''')
replace('function storyBedNode(e){return artElements.get("story-bed:"+e)}',
'''function storyBedNode(e){return artElements.get("story-bed:"+e)}
function storyLoungerRatio(node){
 const img=node.querySelector('img.paintProp');
 const id=Number(node.dataset.storyBed);
 const original=BUILTIN.paint?.story?.['bed'+id];
 const ratio=img?.dataset.furnitureVariant?181/131:paintedRatio(original,1.8);
 node.style.setProperty('--ar',String(ratio));
}''')
replace('const e=n.closest(\'.entity\');if(e){if(n.dataset.furnitureVariant)e.dataset.furnitureVariant=n.dataset.furnitureVariant;else delete e.dataset.furnitureVariant;}\n }\n}',
'''const e=n.closest('.entity');if(e){if(n.dataset.furnitureVariant)e.dataset.furnitureVariant=n.dataset.furnitureVariant;else delete e.dataset.furnitureVariant;if(e.classList.contains('storyLounger'))storyLoungerRatio(e);}
 }
 if(stage.dataset.room==='living')layoutStoryRoom();
}''')
start=s.index('function storyBedAnchor(e,t){')
end=s.index('function unseatStoryPet(',start)
s=s[:start]+'''function storyBedAnchor(e,t){
 const o=storyBedNode(e);if(!t||!o)return;
 const a=fitImage(o),variant=!!o.querySelector('img.paintProp')?.dataset.furnitureVariant;
 const r=parseFloat(t.node.style.getPropertyValue("--ar"))||1;
 const n=Math.min((variant?.62:.64)*a.width/r,(variant?.83:.97)*a.height,.16*stage.clientHeight);
 t.node.style.setProperty("--storyBedH",n+"px");
 t.node.classList.add("onStoryBed");
 t.node.classList.toggle("storyPetSit",!!BUILTIN.paint?.pets?.[t.p.look]?.sit?.url);
 t.node.style.zIndex="104";
 const [i,s]=normalized(a.left+.5*a.width,a.top+(variant?.80:.68)*a.height);
 Object.assign(t,{x:i,y:s});at(t.node,i,s);t.node.style.zIndex="104";
 faceStoryListener(t);
 // Compatible with dragging: reuse the same foreground instead of recreating it each frame.
 const rim=stage.querySelector('[data-front="story-bed:'+e+'"]');
 const img=o.querySelector('img.paintProp');
 if(rim&&img&&rim.getAttribute('src')===img.getAttribute('src')){
  const bounds=stage.getBoundingClientRect();
  Object.assign(rim.style,{left:(a.left-bounds.left)/bounds.width*100+"%",top:(a.top-bounds.top)/bounds.height*100+"%",width:a.width/bounds.width*100+"%",height:a.height/bounds.height*100+"%"});
  if(variant)rim.dataset.furnitureVariant=img.dataset.furnitureVariant;else delete rim.dataset.furnitureVariant;
 }else frontLayer(o,"story-bed:"+e,"storyPetRim");
}'''+s[end:]
replace('#stage[data-room=living] .storyPetRim{z-index:105;clip-path:polygon(0 60%,15% 66%,31% 72%,48% 76%,63% 73%,83% 67%,100% 58%,100% 100%,0 100%)}',
'''#stage[data-room=living] .storyPetRim{z-index:105;clip-path:polygon(0 60%,15% 66%,31% 72%,48% 76%,63% 73%,83% 67%,100% 58%,100% 100%,0 100%)}
#stage[data-room=living] .storyPetRim[data-furniture-variant]{clip-path:polygon(0 68%,12% 70%,27% 77%,43% 79%,51% 85%,64% 79%,80% 75%,93% 68%,100% 62%,100% 100%,0 100%)}
#stage[data-room=living] .entity.storyLounger{min-width:0}''')
p.write_text(s)
