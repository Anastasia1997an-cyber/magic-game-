/* Offline children's cooking play. Educational, not a practical recipe. */
(function(){
'use strict';
window.Rooms=window.Rooms||{};
window.Rooms.kitchen=function(ctx){
  const root=ctx.root, a=ctx.assets||{}, esc=ctx.escape||((s)=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])));
  const recipes=[
    {id:'sakha',name:'Куорчэх',native:'Күөрчэх',people:'Саха (якуты)',outfit:'outfit_sakhaWhite',items:[['🥛','Сливки','ingredient_cream'],['🫐','Лесные ягоды','ingredient_berries']],action:'Взбить волшебной ложкой',verb:'Взбиваем',fact:'Күөрчэх — воздушные взбитые сливки. В Якутии их иногда украшают лесными ягодами.',source:'https://nazaccent.ru/school_content/4973/',finished:'Воздушный күөрчэх готов!'},
    {id:'russian',name:'Блины',native:'',people:'Русские',outfit:'outfit_kokoshnik',items:[['🌾','Мука','ingredient_flour'],['🥛','Молоко','ingredient_milk'],['🥚','Яйцо','ingredient_eggs']],action:'Перемешать волшебной ложкой',verb:'Перемешиваем',fact:'Круглые блины — традиционное угощение на Масленицу. Их подают, например, с маслом, сметаной или вареньем.',source:'https://www.culture.ru/materials/173463/blincy-blinchiki-bliny-kak-kolesa-u-vesny',finished:'Румяные блинчики готовы!'},
    {id:'tatar',name:'Чак-чак',native:'Чәк-чәк',people:'Татары',outfit:'outfit_tatar',items:[['🌾','Кусочки готового теста','ingredient_friedDough'],['🍯','Медовый сироп','ingredient_honey']],action:'Собрать сладкое угощение',verb:'Собираем',fact:'Чак-чак — маленькие кусочки обжаренного теста, соединённые сладким медовым сиропом. Его часто подают к чаю.',source:'https://www.tatcultresurs.ru/onkn/tekhnologiya-prigotovleniya-tatarskogo-nacionalnogo-muchnogo-blyuda-chak-chak-chk-chk',finished:'Золотистый чак-чак готов!'},
    {id:'buryat',name:'Буузы',native:'',people:'Буряты',outfit:'outfit_buryat',items:[['🌾','Тесто','ingredient_dough'],['🥣','Готовая начинка','ingredient_meat']],action:'Слепить в волшебной корзинке',verb:'Лепим',fact:'Буузы — изделия из теста с сочной мясной начинкой и отверстием сверху. Их готовят на пару.',source:'https://www.visitburyatia.ru/holidays/item-1636/',finished:'Тёплые буузы готовы!'},
    {id:'uzbek',name:'Сумаляк',native:'',people:'Узбеки',outfit:'outfit_uzbekIkat',items:[['🌱','Проросшая пшеница','ingredient_wheat'],['🥣','Мучная основа','ingredient_paste']],action:'Помешать сказочной ложкой',verb:'Помешиваем',fact:'Сумаляк — густое сладкое блюдо из проросшей пшеницы, связанное с весенним праздником Навруз.',source:'https://ich.uz/ru/ich-of-uzbekistan/national-list/domain-3/371-navruz',finished:'Ароматный сумаляк готов!'}
  ];
  const plans={
    sakha:[{kind:'whisk',n:2,label:'Взбей сливки',hint:'Води пальцем по кругу'},{kind:'decorate',n:1,label:'Укрась ягодами',hint:'Нажми или проведи по крему'}],
    russian:[{kind:'stir',n:2,label:'Перемешай тесто',hint:'Води пальцем по кругу'},{kind:'spread',n:1,label:'Налей блинчик',hint:'Проведи по сказочной сковородке'},{kind:'flip',n:1,label:'Переверни блинчик',hint:'Смахни вверх'}],
    tatar:[{kind:'stir',n:2,label:'Перемешай с мёдом',hint:'Води пальцем по кругу'},{kind:'arrange',n:2,label:'Собери горку',hint:'Подтяни кусочки к середине'}],
    buryat:[{kind:'flatten',n:1,label:'Сделай лепёшечку',hint:'Проведи по тесту'},{kind:'pinch',n:2,label:'Защипни краешки',hint:'Проведи от края к середине или нажимай'}],
    uzbek:[{kind:'slow',n:3,label:'Помешай сумаляк',hint:'Не спеша води по кругу'}]
  };
  function total(){return plans[r.id].reduce((n,a)=>n+a.n,0)}
  function cooking(){let offset=0;for(const a of plans[r.id]){if(mix<offset+a.n)return {...a,done:mix-offset};offset+=a.n}return null}
  const storageKey='cloudCastle.cultureLab.unlockedFood.v1';
  const unlocked=new Set();
  try{const saved=JSON.parse(window.localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved)){for(const id of saved){if(recipes.some(x=>x.id===id))unlocked.add(id)}}}catch(_){}
  function unlock(id){unlocked.add(id);try{window.localStorage.setItem(storageKey,JSON.stringify([...unlocked]))}catch(_){}}
  let r=recipes[0], added=new Set(), mix=0, served=false, dishStyle='ivory', tableDish=null, order=null;
  const gifts=[{name:'Мира',icon:'✿'},{name:'Подружка',icon:'♡'},{name:'Все вместе',icon:'✧'}];
  const plateStyles={ivory:'Сливочная',rose:'Розовая',mint:'Мятная'};
  const award=(id,title)=>{if(typeof ctx.award==='function')ctx.award(id,title)};
  const sound=(kind)=>{if(typeof ctx.beep==='function')ctx.beep(kind)};
  const img=(key,alt,cl='')=>a[key]?'<img class="'+cl+'" src="'+esc(a[key])+'" alt="'+esc(alt)+'" draggable="false">':'';
  const dishImg=(id,alt,cl='')=>img('dish_'+id,alt,cl)||img('food_'+id,alt,cl);
  const mount=document.createElement('section');
  mount.className='cultureKitchen';
  root.replaceChildren(mount);
  let drag=null,gesture=null,suppressClick=false,suppressUntil=0;
  function reset(next=r){r=next;added=new Set();mix=0;served=false;dishStyle='ivory';}
  function render(message=''){
    const ready=mix===total(), all=added.size===r.items.length, current=all&&!ready?cooking():null;
    const steps=['Выбери продукты','Приготовь','Угости друзей'];
    const step=served?3:ready?2:all?1:0;
    const readyArt=dishImg(r.id,r.name,'ckFood');
    const tableRecipe=recipes.find(d=>d.id===tableDish);
    const bowlArt=img('ingredient_bowl','Миска','ckBowlArt');
    const bowl='<div class="ckBowl '+(bowlArt?'ckBowlHasArt':'')+'">'+bowlArt+'<div class="ckBowlInside">'+(added.size?Array.from(added).map(i=>'<span class="ckInBowl">'+(img(r.items[i][2],r.items[i][1],'ckBowlProduct')||r.items[i][0])+'</span>').join(''):'<span class="ckEmpty">Положи продукты</span>')+'</div><div class="ckSpoon" aria-hidden="true">✦</div></div>';
    function playArt(c){
      if(['whisk','stir','slow','decorate'].includes(c.kind)){
        const cream=c.kind==='whisk'||c.kind==='decorate', golden=r.id==='tatar', dark=c.kind==='slow';
        return '<div class="ckPlayBowl '+(bowlArt?'hasAsset':'')+'">'+bowlArt+'<div class="ckMixSurface '+(cream?'cream':golden?'golden':dark?'dark':'')+'">'+(c.kind==='decorate'?'<i>●</i><i>●</i><i>●</i>':'<span class="ckSpiral">◌</span>')+'</div><div class="ckMixTool '+(cream?'whisk':'')+(cream&&a.kitchen_whisk?' hasAsset':'')+'">'+(cream?img('kitchen_whisk','Венчик','ckUtensilArt'):'')+'</div></div>';
      }
      if(['spread','flip'].includes(c.kind))return '<div class="ckMagicPan '+(a.kitchen_pan?'hasAsset':'')+'">'+img('kitchen_pan','Сказочная сковородка','ckPanArt')+'<i class="ckPanHandle"></i><div class="ckPanCake '+(c.kind==='flip'?'cooked':'')+'"></div>'+(c.kind==='flip'?img('kitchen_spatula','Лопатка','ckSpatulaArt'):'')+'</div>';
      if(c.kind==='flatten')return '<div class="ckDoughDisc">'+img('kitchen_board','Доска','ckBoardArt')+'<i class="ckRollingPin"></i></div>';
      if(c.kind==='pinch')return '<div class="ckDumpling">'+Array.from({length:10},(_,i)=>'<i style="--a:'+i*36+'deg"></i>').join('')+'<span></span></div>';
      return '<div class="ckPiecePlate">'+Array.from({length:7+c.done*5},(_,i)=>'<i style="--x:'+((i*37)%85)+'%;--y:'+((i*19)%65)+'%;--r:'+(i*29%160)+'deg"></i>').join('')+'</div>';
    }
    const stage=ready?'<div class="ckPlate ckPlate-'+dishStyle+'">'+(readyArt||'<span class="ckSymbol">✿</span>')+'<span class="ckSpark" aria-hidden="true">✦</span></div>':current?'<button type="button" class="ckActionZone ckGame-'+current.kind+'" data-action-zone aria-label="'+esc(current.label)+'">'+playArt(current)+'<span class="ckGestureHint">'+esc(current.hint)+'</span><span class="ckGestureMeter"><i style="width:'+(current.done/current.n*100)+'%"></i></span></button>':bowl;
    mount.innerHTML=`
<style>
.cultureKitchen{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;--ckGold:#b8823b;--ckInk:#6c4a60;--ckCream:#fff8e6;--ckRose:#eed6e8;min-width:0}
.cultureKitchen button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;cursor:pointer}
.ckRecipes{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;padding:3px 1px 9px;margin:0 0 8px;overflow-x:auto}
.ckRecipe{display:grid;align-content:start;justify-items:center;gap:3px;white-space:normal!important;text-align:center;padding:5px!important;border-radius:16px!important;min-width:0;background:#fff9f0;color:var(--ckInk);border:1px solid #dfc5d2}
.ckRecipe[aria-pressed=true]{border:2px solid #bd8f53;background:#fff1d2;box-shadow:0 3px 13px #cba87126}
.ckThumb{width:100%;height:64px;object-fit:contain;border-radius:12px;background:#fff2db}
.ckRecipe strong{font-size:clamp(12px,1.8vw,15px);line-height:1.2}.ckRecipe small{font-size:10px;font-weight:600;line-height:1.1;opacity:.78}
.ckLayout{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);gap:14px;align-items:start}
.ckKitchenScene{position:relative;isolation:isolate;height:clamp(330px,49vw,535px);overflow:hidden;border:1px solid #e4c7b1;border-radius:22px;background:linear-gradient(145deg,#fae8d5,#e6cdf4);box-shadow:0 8px 24px #a76d9430}
.ckKitchenScene>.ckBackdrop{position:absolute;max-height:none;inset:0;z-index:-3;width:100%;height:100%;object-fit:cover}
.ckShade{position:absolute;inset:0;z-index:-2;background:linear-gradient(0deg,#7e4f7252,transparent 58%)}
.ckTitle{position:relative;z-index:5;margin:12px;display:inline-block;background:#fff8efd9;border:1px solid #dcb987;border-radius:14px;padding:8px 11px;line-height:1.2;color:var(--ckInk)}
.ckTitle small{display:block;font:600 11px system-ui;color:#966f8e}.ckTitle strong{display:block;font:700 19px Georgia}
.ckCountertop{position:absolute;bottom:0;left:0;right:0;height:25.6%;z-index:2;background:linear-gradient(0deg,#deb78e,#ffecc8);background-size:auto 100%;background-position:center bottom;background-repeat:no-repeat}
.ckPlate{position:absolute;z-index:3;left:26%;right:26%;bottom:7%;height:24%;display:grid;align-items:center;justify-items:center;border-radius:15%;background:transparent;border:0;box-shadow:none;overflow:visible;animation:ckAppear .38s ease}
.ckPlate-rose{background:radial-gradient(ellipse at center bottom,#f0c2d1aa 0%,transparent 65%)}.ckPlate-mint{background:radial-gradient(ellipse at center bottom,#c0e8d0aa 0%,transparent 65%)}.ckFood{width:100%;height:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 3px 4px #654f3f20);border-radius:0}.ckSymbol{font-size:70px;color:var(--ckGold)}
.ckSpark{position:absolute;right:9%;top:9%;font-size:35px;color:#ffdf8a;text-shadow:0 0 10px #fff;animation:ckTwinkle 1.8s infinite}
.ckBowl{position:absolute;z-index:3;width:58%;height:29%;bottom:2%;left:21%;border-radius:8% 8% 45% 45% / 10% 10% 90% 90%;background:linear-gradient(105deg,#d9ba94,#fff0cf 36%,#d1a26d);border:3px solid #c99458;box-shadow:0 10px 20px #8b5a3b50;animation:ckAppear .25s ease}
.ckBowlInside{height:46%;border-radius:50%;background:#fff9e6;box-shadow:inset 0 1px 8px #946f4d45;border:2px solid #bb925c;display:flex;align-items:center;justify-content:center;gap:5px;flex-wrap:wrap;font-size:clamp(24px,4vw,36px);overflow:hidden}

.ckKitchenScene>.ckMira{position:absolute;max-height:none;z-index:1;left:50%;bottom:12%;width:65%;height:81%;object-fit:contain;object-position:center bottom;transform:translateX(-50%);filter:drop-shadow(0 6px 9px #624d4240);pointer-events:none}
.ckMiraFallback{position:absolute;z-index:1;left:50%;bottom:30%;font-size:120px;transform:translateX(-50%)}
.ckBowl.ckBowlHasArt{background:none;border:0;box-shadow:none;border-radius:0}
.ckBowlArt{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.ckBowlHasArt .ckBowlInside{position:absolute;top:2%;left:17%;width:66%;height:46%;border:0;box-shadow:none;background:transparent;overflow:visible}
.ckBowlProduct{width:45px;height:45px;object-fit:contain;filter:drop-shadow(0 2px 3px #4f393955)}
.ckBowlHasArt .ckSpoon{display:none}
.ckIngredientArt{width:72px;height:64px;object-fit:contain;flex:none;filter:drop-shadow(0 3px 4px #624d4220)}

/* Touch-first magical utensils, drawn in CSS, with no imitation of real heat. */
.cultureKitchen .ckActionZone{position:absolute;z-index:5;left:15%;bottom:3%;width:70%;height:39%;background:transparent;border:0;padding:0;touch-action:none;cursor:grab;overflow:visible}
.ckActionZone:active{cursor:grabbing}
.ckPlayBowl,.ckMagicPan,.ckDoughDisc,.ckDumpling,.ckPiecePlate{position:absolute;left:50%;bottom:17%;width:74%;height:70%;transform:translateX(-50%);pointer-events:none}
.ckPlayBowl{border-radius:0 0 42% 42%;background:linear-gradient(100deg,#d9bc90,#fff2d6 45%,#d1a26d);box-shadow:0 6px 12px #63432c40;overflow:visible}
.ckPlayBowl.hasAsset{background:none;box-shadow:none}
.ckPlayBowl .ckBowlArt{width:100%;height:100%;object-fit:contain}
.ckMixSurface{position:absolute;width:60%;height:42%;left:20%;top:10%;border-radius:50%;background:radial-gradient(ellipse,#f9dfae,#e0a961);box-shadow:inset 0 2px 6px #986b3c70;display:grid;place-items:center}
.ckMixSurface.cream{background:radial-gradient(ellipse,#fffdf6,#e8d8ba)}
.ckMixSurface.golden{background:radial-gradient(ellipse,#ffe38c,#bd7730)}
.ckMixSurface.dark{background:radial-gradient(ellipse,#a2582f,#663619)}
.ckMixSurface i{position:absolute;color:#6964aa;text-shadow:1px 2px #3f3868;font-size:20px;left:27%;top:10%}
.ckMixSurface i:nth-child(2){left:60%;top:30%}.ckMixSurface i:nth-child(3){left:46%;top:52%}
.ckSpiral{font:bold 42px/1 Georgia;color:#fff4d6aa;transform:rotate(var(--ck-turn,0deg))}
.ckMixTool{position:absolute;left:53%;top:-23%;width:9%;height:70%;border-radius:50px;background:linear-gradient(90deg,#ba864e,#fae0aa,#a57646);transform:rotate(var(--ck-toolangle,-28deg));transform-origin:bottom center;box-shadow:0 2px 3px #53351c50}
.ckMixTool.whisk{background:linear-gradient(90deg,#b38b62,#f5d5a5,#96734e)}.ckMixTool.whisk:after{content:'';position:absolute;left:-75%;bottom:-12%;width:250%;height:35%;border:2px solid #e3cda5;border-radius:50%;background:repeating-linear-gradient(90deg,transparent 0 5px,#d7c3a9 5px 7px)}
.ckMagicPan{width:63%;height:63%;background:radial-gradient(ellipse,#81758b,#3e354e 75%);border:4px solid #bb9464;border-radius:50%;box-shadow:0 6px 10px #684b4c55;overflow:visible}

.ckMagicPan.hasAsset{background:none;border:0;box-shadow:none}.ckMagicPan.hasAsset .ckPanHandle{display:none}
.ckPanArt{position:absolute;inset:-9% -30% -9% -7%;width:137%;height:118%;object-fit:contain;max-width:none;z-index:0}
.ckSpatulaArt{position:absolute;left:63%;top:-19%;width:63%;height:85%;object-fit:contain;pointer-events:none;transform:rotate(12deg)}
.ckMixTool.hasAsset{width:26%;left:44%;height:90%;top:-42%;background:none;box-shadow:none}.ckMixTool.hasAsset:after{display:none}
.ckUtensilArt{width:100%;height:100%;object-fit:contain}
.ckBoardArt{position:absolute;inset:-26% -12%;width:124%;height:150%;max-width:none;object-fit:contain;z-index:-1}
.ckPanHandle{position:absolute;right:-33%;top:47%;width:40%;height:12%;border-radius:9px;transform:rotate(-17deg);background:linear-gradient(#ddbd82,#9c6c47);z-index:-1}
.ckPanCake{position:absolute;inset:12% 9%;border-radius:50%;background:radial-gradient(ellipse,#fff2b1,#e8b56b);box-shadow:inset 0 1px 5px #ae733d55;transform:scale(var(--ck-spread,.86))}
.ckPanCake.cooked{background:radial-gradient(circle at 34% 64%,#ba7c29 0 2%,transparent 3%),radial-gradient(circle at 72% 45%,#bb822e 0 4%,transparent 5%),radial-gradient(ellipse,#f7d17c,#be7736);transform:rotateX(var(--ck-flip,0deg))}
.ckDoughDisc{width:68%;height:55%;background:radial-gradient(ellipse,#fff5d8,#e8c99a);border-radius:50%;box-shadow:0 4px 8px #92624966;transform:translateX(-50%) scale(var(--ck-spread,1))}
.ckRollingPin{position:absolute;left:22%;right:22%;height:30%;top:30%;border-radius:30px;background:linear-gradient(#f3d9ac,#c19164);transform:rotate(12deg)}
.ckDumpling{width:50%;height:66%;background:repeating-conic-gradient(from 6deg,#fff1ce 0deg 14deg,#d9b786 15deg 18deg,#fff1ce 22deg 36deg);border-radius:48%;box-shadow:0 4px 10px #7f5a3977;transform:translateX(-50%) scale(var(--ck-spread,1))}
.ckDumpling span{position:absolute;left:40%;top:33%;width:20%;height:24%;background:#c2986a;border-radius:50%;box-shadow:inset 0 2px 5px #7f573c}
.ckPiecePlate{width:78%;height:66%;border:4px double #d2ae73;background:#fff0d9;border-radius:50%;box-shadow:0 5px 8px #73513255}
.ckPiecePlate i{position:absolute;left:var(--x);top:var(--y);width:15%;height:24%;border-radius:32%;background:linear-gradient(150deg,#ffdf81,#c58c38);box-shadow:inset 1px 1px 3px #fff3b7,0 2px 2px #8e632c88;transform:rotate(var(--r))}
.ckGestureHint{position:absolute;bottom:0;left:0;right:0;background:#fff1dce8;border-radius:13px;font:700 12px/1.2 system-ui;color:#805e49;padding:4px}
.ckGestureMeter{position:absolute;bottom:-6px;left:20%;right:20%;height:5px;border-radius:8px;background:#ffe8c8;overflow:hidden}
.ckGestureMeter i{display:block;height:100%;background:#a7af68;transition:width .12s}
.ckActionZone.ckMoving .ckGestureHint{background:#ffefb9;color:#7a5735}
.ckOrder{display:flex;align-items:center;justify-content:space-between;gap:7px;padding:8px;margin:6px 0 9px;border-radius:13px;border:1px solid #eed1ab;background:#fff6df;font:600 13px/1.25 system-ui;color:#805e49}.ckOrder button{flex:none;padding:7px;border-radius:10px;font-size:12px}
.ckSaved{margin-top:14px;padding:13px;border:1px solid #e6c6d0;border-radius:19px;background:#fff9ed;color:var(--ckInk)}
.ckSaved h3{margin:0 0 9px;font:700 19px Georgia}
.ckSaved p{font:500 13px/1.45 system-ui;margin:0}
.ckSavedGrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:7px}
.ckSavedDish{display:grid;place-items:center;gap:4px;min-width:0;padding:7px;border-radius:12px;background:#fff3dd;border:1px solid #e6c6d0;font:600 12px system-ui;color:var(--ckInk);text-align:center}
.ckSavedDish[aria-pressed=true]{border:2px solid #ba8f57;background:#ffeac4}.ckTableDish{position:absolute;z-index:4;right:1%;bottom:4%;width:26%;height:25%;display:grid;place-items:center;animation:ckAppear .3s ease}.ckTableDish img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 5px 5px #60433360)}.ckTableDishLabel{position:absolute;bottom:0;background:#fff2d6e8;color:#805d43;padding:2px 6px;border-radius:8px;font:600 10px system-ui}.ckSavedDish img{width:100%;height:70px;object-fit:contain}
.ckEmpty{font:500 14px system-ui;color:#c1a68b}
.ckInBowl{animation:ckAppear .22s ease}
.ckSpoon{position:absolute;right:4%;top:-23px;transform:rotate(-25deg);background:linear-gradient(90deg,#c59b65,#f4cba3);width:13px;height:70%;border-radius:8px;color:#eed5a6;line-height:1;padding-top:5px;overflow:hidden;opacity:.86}
.ckSteps{display:flex;justify-content:space-between;gap:6px;margin-bottom:12px}
.ckStep{flex:1;padding:7px 4px;background:#f6eee7;border-radius:12px;text-align:center;font:600 11px system-ui;color:#99768b;border:1px solid #ead8c7}.ckStep.ckActive{background:#ffefd0;color:#976b2f;border-color:#deb472}.ckStep.ckDone{background:#ebf4dc;color:#557242}
.ckPanel{padding:14px;border:1px solid #e8cbbf;border-radius:22px;background:#fffcf6;box-shadow:0 6px 20px #ad80901e}
.ckPanel h3{margin:2px 0 7px;font:700 21px Georgia;color:var(--ckInk)}.ckPanel p{margin:7px 0;font:500 14px/1.45 system-ui;color:#80637a}
.ckIngredientGrid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin:10px 0}
.ckIngredient{min-height:67px;padding:8px!important;border:1px solid #dfc2cf;border-radius:15px!important;background:#fff6e8;color:var(--ckInk);font:600 13px/1.3 system-ui;display:flex;align-items:center;gap:7px;text-align:left;overflow-wrap:anywhere;white-space:normal!important}

.cultureKitchen .ckIngredient{touch-action:none;cursor:grab}
.cultureKitchen .ckIngredient img{-webkit-user-drag:none;pointer-events:none}
.cultureKitchen .ckIngredient.ckDragging{opacity:.55;cursor:grabbing}
.ckDragGhost{position:fixed;z-index:2147483640;width:90px;height:90px;display:grid;place-items:center;filter:drop-shadow(0 5px 8px #55395b7a);pointer-events:none;transform:translate(-50%,-55%);font-size:48px}
.ckDragGhost img{width:100%;height:100%;object-fit:contain;pointer-events:none}
.ckBowl.ckDropTarget{outline:2px dashed #e2bd65;outline-offset:6px;filter:drop-shadow(0 0 7px #ffe192)}
.ckBowl.ckDropHover{outline:3px solid #9fae60;filter:drop-shadow(0 0 11px #d5ef91)}
.ckIngredient .ckIco{font-size:25px;flex:none}.ckIngredient[aria-pressed=true]{background:#e5efdc;border-color:#a9c299;color:#44653f}
.ckIngredient[disabled]{opacity:.85}
.ckMix{width:100%;min-height:52px;padding:12px!important;font-weight:700}
.ckMeter{display:flex;gap:7px;margin:10px 0}.ckMeter span{flex:1;height:12px;border-radius:10px;background:#efdfeb}.ckMeter span.on{background:linear-gradient(90deg,#bea0dc,#e4a6b3)}
.ckPlateGrid,.ckGuests{display:flex;gap:7px;flex-wrap:wrap;margin:8px 0}
.ckGuest{flex:1;min-width:90px;border:1px solid #e4c5d5;border-radius:14px;background:#fff4fb;color:#825c82;padding:10px 5px;text-align:center;min-height:58px}.ckGuest span{display:block;font:700 22px Georgia;color:#b48645}.ckGuest strong{font:600 12px system-ui}
.ckPlateChoice{padding:7px 10px;border:1px solid #e6c6d0;border-radius:13px;background:#fffaf1;color:#755374;font:600 12px system-ui;min-height:39px}
.ckPlateChoice[aria-pressed=true]{border:2px solid #bf9662;background:#fff1d3}
.ckReaction{padding:12px;border:1px solid #baccab;border-radius:16px;background:#edf5e6;color:#50714c;text-align:center;animation:ckAppear .4s ease}
.ckFacts{margin-top:11px;padding:10px 12px;background:#fff3df;border:1px solid #e5c7bc;border-radius:16px}.ckFacts p{margin:5px 0}.ckFacts details{font:12px/1.4 system-ui;color:#976c87}.ckFacts summary{cursor:pointer}.ckFacts a{color:#82557e}
.ckLive{min-height:20px;font:600 12px/1.4 system-ui;color:#82617a}
@keyframes ckAppear{from{transform:translateY(7px) scale(.96);opacity:.2}to{transform:none;opacity:1}}@keyframes ckTwinkle{0%,100%{opacity:.55;transform:scale(.9)}50%{opacity:1;transform:scale(1.13)}}
@media(max-width:720px){.ckLayout{grid-template-columns:1fr}.ckKitchenScene{height:clamp(320px,74vw,430px)}.ckRecipes{grid-template-columns:repeat(5,minmax(91px,1fr))}.ckThumb{height:58px}.ckPanel{padding:9px}.ckPanel .ckSteps{margin-bottom:5px}.ckPanel h3{margin:0 0 3px}.ckPanel p{margin:3px 0}.ckIngredientGrid{grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin:6px 0}.ckIngredient{flex-direction:column;text-align:center;justify-content:center;min-height:84px;padding:4px!important;gap:2px;font-size:11px}.ckIngredientArt{width:100%;max-width:65px;height:51px}.ckActionZone{height:42%}.ckTitle strong{font-size:16px}}
@media(max-width:350px){.ckIngredientGrid{grid-template-columns:repeat(3,minmax(0,1fr))}.ckKitchenScene{height:300px}.ckStep{font-size:10px}}
@media(prefers-reduced-motion:reduce){.cultureKitchen *{animation:none!important;transition:none!important}}
</style>
<div class="roomLead"><div><h2>Кухня народов</h2><p>Выбери угощение, приготовь его понарошку и угости друзей.</p></div></div>
<div class="roomTabs ckRecipes" aria-label="Национальные блюда">${recipes.map(d=>`<button type="button" class="roomTab ckRecipe" data-recipe="${d.id}" aria-pressed="${d.id===r.id}">${dishImg(d.id,d.name,'ckThumb')||'<span>✿</span>'}<strong>${esc(d.name)}</strong><small>${esc(d.people)}</small></button>`).join('')}</div>
<div class="ckOrder"><span>${order===null?'♡ Хочешь выполнить заказ подружки?':order==='done'?'♡ Спасибо за заказ!':('♡ Подружка просит: '+esc(recipes.find(x=>x.id===order).name))}</span>${order===null||order==='done'?'<button type="button" class="secondary" data-order>Заказ</button>':'<button type="button" class="secondary" data-order-go>Готовим</button><button type="button" class="secondary" data-order-clear aria-label="Отказаться">×</button>'}</div>
<div class="ckLayout">
 <div class="roomScene ckKitchenScene">
  ${img('kitchen_room','Сказочная кухня','ckBackdrop')}<div class="ckShade"></div>
  <div class="ckTitle"><strong>${esc(r.name)}${r.native?' · '+esc(r.native):''}</strong><small>${esc(r.people)}</small></div>
  ${img(r.outfit,'Мира в национальном костюме','ckMira')||'<span class="ckMiraFallback" aria-hidden="true">👸</span>'}<div class="ckCountertop" ${a.kitchen_counter?'style="background-image:url('+esc(a.kitchen_counter)+')"':''}></div>${stage}${tableRecipe&&(!ready||tableRecipe.id!==r.id)?'<div class="ckTableDish" data-table-dish="'+tableRecipe.id+'">'+(dishImg(tableRecipe.id,tableRecipe.name)||'✿')+'<span class="ckTableDishLabel">'+esc(tableRecipe.name)+'</span></div>':''}
 </div>
 <div class="roomPanel ckPanel">
  <div class="ckSteps">${steps.map((s,i)=>`<span class="ckStep ${step>i?'ckDone':step===i?'ckActive':''}">${step>i?'✓':i+1} ${esc(s)}</span>`).join('')}</div>
  ${served?`<div class="ckReaction"><h3>Спасибо за угощение! ♡</h3><p>Друзья рады попробовать ${esc(r.name)}.</p><span>✧ Памятный знак получен ✧</span></div><div class="controls"><button type="button" class="primary" data-reset>Приготовить ещё</button></div>`:
    ready?`<h3>${esc(r.finished)}</h3><p>Выбери красивую сервировку и угости друзей.</p><div class="ckPlateGrid">${Object.entries(plateStyles).map(([id,n])=>`<button type="button" class="ckPlateChoice" data-plate="${id}" aria-pressed="${dishStyle===id}">${esc(n)}</button>`).join('')}</div><div class="ckGuests">${gifts.map((g,i)=>`<button type="button" class="ckGuest" data-serve="${i}"><span>${g.icon}</span><strong>${esc(g.name)}</strong></button>`).join('')}</div>`:
    !all?`<h3>Добавь продукты</h3><p>Перетащи продукт в миску или нажми на него.</p><div class="roomGrid ckIngredientGrid">${r.items.map((g,i)=>`<button type="button" class="roomButton ckIngredient" data-add="${i}" aria-pressed="${added.has(i)}" ${added.has(i)?'disabled':''}>${img(g[2],g[1],'ckIngredientArt')||'<span class="ckIco">'+g[0]+'</span>'}<span>${esc(g[1])}${added.has(i)?' ✓':''}</span></button>`).join('')}</div><p>Продукты: ${added.size} из ${r.items.length}</p>`:
    `<h3>${esc(current.label)}!</h3><p>${esc(current.hint)}</p><div class="ckMeter" aria-label="Готовность ${mix} из ${total()}">${Array.from({length:total()},(_,n)=>`<span class="${mix>n?'on':''}"></span>`).join('')}</div><button type="button" class="primary ckMix" data-mix>${esc(current.label)} ✧</button>`}
  <p class="roomFeedback ckLive" aria-live="polite">${esc(message)}</p>
  ${!served&&(added.size||mix)?'<button type="button" class="secondary" data-reset>Начать заново</button>':''}
  <div class="roomFact ckFacts"><strong>О блюде</strong><p>${esc(r.fact)}</p><details><summary>Для родителей</summary><p>Это упрощённая сказочная игра, не настоящий рецепт. Реальную еду дети готовят только с взрослым. В разных семьях есть свои варианты блюда.</p><a href="${esc(r.source)}" target="_blank" rel="noopener noreferrer">Источник о традиции ↗</a></details></div>
 </div>
</div>
<section class="ckSaved" aria-label="Готовые блюда"><h3>Мои блюда на столе ✦</h3>${unlocked.size?'<div class="ckSavedGrid">'+recipes.filter(d=>unlocked.has(d.id)).map(d=>'<button type="button" class="ckSavedDish" data-unlocked="'+d.id+'" aria-pressed="'+(d.id===tableDish)+'">'+(dishImg(d.id,d.name)||'✿')+'<span>'+esc(d.name)+'</span></button>').join('')+'</div>':'<p>Здесь появятся блюда, которые ты приготовишь.</p>'}</section>`;
  }
  function doCook(){
    if(served||added.size!==r.items.length||mix>=total())return false;
    const kind=cooking().kind;mix++;const ready=mix===total();
    if(ready){unlock(r.id);tableDish=r.id;}
    sound(kind==='spread'?'fry':kind==='flip'?'flip':kind==='flatten'||kind==='pinch'?'knead':'stir');if(ready)sound('ready');render(ready?'Готово! Можно подавать.':'Отлично! ✧');
    return true;
  }
  function finishGesture(e,cancel=false){
    if(!gesture||gesture.id!==e.pointerId)return false;
    const g=gesture;gesture=null;
    try{if(g.el.hasPointerCapture(e.pointerId))g.el.releasePointerCapture(e.pointerId)}catch(_){}
    g.el.classList.remove('ckMoving');
    g.el.style.removeProperty('--ck-turn');g.el.style.removeProperty('--ck-toolangle');g.el.style.removeProperty('--ck-spread');g.el.style.removeProperty('--ck-flip');
    if(!g.moved)return true;
    suppressClick=true;suppressUntil=Date.now()+500;
    if(cancel||g.recipe!==r.id||g.mix!==mix)return true;
    if(g.complete)doCook();
    else{const live=mount.querySelector('.ckLive');if(live)live.textContent='Попробуй ещё раз ✧';}
    return true;
  }
  function moveGesture(e){
    if(!gesture||gesture.id!==e.pointerId)return false;
    const g=gesture,dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(Math.hypot(dx,dy)>6)g.moved=true;
    if(!g.moved)return true;
    if(e.cancelable)e.preventDefault();
    g.el.classList.add('ckMoving');
    const angle=Math.atan2(e.clientY-g.cy,e.clientX-g.cx);
    let delta=angle-g.lastAngle;
    while(delta>Math.PI)delta-=2*Math.PI;
    while(delta< -Math.PI)delta+=2*Math.PI;
    const radius=Math.hypot(e.clientX-g.cx,e.clientY-g.cy);
    if(radius>14&&Math.abs(delta)<1.9)g.turn+=delta;
    g.lastAngle=angle;
    g.distance+=Math.hypot(e.clientX-g.lastX,e.clientY-g.lastY);g.lastX=e.clientX;g.lastY=e.clientY;
    if(['whisk','stir','slow'].includes(g.kind)){
      g.complete=g.complete||Math.abs(g.turn)>1.65;
      g.el.style.setProperty('--ck-turn',(g.turn*180/Math.PI)+'deg');g.el.style.setProperty('--ck-toolangle',(-28+Math.sin(g.turn)*30)+'deg');
    }else if(g.kind==='flip'){
      g.complete=g.complete||dy< -25;
      g.el.style.setProperty('--ck-flip',Math.min(170,Math.max(0,-dy*3))+'deg');
    }else {
      g.complete=g.complete||g.distance>28;
      g.el.style.setProperty('--ck-spread',String(1+Math.min(.2,g.distance/350)));
    }
    return true;
  }
  function addProduct(n){
    if(served||mix!==0||!Number.isInteger(n)||n<0||n>=r.items.length||added.has(n))return false;
    const product=r.items[n][2];
    added.add(n);
    sound(product==='ingredient_eggs'?'egg':['ingredient_cream','ingredient_milk','ingredient_honey'].includes(product)?'pour':'ingredient');
    render(added.size===r.items.length?'Все продукты на месте!':'Отлично, продукт в миске.');
    return true;
  }
  function isOverBowl(x,y){
    if(!drag||!drag.bowl)return false;
    const b=drag.bowl.getBoundingClientRect();
    const pad=12;
    return x>=b.left-pad&&x<=b.right+pad&&y>=b.top-pad&&y<=b.bottom+pad;
  }
  function endDrag(e,cancel=false){
    if(!drag||e.pointerId!==drag.id)return;
    const d=drag, moved=d.moved;
    const hit=moved&&!cancel&&d.recipe===r.id&&isOverBowl(e.clientX,e.clientY);
    drag=null;
    d.bowl.classList.remove('ckDropTarget','ckDropHover');
    d.button.classList.remove('ckDragging');
    if(d.ghost)d.ghost.remove();
    try{if(d.button.hasPointerCapture(e.pointerId))d.button.releasePointerCapture(e.pointerId)}catch(_){}
    if(moved){suppressClick=true;suppressUntil=Date.now()+500;}
    if(hit)addProduct(d.n);
    else if(moved&&!cancel){const live=mount.querySelector('.ckLive');if(live)live.textContent='Поднеси продукт прямо к миске ✧';}
  }
  mount.addEventListener('pointerdown',e=>{
    if(drag||gesture||e.isPrimary===false||e.button>0)return;
    suppressClick=false;
    const zone=e.target.closest('button[data-action-zone]');
    if(zone&&!served&&added.size===r.items.length&&mix<total()){
      const bounds=zone.getBoundingClientRect(),cx=bounds.left+bounds.width/2,cy=bounds.top+bounds.height*.40;
      gesture={id:e.pointerId,el:zone,recipe:r.id,mix,kind:cooking().kind,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,cx,cy,lastAngle:Math.atan2(e.clientY-cy,e.clientX-cx),turn:0,distance:0,moved:false,complete:false};
      try{zone.setPointerCapture(e.pointerId)}catch(_){}
      return;
    }
    const b=e.target.closest('button[data-add]');
    if(!b||b.disabled||!mount.contains(b)||served||mix!==0)return;
    const n=Number(b.dataset.add), bowl=mount.querySelector('.ckBowl');
    if(!bowl||!Number.isInteger(n)||!r.items[n]||added.has(n))return;
    drag={id:e.pointerId,n,recipe:r.id,button:b,bowl,x:e.clientX,y:e.clientY,moved:false,ghost:null};
    try{b.setPointerCapture(e.pointerId)}catch(_){}
  });
  mount.addEventListener('pointermove',e=>{
    if(moveGesture(e))return;
    if(!drag||e.pointerId!==drag.id)return;
    if(!drag.moved){
      if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7)return;
      drag.moved=true;
      const item=r.items[drag.n];
      const ghost=document.createElement('span');
      ghost.className='ckDragGhost';
      ghost.setAttribute('aria-hidden','true');
      ghost.innerHTML=img(item[2],item[1])||item[0];
      drag.ghost=ghost;mount.appendChild(ghost);
      drag.button.classList.add('ckDragging');
      drag.bowl.classList.add('ckDropTarget');
    }
    if(e.cancelable)e.preventDefault();
    drag.ghost.style.left=e.clientX+'px';drag.ghost.style.top=e.clientY+'px';
    drag.bowl.classList.toggle('ckDropHover',isOverBowl(e.clientX,e.clientY));
  },{passive:false});
  mount.addEventListener('pointerup',e=>{if(!finishGesture(e))endDrag(e)});
  mount.addEventListener('pointercancel',e=>{if(!finishGesture(e,true))endDrag(e,true)});
  mount.addEventListener('lostpointercapture',e=>{if(!finishGesture(e,true))endDrag(e,true)});
  mount.addEventListener('dragstart',e=>{if(e.target.closest('.ckIngredient,.ckKitchenScene'))e.preventDefault()});
  mount.addEventListener('contextmenu',e=>{if(e.target.closest('.ckIngredient,.ckKitchenScene'))e.preventDefault()});
  mount.addEventListener('click',e=>{
    if(suppressClick&&Date.now()<suppressUntil&&e.detail!==0){suppressClick=false;e.preventDefault();return;}
    suppressClick=false;
    const b=e.target.closest('button');
    if(!b||!mount.contains(b)||b.disabled)return;
    const d=b.dataset;
    if(d.order!==undefined){
      order=recipes[(recipes.indexOf(r)+1)%recipes.length].id;sound('tap');render('Подружка ждёт угощение, когда тебе удобно.');
    }else if(d.orderGo!==undefined){
      const next=recipes.find(x=>x.id===order);if(next&&next!==r){reset(next);sound('tap');render('Приготовим заказ!')}
    }else if(d.orderClear!==undefined){order=null;render();}
    else if(d.unlocked&&unlocked.has(d.unlocked)){
      tableDish=d.unlocked;sound('tap');render('Блюдо поставлено на стол ✧');
    }else if(d.recipe){
      const next=recipes.find(x=>x.id===d.recipe);
      if(next&&next!==r){reset(next);sound('tap');render('Новое блюдо!')}
    }else if(d.reset!==undefined){
      reset();sound('tap');render('Миска снова чистая.');
    }else if(d.add!==undefined&&!served&&mix===0){
      addProduct(Number(d.add));
    }else if(d.mix!==undefined||d.actionZone!==undefined){
      doCook();
    }else if(d.plate&&mix===total()&&!served&&d.plate in plateStyles){
      dishStyle=d.plate;sound('tap');render('Тарелочка выбрана.');
    }else if(d.serve!==undefined&&mix===total()&&!served){
      const i=Number(d.serve);
      if(!Number.isInteger(i)||i<0||i>=gifts.length)return;
      served=true;if(order===r.id&&(i===1||i===2))order='done';award('kitchen-'+r.id,'Угощение: '+r.name);sound('serve');render('Угощение подано! ✿');
    }
  });
  render();
};
})();
