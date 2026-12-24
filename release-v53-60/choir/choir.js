/* CLOUD_CHOIR_V1
   The director plays already existing, user-selected raw recordings together.
   No oscillator, generated notes, arrangement, transposition of library sounds,
   automatic melody, repeat grid or synthesis is used by this feature. */
(function(){
'use strict';
const key='cloudCastle.soundChoir.v1';
const defaults=PETS.map((_,i)=>({enabled:i<3,level:80,quiet:false,choice:'assigned'}));
const prior=read(key,[]);
let members=defaults.map((d,i)=>({enabled:typeof prior?.[i]?.enabled==='boolean'?prior[i].enabled:d.enabled,
 level:Number.isFinite(prior?.[i]?.level)?clamp(prior[i].level,0,100):d.level,
 quiet:!!prior?.[i]?.quiet,choice:typeof prior?.[i]?.choice==='string'?prior[i].choice:'assigned'}));
const modal=$('cloudChoirDialog'),grid=$('cloudChoirGrid'),play=$('cloudChoirPlay'),recordButton=$('cloudChoirRecord'),voiceButton=$('cloudChoirVoices'),notice=$('cloudChoirStatus');
const say=t=>notice.textContent=t;
const persistChoir=()=>save(key,members);
const isRaw=id=>typeof id==='string'&&(id.startsWith('voice-')&&voices.has(id)||!!RECORDINGS[sampleKey(id)]);
function defaultId(i){const assigned=rows[i]?.sound;return isRaw(assigned)?assigned:PET_DEFAULT_SOUNDS[i];}
function chosenId(i){const chosen=members[i].choice;return chosen!=='assigned'&&isRaw(chosen)?chosen:defaultId(i);}
let phase='idle',epoch=0,tracks=new Map(),startTime=0,recordTake=null,tick=0;
const cards=[];
function count(){return members.filter(x=>x.enabled).length;}
function countStatus(){return 'В хоре '+count()+' из 6 друзей. Нужны хотя бы трое.';}
function gainFor(i,id){return members[i].quiet?0:members[i].level/100 * (id.startsWith('voice-')?Math.min(1.25,voiceLevel(id)):.75) / Math.max(1, count()) * 1.8;}
function updateGain(i){const t=tracks.get(i);if(t&&audio)t.gain.gain.setTargetAtTime(gainFor(i,t.id),audio.currentTime,.025);}
function updateUI(message){
 for(let i=0;i<cards.length;i++){
  const m=members[i],c=cards[i];c.root.dataset.selected=m.enabled;
  c.select.setAttribute('aria-pressed',String(m.enabled));c.select.disabled=phase!=='idle';
  c.tick.textContent=m.enabled?'✓':'+';
  c.voice.disabled=phase!=='idle'||!m.enabled;c.level.disabled=!m.enabled;c.quiet.disabled=!m.enabled;
  c.level.value=m.level;c.levelVal.textContent=m.level+'%';
  c.quiet.setAttribute('aria-pressed',String(m.quiet));c.quiet.textContent=m.quiet?'♩×':'♪';
  c.quiet.setAttribute('aria-label',(m.quiet?'Включить: ':'Приглушить: ')+PETS[i].name);
 }
 const idle=phase==='idle';play.disabled=idle&&count()<3;play.textContent=idle?'▶ Вместе':phase==='loading'?'× Отмена':'■ Стоп';
 recordButton.disabled=idle?(count()<3||!window.MediaRecorder):(!recordTake||phase==='loading');
 recordButton.textContent=recordTake?'■ Сохранить':'● Запись хора';
 recordButton.dataset.recording=String(!!recordTake);
 voiceButton.disabled=!idle;
 if(message!==undefined)say(message);else if(idle)say(countStatus());
}
function rebuild(){
 grid.replaceChildren();cards.length=0;
 for(let i=0;i<PETS.length;i++){
  const p=PETS[i],card=document.createElement('article');card.className='choir-card';card.dataset.choirPet=i;card.style.setProperty('--coat',p.c);
  const select=document.createElement('button');select.type='button';select.className='choir-select';select.setAttribute('aria-label','Выбрать: '+p.name);
  const img=document.createElement('img');img.src=band.children[i].querySelector('.mouthRest').src;img.alt='';img.draggable=false;
  const tick=document.createElement('span');tick.className='choir-tick';tick.setAttribute('aria-hidden','true');
  const name=document.createElement('strong');name.textContent=p.name;select.append(img,tick,name);
  select.onclick=()=>{if(phase!=='idle')return;members[i].enabled=!members[i].enabled;persistChoir();updateUI();};
  const label=document.createElement('label');label.textContent='Голос';label.htmlFor='choirVoice'+i;
  const voice=document.createElement('select');voice.id=label.htmlFor;voice.setAttribute('aria-label','Голос: '+p.name);
  const base=defaultId(i);const first=document.createElement('option');first.value='assigned';first.textContent=(isRaw(rows[i]?.sound)?'Назначен: ':'Голос: ')+(sound(base)?.name||base);voice.append(first);
  for(const [id,v] of voices){const opt=document.createElement('option');opt.value=id;opt.textContent='Мой: '+v.name;voice.append(opt);}
  if(members[i].choice!=='assigned'&&!voices.has(members[i].choice))members[i].choice='assigned';
  voice.value=members[i].choice;
  voice.onchange=()=>{members[i].choice=voice.value;persistChoir();updateUI();};
  const quiet=document.createElement('button');quiet.className='choir-quiet';quiet.type='button';
  quiet.onclick=()=>{members[i].quiet=!members[i].quiet;updateGain(i);persistChoir();updateUI();};
  const vol=document.createElement('div');vol.className='choir-volume';
  const lvBox=document.createElement('div');lvBox.className='choir-level-box';
  const lvLabel=document.createElement('label');lvLabel.htmlFor='choirLevel'+i;lvLabel.textContent='Звук ';
  const levelVal=document.createElement('span');lvLabel.append(levelVal);
  const level=document.createElement('input');level.type='range';level.min='0';level.max='100';level.id=lvLabel.htmlFor;level.setAttribute('aria-label','Громкость: '+p.name);
  level.oninput=()=>{members[i].level=+level.value;levelVal.textContent=members[i].level+'%';updateGain(i);persistChoir();};
  lvBox.append(lvLabel,level);vol.append(quiet,lvBox);card.append(select,label,voice,vol);grid.append(card);
  cards.push({root:card,select,tick,voice,quiet,level,levelVal,img});
 }
 updateUI();
}
function rawClip(id){
 const v=voices.get(id)?.pcm;
 if(id.startsWith('voice-')&&v?.data?.length)return {data:v.data,sr:v.sampleRate,ratio:voicePitchRatio(id)};
 const s=licensedSample(sampleKey(id));if(!s?.data?.length)throw Error('Не удалось загрузить голос.');
 return {data:s.data,sr:s.sr,ratio:1};
}
function endRecording(){
 const take=recordTake;recordTake=null;
 if(take?.rec.state==='recording')try{take.rec.stop();}catch{}
}
function stop(message,saveRecording=true){
 epoch++;cancelAnimationFrame(tick);tick=0;
 phase='idle';
 const active=[...tracks.values()];tracks.clear();
 for(const t of active){try{t.src.onended=null;t.src.stop();t.src.disconnect();t.gain.disconnect();}catch{}}
 for(const c of cards){c.root.dataset.singing='false';c.img.src=band.children[+c.root.dataset.choirPet].querySelector('.mouthRest').src;}
 if(!saveRecording&&recordTake)recordTake.discard=true;
 endRecording();updateUI(message);
}
function visualizeChoir(){
 if(phase!=='playing'||!audio)return;
 const now=audio.currentTime;
 for(const [i,t] of tracks){
  const c=cards[i];const elapsed=(now-startTime)*t.ratio;
  const open=elapsed>=0&&elapsed<t.src.buffer.duration&&!members[i].quiet&&members[i].level>0;
  let active=false;if(open){const data=t.src.buffer.getChannelData(0);const pos=Math.min(data.length-1,Math.floor(elapsed*t.src.buffer.sampleRate));let max=0;
   for(let j=pos;j<Math.min(pos+Math.floor(t.src.buffer.sampleRate*.025),data.length);j+=8)max=Math.max(max,Math.abs(data[j]));
   active=max>.035;}
  const val=String(active);if(c.root.dataset.singing!==val){c.root.dataset.singing=val;const base=band.children[i];const mouth=(active?base.querySelector('.mouthOpen'):null)||base.querySelector('.mouthRest');c.img.src=mouth.getAttribute('src')||base.querySelector('.mouthRest').src;}
 }
 tick=requestAnimationFrame(visualizeChoir);
}
function beginRecording(){
 const rec=recorder(recordDest.stream),take={rec,parts:[],discard:false};
 rec.ondataavailable=e=>{if(e.data.size)take.parts.push(e.data);};
 rec.onstop=()=>{if(take.discard||!take.parts.length)return;const type=rec.mimeType||take.parts[0].type;const ext=type.includes('mp4')?'m4a':type.includes('ogg')?'ogg':'webm';
  downloadBlob(new Blob(take.parts,{type}),'hor-oblakov.'+ext);
  if(modal.open&&phase==='idle')say('Выступление сохранено как аудиофайл.');
 };
 rec.start();recordTake=take;
}
async function start(withRecord=false){
 if(phase!=='idle'||count()<3)return;
 if(volume<=0){say('Подними общую громкость в оркестре.');return;}
 stopAll();stopPreviews();syncUI();
 const token=++epoch;
 phase='loading';updateUI('Подготавливаю голоса…');
 try{
  await wake();if(token!==epoch||!modal.open)return;
  await voiceLoadTask;if(token!==epoch||!modal.open)return;
  const people=members.flatMap((m,i)=>m.enabled?[{i,id:chosenId(i)}]:[]);
  await Promise.all(people.map(x=>ensureSound(x.id)));if(token!==epoch||!modal.open)return;
  const clips=people.map(({i,id})=>({i,id,...rawClip(id)}));
  if(withRecord)beginRecording();
  startTime=audio.currentTime+.12;phase='playing';
  for(const c of clips){
   const b=audio.createBuffer(1,c.data.length,c.sr);b.copyToChannel(c.data,0);
   const src=audio.createBufferSource(),gain=audio.createGain();src.buffer=b;src.playbackRate.value=c.ratio;
   src.connect(gain);gain.connect(master);gain.gain.value=gainFor(c.i,c.id);
   const t={src,gain,id:c.id,ratio:c.ratio};tracks.set(c.i,t);
   src.onended=()=>{if(token!==epoch||tracks.get(c.i)!==t)return;tracks.delete(c.i);try{src.disconnect();gain.disconnect();}catch{}
    const card=cards[c.i];card.root.dataset.singing='false';card.img.src=band.children[c.i].querySelector('.mouthRest').src;
    if(!tracks.size)stop('Браво! Можешь снова дирижировать.');
   };
  }
  for(const t of tracks.values())t.src.start(startTime);
  updateUI('Певцы вместе! Приглушай и меняй громкость.');
  tick=requestAnimationFrame(visualizeChoir);
 }catch(e){if(token===epoch){stop('Не получилось начать: '+(e.message||'попробуй снова.'),false);}}
}
$('cloudChoirOpen').onclick=()=>{
 if(liveRecorder?.state==='recording'){status('Сначала сохрани запись оркестра.');return;}
 stopAll();stopPreviews();syncUI();rebuild();modal.showModal();
 voiceLoadTask?.then(()=>{if(modal.open&&phase==='idle')rebuild();});
};
$('cloudChoirClose').onclick=()=>modal.close();
modal.addEventListener('close',()=>stop(undefined,false));
play.onclick=()=>phase==='idle'?start():stop('Хор остановлен.');
recordButton.onclick=()=>recordTake?stop('Выступление завершено.'):start(true);
voiceButton.onclick=()=>{modal.close();$('mic').click();};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase!=='idle')stop('Хор на паузе.',false);});
window.addEventListener('pagehide',()=>{if(phase!=='idle')stop(undefined,false);});
})();
