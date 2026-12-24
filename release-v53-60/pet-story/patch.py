#!/usr/bin/env python3
"""Add the pet discovery story to an existing 53.59 castle build, without altering source."""
from pathlib import Path
import sys
src,dst=map(Path,sys.argv[1:3])
s=src.read_text()
if 'PET_DISCOVERY_STORY_V60' in s:
    raise SystemExit('Already patched')
def replace(old,new):
    global s
    if s.count(old)!=1:
        raise ValueError(f'Expected one source match for {old[:80]} (got {s.count(old)})')
    s=s.replace(old,new,1)
seed_config=r'''/* PET_DISCOVERY_STORY_V60 — normal save migration preserves all pets, discovery creates only found pets. */
const petDiscoveryPreview=new URLSearchParams(location.search).get('pet-story')==='preview';
const petStoryKey=petDiscoveryPreview?'petDiscoveryPreviewV1':'petDiscoveryV1';
let petDiscoveryState=null;
const petStoryIDs=new Set(BUILTIN.pets.map(p=>p.id));
function petStorySave(){putJSON(petStoryKey,petDiscoveryState);}
function petStoryInit(existing){
 const old=json(petStoryKey,null);
 if(old&&typeof old.active==='boolean'){
  petDiscoveryState={active:old.active,found:Array.isArray(old.found)?[...new Set(old.found.filter(id=>petStoryIDs.has(id)))]:[],ready:old.ready!==false};
 }else petDiscoveryState={active:petDiscoveryPreview||!existing.length,found:[],ready:true};
 petStorySave();
}
function petStoryVisible(list){
 if(!petDiscoveryState?.active)return list;
 return list.filter(p=>!petStoryIDs.has(p.id)||petDiscoveryState.found.includes(p.id));
}
'''
replace('const seeded=(async()=>{null===read("coins")&&write("coins",24);const e=await db("pets","getAll");',seed_config+'\nconst seeded=(async()=>{null===read("coins")&&write("coins",24);const e=await db("pets","getAll");petStoryInit(e);')
replace('Promise.all(BUILTIN.pets.map(async t=>','Promise.all(BUILTIN.pets.filter(t=>!petDiscoveryState.active||petDiscoveryState.found.includes(t.id)).map(async t=>')
replace('getPets:async()=>(await seeded,db("pets","getAll"))','getPets:async()=>(await seeded,petStoryVisible(await db("pets","getAll")))')
replace('pets=o.length?o:BUILTIN.pets.map(e=>({...e}))','pets=petStoryVisible(o.length?o:petDiscoveryState?.active?[]:BUILTIN.pets.map(e=>({...e})))')
replace('l.dataset.pet=e.id,setTummyMood(e,l)','l.dataset.pet=e.id,e.storyYoung===true&&l.setAttribute("data-story-young",""),setTummyMood(e,l)')
replace("t.textContent='В замке спрятались волшебные звёздочки. Найди их и открой тайные двери!'","t.textContent=petDiscoveryState?.active?'Слышишь шорох? Поищи следы во дворе. Звёздочки откроют тайные двери!':'В замке спрятались волшебные звёздочки. Найди их и открой тайные двери!'")
assets=r'''
<style id="petDiscoveryStyle">
/* Young story friends use a smaller drawn sprite, not a smaller touch target.
   Scale is independent of the existing walk/hop transform; preserve special pose alignment. */
#stage .entity.pet[data-story-young]{--story-young-scale:.86}
#stage .entity.pet[data-story-young][data-pet="dog"]{--story-young-scale:.88}
#stage .entity.pet[data-story-young][data-pet="rabbit"]{--story-young-scale:.84}
#stage .entity.pet[data-story-young][data-pet="cloud-kitten"]{--story-young-scale:.92}
#stage .entity.pet[data-story-young]:not(.trueSeat):not(.inPetTub):not(.held):not(.bellySleeping):not(.storyPetSit):not(.seatedPet)>.piece{scale:var(--story-young-scale);transform-origin:50% 95%}
#stage .entity.pet[data-story-young]:not(.trueSeat):not(.inPetTub):not(.held):not(.bellySleeping):not(.storyPetSit):not(.seatedPet)>.shadow{scale:var(--story-young-scale) 1}

#stage .petStoryTrack{position:absolute;z-index:114;transform:translate(-50%,-50%);width:clamp(44px,6.3vw,60px);height:clamp(44px,6.3vw,60px);border:1.5px solid #fff9dd;border-radius:50%;display:grid;place-items:center;color:#8f507d;background:radial-gradient(circle,#fffbe9 24%,#f8d3e2e8 74%);box-shadow:0 2px 6px #6647696b,0 0 0 4px #f8e9ae55;animation:petStoryGlow 3.2s ease-in-out infinite;touch-action:manipulation;isolation:isolate}
#stage .petStoryTrack svg{width:63%;height:63%;filter:drop-shadow(0 1px 0 white)} #stage .petStoryTrack:focus-visible{outline:3px solid #9272a5;outline-offset:3px}
#stage .petStoryTrack span{position:absolute;left:50%;top:calc(100% + 5px);transform:translateX(-50%);max-width:145px;width:max-content;padding:4px 8px;border-radius:12px;background:#fff9e9ee;color:#744269;font-size:12px;font-weight:800;pointer-events:none;box-shadow:0 2px 5px #613a6c45}
@keyframes petStoryGlow{0%,100%{box-shadow:0 2px 6px #6647696b,0 0 0 4px #f8e9ae44}50%{box-shadow:0 2px 6px #6647696b,0 0 0 9px #f8e9ae44}}
.petStoryScene {display:grid;gap:12px;justify-items:center;text-align:center;padding:6px 6px 12px}.petStoryPicture{position:relative;width:min(100%,330px);height:clamp(130px,35dvh,255px);border-radius:24px;padding:12px;display:grid;place-items:center;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 50% 70%,#fff5de 20%,#f6dfef 63%,#e0cfee);border:1px solid #fff9e1;box-shadow:inset 0 0 24px #fff8df55}
.petStoryPicture::before{content:'';position:absolute;bottom:10%;width:61%;height:10%;background:#997d9a30;border-radius:100%;filter:blur(7px);z-index:-1}
.petStoryPicture img{position:absolute;inset:10px;height:calc(100% - 20px);width:calc(100% - 20px);max-width:none;object-fit:contain;filter:drop-shadow(0 3px 4px #75577b38);animation:petStoryShiver 1.6s ease-in-out infinite}
.petStoryPicture.isSafe img{animation:petStoryHappy .6s ease-in-out 2}
.petStoryPicture.isSafe::after{content:'♡  ✧  ♡';position:absolute;right:5%;top:9%;font-size:clamp(20px,4vw,36px);line-height:1;color:#d97d9b;text-shadow:0 1px white;pointer-events:none}
@keyframes petStoryShiver{0%,100%{transform:translateX(0)}40%{transform:translateX(-1px) rotate(-.5deg)}65%{transform:translateX(1px) rotate(.5deg)}}@keyframes petStoryHappy{0%,100%{transform:none}50%{transform:translateY(-5px) scale(1.025)}}
.petStoryScene p{margin:0;max-width:34ch;font-size:clamp(15px,3vw,17px);color:#784d70;font-weight:650;line-height:1.35}
.petStoryAction,.petStoryGuide button{border:1px solid #fff8d8;border-radius:18px;min-height:44px;padding:9px 22px;color:#73456d;background:linear-gradient(#fff4d8,#f2c6e2);font-weight:850;font-size:16px;box-shadow:0 3px 8px #91729633;touch-action:manipulation;cursor:pointer}
.petStoryAction:disabled{opacity:.55}
.petStoryName{width:min(100%,280px);display:grid;gap:9px;text-align:left;color:#784d70;font-weight:700;font-size:13px}
.petStoryName input{font-size:16px;border:1px solid #b89ac2;background:#fffafa;border-radius:12px;padding:10px 12px;color:#4b3853;width:100%;box-sizing:border-box}
.petStoryGuide{display:flex;align-items:center;gap:10px;justify-content:space-between;margin:9px 0;padding:8px 10px;border:1px solid #e8c3d6;border-radius:16px;background:#fff2e4;color:#744269;font-size:13px;font-weight:700}
.petStoryGuide span{max-width:70%;line-height:1.3}.petStoryGuide button{font-size:13px;padding:7px 12px;flex-shrink:0;white-space:nowrap} 
@media(max-height:650px){.petStoryScene{gap:7px}.petStoryPicture{height:clamp(105px,26dvh,170px)}.petStoryAction{min-height:42px;padding:7px 18px}.petStoryScene p{font-size:15px}}
@media(prefers-reduced-motion:reduce){#stage .petStoryTrack,.petStoryPicture img,.petStoryPicture.isSafe img{animation:none!important}}
</style>
<script>
(()=>{'use strict';
const tales=[
 {id:'cat',room:'courtyard',at:[26,63],hint:'Шорох в цветах',intro:'Котёнок спрятался и немного дрожит. Погладим?',action:'Погладить',happy:'Теперь котёнку спокойно.',name:true},
 {id:'dog',room:'living',at:[62,69],hint:'Чьи-то следы у дивана',intro:'Щенок потерялся. Ему хочется дружить.',action:'Протянуть ладошку',happy:'Ура! Щенок больше не боится.'},
 {id:'dragon',room:'kitchen',at:[80,69],hint:'Тёплый шорох',intro:'Дракончик замёрз и спрятался в тёплой кухне.',action:'Согреть',happy:'Дракончик согрелся и радуется!'},
 {id:'cloud-kitten',room:'bathroom',at:[77,63],hint:'Мяу у полотенец',intro:'Белый котёнок спрятался у мягких полотенец.',action:'Приласкать',happy:'Котёнок счастлив и хочет играть.'},
 {id:'rabbit',room:'pillows',at:[43,63],hint:'Что-то под подушкой',intro:'Зайчонок испугался шума и спрятался.',action:'Тихонько погладить',happy:'Зайчонку уже не страшно.'},
 {id:'sheep',room:'courtyard',at:[11,43],hint:'Шорох в траве',intro:'Ягнёнок ищет друзей среди ромашек.',action:'Позвать к себе',happy:'Ягнёнок весело подпрыгнул!'},
 {id:'pony',room:'courtyard',at:[64,66],hint:'Следы копыт',intro:'Маленькая пони стесняется подойти.',action:'Познакомиться',happy:'Пони доверяет тебе!'},
 {id:'horse',room:'courtyard',at:[84,67],hint:'Кто идёт по тропинке?',intro:'Лошадка осторожно подошла к замку.',action:'Погладить',happy:'Лошадка радостно размахивает хвостом.'},
 {id:'unicorn',room:'courtyard',at:[62,45],hint:'Волшебный след',intro:'За сиянием прячется сказочный единорог.',action:'Протянуть руку',happy:'Единорог нашёл друга!'}
];
const animal=id=>BUILTIN.pets.find(p=>p.id===id);
const next=()=>petDiscoveryState?.active?tales.find(t=>!petDiscoveryState.found.includes(t.id)):null;
const last=()=>petDiscoveryState?.found.at(-1);
const safe=()=>!visiting()&&shade.hidden&&!roomTransition&&!foodDrag&&!careGesture&&!move?.active&&!stage.hasAttribute('data-bath-private');
const paw='<svg viewBox="0 0 32 32" aria-hidden="true" fill="currentColor"><ellipse cx="9" cy="8" rx="3.3" ry="4.3" transform="rotate(-23 9 8)"/><ellipse cx="16" cy="5.8" rx="3.2" ry="4"/><ellipse cx="23" cy="8" rx="3.1" ry="4.2" transform="rotate(23 23 8)"/><ellipse cx="27" cy="15" rx="3" ry="4" transform="rotate(36 27 15)"/><path d="M16 12c-4.4 0-5.8 5-9 7.6-5.8 5-.6 10 4 7.7 3.5-1.6 6.2-1.6 9.8 0 5 2.4 9.8-2.7 4.1-7.7C21.9 17 20.5 12 16 12Z"/></svg>';
let busy=false;
function mount(){
 stage.querySelectorAll('.petStoryTrack').forEach(n=>n.remove());
 const t=next(),book=$('#storyBookButton');
 if(book)book.classList.toggle('hasPetDiscovery',!!t);
 if(!t||!petDiscoveryState.ready||busy||t.room!==room.id||visiting()||!storyOpen(room.id))return;
 const b=makeButton('petStoryTrack',t.hint,paw);
 b.dataset.petDiscovery=t.id;b.style.left=t.at[0]+'%';b.style.top=t.at[1]+'%';
 if(!petDiscoveryState.found.length){const label=el('span');label.textContent='Поищи здесь!';b.append(label);}
 for(const ev of ['pointerdown','pointerup','pointermove','touchstart'])b.addEventListener(ev,e=>e.stopPropagation());
 b.addEventListener('click',e=>{e.stopPropagation();if(safe())reveal(t);});
 stage.append(b);
}
function reveal(t){
 if(!safe()||t!==next()||!petDiscoveryState.ready||busy)return;
 const p=animal(t.id);if(!p)return;
 openPanel('petDiscovery','Новый друг');
 const scene=el('div','petStoryScene'),pic=el('div','petStoryPicture'),img=el('img');
 const frames=castlePetFrames(p),sad=frames?.sad?.url||frames?.sit?.url||frames?.idle?.url,happy=frames?.idle?.url;
 img.src=artURL(sad);img.alt='';img.onerror=()=>{img.onerror=null;img.src=artURL(happy)};img.draggable=false;
 pic.append(img);const text=el('p');text.textContent=t.intro;
 const action=makeButton('petStoryAction',t.action,t.action);scene.append(pic,text,action);panel.append(scene);
 let nameInput,comforted=false;
 action.onclick=async()=>{
  if(currentPanel!=='petDiscovery'||busy)return;
  if(!comforted){
   comforted=true;img.src=artURL(happy);pic.classList.add('isSafe');text.textContent=t.happy;
   if(t.name){
    const l=el('label','petStoryName');l.textContent='Как назовём?';nameInput=el('input');nameInput.type='text';nameInput.placeholder='Мурка';nameInput.maxLength=24;nameInput.autocomplete='off';l.append(nameInput);scene.insertBefore(l,action);
   }
   action.textContent='Взять с собой';action.setAttribute('aria-label','Взять с собой');return;
  }
  busy=true;action.disabled=true;
  try{
   const stored=await db('pets','get',t.id);
   // Existing test-mode animals keep their original names, needs and placement.
   if(!stored)await db('pets','put',{...p,room:t.room,hunger:0,storyYoung:['cat','dog','rabbit','cloud-kitten'].includes(t.id)});
   if(nameInput?.value.trim()){
    const n=nameInput.value.normalize('NFC').trim().replace(/ +/g,' ');
    if(Array.from(n).length<=24&&/^[\p{L}\p{M}\p{N}]+(?:[ '\u2019\u2010\u2011-][\p{L}\p{M}\p{N}]+)*$/u.test(n)){
     const names=JSON.parse(localStorage.getItem('cloudCastle.characterNames.v1')||'{}');
     names[t.id]=n;localStorage.setItem('cloudCastle.characterNames.v1',JSON.stringify(names));localNames=readNames();queueNameRefresh();
    }
   }
   if(!petDiscoveryState.found.includes(t.id))petDiscoveryState.found.push(t.id);
   petDiscoveryState.ready=!next();petStorySave();closePanel();
   await refresh();
   const n=stage.querySelector('.pet[data-pet="'+t.id+'"]');
   if(n){castlePetCelebrate(p,n,'discover');storyNotice(next()?'Новый друг! ♡':'Все друзья нашли дом! ♡');}
   else storyNotice('Новый друг ждёт тебя в своей комнате!');
  }catch{if(currentPanel==='petDiscovery'){text.textContent='Не удалось сохранить. Попробуем ещё раз?';action.disabled=false;}}
  finally{busy=false;mount();}
 };
}
function guide(){
 if(currentPanel!=='journey'||panel.querySelector('.petStoryGuide'))return;
 const t=next();if(!t)return;
 const box=el('div','petStoryGuide'),note=el('span'),go=makeButton('','Пойти','Пойти');
 if(!petDiscoveryState.ready){
  const found=pets.find(p=>p.id===last());note.textContent='♡ Позаботься о новом друге.';
  if(found&&storyOpen(found.room)&&room.id!==found.room){go.onclick=()=>{closePanel();travelRoom(rooms.find(r=>r.id===found.room));};box.append(note,go);}
  else if(found){go.textContent='Погладить';go.setAttribute('aria-label','Погладить нового друга');go.onclick=()=>{
   closePanel();const n=stage.querySelector('.pet[data-pet="'+found.id+'"]');
   window.CastleNeeds?.care(found.id,'hug');
   if(n){castlePetCelebrate(found,n,'discover');fromNode(n,'heart');}
  };box.append(note,go);}else box.append(note);
 }else{
  const title=rooms.find(r=>r.id===t.room)?.title||'замок';
  note.textContent='🐾 '+(storyOpen(t.room)?'Ищи следы: '+title+'.':'Открой тайные двери. Там новые следы!');
  if(storyOpen(t.room)&&room.id!==t.room){go.onclick=()=>{closePanel();travelRoom(rooms.find(r=>r.id===t.room));};box.append(note,go);}else box.append(note);
 }
 panel.querySelector('.journeyHead')?.after(box);
}
const oldPaint=paint;
paint=function(...args){const result=oldPaint.apply(this,args);mount();return result;};
const oldBook=openStoryBook;
openStoryBook=function(...args){const result=oldBook.apply(this,args);guide();return result;};
const book=$('#storyBookButton');if(book)book.onclick=openStoryBook;
const oldCare=window.CastleNeeds?.care;
if(oldCare)window.CastleNeeds.care=function(id,kind,...args){
 const result=oldCare.call(this,id,kind,...args);
 if(petDiscoveryState?.active&&!petDiscoveryState.ready&&id===last()&&!visiting()&&['hug','food','wash','clean','yard','sleep','play'].includes(kind)){
  petDiscoveryState.ready=true;petStorySave();mount();
  if(next())storyNotice('Появились новые следы! 🐾');
 }
 return result;
};
seeded.then(()=>{if(stage.querySelector('.art'))mount()}).catch(()=>{});
})();
</script>
'''
# The names and story functions are lexical to their existing closures.
# Insert discovery controller inside the names closure, after initialization.
css,js=assets.split('<script>',1)
js=js.rsplit('</script>',1)[0]
replace('refreshNameUI();\n})();\n\n})();\n</script>','refreshNameUI();\n'+js+'\n})();\n\n})();\n</script>')
if s.count('</body>')!=1: raise ValueError('Unexpected body close')
s=s.replace('</body>',css+'\n</body>',1)
dst.parent.mkdir(parents=True,exist_ok=True)
dst.write_text(s)
print('Wrote',dst,'size',dst.stat().st_size)
