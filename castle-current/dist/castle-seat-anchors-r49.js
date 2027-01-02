/* Seat contact calibration for existing character sprites. No replacement costumes. */
(()=>{'use strict';if(!window.CastlePlaytestR34||window.CastleSeatAnchorsR49)return;
const tracked=new Map();
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
function poseSpec(n,explicit=null){
 const costume=n?.dataset?.outfit||'rose';
 const art=explicit||n?.querySelector('.r46SeatedArt')||window.CastleFullPoseR57?.seatedImage(n)||n?.querySelector(n.classList.contains('r46SideHero')?'.pose-sitSide':'.pose-sit');
 const native=seatedCostume(costume);
 let ratio=art?.naturalWidth&&art?.naturalHeight?art.naturalWidth/art.naturalHeight:paintedRatio(native,.82);
 ratio=clamp(ratio,.32,1.65);
 // The hip/seat point rather than the shoe/hem controls the alignment.
 // All inspected national seat poses use a folded lap, with hips at 65–69% of image height.
 const longGown=['rose','pearl','stardance','bride','porcelainRoseDeluxe','porcelainRoseDeluxeRobe','paintPearlDress'].includes(costume);
 // A seated pelvis is above the knees. The former 67.5% anchored the knees
 // for most folded-lap poses; use the actual hip line of inspected artwork.
 const hip=longGown?.64:costume==='porcelainMoon'?.61:.615;
 return{costume,ratio,hip};
}
function standingHeight(n,st){const pct=parseFloat(stage.style.getPropertyValue('--heroStandingHeight'))||parseFloat(n.style.getPropertyValue('--h'))||34;return st.height*pct/100}
function geometry(n,prop,opts={}){
 if(!n?.isConnected||!prop?.isConnected)return null;
 const st=stage.getBoundingClientRect(),studioSpec=window.CastleLifeR39?.studioSeatGeometry?.(prop),f=studioSpec?.bounds||fitImage(prop);
 if(!(st.width>0&&st.height>0&&f.width>0&&f.height>0))return null;
 const spec=poseSpec(n,opts.art),heroH=standingHeight(n,st);
 const nativeH=opts.nativeH||Infinity,style=opts.kind||prop.dataset.word||'chair';
 const studio=prop.classList.contains('life35BackdropSeat');
 const sofa=style==='sofa';
 const cx=opts.cx??(studio?.50:sofa?.44:.48);
 const cy=opts.cy??(studio?.64:sofa?.635:.62);
 const maxW=opts.maxW??(studioSpec?.maxW??(studio?1.40:sofa?.48:.91));
 const maxH=opts.maxH??(studioSpec?.maxH??(studio?1.55:sofa?.81:1.04));
 const h=Math.min(nativeH,heroH*(opts.heroScale??.84),f.height*maxH,f.width*maxW/spec.ratio);
 if(!Number.isFinite(h)||h<=0)return null;
 const w=h*spec.ratio;
 const contact=studioSpec?.contact||{x:f.left+f.width*cx,y:f.top+f.height*cy};return{st,f,h,w,x:contact.x,y:contact.y+h*(1-(opts.hip??spec.hip)),hip:spec.hip,ratio:spec.ratio,contact};
}
function apply(n,g,z=null){
 if(!g)return false;
 n.style.setProperty('--r49SeatH',g.h/g.st.height*100+'%');n.style.setProperty('--r49SeatW',g.w/g.st.width*100+'%');
 n.style.setProperty('--sitHeight',g.h/g.st.height*100+'%');n.style.setProperty('--sitWidth',g.w/g.st.width*100+'%');
 n.classList.add('r49AlignedSeat');
 const previous=n.style.zIndex;
 at(n,...normalized(g.x,g.y));n.style.zIndex=z==null?previous:String(z);
 return true;
}
function clear(n){if(!n)return;tracked.delete(n);n.classList.remove('r49AlignedSeat');n.style.removeProperty('--r49SeatH');n.style.removeProperty('--r49SeatW')}
const previousSeat=seatAnchor;
seatAnchor=function(a,n,prop,index,hero=false){
 previousSeat(a,n,prop,index,hero);
 if(!hero||!n?.isConnected||!prop?.isConnected||room.id==='fireplace')return;
 const nativeH=Infinity;
 const z=n.style.zIndex;
 if(apply(n,geometry(n,prop,{nativeH}),z)){
  tracked.set(n,{prop,index,room:room.id,z});
 }
};
const previousRelease=releaseSeat;
releaseSeat=function(n,...args){clear(n);return previousRelease(n,...args)};
const oldSofa=storySofaAnchor;
storySofaAnchor=function(...args){
 oldSofa(...args);const prop=itemNode('sofa');if(room.id!=='living'||!storyState.seat||!girl?.isConnected||!prop?.isConnected)return;
 const st=stage.getBoundingClientRect(),height=parseFloat(girl.style.getPropertyValue('--storySitH'));
 const g=geometry(girl,prop,{kind:'sofa',cx:.375,cy:.635,nativeH:height||Infinity,heroScale:.82,maxW:.52,maxH:.81});
 if(!g)return;girl.style.setProperty('--storySitH',g.h+'px');girl.style.setProperty('--storySeatAR',g.ratio);
 const z=girl.style.zIndex;at(girl,...normalized(g.x,g.y));girl.style.zIndex=z;const contact=stage.querySelector('.sofaSeatContact');
 if(contact){const [x,y]=normalized(g.x,g.f.top+g.f.height*.635+g.h*.09);contact.style.left=x+'%';contact.style.top=y+'%'}
};
function reflow(){
 for(const [n,q] of tracked){
  if(!n.isConnected||!q.prop.isConnected||room.id!==q.room||!n.matches('.trueSeat,.seatedPrincess')){clear(n);continue}
  // Keep the seat's actual contact point aligned when a phone is rotated.
  apply(n,geometry(n,q.prop),q.z);
 }
}
addEventListener('resize',()=>requestAnimationFrame(reflow));
if(typeof ResizeObserver==='function'){const observer=new ResizeObserver(()=>requestAnimationFrame(reflow));observer.observe(stage)}
window.CastleSeatAnchorsR49={spec:poseSpec,geometry,apply,clear,reflow};
})();
