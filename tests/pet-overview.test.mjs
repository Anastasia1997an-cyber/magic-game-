import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const p=fs.readFileSync(new URL('../public/game.html',import.meta.url),'utf8');
const start=p.indexOf("const KEY='cloudCastle.careNeeds.v1';");
const stop=p.indexOf('/* Face anchors',start);
const a=p.indexOf('function fullPetStatus('),b=p.indexOf('function showOverviewDetail(',a);
assert.ok(start>0&&stop>start&&b>a);
const src=p.slice(start,stop)+p.slice(a,b);
function game(){
 const mem=new Map();
 const env={document:{hidden:false},visiting:()=>false,localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)},update:()=>{},girl:null,actors:new Map()};
 vm.createContext(env);
 vm.runInContext(src+'\n globalThis.t={care,rank,ensure,completeRequest,save,data,fullPetStatus};',env);return {...env.t,actors:env.actors};
}
const bed={pets:{},yard:[]};
test('Remote pet in another room reports actual stable request; hunger not cleared by cuddle',()=>{
 const g=game();const pet={id:'dog',room:'living'};
 g.ensure('dog');g.data.clock=400;
 assert.equal(g.fullPetStatus(pet,bed,null,true).kind,'food');
 g.care('dog','hug');assert.equal(g.fullPetStatus(pet,bed,null,false).kind,'food');
 g.care('dog','food');assert.equal(g.fullPetStatus(pet,bed,null,false).kind,'ok');
});
test('Placed sleep and belly-up sleep override previously pending need',()=>{
 const g=game();g.ensure('horse');g.data.clock=400;g.data.requests.horse='food';
 const p={id:'horse',room:'kitchen'};
 assert.equal(g.fullPetStatus({...p,bellySleep:true},bed,null,true).kind,'sleeping');
 const placed=g.fullPetStatus(p,{pets:{1:'horse'},yard:[]},null,true);
 assert.equal(placed.kind,'sleeping');assert.equal(placed.location,'bedroom');
});
test('Remote pet already outdoors does not request walks, stomach ache has its own indicator',()=>{
 const g=game();g.ensure('pony');g.data.clock=400;g.data.requests.pony='yard';
 const p={id:'pony',room:'courtyard'};
 assert.equal(g.fullPetStatus(p,bed,null,true).kind,'ok');
 assert.equal(g.fullPetStatus({...p,tummySad:true},bed,null,false).kind,'tummy');
});
