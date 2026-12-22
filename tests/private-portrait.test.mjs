import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import test from 'node:test';
const p=fs.readFileSync(new URL('../public/game.html',import.meta.url),'utf8');
const x=p.indexOf('function alphaBounds(data,w,h)'),y=p.indexOf('async function fromSheet(',x);
const ctx=vm.createContext({});vm.runInContext(p.slice(x,y)+';globalThis.bounds=alphaBounds;',ctx);
test('Sprite extraction preserves transparent borders and excludes nearly invisible noise',()=>{
 const w=20,h=20,data=new Uint8ClampedArray(w*h*4);
 for(let y=5;y<15;y++)for(let x=6;x<14;x++)data[(y*w+x)*4+3]=255;
 data[3]=3;
 const b=ctx.bounds(data,w,h);
 assert.deepEqual([b.x0,b.y0,b.x1,b.y1,b.n],[6,5,13,14,80]);assert.equal(data[3],0);
});
test('AI avatar is whole-sprite local only; release contains no personal assets or face overlay',()=>{
 assert.ok(p.includes('return id==="myPortraitV37"?"daisy":'));
 const section=p.slice(p.indexOf('/* CASTLE_AI_AVATAR_V38'));
 assert.ok(section.includes("DB='cloudCastlePrivateAvatar.v2'"));
 assert.ok(section.includes('/* PERSONAL_PACK */null'));
 assert.ok(section.includes("dbOp('put',p)"));
 assert.ok(section.includes("dbOp('delete')"));
 assert.ok(!/\bfetch\s*\(/.test(section));
 assert.ok(!section.includes('faceMatrix'));
 for (const pose of ['idle','sit','walk','walkB','slide','pat']) assert.ok(section.includes("'"+pose+"'"));
});
