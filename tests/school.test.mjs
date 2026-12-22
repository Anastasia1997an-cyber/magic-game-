import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
const html=fs.readFileSync(new URL('../public/school.html',import.meta.url),'utf8');
const raw=html.match(/<script id="school-assets" type="application\/json">(.*?)<\/script>/s)[1];
const A=JSON.parse(raw);
const code=html.slice(html.indexOf('const names='),html.indexOf('let index='));
const ctx=vm.createContext({});vm.runInContext(code+';globalThis.data={names,items,topics,bank}',ctx);
const {names,items,topics,bank}=ctx.data;
const groups=JSON.parse(html.match(/const shelfGroups=(\[.*?\]);let shelfIndex/s)[1]);
const worldGroups=JSON.parse(html.match(/const worldGroups=(\[.*?\]);let worldGroupIndex/s)[1]);
test('Royal classroom has nine pupils, 239 classroom cards, 11 subjects and valid questions',()=>{
 assert.equal(Object.keys(names).length,9);assert.equal(Object.keys(items).length,239);assert.equal(topics.length,12);
 for(const [id,p] of Object.entries(names))assert.ok(A.pets[id],p);
 for(const [id,o] of Object.entries(items))if(o[2]){assert.ok(A.items[id],id);assert.ok(A.audio['ru-'+id],id);assert.ok(A.audio['en-'+id],id)}
 for(const t of topics.filter(x=>x.id!=='objects'))for(const q of bank[t.id]){assert.equal(q.opts.length,3);assert.ok(q.c>=0&&q.c<3);assert.equal(new Set(q.opts.map(x=>x.label)).size,3)}
});
test('School retains personal outfit locally and does not send records over network',()=>{
 assert.ok(html.includes('cloudCastlePrivateAvatar.v2'));assert.ok(html.includes("cloudCastleSchool.v1"));assert.ok(!/\bfetch\s*\(/.test(html));assert.ok(html.includes("getUserMedia({audio:"));assert.ok(html.includes("localService"));
});

test('Nine shelves cover every card once, including 21 numbers and both alphabets',()=>{
 const ids=groups.flatMap(g=>g[2]);assert.equal(groups.length,9);assert.equal(ids.length,156);assert.equal(new Set(ids).size,156);
 assert.deepEqual([...Object.keys(items)].filter(k=>!k.startsWith('world-')).sort(),[...ids].sort());
 assert.equal(groups[6][2].length,21);assert.equal(groups[7][2].length,33);assert.equal(groups[8][2].length,26);
});
const voiceCode=html.slice(html.indexOf('function stopVoice()'),html.indexOf('function chime('));
function voiceHarness({fail=false,combined=false}={}){
 const log=[];let active;
 class Audio{
  constructor(src){this.src=src;this.currentTime=0;this.duration=1;this.ended=false;active=this}
  play(){
   log.push(this.src);
   if(fail)return Promise.reject(new Error('not supported'));
   this.onplaying?.();queueMicrotask(()=>{this.currentTime=1;this.ended=true;this.onpause?.();this.onended?.()});return Promise.resolve();
  }
  pause(){this.onpause?.()}
 }
 class SpeechSynthesisUtterance{constructor(txt){this.text=txt}}
 const speechSynthesis={cancel(){},getVoices(){return [{lang:'en-US',localService:true,name:'Samantha'},{lang:'ru-RU',localService:true,name:'Milena'}]},speak(u){log.push('tts:'+u.lang+':'+u.text);queueMicrotask(()=>u.onend())}};
 const dummy={classList:{add(){},remove(){}}};
 const c=vm.createContext({Audio,SpeechSynthesisUtterance,speechSynthesis,window:{speechSynthesis},state:{muted:false,lang:'both'},items,names,A:{audio:{'ru-apple':'ru-apple','en-apple':'en-apple',...(combined?{'both-apple':'both-apple'}:{})}},toast:()=>{},recorded:new Map(),$:()=>dummy,setTimeout,clearTimeout,URL});
 vm.runInContext('let voiceToken=0,player=null,cancelClip=null;'+voiceCode+';globalThis.sayItem=sayItem;globalThis.stopVoice=stopVoice;',c);
 return {c,log}
}
test('Safari natural pause-before-ended plays each vocabulary clip once, without fallback',async()=>{
 for(const [language,expected] of [['en',['en-apple']],['ru',['ru-apple']],['both',['ru-apple','en-apple']]]){
  const {c,log}=voiceHarness();await c.sayItem('apple',language);assert.deepEqual(log,expected)
 }
});
test('Missing prerecorded clip uses exactly one matching local voice; letters never speak twice',async()=>{
 const {c,log}=voiceHarness();await c.sayItem('num20','en');await c.sayItem('ruletter1','both');await c.sayItem('enletter1','both');
 assert.deepEqual(log,['tts:en-US:Twenty','tts:ru-RU:бэ','tts:en-US:bee'])
});
test('Playback failure of a built-in word never substitutes a second voice',async()=>{
 const {c,log}=voiceHarness({fail:true});await c.sayItem('apple','en');assert.deepEqual(log,['en-apple'])
});
test('Switching words during bilingual pause cancels the queued old English word',async()=>{
 const {c,log}=voiceHarness();const first=c.sayItem('apple','both');await new Promise(r=>setTimeout(r,25));await c.sayItem('num20','en');await first;
 assert.deepEqual(log,['ru-apple','tts:en-US:Twenty'])
});

test('Default bilingual speech uses one prerecorded file and no alternate voice',async()=>{
 const {c,log}=voiceHarness({combined:true});await c.sayItem('apple','both');assert.deepEqual(log,['both-apple']);
});
test('Every standard school card has a prerecorded exact-language clip (and bilingual file for words)',()=>{
 for(const [k,x] of Object.entries(items)){const langs=x[7]?[x[7]]:['ru','en'];for(const lang of langs)assert.ok(A.audio[lang+'-'+k],lang+'-'+k);if(!x[7])assert.ok(A.audio['both-'+k],k)}
 assert.deepEqual([...items.dog.slice(0,2)],['Собака','Dog']);
 assert.ok(html.includes('function openLearningBoard'));assert.ok(html.includes('boardStepper'));assert.ok(html.includes('Array.from({length:21}'));
});

test('Preschool world board has ordered calendar, 83 unique cards and 43 new exercises',()=>{
 assert.equal(worldGroups.length,9);const ids=worldGroups.flatMap(g=>g[3]);
 assert.equal(ids.length,83);assert.equal(new Set(ids).size,83);assert.deepEqual(ids.sort(),Object.keys(items).filter(k=>k.startsWith('world-')).sort());
 assert.deepEqual(worldGroups[1][3],['world-jan','world-feb','world-mar','world-apr','world-may','world-jun','world-jul','world-aug','world-sep','world-oct','world-nov','world-dec']);
 assert.deepEqual(worldGroups[2][3],['world-mon','world-tue','world-wed','world-thu','world-fri','world-sat','world-sunDay']);
 for(const id of worldGroups.flatMap(g=>g[3])){assert.ok(A.audio['ru-'+id],id);assert.ok(A.audio['en-'+id],id);assert.ok(A.audio['both-'+id],id)}
 assert.equal(bank.calendar.length,12);assert.equal(bank.weather.length,9);assert.equal(bank.body.length,6);assert.equal(bank.kind.length,5);
 assert.equal(Object.values(bank).reduce((n,qs)=>n+qs.length,0),102);
});
