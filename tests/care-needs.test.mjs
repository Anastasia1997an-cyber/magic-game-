import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const p=fs.readFileSync(new URL('../public/game.html',import.meta.url),'utf8');
const start=p.indexOf("const KEY='cloudCastle.careNeeds.v1';");
const stop=p.indexOf('/* Face anchors',start);
const src=p.slice(start,stop);
function game(initial){
 const mem=new Map(initial?[['cloudCastle.careNeeds.v1',initial]]:[]);
 const env={document:{hidden:false},visiting:()=>false,localStorage:{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)},update:()=>{},girl:null};
 vm.createContext(env);
 vm.runInContext(src+'\n globalThis.t={care,rank,ensure,completeRequest,save,data,memKey:KEY};',env);
 return { ...env.t, mem };
}
test('Hungry pet retains the same request while child cuddles it',()=>{
 const g=game();const p=g.ensure('cat');g.data.clock=400;assert.equal(g.rank('cat',{},'living',false),'food');g.data.requests.cat='food';
 g.care('cat','hug');assert.equal(g.rank('cat',{},'living',false),'food');assert.equal(p.hug,400);
 g.care('cat','food');assert.equal(g.data.requests.cat,undefined);assert.equal(g.rank('cat',{},'living',false),null);
 g.data.clock=429;assert.notEqual(g.rank('cat',{},'living',false),'food');
});
test('A visible hug request never changes underneath the child as time passes',()=>{
 const g=game();g.ensure('dog');g.data.clock=200;g.data.requests.dog='hug';
 g.data.clock=600;assert.equal(g.rank('dog',{},'living',false),'hug');
 g.care('dog','food');assert.equal(g.rank('dog',{},'living',false),'hug');
 g.care('dog','hug');assert.equal(g.rank('dog',{},'living',false),null);
});
test('Each pet is independent and pending/cooldown survive reload',()=>{
 const g=game();g.ensure('cat');g.ensure('pony');g.data.clock=300;g.data.requests.cat='hug';g.data.requests.pony='food';
 g.care('cat','hug');g.save();
 const h=game(g.mem.get(g.memKey));assert.equal(h.rank('cat',{},'living',false),null);assert.equal(h.rank('pony',{},'living',false),'food');
});
test('Walk is satisfied on reaching yard; bellyache suppresses ordinary hunger',()=>{
 const g=game();g.ensure('fox');g.data.clock=450;g.data.requests.fox='yard';assert.equal(g.rank('fox',{},'courtyard',false),null);assert.equal(g.ensure('fox').yard,450);
 g.data.requests.fox='food';assert.equal(g.rank('fox',{tummySad:true},'living',false),null);
});
