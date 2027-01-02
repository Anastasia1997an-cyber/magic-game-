/* Original castle art, 4 levels, one-time local rewards. */
(() => {
 'use strict';
 const LEVELS = [
  {
    "id": "living",
    "title": "Волшебная гостиная",
    "desc": "После чаепития кто-то пошалил…",
    "spots": [
      {
        "id": "flowers",
        "label": "Ваза с цветами",
        "hint": "Что стоит на столике?",
        "rect": [
          0.4159,
          0.4924,
          0.5545,
          0.6652
        ]
      },
      {
        "id": "drink",
        "label": "Стакан",
        "hint": "Посмотри на край стола.",
        "rect": [
          0.5898,
          0.5076,
          0.6795,
          0.653
        ]
      },
      {
        "id": "clock",
        "label": "Часы",
        "hint": "Время не стоит на месте!",
        "rect": [
          0.8045,
          0.1606,
          0.9193,
          0.3515
        ]
      },
      {
        "id": "pillow",
        "label": "Подушка",
        "hint": "Что лежит на диване?",
        "rect": [
          0.2659,
          0.5439,
          0.3932,
          0.7091
        ]
      },
      {
        "id": "basket",
        "label": "Корзинка",
        "hint": "Рядом с креслом кто-то оставил вещь.",
        "rect": [
          0.825,
          0.7106,
          0.9682,
          0.9045
        ]
      }
    ]
  },
  {
    "id": "bedroom",
    "title": "Сонная комната",
    "desc": "Перед сном игрушки поменялись местами.",
    "spots": [
      {
        "id": "lamp",
        "label": "Фонарик",
        "hint": "Посмотри на прикроватный столик.",
        "rect": [
          0.1136,
          0.4136,
          0.2114,
          0.6197
        ]
      },
      {
        "id": "bed",
        "label": "Лежанка",
        "hint": "В чьём домике изменился цвет?",
        "rect": [
          0.708,
          0.7288,
          0.9216,
          0.9182
        ]
      },
      {
        "id": "teddy",
        "label": "Игрушка на кровати",
        "hint": "Кто ждёт сказку?",
        "rect": [
          0.4352,
          0.5288,
          0.5625,
          0.7015
        ]
      },
      {
        "id": "mobile",
        "label": "Подвесные звёздочки",
        "hint": "Посмотри над креслом.",
        "rect": [
          0.7818,
          0.1561,
          0.9352,
          0.397
        ]
      },
      {
        "id": "chest",
        "label": "Сундучок",
        "hint": "Что лежит около кровати?",
        "rect": [
          0.0739,
          0.7439,
          0.2409,
          0.9439
        ]
      }
    ]
  },
  {
    "id": "kitchen",
    "title": "Королевская кухня",
    "desc": "На столике готовится необычный праздник.",
    "spots": [
      {
        "id": "fruit",
        "label": "Фрукты или овощи",
        "hint": "В левом углу стола лежит тарелка.",
        "rect": [
          0.2307,
          0.5636,
          0.3716,
          0.7318
        ]
      },
      {
        "id": "drink",
        "label": "Напиток",
        "hint": "Какого цвета напиток?",
        "rect": [
          0.4148,
          0.4712,
          0.517,
          0.6379
        ]
      },
      {
        "id": "cake",
        "label": "Десерт",
        "hint": "Что приготовили сладкого?",
        "rect": [
          0.5511,
          0.4864,
          0.717,
          0.7045
        ]
      },
      {
        "id": "apple",
        "label": "Яблочко",
        "hint": "Что лежит отдельно на столе?",
        "rect": [
          0.3625,
          0.5833,
          0.4523,
          0.703
        ]
      },
      {
        "id": "cookie",
        "label": "Печенье на стуле",
        "hint": "В кресле лежит вкусный сюрприз.",
        "rect": [
          0.8,
          0.5985,
          0.917,
          0.7545
        ]
      }
    ]
  },
  {
    "id": "playroom",
    "title": "Комната игрушек",
    "desc": "Игрушки устроили маленькую путаницу!",
    "spots": [
      {
        "id": "chest",
        "label": "Сундучок",
        "hint": "Что стоит рядом с горкой?",
        "rect": [
          0.033,
          0.6773,
          0.2261,
          0.9015
        ]
      },
      {
        "id": "toy",
        "label": "Мягкая игрушка",
        "hint": "На краю дивана кто-то сидит.",
        "rect": [
          0.7057,
          0.4894,
          0.8352,
          0.6742
        ]
      },
      {
        "id": "ball",
        "label": "Мяч",
        "hint": "Какого цвета мячик?",
        "rect": [
          0.3443,
          0.6455,
          0.4966,
          0.8424
        ]
      },
      {
        "id": "drum",
        "label": "Барабан",
        "hint": "На коврике стало тише.",
        "rect": [
          0.508,
          0.7621,
          0.6636,
          0.9591
        ]
      },
      {
        "id": "nest",
        "label": "Подушка",
        "hint": "Что стоит около дивана?",
        "rect": [
          0.7841,
          0.7061,
          0.9705,
          0.9
        ]
      }
    ]
  }
];
 const REWARD = 5, STORE = 'differenceGameClaimed.v1';
 let state = null, pending = Promise.resolve();
 function claimed(){
   try { const v=json(STORE,{}); return v && typeof v==='object' && !Array.isArray(v)?v:{}; } catch {return {};}
 }
 function once(level){
   const work = async () => {
     const records=claimed();
     if(records[level]===true) return 'already';
     records[level]=true;
     if(!putJSON(STORE,records)) return 'unavailable';
     try { await changeCoins(REWARD); return 'credited'; }
     catch { delete records[level];putJSON(STORE,records);return 'unavailable';}
   };
   const submit = () => navigator.locks?.request
       ? navigator.locks.request('castle-difference-r103-reward-v1',work)
       : work();
   const job=pending.then(submit,submit);
   pending=job.catch(()=>{});
   return job;
 }
 function element(tag,klass,text){
   const node=document.createElement(tag); if(klass)node.className=klass;
   if(text!==undefined) node.textContent=text; return node;
 }
 function button(label,klass,fn){
   const b=element('button',klass,label);b.type='button';b.addEventListener('click',fn);return b;
 }
 function mount(title){
   if(document.body.hasAttribute('data-visiting'))return null;
   openPanel('castle-difference',title);
   panel.classList.add('castleDiffPanelR103');
   const oldClose=onPanelClose;
   onPanelClose=()=>{state=null;panel.classList.remove('castleDiffPanelR103');oldClose?.();};
   const root=element('section','castleDiffR103');panel.append(root);return root;
 }
 function catalog(){
   const root=mount('Найди отличия'); if(!root)return;
   root.append(element('p','castleDiffIntro','В каждой комнате спрятано пять изменений. Нажимай на любое из двух изображений!'));
   const grid=element('div','castleDiffCatalog');
   for(const level of LEVELS){
     const card=button('', 'castleDiffCard', ()=>play(level));
     const pic=element('img');pic.src='./assets/difference-r103/'+level.id+'-a.webp';pic.alt='';pic.loading='eager';
     card.append(pic,element('strong','',level.title),element('small','',claimed()[level.id]===true?'Пройдено • можно повторить':'5 отличий • 5 монет'));
     grid.append(card);
   }
   root.append(grid,button('← Все мини-игры','castleDiffBack',()=>moduleMenu('games')));
 }
 function locate(level,x,y){
   const matched=level.spots.filter(s=>x>=s.rect[0]&&x<=s.rect[2]&&y>=s.rect[1]&&y<=s.rect[3]);
   return matched.sort((a,b)=>{const d=s=>Math.hypot(x-(s.rect[0]+s.rect[2])/2,y-(s.rect[1]+s.rect[3])/2);return d(a)-d(b);})[0];
 }
 function mark(board,spot){
   const [x,y,xx,yy]=spot.rect,ring=element('span','castleDiffRing','✓');
   ring.style.left=(x+xx)/2*100+'%';ring.style.top=(y+yy)/2*100+'%';
   ring.style.width=(xx-x)*100+'%';ring.style.height=(yy-y)*100+'%';
   ring.dataset.spot=spot.id; ring.setAttribute('aria-hidden','true');board.append(ring);
 }
 function play(level){
   const root=mount('Найди отличия');if(!root)return;
   const active={level,found:new Set(),root,boards:[],finished:false};state=active;
   const bar=element('div','castleDiffBar');
   const title=element('div','castleDiffTitle');title.append(element('strong','',level.title),element('small','',level.desc));
   const score=element('div','castleDiffCount');score.setAttribute('aria-live','polite');score.textContent='0 / 5';
   bar.append(button('←','castleDiffBack castleDiffArrow',catalog),title,score);root.append(bar);
   root.append(element('p','castleDiffInstructions','Нажми на отличие на любой картинке.'));
   const pair=element('div','castleDiffPair');root.append(pair);
   const message=element('div','castleDiffMessage','Рассмотри комнату внимательно.'); message.setAttribute('aria-live','polite');
   for (const [v,label] of [['a','Первая картинка'],['b','Вторая картинка']]){
     const column=element('div','castleDiffColumn'),caption=element('div','castleDiffCaption',label);
     const board=element('div','castleDiffBoard');board.setAttribute('aria-label',label);
     const picture=element('img');picture.alt=label+' — '+level.title;picture.src='./assets/difference-r103/'+level.id+'-'+v+'.webp';picture.draggable=false;
     picture.addEventListener('error',()=>{message.textContent='Картинка не загрузилась. Вернись к комнатам и попробуй снова.';});
     board.append(picture);
     board.addEventListener('click',e=>{
       if(state!==active||active.finished)return;
       const r=board.getBoundingClientRect();const spot=locate(level,(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height);
       if(spot)found(spot);else message.textContent='Пока ничего. Смотри внимательнее!';
     });
     for(const [i,s] of level.spots.entries()){
       const target=button('','castleDiffKeyboardTarget',e=>{ e.stopPropagation(); if(e.detail===0)found(s); });
       const [x,y,xx,yy]=s.rect; target.style.left=x*100+'%';target.style.top=y*100+'%';target.style.width=(xx-x)*100+'%';target.style.height=(yy-y)*100+'%';
       target.setAttribute('aria-label','Проверить участок '+(i+1));board.append(target);
     }
     column.append(caption,board);pair.append(column);active.boards.push(board);
   }
   const controls=element('div','castleDiffControls');
   const tip=button('Подсказка','castleDiffHint',()=>{const s=level.spots.find(s=>!active.found.has(s.id));if(s)message.textContent=s.hint;});
   controls.append(message,tip);root.append(controls);
   const dotbar=element('div','castleDiffDots');
   for(let i=0;i<5;i++)dotbar.append(element('span','','✦'));
   root.append(dotbar);
   function found(spot){
     if(state!==active||active.finished)return;
     if(active.found.has(spot.id)){message.textContent='Это отличие уже найдено!';return;}
     active.found.add(spot.id);
     for(const board of active.boards)mark(board,spot);
     dotbar.children[active.found.size-1].classList.add('is-found');
     score.textContent=active.found.size+' / 5';message.textContent='Нашли! '+spot.label;
     if(active.found.size===level.spots.length){active.finished=true;tip.disabled=true;finish(active);}
   }
 }
 async function finish(active){
   const {root,level}=active;
   const victory=element('div','castleDiffVictory');
   victory.append(element('div','castleDiffCelebration','✦ ✧ ✦'),element('strong','','Все пять найдены!'));
   const status=element('p','','Сохраняем результат…');status.setAttribute('aria-live','polite');victory.append(status); root.append(victory);
   const credited=await once(level.id).catch(()=> 'unavailable');
   status.textContent=credited==='credited'?'В награду: +5 монет!':credited==='already'?'Награда за эту комнату уже получена.':'Не удалось сохранить награду на этом устройстве.';
   if(state!==active)return;
   const buttons=element('div','castleDiffVictoryButtons');
   const next=LEVELS[LEVELS.indexOf(level)+1];
   buttons.append(button(next?'Следующая комната':'Все комнаты','castleDiffPrimary',()=>next?play(next):catalog()),button('Ещё раз','castleDiffBack',()=>play(level)));
   victory.append(buttons);victory.scrollIntoView({block:'nearest',behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 function append(menu){
   if(!menu||menu.querySelector('[data-difference-r103]')||document.body.hasAttribute('data-visiting'))return;
   const btn=button('🔎 Найди отличия','castleMiniPick',catalog);
   btn.dataset.differenceR103='1';menu.append(btn);
 }
 if(typeof castleMiniMenu==='function'){
   const original=castleMiniMenu;
   castleMiniMenu=function(...args){original.apply(this,args);append(panel.querySelector('.castleMiniMenu'));};
 }
 window.CastleDifferenceR103=Object.freeze({append,catalog});
})();
