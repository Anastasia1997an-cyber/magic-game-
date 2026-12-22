import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const p=fs.readFileSync(new URL('../public/game.html',import.meta.url),'utf8');
const start=p.indexOf('function overviewMoves('),end=p.indexOf('function refreshOverview(',start);
assert.ok(start>0&&end>start);
function game({kind='food',location='living',here='kitchen',resident=false,seat=true,sleep=false}={}){
 const pet={id:'cat',room:location,position:[20,20],hunger:3};
 const v={kind,location};const rec={yard:1};const store={...pet};
 const kitchen=seat?{0:'cat',1:'dog'}:{1:'dog'};
 const bed={pets:{},yard:[],yardAwake:[]};
 const called=[];
 const e={pets:[pet],overviewState:new Map([['cat',v]]),courtyardResidents:new Set(resident?['cat']:[]),
 rooms:['living','kitchen','courtyard','bathroom'].map(id=>({id})),room:{id:here},actionState:{},
 overviewBusy:false,visiting:()=>false,roomTransition:false,foodDrag:false,careGesture:false,move:null,shade:{hidden:true},
 db:async (storeName,verb,val)=>verb==='get'?{...store}:Object.assign(store,val),
 petIsSleeping:()=>sleep,seatedKitchen:()=>kitchen,putJSON:(k,v)=>called.push([k,{...v}]),
 bedtime:()=>bed,writeBedtime:()=>{},ensure:()=>rec,data:{clock:100},completeRequest:(id,k)=>called.push(['complete',id,k]),
 save:()=>{},closeOverview:()=>{},loadWorld:async()=>{},focusOverviewPet:(id,target)=>called.push(['focus',id,target]),
 stat:()=>{},word:id=>id,tone:()=>{},refreshOverview:()=>{}};
 vm.createContext(e);vm.runInContext(p.slice(start,end)+'\n globalThis.t={overviewMoves,moveOverviewPet};',e);
 return {...e.t,pet,v,store,kitchen,bed,rec,called,here};
}
const actions=g=>JSON.parse(JSON.stringify(g.overviewMoves(g.pet,g.v,g.here)));
test('Call hungry pet directly in kitchen; only this pet moves and hunger remains',async()=>{
 const g=game();assert.ok(actions(g).some(a=>a.key==='here'&&a.target==='kitchen'));
 await g.moveOverviewPet('cat','kitchen','here');assert.equal(g.pet.room,'kitchen');assert.equal(g.pet.hunger,3);assert.equal(g.pet.position,undefined);
 assert.ok(g.called.some(a=>a[0]==='focus'&&a[2]==='kitchen'));
});
test('Send pet from kitchen to yard, release its seat only and satisfy walk',async()=>{
 const g=game({kind:'yard',location:'kitchen'});await g.moveOverviewPet('cat','courtyard','yard');
 assert.equal(g.pet.room,'courtyard');assert.deepEqual(g.kitchen,{1:'dog'});assert.equal(g.rec.yard,100);assert.ok(g.bed.yardAwake.includes('cat'));
 assert.ok(g.called.some(a=>a[0]==='complete'&&a[2]==='yard'));
});
test('Sleep cannot be interrupted by quick actions, yard residents cannot be called into unsuitable rooms',async()=>{
 const g=game({kind:'sleeping',sleep:true});assert.deepEqual(actions(g),[]);
 await g.moveOverviewPet('cat','courtyard','yard');assert.equal(g.pet.room,'living');
 const horse=game({resident:true,location:'courtyard',here:'bathroom'});assert.deepEqual(actions(horse),[{key:'kitchen',target:'kitchen',label:'На кухню'}]);
});
