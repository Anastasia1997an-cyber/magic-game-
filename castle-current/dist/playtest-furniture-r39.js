/* Each foreground cabinet is opened in its actual room, with the original painted door.
   Background geometry remains identical. No new purchases or progression flags. */
(()=>{'use strict';if(!window.CastlePlaytestR34||!window.CastleLifeR39)return;
const ui=window.CastleLifeR39,root='./assets/playtest-furniture-r39/',items=new Map(),painted=new Map();
const configs={
 school:[{id:'school-display',name:'Витрина с учебными приборами',box:[29,183,124,269],inside:'display',double:true},{id:'school-left',name:'Шкаф с картами',box:[27,272,124,316],inside:'maps',double:true},{id:'school-right',name:'Шкаф с книгами',box:[416,282,492,319],inside:'books',double:true},{id:'globe',name:'Покрутить глобус',box:[121,224,172,293],globe:true}],
 art:[{id:'art-top',name:'Ящик с карандашами',box:[372,254,462,271],inside:'pencils'},{id:'art-middle',name:'Ящик с кисточками',box:[372,274,463,292],inside:'brushes'},{id:'art-bottom',name:'Ящик с красками',box:[371,297,464,315],inside:'paints'}],
 living:[{id:'living-drawer',name:'Ящик книжного шкафа',box:[23,138,99,160],inside:'books',prop:'books'}]
};
function backdrop(){const img=stage.querySelector('.paintBackdrop');if(!img?.naturalWidth)return null;const fit=getComputedStyle(img).objectFit,r=img.getBoundingClientRect(),w=img.naturalWidth,h=img.naturalHeight,sc=fit==='contain'?Math.min(r.width/w,r.height/h):Math.max(r.width/w,r.height/h),pos=getComputedStyle(img).objectPosition.split(' '),axis=(v,free)=>v==='left'||v==='top'?0:v==='right'||v==='bottom'?free:v?.endsWith('%')?free*parseFloat(v)/100:free/2;return{im:img,w:r.width===0?0:fit==='fill'?r.width:w*sc,h:fit==='fill'?r.height:h*sc,l:r.left+axis(pos[0],r.width-w*sc),t:r.top+axis(pos[1],r.height-h*sc)}}
function geometry(c){const b=stage.getBoundingClientRect();if(c.prop){const n=itemNode(c.prop);if(!n?.isConnected||!n.querySelector('img')?.src.includes('ec11c6649503dd263efa643fd9e52e8487629cfb1cb1e31443aa1f8b02fb884c'))return null;const r=fitImage(n);return{l:r.left-b.left,t:r.top-b.top,w:r.width,h:r.height,iw:119,ih:171}}
 const g=backdrop();if(!g||!g.im.src.includes('restoration-v21/clean-'+room.id+'.webp'))return null;return{l:g.l-b.left,t:g.t-b.top,w:g.w,h:g.h,iw:510,ih:510}}
function paint(c,rec,g=geometry(c)){if(!g){if(!rec.wrap.hidden)rec.wrap.hidden=true;if(!rec.button.hidden)rec.button.hidden=true;return}const [x0,y0,x1,y1]=c.box;const px=v=>Math.round(v*100)/100+'px';const x=px(g.l+g.w*x0/g.iw),y=px(g.t+g.h*y0/g.ih),w=px(g.w*(x1-x0)/g.iw),h=px(g.h*(y1-y0)/g.ih),key=[x,y,w,h].join('|');if(rec.wrap.hidden)rec.wrap.hidden=false;if(rec.button.hidden)rec.button.hidden=false;if(rec.geometryKey!==key){rec.geometryKey=key;rec.wrap.style.cssText=`left:${x};top:${y};width:${w};height:${h}`;rec.button.style.cssText=rec.wrap.style.cssText}if(c.globe&&!rec.surface.dataset.r105Positioned){const ratioX=(129-x0)/(x1-x0),ratioY=(236-y0)/(y1-y0);rec.surface.style.cssText=`left:${ratioX*100}%;top:${ratioY*100}%;width:${(163-129)/(x1-x0)*100}%;height:${(275-236)/(y1-y0)*100}%`;rec.surface.dataset.r105Positioned='1'}}
function open(c,rec){if(!ui.safe()||!rec.wrap.isConnected)return;if(rec.open&&!c.globe){rec.open=false;rec.wrap.classList.remove('r39Open');rec.button.setAttribute('aria-expanded','false');tone('cupboard');return}
 const b=stage.getBoundingClientRect(),r=rec.wrap.getBoundingClientRect(),h=girl.getBoundingClientRect();const nx=(r.left+r.width*.5-b.left)/b.width*100;
 // Reach the handle from the floor. The nearest accessible point is selected by the collision map.
 const y=limit((r.top+r.height*.48+h.height*.65-b.top)/b.height*100,room.id==='school'?69:67,92);const gap=limit(h.width*.39/b.width*100,5,11);
 if(c.globe){
  const sr=stage.getBoundingClientRect(),hero=girl,roomAt=room.id,cx=(r.left+r.width*.5-sr.left)/sr.width*100,cy=(r.top+r.height*.46-sr.top)/sr.height*100;
  const targetX=limit(cx-h.width*.56/sr.width*100,9,91),targetY=limit(cy+h.height*.71/sr.height*100,68,82);
  ui.closeMenu();abortHero();walkPrincess(targetX,targetY,()=>{if(room.id!==roomAt||hero!==girl||!rec.wrap.isConnected||!ui.safe())return;face(hero,1);animate(hero,'r36ObjectTouch',1450);rec.surface.classList.remove('r39Spinning');void rec.surface.offsetWidth;rec.surface.classList.add('r39Spinning');tone('tap');window.CastleActionVoiceR40?.event('object:globe')});return
 }
 ui.approach(rec.wrap,(hero)=>{if(!rec.wrap.isConnected)return;animate(hero,'r36ObjectTouch',c.globe?1250:1050);
 if(c.globe){rec.surface.classList.remove('r39Spinning');void rec.surface.offsetWidth;rec.surface.classList.add('r39Spinning');tone('tap');window.CastleActionVoiceR40?.event('object:globe');return}
 rec.open=true;rec.wrap.classList.add('r39Open');rec.button.setAttribute('aria-expanded','true');tone('cupboard');window.CastleActionVoiceR40?.event('cabinet:'+c.id)},{gap,y,x:nx});
}
function mount(c,g){const wr=el('div','r39Furniture'+(c.prop?' r39PropDrawer':'')+(c.globe?' r39Globe':c.double?' r39Double':' r39Drawer')),b=makeButton('r39FurnitureButton',c.name);b.title=c.name;b.setAttribute('aria-label',c.name);b.type='button';const rec={wrap:wr,button:b,open:false};
 if(c.globe){const surface=el('span','r39GlobeSurface');wr.append(surface);rec.surface=surface}
 else{b.setAttribute('aria-expanded','false');const inner=el('img','r39FurnitureInside');inner.src=root+'inside-'+c.inside+'.webp';inner.alt='';wr.append(inner);for(const which of c.double?['left','right']:['whole']){const flap=el('span','r39FurnitureDoor '+which);flap.style.backgroundImage=`url("${root+c.id}.webp")`;wr.append(flap)}}
 for(const t of ['pointerdown','pointerup','pointermove','pointercancel'])b.addEventListener(t,e=>e.stopPropagation());b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();open(c,rec)});stage.append(wr,b);items.set(c.id,rec);paint(c,rec,g)
}
let lastRoom='',lastBG='';
function sync(){if(!stage?.isConnected)return;const bg=stage.querySelector('.paintBackdrop')?.src||'';if(lastRoom!==room.id||bg!==lastBG){for(const x of items.values()){x.wrap.remove();x.button.remove()}items.clear();lastRoom=room.id;lastBG=bg}
 for(const c of configs[room.id]||[]){const g=geometry(c);let r=items.get(c.id);if(!g){if(r)paint(c,r,null);continue}if(!r?.wrap.isConnected||!r?.button.isConnected){r?.wrap.remove();r?.button.remove();mount(c,g)}else paint(c,r,g)}
}
// Existing actual cupboards/chests retain their original contents and actions; approach before opening.
const old=playWith;let bypass=false;
playWith=function(n){const k=n?.dataset?.word;if(!bypass&&ui.safe()&&n?.isConnected&&['kitchencab','bathcab','petcab','chest'].includes(k)){
 const b=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),h=girl.getBoundingClientRect(),x=(r.left+r.width/2-b.left)/b.width*100,y=limit((r.bottom-b.top)/b.height*100,68,93),gap=limit(h.width*.4/b.width*100,5,12);
 if(ui.approach(n,a=>{animate(a,'r36ObjectTouch',850);bypass=true;try{old(n);window.CastleActionVoiceR40?.event('object:'+k)}finally{bypass=false}},{gap,x,y}))return
 }return old(n)};
let nurseryBypass=false;stage.addEventListener('click',e=>{const n=e.target.closest('.nurseryCabinetButton');if(!n||nurseryBypass||!ui.safe()||nurseryHeld||nurseryCabinetOpen)return;e.preventDefault();e.stopImmediatePropagation();const b=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),x=(r.left+r.width*.5-b.left)/b.width*100;ui.approach(n,a=>{animate(a,'r36ObjectTouch',900);nurseryBypass=true;try{n.click();window.CastleActionVoiceR40?.event('cabinet:nursery')}finally{nurseryBypass=false}},{gap:6,x,y:79})},true);
let queued=0;function queueFurniture(){if(queued)return;queued=requestAnimationFrame(()=>{queued=0;sync()})}
 // Stage often gains and loses pets, speech bubbles, hearts and animation
 // overlays. Those have no effect on a cabinet's geometry.
 const furnitureRelevant=n=>n.nodeType===1&&(n.matches?.('.art,.paintBackdrop,.entity[data-word="books"]')||n.querySelector?.('.paintBackdrop,.entity[data-word="books"]'));
 new MutationObserver(records=>{if(records.some(r=>r.type==='attributes'&&r.attributeName==='data-room'||[...r.addedNodes,...r.removedNodes].some(furnitureRelevant)))queueFurniture()}).observe(stage,{childList:true,attributes:true,attributeFilter:['data-room']});
 stage.addEventListener('load',e=>{if(e.target?.matches?.('.paintBackdrop,.entity[data-word="books"] img'))queueFurniture()},true);
 addEventListener('resize',queueFurniture);(window.CastleRuntimeR108?.every||setInterval)(()=>{if(configs[room.id])queueFurniture()},600,{label:"cabinet geometry"});setTimeout(queueFurniture,0);setTimeout(queueFurniture,800);
window.CastleFurnitureR39={sync};
})();
