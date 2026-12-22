import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const p=fs.readFileSync(new URL('../public/sound.html',import.meta.url),'utf8');
const scripts=Array.from(p.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g));
const code=scripts.find(x=>x[1].includes('function makeContinuousBuffer('))[1];
const ctx=vm.createContext({atob:s=>Buffer.from(s,'base64').toString('latin1')});
vm.runInContext(code+'\nthis.t={soundRows,rate,makeBuffer,makeContinuousBuffer,makeTrackBuffer,NEW_EFFECTS};',ctx);
const {soundRows,rate,makeBuffer,makeContinuousBuffer,makeTrackBuffer,NEW_EFFECTS}=ctx.t;
const metrics=a=>{let peak=0,power=0;for(const x of a){if(!Number.isFinite(x))throw Error('Nonfinite PCM');peak=Math.max(peak,Math.abs(x));power+=x*x;}return {peak,rms:Math.sqrt(power/a.length)}};
test('Real replacement recordings retain 73 IDs and 28 new effects',()=>{
 assert.equal(soundRows.length,73);assert.equal(new Set(soundRows.map(x=>x[0])).size,73);assert.equal(Object.keys(NEW_EFFECTS).length,28);
});
test('Continuous sound mode is bounded and repeatable at three tempos, with different timbre',()=>{
 for(const tempo of [72,100,140]) for(const id of ['funGiggle','funToyDuck','bongo','musicBox','beatbox','rain']){
  const a=makeContinuousBuffer(id,2,tempo),m=metrics(a);
  assert.equal(a.length,Math.round(rate*60/tempo*8));assert.ok(m.peak<=.801&&m.peak>.015,id+': '+m.peak);assert.ok(m.rms>.004,id+': '+m.rms);
 }
 const a=makeContinuousBuffer('funGiggle',0,100),b=makeContinuousBuffer('funGiggle',1,100);assert.notDeepEqual(a,b);
});
test('Normal playback is preserved and repeat mode yields a different loop',()=>{
 const orig=makeBuffer('funToyDuck',2,100),normal=makeTrackBuffer('funToyDuck',2,100,null,false),repeat=makeTrackBuffer('funToyDuck',2,100,null,true);
 assert.deepEqual(normal,orig);assert.notDeepEqual(normal,repeat);
});
