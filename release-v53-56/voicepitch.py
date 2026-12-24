from pathlib import Path
import sys
f=Path(sys.argv[1])/'sound.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
replace('<div class="buttons"><button class="ctl primary" id="voiceRec">', '''<div class="voice-pitch voice-draft-pitch"><label for="voicePitch">Голос</label><output id="voicePitchVal" for="voicePitch">Настоящий</output><input id="voicePitch" type="range" min="0" max="100" step="1" value="0" aria-label="Голос от настоящего к мультяшному" aria-valuetext="Настоящий" disabled><div class="voice-pitch-endpoints" aria-hidden="true"><span>Настоящий</span><span>Мультяшный</span></div></div><div class="buttons"><button class="ctl primary" id="voiceRec">''')
replace('const every=[0,8],ratio=Math.pow(2,reg/12)*(1+tone*.045);','const every=[0,8],ratio=voicePitchRatio(id);')
replace('if(voice){ // Recorded sample is resampled into the animal\'s register and loop stays beat-aligned.', 'if(voice){ // User voice stays in its own register unless the chosen effect requests otherwise.')
replace('const speed=sr/rate*Math.pow(2,shift/12),clipLen=', 'const speed=sr/rate*(voice?voicePitchRatio(id):Math.pow(2,shift/12)),clipLen=')
replace('const voiceLevel=id=>clamp(Number.isFinite(voices.get(id)?.level)?voices.get(id).level:1.2,0,2);','''const voiceLevel=id=>clamp(Number.isFinite(voices.get(id)?.level)?voices.get(id).level:1.2,0,2);
/* STUDIO_OPTIONAL_VOICE_PITCH_V556 — no automatic animal voice detune.
   Pitch is a non-destructive preference on the clip, never rendered into stored PCM. */
const voicePitch=id=>id?.startsWith('voice-')?clamp(Number(voices.get(id)?.pitch)||0,0,100):0;
const voicePitchRatio=(id,value=voicePitch(id))=>Math.pow(2,clamp(Number(value)||0,0,100)*5.5/1200);
const pitchLabel=value=>value===0?'Настоящий':value===100?'Мультяшный':value+'%';
function updatePitchLabel(input,output){const value=Number(input.value);output.textContent=pitchLabel(value);input.setAttribute('aria-valuetext',pitchLabel(value));input.style.setProperty('--voice-slider-progress',value+'%');}
let voicePitchTimer=0;
function refreshVoicePitchTracks(){clearTimeout(voicePitchTimer);voicePitchTimer=0;if(playing)syncTracks(rows);}
function liveVoicePitch(id,value,commit=false){
 if(currentPreview?.id===id&&currentPreview.voiceRate&&audio)currentPreview.src.playbackRate.setTargetAtTime(voicePitchRatio(id,value),audio.currentTime,.035);
 if(id==='voice-draft')return;
 // Re-render only affected active musical tracks after the hand settles; all others keep playing.
 clearTimeout(voicePitchTimer);if(commit)refreshVoicePitchTracks();else voicePitchTimer=setTimeout(refreshVoicePitchTracks,130);
}''')
replace("const key=id+'|'+pet+'|'+bpm+'|'+Number(continuous);","const key=id+'|'+pet+'|'+bpm+'|'+Number(continuous)+'|'+voicePitch(id);")
replace("sources.set(i,{src,gain,id,continuous});","sources.set(i,{src,gain,id,continuous,pitch:voicePitch(id)});")
replace("sources.get(i)?.id===r.sound&&sources.get(i)?.continuous===continuous","sources.get(i)?.id===r.sound&&sources.get(i)?.continuous===continuous&&sources.get(i)?.pitch===voicePitch(r.sound)")
replace("signature=id+'|'+continuous+'|'+bpm;","signature=id+'|'+continuous+'|'+bpm+'|'+voicePitch(id);")
# A single voice preview always uses the untouched original PCM once, not the animal's loop arrangement.
replace('let b,duration;\n if(!continuous&&((REAL_ANIMALS.has(id)', '''let b,duration;const rawVoice=!continuous&&id.startsWith('voice-');
 if(rawVoice){const pcm=voices.get(id).pcm;b=audio.createBuffer(1,pcm.length,pcm.sampleRate);b.copyToChannel(pcm.data,0);duration=b.duration/voicePitchRatio(id);}
 else if(!continuous&&((REAL_ANIMALS.has(id)''')
replace('src.start(start);src.stop(start+duration);previews.push(src);currentPreview={id,gain:g,base:', 'if(rawVoice)src.playbackRate.value=voicePitchRatio(id);src.start(start);if(!rawVoice)src.stop(start+duration);previews.push(src);currentPreview={id,src,voiceRate:rawVoice,gain:g,base:')
replace('return {b,start,end:start+duration};','return {b,start,end:start+duration,rawVoice};')
replace('now>=previewPose.end||!previews.length','(!previewPose.rawVoice&&now>=previewPose.end)||!previews.length')
replace('t=p?now-startAt:q?now-q.start:0;',"t=p?now-startAt:q?(now-q.start)*(q.rawVoice&&currentPreview?.id===q.id?currentPreview.src.playbackRate.value:1):0;")
replace('async function rawVoicePreview(pcm,id,level){','async function rawVoicePreview(pcm,id,level,pitch=voicePitch(id)){')
replace("src.buffer=b;g.gain.value=.95*level;src.connect(g);g.connect(master);src.start();previews.push(src);currentPreview={id,gain:g,base:.95};","src.buffer=b;src.playbackRate.value=voicePitchRatio(id,pitch);g.gain.value=.95*level;src.connect(g);g.connect(master);src.start();previews.push(src);currentPreview={id,src,voiceRate:true,gain:g,base:.95};")
replace("title.textContent='Громкость каждой записи'","title.textContent='Мои записи · громкость и голос'")
replace("slider.onchange=async()=>{try{await voiceDB('readwrite',st=>st.put(s));}catch{status('Громкость изменена, но не удалось её сохранить.');}};","slider.onchange=async()=>{try{await voiceDB('readwrite',st=>st.put(s));}catch{status('Громкость изменена, но не удалось её сохранить.');}};")
replace("label.append(caption,slider,val);\n   const del=",'''label.append(caption,slider,val);
   caption.textContent='Громкость';caption.removeAttribute('aria-hidden');
   const pitchBox=document.createElement('div');pitchBox.className='voice-pitch';
   const pitchName=document.createElement('label');pitchName.textContent='Голос';pitchName.htmlFor='pitch-'+s.id;
   const pitchInput=document.createElement('input');pitchInput.type='range';pitchInput.id=pitchName.htmlFor;pitchInput.min=0;pitchInput.max=100;pitchInput.step=1;pitchInput.value=voicePitch(s.id);pitchInput.setAttribute('aria-label','Голос от настоящего к мультяшному: '+s.name);
   const pitchValue=document.createElement('output');pitchValue.htmlFor=pitchInput.id;updatePitchLabel(pitchInput,pitchValue);
   const endpoints=document.createElement('div');endpoints.className='voice-pitch-endpoints';endpoints.setAttribute('aria-hidden','true');for(const title of ['Настоящий','Мультяшный']){const text=document.createElement('span');text.textContent=title;endpoints.append(text);}
   pitchInput.oninput=()=>{s.pitch=+pitchInput.value;updatePitchLabel(pitchInput,pitchValue);liveVoicePitch(s.id,s.pitch);};
   pitchInput.onchange=async()=>{s.pitch=+pitchInput.value;updatePitchLabel(pitchInput,pitchValue);liveVoicePitch(s.id,s.pitch,true);try{await voiceDB('readwrite',st=>st.put(s));}catch{status('Эффект изменён, но не удалось его сохранить.');}};
   pitchBox.append(pitchName,pitchValue,pitchInput,endpoints);
   const del=''')
replace("slider.value=Math.round(voiceLevel(s.id)*100);slider.setAttribute","slider.value=Math.round(voiceLevel(s.id)*100);slider.style.setProperty('--voice-slider-progress',(+slider.value/2)+'%');slider.setAttribute")
replace("s.level=+slider.value/100;val.textContent=slider.value+'%';liveVoiceGain","s.level=+slider.value/100;val.textContent=slider.value+'%';slider.style.setProperty('--voice-slider-progress',(+slider.value/2)+'%');liveVoiceGain")
replace("$('voiceLevel').value=120;$('voiceLevelVal')","$('voiceLevel').value=120;$('voiceLevel').style.setProperty('--voice-slider-progress','60%');$('voiceLevelVal')")
replace("draftLevel=+e.target.value/100;$('voiceLevelVal')","draftLevel=+e.target.value/100;e.target.style.setProperty('--voice-slider-progress',(+e.target.value/2)+'%');$('voiceLevelVal')")
replace('line.append(name,listen,label,del);box.append(line);','line.append(name,listen,label,del,pitchBox);box.append(line);')
replace("level:clamp(Number.isFinite(x.level)?x.level:1.2,0,2),cat:'voice'","level:clamp(Number.isFinite(x.level)?x.level:1.2,0,2),pitch:clamp(Number(x.pitch)||0,0,100),cat:'voice'")
replace('dialogToken=0,draftLevel=1.2;','dialogToken=0,draftLevel=1.2,draftPitch=0;')
replace("function resetVoiceUI(){draftBlob=draftPCM=null;draftLevel=1.2;","function resetDraftPitch(){draftPitch=0;$('voicePitch').value=0;updatePitchLabel($('voicePitch'),$('voicePitchVal'));$('voicePitch').disabled=true;}\nfunction resetVoiceUI(){draftBlob=draftPCM=null;draftLevel=1.2;resetDraftPitch();")
replace('micStream=stream;draftBlob=draftPCM=null;const chunks=[];', '''micStream=stream;draftBlob=draftPCM=null;stopPreviews();resetDraftPitch();$('voiceLevel').disabled=true;$('voicePlay').disabled=true;$('voiceSave').disabled=true;const chunks=[];''')
replace("$('voiceLevel').disabled=false;$('voicePlay').disabled=false;","$('voiceLevel').disabled=false;$('voicePitch').disabled=false;$('voicePlay').disabled=false;")
replace("Послушай, настрой громкость и сохрани звук.","Послушай. Если хочешь, настрой громкость и голос.")
replace("$('voicePlay').onclick=async()=>{if(!draftPCM)return;try{await rawVoicePreview(draftPCM,'voice-draft',draftLevel);",'''$('voicePitch').oninput=e=>{draftPitch=+e.target.value;updatePitchLabel(e.target,$('voicePitchVal'));liveVoicePitch('voice-draft',draftPitch);};
$('voicePlay').onclick=async()=>{if(!draftPCM)return;try{await rawVoicePreview(draftPCM,'voice-draft',draftLevel,draftPitch);''')
replace('pcm:draftPCM,level:draftLevel,icon:', 'pcm:draftPCM,level:draftLevel,pitch:draftPitch,icon:')
replace('</style></head><body>', '''</style><style id="studioOptionalVoicePitchV556">
.voice-row .voice-pitch,.voice-draft-pitch{display:grid;grid-template-columns:1fr auto;align-items:center;gap:0 10px;min-width:0;border-top:1px solid #e8d2df;padding-top:7px;flex:1 0 100%;font-size:12px}
.voice-row .voice-pitch label,.voice-draft-pitch label{font-weight:700;color:#79526e;font-size:13px;margin:0}
.voice-pitch output{color:#8f6286;font-weight:700;white-space:nowrap;min-width:0;text-align:right;font-size:12px}
.voice-pitch input[type=range]{grid-column:1/-1;width:100%;min-width:0;min-height:44px;margin:0;padding:0;accent-color:#b77aaa;touch-action:pan-y;cursor:pointer}
.voice-pitch-endpoints{grid-column:1/-1;display:flex;justify-content:space-between;font-size:11px;color:#986a83;line-height:1.3}
.voice-draft-pitch{margin:0 0 10px;padding-top:5px;border-top:1px solid #ead3dc}
.voice-draft-pitch input[type=range]:disabled{opacity:.48;cursor:default}
.voice-pitch input[type=range],.voice-level input[type=range]{appearance:none;-webkit-appearance:none;background:transparent;outline-offset:3px}
.voice-pitch input[type=range]::-webkit-slider-runnable-track,.voice-level input[type=range]::-webkit-slider-runnable-track{height:7px;border-radius:20px;background:linear-gradient(to right,#c996bc 0%,#c996bc var(--voice-slider-progress,0%),#ecdce8 var(--voice-slider-progress,0%),#ecdce8 100%);box-shadow:inset 0 0 0 1px #e1c8da}
.voice-pitch input[type=range]::-webkit-slider-thumb,.voice-level input[type=range]::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:#c78bb8;border:2px solid #fff9f9;margin-top:-6.5px;box-shadow:0 1px 5px #ab719b55}
.voice-pitch input[type=range]::-moz-range-track,.voice-level input[type=range]::-moz-range-track{height:7px;border-radius:20px;background:#ecdce8}
.voice-pitch input[type=range]::-moz-range-progress,.voice-level input[type=range]::-moz-range-progress{height:7px;border-radius:20px;background:#c996bc}
.voice-pitch input[type=range]::-moz-range-thumb,.voice-level input[type=range]::-moz-range-thumb{width:17px;height:17px;border-radius:50%;background:#c78bb8;border:2px solid #fff9f9;box-shadow:0 1px 5px #ab719b55}
.voice-pitch input[type=range]:focus-visible,.voice-level input[type=range]:focus-visible{outline:2px solid #b77aaa;border-radius:12px}
@media (max-width:480px),(max-height:520px) and (max-width:950px){.voice-row .voice-pitch{grid-area:3/1/4/4}.voice-row .voice-level{gap:4px}.voice-draft-pitch{margin:0 0 5px}.voice-pitch input[type=range]{height:44px;min-height:44px}.dialog .voicebox{height:56px}}
</style></head><body>''')
f.write_text(s)
