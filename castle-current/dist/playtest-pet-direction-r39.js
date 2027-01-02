/* R40: one source of direction, actual animation frame selected BEFORE moving the foot anchor. */
(()=>{'use strict';if(!window.CastlePlaytestR34)return;
const root='./assets/playtest-pet-direction-r39/',cache=new Map(),tracker=new WeakMap();let scheduled=0,last=0;
const key=p=>p.id==='corgi'?'corgi':p.id==='cloud-kitten'?'white':p.id==='snow-kitten'?null:p.look;
const pack=p=>p.id==='corgi'?'_corgi':p.id==='cloud-kitten'?'_cloudKitten':p.look;
function ordinary(p){return !!key(p)&&(p.id==='corgi'||!petPackThemeR18())&&castlePetFrames(p)===castleOrdinaryRefsR18[pack(p)]}
function get(k){if(!cache.has(k)){const im=new Image();const src=k.startsWith('corgi-')?window.CastleCorgiR58?.asset(k.slice(6)):root+k+'.webp';if(src)im.src=src;cache.set(k,im)}return cache.get(k)}
function preload(a){if(!ordinary(a.p))return;const k=key(a.p);for(const d of ['side0','side1','back0','back1','front0','front1'])get(k+'-'+d)}
function state(a){let d=tracker.get(a.node);if(!d){d={x:a.x,y:a.y,heading:'front',flip:1,dist:0,faceUntil:0,im:null,src:''};tracker.set(a.node,d);preload(a)}return d}
function direction(dx,dy,previous={heading:'front',flip:1}){if(Math.abs(dx)+Math.abs(dy)<.035)return{heading:previous.heading,flip:previous.flip};const s=stage.getBoundingClientRect(),vx=dx*s.width,vy=dy*s.height;
 if(Math.abs(vx)>=Math.abs(vy)*.95)return{heading:'side',flip:vx<0?-1:1};return{heading:vy<0?'back':'front',flip:1}}
const eq=(a,b)=>a.heading===b.heading&&(a.heading!=='side'||a.flip===b.flip);
function apply(a,d,dir){d.heading=dir.heading;d.flip=dir.flip;if(dir.heading==='side')face(a.node,dir.flip);else face(a.node,1)}
function faceHero(a,ms=2500){if(!a?.node?.isConnected||!girl?.isConnected)return;const d=state(a);d.faceUntil=performance.now()+ms;apply(a,d,direction(parseFloat(girl.style.left)-a.x,parseFloat(girl.style.top)-a.y,d));paint(a,d,false)}
function blocked(n,a,walking){return !n.isConnected||!ordinary(a.p)||n.matches('.r38Paired,.r38Face,.r38Laugh,.held,.full,.bellySleeping,.inPetTub,.trueSeat,.storyPetSit,.seatedPet,.tummySad,.nannyPetHappy')||(!walking&&(n.matches('[data-hungry-face],[data-weather-feeling="scared"],[data-weather-feeling="cold"]')||['nap','roll','graze','purr','hop'].includes(a.state)||petIsSleeping(a.p.id)))}
function clean(n,d){if(n.classList.contains('r39Directional'))n.classList.remove('r39Directional');if(d.im&&!d.im.hidden)d.im.hidden=true}
function paint(a,d,walking){const n=a.node;if(blocked(n,a,walking)){clean(n,d);return}
 // When standing, retain original front expression. During forward travel use actual frontal frames.
 if(!walking&&d.heading==='front'&&d.faceUntil<performance.now()&&!d.turning){clean(n,d);return}
 const stamp=performance.now();if(walking&&(!d.stride||stamp-(d.strideAt||0)>220)){d.stride=Math.max(4,n.getBoundingClientRect().width*.15);d.strideAt=stamp}const k=key(a.p),phase=walking?Math.floor(d.dist/(d.stride||4))%2:0,im=get(k+'-'+d.heading+phase),fallback=get(k+'-'+d.heading+'0'),src=im.complete&&im.naturalWidth?im:fallback;if(!src.complete||!src.naturalWidth){clean(n,d);return}
 const piece=n.querySelector('.piece');if(!piece){clean(n,d);return}
 if(!d.im?.isConnected){d.im=el('img','r39PetDirection');d.im.alt='';d.im.draggable=false;piece.append(d.im);d.src=''}
 if(d.src!==src.src){d.im.src=src.src;d.src=src.src}
 const flip=d.heading==='side'?d.flip:1;if(d.im.style.getPropertyValue('--r39Flip')!==String(flip))d.im.style.setProperty('--r39Flip',flip);if(d.im.hidden)d.im.hidden=false;if(!n.classList.contains('r39Directional'))n.classList.add('r39Directional')
}
function plan(a,w){const d=state(a),rect=stage.getBoundingClientRect();
 const segs=w.line.segments;if(!segs.length)return null;
 let time=0,dist=0,prev={heading:d.heading,flip:d.flip};
 const base=Math.max(280,w.ms),list=segs.map((s,i)=>{const dir=direction(s.b[0]-s.a[0],s.b[1]-s.a[1],prev);const turn=eq(prev,dir)?0:(i===0?180:125);
  const dur=Math.max(75,base*s.d/w.line.length);const px=Math.hypot((s.b[0]-s.a[0])*rect.width/100,(s.b[1]-s.a[1])*rect.height/100);
  const item={a:s.a,b:s.b,dir,prev,turn,dur,at:time,dist,px};time+=turn+dur;dist+=px;prev=dir;return item});
 const m={list,total:time,done:false};w.ms=time;w.r40=m;d.dist=0;d.faceUntil=0;return m
}
function step(a,t,w){
 // Legacy custom-painted and porcelain pets preserve their own graphics and orientation logic.
 if(!ordinary(a.p)||!a.node?.isConnected)return false;
 const d=state(a),m=w.r40||plan(a,w);if(!m)return false;
 const elapsed=Math.max(0,t-w.start),s=m.list.find(q=>elapsed<q.at+q.turn+q.dur)||m.list.at(-1),local=elapsed-s.at,turning=local<s.turn;
 if(turning){d.turning=true;const u=s.turn?local/s.turn:1;
  const intermediate=s.prev.heading==='side'&&s.dir.heading==='side'&&s.prev.flip!==s.dir.flip&&u<.55?{heading:'front',flip:1}:u<.3?s.prev:s.dir;
  apply(a,d,intermediate);paint(a,d,false);a.x=s.a[0];a.y=s.a[1];at(a.node,a.x,a.y);a.node.dataset.r40Turning='1';return true
 }
 d.turning=false;delete a.node.dataset.r40Turning;apply(a,d,s.dir);
 const q=limit((local-s.turn)/s.dur,0,1),progress=q*q*(3-2*q);d.dist=s.dist+s.px*progress;
 // The facing sprite and its step are committed before position changes. No second flip.
 paint(a,d,true);a.x=s.a[0]+(s.b[0]-s.a[0])*progress;a.y=s.a[1]+(s.b[1]-s.a[1])*progress;d.x=a.x;d.y=a.y;at(a.node,Math.round(a.x*100)/100,Math.round(a.y*100)/100);
 if(elapsed>=m.total){a.walking=null;setAction(a,w.after||'idle',t,activityLength[w.after]||1100);d.turning=false;delete a.node.dataset.r40Turning}
 return true
}
function begin(a,w){window.CastlePetLifeR38?.clearJealousMood?.(a.node);if(!ordinary(a.p)||!w?.line?.segments?.length)return;const d=state(a);d.faceUntil=0;const m=plan(a,w);if(m){d.turning=m.list[0].turn>0;apply(a,d,m.list[0].turn?m.list[0].prev:m.list[0].dir);paint(a,d,false)}}
function tick(t){scheduled=0;if(!running)return;scheduled=setTimeout(()=>tick(performance.now()),110);if(document.hidden||window.CastlePlatformEmbedPaused?.()===true||roomTransition||visiting()||!stage.isConnected)return;last=t;const hx=parseFloat(girl?.style.left),hy=parseFloat(girl?.style.top);
 for(const a of actors.values()){const n=a.node;if(!n?.isConnected)continue;const d=state(a);
  // Synchronous movement owns direction and paint; this loop handles idle gaze only.
  if(a.walking&&ordinary(a.p))continue;
  d.x=a.x;d.y=a.y;d.turning=false;delete n.dataset.r40Turning;
  if(Number.isFinite(hx)&&Number.isFinite(hy)&&(d.faceUntil>t||heroWalk&&Math.hypot(hx-a.x,hy-a.y)<14)){apply(a,d,direction(hx-a.x,hy-a.y,d))}
  paint(a,d,false)
 }}
let running=false;function start(){if(running||document.hidden||window.CastlePlatformEmbedPaused?.()===true)return;running=true;last=0;tick(performance.now())}
function pause(){running=false;if(scheduled)clearTimeout(scheduled);scheduled=0;}
start();addEventListener('pagehide',pause);addEventListener('pageshow',start);document.addEventListener('visibilitychange',()=>document.hidden||window.CastlePlatformEmbedPaused?.()===true?pause():start());addEventListener('castle-platform-pause',()=>document.hidden||window.CastlePlatformEmbedPaused?.()===true?pause():start());
function facePoint(a,x,y){if(!a?.node?.isConnected)return;const d=state(a);d.faceUntil=0;apply(a,d,direction(x-a.x,y-a.y,d));paint(a,d,false)}
window.CastlePetDirectionR39={faceHero,facePoint,heading:a=>state(a).heading,begin,step,plan};
})();
