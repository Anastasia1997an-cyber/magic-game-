import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const p=fs.readFileSync(new URL('../public/sound.html',import.meta.url),'utf8');
const start=p.indexOf('const PET_MOVES='),end=p.indexOf('let lastVisualTime=',start);
assert.ok(start>0&&end>start);
const env={TAU:Math.PI*2,matchMedia:()=>({matches:false})};
vm.createContext(env);
vm.runInContext(p.slice(start,end)+';globalThis.t={studioMotion,syncMotion,PET_MOVES,motionReduced};',env);
const {studioMotion,syncMotion,PET_MOVES,motionReduced}=env.t;
function card(){
 const set=new Set(),head=new Map(),paw=new Map();
 function n(m){return{setAttribute:(k,v)=>m.set(k,v),removeAttribute:k=>m.delete(k)}}
 return {head,paw,set,querySelector:q=>n(q==='.faceMotion'?head:paw),classList:{toggle:(k,on)=>on?set.add(k):set.delete(k)}};
}
test('Six choreographies have distinct motion signatures and stable bounded coordinates',()=>{
 assert.equal(new Set(PET_MOVES).size,6);
 const signatures=Array.from({length:6},(_,i)=>JSON.stringify([.25,.5,1.3,2.4].map(t=>studioMotion(i,t,1,false))));
 assert.equal(new Set(signatures).size,6);
 for(let i=0;i<6;i++)for(let j=0;j<90;j++){const v=studioMotion(i,j/13,1,j%2===0);assert.ok(Math.abs(v.x)<=8&&Math.abs(v.y)<=17&&Math.abs(v.angle)<=13);assert.ok(v.sx>.91&&v.sy>.91);}
 assert.ok(studioMotion(1,.5,1,false).y<-9);
 assert.ok(studioMotion(0,.5,1,false).angle>5);
});
test('Puppy and dragon can wave while singing, not while striking a drum',()=>{
 assert.equal(studioMotion(2,2.5,1,false).wave,1);
 assert.equal(studioMotion(5,.25,1,false).wave,1);
 assert.equal(studioMotion(2,2.5,1,true).wave,0);
 assert.equal(studioMotion(5,.25,1,true).wave,0);
});
test('Muting/stopping and reduced motion always remove head/paw transforms',()=>{
 const c=card();syncMotion(c,2,2.5,1,false,true);assert.ok(c.head.has('transform'));assert.ok(c.set.has('performing'));
 syncMotion(c,2,2.6,1,false,false);assert.equal(c.head.has('transform'),false);assert.equal(c.paw.has('transform'),false);assert.equal(c.set.has('waving'),false);assert.equal(c.set.has('performing'),false);
 motionReduced.matches=true;syncMotion(c,2,2.5,1,false,true);assert.equal(c.head.has('transform'),false);assert.equal(c.set.has('waving'),false);motionReduced.matches=false;
});
