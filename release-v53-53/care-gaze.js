/* CARE_GAZE_V551 — only registered source sprite pixels, no artificial eye decals. */
(()=>{
 'use strict';
 const slots=new Map(),expectUntil=new WeakMap();let frame=0,lastPaint=0;
 const petIdle=__PET_IDLE_MAP__;
 const petSit={cat:[[126,85,16,14],[168,64,10,12]],dog:[[158,81,18,17],[211,56,11,13]],rabbit:[[86,120,13,12],[132,108,8,11]],sheep:[[117,87,16,16],[165,65,10,13]],pony:[[178,90,17,14],[225,69,8,11]],horse:[[168,90,17,15],[214,73,8,10]],unicorn:[[177,104,17,14],[218,89,9,12]],dragon:[[175,86,17,15],[220,66,9,11]],'cloud-kitten':[[90,84,16,14],[45,63,10,12]]};
 const smooth=v=>{v=Math.max(0,Math.min(1,v));return v*v*(3-2*v)};
 const clamp=(v,l,h)=>Math.max(l,Math.min(h,v));
 function current(node){
  const hero=node===girl,host=node.querySelector(hero?'.paintedCharacter':'.paintedBeast');if(!host||node.querySelector('.spaCucumbers')||!node.isConnected)return null;
  if(hero&&(!node.matches('.vanitySeated,.bathing')||node.dataset.outfit==='myPortraitV37'))return null;
  const img=[...host.querySelectorAll(':scope>img.paintPose')].find(i=>i.complete&&i.naturalWidth&&i.offsetWidth&&Number(getComputedStyle(i).opacity)>.9&&getComputedStyle(i).visibility!=='hidden'&&getComputedStyle(i).display!=='none');
  if(!img)return null;
  const w=img.naturalWidth,h=img.naturalHeight;let eyes;
  if(hero){
   if(node.classList.contains('vanitySeated')&&(dressingData().glasses!=='none'||dressingData().eyes!=='natural'))return null;
   const pair=[...(heroFrameMeta.get(host)?.values()||[])].find(e=>e[0]===img),meta=pair?.[1];
   if(!meta?.w||!meta?.h||Math.abs(w/h-meta.w/meta.h)>.025)return null;
   let f=meta.face;if(!f&&img.classList.contains('pose-bath')&&meta.w===309&&meta.h===421)f=[[160,146],[225,129]];
   if(!f?.[0]||!f?.[1])return null;
   const d=Math.hypot(f[0][0]-f[1][0],f[0][1]-f[1][1]);if(d<15)return null;
   eyes=f.slice(0,2).map(([x,y],i)=>[x*w/meta.w,y*h/meta.h,d*(i===0?.285:.255)*w/meta.w,d*.25*h/meta.h]);
  }else{
   const file=img.getAttribute('src')?.split('/').pop()?.split('?')[0];
   let k=node.dataset.pet==='cloud-kitten'?'cloud-kitten':node.dataset.look;
   if(!file?.startsWith('porcelain-pet-'))return null;
   if(file.endsWith('-sit.webp')&&h===300)eyes=petSit[k];
   else if(file.endsWith('-idle.webp'))eyes=petIdle[k]?.map(([x,y,rx,ry])=>[x*w,y*h,rx*w*1.22,ry*h*1.17]);
  }
  if(!eyes?.length)return null;
  return{hero,host,img,w,h,eyes};
 }
 function makePatch(info,eye){
  const [cx,cy,rx,ry]=eye,{w,h,img}=info,xx=Math.floor(cx-rx*1.28),yy=Math.floor(cy-ry*1.25),pw=Math.ceil(rx*2.56),ph=Math.ceil(ry*2.5);
  if(xx<0||yy<0||xx+pw>w||yy+ph>h||pw*ph>28000)return null;
  const canvas=document.createElement('canvas');canvas.width=pw;canvas.height=ph;canvas.className='careGazeEye';canvas.setAttribute('aria-hidden','true');canvas.style.pointerEvents='none';
  const c=canvas.getContext('2d',{willReadFrequently:true});if(!c)return null;c.drawImage(img,xx,yy,pw,ph,0,0,pw,ph);
  const data=c.getImageData(0,0,pw,ph),p=data.data,midX=cx-xx,midY=cy-yy;let dark=0,total=0;
  // Refuse the patch if its registered centre isn't really an opaque iris.
  for(let j=0;j<ph;j++)for(let i=0;i<pw;i++)if(Math.hypot((i-midX)/rx,(j-midY)/ry)<.41){let k=(j*pw+i)*4;total++;if(p[k+3]>245&&Math.min(p[k],p[k+1],p[k+2])<145&&Math.max(p[k],p[k+1],p[k+2])<195)dark++;}
  if(dark/Math.max(1,total)<.34)return null;
  return {canvas,c,p,out:c.createImageData(pw,ph),xx,yy,pw,ph,midX,midY,rx,ry};
 }
 function paintPatch(q,dx,dy){
  const {p,out,rx,ry,pw,ph,midX,midY}=q,o=out.data;o.fill(0);
  // Warp inward from a fixed eyelid boundary: source iris, catchlights and sclera
  // travel together. No synthetic white fill, skin rectangle or doubled eyes.
  for(let j=0;j<ph;j++)for(let i=0;i<pw;i++){
   const k=(j*pw+i)*4,rad=Math.hypot((i-midX)/rx,(j-midY)/ry),gate=smooth((1.06-rad)/.72);
   if(gate<.008||p[k+3]<249)continue;
   const sx=clamp(i-dx*rx*.39*gate,0,pw-1.001),sy=clamp(j-dy*ry*.31*gate,0,ph-1.001);const x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0,k00=4*(y0*pw+x0),k01=k00+4,k10=k00+4*pw,k11=k10+4;
   if(Math.min(p[k00+3],p[k01+3],p[k10+3],p[k11+3])<249)continue;
   for(let c=0;c<3;c++)o[k+c]=(p[k00+c]*(1-fx)+p[k01+c]*fx)*(1-fy)+(p[k10+c]*(1-fx)+p[k11+c]*fx)*fy;
   o[k+3]=255;
  }
  q.c.putImageData(out,0,0);
 }
 function clearNode(n,s){for(const q of s?.patches||[])q.canvas.remove();n.classList.remove('careWatching');delete n.dataset.careGazeX;delete n.dataset.careGazeY;slots.delete(n)}
 function place(info,q){const scale=Math.min(info.img.offsetWidth/info.w,info.img.offsetHeight/info.h),originX=info.img.offsetLeft+(info.img.offsetWidth-info.w*scale)/2,originY=info.img.offsetTop+info.img.offsetHeight-info.h*scale;
  Object.assign(q.canvas.style,{left:(originX+q.xx*scale)+'px',top:(originY+q.yy*scale)+'px',width:(q.pw*scale)+'px',height:(q.ph*scale)+'px'});
 }
 function step(now){frame=0;if(document.hidden){clearAll();return}if(now-lastPaint<28){frame=requestAnimationFrame(step);return}lastPaint=now;
  for(const [n,s] of slots){
   if(!n.isConnected||roomTransition||!shade.hidden||prefs.speech||visiting()||s.room!==room.id||n.matches('.full,.bellySleeping,.petCareHappy,.tummySad,[data-weather-feeling="scared"],[data-weather-feeling="cold"]')){clearNode(n,s);continue}
   let info;try{info=current(n)}catch{}if(!info){for(const q of s.patches||[])q.canvas.remove();s.patches=[];s.img=null;if(now>s.until)clearNode(n,s);continue}
   if(s.img!==info.img||s.src!==info.img.getAttribute('src')||s.patches?.some(q=>!q.canvas.isConnected)){for(const q of s.patches||[])q.canvas.remove();s.patches=[];s.img=info.img;s.src=info.img.getAttribute('src');try{s.patches=info.eyes.map(e=>makePatch(info,e)).filter(Boolean);for(const q of s.patches)info.host.append(q.canvas)}catch{s.patches=[]}}
   const box=info.img.getBoundingClientRect(),scale=Math.min(box.width/info.w,box.height/info.h),cx=(info.eyes.reduce((a,e)=>a+e[0],0)/info.eyes.length)*scale,cy=(info.eyes.reduce((a,e)=>a+e[1],0)/info.eyes.length)*scale;
   let sign=1;try{const mat=new DOMMatrix(getComputedStyle(info.host).transform);if(mat.a<0)sign=-1;const outer=new DOMMatrix(getComputedStyle(info.host.parentElement).transform);if(outer.a<0)sign*=-1}catch{}
   const targetX=now>s.until?0:clamp((s.x-(box.left+(box.width-info.w*scale)/2+(sign>0?cx:info.w*scale-cx)))/Math.max(10,box.width*.36),-1,1)*sign;
   const targetY=now>s.until?0:clamp((s.y-(box.bottom-info.h*scale+cy))/Math.max(10,box.height*.25),-1,1);
   s.dx+=(targetX-s.dx)*.49;s.dy+=(targetY-s.dy)*.49;
   if(now>s.until&&Math.abs(s.dx)+Math.abs(s.dy)<.035){clearNode(n,s);continue}
   if(Math.abs(s.dx)+Math.abs(s.dy)<.03){for(const q of s.patches)q.canvas.style.visibility='hidden';continue}
   for(const q of s.patches){q.canvas.style.visibility='visible';place(info,q);paintPatch(q,s.dx,s.dy)}
   n.dataset.careGazeX=s.dx.toFixed(2);n.dataset.careGazeY=s.dy.toFixed(2);
  }
  if(slots.size)frame=requestAnimationFrame(step);
 }
 function look(n,x,y){if(!n?.isConnected||!Number.isFinite(x)||!Number.isFinite(y)||prefs.speech||visiting()||document.hidden||roomTransition)return;
  if(n!==girl&&(!eligible(actors.get(n.dataset.pet),true)||weatherPetMode()))return;
  if(n===girl&&!n.matches('.vanitySeated,.bathing'))return;
  let s=slots.get(n);if(!s){s={room:room.id,dx:0,dy:0,patches:[],img:null};slots.set(n,s)}
  Object.assign(s,{x,y,until:performance.now()+850});n.classList.add('careWatching');if(!frame)frame=requestAnimationFrame(step);
 }
 function end(n){const s=slots.get(n);if(s)s.until=performance.now()+180}
 function clearAll(){cancelAnimationFrame(frame);frame=0;for(const [n,s] of slots)clearNode(n,s)}
 function eligible(a,allowHeld=false){return !!a?.node?.isConnected&&!a.p.bellySleep&&!a.p.tummySad&&!petIsSleeping(a.p.id)&&!a.node.matches('.full,.bellySleeping,.tummySad,[data-weather-feeling="scared"],[data-weather-feeling="cold"]')&&(allowHeld||!a.node.matches('.held,.inPetTub'))&&!['nap','sleep'].includes(a.state)}
 function wait(n,x,y){const a=actors.get(n?.dataset?.pet);if(!eligible(a,true)||weatherPetMode()||visiting())return;
  expectUntil.set(n,performance.now()+1450);if(a.seat==null&&a.storyBed==null&&!n.matches('.held,.inPetTub')){a.walking=null;a.after=null;setAction(a,'idle',performance.now(),1450)}
  look(n,x,y);
 }
 function hold(a,t){
  if(!eligible(a)||weatherPetMode()||visiting()||!shade.hidden)return false;
  // All awake pets wait while a portion is carried or selected, so a child does not have to chase them.
  const waiting=(expectUntil.get(a.node)||0)>t||room.id==='kitchen'&&(!!foodDrag?.active||Number.isInteger(actionState?.food));
  if(!waiting)return false;
  if(a.seat!=null||a.storyBed!=null)return false;
  if(a.walking||a.state!=='idle'){a.walking=null;a.after=null;setAction(a,'idle',t,1450)}else a.until=Math.max(a.until,t+550);
  return true;
 }
 function drop(n,x,y){if(!n?.dataset.pet)return;wait(n,x,y);end(n)}
 function react(tool){const n=girl;if(!n?.isConnected)return;
  window.CastleReactions?.princessCare(tool);
  if(n.classList.contains('vanitySeated')&&!reduced.matches){animate(n,'vanityTouched',340)}
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearAll()});window.addEventListener('pagehide',clearAll);window.addEventListener('resize',clearAll);
 // The renderer is called only by active care and feeding/drag gestures.
 window.CastleCareGaze={look,end,clear:clearAll,wait,hold,drop,react};
})();
