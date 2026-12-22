import {test} from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtemp,rm} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import worker from '../server/cloudflare.mjs';
let proc,dir,base;
async function start(){
 dir=await mkdtemp(join(tmpdir(),'castle-test-'));
 proc=spawn(process.execPath,['server/node.mjs'],{env:{...process.env,PORT:'0',HOST:'127.0.0.1',PUBLIC_ORIGIN:'',DATABASE_PATH:join(dir,'visits.sqlite')},stdio:['ignore','pipe','pipe']});
 proc.stderr.pipe(process.stderr);
 const port=await new Promise((ok,no)=>{
  const timer=setTimeout(()=>no(Error('Server startup timeout')),5000);
  proc.stdout.on('data',d=>{const m=String(d).match(/порту (\d+)/);if(m){clearTimeout(timer);ok(m[1]);}});
  proc.once('error',no);proc.once('exit',code=>no(Error('Unexpected exit '+code)));
 });
 base='http://127.0.0.1:'+port;
}
async function send(op,d={},auth={},status=200){
 const r=await fetch(base+'/api/visits',{method:'POST',headers:{'content-type':'application/json','origin':base},body:JSON.stringify({op,...auth,...d})});
 const body=await r.json();assert.equal(r.status,status,JSON.stringify(body));return body;
}
const auth=x=>({code:x.code,token:x.token});
test('HTTP server: real pages, four children, host approval, gifts, both art modes, removal, private data isolation',async()=>{
 await start();
 try{
  for(const path of ['/','/game.html','/art.html','/sound.html','/school.html']){
   const res=await fetch(base+path);assert.equal(res.status,200);assert(res.headers.get('content-security-policy').includes("frame-src 'self'"));
   const html=await res.text();assert(html.includes('<html'));if(path==='/school.html')assert(html.includes('Школа на облаках'));else if(path!=='/sound.html')assert(html.includes('/api/visits'));else assert(html.includes('Оркестр облаков'));assert(!html.includes('kittenTestOnly'));
  }
  assert.equal((await fetch(base+'/server/visit-api.mjs')).status,404);
  assert.equal((await fetch(base+'/api/visits')).status,405);
  const a=await send('create',{skin:'rose'},{},201);assert.match(a.code,/^\d{8}$/);assert.match(a.token,/^[a-f0-9]{64}$/);
  const b=await send('join',{code:a.code,skin:'daisy'}),c=await send('join',{code:a.code}),d=await send('join',{code:a.code});
  await send('join',{code:a.code},{},409);
  await send('send',{item:'heart',target:a.id},auth(b),403);
  for(const g of [b,c,d])await send('approve',{target:g.id},auth(a));
  const bSync=await send('sync',{room:'pillows',x:.3,y:.5,pose:'walk'},auth(b));assert.equal(bSync.members.length,4);assert(!JSON.stringify(bSync).includes(a.token));
  const aSync=await send('sync',{},auth(a));assert.equal(aSync.members.find(x=>x.id===b.id).room,'pillows');
  await send('send',{item:'heart',target:a.id},auth(b));await send('send',{item:'star',target:'all'},auth(c));
  assert((await send('sync',{},auth(a))).events.some(x=>x.item==='heart'));
  assert(!(await send('sync',{},auth(d))).events.some(x=>x.item==='heart'));
  await send('party',{active:true},auth(a));
  let art=(await send('artStart',{sheet:'deer',target:b.id,mode:'common'},auth(a))).art;
  assert(art);await send('artAccept',{round:art.id},auth(b));await send('artFill',{round:art.id,region:1,entry:{c:'#ff0088',f:'solid'}},auth(a));
  assert.equal((await send('artPoll',{},auth(b))).art.board['1'].c,'#ff0088');
  await send('artStop',{round:art.id},auth(a));
  art=(await send('artStart',{sheet:'deer',target:b.id,mode:'secret',timed:true},auth(a))).art;
  await send('artAccept',{round:art.id},auth(b));
  await send('artFill',{round:art.id,region:0,entry:{c:'#ff0000',f:'solid'}},auth(a));
  assert.equal((await send('artPoll',{},auth(b))).art.works,null);
  await send('artFill',{round:art.id,region:0,entry:{c:'#00ff00',f:'solid'}},auth(b));
  await send('artReady',{round:art.id},auth(a));await send('artReady',{round:art.id},auth(b));
  const final=(await send('artPoll',{},auth(a))).art;assert(final.revealed);assert.equal(final.works[b.id]['0'].c,'#00ff00');
  await send('kick',{target:d.id},auth(a));await send('sync',{},auth(d),401);
  await send('close',{},auth(a));await send('sync',{},auth(b),410);
  const denied=await fetch(base+'/api/visits',{method:'POST',headers:{'content-type':'application/json',origin:'https://other.invalid'},body:'{"op":"create"}'});assert.equal(denied.status,403);
 }finally{
  const exit=once(proc,'exit');proc.kill('SIGTERM');await exit;await rm(dir,{recursive:true,force:true});
 }
});
test('Cloudflare Worker routes static assets without serving server source',async()=>{
 const env={ASSETS:{fetch:async r=>new Response(r.url.endsWith('/art.html')?'ART':r.url.endsWith('/school.html')?'SCHOOL':'GAME')}};
 const r=await worker.fetch(new Request('https://castle.example/'),env);assert.equal(await r.text(),'GAME');
 const studio=await worker.fetch(new Request('https://castle.example/art.html'),env);assert.equal(await studio.text(),'ART');
 const school=await worker.fetch(new Request('https://castle.example/school.html'),env);assert.equal(await school.text(),'SCHOOL');
 assert.equal((await worker.fetch(new Request('https://castle.example/server/node.mjs'),env)).status,404);
 assert.equal((await worker.fetch(new Request('https://castle.example/api/visits',{method:'POST'}),env)).status,503);
});
