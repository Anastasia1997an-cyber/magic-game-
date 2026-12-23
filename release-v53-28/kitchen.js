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
  const categories=[['national','Народные'],['sweets','Сладости'],['soups','Супы'],['salads','Салаты'],['mains','Вторые блюда'],['pets','Питомцам']];
  for(const d of recipes)d.cat='national';
  const products={flour:['🌾','Мука'],milk:['🥛','Молоко'],eggs:['🥚','Яйцо'],cream:['🥛','Сливки'],sugar:['🧂','Сахар'],butter:['🧈','Масло'],chocolate:['🍫','Шоколад'],berries:['🫐','Ягоды'],apple:['🍎','Яблоко'],banana:['🍌','Банан'],carrot:['🥕','Морковь'],tomato:['🍅','Помидор'],cucumber:['🥒','Огурец'],potato:['🥔','Картофель'],onion:['🧅','Лук'],cheese:['🧀','Сыр'],pasta:['🍝','Макароны'],chicken:['🍗','Курица'],fish:['🐟','Рыбка'],lettuce:['🥬','Листья салата'],hay:['🌾','Сено'],dough:['🌾','Тесто'],meat:['🥣','Готовая начинка'],water:['💧','Вода'],noodles:['🍜','Лапша']};
  const item=k=>[...products[k],'ingredient_'+k];
  function addRecipe(id,name,cat,keys,emoji,petFor=[]){
    recipes.push({id,name,cat,emoji,people:cat==='pets'?'Питомцам':'Меню шефа',outfit:'outfit_chef',items:keys.map(item),petFor,native:'',finished:name+' — готово!',fact:cat==='pets'?'Это только игровое угощение для персонажа; питание настоящего питомца выбирает взрослый вместе с ветеринаром.':'Приготовь это блюдо в нашей сказочной кухне. В игре нет настоящей плиты, ножей или продуктов.'});
  }
  addRecipe('cupcake','Капкейки','sweets',['flour','eggs','milk','butter','sugar','cream'],'🧁');
  addRecipe('cookies','Печенье','sweets',['flour','butter','eggs','sugar','chocolate'],'🍪');
  addRecipe('icecream','Мороженое','sweets',['cream','milk','sugar','berries'],'🍨');
  addRecipe('cake','Торт','sweets',['flour','eggs','milk','butter','sugar','cream','berries'],'🍰');
  addRecipe('vegetableSoup','Овощной суп','soups',['carrot','potato','onion','water'],'🥣');
  addRecipe('noodleSoup','Суп с лапшой','soups',['noodles','carrot','chicken','water'],'🍜');
  addRecipe('veggieSalad','Овощной салат','salads',['tomato','cucumber','lettuce'],'🥗');
  addRecipe('fruitSalad','Фруктовый салат','salads',['apple','banana','berries'],'🍓');
  addRecipe('pasta','Паста','mains',['pasta','tomato','cheese','meat','water'],'🍝');
  addRecipe('mashCutlet','Пюре с котлеткой','mains',['potato','milk','butter','meat'],'🍽️');
  addRecipe('omelet','Омлет','mains',['eggs','milk','cheese'],'🍳');
  addRecipe('pizza','Пицца','mains',['dough','tomato','cheese','chicken'],'🍕');
  addRecipe('petFish','Рыбка','pets',['fish'],'🐟',['cat']);
  addRecipe('petMeat','Мясное угощение','pets',['chicken'],'🍗',['dog']);
  addRecipe('petGreens','Зелёные листочки','pets',['lettuce','carrot'],'🥬',['rabbit','sheep']);
  addRecipe('petHay','Сено','pets',['hay','carrot'],'🌾',['horse','pony','sheep']);
  const act=(kind,label,hint,n=1,wait=0)=>({kind,label,hint,n,wait});
  const chop=()=>act('chop','Нарежь продукты','Води ножом вверх и вниз');
  const peel=()=>act('peel','Очисти продукты','Проводи по кожуре');
  const stir=()=>act('stir','Перемешай','Води ложкой или венчиком два круга');
  const bake=()=>act('oven','В сказочную печь','Перемести противень вправо');
  const waitBake=()=>act('baking','Выпекаем','Немного подождём',1,1600);
  const boil=()=>act('boil','В волшебную кастрюлю','Немного подождём',1,1700);
  const chill=()=>act('fridge','В холодильник','Передвинь лакомство вправо');
  const waitChill=()=>act('chilling','Охлаждаем','Немного подождём',1,1500);
  const layers=()=>act('layer','Собери слои','Перемести ингредиенты к середине',3);
  const top=()=>act('topping','Добавь украшения','Клади по кусочку',3);
  const servePet=()=>act('petServe','Положи в мисочку','Перетащи угощение на тарелочку');
  const plans={
    sakha:[{kind:'whisk',n:1,label:'Взбей сливки',hint:'Веди венчик два круга'},{kind:'decorate',n:2,label:'Положи ягоды',hint:'Нажимай на крем'}],
    russian:[{kind:'stir',n:1,label:'Размешай тесто',hint:'Веди ложку два круга'},{kind:'stove',n:1,label:'На волшебную плиту',hint:'Передвинь сковородку вправо'},{kind:'batter',n:1,label:'Налей тесто',hint:'Наклони половник'},{kind:'spread',n:1,label:'Разлей по сковородке',hint:'Води по кругу'},{kind:'heat1',n:1,wait:1550,label:'Пузырьки',hint:'Немного подождём'},{kind:'flip',n:1,label:'Переверни блинчик',hint:'Смахни вверх'},{kind:'heat2',n:1,wait:1350,label:'Вторая сторона',hint:'Совсем немного'},{kind:'pipe',n:1,label:'Укрась кремом',hint:'Веди кончиком мешочка'}],
    tatar:[{kind:'drizzle',n:1,label:'Полей мёдом',hint:'Наклони ложечку'},{kind:'stir',n:1,label:'Перемешай',hint:'Веди по кругу'},{kind:'arrange',n:3,label:'Собери горку',hint:'Подтяни кусочки к середине'}],
    buryat:[{kind:'flatten',n:1,label:'Раскатай лепёшечку',hint:'Проведи по тесту несколько раз'},{kind:'fill',n:1,label:'Добавь начинку',hint:'Положи её в серединку'},{kind:'pinch',n:5,label:'Защипни краешки',hint:'Нажимай по светящимся точкам'},{kind:'steam',n:1,wait:1600,label:'На волшебном пару',hint:'Немного подождём'}],
    uzbek:[{kind:'slow',n:1,label:'Медленно перемешай',hint:'Веди ложку три круга'},{kind:'simmer',n:1,wait:1900,label:'Сумаляк становится густым',hint:'Немного подождём'}]
  };
  Object.assign(plans,{
    cupcake:[stir(),act('assemble','Наполни формочки','Води ложечкой по формочкам',4),bake(),waitBake(),act('pipe','Укрась кремом','Веди кончиком мешочка'),top()],
    cookies:[act('knead','Замеси тесто','Разминай пальцем'),act('roll','Раскатай тесто','Води скалкой'),act('cookieCut','Сделай печенье','Нажимай по формочкам',3),bake(),waitBake(),top()],
    icecream:[stir(),chill(),waitChill(),act('scoop','Собери шарики','Води ложкой по мороженому',2),top()],
    cake:[stir(),act('batter','Налей тесто','Наклони половник'),bake(),waitBake(),layers(),act('pipe','Укрась кремом','Веди кончиком мешочка'),top()],
    vegetableSoup:[peel(),chop(),act('potFill','Переложи в кастрюлю','Перетащи овощи к середине'),stir(),boil(),act('soupServe','Налей в тарелку','Наклони половник')],
    noodleSoup:[chop(),act('potFill','Переложи в кастрюлю','Перетащи продукты к середине'),stir(),boil(),act('soupServe','Налей в тарелку','Наклони половник')],
    veggieSalad:[peel(),chop(),act('assemble','Собери салат','Положи кусочки в тарелку',3),stir()],
    fruitSalad:[peel(),chop(),act('assemble','Собери фруктовую тарелку','Перемести кусочки',3)],
    pasta:[act('potFill','В кастрюлю','Перетащи макароны'),boil(),act('drain','Переложи пасту','Перетащи в тарелку'),chop(),act('knead','Скатай фрикадельки','Разомни игровую начинку'),bake(),waitBake(),act('assemble','Добавь соус, сыр и фрикадельки','Перемести кусочки',3)],
    mashCutlet:[peel(),chop(),boil(),act('mash','Разомни картофель','Нажимай и води толкушкой',2),act('knead','Слепи котлетку','Води по начинке'),bake(),waitBake(),act('assemble','Собери тарелку','Перетащи блюдо')],
    omelet:[stir(),act('stove','На волшебную плиту','Передвинь сковородку вправо'),act('batter','Налей смесь','Наклони половник'),act('spread','Распредели смесь','Води по кругу'),act('heat1','Омлет готовится','Немного подождём',1,1400),act('flip','Переверни','Смахни вверх'),act('heat2','Готовим вторую сторону','Немного подождём',1,1200)],
    pizza:[act('knead','Замеси тесто','Води по тесту'),act('roll','Раскатай основу','Води скалкой'),chop(),act('topping','Разложи начинку','Добавляй кусочки',4),bake(),waitBake()],
    petFish:[act('potFill','Приготовь рыбку','Перенеси в кастрюлю'),boil(),servePet()],petMeat:[act('potFill','Приготовь кусочки','Перенеси в кастрюлю'),boil(),servePet()],petGreens:[chop(),servePet()],petHay:[servePet()]
  });
  function total(){return plans[r.id].reduce((n,a)=>n+a.n,0)}
  function cooking(){let offset=0;for(const a of plans[r.id]){if(mix<offset+a.n)return {...a,done:mix-offset};offset+=a.n}return null}
  const storageKey='cloudCastle.cultureLab.unlockedFood.v1';
  const unlocked=new Set();
  try{const saved=JSON.parse(window.localStorage.getItem(storageKey)||'[]');if(Array.isArray(saved)){for(const id of saved){if(recipes.some(x=>x.id===id))unlocked.add(id)}}}catch(_){}
  function unlock(id){unlocked.add(id);try{window.localStorage.setItem(storageKey,JSON.stringify([...unlocked]))}catch(_){}}
  let category='national',r=recipes[0], added=new Set(), mix=0, served=false, dishStyle='ivory', tableDish=null, order=null;
  const customers={
    mira:{id:'mira',name:'Мира',icon:'👸'},friend1:{id:'friend1',name:'Подружка',icon:'♡'},friend2:{id:'friend2',name:'Вторая подружка',icon:'♡'},nanny:{id:'nanny',name:'Няня',icon:'✿'},
    cat:{id:'cat',name:'Пушинка',icon:'🐱'},dog:{id:'dog',name:'Пёсик',icon:'🐶'},rabbit:{id:'rabbit',name:'Зайка',icon:'🐰'},horse:{id:'horse',name:'Лошадка',icon:'🐴'},sheep:{id:'sheep',name:'Овечка',icon:'🐑'},pony:{id:'pony',name:'Пони',icon:'🐴'}
  };
  const humanIds=['mira','friend1','friend2','nanny'];
  const guestList=()=>r.cat==='pets'?r.petFor.map(x=>customers[x]):[...humanIds.map(x=>customers[x]),{id:'all',name:'Все вместе',icon:'✧'}];
  let orderCursor=0,customerShelfOpen=false;
  function assignOrder(who){
    const c=customers[who];if(!c)return;
    const available=recipes.filter(d=>humanIds.includes(who)?d.cat!=='pets':d.cat==='pets'&&d.petFor.includes(who));
    const requested=available[orderCursor++%available.length];order={id:requested.id,customer:who};customerShelfOpen=false;sound('tap');render('Заказ принят? Решай сама.');
  }
  const plateStyles={ivory:'Сливочная',rose:'Розовая',mint:'Мятная'};
  const award=(id,title)=>{if(typeof ctx.award==='function')ctx.award(id,title)};
  let lastAudio={kind:'',at:0};const sound=(kind)=>{const now=Date.now();if(['stir','cream','steam','chop','knead'].includes(kind)&&lastAudio.kind===kind&&now-lastAudio.at<650)return;lastAudio={kind,at:now};if(typeof ctx.beep==='function')ctx.beep(kind)};
  const img=(key,alt,cl='')=>a[key]?'<img class="'+cl+'" src="'+esc(a[key])+'" alt="'+esc(alt)+'" draggable="false">':'';
  const dishImg=(id,alt,cl='')=>img('dish_'+id,alt,cl)||img('food_'+id,alt,cl);
  const mount=document.createElement('section');
  mount.className='cultureKitchen';
  root.replaceChildren(mount);
  let drag=null,gesture=null,suppressClick=false,suppressUntil=0,pending=null,motion=0,waitTimer=null,waitKey='',marks=[],productTimer=null,finalMarks=[],decoration='cream';
  function reset(next=r){r=next;category=r.cat;added=new Set();mix=0;served=false;dishStyle='ivory';pending=null;motion=0;marks=[];finalMarks=[];decoration='cream';clearWait();if(productTimer!==null){clearTimeout(productTimer);productTimer=null}}
  function clearWait(){if(waitTimer!==null){clearTimeout(waitTimer);waitTimer=null}waitKey='';}
  function render(message=''){
    const gifts=guestList(), modern=r.cat!=='national', visibleRecipes=recipes.filter(d=>d.cat===category);
    const ready=mix===total(), all=added.size===r.items.length, current=all&&!ready?cooking():null;
    const steps=['Выбери продукты','Приготовь','Угости друзей'];
    const step=served?3:ready?2:all?1:0;
    const readyArt=dishImg(r.id,r.name,'ckFood');
    const tableRecipe=recipes.find(d=>d.id===tableDish);
    const bowlArt=img('ingredient_bowl','Миска','ckBowlArt');
    const prepBoard=['soups','salads'].includes(r.cat)||['pasta','mashCutlet','pizza','petFish','petMeat','petGreens','petHay'].includes(r.id);
    const collectionArt=prepBoard?img('kitchen_board','Доска','ckBowlArt'):bowlArt;
    const bowl='<div class="ckBowl '+(collectionArt?'ckBowlHasArt':'')+(prepBoard?' ckCollectionBoard':'')+'">'+collectionArt+'<div class="ckBowlInside">'+(added.size?Array.from(added).map(i=>'<span class="ckInBowl">'+(img(r.items[i][2]==='ingredient_eggs'&&a.kitchen_egg_open?'kitchen_egg_open':r.items[i][2],r.items[i][1],'ckBowlProduct')||r.items[i][0])+'</span>').join(''):('<span class="ckEmpty">'+(prepBoard?'На стол':'Положи продукты')+'</span>'))+'</div><div class="ckSpoon" aria-hidden="true">✦</div></div>';
    function pendingArt(){
      if(!pending)return '';
      const product=r.items[pending.n], egg=product[2]==='ingredient_eggs';
      const eggArt=img(pending.opening?'kitchen_egg_open':pending.cracked?'kitchen_egg_cracked':a.kitchen_egg_whole?'kitchen_egg_whole':'ingredient_eggs','Яйцо','ckEggArt');
      return '<button type="button" class="ckActionZone ckPendingZone '+(egg?'ckEggZone':'ckPourZone')+'" data-product-zone '+(pending.opening?'disabled':'')+' aria-label="'+(egg?(pending.cracked?'Открой скорлупу':'Разбей яйцо'):'Налей продукт')+'"><div class="ckPlayBowl '+(bowlArt?'hasAsset':'')+'">'+bowlArt+'<div class="ckMixSurface cream"></div></div>'+(egg?'<div class="ckEggObject">'+(eggArt||'<span class="ckEggFallback '+(pending.cracked?'cracked':'')+'"></span>')+(pending.cracked?'<span class="ckEggSplit"></span>':'')+'</div>':'<div class="ckPourObject">'+(img(product[2],product[1],'ckPourArt')||product[0])+'</div><div class="ckPourStream"></div>')+'<span class="ckGestureHint">'+(egg?(pending.cracked?'Открой скорлупу':'Постучи по яйцу'):'Наклони и подержи')+'</span></button>';
    }
    const ingredientIcon=(g,className='')=>img(g[2],g[1],className)||'<span class="'+className+'">'+g[0]+'</span>';
    function trayArt(c){
      if(r.id==='cupcake'&&['assemble','oven'].includes(c.kind)){
        const n=c.kind==='oven'?4:c.done;
        return '<div class="ckStageTray ckCupcakeTray">'+img('kitchen_tray','Формы для кексов','ckTrayAsset')+Array.from({length:4},(_,i)=>'<i class="ckMold '+(i<n?'filled':'')+'" style="--dx:'+(i%2===0?29:71)+'%;--dy:'+(i<2?31:69)+'%"></i>').join('')+'</div>';
      }
      if(r.id==='cookies'&&c.kind==='oven')return '<div class="ckStageTray ckCookieTray">'+Array.from({length:3},(_,i)=>'<i style="--j:'+i+'"></i>').join('')+'</div>';
      if(r.id==='cake'&&c.kind==='oven')return '<div class="ckStageTray ckCakePan"><i></i></div>';
      if(r.id==='pizza'&&['topping','oven'].includes(c.kind)){
        const n=c.kind==='oven'?4:c.done;
        return '<div class="ckStageTray ckPizzaTray"><i class="ckPizzaBase"></i>'+Array.from({length:n},(_,i)=>'<i class="ckPizzaTopping" style="--j:'+i+';--dx:'+(i%2===0?35:65)+'%;--dy:'+(i<2?32:67)+'%"></i>').join('')+'</div>';
      }
      if(r.id==='icecream'&&['fridge','scoop'].includes(c.kind))return '<div class="ckStageTray ckIceTray">'+img('ingredient_bowl','Мисочка','ckTrayAsset')+'<i class="ckIceMix"></i>'+(c.kind==='scoop'?Array.from({length:Math.max(1,c.done+1)},(_,i)=>'<i class="ckIceScoop" style="--j:'+i+'"></i>').join(''):'')+'</div>';
      const count=Math.max(1,Math.min(r.items.length,c.done+1));
      return '<div class="ckStageTray"><div class="ckStageParts">'+r.items.slice(0,count).map((g,i)=>'<div class="ckPart" style="--j:'+i+'">'+ingredientIcon(g,'ckPartImage')+'</div>').join('')+'</div></div>';
    }
    function playArt(c){
      if(['chop','peel'].includes(c.kind)){
        return '<div class="ckCutBoard">'+img('kitchen_board','Доска','ckBoardAsset')+'<div class="ckCutPieces">'+r.items.filter(g=>!['ingredient_water','ingredient_milk','ingredient_cream','ingredient_eggs'].includes(g[2])).slice(0,4).map(g=>'<div class="ckCutPiece">'+ingredientIcon(g,'ckCutImg ckCutLeft')+ingredientIcon(g,'ckCutImg ckCutRight')+'</div>').join('')+'</div><div class="ckCutBits"><i></i><i></i><i></i><i></i><i></i><i></i></div></div><div class="ckKnife">'+(img('kitchen_knife','Игровой нож')||'▱')+'</div>';
      }
      if(['knead','roll','cookieCut','mash'].includes(c.kind)){
        return '<div class="ckDoughDisc">'+img('kitchen_board','Доска','ckBoardArt')+(c.kind==='cookieCut'?'<div class="ckCookieShapes"><i>♡</i><i>✧</i><i>○</i></div>':c.kind==='mash'?'<span class="ckFilling">🥔</span>':'')+'</div>'+(c.kind==='roll'?'<div class="ckRollingTool">'+(img('kitchen_rollingpin','Скалка')||'━')+'</div>':'');
      }
      if(['oven','baking','fridge','chilling'].includes(c.kind)){
        const fridge=c.kind==='fridge'||c.kind==='chilling';
        return '<div class="ckAppliance '+(fridge?'cold':'warm')+' '+(c.wait?'working':'')+'">'+(img(fridge?'kitchen_fridge':'kitchen_oven',fridge?'Холодильник':'Печь','ckApplianceArt')||'<span>'+(fridge?'❄':'✧')+'</span>')+'</div>'+(c.wait?'<div class="ckApplianceSpark">'+(fridge?'❄':'✧')+'</div>':'<div class="ckTransferTray">'+trayArt(c)+'</div>');
      }
      if(['potFill','boil','drain','soupServe'].includes(c.kind)){
        return '<div class="ckStockPot">'+(img('kitchen_pot','Кастрюля','ckPotArt')||'<div class="ckPotFallback"></div>')+'<div class="ckPotContents">'+r.items.filter(g=>g[2]!=='ingredient_water').slice(0,3).map(g=>ingredientIcon(g,'ckPotPiece')).join('')+'</div></div>'+
          (c.kind==='boil'?'<div class="ckSteam"><i></i><i></i><i></i></div>':c.kind==='soupServe'?'<div class="ckLadle">'+(img('kitchen_ladle','Половник')||'🥄')+'</div><div class="ckBatterStream"></div>':trayArt(c));
      }
      if(['assemble','layer','topping','scoop','petServe'].includes(c.kind)){
        return trayArt(c)+(c.kind==='scoop'?'<div class="ckLadle">'+(img('kitchen_ladle','Ложечка')||'🥄')+'</div>':c.kind==='layer'?'<div class="ckCakeLayers">'+Array.from({length:c.done+1},(_,i)=>'<i style="--j:'+i+'"></i>').join('')+'</div>':'');
      }
      if(['whisk','stir','slow','decorate','simmer'].includes(c.kind)){
        const cream=c.kind==='whisk'||c.kind==='decorate', golden=r.id==='tatar', dark=c.kind==='slow'||c.kind==='simmer', useWhisk=(c.kind==='whisk'||(c.kind==='stir'&&['national','sweets','mains'].includes(r.cat)&&!golden)), vessel=r.cat==='soups'&&a.kitchen_pot?img('kitchen_pot','Кастрюля','ckBowlArt'):bowlArt;
        return '<div class="ckPlayBowl '+(vessel?'hasAsset':'')+'">'+vessel+'<div class="ckMixSurface '+(cream?'cream':golden?'golden':dark?'dark':'')+'">'+(c.kind==='decorate'?Array.from({length:c.done+1},(_,i)=>'<i style="left:'+(30+i*28)+'%">●</i>').join(''):'<span class="ckSpiral">◌</span>')+(c.wait?'<div class="ckSteam"><i></i><i></i><i></i></div>':'')+'</div><div class="ckMixTool '+(useWhisk?'whisk':'')+(useWhisk&&a.kitchen_whisk?' hasAsset':'')+'">'+(useWhisk?img('kitchen_whisk','Венчик','ckUtensilArt'):'')+'</div></div>';
      }
      if(['stove','batter','spread','heat1','heat2','flip','pipe'].includes(c.kind)){
        const heating=c.kind==='heat1'||c.kind==='heat2',cooked=['flip','heat2','pipe'].includes(c.kind);
        return (c.kind!=='pipe'?'<div class="ckStove '+(a.kitchen_stove?'hasAsset':'')+'">'+img('kitchen_stove','Волшебная плита','ckStoveArt')+'<i>✧</i></div>':'')+
          '<div class="ckMagicPan '+(a.kitchen_pan?'hasAsset':'')+' '+(c.kind==='stove'?'ckPanMove':'')+'">'+img('kitchen_pan','Сказочная сковородка','ckPanArt')+'<i class="ckPanHandle"></i>'+(c.kind==='stove'?'':'<div class="ckPanCake '+(cooked?'cooked':'')+(c.kind==='batter'?' ckTinyCake':'')+'">'+(heating?'<b class="ckBubble"></b><b class="ckBubble"></b><b class="ckBubble"></b><b class="ckBubble"></b>':'')+(c.kind==='pipe'?'<span class="ckDecorMarks '+(decoration==='jam'?'jam':'')+'">'+marks.map(m=>'<i style="left:'+m.x+'%;top:'+m.y+'%"></i>').join('')+'</span>':'')+'</div>')+'</div>'+
          (c.kind==='flip'?img('kitchen_spatula','Лопатка','ckSpatulaArt'):c.kind==='batter'?'<div class="ckLadle">'+(img('kitchen_ladle','Половник')||'🥄')+'</div><div class="ckBatterStream"></div>':c.kind==='pipe'?'<div class="ckPipeBag">'+(img(decoration==='jam'?'kitchen_jam':'kitchen_piping',decoration==='jam'?'Варенье':'Мешочек с кремом')||'◢')+'</div>':heating?'<div class="ckSteam"><i></i><i></i><i></i></div>':'');
      }
      if(c.kind==='flatten'||c.kind==='fill')return '<div class="ckDoughDisc">'+img('kitchen_board','Доска','ckBoardArt')+(c.kind==='flatten'?'<i class="ckRollingPin"></i>':'<span class="ckFilling">'+(img('ingredient_meat','Начинка')||'●')+'</span>')+'</div>';
      if(c.kind==='pinch'||c.kind==='steam')return '<div class="ckDumpling">'+Array.from({length:10},(_,i)=>'<i class="ckPleat '+(i<c.done*2||c.kind==='steam'?'done':'')+'" style="--a:'+i*36+'deg"></i>').join('')+'<span></span></div>'+(c.kind==='steam'?'<div class="ckSteam"><i></i><i></i><i></i></div>':'');
      return (c.kind==='drizzle'?'<div class="ckLadle">'+(img('kitchen_ladle','Ложечка')||'🥄')+'</div><div class="ckBatterStream honey"></div>':'')+'<div class="ckPiecePlate">'+Array.from({length:7+c.done*5},(_,i)=>'<i style="--x:'+((i*37)%85)+'%;--y:'+((i*19)%65)+'%;--r:'+(i*29%160)+'deg"></i>').join('')+'</div>';
    }
    const stage=ready?'<div class="ckPlate ckPlate-'+dishStyle+'">'+(readyArt||'<span class="ckSymbol">✿</span>')+(finalMarks.length?'<span class="ckFinalMarks '+(decoration==='jam'?'jam':'')+'">'+finalMarks.map(m=>'<i style="left:'+(30+m.x*.4)+'%;top:'+(23+m.y*.32)+'%"></i>').join('')+'</span>':'')+'<span class="ckSpark" aria-hidden="true">✦</span></div>':pending?pendingArt():current?'<button type="button" class="ckActionZone ckGame-'+current.kind+'" data-action-zone '+(current.wait?'disabled':'')+' aria-label="'+esc(current.label)+'">'+playArt(current)+'<span class="ckGestureHint">'+esc(current.hint)+'</span><span class="ckGestureMeter"><i style="width:'+(current.done/current.n*100)+'%;'+(current.wait?'--ck-wait:'+current.wait+'ms':'')+'"></i></span></button>':bowl;
    mount.innerHTML=`
<style>
.cultureKitchen{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;--ckGold:#b8823b;--ckInk:#6c4a60;--ckCream:#fff8e6;--ckRose:#eed6e8;min-width:0}
.cultureKitchen button{touch-action:manipulation;-webkit-tap-highlight-color:transparent;user-select:none;cursor:pointer}
.ckCategories{display:flex;gap:6px;overflow-x:auto;padding:3px 1px 5px;scrollbar-width:thin}.ckCategory{flex:0 0 auto;min-height:40px;padding:8px 10px;border-radius:12px;border:1px solid #e6c6d0;background:#fff8ea;color:#805d76;font:600 13px system-ui}.ckCategory[aria-pressed=true]{background:#ffe5ba;border:2px solid #c29457}
.ckCustomerShelf{display:flex;gap:6px;overflow-x:auto;margin:3px 0 9px;padding:2px}.ckCustomer{flex:0 0 70px;min-height:55px;display:grid;place-items:center;gap:2px;background:#fff5e8;border:1px solid #e5c4c7;border-radius:12px;padding:4px;color:#805d76}.ckCustomer span{font-size:25px}.ckCustomer small{font-size:10px}.ckCustomerArt{width:37px;height:37px;object-fit:contain}.ckGuestArt{width:49px;height:42px;object-fit:contain;margin:auto}
.ckRecipeFallback{font-size:40px;line-height:64px}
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
.ckBowlHasArt .ckSpoon,.ckCollectionBoard .ckSpoon{display:none}.ckCollectionBoard{background:linear-gradient(100deg,#c59b67,#ffedc8);border-radius:15%;bottom:4%;height:28%}.ckCollectionBoard .ckBowlInside{position:absolute;inset:10% 12%;width:auto;height:auto;background:none;border:0;box-shadow:none}
.ckIngredientArt{width:72px;height:64px;object-fit:contain;flex:none;filter:drop-shadow(0 3px 4px #624d4220)}

/* Touch-first magical utensils, drawn in CSS, with no imitation of real heat. */
.cultureKitchen .ckActionZone{position:absolute;z-index:5;left:15%;bottom:3%;width:70%;height:39%;background:transparent;border:0;padding:0;touch-action:none;cursor:grab;overflow:visible}
.ckActionZone:active{cursor:grabbing}.cultureKitchen .ckActionZone[disabled]{opacity:1;cursor:default}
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

.ckPendingZone .ckMixSurface{opacity:.55}
.ckEggObject,.ckPourObject{position:absolute;left:45%;top:-10%;width:35%;height:64%;z-index:4;transform:rotate(var(--ck-tilt,0deg));transition:transform .12s}
.ckEggZone[disabled]{opacity:1}.ckEggObject img,.ckPourObject img{width:100%;height:100%;object-fit:contain}
.ckEggFallback{position:absolute;inset:10% 27%;border-radius:48% 48% 43% 43%;background:radial-gradient(ellipse at 30% 20%,#fff5d8,#d8b287);box-shadow:0 3px 4px #62432960}.ckEggFallback.cracked{clip-path:polygon(0 0,100% 0,100% 48%,64% 57%,76% 45%,48% 59%,31% 48%,17% 61%,0 48%)}
.ckEggSplit{position:absolute;left:40%;top:47%;width:22%;height:16%;background:#ffcf56;border-radius:50%;box-shadow:0 2px 6px #96733a}
.ckPourStream,.ckBatterStream{position:absolute;z-index:5;left:53%;top:35%;width:8%;height:40%;background:linear-gradient(90deg,#fffcde,#efd9a8);border-radius:30px;opacity:var(--ck-stream,0);transform:rotate(15deg);pointer-events:none}
.ckBatterStream.honey{background:linear-gradient(90deg,#ffd080,#ae631f)}
.ckStove{position:absolute;z-index:0;right:9%;bottom:16%;width:50%;height:55%;border:3px double #c49c69;background:radial-gradient(ellipse,#f4d0c0,#805e89);border-radius:20%;box-shadow:0 7px 8px #55365e77}
.ckStove.hasAsset{background:none;border:0;box-shadow:none}.ckStoveArt{width:100%;height:100%;object-fit:contain}.ckStove i{position:absolute;color:#fff4c8;left:44%;top:25%;font:700 29px Georgia}
.ckStove.hasAsset i{display:none}
.ckMagicPan.ckPanMove{left:32%;transform:translateX(calc(-50% + var(--ck-pan-x,0px)))}
.ckMagicPan:not(.ckPanMove){left:66%}.ckGame-pipe .ckMagicPan:not(.ckPanMove){left:50%}
.ckTinyCake{transform:scale(var(--ck-spread,.25))}
.ckLadle{position:absolute;z-index:6;left:25%;top:-6%;width:43%;height:64%;transform:rotate(var(--ck-tilt,0deg));font-size:45px}
.ckLadle img,.ckPipeBag img{width:100%;height:100%;object-fit:contain}
.ckPipeBag{position:absolute;left:var(--ck-tool-x,48%);top:var(--ck-tool-y,-3%);width:35%;height:60%;transform:translate(-50%,-30%) rotate(-18deg);font-size:65px;color:#edc8da;z-index:7;pointer-events:none}
.ckDecorMarks{position:absolute;inset:0}.ckFinalMarks{position:absolute;inset:0;pointer-events:none;overflow:hidden}.ckFinalMarks i{position:absolute;width:3.5%;height:4.7%;border-radius:50%;background:#fff5e0;box-shadow:0 1px 2px #8f663166}.ckDecorMarks.jam i,.ckFinalMarks.jam i{background:#a93961}.ckDecorMarks i{position:absolute;width:10%;height:14%;border-radius:50%;background:#fff5e0;box-shadow:0 2px 3px #8f663166}
.ckBubble{position:absolute;width:9%;height:14%;border-radius:50%;background:#ffe5a7;box-shadow:inset 0 1px 3px #87542a66;animation:ckBubble 1s infinite alternate;left:25%;top:45%}.ckBubble:nth-child(2){left:57%;top:25%;animation-delay:.2s}.ckBubble:nth-child(3){left:68%;top:60%;animation-delay:.45s}.ckBubble:nth-child(4){left:40%;top:17%;animation-delay:.7s}
.ckSteam{position:absolute;z-index:8;left:38%;top:-28%;width:32%;height:70%;pointer-events:none;display:flex;justify-content:space-between}
.ckSteam i{display:block;width:24%;height:55%;background:#ffffffba;border-radius:50%;filter:blur(4px);animation:ckSteam 1.5s infinite;opacity:.5}.ckSteam i:nth-child(2){animation-delay:.4s}.ckSteam i:nth-child(3){animation-delay:.8s}
.ckFilling{position:absolute;inset:12% 27%;display:grid;place-items:center;background:radial-gradient(ellipse,#a36c4b,#765037);border-radius:50%;overflow:hidden;color:#a86a46}.ckFilling img{width:100%;height:100%;object-fit:contain}
.ckPleat{position:absolute;left:45%;top:45%;width:10%;height:13%;border-radius:50%;transform:rotate(var(--a)) translateY(-53px);background:#fff9ce;box-shadow:0 0 6px #ffe4a3}
.ckPleat.done{background:#d7ad79;box-shadow:none}
.ckMixTool{left:var(--ck-tool-x,53%);top:var(--ck-tool-y,-23%)}
.ckMixSurface:after{content:'';position:absolute;inset:0;border-radius:50%;background:#fff4da;opacity:var(--ck-thick,0);pointer-events:none}
.ckGame-heat1 .ckGestureMeter i,.ckGame-heat2 .ckGestureMeter i,.ckGame-steam .ckGestureMeter i,.ckGame-simmer .ckGestureMeter i{animation:ckWait var(--ck-wait,1500ms) linear forwards}
.ckWaitLabel{display:block;text-align:center;padding:12px;color:#a47b58;font-weight:700}
@keyframes ckWait{from{width:0}to{width:100%}}@keyframes ckBubble{from{transform:scale(.45);opacity:.2}to{transform:scale(1.2);opacity:1}}@keyframes ckSteam{from{transform:translateY(25%);opacity:.62}to{transform:translateY(-28%);opacity:0}}

.ckMixTool.hasAsset{width:37%;height:112%;top:var(--ck-tool-y,-56%);left:var(--ck-tool-x,38%);filter:drop-shadow(0 3px 4px #654c3d66)}
.ckCutBoard,.ckStageTray,.ckStockPot{position:absolute;left:50%;bottom:16%;width:79%;height:68%;transform:translateX(-50%);border-radius:18px;background:linear-gradient(125deg,#d9ba84,#fff0cf,#c49b67);box-shadow:0 6px 12px #85634b55;overflow:visible}
.ckBoardAsset{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;z-index:0}.ckCutPieces,.ckStageParts{position:absolute;inset:13% 13%;display:flex;align-items:center;justify-content:center;gap:3px}.ckCutPiece,.ckPart{flex:1;min-width:0;height:100%;display:grid;place-items:center;position:relative;font-size:30px}.ckPart:last-child{transform:translate(var(--ck-part-x,0px),var(--ck-part-y,0px));transition:transform .05s}.ckCutImg,.ckPartImage{height:100%;width:100%;object-fit:contain;filter:drop-shadow(0 2px 3px #7f553940)}
.ckCutPiece .ckCutImg{position:absolute;inset:0}.ckCutLeft{clip-path:inset(0 50% 0 0);transform:translateX(calc(var(--ck-cut-progress,0) * -8px))}.ckCutRight{clip-path:inset(0 0 0 50%);transform:translateX(calc(var(--ck-cut-progress,0) * 8px))}.ckCutBits{position:absolute;inset:25%;display:flex;align-items:center;gap:4px;flex-wrap:wrap;opacity:var(--ck-cut-progress,0)}.ckCutBits i{height:15%;width:17%;border-radius:25%;background:linear-gradient(#ffce72,#df9b47);box-shadow:0 2px 3px #754a27}
.ckKnife,.ckRollingTool{position:absolute;z-index:6;left:var(--ck-tool-x,62%);top:var(--ck-tool-y,-8%);width:45%;height:70%;transform:translateX(-50%) rotate(-12deg);font-size:60px;color:#c6a2af;pointer-events:none}.ckKnife img,.ckRollingTool img{width:100%;height:100%;object-fit:contain;filter:drop-shadow(0 2px 3px #694453)}
.ckCookieShapes{position:absolute;inset:18%;display:flex;justify-content:space-around;align-items:center}.ckCookieShapes i{font:bold 23px Georgia;color:#b96f48;background:#f8d49f;border:2px solid #bc7849;padding:5px;border-radius:30%}
.ckAppliance{position:absolute;right:4%;bottom:13%;width:54%;height:90%;display:grid;place-items:center;border-radius:18px;background:linear-gradient(135deg,#d5c6e8,#a489b5);border:2px solid #ad8aad;box-shadow:0 7px 13px #65486b66}.ckAppliance.cold{background:linear-gradient(145deg,#dff3f2,#a8bccf)}.ckApplianceArt{width:100%;height:100%;object-fit:contain}.ckAppliance:has(.ckApplianceArt){background:none;border:0;box-shadow:none}.ckAppliance span{font-size:44px;color:#fff4de}
.ckTransferTray{position:absolute;left:22%;bottom:10%;width:55%;height:64%;transform:translateX(calc(-50% + var(--ck-pan-x,0px)))}.ckTransferTray .ckStageTray{width:100%;height:100%;bottom:0}
.ckApplianceSpark{position:absolute;left:62%;top:20%;font:700 33px Georgia;color:#fff2b6;animation:ckTwinkle 1s infinite;text-shadow:0 0 10px #fff}
.ckStageTray{background:radial-gradient(ellipse,#fff5df,#f0d7b4);border:4px double #cda474;border-radius:45%}
.ckStageTray.ckCupcakeTray,.ckStageTray.ckIceTray{background:none;border:0;box-shadow:none}
.ckTrayAsset{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.ckMold{position:absolute;left:var(--dx);top:var(--dy);width:22%;height:25%;transform:translate(-50%,-50%);border-radius:50%;background:#c4848d88;box-shadow:inset 0 2px 6px #86515180}
.ckMold.filled{background:radial-gradient(ellipse at 38% 30%,#fff5b9,#f2d69a 75%);box-shadow:inset 0 2px 4px #d1a26d77}
.ckCookieTray i{position:absolute;left:calc(19% + var(--j)*31%);top:45%;width:26%;height:48%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 23% 36%,#976346 0 5%,transparent 6%),radial-gradient(circle at 70% 59%,#87533d 0 5%,transparent 6%),radial-gradient(circle at 49% 18%,#754c38 0 5%,transparent 6%),radial-gradient(ellipse,#eecb98,#d8a574);box-shadow:0 3px 4px #99694c55}
.ckCakePan i,.ckPizzaBase{position:absolute;inset:10%;border-radius:50%;background:radial-gradient(ellipse,#fff2cc,#e1bc84 80%,#be8e58);box-shadow:inset 0 1px 5px #b58b5d77}
.ckPizzaBase{background:radial-gradient(ellipse,#f3d9aa 0 65%,#ad6943 75%,#e0b176 80%,#f2ce91 100%)}
.ckPizzaTopping{position:absolute;left:var(--dx);top:var(--dy);transform:translate(-50%,-50%);width:18%;height:25%;border-radius:50%;background:radial-gradient(circle,#eb7952,#ca452f);box-shadow:0 1px 2px #96533b77}
.ckIceMix{position:absolute;left:21%;right:21%;top:9%;height:35%;border-radius:50%;background:radial-gradient(ellipse,#fff9e9,#f1d0d6)}
.ckIceScoop{position:absolute;left:calc(34% + var(--j)*24%);top:18%;width:29%;height:38%;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff1dc,#e8b3c1 80%);box-shadow:0 3px 4px #99694c55}
.ckStageParts{inset:12% 9%}.ckCakeLayers{position:absolute;left:34%;right:34%;top:21%;bottom:20%;display:flex;flex-direction:column-reverse;align-items:stretch;justify-content:center;gap:2px}.ckCakeLayers i{height:19%;border-radius:40%;background:linear-gradient(#f7c7d7,#ba7d53);box-shadow:0 2px 4px #704a35}
.ckStockPot{background:linear-gradient(100deg,#a8b7c8,#f4e4cd,#a8b2c4);border:3px solid #b99c6b;border-radius:25%;width:58%;height:61%;bottom:15%;z-index:2}.ckStockPot:has(.ckPotArt){background:none;border:0;box-shadow:none}.ckPotArt{position:absolute;inset:0;width:100%;height:100%;object-fit:contain}.ckPotContents{position:absolute;left:20%;right:20%;top:9%;height:27%;display:flex;align-items:center;justify-content:center;gap:2px}.ckPotPiece{min-width:0;width:30%;height:100%;object-fit:contain;font-size:25px}.ckStockPot+.ckStageTray{width:35%;height:35%;left:20%;bottom:10%}
.ckGame-baking .ckGestureMeter i,.ckGame-chilling .ckGestureMeter i,.ckGame-boil .ckGestureMeter i{animation:ckWait var(--ck-wait,1500ms) linear forwards}
.ckSaved{margin-top:14px;padding:13px;border:1px solid #e6c6d0;border-radius:19px;background:#fff9ed;color:var(--ckInk)}
.ckSaved h3{margin:0 0 9px;font:700 19px Georgia}
.ckSaved p{font:500 13px/1.45 system-ui;margin:0}
.ckSavedGrid{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(90px,18%);overflow-x:auto;gap:7px;padding-bottom:5px}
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
<div class="roomLead"><div><h2>Королевская кухня</h2><p>Выбери угощение, приготовь его понарошку и угости друзей.</p></div></div>
<div class="ckCategories" aria-label="Разделы кухни">${categories.map(([id,n])=>`<button type="button" class="ckCategory" data-category="${id}" aria-pressed="${category===id}">${n}</button>`).join('')}</div>
<div class="roomTabs ckRecipes" aria-label="Блюда">${visibleRecipes.map(d=>`<button type="button" class="roomTab ckRecipe" data-recipe="${d.id}" aria-pressed="${d.id===r.id}">${dishImg(d.id,d.name,'ckThumb')||'<span class="ckRecipeFallback">'+(d.emoji||'✿')+'</span>'}<strong>${esc(d.name)}</strong><small>${esc(d.people)}</small></button>`).join('')}</div>
<div class="ckOrder"><span>${order===null?'♡ Свободная готовка или заказ':order==='done'?'♡ Спасибо за заказ!':('♡ '+esc(customers[order.customer].name)+' · '+esc(recipes.find(x=>x.id===order.id).name))}</span>${order===null||order==='done'?'<button type="button" class="secondary" data-order-shelf aria-expanded="'+customerShelfOpen+'">Кто хочет кушать?</button>':'<button type="button" class="secondary" data-order-go>Готовим</button><button type="button" class="secondary" data-order-clear aria-label="Отказаться">×</button>'}</div>
${(order===null||order==='done')&&customerShelfOpen?'<div class="ckCustomerShelf">'+Object.values(customers).map(c=>'<button type="button" data-customer="'+c.id+'" class="ckCustomer">'+(img('customer_'+c.id,c.name,'ckCustomerArt')||'<span>'+c.icon+'</span>')+'<small>'+esc(c.name)+'</small></button>').join('')+'</div>':''}
<div class="ckLayout">
 <div class="roomScene ckKitchenScene">
  ${(modern?img('kitchen_modern_room','Кухня шефа','ckBackdrop'):'')||img('kitchen_room','Сказочная кухня','ckBackdrop')}<div class="ckShade"></div>
  <div class="ckTitle"><strong>${esc(r.name)}${r.native?' · '+esc(r.native):''}</strong><small>${esc(r.people)}</small></div>
  ${img(r.outfit,modern?'Мира в поварском наряде':'Мира в национальном костюме','ckMira')||'<span class="ckMiraFallback" aria-hidden="true">👸</span>'}<div class="ckCountertop" ${(modern&&a.kitchen_modern_counter||a.kitchen_counter)?'style="background-image:url('+esc(modern&&a.kitchen_modern_counter||a.kitchen_counter)+')"':''}></div>${stage}${tableRecipe&&(!ready||tableRecipe.id!==r.id)?'<div class="ckTableDish" data-table-dish="'+tableRecipe.id+'">'+(dishImg(tableRecipe.id,tableRecipe.name)||'✿')+'<span class="ckTableDishLabel">'+esc(tableRecipe.name)+'</span></div>':''}
 </div>
 <div class="roomPanel ckPanel">
  <div class="ckSteps">${steps.map((s,i)=>`<span class="ckStep ${step>i?'ckDone':step===i?'ckActive':''}">${step>i?'✓':i+1} ${esc(s)}</span>`).join('')}</div>
  ${served?`<div class="ckReaction"><h3>Спасибо за угощение! ♡</h3><p>${r.cat==='pets'?'Питомец рад угощению!':'Друзья рады попробовать '+esc(r.name)+'.'}</p><span>✧ Памятный знак получен ✧</span></div><div class="controls"><button type="button" class="primary" data-reset>Приготовить ещё</button></div>`:
    ready?`<h3>${esc(r.finished)}</h3><p>${r.cat==='pets'?'Выбери питомца.':'Угости друзей.'}</p><div class="ckPlateGrid">${Object.entries(plateStyles).map(([id,n])=>`<button type="button" class="ckPlateChoice" data-plate="${id}" aria-pressed="${dishStyle===id}">${esc(n)}</button>`).join('')}</div><div class="ckGuests">${gifts.map((g,i)=>`<button type="button" class="ckGuest" data-serve="${i}">${img('customer_'+g.id,g.name,'ckGuestArt')||'<span>'+g.icon+'</span>'}<strong>${esc(g.name)}</strong></button>`).join('')}</div>`:
    pending?`<h3>${r.items[pending.n][2]==='ingredient_eggs'?(pending.cracked?'Открой яйцо':'Разбей яйцо'):'Наливаем'}</h3><p>Поиграй с продуктом над миской.</p><button type="button" class="secondary" data-product-zone>${pending.cracked?'Открыть':r.items[pending.n][2]==='ingredient_eggs'?'Постучать':'Налить'}</button>`:
    !all?`<h3>Добавь продукты</h3><p>${prepBoard?'Перетащи продукт на стол или нажми.':'Перетащи продукт в миску или нажми на него.'}</p><div class="roomGrid ckIngredientGrid">${r.items.map((g,i)=>`<button type="button" class="roomButton ckIngredient" data-add="${i}" aria-pressed="${added.has(i)}" ${added.has(i)?'disabled':''}>${img(g[2],g[1],'ckIngredientArt')||'<span class="ckIco">'+g[0]+'</span>'}<span>${esc(g[1])}${added.has(i)?' ✓':''}</span></button>`).join('')}</div><p>Продукты: ${added.size} из ${r.items.length}</p>`:
    `<h3>${esc(current.label)}!</h3><p>${esc(current.hint)}</p><div class="ckMeter" aria-label="Готовность ${mix} из ${total()}">${Array.from({length:total()},(_,n)=>`<span class="${mix>n?'on':''}"></span>`).join('')}</div>${current.kind==='pipe'?'<div class="ckPlateGrid"><button type="button" class="ckPlateChoice" data-decoration="cream" aria-pressed="'+(decoration==='cream')+'">Крем</button><button type="button" class="ckPlateChoice" data-decoration="jam" aria-pressed="'+(decoration==='jam')+'">Варенье</button></div>':''}${current.wait?'<span class="ckWaitLabel">✧ Готовится само ✧</span>':'<button type="button" class="primary ckMix" data-mix>'+esc(current.label)+' ✧</button>'}`}
  <p class="roomFeedback ckLive" aria-live="polite">${esc(message)}</p>
  ${!served&&(added.size||mix)?'<button type="button" class="secondary" data-reset>Начать заново</button>':''}
  <div class="roomFact ckFacts"><strong>О блюде</strong><p>${esc(r.fact)}</p><details><summary>Для родителей</summary><p>Это упрощённая сказочная игра, не настоящий рецепт. Реальную еду дети готовят только с взрослым. В разных семьях есть свои варианты блюда.</p>${r.source?'<a href="'+esc(r.source)+'" target="_blank" rel="noopener noreferrer">Источник о традиции ↗</a>':''}</details></div>
 </div>
</div>
<section class="ckSaved" aria-label="Готовые блюда"><h3>Мои блюда на столе ✦</h3>${unlocked.size?'<div class="ckSavedGrid">'+recipes.filter(d=>unlocked.has(d.id)).map(d=>'<button type="button" class="ckSavedDish" data-unlocked="'+d.id+'" aria-pressed="'+(d.id===tableDish)+'">'+(dishImg(d.id,d.name)||'✿')+'<span>'+esc(d.name)+'</span></button>').join('')+'</div>':'<p>Здесь появятся блюда, которые ты приготовишь.</p>'}</section>`;
    if(current&&current.wait){
      const token=r.id+':'+mix;
      if(waitKey!==token){clearWait();waitKey=token;sound(['steam','simmer','boil'].includes(current.kind)?'steam':current.kind==='baking'?'oven':current.kind==='chilling'?'chill':'fry');waitTimer=setTimeout(()=>{if(waitKey!==token||!mount.isConnected&&mount.isConnected!==undefined)return;waitTimer=null;waitKey='';doCook(true)},current.wait)}
    }else clearWait();
  }
  function doCook(fromWait=false){
    if(served||added.size!==r.items.length||mix>=total())return false;
    const current=cooking();if(current.wait&&!fromWait)return false;const kind=current.kind;if(kind==='pipe')finalMarks=marks.length?marks.slice():[{x:30,y:35},{x:48,y:22},{x:68,y:38},{x:47,y:66}];mix++;motion=0;marks=[];const ready=mix===total();
    if(ready){unlock(r.id);tableDish=r.id;}
    if(!current.wait)sound(kind==='chop'||kind==='peel'?'chop':kind==='oven'?'oven':kind==='fridge'?'chill':kind==='flip'?'flip':['flatten','fill','pinch','knead','roll','cookieCut','mash'].includes(kind)?'knead':['batter','drizzle','soupServe'].includes(kind)?'pour':kind==='pipe'?'cream':['decorate','topping','assemble','layer'].includes(kind)?'sprinkle':'stir');if(ready)sound('ready');render(ready?'Готово! Можно подавать.':'Отлично! ✧');
    return true;
  }
  function advanceProduct(){
    if(!pending||pending.opening)return false;
    const product=r.items[pending.n][2];
    if(product==='ingredient_eggs'&&!pending.cracked){
      pending.cracked=true;sound('egg');render('Трещинка! Открой яйцо.');return true;
    }
    const n=pending.n;
    if(product==='ingredient_eggs'){
      pending.opening=true;sound('ingredient');render('Желток в миске!');
      const ref=pending;productTimer=setTimeout(()=>{if(pending!==ref||!mount.isConnected&&mount.isConnected!==undefined)return;productTimer=null;pending=null;added.add(n);render(added.size===r.items.length?'Все продукты на месте!':'Продукт в миске.')},500);
    }else{pending=null;added.add(n);sound('pour');render(added.size===r.items.length?'Все продукты на месте!':'Продукт в миске.');}
    return true;
  }
  function finishGesture(e,cancel=false){
    if(!gesture||gesture.id!==e.pointerId)return false;
    const g=gesture;gesture=null;
    try{if(g.el.hasPointerCapture(e.pointerId))g.el.releasePointerCapture(e.pointerId)}catch(_){}
    g.el.classList.remove('ckMoving');
    ['turn','toolangle','tool-x','tool-y','spread','flip','pan-x','tilt','stream','cut-progress','part-x','part-y'].forEach(k=>g.el.style.removeProperty('--ck-'+k));
    const held=Date.now()-g.start>=550;
    const holdAction=['liquid','batter','drizzle','soupServe'].includes(g.kind);
    if(!g.moved&&!held)return true; // tap -> native click, including accessible fallback
    suppressClick=true;suppressUntil=Date.now()+500;
    if(cancel||g.recipe!==r.id||g.mix!==mix)return true;
    if(g.kind==='egg'||g.kind==='liquid'){
      if(g.moved||held)advanceProduct();return true;
    }
    if(held&&holdAction||g.complete){doCook();return true;}
    if(['whisk','stir','slow','spread','pipe','flatten','chop','peel','knead','roll','mash'].includes(g.kind))motion+=g.part||0;
    const live=mount.querySelector('.ckLive');if(live)live.textContent='Продолжай ✧';
    return true;
  }
  function updateMeter(g,ratio){
    const meter=g.el.querySelector&&g.el.querySelector('.ckGestureMeter i');
    if(meter)meter.style.width=Math.min(100,ratio*100)+'%';
    g.el.style.setProperty('--ck-thick',String(Math.min(.65,ratio*.65)));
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
    if(['whisk','stir','slow','spread'].includes(g.kind)){
      const target=g.kind==='slow'?6*Math.PI:g.kind==='spread'?2*Math.PI:4*Math.PI;
      g.part=Math.abs(g.turn);
      const ratio=(motion+g.part)/target;
      g.complete=g.complete||ratio>=1;
      g.el.style.setProperty('--ck-turn',(g.turn*180/Math.PI)+'deg');
      g.el.style.setProperty('--ck-toolangle',(-28+Math.sin(g.turn)*30)+'deg');
      g.el.style.setProperty('--ck-tool-x',Math.max(20,Math.min(70,50+dx*.22))+'%');
      g.el.style.setProperty('--ck-tool-y',Math.max(-25,Math.min(25,-12+dy*.20))+'%');
      g.el.style.setProperty('--ck-spread',String(.4+Math.min(.6,ratio*.6)));
      updateMeter(g,ratio);
      if(Date.now()-(g.lastSound||0)>800){sound('stir');g.lastSound=Date.now()}
    }else if(g.kind==='flip'){
      g.complete=g.complete||dy< -35;
      g.el.style.setProperty('--ck-flip',Math.min(170,Math.max(0,-dy*3))+'deg');
    }else if(['stove','oven','fridge'].includes(g.kind)){
      const width=g.el.getBoundingClientRect().width;g.complete=g.complete||dx>Math.max(38,width*.21);g.el.style.setProperty('--ck-pan-x',Math.max(0,Math.min(width*.34,dx))+'px');
    }else if(['liquid','batter','drizzle','soupServe'].includes(g.kind)){
      g.complete=g.complete||g.distance>35;g.el.style.setProperty('--ck-tilt',Math.min(70,g.distance*1.6)+'deg');g.el.style.setProperty('--ck-stream','1');g.el.style.setProperty('--ck-spread',String(Math.min(1,.25+g.distance/100)));
    }else if(g.kind==='pipe'){
      g.part=g.distance;
      const ratio=(motion+g.part)/130;g.complete=g.complete||ratio>=1;
      const bounds=g.el.getBoundingClientRect();
      const xx=Math.max(0,Math.min(100,(e.clientX-bounds.left)/bounds.width*100)), yy=Math.max(0,Math.min(100,(e.clientY-bounds.top)/bounds.height*100));
      g.el.style.setProperty('--ck-tool-x',xx+'%');g.el.style.setProperty('--ck-tool-y',yy+'%');
      const surface=g.el.querySelector&&g.el.querySelector('.ckDecorMarks');
      const last=marks[marks.length-1];
      if(surface&&marks.length<70){
        const rect=surface.getBoundingClientRect();const x=(e.clientX-rect.left)/rect.width*100,y=(e.clientY-rect.top)/rect.height*100;
        if(x>=0&&x<=100&&y>=0&&y<=100&&(!last||Math.hypot(last.x-x,last.y-y)>5)){marks.push({x,y});const dot=document.createElement('i');dot.style.left=x+'%';dot.style.top=y+'%';surface.appendChild(dot)}
      }
      updateMeter(g,ratio);
      if(Date.now()-(g.lastSound||0)>800){sound('cream');g.lastSound=Date.now()}
    }else {
      g.part=g.distance;
      const target=['flatten','chop','peel','knead','roll'].includes(g.kind)?105:g.kind==='mash'?65:30;
      if(['assemble','layer','topping','scoop','petServe','potFill','drain','arrange'].includes(g.kind)){
        g.el.style.setProperty('--ck-part-x',Math.max(-45,Math.min(45,dx*.5))+'px');
        g.el.style.setProperty('--ck-part-y',Math.max(-28,Math.min(28,dy*.5))+'px');
      }
      if(['chop','peel','roll','knead','mash'].includes(g.kind)){
        const bounds=g.el.getBoundingClientRect();
        g.el.style.setProperty('--ck-tool-x',Math.max(10,Math.min(85,(e.clientX-bounds.left)/bounds.width*100))+'%');
        g.el.style.setProperty('--ck-tool-y',Math.max(0,Math.min(55,(e.clientY-bounds.top)/bounds.height*100))+'%');
        g.el.style.setProperty('--ck-cut-progress',String(Math.min(1,(motion+g.part)/target)));
        if(Date.now()-(g.lastSound||0)>800){sound(['chop','peel'].includes(g.kind)?'chop':'knead');g.lastSound=Date.now()}
      }
      g.complete=g.complete||(motion+g.part)>target;
      g.el.style.setProperty('--ck-spread',String(1+Math.min(.2,g.distance/350)));
      updateMeter(g,(motion+g.part)/target);
    }
    return true;
  }
  function addProduct(n){
    if(served||pending||mix!==0||!Number.isInteger(n)||n<0||n>=r.items.length||added.has(n))return false;
    const product=r.items[n][2];
    if(['ingredient_eggs','ingredient_cream','ingredient_milk','ingredient_honey','ingredient_water'].includes(product)){
      pending={n,cracked:false};sound('tap');render('Теперь подготовь продукт.');return true;
    }
    added.add(n);sound('ingredient');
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
    else if(moved&&!cancel){const live=mount.querySelector('.ckLive');if(live)live.textContent='Поднеси продукт к выделенному месту ✧';}
  }
  mount.addEventListener('pointerdown',e=>{
    if(drag||gesture||e.isPrimary===false||e.button>0)return;
    suppressClick=false;
    const pendingZone=e.target.closest('.ckPendingZone');
    const zone=pendingZone||e.target.closest('button[data-action-zone]');
    if(zone&&!zone.disabled&&!served&&(pendingZone&&pending||added.size===r.items.length&&mix<total()&&!cooking().wait)){
      const bounds=zone.getBoundingClientRect(),cx=bounds.left+bounds.width/2,cy=bounds.top+bounds.height*.40;
      gesture={id:e.pointerId,el:zone,recipe:r.id,mix,kind:pendingZone?(r.items[pending.n][2]==='ingredient_eggs'?'egg':'liquid'):cooking().kind,start:Date.now(),x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,cx,cy,lastAngle:Math.atan2(e.clientY-cy,e.clientX-cx),turn:0,distance:0,moved:false,complete:false};
      if(['liquid','batter','drizzle','soupServe'].includes(gesture.kind)){zone.style.setProperty('--ck-tilt','58deg');zone.style.setProperty('--ck-stream','1');}
      try{zone.setPointerCapture(e.pointerId)}catch(_){}
      return;
    }
    const b=e.target.closest('button[data-add]');
    if(!b||b.disabled||!mount.contains(b)||served||pending||mix!==0)return;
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
    if(d.category&&categories.some(x=>x[0]===d.category)){
      if(category!==d.category){category=d.category;const next=recipes.find(x=>x.cat===category);if(next)reset(next);sound('tap');render();}
    }else if(d.orderShelf!==undefined){customerShelfOpen=!customerShelfOpen;render();
    }else if(d.customer&&customers[d.customer]){
      assignOrder(d.customer);
    }else if(d.order!==undefined){
      assignOrder(Object.keys(customers)[orderCursor%Object.keys(customers).length]);
    }else if(d.orderGo!==undefined){
      const next=order&&order!=='done'&&recipes.find(x=>x.id===order.id);if(next&&next!==r){reset(next);sound('tap');render('Приготовим заказ!')}
    }else if(d.orderClear!==undefined){order=null;customerShelfOpen=true;render();}
    else if(d.unlocked&&unlocked.has(d.unlocked)){
      tableDish=d.unlocked;sound('tap');render('Блюдо поставлено на стол ✧');
    }else if(d.recipe){
      const next=recipes.find(x=>x.id===d.recipe);
      if(next&&next!==r){reset(next);sound('tap');render('Новое блюдо!')}
    }else if(d.reset!==undefined){
      reset();sound('tap');render('Миска снова чистая.');
    }else if(d.add!==undefined&&!served&&mix===0){
      addProduct(Number(d.add));
    }else if(d.productZone!==undefined){
      advanceProduct();
    }else if(d.decoration&&cooking()?.kind==='pipe'&&['cream','jam'].includes(d.decoration)){
      decoration=d.decoration;render('Можно украсить по-своему.');
    }else if(d.mix!==undefined||d.actionZone!==undefined){
      doCook();
    }else if(d.plate&&mix===total()&&!served&&d.plate in plateStyles){
      dishStyle=d.plate;sound('tap');render('Тарелочка выбрана.');
    }else if(d.serve!==undefined&&mix===total()&&!served){
      const i=Number(d.serve),gifts=guestList();
      if(!Number.isInteger(i)||i<0||i>=gifts.length)return;
      served=true;if(order&&order!=='done'&&order.id===r.id&&(gifts[i].id===order.customer||gifts[i].id==='all'))order='done';award('kitchen-'+r.id,'Угощение: '+r.name);sound('serve');render('Угощение подано! ✿');
    }
  });
  render();
};
})();
