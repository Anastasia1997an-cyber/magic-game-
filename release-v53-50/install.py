"""Porcelain Ella overlay. Never modifies the story save schema or release version."""
from pathlib import Path
import json,shutil,sys,re
site=Path(sys.argv[1]);here=Path(__file__).parent
game=site/'game.html';s=game.read_text()
meta=json.loads((here/'map.json').read_text())
anchors=json.loads((here/'anchors.json').read_text())
keys=set(meta)
normal=([f'growth-{i}' for i in range(7)]+[f'alt-{i}' for i in range(7)]+['extra-0a','extra-0b']+[f'extra-{i}' for i in range(1,7)]+['gown-0','gown-1','gown-2','gown-3','gown-pink','ella-royal-blue','ella-royal-violet','ella-royal-jade','ella-royal-play'])
mature=['growth-4','alt-4','extra-4','growth-5','alt-5','extra-5','growth-6','alt-6','extra-6','gown-0','gown-1','gown-2','gown-3','gown-pink','ella-royal-blue','ella-royal-violet','ella-royal-jade','ella-royal-play']
expected=set(normal+[f'sleep-{i}' for i in range(7)]+[f'{i}-sit' for i in mature]+[f'{i}-dance' for i in mature[6:]]+[f'bath-{i}' for i in range(4,7)])
assert keys==expected,(len(keys),len(expected),expected-keys,keys-expected)
assert set(anchors)==set(normal)
assets={k:v['url'] for k,v in meta.items()}
for k,v in assets.items():
 f=here/'assets'/Path(v).name
 assert f.is_file() and f.stat().st_size>1000,f
 (site/'assets').mkdir(exist_ok=True)
 shutil.copy2(f,site/'assets'/f.name)
def once(old,new):
 global s
 assert s.count(old)==1,(old[:150],s.count(old))
 s=s.replace(old,new,1)
names={
 'growth-0':'Пелёнка «Розовый бутон»','alt-0':'Лавандовая пелёнка','extra-0a':'Мятная пелёнка','extra-0b':'Солнечная пелёнка',
 'growth-1':'Розовый комбинезон','alt-1':'Ванильный комбинезон','extra-1':'Персиковый комбинезон',
 'growth-2':'Платьице с цветами','alt-2':'Кремовое платьице','extra-2':'Голубое боди с цветами',
 'growth-3':'Розовое платьице','alt-3':'Лавандовый костюмчик','extra-3':'Сиреневый наряд',
 'growth-4':'Розовая прогулка','alt-4':'Голубой цветочный сад','extra-4':'Мятный сарафан',
 'growth-5':'Розовая корона','alt-5':'Лавандовый праздник','extra-5':'Золотая юбочка с бабочками',
 'growth-6':'Розовое кружево','alt-6':'Сиреневое кружево','extra-6':'Голубое повседневное платье'
}
head="""/* PORCELAIN_ELLA_V550. Appearance only; the original age and wardrobe indices are shared. */
const porcelainEllaArts=Object.freeze(%s);
const porcelainEllaAnchors=Object.freeze(%s);
const porcelainEllaNames=Object.freeze(%s);
function ellaPorcelainMode(){
 try{return displayCastleTheme()==='porcelain'||getPorcelainMode()===true}catch{return document.body.dataset.castleTheme==='porcelain'}
}
function ellaArtURL(id){
 return ellaPorcelainMode()&&porcelainEllaArts[id]?porcelainEllaArts[id]:STORY_ASSETS[id]||'';
}
function ellaFaceAnchor(id){
 return ellaPorcelainMode()&&porcelainEllaArts[id]?porcelainEllaAnchors[id]:babyFaceAnchors[id];
}
function ellaArtOutfitName(id,name){return ellaPorcelainMode()?porcelainEllaNames[id]||name:name}
"""%(json.dumps(assets,ensure_ascii=False,separators=(',',':')),json.dumps(anchors,separators=(',',':')),json.dumps(names,ensure_ascii=False,separators=(',',':')))
# Defined immediately after the story registry. The original catalogue remains untouched.
anchor="const chapters=["
idx=s.index(anchor);s=s[:idx]+head+s[idx:]
once("img.src=STORY_ASSETS[id]||'';img.alt=alt","img.src=ellaArtURL(id);img.alt=alt")
once("const urls=[b?STORY_ASSETS[spriteFor(b,age)]:STORY_ASSETS['growth-0']];","const urls=[b?ellaArtURL(spriteFor(b,age)):ellaArtURL('growth-0')];")
once("anchor=babyFaceAnchors[img.dataset.asset]","anchor=ellaFaceAnchor(img.dataset.asset)")
once("ellaSwapImage(img,STORY_ASSETS[asset],asset);positionBaby", "ellaSwapImage(img,ellaArtURL(asset),asset);positionBaby")
# Current-age counterpart only: warm the opposite visual style in the browser,
# never preload future stages. This avoids stale art on returning to the classic
# castle. A failed target can retry even if the previous sprite is still visible.
once("function ellaKeepImage(node,asset){\n const img=node?.querySelector('img'),url=STORY_ASSETS[asset];\n if(!img||!url||img.naturalWidth||!img.complete||img.ellaPendingURL)return;\n if(Date.now()<(img.ellaRetryAt||0))return;\n img.ellaRetryAt=Date.now()+1500;img.reactionKey='';ellaSwapImage(img,url,asset);\n}", """const ellaWarmStyles=new Map();
function ellaPrimeOtherLook(asset){
 const other=ellaPorcelainMode()?STORY_ASSETS[asset]:porcelainEllaArts[asset];
 if(!other||ellaWarmStyles.has(other)||document.hidden)return;
 if(ellaWarmStyles.size>=12)ellaWarmStyles.delete(ellaWarmStyles.keys().next().value);
 const preview=new Image();preview.decoding='async';preview.fetchPriority='low';
 ellaWarmStyles.set(other,preview);
 preview.onerror=()=>ellaWarmStyles.delete(other);preview.src=other;
}
function ellaKeepImage(node,asset){
 const img=node?.querySelector('img'),url=ellaArtURL(asset);
 if(!img||!url)return;
 if(img.complete&&img.naturalWidth)ellaPrimeOtherLook(asset);
 if(img.ellaPendingURL||!img.complete)return;
 const failed=img.ellaFailedURL===url||(!img.naturalWidth&&img.complete);
 if(!failed||Date.now()<(img.ellaRetryAt||0))return;
 img.ellaRetryAt=Date.now()+1500;img.reactionKey='';ellaSwapImage(img,url,asset);
}""")
once("const base=STORY_ASSETS[asset];if(!base)return;", "const base=ellaArtURL(asset);if(!base)return;")
once("const key=asset+'|'+(mood||'')+'|'+Number(dirty);", "const key=base+'|'+(mood||'')+'|'+Number(dirty);")
once("img.reactionKey=key;const anchor=babyFaceAnchors[asset];", "img.reactionKey=key;const anchor=ellaFaceAnchor(asset);")
# A softer sculpted mouth deformation for porcelain, keeping the already happy
# original smile instead of painting a flat pasted-on happy face on a bisque doll.
once("if(mood)facePatch(c,source,anchor[0]*w,anchor[1]*h,anchor[2]*w,mood,true);", """if(mood){
 if(ellaPorcelainMode()){
  if(mood==='sad')miraMouthWarp(c,source,anchor[0]*w,anchor[1]*h,anchor[2]*w,mood);
  else if(mood==='coo')facePatch(c,source,anchor[0]*w,anchor[1]*h,anchor[2]*w,mood,true);
 }else facePatch(c,source,anchor[0]*w,anchor[1]*h,anchor[2]*w,mood,true);
 }""")
once("options.forEach(([asset,name],n)=>{const btn=makeButton('babyOutfitCard',name);", "options.forEach(([asset,originalName],n)=>{const name=ellaArtOutfitName(asset,originalName);const btn=makeButton('babyOutfitCard',name);")
once("const age=stageOf(b,nowSafe());\n if(age===6&&['chair','swing','sofa'].includes(kind))", """const age=stageOf(b,nowSafe());
 if(ellaPorcelainMode()){
  if(age<4)return null;
  if(kind==='bath')return porcelainEllaArts['bath-'+age]||null;
  if(['chair','swing','sofa'].includes(kind)){const id=outfitOptions(age)[b?.outfits?.[age]||0]?.[0];return porcelainEllaArts[id+'-sit']||null}
  return null;
 }
 if(age===6&&['chair','swing','sofa'].includes(kind))""")
once("if(bad){ellaClearPose(node);return false;}\n return true;", """if(bad){ellaClearPose(node);return false;}
 const updated=ellaPoseURL(p.kind,story.baby);
 if(!updated){ellaClearPose(node);return false;}
 if(updated!==p.url){p.url=updated;const im=node.querySelector('img');if(im){im.reactionKey='';ellaSwapImage(im,updated,im.dataset.asset)}}
 return true;""")
once("dance=age===6&&(node.classList.contains('ellaDancing')||node.classList.contains('ellaWaltzParticipant'))&&ellaRoyalOutfitPoses[standing]?.dance,asset=dance?standing+'-dance':standing", """dance=age===6&&(node.classList.contains('ellaDancing')||node.classList.contains('ellaWaltzParticipant')||(ellaPorcelainMode()&&node.classList.contains('ellaDiscoParticipant')))&&(ellaPorcelainMode()?porcelainEllaArts[standing+'-dance']:ellaRoyalOutfitPoses[standing]?.dance),asset=dance?standing+'-dance':standing""")
once("ellaSwapImage(im,STORY_ASSETS[asset],asset);","ellaSwapImage(im,ellaArtURL(asset),asset);")
game.write_text(s)
print('Porcelain Ella overlay installed:',len(assets),'images; saved outfit keys and growth thresholds unchanged.')
