/* Foot-anchor collision map for the isolated owner playtest. Geometry is measured at every route, so dragging furniture or rotating the phone cannot leave stale obstacles. */
(()=>{'use strict';if(!window.CastlePlaytestR34)return;
const floorMin={living:68,wardrobe:69,kitchen:64,bathroom:86,bedroom:68,pillows:70,home:69,courtyard:69,nursery:70,art:66,sound:66,school:68};
const floorMax={courtyard:89,kitchen:94,bathroom:94};
const bands={table:[.16,.22,1],sofa:[.04,.52,1],chair:[.06,.40,1],kchair:[.05,.35,1],plant:[.17,.73,1],lamp:[.27,.72,1],books:[.08,.72,1],bath:[.04,.38,1],bed:[.06,.30,1],petbed:[.04,.28,1],storybed:[.04,.29,1],chest:[.05,.48,1],kitchencab:[.06,.45,1],bathcab:[.06,.60,1],pettub:[.06,.40,1],fountain:[.12,.54,1],tree:[.30,.72,1],slide:[.05,.55,1],swing:[.13,.53,1],rockinghorse:[.07,.42,1],rocker:[.07,.42,1],pillow:[.05,.55,1],wardrobe:[.05,.58,1],castle:[.12,.55,1],bridge:[.06,.58,1],vase:[.09,.70,1]};
const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
function backdropGeometry(st){const img=stage.querySelector('.paintBackdrop');if(!img?.naturalWidth||!img?.naturalHeight)return null;const b=img.getBoundingClientRect(),style=getComputedStyle(img),fit=style.objectFit,ratio=fit==='contain'?Math.min(b.width/img.naturalWidth,b.height/img.naturalHeight):Math.max(b.width/img.naturalWidth,b.height/img.naturalHeight);const w=fit==='fill'?b.width:img.naturalWidth*ratio,h=fit==='fill'?b.height:img.naturalHeight*ratio;const axis=(v,free)=>v==='left'||v==='top'?0:v==='right'||v==='bottom'?free:v?.endsWith('%')?free*parseFloat(v)/100:free/2;const [px,py]=style.objectPosition.split(' ');return{w,h,l:b.left+axis(px,b.width-w),t:b.top+axis(py,b.height-h)}}
function map(){const st=stage.getBoundingClientRect(),boxes=[];let min=floorMin[room.id]??66,max=floorMax[room.id]??94;if(!st.width||!st.height)return{min,max,boxes};const g=backdropGeometry(st);if(g){const back={living:.62,wardrobe:.62,kitchen:.62,bathroom:.64,bedroom:.61,pillows:.62,home:.62,courtyard:.58,nursery:.68,art:.65,sound:.65,school:.66}[room.id]??.63;const floor=(g.t+g.h*back-st.top)/st.height*100;min=Math.min(max-5,Math.max(min,floor+2));max=Math.min(max,Math.max(min+3,(g.t+g.h-st.top)/st.height*100-2))}
 const rect=(l,t,w,h,tag,px=1.5,py=1.4)=>{if(w<=0||h<=0)return;const q={l:(l-st.left)/st.width*100-px,r:(l+w-st.left)/st.width*100+px,t:(t-st.top)/st.height*100-py,b:(t+h-st.top)/st.height*100+py,tag};if(q.r>=9&&q.l<=91&&q.b>=min&&q.t<=max)boxes.push(q)};
 if(room.id==='kitchen'){for(const [l,r,t,b] of kitchenMap())boxes.push({l,r,t,b,tag:'kitchen-furniture'});}
 for(const n of stage.querySelectorAll('.entity[data-word],.hotspot[data-word],.royalPlanter,.storyLounger,.cloudBed,.life35BackdropSeat,.vanityHotspot')){if(n===girl||!n.getClientRects().length||n.matches('.pet,.girl,.held,[hidden],.standHotspot'))continue;const word=n.dataset.word,d=bands[word]||(n.matches('.royalPlanter')?[.12,.71,1]:n.matches('.storyLounger,.cloudBed')?[.06,.37,1]:n.matches('.life35BackdropSeat')?[.06,.36,1]:n.matches('.closetHotspot,.drawerHotspot,.stoolHotspot')?[.04,.64,1]:null);if(!d)continue;if(room.id==='kitchen'&&['table','kchair','kitchencab'].includes(word))continue;const b=n.classList.contains('entity')?fitImage(n):n.getBoundingClientRect();const [inset,y0,y1]=d;rect(b.left+b.width*inset,b.top+b.height*y0,b.width*(1-2*inset),b.height*(y1-y0),word||n.className,word==='table'?2.4:1.55,word==='table'?1.8:1.25)}
 // The desk, piano, and cupboard artwork can be part of the background, not separate nodes.
 const geo=g;if(geo){const {w,h,l,t}=geo;const fixed={wardrobe:[[.01,.50,.30,.15,'wardrobe-cabinet'],[.76,.49,.24,.18,'wardrobe-vanity']],art:[[.35,.49,.31,.25,'art-table'],[.015,.38,.30,.34,'easel']],sound:[[.61,.39,.39,.28,'piano'],[.00,.38,.17,.27,'harp']],school:[[.22,.55,.53,.23,'teacher-desk']],nursery:[[.02,.45,.32,.25,'cradle']]};for(const [x,y,a,b,k] of fixed[room.id]||[])rect(l+w*x,t+h*y,w*a,h*b,k,1.3,1.2)}
 return{min,max,boxes};}
function clear(m,x,y){return x>=9&&x<=91&&y>=m.min&&y<=m.max&&!m.boxes.some(b=>x>=b.l&&x<=b.r&&y>=b.t&&y<=b.b)}
function intersects(a,b,box){let lo=0,hi=1;for(const [i,l,r] of [[0,box.l,box.r],[1,box.t,box.b]]){const dx=b[i]-a[i];if(Math.abs(dx)<1e-8){if(a[i]<l||a[i]>r)return false;continue}let u=(l-a[i])/dx,v=(r-a[i])/dx;if(u>v)[u,v]=[v,u];lo=Math.max(lo,u);hi=Math.min(hi,v);if(lo>hi)return false}return true}
function lineClear(m,a,b){return clear(m,...a)&&clear(m,...b)&&!m.boxes.some(q=>intersects(a,b,q))}
const dist=(a,b)=>Math.hypot(a[0]-b[0],1.45*(a[1]-b[1]));
function points(m){const all=[];let cols=0;for(let y=m.min;y<=m.max+.0001;y+=1.75){let row=0;for(let x=9;x<=91;x+=2){all.push({p:[x,y],ok:clear(m,x,y)});row++}cols=row}return{all,cols}}
function nearest(m,p,grid,preferFront=false){const a=[clamp(Number.isFinite(p[0])?p[0]:50,9,91),clamp(Number.isFinite(p[1])?p[1]:m.max,m.min,m.max)];if(clear(m,...a))return a;let best=null,cost=Infinity;for(const q of grid.all){if(!q.ok)continue;const score=dist(a,q.p)+(preferFront&&q.p[1]<a[1]?3.1:0);if(score<cost){best=q.p;cost=score}}return best}
// The usual unobstructed walk needs no A* grid. For a batch of candidate
// targets reuse the exact same synchronous collision snapshot and grid;
// newly dragged furniture is still measured before the next batch.
const routeGrids=new WeakMap();
function routeGrid(m){let g=routeGrids.get(m);if(!g){g=points(m);g.edges=new Map();routeGrids.set(m,g)}return g}
const offsetsR107=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1]];
function routeEdgesR107(m,grid,i){if(grid.edges.has(i))return grid.edges.get(i);const {all,cols}=grid,ix=i%cols,iy=Math.floor(i/cols),v=[];for(const [dx,dy] of offsetsR107){const nx=ix+dx,ny=iy+dy,j=ny*cols+nx;if(nx<0||nx>=cols||ny<0||j>=all.length||!all[j].ok||!lineClear(m,all[i].p,all[j].p))continue;v.push([j,dist(all[i].p,all[j].p)])}grid.edges.set(i,v);return v}
function clippedPoint(m,p){return [clamp(Number.isFinite(p[0])?p[0]:50,9,91),clamp(Number.isFinite(p[1])?p[1]:m.max,m.min,m.max)]}
function findRoute(m,from,to){const fromDirect=clippedPoint(m,from),toDirect=clippedPoint(m,to);if(lineClear(m,fromDirect,toDirect))return walkLine([fromDirect,toDirect]);const grid=routeGrid(m),a=nearest(m,from,grid),b=nearest(m,to,grid,true);if(!a)return null;if(!b)return walkLine([a]);if(lineClear(m,a,b))return walkLine([a,b]);const {all,cols}=grid;let start=-1,end=-1,sa=Infinity,sb=Infinity;for(let i=0;i<all.length;i++){const q=all[i];if(!q.ok)continue;const ad=dist(a,q.p),bd=dist(b,q.p);if(ad<sa&&lineClear(m,a,q.p)){sa=ad;start=i}if(bd<sb&&lineClear(m,b,q.p)){sb=bd;end=i}}if(start<0||end<0)return walkLine([a]);const prev=new Int32Array(all.length).fill(-1),cost=new Float64Array(all.length).fill(Infinity),closed=new Uint8Array(all.length);const queue=[start],h=new Float64Array(all.length).fill(-1),heur=i=>h[i]<0?(h[i]=dist(all[i].p,b)):h[i];cost[start]=0;let closest=start;while(queue.length){let k=0;for(let j=1;j<queue.length;j++)if(cost[queue[j]]+heur(queue[j])<cost[queue[k]]+heur(queue[k]))k=j;const i=queue.splice(k,1)[0];if(closed[i])continue;closed[i]=1;if(heur(i)<heur(closest))closest=i;if(i===end){closest=end;break}for(const [j,w] of routeEdgesR107(m,grid,i)){if(closed[j])continue;const v=cost[i]+w;if(v<cost[j]){cost[j]=v;prev[j]=i;queue.push(j)}}}let seq=[];for(let i=closest;i>=0;i=prev[i]){seq.push(all[i].p);if(i===start)break}seq.reverse();seq.unshift(a);if(closest===end)seq.push(b);const smooth=[seq[0]];for(let i=0;i<seq.length-1;){let j=seq.length-1;while(j>i+1&&!lineClear(m,seq[i],seq[j]))j--;smooth.push(seq[j]);i=j}return walkLine(smooth)}
function route(x,y,tx,ty){const m=heroMap();return findRoute(m,[x,y],[tx,ty])||walkLine([[clamp(x,9,91),clamp(y,m.min,m.max)]])}
function settle(){if(!girl?.isConnected||heroWalk||roomTransition||move?.active||actionState?.inBath||actionState?.carePet||actionState?.ride||actionState?.jumping||toyRoom?.rider||partyData||girl.matches('.seatedPrincess,.trueSeat,.vanitySeated,.nurseryHolding,.sleep,.bathing,.bathHelper,.ridingSwing,.ridingSlide,.storySitting,.onPartyFloor,.r38Paired,.r38Embrace,.r36PetContact,.patting,.toyRidingHide,.bodyInvisible,.springAir,.springLand,.bedChanging,.life35Sniff'))return;const m=heroMap(),x=parseFloat(girl.style.left),y=parseFloat(girl.style.top);if(!Number.isFinite(x)||!Number.isFinite(y)||clear(m,x,y))return;const q=nearest(m,[x,y],points(m),true);if(q)at(girl,...q)}
let lastActor=null;new MutationObserver(()=>{if(girl?.isConnected&&girl!==lastActor){lastActor=girl;setTimeout(settle,0);setTimeout(settle,380)}}).observe(stage,{childList:true,attributes:true,attributeFilter:['data-room']});addEventListener('resize',()=>setTimeout(settle,120));setTimeout(settle,0);setTimeout(settle,600);stage.addEventListener('pointerup',()=>setTimeout(settle,220),true);
// Pets do not use the visual space behind large pieces of furniture. This
// conservative map extends furniture footprint towards the back wall.
function petMap(){const m=map();const blocked=new Set(['bed','sofa','chair','kchair','table','bath','petbed','storybed','chest','kitchencab','bathcab','pettub','wardrobe','wardrobe-cabinet','wardrobe-vanity','art-table','easel','teacher-desk','cradle','kitchen-furniture','life35BackdropSeat','cloudBed','storyLounger']);
 const boxes=m.boxes.map(b=>blocked.has(b.tag)||/seat|lounger|bed/i.test(b.tag)?{...b,t:m.min,b:Math.min(m.max,b.b+1),l:b.l-1,r:b.r+1}:b);
 const st=stage.getBoundingClientRect();if(st.width&&st.height){
 // A floating bed and high sofa can end just above floorMin: their lower
 // silhouette was skipped by map(). Pets still must never walk underneath.
 for(const n of stage.querySelectorAll('.floatingBed,.entity[data-word="sofa"],.closetHotspot,.stoolHotspot,.drawerHotspot')){
  if(!n.getClientRects().length)continue;const b=n.classList.contains('entity')?fitImage(n):n.getBoundingClientRect(),floating=n.matches('.floatingBed'),margin=floating?12:5;
  const l=(b.left-st.left)/st.width*100,r=(b.left+b.width-st.left)/st.width*100,bot=(b.top+b.height-st.top)/st.height*100;
  if(bot<m.min-19)continue;boxes.push({l:l-1.6,r:r+1.6,t:m.min,b:Math.min(m.max,Math.max(m.min+(floating?10:4),bot+margin)),tag:floating?'bed-under':'furniture-front'});
 }
 const g=backdropGeometry(st);if(g&&room.id==='wardrobe'){for(const [x,w] of [[.01,.31],[.76,.24]]){boxes.push({l:(g.l+g.w*x-st.left)/st.width*100-1,r:(g.l+g.w*(x+w)-st.left)/st.width*100+1,t:m.min,b:Math.min(m.max,Math.max(m.min+3,(g.t+g.h*.67-st.top)/st.height*100+4)),tag:'wardrobe-front'})}}
 }return {...m,boxes};
}
// Hero's walking floor excludes the rear of opaque furniture, not just its footprint.
function heroMap(){
 const m=petMap(),st=stage.getBoundingClientRect();if(!st.width||!st.height)return m;
 const margin=Math.max(1.2,Math.min(3.0,(girl?.querySelector('.piece')?.getBoundingClientRect().width||st.width*.08)/st.width*17));
 const solids=new Set(['table','sofa','chair','kchair','bath','bed','storybed','chest','kitchencab','bathcab','pettub','fountain','wardrobe','wardrobe-cabinet','wardrobe-vanity','art-table','easel','teacher-desk','cradle','kitchen-furniture','life35BackdropSeat','cloudBed','storyLounger','bed-under','furniture-front','wardrobe-front','piano','harp']);
 const boxes=m.boxes.map(b=>solids.has(b.tag)||/Seat|Lounger|Bed/.test(b.tag)?{...b,t:m.min,l:b.l-margin*.35,r:b.r+margin*.35,b:Math.min(m.max,b.b+.75)}:b);
 // A full-width rear obstacle is allowed to leave a narrow foreground walkway,
 // never a blocked entire room. Keep the floor bounds and do not cut holes through it.
 let max=m.max;const front=boxes.filter(b=>b.b>=max&&b.t<=m.min);
 if(front.length&&max<96){max=Math.min(96,max+1.5)}
 return {...m,max,boxes}
}
function routePetOnMap(m,x,y,tx,ty,extraBoxes=[]){const extra=Array.isArray(extraBoxes)?extraBoxes:[];return findRoute(extra.length?{...m,boxes:[...m.boxes,...extra]}:m,[x,y],[tx,ty])||null}
function routePet(x,y,tx,ty,extraBoxes=[]){return routePetOnMap(petMap(),x,y,tx,ty,extraBoxes)}
window.CastleTestNavR36=Object.freeze({route,map:heroMap,clear,lineClear,settle,petMap,routePet,routePetOnMap});
})();
