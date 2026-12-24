from pathlib import Path
import sys
root=Path(sys.argv[1]); f=root/'game.html'; s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
start=s.index('let storyMic=null,storyPlayback=null;const STORY_RECORD_SECS=90')
end=s.index('const partyTracks=',start)
assert s[start:end].count('function storyRecorderToolbar(')==1
s=s[:start]+r'''/* CASTLE_STORY_VOICE_V551: one local, reusable recording per complete fairy tale. */
let storyMic=null,storyPlayback=null,storyFileBusy=false;
const STORY_RECORD_SECS=480, STORY_FILE_MAX=20*1024*1024,
 storyMicIcon=()=>svg(P("M64 35Q64 18 80 18Q96 18 96 35V77Q96 94 80 94Q64 94 64 77Z","@0","#92618f",5)+P("M49 73V77a31 31 0 0 0 62 0v-4M80 108v22m-19 0h38","none","#92618f",7)),
 storyStopIcon=()=>svg(R(48,48,64,64,12,"#b9446d")),storyPlayIcon=()=>svg(P("M60 40L116 80L60 120Z","#95678f")),
 storyRecordId=()=>storyState.tale&&"story:"+storyState.tale.id,
 legacyStoryRecordId=()=>storyRecordId()&&storyRecordId()+":"+storyState.page,
 canRecordStory=()=>"living"===room.id||"pillows"===room.id&&toyRoom?.reading,
 storyTracksOff=stream=>{for(const t of stream?.getTracks?.()||[])try{t.stop()}catch{}};
function storyClip(){const id=storyRecordId(),page=legacyStoryRecordId();if(!id)return null;const full=recordings.get(id);if(full?.blob?.size)return {id,record:full,legacy:false};const old=recordings.get(page);return old?.blob?.size?{id:page,record:old,legacy:true}:null;}
function storySessionType(type){try{if(navigator.audioSession)navigator.audioSession.type=type}catch{}}
function stopStoryPlayback(){const r=storyPlayback;if(!r)return;storyPlayback=null;r.audio.onended=r.audio.onerror=r.audio.onplaying=null;r.audio.pause();r.audio.removeAttribute('src');try{r.audio.load()}catch{}r.audio.remove();URL.revokeObjectURL(r.url);girl?.classList.remove('storyReading');storySessionType('auto')}
// Flipping the illustrated pages does not interrupt the whole-tale narration.
function continueStoryVoice(){if(storyPlayback&&storyPlayback.id!==storyRecordId())stopStoryPlayback();if(storyMic&&storyMic.id!==storyRecordId())finishStoryRecording(true)}
function stopStoryVoice(){stopStoryPlayback();finishStoryRecording(true);syncStoryRecorder()}
function storyVoiceLabel(btn,icon,label,accessible){btn.innerHTML=icon;const txt=el('span','storyVoiceLabel');txt.textContent=label;btn.append(txt);btn.setAttribute('aria-label',accessible||label);btn.title=accessible||label;}
function storyTime(sec){sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function syncStoryRecorder(message){const pane=stage.querySelector('.storyPage');if(!pane)return;
 const id=pane.dataset.recordId, r=storyMic?.id===id?storyMic:null, clip=storyClip(), saved=!!clip, recording=r?.state==='recording', playing=!!storyPlayback&&storyPlayback.id===clip?.id, busy=!!storyMic||storyFileBusy;
 pane.classList.toggle('recordingStory',recording);
 const mic=pane.querySelector('.storyMic');mic.disabled=busy&&!recording;mic.setAttribute('aria-pressed',String(recording));storyVoiceLabel(mic,recording?storyStopIcon():storyMicIcon(),recording?'Сохранить':saved?'Перезаписать':'Записать',recording?'Остановить и сохранить запись сказки':saved?'Перезаписать сказку':'Записать сказку');
 const listen=pane.querySelector('.storyListen');listen.disabled=(!saved&&!playing)||busy;listen.setAttribute('aria-pressed',String(playing));storyVoiceLabel(listen,playing?storyStopIcon():storyPlayIcon(),playing?'Стоп':'Слушать',playing?'Остановить прослушивание':clip?.legacy?'Прослушать сохранённую страницу':'Прослушать мою сказку');
 const del=pane.querySelector('.storyDelete');del.hidden=!saved||busy;
 const imp=pane.querySelector('.storyImport');imp.disabled=busy;imp.textContent=saved?'Другой аудиофайл':'Из диктофона';imp.setAttribute('aria-label',saved?'Заменить запись аудиофайлом':'Добавить аудио из диктофона');
 const status=pane.querySelector('.storyVoiceStatus');
 if(message!==undefined)status.textContent=message;
 else if(recording)status.textContent='● '+storyTime((Date.now()-r.started)/1000)+' · Можно листать страницы.';
 else if(r?.state==='permission')status.textContent='Разреши доступ к микрофону.';
 else if(busy)status.textContent='Сохраняю запись…';
 else if(playing)status.textContent=clip.legacy?'Звучит сохранённая страница':'Звучит твоя сказка';
 else if(saved)status.textContent=clip.legacy?'Старая озвучка страницы сохранена. Можно записать всю сказку.':idbOK?'Сказка сохранена. Можно слушать снова.':'Запись доступна только до закрытия страницы.';
 else status.textContent='Нажми «Записать» и прочитай сказку, листая страницы.';
}
function failStoryRecording(r,message){if(!r)return;clearInterval(r.timer);clearTimeout(r.stopTimer);r.discard=true;try{if(r.rec?.state==='recording')r.rec.stop()}catch{}storyTracksOff(r.stream);if(storyMic===r){storyMic=null;storySessionType('auto');syncStoryRecorder(message)}}
function finishStoryRecording(save){const r=storyMic;if(!r||r.state==='saving')return;
 if(r.state==='permission'){r.discard=true;storyMic=null;storyTracksOff(r.stream);storySessionType('auto');return}
 if(r.state!=='recording')return;clearInterval(r.timer);
 if(!save)return failStoryRecording(r,'Запись отменена.');
 r.state='saving';syncStoryRecorder();
 // Safari must deliver the final MediaRecorder chunk before its capture tracks are stopped.
 r.stopTimer=setTimeout(()=>failStoryRecording(r,'Не удалось завершить запись. Прежняя запись сохранена.'),15000);
 try{if(r.rec.state==='recording'||r.rec.state==='paused')r.rec.stop();else failStoryRecording(r,'Микрофон прервал запись. Попробуй ещё раз.')}catch{failStoryRecording(r,'Не удалось завершить запись. Попробуй ещё раз.')}
}
function storyVisible(){return new Promise(resolve=>{if(!document.hidden){resolve(true);return;}let timer;const done=ok=>{clearTimeout(timer);document.removeEventListener('visibilitychange',change);resolve(ok)},change=()=>{if(!document.hidden)done(true)};document.addEventListener('visibilitychange',change);timer=setTimeout(()=>done(false),15000)})}
function makeStoryRecorder(stream){const types=['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm','audio/ogg;codecs=opus'];for(const mimeType of types){try{if(window.MediaRecorder.isTypeSupported?.(mimeType))return new MediaRecorder(stream,{mimeType,audioBitsPerSecond:64000})}catch{try{return new MediaRecorder(stream,{mimeType})}catch{}}}try{return new MediaRecorder(stream,{audioBitsPerSecond:64000})}catch{return new MediaRecorder(stream)}}
function storyFileMime(file){if(file.type.startsWith('audio/'))return file.type;return ({m4a:'audio/mp4',mp4:'audio/mp4',mp3:'audio/mpeg',wav:'audio/wav',ogg:'audio/ogg',webm:'audio/webm',aac:'audio/aac'})[file.name?.split('.').pop().toLowerCase()]||file.type}
function storyVerifyClip(blob){return new Promise((resolve,reject)=>{const a=document.createElement('audio'),url=URL.createObjectURL(blob);let timer,settled=false;const done=ok=>{if(settled)return;settled=true;clearTimeout(timer);a.onloadedmetadata=a.onloadeddata=a.onerror=null;a.removeAttribute('src');try{a.load()}catch{}a.remove();URL.revokeObjectURL(url);ok?resolve():reject(new Error('Audio metadata unavailable'))};a.preload='metadata';a.hidden=true;a.setAttribute('playsinline','');a.onloadedmetadata=()=>done(true);a.onloadeddata=()=>done(true);a.onerror=()=>done(false);document.body.append(a);timer=setTimeout(()=>done(false),9000);a.src=url;a.load();})}
async function retainStoryClip(id,blob){if(!blob?.size||blob.size>STORY_FILE_MAX)throw new Error('Invalid size');await storyVerifyClip(blob);const bytes=await blob.arrayBuffer(),mime=blob.type||'audio/mp4',updatedAt=Date.now();
 // Only replace the previous clip after the new audio is valid and the write transaction succeeds.
 await db('recordings','put',{id,bytes,mime,kind:'story-voice',updatedAt});recordings.set(id,{id,blob,kind:'story-voice',mime,updatedAt});
}
async function toggleStoryRecording(){const id=storyRecordId();if(!id||!canRecordStory())return;
 if(storyMic?.state==='recording'&&storyMic.id===id)return void finishStoryRecording(true);
 if(storyMic||storyFileBusy)return;stopStoryPlayback();stopVoice();
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return void syncStoryRecorder('Микрофон недоступен. Добавь запись из диктофона.');
 const r={id,state:'permission',timer:0,stopTimer:0,stream:null,rec:null,discard:false,chunks:[]};storyMic=r;syncStoryRecorder();
 try{
  storySessionType('play-and-record');r.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
  if(storyMic!==r||storyRecordId()!==id||!canRecordStory()||!await storyVisible()||storyMic!==r||storyRecordId()!==id){storyTracksOff(r.stream);if(storyMic===r){storyMic=null;storySessionType('auto');syncStoryRecorder('Микрофон закрыт. Нажми «Записать» ещё раз.')}return}
  r.rec=makeStoryRecorder(r.stream);r.rec.ondataavailable=ev=>{if(ev.data?.size)r.chunks.push(ev.data)};
  r.rec.onerror=()=>failStoryRecording(r,'Не удалось записать звук. Прежняя запись сохранена.');
  r.rec.onstop=async()=>{clearInterval(r.timer);clearTimeout(r.stopTimer);storyTracksOff(r.stream);if(storyMic!==r||r.discard)return;storySessionType('auto');
   try{const mime=r.chunks.find(x=>x.type)?.type||r.rec.mimeType||'audio/mp4',blob=new Blob(r.chunks,{type:mime});if(blob.size<100||Date.now()-r.started<220){storyMic=null;syncStoryRecorder('Запись слишком короткая. Попробуй ещё раз.');return}await retainStoryClip(r.id,blob);if(storyMic===r)storyMic=null;syncStoryRecorder()}
   catch{if(storyMic===r)storyMic=null;syncStoryRecorder('Не получилось сохранить или открыть новую запись. Прежняя запись сохранена.');}
  };
  r.rec.start();r.started=Date.now();r.state='recording';r.timer=setInterval(()=>Date.now()-r.started>=1000*STORY_RECORD_SECS?finishStoryRecording(true):syncStoryRecorder(),300);syncStoryRecorder();
 }catch(err){storyTracksOff(r.stream);if(storyMic===r){storyMic=null;storySessionType('auto');syncStoryRecorder(err?.name==='NotAllowedError'?'Нет доступа к микрофону. Разреши его в браузере или добавь аудио из диктофона.':'Микрофон не открылся. Добавь аудио из диктофона.')}}
}
function playStoryRecording(){if(storyPlayback){stopStoryPlayback();syncStoryRecorder();return}const clip=storyClip();if(!clip||storyMic||storyFileBusy)return;stopVoice();storySessionType('playback');
 const url=URL.createObjectURL(clip.record.blob),a=document.createElement('audio'),r={id:clip.id,audio:a,url};a.hidden=true;a.preload='auto';a.volume=1;a.muted=false;a.setAttribute('playsinline','');a.src=url;document.body.append(a);storyPlayback=r;girl?.classList.add('storyReading');
 const failed=()=>{if(storyPlayback===r){stopStoryPlayback();syncStoryRecorder('Не удалось воспроизвести запись. Можно перезаписать или добавить аудио.')}};
 a.onended=()=>{if(storyPlayback===r){stopStoryPlayback();syncStoryRecorder()}};a.onerror=failed;syncStoryRecorder();
 // Start in the original click handler, before any asynchronous work (required by iPhone Safari).
 try{const promise=a.play();promise?.catch(failed)}catch{failed()}
}
function storyRecorderToolbar(pane,nav){pane.dataset.recordId=storyRecordId();const box=el('span','storyVoiceControls');
 const mic=activityButton(storyMicIcon(),'Записать сказку',toggleStoryRecording,true);mic.classList.add('storyMic');
 const listen=activityButton(storyPlayIcon(),'Прослушать мою сказку',playStoryRecording,true);listen.classList.add('storyListen');
 const del=activityButton(svg(P('M47 48H113M59 49L63 119H98L103 49M71 48V34H91V48M75 64V105M87 64V105','none','#a0688d',5)),'Удалить запись',async()=>{const clip=storyClip();if(!clip||storyMic||storyFileBusy||!window.confirm(clip.legacy?'Удалить сохранённую запись этой страницы?':'Удалить сохранённую запись сказки?'))return;stopStoryPlayback();try{await db('recordings','delete',clip.id);recordings.delete(clip.id);syncStoryRecorder()}catch{syncStoryRecorder('Не получилось удалить запись.')}},true);del.classList.add('storyDelete');
 const input=el('input');input.type='file';input.accept='audio/*,.m4a,.mp4,.mp3,.wav,.ogg,.webm,.aac';input.hidden=true;
 const imp=el('button','storyImport');imp.type='button';imp.textContent='Добавить аудио из диктофона';imp.addEventListener('click',()=>{if(!storyMic&&!storyFileBusy){stopStoryPlayback();input.value='';input.click()}});
 input.addEventListener('change',async()=>{const file=input.files?.[0],id=pane.dataset.recordId;if(!file||!id||storyMic||storyFileBusy)return;const mime=storyFileMime(file);if(file.size<100||file.size>STORY_FILE_MAX||!mime?.startsWith('audio/'))return void syncStoryRecorder('Выбери аудиофайл до 20 МБ.');storyFileBusy=true;syncStoryRecorder();try{await retainStoryClip(id,file.type===mime?file:new Blob([file],{type:mime}));storyFileBusy=false;syncStoryRecorder()}catch{storyFileBusy=false;syncStoryRecorder('Не получилось открыть аудиофайл. Прежняя запись сохранена.')}});
 const status=el('small','storyVoiceStatus');status.setAttribute('role','status');nav.prepend(imp);box.append(mic,listen,del,nav,status,input);pane.append(box)
}
addEventListener('pagehide',stopStoryVoice);document.addEventListener('visibilitychange',()=>{if(document.hidden){stopStoryPlayback();if(storyMic?.state==='recording')finishStoryRecording(true)}else syncStoryRecorder()});
''' +s[end:]
replace('function displayStoryPage(){const e=storyState,t=e.tale;if(!t)return;stopStoryVoice(),removeStoryBook();', 'function displayStoryPage(){const e=storyState,t=e.tale;if(!t)return;continueStoryVoice(),removeStoryBook();')
# Visual labels are explicit, with the old integrated page-navigation arrangement preserved.
css=r'''<style id="castleStoryVoiceV551">
.storyVoiceControls .storyMic,.storyVoiceControls .storyListen{width:auto!important;min-width:76px!important;display:inline-flex!important;align-items:center;justify-content:center;gap:3px;padding:3px 6px!important;flex:none;height:42px!important;max-width:100%;font-size:12px;line-height:1.05}
.storyVoiceControls .storyMic svg,.storyVoiceControls .storyListen svg{width:21px;height:21px;flex:none}
.storyVoiceLabel{color:#76536e;font-weight:650;white-space:nowrap;pointer-events:none}
.storyVoiceControls .storyVoiceStatus{flex:1 0 100%;font-size:12px;min-height:14px}
.storyVoiceControls .storyImport{display:block;width:auto;min-height:32px;height:32px;margin-right:auto;background:transparent;border:0;text-decoration:underline;text-underline-offset:2px;font-size:12px;padding:0 6px;max-width:100%}
.storyVoiceControls .storyImport:disabled{opacity:.42}
.storyVoiceControls .storyNav{display:flex;flex:1 0 100%;gap:3px;align-items:center;justify-content:flex-end}.storyVoiceControls .storyNav button:first-child{margin-left:0}
@media(max-width:550px){.storyVoiceControls{justify-content:flex-start}.storyVoiceControls .storyNav{display:flex;flex:1 0 100%;gap:3px;justify-content:flex-end}.storyVoiceControls .storyNav .actionIcon{height:36px!important;min-width:38px!important;width:38px!important}.storyVoiceControls .storyVoiceStatus{order:1}.storyVoiceControls .storyImport{order:0}.storyVoiceControls .storyMic,.storyVoiceControls .storyListen{font-size:12px}.storyPage{max-height:74%;overflow:auto;overscroll-behavior:contain}}
</style>'''
replace('</body></html>',css+'\n</body></html>')
f.write_text(s)
