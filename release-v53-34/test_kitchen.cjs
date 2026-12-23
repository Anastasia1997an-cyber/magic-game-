const fs=require('fs'),vm=require('vm'),assert=require('assert');let mounted,click,listeners={};let timers=new Map(),seq=0;
const setTimeout=(fn,ms)=>{timers.set(++seq,{fn,ms});return seq},clearTimeout=id=>timers.delete(id);
function tick(){for(const [id,t] of [...timers]){timers.delete(id);t.fn()}}
function element(){return {className:'',innerHTML:'',style:{setProperty(){},removeProperty(){}},textContent:'',classList:{add(){},remove(){},toggle(){}},setAttribute(){},remove(){},querySelector(){return null}}}
const bowl=element();bowl.getBoundingClientRect=()=>({left:90,right:210,top:60,bottom:120});
const document={createElement(type){const el=element();if(type==='section'){Object.assign(el,{addEventListener(ev,cb){listeners[ev]=cb;if(ev==='click')click=cb},contains(el){return true},querySelector(q){return q==='.ckBowl'?bowl:element()},appendChild(){}})}return el}};
let data={};const window={localStorage:{getItem:k=>data[k]??null,setItem:(k,v)=>data[k]=v}};const key='cloudCastle.cultureLab.unlockedFood.v1';const root={replaceChildren(x){if(mounted)mounted.isConnected=false;mounted=x;mounted.isConnected=true}};
const awards=[],sounds=[],assets={};['sakha','russian','tatar','buryat','uzbek'].forEach(id=>assets['food_'+id]='dish-'+id);assets.royal_workstation='royal-workstation';assets.kitchen_room='kitchen';assets.kitchen_modern_room='modern';assets.outfit_chef='chef';['mira','friend1','friend2','nanny','cat','dog','rabbit','horse','sheep','pony'].forEach(x=>assets['customer_'+x]='customer-'+x);['cream','berries','flour','milk','eggs','friedDough','honey','dough','meat','wheat','paste','bowl'].forEach(id=>assets['ingredient_'+id]='ingredient-'+id);['sakhaWhite','kokoshnik','tatar','buryat','uzbekIkat'].forEach(id=>assets['outfit_'+id]='outfit-'+id);['stove','piping','jam','ladle','egg_open','egg_cracked','egg_whole','pan','whisk','board','spatula','knife','oven','pot','fridge','rollingpin'].forEach(id=>assets['kitchen_'+id]='asset-'+id);
vm.runInNewContext(fs.readFileSync(__dirname+'/kitchen.js','utf8'),{window,document,Set,Array,Object,Number,String,setTimeout,clearTimeout});
const mount=()=>window.Rooms.kitchen({root,assets,award:(...a)=>awards.push(a),beep:k=>sounds.push(k),escape:s=>String(s)});mount();
const tap=(dataset,disabled=false)=>{const b={dataset,disabled};click({target:{closest:s=>b},detail:0,preventDefault(){}})};
const html=()=>mounted.innerHTML;
function add(n){tap({add:String(n)});for(let z=0;z<3&&html().includes('data-product-zone');z++){tap({productZone:''});tick()}}
function finishTap(){for(let i=0;i<20&&!html().includes('data-serve=');i++){if(html().includes('data-mix'))tap({mix:''});else {assert(timers.size>0);tick()}}assert(html().includes('data-serve='))}
assert(html().includes('outfit-sakhaWhite'));assert(html().includes('ingredient-cream'));tap({add:'0'});assert(html().includes('Подними графин и налей'));assert(!sounds.includes('pour'));tap({productZone:''});assert(sounds.includes('pour'));tick();assert(html().includes('Продукты: 1 из 2'));tap({add:'1'});assert(html().includes('ckGame-whisk'));
finishTap();assert(JSON.parse(data[key]).includes('sakha'));tap({serve:'1'});
for(const [id,num] of [['russian',3],['tatar',2],['buryat',2],['uzbek',2]]){tap({recipe:id});tap({mix:''});assert(html().includes('Добавь продукты'));for(let i=0;i<num;i++)add(i);finishTap();assert(JSON.parse(data[key]).includes(id));tap({plate:'rose'});tap({serve:'2'});assert(html().includes('Спасибо за угощение'));tap({reset:''});}
assert.equal(JSON.parse(data[key]).length,5);mount();tap({unlocked:'uzbek'});assert(html().includes('data-table-dish="uzbek"'));data[key]='["sakha","sakha",123,"other"]';mount();assert.equal(html().match(/data-unlocked="sakha"/g).length,1);assert(!html().includes('data-unlocked="other"'));
for(const val of ['null','{}','{']){data[key]=val;mount();assert(html().includes('Здесь появятся блюда'))}
console.log('PASS every dish, wait gating, persistence, invalid storage');
function pButton(n){const b=element();Object.assign(b,{disabled:false,dataset:{add:String(n)},closest:q=>q==='button[data-action-zone]'||q==='.ckPendingZone'?null:b,setPointerCapture(){},hasPointerCapture(){return true},releasePointerCapture(){}});return b}
function pEvent(b,x,y,id=1){return{target:b,clientX:x,clientY:y,pointerId:id,isPrimary:true,button:0,cancelable:true,preventDefault(){}}}
function drag(n,point,cancel=false){const b=pButton(n);listeners.pointerdown(pEvent(b,275,250));listeners.pointermove(pEvent(b,...point));listeners[cancel?'pointercancel':'pointerup'](pEvent(b,...point));return b}
const clickEvent=b=>click({target:b,detail:1,preventDefault(){}});
data[key]='[]';mount();tap({recipe:'russian'});const eggSounds=sounds.filter(x=>x==='egg').length;
let b=drag(2,[150,90]);clickEvent(b);assert(html().includes('Постучи по яйцу'));assert(html().includes('asset-egg_whole'));assert.equal(sounds.filter(x=>x==='egg').length,eggSounds);tap({productZone:''});assert(html().includes('asset-egg_cracked'));assert.equal(sounds.filter(x=>x==='egg').length,eggSounds+1);tap({productZone:''});assert(html().includes('asset-egg_open'));tick();assert(html().includes('Продукты: 1 из 3'));
b=drag(0,[300,330]);clickEvent(b);assert(html().includes('Продукты: 1 из 3'));b=drag(0,[150,90],true);clickEvent(b);assert(html().includes('Продукты: 1 из 3'));
drag(0,[150,90]);add(1);assert(html().includes('ckGame-stir'));
function actionButton(){const b=element();Object.assign(b,{disabled:false,dataset:{actionZone:''},closest:q=>q==='button[data-add]'||q==='.ckPendingZone'?null:b,setPointerCapture(){},hasPointerCapture(){return true},releasePointerCapture(){},getBoundingClientRect:()=>({left:100,right:300,top:50,bottom:250,width:200,height:200})});return b}
function gesture(points,cancel=false){const b=actionButton();listeners.pointerdown(pEvent(b,...points[0]));for(const q of points.slice(1))listeners.pointermove(pEvent(b,...q));listeners[cancel?'pointercancel':'pointerup'](pEvent(b,...points.at(-1)));clickEvent(b)}
function circles(times){return Array.from({length:times*16+1},(_,i)=>[200+45*Math.cos(i*Math.PI/8),130+45*Math.sin(i*Math.PI/8)])}
gesture(circles(1));assert(html().includes('ckGame-stir'));gesture(circles(2),true);assert(html().includes('ckGame-stir'));gesture(circles(1));assert(html().includes('ckGame-stove'));gesture([[150,150],[320,150]]);assert(html().includes('ckGame-batter'));gesture([[150,150],[200,100]]);assert(html().includes('ckGame-spread'));gesture(circles(2));assert(html().includes('ckGame-heat1'));tap({mix:''});assert(html().includes('ckGame-heat1'));tick();assert(html().includes('ckGame-flip'));gesture([[200,190],[200,140],[200,90]]);assert(html().includes('ckGame-heat2'));tick();assert(html().includes('ckGame-pipe'));tap({decoration:'jam'});assert(html().includes('asset-jam'));gesture([[130,130],[170,145],[210,130],[260,155],[280,180]]);assert(html().includes('data-serve='));assert(JSON.parse(data[key]).includes('russian'));assert(html().includes('class="ckFinalMarks jam"'));
assert(sounds.includes('fry')&&sounds.includes('flip')&&sounds.includes('cream')&&sounds.includes('steam')&&sounds.includes('knead'));
mount();tap({customer:'friend1'});tap({orderGo:''});for(let i=0;i<2;i++)add(i);finishTap();tap({serve:'1'});assert(html().includes('Спасибо за заказ'));
console.log('PASS egg cracking/opening sequence, liquid gating, 2-circle accumulation, cancel, pan placement, timed cooking, flip, cream, audio, order');

const ordinary=[['sweets','cupcake',6],['sweets','cookies',5],['sweets','icecream',4],['sweets','cake',7],['soups','vegetableSoup',4],['soups','noodleSoup',4],['salads','veggieSalad',3],['salads','fruitSalad',3],['mains','pasta',5],['mains','mashCutlet',4],['mains','omelet',3],['mains','pizza',4],['pets','petFish',1],['pets','petMeat',1],['pets','petGreens',2],['pets','petHay',2]];
data[key]='[]';mount();
for(const [cat,id,num] of ordinary){
  tap({category:cat});tap({recipe:id});assert(html().includes('src="royal-workstation"'));assert(html().includes('src="chef"'));assert(html().includes('data-recipe="'+id+'"'));
  for(let i=0;i<num;i++)add(i);
  finishTap();assert(JSON.parse(data[key]).includes(id));
  if(cat==='pets'){assert(!html().includes('class="ckGuestArt" src="customer-mira"'));assert(html().includes('Выбери питомца'))}
  tap({serve:'0'});assert(html().includes('Спасибо за угощение'));tap({reset:''});
}
assert.equal(JSON.parse(data[key]).length,16);
for(const [customer,id,other] of [['cat','petFish','petMeat'],['dog','petMeat','petFish'],['rabbit','petGreens','petHay'],['horse','petHay','petFish'],['pony','petHay','petFish']]){
 mount();tap({customer});tap({orderGo:''});assert(html().includes('data-recipe="'+id+'" aria-pressed="true"'));for(let i=0;i<(['petGreens','petHay'].includes(id)?2:1);i++)add(i);finishTap();assert(html().includes('customer-'+customer));tap({serve:customer==='pony'?'1':'0'});assert(html().includes('Спасибо за заказ'));
}
mount();tap({customer:'nanny'});tap({orderClear:''});assert(html().includes('Свободная готовка или заказ'));
console.log('PASS 16 new dishes, category shelves, modern chef assets, pet/friend customer constraints and all recipe IDs persisted')
function beginOrdinary(cat,id,n){mount();tap({category:cat});tap({recipe:id});for(let i=0;i<n;i++)add(i)}
const longStroke=[[140,100],[180,170],[145,100],[210,160]];
beginOrdinary('soups','vegetableSoup',4);
assert(html().includes('ckGame-peel'));gesture(longStroke);assert(html().includes('ckGame-chop'));gesture(longStroke);assert(html().includes('ckGame-potFill'));gesture([[140,130],[310,160]]);assert(html().includes('ckGame-stir'));gesture(circles(2));assert(html().includes('ckGame-boil'));tick();assert(html().includes('ckGame-soupServe'));gesture([[150,130],[210,160]]);assert(html().includes('data-serve='));
beginOrdinary('sweets','cookies',5);assert(html().includes('ckGame-knead'));gesture(longStroke);assert(html().includes('ckGame-roll'));gesture(longStroke);assert(html().includes('ckGame-cookieCut'));for(let i=0;i<3;i++)gesture([[150,130],[210,160]]);assert(html().includes('ckGame-oven'));gesture([[140,150],[310,150]]);assert(html().includes('ckGame-baking'));tap({mix:''});assert(html().includes('ckGame-baking'));tick();assert(html().includes('ckGame-topping'));
beginOrdinary('sweets','icecream',4);gesture(circles(2));assert(html().includes('ckGame-fridge'));gesture([[140,150],[310,150]]);assert(html().includes('ckGame-chilling'));tick();assert(html().includes('ckGame-scoop'));
mount();assert(!html().includes('data-customer="cat"'));tap({orderShelf:''});assert(html().includes('data-customer="cat"'));tap({customer:'cat'});assert(html().includes('Пушинка · Рыбка'));tap({orderClear:''});assert(html().includes('data-customer="cat"'));
console.log('PASS new real cut/peel/roll gestures, oven and fridge transfer and cooking stages, customer shelf open/close')

const royals=[['royal_goose',5],['royal_steak',4],['royal_salmon',4],['royal_pumpkin',5],['royal_berrycake',6],['royal_croissant',6],['royal_punch',6]];
for(const id of [...royals.map(x=>x[0]),'sakha','russian','tatar','buryat','uzbek'])for(let i=0;i<4;i++)assets[id+'_'+i]=id+'-stage-'+i;
data[key]='[]';mount();tap({menu:''});assert(html().includes('aria-expanded="true"'));tap({category:'royal'});
for(const [id,n] of royals){
 tap({recipe:id});assert(html().includes('src="'+id+'-stage-0"'));assert(html().includes('ckSlot-board'));assert(html().includes('src="royal-workstation"'));assert(!html().includes('src="modern"'));for(let i=0;i<n;i++)add(i);
 assert(html().includes('src="'+id+'-stage-1"'));let seen2=false;
 for(let i=0;i<25&&!html().includes('data-serve=');i++){if(html().includes('src="'+id+'-stage-2"'))seen2=true;if(html().includes('data-mix'))tap({mix:''});else{assert(timers.size>0);tick()}}
 assert(seen2);assert(html().includes('src="'+id+'-stage-3"'));assert(html().includes('ckSlot-serve'));assert(JSON.parse(data[key]).includes(id));tap({serve:'1'});
}
assert.equal(JSON.parse(data[key]).length,7);mount();tap({unlocked:'royal_goose'});assert(html().includes('data-table-dish="royal_goose"'));assert(html().includes('royal_goose-stage-3'));
console.log('PASS seven royal dishes, all four asset stages, stage slots, preservation, compact menu')
beginOrdinary('royal','royal_punch',6);assert(html().includes('ckSlot-board ckGame-chop'));assert(html().includes('src="asset-knife"'));for(let i=0;i<20&&!html().includes('data-serve=');i++){assert(!html().includes('ckSlot-right ckGame-'));if(html().includes('data-mix'))tap({mix:''});else tick()}
beginOrdinary('royal','royal_croissant',6);for(let i=0;i<15&&!html().includes('ckSlot-right ckGame-baking');i++)tap({mix:''});assert(html().includes('ckSlot-right ckGame-baking'));assert(html().includes('royal_croissant-stage-2'));
assets.ingredient_caviar='asset-caviar';assets.ingredient_lemon='asset-lemon';beginOrdinary('royal','royal_salmon',4);for(let i=0;i<15&&!html().includes('ckSlot-board ckGame-topping');i++){if(html().includes('data-mix'))tap({mix:''});else tick()}assert(html().includes('ckSpriteGarnish'));tap({mix:''});assert(html().includes('Красная икра'));
console.log('PASS stage-tool markup, punch always board, baking on right, salmon garnish selection')

// A real pour requires holding the pitcher over the bowl and enough timed flow.
assets.kitchen_royal_pitcher='royal-pitcher';assets.kitchen_royal_bowl='royal-bowl';assets.kitchen_royal_whisk='royal-whisk';assets.kitchen_royal_spoon='royal-spoon';assets.kitchen_royal_ladle='royal-ladle';assets.kitchen_royal_spatula='royal-spatula';
mount();tap({add:'0'});assert(html().includes('royal-pitcher')&&html().includes('royal-bowl'));
function pitchTarget(grab=true){const z=element();Object.assign(z,{disabled:false,dataset:{productZone:''},setPointerCapture(){},hasPointerCapture(){return true},releasePointerCapture(){},getBoundingClientRect:()=>({left:100,right:300,top:50,bottom:250,width:200,height:200})});const t={closest(q){if(q==='.ckPendingZone')return z;if(q==='.ckRoyalPitcher')return grab?z:null;if(q==='button[data-action-zone]')return null;return q==='button'?z:null}};return t}
function pitch(start,move,ticks=0,cancel=false,grab=true){const b=pitchTarget(grab);listeners.pointerdown(pEvent(b,...start));listeners.pointermove(pEvent(b,...move));for(let i=0;i<ticks;i++)tick();listeners[cancel?'pointercancel':'pointerup'](pEvent(b,...move));return b}
const before=sounds.filter(x=>x==='pour').length;
pitch([250,160],[290,170],12);assert(html().includes('ckPourZone'));assert.equal(sounds.filter(x=>x==='pour').length,before); // moving outside does not pour
pitch([250,160],[200,100],12,false,false);assert(html().includes('ckPourZone'));assert.equal(sounds.filter(x=>x==='pour').length,before); // grabbing bowl is not pouring
pitch([250,160],[200,100],3);assert(html().includes('ckPourZone'));assert(html().includes('--ck-fill:0.36'));assert.equal(sounds.filter(x=>x==='pour').length,before+1);
pitch([250,160],[200,100],9);assert(html().includes('Продукты: 1 из 2'));assert.equal(sounds.filter(x=>x==='pour').length,before+2);
tap({add:'1'});assert(html().includes('royal-whisk')); // new utensil preference
mount();tap({add:'0'});tap({productZone:''});assert(html().includes('ckPourZone'));tick();assert(html().includes('Продукты: 1 из 2')); // accessible alternative animates before completing
console.log('PASS pitcher must be grabbed, moved and held above bowl; partial volume persists; sound only on flow; tap alternative; royal tool preference')
