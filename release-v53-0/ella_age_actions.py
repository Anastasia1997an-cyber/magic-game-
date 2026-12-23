"""Age-specific nursery interactions, cabinet contents, food and child-directed mini activities."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
code=r"""
const ellaAgeProfiles=[
 {food:'food',clean:'Сменить пелёнку',play:'Погремушка',game:'rattle',tools:['food','pacifier','toy','cloth']},
 {food:'food',clean:'Умыть и переодеть',play:'Играть на коврике',game:'mat',tools:['food','pacifier','toy','teddy','cloth']},
 {food:'porridge',clean:'Умыть и переодеть',play:'Сложить кубики',game:'blocks',tools:['porridge','food','water','blocks','teddy','cloth']},
 {food:'porridge',clean:'Умыть руки',play:'Первые шаги',game:'steps',tools:['porridge','soup','water','ball','doll','cloth']},
 {food:'soup',clean:'Умыться',play:'Рисовать вместе',game:'draw',tools:['soup','porridge','water','draw','book','brush']},
 {food:'soup',clean:'Умыться',play:'Причесаться',game:'brush',tools:['soup','fruit','water','brush','draw','book']},
 {food:'soup',clean:'Умыться',play:'Читать сказку',game:'book',tools:['soup','fruit','water','book','brush','draw']}
];
const ellaToolTitles={food:'Бутылочка',pacifier:'Соска',toy:'Погремушка',cloth:'Мягкая салфетка',teddy:'Мишка',porridge:'Кашка',soup:'Суп',water:'Водичка',fruit:'Фрукты',blocks:'Кубики',ball:'Мячик',doll:'Кукольный домик',draw:'Рисование',book:'Книжка',brush:'Расчёска'};
const ellaToolProps={cloth:'sponge',teddy:'teddy',ball:'ball',book:'books',brush:'brush'};
const ellaFoodKeys=new Set(['food','porridge','soup','water','fruit']);
let ellaSelectedMeal=null;
function ellaProfile(b=babyState()){return ellaAgeProfiles[stageOf(b,nowSafe())]||ellaAgeProfiles[0]}
function ellaMeal(b=babyState()){
 const p=ellaProfile(b);return p.tools.includes(ellaSelectedMeal)&&ellaFoodKeys.has(ellaSelectedMeal)?ellaSelectedMeal:p.food;
}
function ellaToolURL(k){
 if(ellaFoodKeys.has(k)&&k!=='food')return BUILTIN.paint?.pantry?.[k]?.url;
 if(ellaToolProps[k])return BUILTIN.paint?.props?.[ellaToolProps[k]]?.url;
 return {blocks:'./assets/ella-furniture-pen.webp',doll:'./assets/ella-furniture-dollhouse.webp',draw:'./assets/ella-furniture-desk.webp'}[k]||null;
}
function syncEllaAgeControls(b){
 const age=stageOf(b,nowSafe()),profile=ellaProfile(b);
 const bar=stage.querySelector('.babyCareBar');if(!bar||bar.dataset.ellaProfile===String(age))return;
 bar.dataset.ellaProfile=String(age);
 for(const [k,title,tool] of [['food',age<2?'Накормить из бутылочки':'Покормить: '+ellaToolTitles[profile.food],profile.food],['clean',profile.clean,'cloth'],['play',profile.play,({rattle:'toy',mat:'teddy',blocks:'blocks',steps:'ball',draw:'draw',brush:'brush',book:'book'})[profile.game]]]){
  const btn=bar.querySelector('[data-baby-action="'+k+'"]');if(!btn)continue;
  btn.title=title;btn.setAttribute('aria-label',title);
  btn.querySelector('.ellaAgeCareIcon')?.remove();const old=btn.querySelector('img');if(old)old.remove();
  const ico=nurseryToolArt(tool);ico.className='ellaAgeCareIcon';btn.prepend(ico);
  const fallback=btn.querySelector('.babyFallbackIcon');if(fallback)fallback.hidden=true;
 }
 if(nurseryCabinetOpen){nurseryCabinetOpen=false;nurseryToggleCabinet();}
}
function ellaClearPlaypen(q=babyElement()){
 stage.querySelector('.ellaPenFront')?.remove();
 if(q){delete q.dataset.ellaInPen;if(!q.classList.contains('ellaDreamSleeping')&&!nurseryHeld)q.style.zIndex=String(Math.round(parseFloat(q.style.top)||80)+3);}
}
function ellaPropBounds(btn){
 const r=btn.getBoundingClientRect(),im=btn.querySelector('img'),ar=im?.naturalWidth&&im?.naturalHeight?im.naturalWidth/im.naturalHeight:r.width/r.height;
 const w=Math.min(r.width,r.height*ar),h=w/ar;return {left:r.left+(r.width-w)*.5,top:r.bottom-h,width:w,height:h};
}
function ellaFinishPlay(b,q,text,kind='play'){
 recordCare(b,kind,nowSafe());writeStory();babyCareEmotion(kind);
 if(text){babyFeelText=text;babyFeelUntil=performance.now()+2400;}
 if(q){q.classList.add('babyHappy');fromNode(q,kind==='hug'?'heart':'star');setTimeout(()=>q.classList.remove('babyHappy'),1000);}
 syncBaby();
}
function ellaAgePlay(game=null){
 const b=babyState(),q=babyElement();if(!storySafe()||room.id!=='nursery'||nurseryBusy||!b||!q||b.asleep)return;
 const age=stageOf(b,nowSafe()),profile=ellaProfile(b);game=game||profile.game;
 const allow=[['rattle'],['mat','rattle','teddy'],['blocks','teddy'],['steps','ball','doll'],['draw','book','brush'],['brush','draw','book'],['book','brush','draw']][age]||[];
 if(!allow.includes(game))return;
 if(game==='draw')return ellaOpenDrawing(b);
 if(game==='book')return ellaOpenBook(b);
 if(game==='brush'){nurseryShowAccessory('brush',1600);if(prefs.fx)tone('fabric');ellaFinishPlay(b,q,'♡ Как красиво!','hug');return;}
 if(game==='rattle'||game==='teddy'){
  nurseryShowAccessory(game==='rattle'?'toy':'teddy',2000);nurseryCryUntil=0;
  if(prefs.fx)tone('tap');ellaFinishPlay(b,q,age<2?'♡ Агу!':'♡ Хи-хи!');return;
 }
 if(nurseryHeld)nurseryDrop();
 ellaClearPlaypen(q);nurseryBusy=true;const ticket=++nurseryRun;
 const target=stage.querySelector('[data-ella-furniture="'+({mat:'mat',blocks:'pen',steps:'dollhouse',doll:'dollhouse',ball:'dollhouse'})[game]+'"]');
 const st=stage.getBoundingClientRect();const a=target?ellaPropBounds(target):null;
 let xy=a?[(a.left+a.width*.5-st.left)/st.width*100,(a.top+a.height*(game==='blocks'?.78:.90)-st.top)/st.height*100]:[52,80];
 if(game==='steps')xy=[Math.max(28,xy[0]-12),Math.min(86,xy[1]+3)];
 if(game==='doll')xy=[Math.max(28,xy[0]-8),Math.min(90,xy[1]+5)];
 if(game==='ball')xy=[52,83];
 q.style.transition='left .6s ease,top .6s ease';positionBaby(q,...xy);if(game==='steps'||game==='ball')q.classList.add('babyWalking');
 setTimeout(()=>{
  if(ticket!==nurseryRun||!q.isConnected||room.id!=='nursery'){if(ticket===nurseryRun)nurseryBusy=false;return;}
  q.style.removeProperty('transition');q.classList.remove('babyWalking');
  if(game==='blocks'&&a&&target){
   q.dataset.ellaInPen='true';q.style.zIndex='101';
   const rim=document.createElement('img');rim.className='ellaPenFront';rim.src=target.querySelector('img').src;
   Object.assign(rim.style,{left:(a.left-st.left)+'px',top:(a.top-st.top)+'px',width:a.width+'px',height:a.height+'px'});stage.append(rim);
   nurseryShowAccessory('blocks',1500);
  }else if(game==='ball')nurseryShowAccessory('ball',1800);
  else if(game==='mat')nurseryShowAccessory('toy',2000);
  if(prefs.fx)tone(game==='steps'?'step':game==='ball'?'pillow':'tap');
  nurseryBusy=false;
  ellaFinishPlay(b,q,({steps:'♡ Я сама!',blocks:'✧ Получилось!',mat:'♡ Агу!',doll:'♡ Моя куколка!',ball:'✧ Лови мяч!'})[game]);
 },reduced.matches?0:650);
}
function ellaOpenDrawing(b){
 if(!storySafe())return;ellaClearPlaypen();openPanel('ellaDrawing','Рисуем с Эллой');
 const sheet=el('div','ellaMiniSheet'),svgNS='http://www.w3.org/2000/svg';const svg=document.createElementNS(svgNS,'svg');svg.setAttribute('viewBox','0 0 300 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Раскраска Эллы: цветок, облако и звезда');
 let selected='#f0a3c6',painted=0;
 const parts=[
 ['M48 91C13 59 0 108 34 114C2 148 55 160 60 126C82 159 115 131 85 109C126 82 88 55 63 84C64 43 23 48 48 91Z','Цветок'],
 ['M118 125C94 116 100 86 122 90C121 62 159 58 169 82C191 70 213 98 196 114C197 135 137 140 118 125Z','Облачко'],
 ['M244 43L257 72L289 75L265 96L273 128L244 112L215 128L223 96L199 75L231 72Z','Звезда']
 ];
 for(const [d,name] of parts){const x=document.createElementNS(svgNS,'path');x.setAttribute('d',d);x.setAttribute('fill','#fff');x.setAttribute('stroke','#9c7292');x.setAttribute('stroke-width','2.3');x.setAttribute('stroke-linejoin','round');x.setAttribute('role','button');x.setAttribute('tabindex','0');x.setAttribute('aria-label',name);const paint=()=>{x.setAttribute('fill',selected);painted++;if(prefs.fx)tone('tap');};x.addEventListener('click',paint);x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();paint()}});svg.append(x);}
 sheet.append(svg);const palette=el('div','ellaMiniPalette');for(const [color,name] of [['#f0a3c6','Розовый'],['#acd8f2','Голубой'],['#f5d477','Золотой'],['#a7d6bc','Мятный'],['#c8b3ee','Лиловый']]){const btn=makeButton('ellaMiniSwatch',name);btn.style.background=color;btn.setAttribute('aria-pressed',String(color===selected));btn.onclick=()=>{selected=color;for(const c of palette.children)c.setAttribute('aria-pressed',String(c===btn));};palette.append(btn);}
 panel.append(sheet,palette,plain('Готово',()=>{closePanel();if(painted&&story.baby===b&&room.id==='nursery')ellaFinishPlay(b,babyElement(),'♡ Как красиво!');}));
}
function ellaOpenBook(b){
 if(!storySafe())return;ellaClearPlaypen();openPanel('ellaReading','Сказка для Эллы');let i=0;
 const pages=[['chapter-courtyard','Однажды на мягком облачке расцвёл волшебный цветок.'],['chapter-living','Мира и её друзья решили подарить его Элле.'],['chapter-bedroom','Элла загадала желание: пусть у всех будет добрый друг!']];
 const card=el('div','ellaMiniBook'),next=plain('Дальше',()=>{if(i+1<pages.length){i++;show()}else{closePanel();if(story.baby===b&&room.id==='nursery')ellaFinishPlay(b,babyElement(),'♡ Ещё сказку!');}});const show=()=>{card.replaceChildren(useArt(pages[i][0],''));const txt=el('p');txt.textContent=pages[i][1];card.append(txt);next.textContent=i+1<pages.length?'Дальше':'Конец';};show();panel.append(card,next);
}
function ellaVanity(){
 const b=babyState();if(!b||stageOf(b,nowSafe())<5||!storySafe()||b.asleep)return;
 openPanel('ellaVanity','Столик Эллы');const row=choices();
 for(const [title,tool,fn] of [['Расчесать','brush',()=>ellaAgePlay('brush')],['Наряд','wear',openBabyWardrobe],['Умыться','cloth',()=>babyCare('clean')]]){
  const btn=makeButton('choice',title);btn.append(tool==='wear'?useArt('tool-wear',''):nurseryToolArt(tool));const text=el('span');text.textContent=title;btn.append(text);btn.onclick=()=>{closePanel();fn()};row.append(btn);
 }
}
"""
repl("function nurseryToolArt(k){",code+"\nfunction nurseryToolArt(k){")
repl("else if(k==='food'||k==='toy')n.append(useArt(k==='food'?'tool-food':'tool-play',''));else n.textContent='♡';",
"""else if(k==='food'||k==='toy')n.append(useArt(k==='food'?'tool-food':'tool-play',''));else {const src=ellaToolURL(k);if(src){const im=document.createElement('img');im.src=src;im.alt='';im.draggable=false;n.append(im);}else n.textContent='♡';}""")
repl("n.style.left=f.x+(nurseryAccessory==='toy'?f.w*.43:0)+'px';n.style.top=f.y+(nurseryAccessory==='toy'?f.h*.12:0)+'px';",
"""const side=!['food','pacifier'].includes(nurseryAccessory);n.style.left=f.x+(side?f.w*.53:0)+'px';n.style.top=f.y+(side?f.h*.16:0)+'px';""")
a=s.index("function nurseryUseTool(k){");b=s.index("function nurseryDragTool(",a)
s=s[:a]+"""function nurseryUseTool(k){
 const b=babyState(),q=babyElement();if(!b||!q||visiting()||room.id!=='nursery'||!shade.hidden||roomTransition||nurseryBusy||b.asleep||prefs.speech||!ellaProfile(b).tools.includes(k))return;
 if(ellaFoodKeys.has(k)){nurseryResetAccessory();ellaSelectedMeal=k;babyCare('food');return;}
 if(k==='cloth'){babyCare('clean');return;}
 if(k==='pacifier'){nurseryCryUntil=0;nurseryShowAccessory('pacifier',10000);babyFeelUntil=performance.now()+2800;babyFeelKind='coo';babyFeelText='♡ Агу!';playReaction('ella','coo');syncBaby();return;}
 ellaAgePlay(({toy:'rattle',teddy:'teddy',blocks:'blocks',ball:'ball',doll:'doll',draw:'draw',book:'book',brush:'brush'})[k]);
}
"""+s[b:]
repl("educationalTap(null,k==='food'?'bottle':k==='toy'?'toys':'pacifier')","educationalTap(null,({food:'bottle',toy:'toys',pacifier:'pacifier',cloth:'sponge',teddy:'teddy',porridge:'porridge',soup:'soup',water:'water',fruit:'fruit',blocks:'toys',ball:'ball',doll:'toys',draw:'picture',book:'books',brush:'brush'})[k]||'toys')")
repl("for(const [k,title] of [['food','Бутылочка'],['pacifier','Соска'],['toy','Погремушка']]){if(k==='pacifier'&&stageOf(babyState(),nowSafe())>2)continue;",
"""for(const k of ellaProfile().tools){const title=ellaToolTitles[k]||k;""")
repl("const now=performance.now(),hungry=needs.hungry&&!b.asleep", "const now=performance.now(),hungry=stageOf(b,nowSafe())<=2&&needs.hungry&&!b.asleep")
repl("syncBabyFeel(b,q,asset);}", "syncBabyFeel(b,q,asset);syncEllaAgeControls(b);}")
repl("const stageActivities=['Погремушка','Играем на коврике','Кубики в манеже','Кукольный домик','Рисуем вместе','Наряжаемся','Читаем сказку'];","const stageActivities=['Погремушка','Играть на коврике','Сложить кубики','Первые шаги','Рисовать вместе','Причесаться','Читать сказку'];")
# Change the furniture tap to its own activity, not one generic animation.
repl("if(act==='bounce')return ellaNurseryBounce(btn);babyCare(act);",
"""if(act==='bounce'){ellaClearPlaypen();return ellaNurseryBounce(btn);}if(id==='vanity')return ellaVanity();if(act==='play')return ellaAgePlay(({mat:'mat',pen:'blocks',dollhouse:'doll',desk:'draw',bookshelf:'book'})[id]);babyCare(act);""")
repl("scene?.remove();art.querySelector('.ellaOlderAlcove')?.remove();","scene?.remove();ellaClearPlaypen();art.querySelector('.ellaOlderAlcove')?.remove();")
# Clean any old pen foreground when another care action begins.
repl("if(!b||!child)return;if(k==='wear')", "if(!b||!child)return;if(k!=='play')ellaClearPlaypen(child);if(k==='play')return ellaAgePlay();if(k==='wear')")
repl("if(k==='food'&&nurseryCanHold(b)&&!nurseryHeld)","if(k==='food'&&stageOf(b,nowSafe())<2&&nurseryCanHold(b)&&!nurseryHeld)")
repl("const ticket=++nurseryRun,age=stageOf(b,nowSafe()),x=parseFloat(child.style.left)", "const ticket=++nurseryRun,age=stageOf(b,nowSafe()),mealKey=ellaMeal(b),x=parseFloat(child.style.left)")
repl("if(k==='food'){nurseryResetAccessory();nurseryCryUntil=0;}writeStory();", "if(k==='food'){nurseryResetAccessory();nurseryCryUntil=0;ellaSelectedMeal=null;if(age>=2)nurseryShowAccessory(mealKey,1550);}writeStory();")
repl("nurseryShowAccessory('food',1150);setTimeout(complete,1000);","nurseryShowAccessory(mealKey,1150);setTimeout(complete,1000);")
# Update educational mode to name the age-appropriate food, without providing future stages.
repl("({food:'bottle',hug:'ella',clean:'soap',play:'toys',sleep:'cradle',wear:'dress'})[k]","({food:ellaProfile().food==='food'?'bottle':ellaProfile().food,hug:'ella',clean:'soap',play:'toys',sleep:stageOf(babyState(),nowSafe())<3?'cradle':'bed',wear:'dress'})[k]")
repl("age<3?'🍼':'🥣'", "age<2?'🍼':'🥣'")
repl("nurseryResetCarry();if(typeof quietReaction", "nurseryResetCarry();ellaSelectedMeal=null;ellaClearPlaypen();if(typeof quietReaction")
# Keep the toolbar icon updated for changing age and make the two minigames friendly on small phones.
repl("</head>",r"""
<style id="ellaAgeActionStyles">
#stage[data-room=nursery] .babyCareButton .ellaAgeCareIcon{display:block;position:absolute;inset:5%;width:90%;height:90%;pointer-events:none}
#stage[data-room=nursery] .babyCareButton .ellaAgeCareIcon img{position:static;width:100%;height:100%;object-fit:contain}
#stage[data-room=nursery] .ellaPenFront{position:absolute;z-index:102;pointer-events:none;clip-path:polygon(0 53%,18% 68%,38% 74%,58% 76%,79% 63%,100% 52%,100% 100%,0 100%)}
#stage[data-room=nursery] .nurseryAccessory-brush{animation:nurseryWiggle .6s ease-in-out 2}
.ellaMiniSheet{border:2px solid #e8c7d7;border-radius:20px;background:#fffdf9;padding:5px}
.ellaMiniSheet svg{display:block;width:100%;height:auto;max-height:42dvh;touch-action:manipulation}
.ellaMiniSheet path{cursor:pointer;transition:fill .15s ease}
.ellaMiniPalette{display:flex;justify-content:center;gap:10px;margin:12px 0}
.ellaMiniSwatch{width:42px;height:42px;border-radius:50%;border:2px solid white;box-shadow:0 1px 5px #b8a1b7}
.ellaMiniSwatch[aria-pressed=true]{outline:3px solid #b27baf}
.ellaMiniBook img{display:block;width:100%;height:min(240px,36dvh);object-fit:contain;border-radius:17px}
.ellaMiniBook p{font-size:clamp(15px,3vw,19px);line-height:1.4;text-align:center;color:#795570;margin:8px 0 14px}
@media(max-width:480px){.ellaMiniSwatch{width:36px;height:36px}}
</style></head>
""")
p.write_text(s)
