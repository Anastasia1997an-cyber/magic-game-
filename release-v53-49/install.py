from pathlib import Path
import sys
site=Path(sys.argv[1]);p=site/'game.html';s=p.read_text()
def once(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
a=s.index('function weatherPetSlots(t){');b=s.index('function weatherPetNaturalWalk',a)
s=s[:a]+'''/* WEATHER_TWO_COVERS_V549: hide by the actual slide AND swing, never by a fake dome. */
function weatherPetSlots(t){
 const box=stage.getBoundingClientRect();if(!box.width||!box.height)return;
 const covers=['slide','swing'].map(key=>{
  const n=itemNode(key);if(!n?.isConnected)return null;const r=fitImage(n);
  return {key,node:n,left:(r.left-box.left)/box.width*100,w:r.width/box.width*100,base:(r.top+r.height-box.top)/box.height*100,z:Math.max(1,(Number(n.style.zIndex)||Number(getComputedStyle(n).zIndex)||70)-1)};
 }).filter(Boolean);if(!covers.length)return;
 const active=[...actors.values()].filter(a=>weatherPetAwake(a)||a.node.classList.contains('held'));
 const key=[Math.round(box.width),Math.round(box.height),...covers.flatMap(c=>[c.key,Math.round(c.left),Math.round(c.w),Math.round(c.base)]),...active.map(a=>a.p.id)].join('|');
 if(key===weatherPetSlotKey)return;weatherPetSlotKey=key;weatherPetClearShelter();
 const candidates=covers.flatMap(c=>{
  const x=f=>limit(c.left+c.w*f,9,91),y=d=>limit(c.base+d,61,87);
  return [[.03,-4],[.88,-4],[.25,-2],[.74,2],[.03,4],[.96,5],[.49,1]].map(([f,d],i)=>({p:[x(f),y(d)],cover:c.key,z:c.z,priority:i}));
 });
 const reserved=[],hero=girl?.getBoundingClientRect(),heroX=hero?(hero.left+hero.width*.5-box.left)/box.width*100:50,heroY=hero?(hero.bottom-box.top)/box.height*100:90;
 const sizes=active.map(a=>{const r=a.node.getBoundingClientRect();return {a,w:limit(r.width/box.width*100,7,28),h:limit(r.height/box.height*100,9,37)};}).sort((a,b)=>a.w-b.w||a.a.index-b.a.index);
 for(const size of sizes){
  const score=c=>{
   const p=c.p;let cost=Math.hypot(size.a.x-p[0],size.a.y-p[1])*.5+c.priority*3;
   for(const r of reserved){const dx=Math.abs(p[0]-r.p[0]),dy=Math.abs(p[1]-r.p[1]),w=(size.w+r.w)*.40,h=(size.h+r.h)*.22;if(dx<w&&dy<h)cost+=160+(w-dx)*2+(h-dy)*2;}
   if(Math.abs(p[0]-heroX)<size.w*.5+7&&Math.abs(p[1]-heroY)<17)cost+=120;
   return cost;
  };
  const slot=candidates.slice().sort((x,y)=>score(x)-score(y))[0];if(!slot)continue;
  const m=weatherPetMeta(size.a),old=m.slot;m.slot=slot.p;m.cover=slot.cover;m.coverZ=slot.z;
  if(old&&Math.hypot(old[0]-m.slot[0],old[1]-m.slot[1])>2){weatherPetStopOwned(size.a,m,t);m.sheltered=false;}
  reserved.push({p:slot.p,w:size.w,h:size.h});
 }
}
''' + s[b:]
once("a.node.querySelector('.weatherPetDrops')?.remove();", """a.node.querySelector('.weatherPetDrops')?.remove();
 a.node.querySelector('.weatherFeeling')?.remove();delete a.node.dataset.weatherFeeling;delete a.node.dataset.weatherCover;a.node.style.removeProperty('--weather-cover-z');""")
once("let weatherPetStates=new WeakMap,", "let weatherPetDisplayWeather=null,weatherHappyUntil=0,weatherPetStates=new WeakMap,")
once("weatherPetClearCue();weatherPetClearShelter();weatherPetLastMode=null;weatherPetCuePending=false;", "weatherPetClearCue();weatherPetClearShelter();weatherPetLastMode=null;weatherPetDisplayWeather=null;weatherHappyUntil=0;weatherPetCuePending=false;")
once("node.classList.toggle('weatherPetSheltered',mode==='storm'&&m.sheltered);", """node.classList.toggle('weatherPetSheltered',mode==='storm'&&m.sheltered);
 if(mode==='storm'&&m.sheltered&&m.cover){node.dataset.weatherCover=m.cover;node.style.setProperty('--weather-cover-z',m.coverZ)}else{delete node.dataset.weatherCover;node.style.removeProperty('--weather-cover-z')}
 if(mode)weatherFeeling(a,mode==='storm'?'scared':'cold');
""")
once("function weatherPetTick(t=performance.now(),force=false){", """function weatherFeeling(a,kind){
 const n=a.node,labels={scared:'Мне страшно',cold:'Мне холодно',happy:'Как хорошо!',rainbow:'Какая красивая радуга!'};
 if(n.dataset.weatherFeeling===kind&&n.querySelector('.weatherFeeling'))return;
 n.dataset.weatherFeeling=kind;let b=n.querySelector('.weatherFeeling');if(!b){b=el('span','weatherFeeling');n.append(b)}
 b.dataset.feeling=kind;b.textContent=kind==='scared'?(a.index%3===0?'😢':'😟'):kind==='cold'?'🥶':kind==='rainbow'?'🌈':'😊';b.title=labels[kind];b.setAttribute('aria-label',labels[kind]);b.setAttribute('role','img');
}
function weatherPetTick(t=performance.now(),force=false){""")
once("if(!force&&t-weatherPetLastTick<420)return;weatherPetLastTick=t;", """if(!force&&t-weatherPetLastTick<420)return;weatherPetLastTick=t;
 weatherAutoTick();
 const nowWeather=stage.dataset.weather;
 if(nowWeather!==weatherPetDisplayWeather){
  const had=weatherPetDisplayWeather;weatherPetDisplayWeather=nowWeather;
  if(room.id==='courtyard'&&had&&['clear','rainbow'].includes(nowWeather))weatherHappyUntil=t+3500;
  if(['rain','storm'].includes(nowWeather)){weatherHappyUntil=0;for(const e of stage.querySelectorAll('.storyEmotion[data-actor]'))if(e.dataset.actor!=='princess')e.remove();}
 }""")
once("if(!mode){if(weatherPetWasWet){let any=false;for(const a of actors.values()){const m=weatherPetStates.get(a);if(m)any=weatherPetDecor(a,m,null,true,t)||any;}weatherPetWasWet=any;}return;}", """if(!mode){
  if(weatherPetWasWet){let any=false;for(const a of actors.values()){const m=weatherPetStates.get(a);if(m)any=weatherPetDecor(a,m,null,true,t)||any;}weatherPetWasWet=any;}
  for(const a of actors.values()){
   if(t<weatherHappyUntil&&weatherPetAwake(a))weatherFeeling(a,nowWeather==='rainbow'?'rainbow':'happy');
   else if(a.node.dataset.weatherFeeling){a.node.querySelector('.weatherFeeling')?.remove();delete a.node.dataset.weatherFeeling;}
  }return;
 }""")
once("if(c.contains('petCareHappy')&&!c.contains('held')&&frames.happy)return 'happy';","if(c.contains('petCareHappy')&&!c.contains('held')&&!['scared','cold'].includes(n.dataset.weatherFeeling)&&frames.happy)return 'happy';")
# Stop spontaneous cheerful chat while frightened, including delayed messages already queued.
once("function tickPetChat(e,t=null){if(!petChatNext)", "function tickPetChat(e,t=null){if(weatherPetMode())return;if(!petChatNext)")
once("function castEmote(e,t,o=1550){if(!e?.isConnected)", "function castEmote(e,t,o=1550){if(e?.dataset?.pet&&weatherPetMode())return()=>{};if(!e?.isConnected)")
once("if(e.dataset.actor!=='princess')e.remove();}", "if(e.dataset.actor!=='princess')e.remove();for(const e of stage.querySelectorAll('.castEmote'))e.remove();}")
# Weather badges are placed above the hiding equipment and cannot be occluded by the slide.
assert s.count("a.node.querySelector('.weatherFeeling')?.remove();delete a.node.dataset.weatherFeeling;")==2
s=s.replace("a.node.querySelector('.weatherFeeling')?.remove();delete a.node.dataset.weatherFeeling;","a.weatherBadge?.remove();a.weatherBadge=null;delete a.node.dataset.weatherFeeling;")
once("weatherPetDisplayWeather=null;weatherHappyUntil=0;weatherPetCuePending=false;", "weatherPetDisplayWeather=null;weatherHappyUntil=0;weatherPetCuePending=false;for(const b of stage.querySelectorAll('.weatherFeeling'))b.remove();")
once("if(n.dataset.weatherFeeling===kind&&n.querySelector('.weatherFeeling'))return;\n n.dataset.weatherFeeling=kind;let b=n.querySelector('.weatherFeeling');if(!b){b=el('span','weatherFeeling');n.append(b)}", """let b=a.weatherBadge;if(!b?.isConnected){b=el('span','weatherFeeling');a.weatherBadge=b;stage.append(b)}
 const r=n.getBoundingClientRect(),g=stage.getBoundingClientRect();if(g.width&&g.height){b.style.left=limit((r.left+r.width*.78-g.left)/g.width*100,5,95)+'%';b.style.top=limit((r.top-g.top)/g.height*100+2,8,90)+'%';}
 if(n.dataset.weatherFeeling===kind&&b.dataset.feeling===kind)return;
 n.dataset.weatherFeeling=kind;""")

# Weather is the temporary visual cue. Existing hunger requests remain queued and return when weather improves.
once("const k=quiet||busy||slot>=2?null:a.p.tummySad?", "const k=quiet||busy||slot>=2||weatherPetMode()?null:a.p.tummySad?")
# weather statuses take precedence over a generally 'happy' status, without overwriting existing needs.
once("if(nap)return{kind:'nap',emoji:'🌙',label:'Я дремлю',location};","""if(location==='courtyard'&&castleWeatherNow()==='storm')return{kind:'weatherScared',emoji:'😟',label:'Мне страшно, я ищу укрытие',location};
 if(location==='courtyard'&&castleWeatherNow()==='rain')return{kind:'weatherCold',emoji:'🥶',label:'Я промок и замёрз',location};
 if(nap)return{kind:'nap',emoji:'🌙',label:'Я дремлю',location};""")
once("return{kind:'ok',emoji:'💚',label:'У меня всё хорошо',location};","return{kind:'ok',emoji:location==='courtyard'?(castleWeatherNow()==='rainbow'?'🌈':'😊'):'💚',label:location==='courtyard'?'Как хорошо гулять!':'У меня всё хорошо',location};")
once("const src=castlePetFrames(p)?.idle?.url;", "const src=(['weatherScared','weatherCold'].includes(v.kind)?castlePetFrames(p)?.sad?.url:null)||castlePetFrames(p)?.idle?.url;")
once("function react(actor,kind='joy',text=''){if(!actor?.isConnected||!storySafe())return;", "function react(actor,kind='joy',text=''){if(!actor?.isConnected||!storySafe())return;if(actor.dataset.pet&&weatherPetMode())return;")
once("function fromNode(e,t){const o=e.getBoundingClientRect()", "function fromNode(e,t){if(e?.dataset?.pet&&weatherPetMode()&&['heart','star','hello','joy'].includes(t))return;const o=e.getBoundingClientRect()")
# Auto mode: only while active and only after manual selection has been respected.
once("function castleWeatherNow(){return validCastleWeather(json('yardWeather','clear'));}", """function castleWeatherNow(){return validCastleWeather(json('yardWeather','clear'));}
function weatherAutoOn(){return json('yardWeatherAuto.v1',true)!==false}
function weatherDuration(kind,manual=false,rand=Math.random){const r=Math.max(0,Math.min(1,rand()));if(manual)return 180000+r*120000;return kind==='storm'?50000+r*35000:kind==='rain'?100000+r*60000:kind==='rainbow'?90000+r*60000:240000+r*180000}
function weatherNext(kind,r=Math.random()){
 return kind==='clear'?(r<.2?'storm':'rain'):kind==='rain'?(r<.24?'storm':'rainbow'):kind==='storm'?'rainbow':'clear';
}
function weatherAutoSchedule(kind,manual=false){putJSON('yardWeatherNext.v1',Date.now()+weatherDuration(kind,manual))}
let weatherAutoLast=0;
function weatherAutoTick(now=Date.now(),force=false){
 if(!force&&now-weatherAutoLast<1500)return;weatherAutoLast=now;
 if(!weatherAutoOn()||document.hidden||visiting())return;
 const kind=castleWeatherNow(),next=Number(json('yardWeatherNext.v1',0));
 if(!Number.isFinite(next)||next<=0){weatherAutoSchedule(kind);return;}
 if(now<next||weatherPetBusy()||$('#weatherPopover')||$('#timePopover'))return;
 const change=weatherNext(kind);putJSON('yardWeather',change);weatherAutoSchedule(change);refreshGlobalSky();
}
""")
once("putJSON('yardWeather',kind);closeCastleWeather();refreshGlobalSky();", "putJSON('yardWeather',kind);weatherAutoSchedule(kind,true);closeCastleWeather();refreshGlobalSky();")
once("cultureYardAddControl(box);document.body.append(box);", """const auto=makeButton('weatherAutoToggle','Погода меняется сама','',()=>{const enabled=!weatherAutoOn();putJSON('yardWeatherAuto.v1',enabled);if(enabled)weatherAutoSchedule(castleWeatherNow(),true);auto.textContent=enabled?'✓ Погода меняется сама':'Погода только по кнопке';auto.setAttribute('aria-pressed',String(enabled))});auto.textContent=weatherAutoOn()?'✓ Погода меняется сама':'Погода только по кнопке';auto.setAttribute('aria-pressed',String(weatherAutoOn()));box.append(auto);
 cultureYardAddControl(box);document.body.append(box);""")
# New indicators are anchored near an animal's side; behind objects, the badge is drawn separately via sibling for readability.
once('</head>','''<style id="weatherEmotionV549">
#stage[data-room=courtyard] .pet.weatherPetSheltered[data-weather-cover]{z-index:var(--weather-cover-z)!important}
#petOverview:has(.petOverviewPanel:not([hidden])){z-index:136!important}
.weatherFeeling{position:absolute;left:79%;top:2%;transform:translate(-50%,-100%);display:grid;place-items:center;width:clamp(20px,3.8vw,32px);height:clamp(20px,3.8vw,32px);border:1px solid #fff9;border-radius:50%;background:#fffaf0f2;font-size:clamp(12px,2.4vw,20px);line-height:1;box-shadow:0 2px 6px #765d8455;pointer-events:none;z-index:118}
.weatherFeeling[data-feeling=scared],.weatherFeeling[data-feeling=cold]{background:#e5efffe8;border-color:#cddbf4}
.weatherAutoToggle{margin:5px 0 2px;padding:8px 10px;width:100%;border:1px solid #e0c3d6;border-radius:12px;background:#fff9ef;color:#88617e;min-height:44px;font-weight:700}
.weatherAutoToggle[aria-pressed=true]{background:#e9e9fa;border-color:#cfb4dc}
#stage[data-room=courtyard][data-weather=storm] .storyEmotion:not([data-actor=princess]),#stage[data-room=courtyard][data-weather=rain] .storyEmotion:not([data-actor=princess]){display:none!important}
</style></head>''')
p.write_text(s)
for n in ('sw.js','index.html'):
 q=site/n;v=q.read_text();assert '53.48' in v;q.write_text(v.replace('53.48','53.49'))
print('Weather reactions, two actual hiding locations, and optional automatic changes.')
