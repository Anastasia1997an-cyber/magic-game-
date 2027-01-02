/* R52 edited licensed animal recordings and original creature foley. No external runtime requests.
   Use the existing unlocked AudioContext and honour the user's sound switch. */
(()=>{'use strict';if(!window.CastlePlaytestR34)return;
const kinds=new Set(['hug','stroke','tickle','grumpy','kiss']),species=new Set(['cat','white','dog','rabbit','sheep','pony','horse','unicorn','dragon']);
const cache=new Map(),customCache=new WeakMap();let current=null,serial=0,witnessTimer=0,queue=[],witnessView='',witnessSerial=0,pendingUntil=0,direct=null;
// R53: physical contact sounds are separate short low-level foley, not voice
// replacements. Use the existing unlocked context and stop for custom voices.
const contactCache=new Map();let contactSource=null,contactSerial=0,contactRoom='',lastContact='',lastContactAt=-Infinity,contactVariant=0;
function contactAllowed(){return !!prefs.fx&&!prefs.speech&&!document.hidden&&window.CastlePlatformEmbedPaused?.()!==true&&shade.hidden&&!roomTransition&&!visiting()&&!voiceScene&&!castMic}
function contactBuffer(ctx,name){if(!contactCache.has(name))contactCache.set(name,castleAudioAsset('./assets/contact-foley-r53/'+name+'.mp3').then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>{contactCache.delete(name);return null}));return contactCache.get(name)}
function stopContact(){contactSerial++;const old=contactSource;contactSource=null;if(!old)return;try{const t=old.ctx.currentTime;old.gain.gain.cancelScheduledValues(t);old.gain.gain.setTargetAtTime(0,t,.007);old.node.stop(t+.035)}catch{try{old.node.disconnect();old.gain.disconnect()}catch{}}}
function contactPlay(kind){
 if(!['kiss','hug','five'].includes(kind))return false;
 if(!contactAllowed()||window.CastleActionVoiceR40?.playing?.()||playingPetClip)return false;
 const now=performance.now();if(lastContact===kind&&now-lastContactAt<300)return true;lastContact=kind;lastContactAt=now;
 stopContact();let ctx=getAudio();if(!ctx)return false;
 const name=kind==='five'?'five':kind+'-'+(1+(contactVariant++%2)),ticket=++contactSerial,rid=room.id;contactRoom=rid;
 (async()=>{const [buf,live]=await Promise.all([contactBuffer(ctx,name),running(ctx)]);if(!buf||!live||ticket!==contactSerial||room.id!==rid||!contactAllowed()||window.CastleActionVoiceR40?.playing?.()||playingPetClip||performance.now()-now>1000)return;
 try{const node=ctx.createBufferSource(),gain=ctx.createGain(),t=ctx.currentTime+.012;node.buffer=buf;node.playbackRate.value=.98+Math.random()*.04;
 const d=buf.duration/node.playbackRate.value,v=kind==='hug'?.55:.72;gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(v,t+.012);gain.gain.setValueAtTime(v,t+Math.max(.018,d-.022));gain.gain.linearRampToValueAtTime(.0001,t+d);node.connect(gain);gain.connect(ctx.destination);
 const item={ctx,node,gain};contactSource=item;node.onended=()=>{if(contactSource===item)contactSource=null;try{node.disconnect();gain.disconnect()}catch{}};node.start(t)}catch{}
 })();return true;
}
function warmContact(){if(!contactAllowed())return;const ctx=getAudio();if(ctx)for(const name of ['hug-1','hug-2','kiss-1','kiss-2','five'])void contactBuffer(ctx,name)}
document.addEventListener('pointerdown',warmContact,{once:true,capture:true});
setInterval(()=>{if(contactRoom&&(room.id!==contactRoom||!contactAllowed()||window.CastleActionVoiceR40?.playing?.()||playingPetClip)){stopContact();contactRoom=''}},150);
window.CastleContactSoundR53={play:contactPlay,stop:stopContact,warm:warmContact};
function id(a){return a?.p?.id==='cloud-kitten'||a?.p?.id==='snow-kitten'?'white':a?.p?.look}
function file(a,k){const s=id(a);return species.has(s)&&kinds.has(k)?s+'-'+(['stroke','kiss'].includes(k)?'hug':k):null}
function allowed(a){return !!a?.node?.isConnected&&actors.get(a.p.id)===a&&!petAudioQuiet()&&!prefs.speech&&!visiting()&&!document.hidden}
function buffer(ctx,key){if(!cache.has(key)){cache.set(key,castleAudioAsset('./assets/pet-voices-r52/'+key+'.mp3').then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>{cache.delete(key);return null}))}return cache.get(key)}
function preload(a){if(!allowed(a))return;const ctx=getAudio();if(!ctx)return;for(const k of ['hug','grumpy','tickle']){const f=file(a,k);if(f)void buffer(ctx,f)}}
function stopCurrent(){serial++;pendingUntil=0;direct=null;const old=current;current=null;if(!old)return;const t=old.ctx.currentTime;try{old.gain.gain.cancelScheduledValues(t);old.gain.gain.setTargetAtTime(0,t,.007);old.source.stop(t+.035)}catch{try{old.source.disconnect();old.gain.disconnect()}catch{}}}
function cancelWitnesses(){witnessSerial++;clearTimeout(witnessTimer);queue=[];witnessView=''}
function stop(){cancelWitnesses();stopCurrent();stopContact()}
async function running(ctx){for(let i=0;i<8;i++){if(ctx.state==='running')return true;if(document.hidden||!prefs.fx)return false;getAudio();await new Promise(r=>setTimeout(r,85))}return ctx.state==='running'}
function customBuffer(ctx,blob){if(!customCache.has(blob))customCache.set(blob,blob.arrayBuffer().then(bytes=>ctx.decodeAudioData(bytes)).catch(()=>null));return customCache.get(blob)}
function customFor(a,kind){return window.CastleActionVoiceR40?.characterBlob('pet',a.p.id,kind)}
function play(a,kind,fallback=null,ambient=false){
 if(!allowed(a))return false;
 const key=file(a,kind),custom=customFor(a,kind);if(!key&&!custom){if(!ambient)fallback?.();return false}
 if(ambient&&(current||performance.now()<pendingUntil||window.CastleActionVoiceR40?.playing?.()))return false;
 if(!ambient){cancelWitnesses();stopCurrent();window.CastleActionVoiceR40?.cancelPlayback?.();if(playingPetClip&&!playingPetClip.preview&&playingPetClip.mode!=='eat')stopPetAudio();window.CastlePetFoley?.stop?.()}
 if(!ambient&&!custom&&(kind==='hug'||kind==='kiss'))contactPlay(kind);
 const ctx=getAudio();if(!ctx){if(!ambient)fallback?.();return false}
 const token=++serial,view=rendered,started=performance.now();if(!ambient){pendingUntil=started+1800;direct={kind,custom:!!custom,token};}
 (async()=>{
  const [buf,live]=await Promise.all([custom?customBuffer(ctx,custom).then(b=>b||(key?buffer(ctx,key):null)):buffer(ctx,key),running(ctx)]);
  if(token!==serial)return;if(!ambient)pendingUntil=0;if(view!==rendered||!allowed(a)||performance.now()-started>1400)return;
  if(!buf||!live){if(!ambient)fallback?.();return}
  if(ambient&&(current||playingPetClip))return;
  try{
   const source=ctx.createBufferSource(),gain=ctx.createGain(),t=ctx.currentTime+.008;
   const volume=custom?0.88:kind==='tickle'?.82:kind==='hug'?.79:kind==='stroke'?.59:ambient?.68:.79;
   source.buffer=buf;source.playbackRate.value=custom?1:.985+Math.random()*.03;
   const duration=buf.duration/source.playbackRate.value;
   gain.gain.setValueAtTime(0.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.012);gain.gain.setValueAtTime(volume,t+Math.max(.018,duration-.038));gain.gain.linearRampToValueAtTime(.0001,t+duration);
   source.connect(gain);gain.connect(ctx.destination);
   const item={ctx,source,gain,view,a,ambient,until:performance.now()+duration*1000+20};current=item;
   source.onended=()=>{if(current===item)current=null;try{source.disconnect();gain.disconnect()}catch{}};
   source.start(t);
  }catch{if(!ambient)fallback?.()}
 })();
 return true;
}
function drain(ticket){
 if(ticket!==witnessSerial||witnessView!==room.id||!prefs.fx||document.hidden||petAudioQuiet()||prefs.speech){cancelWitnesses();return}
 if(current||performance.now()<pendingUntil||window.CastleActionVoiceR40?.playing?.()){witnessTimer=setTimeout(()=>drain(ticket),current?Math.max(100,current.until-performance.now()+100):120);return}
 const a=queue.shift();if(!a){witnessView='';return}
 if(allowed(a)&&window.CastlePetJealousyR40?.waiting(a.p.id)){play(a,'grumpy',null,true);witnessTimer=setTimeout(()=>drain(ticket),1100)}else witnessTimer=setTimeout(()=>drain(ticket),80);
}
function witnesses(list){
 cancelWitnesses();
 if(!prefs.fx||prefs.speech||!list.length)return;
 queue=list.filter(a=>allowed(a));if(!queue.length)return;witnessView=room.id;
 for(const a of queue){const ctx=getAudio(),f=file(a,'grumpy');if(ctx&&f)void buffer(ctx,f)}
 const ticket=++witnessSerial;witnessTimer=setTimeout(()=>drain(ticket),1000);
}
function ask(a){if(!queue.length&&!current&&performance.now()>=pendingUntil&&allowed(a)&&window.CastlePetJealousyR40?.waiting(a.p.id))return play(a,'grumpy',null,true);return false}
setInterval(()=>{if(current&&(current.view!==rendered||!(current.guard?current.guard():allowed(current.a))))stopCurrent();if(witnessView&&witnessView!==room.id)cancelWitnesses()},300);
addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
// Direct character foley shares the same single-voice bus and cancellation token.
// User recordings retain priority. The dragon is fictional: its voice is designed,
// not presented as a natural animal recording.
const aliases={pet:'hug',pat:'stroke',scratch:'stroke',kiss:'hug',happy:'tickle',sad:'grumpy',angry:'grumpy',offended:'grumpy',feed:'eat',water:'drink',bed:'sleep',nap:'sleep',run:'walk',return:'walk'};
function keyFor(s,k){
 k=aliases[k]||k;
 if(s==='egg')return k==='hatch'?'egg-hatch':k==='tap'?'egg-tap':k==='grumpy'?'dragon-grumpy':'dragon-hug';
 if(s==='dragon')return ({hug:'dragon-hug',stroke:'dragon-hug',tickle:'dragon-tickle',grumpy:'dragon-grumpy',hello:'dragon-hello',eat:'dragon-eat',drink:'drinking',sleep:'dragon-sleep',wake:'dragon-wake',walk:'dragon-walk',hatch:'egg-hatch',tap:'egg-tap'})[k]||null;
 if(!species.has(s))return null;
 if(k==='eat')return ['sheep','pony','horse','unicorn','rabbit'].includes(s)?'grazing':'eating';
 if(k==='drink')return 'drinking';
 if(k==='hello')return s==='rabbit'?'rabbit-hello':null;
 if(k==='walk')return 'dragon-walk';
 if(k==='sleep')return ['cat','white'].includes(s)?s+'-hug':null;
 return kinds.has(k)?s+'-'+(['stroke','kiss'].includes(k)?'hug':k):null;
}
function directAllowed(target){
 return !document.hidden&&window.CastlePlatformEmbedPaused?.()!==true&&!!prefs.fx&&!prefs.speech&&!visiting()&&!roomTransition&&shade.hidden&&!voiceScene&&!castMic&&(!target||target.isConnected);
}
function directPlay(s,k,options={}){
 const a=options.actor,target=a?.node||options.target,guard=()=>directAllowed(target)&&(!a||actors.get(a.p.id)===a);
 if(!guard())return true;const key=keyFor(s,k);
 if(!key)return false;
 const customId=options.customId==='dragon'?'garden-dragon':options.customId||(!a&&(s==='dragon'||s==='egg')?'garden-dragon':null);
 if(a&&window.CastleActionVoiceR40?.characterEvent?.('pet',a.p.id,k))return true;
 if(customId&&window.CastleActionVoiceR40?.characterEvent?.('dragon',customId,k))return true;
 if(window.CastleActionVoiceR40?.playing?.()||playingPetClip)return true;
 if(options.ambient&&(current||performance.now()<pendingUntil))return true;
 cancelWitnesses();stopCurrent();oldFoley?.stop?.();
 if(k==='hug'||k==='kiss')contactPlay(k);
 const ctx=getAudio();if(!ctx)return true;
 const token=++serial,view=rendered,started=performance.now();pendingUntil=started+1800;
 (async()=>{
  const [buf,live]=await Promise.all([buffer(ctx,key),running(ctx)]);
  if(token!==serial)return;pendingUntil=0;
  if(!buf||!live||view!==rendered||!guard()||window.CastleActionVoiceR40?.playing?.()||playingPetClip||performance.now()-started>1500)return;
  try{
   const source=ctx.createBufferSource(),gain=ctx.createGain(),t=ctx.currentTime+.008;
   source.buffer=buf;source.playbackRate.value=.98+Math.random()*.04;
   const duration=buf.duration/source.playbackRate.value,volume=k==='sleep'?.53:k==='walk'?.40:k==='eat'?.82:.74;
   gain.gain.setValueAtTime(.0001,t);gain.gain.linearRampToValueAtTime(volume,t+.018);gain.gain.setValueAtTime(volume,t+Math.max(.019,duration-.04));gain.gain.linearRampToValueAtTime(.0001,t+duration);
   source.connect(gain);gain.connect(ctx.destination);
   const item={ctx,source,gain,view,guard,generic:true,until:performance.now()+duration*1000};current=item;
   source.onended=()=>{if(current===item)current=null;try{source.disconnect();gain.disconnect()}catch{}};
   source.start(t);
  }catch{}
 })();return true;
}
const oldFoley=window.CastlePetFoley?{...window.CastlePetFoley}:null;
if(oldFoley){
 let feedAt=0;
 window.CastlePetFoley.feed=(p,food)=>{
  const a=actors.get(p.id);if(!a)return oldFoley.feed(p,food);
  if(petAudioQuiet()||performance.now()-feedAt<300)return true;feedAt=performance.now();
  return directPlay(id(a),['water','juice'].includes(food)?'drink':'eat',{actor:a})||oldFoley.feed(p,food);
 };
 window.CastlePetFoley.greet=(p,touch)=>{
  const a=actors.get(p.id),s=a&&id(a);
  if(a&&['rabbit','dragon'].includes(s))return directPlay(s,touch?'hug':'hello',{actor:a,ambient:true});
  return oldFoley.greet(p,touch);
 };
 window.CastlePetFoley.stop=()=>{if(current?.generic||performance.now()<pendingUntil&&direct===null)stopCurrent();oldFoley.stop()};
}
window.CastleAnimalAudioR52={play:directPlay,stop,busy:()=>!!current||performance.now()<pendingUntil,keyFor};
window.CastlePetVoiceR44={play,prewarm:preload,witnesses,ask,stop,cancelWitnesses,hasDirectCustom:kind=>direct?.kind===kind&&direct?.custom===true&&direct?.token===serial,stopDirect:()=>{if(direct?.token===serial)stopCurrent()},busy:()=>!!current||performance.now()<pendingUntil};
})();
