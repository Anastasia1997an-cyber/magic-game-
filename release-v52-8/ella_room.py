"""Age-specific nursery furniture, with a real floating canopy bed for older Ella."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(old,new):
 global s
 assert s.count(old)==1,(old[:90],s.count(old))
 s=s.replace(old,new,1)
# Use an illustrated replacement only in the cradle's alcove. Original window and lamp pixels remain intact.
insert_css="""
<style id="ellaGrowingRoom">
#stage[data-room=nursery] .art>.ellaOlderAlcove {
 position:absolute;inset:0;width:100%;height:100%;object-fit:fill!important;z-index:2;
 -webkit-mask-image:linear-gradient(to right,#000 27%,transparent 31%);
 mask-image:linear-gradient(to right,#000 27%,transparent 31%);pointer-events:none;
}
#stage[data-room=nursery]:has(.ellaDreamBed) .nurseryCradleLowered,
#stage[data-room=nursery]:has(.ellaDreamBed) .nurseryCradleRim {display:none!important}
#stage[data-room=nursery] .ellaAgeFurnishings {position:absolute;inset:0;pointer-events:none}
#stage[data-room=nursery] .ellaAgeProp {
 position:absolute;transform:translate(-50%,-100%);border:0;background:transparent;
 padding:0;pointer-events:auto;touch-action:none;filter:drop-shadow(0 3px 4px #65476330);
}
#stage[data-room=nursery] .ellaAgeProp img {display:block;width:100%;height:100%;object-fit:contain;object-position:center bottom;pointer-events:none}
#stage[data-room=nursery] .ellaAgeProp:active {filter:brightness(1.05) drop-shadow(0 2px 6px #fff0b0)}
#stage[data-room=nursery] .ellaDreamBed,.ellaDreamFront {
 position:absolute;pointer-events:none;overflow:visible;
}
#stage[data-room=nursery] .ellaDreamBed {z-index:60}
#stage[data-room=nursery] .ellaDreamFront {z-index:103}
#stage[data-room=nursery] .ellaDreamBed img,#stage[data-room=nursery] .ellaDreamFront img {
 display:block;width:100%;height:100%;object-fit:contain;pointer-events:none;
 animation:ellaCloudHover 4.8s ease-in-out infinite;
 animation-delay:var(--ellaDrift,0ms);
}
#stage[data-room=nursery] .ellaDreamBed img {filter:drop-shadow(0 9px 5px #8f6c8530)}
#stage[data-room=nursery] .ellaDreamFront img {clip-path:polygon(0 77%,18% 76%,32% 80%,46% 83%,59% 83%,77% 78%,100% 74%,100% 100%,0 100%)}
#stage[data-room=nursery] .nurseryBaby.ellaDreamSleeping {width:var(--ellaSleepW)!important;animation:ellaCloudHover 4.8s ease-in-out infinite;animation-delay:var(--ellaDrift,0ms)}
@keyframes ellaCloudHover {0%,100%{translate:0 0}50%{translate:0 -6px}}
@media(prefers-reduced-motion:reduce){
 #stage[data-room=nursery] .ellaDreamBed img,#stage[data-room=nursery] .ellaDreamFront img,#stage[data-room=nursery] .nurseryBaby.ellaDreamSleeping{animation:none}
}
</style>
"""
replace('</head>',insert_css+'</head>')
# The older room assets stay unloaded until the actual growth reveal; no thumbnails/age previews.
code=r"""
const ellaAgeFurniture = [
 [],
 [['mat','Мягкий игровой коврик',56,87,27,24,'play','toys']],
 [['pen','Манеж с кубиками',59,84,28,30,'play','toys']],
 [['dollhouse','Кукольный домик',69,79,22,32,'play','toys']],
 [['desk','Столик для рисования',68,82,26,32,'play','table'],['bookshelf','Полочка со сказками',47,67,13,26,'play','books']],
 [['desk','Столик Эллы',47,85,22,29,'play','table'],['vanity','Зеркальце и украшения',72,72,22,38,'wear','mirror']],
 [['bookshelf','Полочка с книгами',46,72,15,32,'play','books'],['vanity','Туалетный столик Эллы',72,80,24,39,'wear','mirror']]
];
const ellaCloudBedUrls={
 rose:'./assets/ddffb174549b7968fd495cbc154eaae077d8c3073dfc8be7df568f728a89fdab.webp',
 celestial:'./assets/royal-v52-dreamBed-1.webp',
 floral:'./assets/royal-v52-dreamBed-2.webp'
};
function ellaRoomTheme(){const n=document.body.dataset.castleTheme;return n==='celestial'||n==='floral'?n:'rose'}
function ellaBedBox(age){
 const s=stage.getBoundingClientRect();const ar=454/435;
 const width=Math.min(s.width*(age===6?.344:age>=5?.326:.30),s.height*.56*ar);
 const height=width/ar;
 return {left:Math.max(s.width*.003,s.width*.175-width*.5),top:s.height*.72-height,width,height,sw:s.width,sh:s.height};
}
function ellaBedRect(age){
 const a=ellaBedBox(age);
 return [(a.left+a.width*.09)/a.sw*100,(a.top+a.height*.43)/a.sh*100,a.width*.82/a.sw*100,a.height*.57/a.sh*100];
}
function ellaBedPosition(age){
 const a=ellaBedBox(age);return [(a.left+a.width*.49)/a.sw*100,(a.top+a.height*.81)/a.sh*100];
}
function sizeEllaDreamBed(age){
 if(age<3)return;
 const a=ellaBedBox(age);
 for(const n of stage.querySelectorAll('.ellaDreamBed,.ellaDreamFront')){
  Object.assign(n.style,{left:a.left+'px',top:a.top+'px',width:a.width+'px',height:a.height+'px'});
 }
 const hot=stage.querySelector('.nurseryHot[data-nursery-action=sleep]');
 if(hot){nurserySetRect(hot,ellaBedRect(age));hot.title='Кровать-облачко Эллы';hot.setAttribute('aria-label','Кровать-облачко Эллы');}
}
function setEllaSleepSize(b,q,age){
 const sleeping=age>=3&&b.asleep&&!nurseryHeld;
 q.classList.toggle('ellaDreamSleeping',sleeping);
 if(!sleeping){q.style.removeProperty('--ellaSleepW');q.style.removeProperty('--ellaDrift');return;}
 const a=ellaBedBox(age),delay=stage.querySelector('.ellaDreamBed')?.style.getPropertyValue('--ellaDrift')||'0ms';
 q.style.setProperty('--ellaSleepW',a.width*.59+'px');
 q.style.setProperty('--babyH',a.height*.33+'px');
 q.style.setProperty('--ellaDrift',delay);
 positionBaby(q,...ellaBedPosition(age));q.style.zIndex='101';
}
function renderEllaAgeRoom(age){
 if(room.id!=='nursery')return;
 const theme=ellaRoomTheme(),art=stage.querySelector('.art');
 if(!art)return;
 const key=age+':'+theme;
 let scene=stage.querySelector('.ellaAgeFurnishings');
 if(scene?.dataset.key===key){if(age>=3)sizeEllaDreamBed(age);return;}
 scene?.remove();art.querySelector('.ellaOlderAlcove')?.remove();
 stage.querySelector('.ellaDreamBed')?.remove();stage.querySelector('.ellaDreamFront')?.remove();
 const root=document.createElement('div');root.className='ellaAgeFurnishings';root.dataset.key=key;
 // Use actual illustrated age-appropriate furniture, each can be touched for the associated activity.
 for(const [id,title,x,y,w,h,act,wordKey] of ellaAgeFurniture[age]||[]){
  const btn=makeButton('ellaAgeProp',title);btn.dataset.ellaFurniture=id;btn.title=title;
  Object.assign(btn.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%',zIndex:String(Math.round(y)-6)});
  const img=document.createElement('img');img.src='./assets/ella-furniture-'+id+'.webp';img.alt='';img.draggable=false;btn.append(img);
  for(const ev of ['pointerdown','pointermove','pointerup'])btn.addEventListener(ev,e=>e.stopPropagation());
  btn.addEventListener('click',e=>{e.stopPropagation();if(prefs.speech)return void educationalTap(btn,wordKey);babyCare(act);});
  root.append(btn);
 }
 stage.append(root);
 if(age>=3){
  // The new wall alcove is painted, not a tint. Only the left area is replaced so sky masks stay exact.
  const backdrop=document.createElement('img');backdrop.className='ellaOlderAlcove';backdrop.src='./assets/ella-older-room-'+theme+'.webp';backdrop.alt='';backdrop.draggable=false;
  art.append(backdrop);
  const phase=-performance.now()%4800+'ms';
  for(const k of ['ellaDreamBed','ellaDreamFront']){
   const layer=document.createElement('div');layer.className=k;layer.style.setProperty('--ellaDrift',phase);
   const img=document.createElement('img');img.src=ellaCloudBedUrls[theme];img.alt='';img.draggable=false;layer.append(img);stage.append(layer);
  }
  sizeEllaDreamBed(age);
 }
}
addEventListener('resize',()=>{if(room?.id!=='nursery')return;const b=babyState(),q=babyElement();if(!b||!q)return;const age=stageOf(b,nowSafe());if(age>=3){sizeEllaDreamBed(age);setEllaSleepSize(b,q,age);}});
"""
replace("function generatedNursery(){",code+"\nfunction generatedNursery(){")
replace("function babyPos(i,sleep){return sleep||i===0?nurseryAnchor()", "function babyPos(i,sleep){if(sleep&&i>=3)return ellaBedPosition(i);return sleep||i===0?nurseryAnchor()")
replace("function nurseryHotRect(kind){const theme=generatedNursery();", "function nurseryHotRect(kind){const theme=generatedNursery();const b=babyState(),age=b?stageOf(b,nowSafe()):0;if(kind==='sleep'&&age>=3)return ellaBedRect(age);")
replace("const b=babyState(),q=babyElement();if(b&&q&&!nurseryHeld){const i=stageOf(b,nowSafe());if(i===0||b.asleep)positionBaby(q,...babyPos(i,b.asleep))}", "const b=babyState(),q=babyElement();if(b&&q&&!nurseryHeld){const i=stageOf(b,nowSafe());renderEllaAgeRoom(i);if(i===0||b.asleep)positionBaby(q,...babyPos(i,b.asleep));setEllaSleepSize(b,q,i);}")
replace("const i=stageOf(b,nowSafe()),prevStage=Number(q.dataset.age);q.dataset.age=i;", "const i=stageOf(b,nowSafe()),prevStage=Number(q.dataset.age);renderEllaAgeRoom(i);q.dataset.age=i;")
replace("q.classList.toggle('babyHeld',nurseryHeld);const hold=", "q.classList.toggle('babyHeld',nurseryHeld);setEllaSleepSize(b,q,i);const hold=")
# Use age-appropriate words instead of promising the same baby rattle forever.
replace("const stageActivities=['Погремушка','Улыбаемся','Кубики','Мячик','Первый шаг','Рисуем вместе','Читаем сказку'];",
"const stageActivities=['Погремушка','Играем на коврике','Кубики в манеже','Кукольный домик','Рисуем вместе','Наряжаемся','Читаем сказку'];")
p.write_text(s)
