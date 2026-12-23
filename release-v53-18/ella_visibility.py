"""Preserve Ella's established story rules while keeping her visible in legitimate scenes."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);p=root/'game.html';s=p.read_text()
MARK='/* ELLA_VISIBLE_V5318 */'
assert MARK not in s
def replace_once(a,b):
 global s
 assert s.count(a)==1,(a[:160],s.count(a))
 s=s.replace(a,b,1)
# The child at x15% in the kitchen previously appeared directly behind Mira, where
# the whole portrait or its click target could disappear.  Choose an unoccupied
# floor point only for a freely standing companion, not in a staged interaction.
insert=r'''/* ELLA_VISIBLE_V5318 */
function ellaSpriteRect(node,x,y){
 const box=stage.getBoundingClientRect(),r=node?.getBoundingClientRect(),im=node?.querySelector('img');
 const height=r?.height||box.height*.27;
 const naturalRatio=im?.naturalWidth&&im?.naturalHeight?im.naturalWidth/im.naturalHeight:.5;
 const width=Math.min(r?.width||box.width*.22,height*naturalRatio);
 return {left:box.left+box.width*x/100-width/2,right:box.left+box.width*x/100+width/2,
 top:box.top+box.height*y/100-height,bottom:box.top+box.height*y/100,width,height};
}
function ellaOverlap(a,b){
 return Math.max(0,Math.min(a.right,b.right)-Math.max(a.left,b.left))*Math.max(0,Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top))/(Math.max(1,a.width*a.height));
}
function ellaVisibleFloor(node,point){
 const b=stage.getBoundingClientRect();
 if(!node||!b.width||!b.height)return point;
 const obstacles=[];
 const hero=girl?.isConnected&&!girl.matches('.sleep,.bodyInvisible,.onPartyFloor')?girl.getBoundingClientRect():null;
 if(hero?.width&&hero?.height)obstacles.push([hero,8]);
 for(const n of stage.querySelectorAll('.pet,.wardrobePlay,.playControlDock,.babyCareBar')){
  if(n===node||!n.isConnected||!n.getClientRects().length)continue;
  const r=n.getBoundingClientRect();if(r.width&&r.height)obstacles.push([r,n.matches('.pet')?2:10]);
 }
 if(room.id==='kitchen'){
  for(const f of [itemNode('table'),itemNode('kitchencab'),...Array.from({length:5},(_,i)=>artElements.get('chair:'+i))]){
   if(!f?.isConnected)continue;
   const a=fitImage(f);if(a.width&&a.height)obstacles.push([{left:a.left,right:a.left+a.width,top:a.top,bottom:a.top+a.height,width:a.width,height:a.height},7]);
  }
 }
 const nearest=room.id==='kitchen'?kitchenMap():null;
 const make=(x,y)=>nearest?kitchenNearest(x,y,nearest):[x,y];
 const score=point=>{
  const [x,y]=point,a=ellaSpriteRect(node,x,y);
  let cost=0;
  if(a.left<b.left+3||a.right>b.right-3||a.top<b.top+3||a.bottom>b.bottom-3)cost+=100;
  for(const [r,weight] of obstacles)cost+=weight*ellaOverlap(a,r);
  return cost;
 };
 const origin=make(...point);
 if(score(origin)<.28)return origin;
 const maxY=room.id==='courtyard'?89:94, candidates=[];
 for(const y of [origin[1],maxY,Math.max(74,maxY-9)])for(const x of [12,22,32,42,52,62,72,82,88]){
  const q=make(x,limit(y,74,maxY));
  const dist=Math.hypot(q[0]-origin[0],(q[1]-origin[1])*1.5);
  candidates.push([score(q)+dist*.016,q]);
 }
 candidates.push([score(origin),origin]);candidates.sort((a,b)=>a[0]-b[0]);return candidates[0][1];
}
function ellaEnsureClearFloor(node){
 if(!node?.isConnected||room.id==='nursery'||node.ellaPose||node.ellaParty||node.ellaPillowFlight||node.ellaPillowStand||node.matches('.ellaJumping,.ellaDancing,.babyWalking')||heroWalk||roomTransition||!shade.hidden)return;
 const x=parseFloat(node.style.left),y=parseFloat(node.style.top);
 if(![x,y].every(Number.isFinite))return;
 const [nx,ny]=ellaVisibleFloor(node,[x,y]);
 if(Math.hypot(nx-x,ny-y)>2)positionBaby(node,nx,ny);
}
// Hold on to the last successfully decoded image while a new outfit/reaction
// decodes. A slow iPad or a failed individual fetch never hides the child.
function ellaSwapImage(img,url,asset){
 if(!img||!url)return;
 img.loading='eager';
 if(img.getAttribute('src')===url&&img.complete&&img.naturalWidth>0)return;
 if(img.ellaPendingURL===url)return;
 const ticket=(img.ellaImageTicket||0)+1;img.ellaImageTicket=ticket;img.ellaPendingURL=url;
 const next=new Image();next.decoding='async';next.loading='eager';
 const apply=()=>{if(img.ellaImageTicket!==ticket)return;img.ellaPendingURL='';if(!img.isConnected||img.dataset.asset!==asset)return;if(next.naturalWidth>0){img.src=url;img.ellaFailedURL='';}};
 next.onload=apply;
 next.onerror=()=>{if(img.ellaImageTicket===ticket){img.ellaPendingURL='';img.ellaFailedURL=url;}};
 next.src=url;
 if(next.complete&&next.naturalWidth>0)apply();
}
function ellaKeepImage(node,asset){
 const img=node?.querySelector('img'),url=STORY_ASSETS[asset];
 if(!img||!url||img.naturalWidth||!img.complete||img.ellaPendingURL)return;
 if(Date.now()<(img.ellaRetryAt||0))return;
 img.ellaRetryAt=Date.now()+1500;img.reactionKey='';ellaSwapImage(img,url,asset);
}
'''
replace_once('function ellaSafeFloor(){',insert+'\nfunction ellaSafeFloor(){')
replace_once("positionBaby(node,...floor);node.style.setProperty('transition','none');stage.append(node);","positionBaby(node,...floor);node.style.setProperty('transition','none');stage.append(node);positionBaby(node,...ellaVisibleFloor(node,floor));")
replace_once("if(room.id==='kitchen')floor=kitchenNearest(...floor,kitchenMap());\n positionBaby(node,...floor);","if(room.id==='kitchen')floor=kitchenNearest(...floor,kitchenMap());\n positionBaby(node,...floor);") if False else None
replace_once("if(img.dataset.asset!==asset){img.src=STORY_ASSETS[asset];img.dataset.asset=asset;positionBaby(q,...babyPos(i,b.asleep));}","if(img.dataset.asset!==asset){img.dataset.asset=asset;img.reactionKey='';ellaSwapImage(img,STORY_ASSETS[asset],asset);positionBaby(q,...babyPos(i,b.asleep));}ellaKeepImage(q,asset);")
replace_once("if(im.dataset.asset!==asset){im.dataset.asset=asset;im.reactionKey='';im.src=STORY_ASSETS[asset];}","if(im.dataset.asset!==asset){im.dataset.asset=asset;im.reactionKey='';ellaSwapImage(im,STORY_ASSETS[asset],asset);}ellaKeepImage(node,asset);")
# Resolve asynchronous facial changes through the same token; outdated mood or
# outfit cannot override a newer requested sprite.
replace_once("if((!mood&&!dirty)||!anchor){img.src=base;return;}","if((!mood&&!dirty)||!anchor){ellaSwapImage(img,base,asset);return;}")
replace_once("if(babyFaceCache.has(key)){img.src=babyFaceCache.get(key);return;}","if(babyFaceCache.has(key)){ellaSwapImage(img,babyFaceCache.get(key),asset);return;}")
replace_once("babyFaceCache.set(key,url);img.src=url;","babyFaceCache.set(key,url);ellaSwapImage(img,url,asset);")
replace_once("}catch{img.src=base;}};\n source.onerror=()=>{if(img.reactionKey===key)img.src=base;};source.src=base;","}catch{ellaSwapImage(img,base,asset);}};\n source.onerror=()=>{if(img.reactionKey===key)ellaSwapImage(img,base,asset);};source.src=base;")
replace_once(" ellaMoveTravel(node);\n}\nfunction openEllaMenu", " ellaMoveTravel(node);ellaEnsureClearFloor(node);\n}\nfunction openEllaMenu")
# A legitimate nursery room is remounted after an unexpected DOM replacement;
# visiting, asleep/follow status and story unlocks are left unchanged.
replace_once("const b=babyState(),q=babyElement();if(!b||!q)return;const i=stageOf(b,nowSafe()),prevStage=Number(q.dataset.age);","const b=babyState(),q=babyElement();if(!b)return;if(!q){if(!visiting()&&!roomTransition&&stage.querySelector('.art')){clearInterval(babyTimer);babyTimer=0;stage.querySelectorAll('.babyWish,.babyNameTag,.nurseryCradleRim,.nurseryHot,.babyCareBar,.nurseryCabinetButton').forEach(n=>n.remove());mountNursery();}return;}const i=stageOf(b,nowSafe()),prevStage=Number(q.dataset.age);")
p.write_text(s)
