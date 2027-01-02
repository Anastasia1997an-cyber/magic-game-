/* Local-only action voice book; permissions are requested exclusively on Record. */
(()=>{'use strict';if(!window.CastlePlaytestR34)return;
const ui=window.CastleLifeR39,prefix='action-voice:r40:',runtime=new Map();let view=null,rec=null,playing=null,characterSpeaker=null,serial=0,lastAction=null,lastRoom=room?.id||'',lastPlayed=0,lastKey='',lastScope=room?.id||'',pendingRoomVoice=null;
const roomPrefix='room-voice:r58:',roomLimit=20,locationNames={'farm-r58':'Королевская ферма','dragon-garden-r58':'Сад дракона'};
function locationScope(){if(document.querySelector('#castleFarmDialogR57[open]'))return 'farm-r58';if(document.querySelector('.dragonQuestDialog[open]'))return 'dragon-garden-r58';return room.id}
function locationSubject(subject){return subject==='location'||subject.startsWith('location:')}
function locationId(v=view){if(!v)return '';return v.subject.value==='location'?v.room:v.subject.value.slice('location:'.length)}
const roomVoiceKey=id=>roomPrefix+id;const roomAutoKey=id=>'roomVoiceR58.auto:'+id;
function selectedAutoDefault(v=view){return !!v&&!locationSubject(v.subject.value)}
const common={walk:['Прогуляться','Куда же пойдём?'],wall:['Потрогать стену','Какой красивый узор!'],window:['Посмотреть в окно','Посмотри, как красиво за окном!'],'pet.stroke':['Погладить питомца','Какой ты мягкий!'],'pet.hug':['Обнять питомца','Обнимашки!'],'pet.tickle':['Пощекотать питомца','Хи-хи, как щекотно!'],'friend.hug':['Обнять друга','Как я рада тебя видеть!'],'friend.talk':['Поговорить с другом','Давай поиграем!'],'friend.five':['Дать пять','Ура! Дай пять!'],'object:sofa':['Сесть на диван','Ой, я устала. Отдохну немного!'],'object:chair':['Сесть на стул','Мне здесь удобно.'],'object:kchair':['Сесть за стол','Приятного аппетита!'],'object:books':['Достать книгу или рассказать сказку','Жили-были…'],'object:mobile':['Потрогать подвеску','Какие красивые звёздочки!'],'object:flowers':['Понюхать цветы','Как красиво пахнет!'],'object:vase':['Понюхать цветы в вазе','Какой аромат!'],'object:plant':['Потрогать растение','Какой красивый листочек!'],'object:mirror':['Посмотреть в зеркало','Какой сегодня красивый наряд!'],'object:globe':['Покрутить глобус','Куда отправимся?'],'object:kitchencab':['Открыть шкаф на кухне','Интересно, что мы приготовим?'],'object:bathcab':['Открыть шкафчик в ванной','Пора умываться!'],'object:petcab':['Открыть шкафчик питомцев','Будем заботиться о зверятах!'],'object:chest':['Открыть сундук','Что же внутри?'],'object:bed':['Лечь спать','Спокойной ночи!'],'object:clock':['Посмотреть на часы','Ой, уже столько времени!'],'object:swing':['Покачаться на качелях','Выше, ещё выше!'],'object:slide':['Прокатиться с горки','Вот это весело!'],'object:fountain':['Потрогать фонтан','Слышишь, как журчит вода?'],'toy.horse':['Сесть на игрушечного пони','И-го-го, поехали!'],'toy.play':['Поиграть с игрушкой','Как здорово!'],'cabinet:school-display':['Открыть витрину','Какие интересные приборы!'],'cabinet:school-left':['Открыть шкаф с картами','Где мы сегодня побываем?'],'cabinet:school-right':['Открыть шкаф с книгами','Хочу ещё почитать!'],'cabinet:art-top':['Открыть ящик с карандашами','Будем рисовать!'],'cabinet:art-middle':['Открыть ящик с кисточками','Какую кисточку выбрать?'],'cabinet:art-bottom':['Открыть ящик с красками','Сегодня нарисую радугу!'],'cabinet:living-drawer':['Открыть ящик книжного шкафа','Что здесь спряталось?'],'cabinet:nursery':['Открыть шкафчик Эллы','Сейчас всё приготовлю.'],'object:wardrobe':['Открыть гардероб','Какое платье надеть?'],'object:vanity':['Открыть ящик косметики','Наведём красоту!'],'studio:art':['Рисовать','Сегодня я художница!'],'studio:sound':['Музицировать','Давай сочиним музыку!'],'studio:school':['Учиться','Хочу узнать что-то новое!'],'studio:kitchen':['Готовить','Приготовим что-нибудь вкусное!']};
Object.assign(common,{'ella:food':['Покормить Эллу','Кушай, малышка!'],'ella:pacifier':['Дать соску Элле','Вот твоя сосочка.'],'ella:bath':['Искупать Эллу','Плюх-плюх, купаемся!'],'ella:clean':['Умыть Эллу','Какая чистенькая!'],'ella:hug':['Обнять Эллу','Моя хорошая!'],'ella:play':['Поиграть с Эллой','Ку-ку!'],'ella:sleep':['Уложить Эллу спать','Спи, моя малышка.']});
const windows=new Set(['living','bedroom','wardrobe','art','sound','school','kitchen','pillows','nursery','bathroom','home']);
const key=(id,r=room.id)=>prefix+r+':'+id;
const charPrefix='character-voice:r45:', nativePetModes=new Set(['hello','eat','sleep','run']);
const voicesByLook={cat:'Мяу-мяу!',dog:'Гав-гав!',rabbit:'Пи-и!',sheep:'Бе-е-е!',pony:'И-го-го!',horse:'И-го-го!',unicorn:'Фр-р!',dragon:'Р-р-р!'};
const petActions={
  hello:['Зов и приветствие','Издай свой звук приветствия.'],
  hug:['Обнимашки','Мне так хорошо!'],
  stroke:['Поглаживание','М-м, как приятно!'],
  tickle:['Щекотание','Хи-хи, щекотно!'],
  grumpy:['Ревную / прошу обнять','И меня обними!'],
  eat:['Когда кушает','Ням-ням!'],
  sleep:['Когда спит','Тихо сопит…'],
  run:['Когда бегает во дворе','Ух, как весело!']
};
// The garden dragon has its own persistent voice identity throughout all growth stages.
const dragonActions={hello:['Приветствие','Придумай голос дракончика: привет!'],hug:['Обнимашки','Мне тепло рядом с тобой.'],stroke:['Поглаживание','Мур-р, как приятно!'],kiss:['Поцелуй','Милая подружка!'],tickle:['Щекотание','Хи-хи, щекотно!'],grumpy:['Обида','Я немножко обиделся.'],happy:['Радость','Ура!'],eat:['Еда','Ням-ням!'],drink:['Питьё','Как вкусно!'],sleep:['Сон','Тихо сопит…'],bed:['Возврат в лежанку','Пора отдохнуть.'],wake:['Пробуждение','Доброе утро!'],walk:['Прогулка','Побежали гулять!'],run:['Бег','Как весело!'],play:['Игра','Давай поиграем!'],practice:['Учиться летать','Крылышки, вперёд!'],encourage:['Поддержка','У меня получится!'],talk:['Разговор','Привет, подружка!'],tap:['Стук в яйце','Тук-тук!'],hatch:['Вылупление','Привет, мир!'],warm:['Согревание яйца','Тепло и уютно.'],listen:['Прислушаться','Я тут!'],cover:['Укрыть','Спокойной ночи!'],rest:['Отдых','Тихо и спокойно.'],nestcare:['Уход за гнездом','Как уютно!'],song:['Песенка','Твой собственный голос.']};
const friendActions={talk:['Разговор с подружкой','Как здорово, что мы вместе!'],hug:['Обнимашки','Как я рад(а) тебя видеть!'],five:['Дать пять','Ура! Дай пять!']};
function characterKey(type,id,action){return type==='pet'&&nativePetModes.has(action)?petSoundKey(id,action):charPrefix+type+':'+id+':'+action}
function characterAutoKey(type,id,action){return type==='pet'&&nativePetModes.has(action)?petSoundKey(id,action).replace('pet-sound:','pet-sound-auto:'):'characterVoiceR45.auto:'+type+':'+id+':'+action}
function characterEntry(type,id,action){return recordings.get(characterKey(type,id,action))}
function characterBlob(type,id,action){if(!prefs.fx||prefs.speech||!json(characterAutoKey(type,id,action),true)||document.hidden||visiting())return null;const b=characterEntry(type,id,action)?.blob;return b?.size?b:null}
function characterDuration(type,id,action){return characterEntry(type,id,action)?.duration||4}
function selectionKey(v=view,action=v?.sel.value){if(!v)return '';const subject=v.subject.value;if(locationSubject(subject))return roomVoiceKey(locationId(v));if(subject==='hero')return key(action,v.room);const [type,id]=subject.split(':');return characterKey(type,id,action)}
function selectionAuto(v=view){if(!v||v.subject.value==='hero')return 'actionVoiceR40.auto';if(locationSubject(v.subject.value))return roomAutoKey(locationId(v));const [type,id]=v.subject.value.split(':');return characterAutoKey(type,id,v.sel.value)}
function selectionSeconds(v=view){if(!v||v.subject.value==='hero')return 8;if(locationSubject(v.subject.value))return roomLimit;return v.subject.value.startsWith('pet:')&&nativePetModes.has(v.sel.value)?4:8}
function subjects(){const m=new Map([['hero','Героиня · действия в комнате'],['location','🎙 Вся комната · '+room.title]]);for(const [id,title] of Object.entries(locationNames))m.set('location:'+id,'🎙 Локация · '+title);for(const p of pets){m.set('pet:'+p.id,'🐾 '+word(p.id));}for(const id of friendKnown()){m.set('friend:'+id,'♡ '+friendDisplayName(id))}if(window.CastleDragonQuest?.gardenUnlocked||window.CastlePlaytestR34)m.set('dragon:garden-dragon','🐉 Дракончик · сад');return m}
function subjectChoices(subject){if(subject==='hero')return choicesForRoom();if(locationSubject(subject))return new Map([['room',['Рассказ или звук всей локации','Расскажи о комнате или запиши собственную атмосферу — до 20 секунд. Можно слушать вручную или включить один раз при входе.']]]);const [type,id]=subject.split(':');if(type==='friend')return new Map(Object.entries(friendActions));if(type==='dragon')return new Map(Object.entries(dragonActions));const p=pets.find(x=>x.id===id),m=new Map(Object.entries(petActions));m.set('hello',['Зов и приветствие',voicesByLook[p?.look]||'Придумай звук питомца!']);return m}
function refill(){if(!view)return;const {subject,sel}=view;view.map=subjectChoices(subject.value);sel.replaceChildren();for(const [id,m] of view.map){const opt=el('option');opt.value=id;opt.textContent=m[0];sel.append(opt)}if(subject.value==='hero'&&lastAction?.room===view.room&&view.map.has(lastAction.id))sel.value=lastAction.id;view.auto.checked=json(selectionAuto(),selectedAutoDefault());cancelPlayback();update()}

const saved=(id,r=room.id)=>recordings.get(key(id,r))?.blob;
function has(id){return !!saved(id)?.size&&prefs.fx&&!prefs.speech&&json('actionVoiceR40.auto',true)}
function cancelPlayback(){serial++;characterSpeaker=null;const x=playing;playing=null;if(!x)return;try{x.node?.stop();x.node?.disconnect();x.gain?.disconnect()}catch{}try{x.audio?.pause();x.audio?.removeAttribute('src');x.audio?.load()}catch{}if(x.url)URL.revokeObjectURL(x.url)}
function playbackAllowed(token,roomAt,preview,scopeAt=locationScope()){
 if(token!==serial||room.id!==roomAt||(!preview&&locationScope()!==scopeAt)||document.hidden||window.CastlePlatformEmbedPaused?.()===true)return false;
 return preview?(currentPanel==='r40ActionVoice'):!!prefs.fx&&!prefs.speech&&!visiting()&&!roomTransition&&shade.hidden;
}
async function play(blob,preview=false){
 if(!blob?.size)return false;
 cancelPlayback();const token=serial,roomAt=room.id,scopeAt=locationScope();
 if(!playbackAllowed(token,roomAt,preview,scopeAt))return false;
 playing={pending:true,room:roomAt,scope:scopeAt,preview};let ctx=getAudio();
 if(!preview&&ctx?.state==='running'){
  try{
   const bytes=await blob.arrayBuffer(),buffer=await ctx.decodeAudioData(bytes);
   if(!playbackAllowed(token,roomAt,false,scopeAt)){if(token===serial)cancelPlayback();return false;}
   const node=ctx.createBufferSource(),gain=ctx.createGain();node.buffer=buffer;gain.gain.value=.86;node.connect(gain);gain.connect(ctx.destination);
   playing={node,gain,room:roomAt,scope:scopeAt,preview:false};
   node.onended=()=>{if(playing?.node===node){playing=null;characterSpeaker=null}try{node.disconnect();gain.disconnect()}catch{}};
   node.start();return true;
  }catch{}
 }
 // A failed decode may finish after a new scene or a pause. Never let the HTML audio fallback escape its originating context.
 if(!playbackAllowed(token,roomAt,preview,scopeAt)){if(token===serial)cancelPlayback();return false}
 const url=URL.createObjectURL(blob),audio=new Audio(url);audio.volume=.9;audio.setAttribute('playsinline','');
 playing={audio,url,room:roomAt,scope:scopeAt,preview};
 audio.onended=audio.onerror=()=>{if(playing?.audio===audio)cancelPlayback()};
 try{await audio.play();if(!playbackAllowed(token,roomAt,preview,scopeAt)){if(playing?.audio===audio)cancelPlayback();return false}return true}
 catch{if(playing?.audio===audio)cancelPlayback();return false}
}
function characterEvent(type,id,action){if(!shade.hidden||roomTransition||document.hidden||visiting())return false;const b=characterBlob(type,id,action);if(!b)return false;window.CastlePetVoiceR44?.stop();if(playingPetClip&&!playingPetClip.preview)stopPetAudio();window.CastlePetFoley?.stop?.();friendStopVoice();try{speechSynthesis.cancel()}catch{}play(b);characterSpeaker={type,id};return true}
function cancelCharacterPlayback(type,id){if(characterSpeaker?.type===type&&(!id||characterSpeaker.id===id))cancelPlayback()}
function event(id,label=null){if(!id||visiting()||!shade.hidden||roomTransition||document.hidden||prefs.speech)return false;const meta=common[id]||[label||id,'Придумай свою реплику.'];const rid=room.id;lastAction={id,room:rid};if(!runtime.has(rid))runtime.set(rid,new Map());runtime.get(rid).set(id,meta);
 if(!has(id)){
  // Physical Foley plays only when there is no recorded action voice.
  // Keep the false return so existing visual and spoken reactions continue.
  const contact={'friend.hug':'hug','friend.kiss':'kiss','friend.five':'five','ella:hug':'hug','ella:kiss':'kiss','hero.hug':'hug','hero.kiss':'kiss'}[id];
  if(contact)window.CastleContactSoundR53?.play(contact);
  return false
 }
 window.CastleContactSoundR53?.stop();
 // A specific pet voice has priority over the shared heroine cue when
 // both apply to the same contact. Otherwise the heroine cue is unchanged.
 if(id.startsWith('pet.')){const v=window.CastlePetVoiceR44;if(v?.hasDirectCustom?.(id.slice(4)))return true;v?.stopDirect?.()}
 const k=key(id);if(lastKey===k&&performance.now()-lastPlayed<900)return true;lastKey=k;lastPlayed=performance.now();play(saved(id));return true}
function choicesForRoom(){const map=new Map([['walk',common.walk],['wall',common.wall]]);if(windows.has(room.id))map.set('window',common.window);
 for(const n of stage.querySelectorAll('[data-word]')){const k=n.dataset.word;if(!k||n.dataset.pet||!common['object:'+k])continue;map.set('object:'+k,common['object:'+k])}
 if(actors.size||pets.length){for(const k of ['pet.stroke','pet.hug','pet.tickle'])map.set(k,common[k])}
 if(friendKnown().length){for(const k of ['friend.hug','friend.talk','friend.five'])map.set(k,common[k])}
 const roomItems={living:['object:sofa','object:books','cabinet:living-drawer'],bedroom:['object:mobile','object:bed'],pillows:['toy.horse','toy.play','object:chest'],wardrobe:['object:wardrobe','object:vanity','object:mirror'],nursery:['cabinet:nursery','ella:food','ella:pacifier','ella:bath','ella:clean','ella:hug','ella:play','ella:sleep'],school:['object:globe','cabinet:school-display','cabinet:school-left','cabinet:school-right'],art:['cabinet:art-top','cabinet:art-middle','cabinet:art-bottom'],sound:[],kitchen:['object:kitchencab','object:kchair'],bathroom:['object:bathcab','object:petcab']};
 for(const k of roomItems[room.id]||[])map.set(k,common[k]);for(const [k,v] of runtime.get(room.id)||[])map.set(k,v);
 for(const [id,r] of recordings){if(id.startsWith(prefix+room.id+':')){const k=id.slice((prefix+room.id+':').length);map.set(k,common[k]||[r.label||k,'Придумай свою реплику.'])}}
 return map}
function tracksOff(s){try{s?.getTracks?.().forEach(t=>t.stop())}catch{}}
function update(msg){if(!view||currentPanel!=='r40ActionVoice')return;const busy=!!rec||!!view.importing,recording=rec?.state==='recording',blob=recordings.get(selectionKey())?.blob;view.subject.disabled=busy;view.sel.disabled=busy;view.auto.disabled=busy;view.file.disabled=busy;view.file.previousElementSibling?.classList.toggle('disabled',busy);view.record.disabled=busy&&!recording;view.record.textContent=recording?'■ Стоп':'● Записать';view.record.setAttribute('aria-label',view.record.textContent);view.listen.disabled=busy||!blob?.size;view.remove.disabled=busy||!blob?.size;view.prompt.textContent=view.map.get(view.sel.value)?.[1]||'';if(view.autoText)view.autoText.textContent=locationSubject(view.subject.value)?'Озвучивать один раз при входе':'Озвучивать автоматически';view.status.textContent=msg??(recording?'Запись… '+Math.max(0,rec.seconds-Math.floor((Date.now()-rec.start)/1000))+' сек.':blob?.size?'Запись сохранена на этом устройстве.':'Нет записи. Нажми «Записать».');
 view.sel.querySelectorAll('option').forEach(o=>{const name=view.map.get(o.value)?.[0]||o.value;o.textContent=(recordings.get(selectionKey(view,o.value))?.blob?.size?'✓ ':'')+name})}
function metadataDuration(blob){return new Promise(resolve=>{const a=new Audio(),url=URL.createObjectURL(blob);let timer,done=false;const finish=n=>{if(done)return;done=true;clearTimeout(timer);a.onloadedmetadata=a.onerror=null;a.removeAttribute('src');try{a.load()}catch{}URL.revokeObjectURL(url);resolve(Number.isFinite(n)&&n>0?n:0)};a.preload='metadata';a.onloadedmetadata=()=>finish(a.duration);a.onerror=()=>finish(0);timer=setTimeout(()=>finish(0),4500);a.src=url})}
async function retain(id,blob,label,capturedSeconds=0){if(!blob?.size||blob.size>3*1024*1024)throw Error('Размер');await storyVerifyClip(blob);const bytes=await blob.arrayBuffer(),mime=blob.type||'audio/mp4',updatedAt=Date.now(),kind=id.startsWith('pet-sound:')?'pet-sound':id.startsWith(charPrefix)?'character-voice':'action-voice';let duration=0;
 try{const ctx=getAudio();if(ctx)duration=(await ctx.decodeAudioData(bytes.slice(0))).duration}catch{}
 if(!duration&&id.startsWith(charPrefix+'pet:'))throw Error('Этот формат звука не поддерживается.');
 if(!Number.isFinite(duration)||duration<=0)duration=await metadataDuration(blob);
 // A verified, freshly recorded MediaRecorder stream may have no duration metadata on iOS. Only the local measured capture duration is trusted; imports cannot use this fallback.
 if((!Number.isFinite(duration)||duration<=0)&&Number.isFinite(capturedSeconds)&&capturedSeconds>0)duration=capturedSeconds;
 const max=id.startsWith('pet-sound:')?4:id.startsWith(roomPrefix)?roomLimit:8;if(!Number.isFinite(duration)||duration<=0||duration>max+.35)throw Error('Длительность записи');
 await db('recordings','put',{id,bytes,mime,kind,label,updatedAt,duration});if(kind==='pet-sound')forgettingPetClip(id);recordings.set(id,{id,blob,mime,kind,label,updatedAt,duration})}
function cancelRec(){const r=rec;rec=null;if(!r)return;clearInterval(r.timer);clearTimeout(r.deadline);r.discard=true;try{if(r.rec?.state==='recording')r.rec.stop()}catch{}tracksOff(r.stream);storySessionType('auto')}
function stopRec(){const r=rec;if(!r||r.state!=='recording')return;clearInterval(r.timer);r.stopAt=Date.now();r.state='saving';update('Сохраняю…');try{r.rec.stop();r.deadline=setTimeout(()=>{if(rec===r){cancelRec();update('Не удалось сохранить; предыдущая запись осталась.')}},10000)}catch{cancelRec();update('Не удалось завершить запись.')}}
async function startRec(){if(rec?.state==='recording')return stopRec();if(rec||!view||currentPanel!=='r40ActionVoice')return;cancelPlayback();
 if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){update('Микрофон недоступен. Можно выбрать файл из Диктофона.');return}
 if(castMic||storyMic){update('Закрой другую запись.');return}
 const r={state:'permission',view,id:selectionKey(),seconds:selectionSeconds(),label:view.map.get(view.sel.value)?.[0],parts:[],stream:null,rec:null};rec=r;update('Разреши доступ к микрофону.');
 try{storySessionType('play-and-record');r.stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
 if(rec!==r||view!==r.view||currentPanel!=='r40ActionVoice'||document.hidden||window.CastlePlatformEmbedPaused?.()===true){tracksOff(r.stream);if(rec===r)cancelRec();return}
 r.rec=makeStoryRecorder(r.stream);r.rec.ondataavailable=e=>{if(e.data?.size)r.parts.push(e.data)};r.rec.onerror=()=>{if(rec===r){cancelRec();update('Ошибка записи. Предыдущая запись сохранена.')}};
 r.rec.onstop=async()=>{clearInterval(r.timer);clearTimeout(r.deadline);tracksOff(r.stream);storySessionType('auto');if(rec!==r||r.discard)return;try{const blob=new Blob(r.parts,{type:r.parts.find(x=>x.type)?.type||r.rec.mimeType||'audio/mp4'});if(Date.now()-r.start<250||blob.size<100)throw Error('Короткая');await retain(r.id,blob,r.label,(r.stopAt-r.start)/1000);if(rec===r)rec=null;if(view===r.view)update(r.id.startsWith(roomPrefix)?'Готово! Запись локации сохранена.':'Готово! Реплика сохранена.')}catch{if(rec===r)rec=null;update('Не удалось сохранить. Попробуй ещё раз.')}};
 r.rec.start();r.start=Date.now();r.state='recording';r.timer=setInterval(()=>Date.now()-r.start>=r.seconds*1000?stopRec():update(),250);update();
 }catch(e){if(rec===r)cancelRec();tracksOff(r.stream);update(e.name==='NotAllowedError'?'Нет доступа к микрофону. Разреши его в браузере или добавь файл.':'Микрофон не открылся. Можно добавить файл из Диктофона.')}
}
function open(preselectSubject=null,preselectAction=null){if(visiting()||roomTransition||document.hidden)return false;cancelPlayback();const rid=room.id;openPanel('r40ActionVoice',preselectSubject==='dragon:garden-dragon'?'Голос дракончика':'Мои реплики · '+room.title);ignoreOpeningRelease=true;
 const box=el('section','r40ActionVoiceBox'),intro=el('p','r40ActionVoiceIntro');intro.textContent='Выбери всю комнату, отдельное действие или голос персонажа. Запиши свою фразу, рассказ или звук. Записи остаются только на твоём устройстве.';
 const subject=el('select','r40ActionSelect');subject.setAttribute('aria-label','Что озвучить');for(const [id,name] of subjects()){const o=el('option');o.value=id;o.textContent=name;subject.append(o)}
 const subjectLabel=el('label','r45VoiceField');subjectLabel.append(document.createTextNode('Что озвучить?'),subject);
 const sel=el('select','r40ActionSelect');sel.setAttribute('aria-label','Выбрать действие для реплики');const actionLabel=el('label','r45VoiceField');actionLabel.append(document.createTextNode('Когда звучит?'),sel);
 const prompt=el('p','r40ActionPrompt'),status=el('p','hint');status.setAttribute('role','status');const row=el('div','r40VoiceActions'),record=plain('● Записать',startRec),listen=plain('▷ Слушать',()=>play(recordings.get(selectionKey())?.blob,true)),remove=plain('Удалить запись',async()=>{const id=selectionKey();if(id.startsWith('pet-sound:'))forgettingPetClip(id);await db('recordings','delete',id);recordings.delete(id);cancelPlayback();update('Запись удалена.')});
 const file=el('input');file.type='file';file.id='r40ActionVoiceFile';file.className='r40ActionFile';file.accept='audio/*,.m4a,.mp3,.wav,.aac,.ogg,.webm';file.setAttribute('aria-label','Добавить файл диктофона');file.addEventListener('change',async()=>{const f=file.files?.[0];if(!f)return;const origin=view;if(!origin||origin.importing){file.value='';return}const id=selectionKey(origin),label=origin.map.get(sel.value)?.[0],max=selectionSeconds(origin);origin.importing=true;update('Проверяю запись…');try{const blob=new Blob([f],{type:storyFileMime(f)||'audio/mp4'});await retain(id,blob,label);if(view===origin)update('Файл сохранён.')}catch{if(view===origin)update('Не удалось открыть: до '+max+' сек. и 3 МБ.')}finally{origin.importing=false;file.value='';if(view===origin){const msg=origin.status.textContent;update(msg)}}});
 const check=el('input');check.type='checkbox';check.onchange=()=>{putJSON(selectionAuto(),check.checked);if(!check.checked){cancelPlayback();window.CastlePetVoiceR44?.stop();if(playingPetClip)stopPetAudio()}};const auto=el('label','r40VoiceAuto'),autoText=document.createTextNode('Озвучивать автоматически');auto.append(check,autoText);sel.onchange=()=>{cancelPlayback();check.checked=json(selectionAuto(),selectedAutoDefault());update()};subject.onchange=refill;
 const importLabel=el('label','r40ActionImport');importLabel.htmlFor=file.id;importLabel.textContent='Добавить из диктофона';row.append(record,listen,remove);box.append(intro,subjectLabel,actionLabel,prompt,row,importLabel,file,auto,status);panel.append(box);view={map:new Map(),room:rid,subject,sel,prompt,status,record,listen,remove,file,auto:check,autoText};
 onPanelClose=()=>{cancelRec();cancelPlayback();view=null};if(typeof preselectSubject==='string'&&[...subject.options].some(o=>o.value===preselectSubject))subject.value=preselectSubject;refill();if(typeof preselectAction==='string'&&view.map.has(preselectAction)){sel.value=preselectAction;check.checked=json(selectionAuto(),selectedAutoDefault());update()}return true
}
const mic=makeButton('icon r40RoomMic','Мои реплики этой комнаты','<svg viewBox="0 0 32 32" width="21" height="21" aria-hidden="true"><rect x="11" y="4" width="10" height="17" rx="5" fill="#d891b4" stroke="#92516d" stroke-width="1.7"/><path d="M7 16v2a9 9 0 0 0 18 0v-2M16 27v3m-5 0h10" fill="none" stroke="#92516d" stroke-linecap="round" stroke-width="2"/></svg>',open);
// Room voice editor is available through the existing bottom microphone (#cast), not a floating control over navigation.
// Existing microphone also offers a route to the action book, without replacing voice scenes.
const oldCast=castMenu;document.querySelector('#cast').onclick=()=>{oldCast();if(currentPanel==='cast'){const b=plain('✦ Мои реплики этой комнаты',open),whole=plain('🎙 Озвучить комнату / локацию',()=>open('location'));b.classList.add('r40VoiceShortcut');whole.classList.add('r40VoiceShortcut');panel.insertBefore(whole,panel.children[1]||null);panel.insertBefore(b,panel.children[1]||null)}};
setInterval(()=>{const scope=locationScope();if(room.id!==lastRoom){lastRoom=room.id;cancelPlayback();if(rec)cancelRec()}if(scope!==lastScope){lastScope=scope;cancelPlayback();pendingRoomVoice={id:scope,room:room.id,until:Date.now()+5000}}mic.hidden=visiting()||roomTransition||!shade.hidden;if(playing&&!playbackAllowed(serial,playing.room,playing.preview===true,playing.scope))cancelPlayback();if(pendingRoomVoice){const p=pendingRoomVoice;if(Date.now()>p.until||document.hidden||visiting()||window.CastlePlatformEmbedPaused?.()===true||!prefs.fx||prefs.speech){pendingRoomVoice=null}else if(p.room===room.id&&p.id===scope&&!roomTransition&&shade.hidden&&!rec&&!castMic&&!storyMic&&!playing&&json(roomAutoKey(scope),false)){const blob=recordings.get(roomVoiceKey(scope))?.blob;pendingRoomVoice=null;if(blob?.size){window.CastlePetVoiceR44?.stop();if(playingPetClip&&!playingPetClip.preview)stopPetAudio();window.CastlePetFoley?.stop?.();play(blob)}}}},300);
addEventListener('pagehide',()=>{pendingRoomVoice=null;cancelRec();cancelPlayback()});document.addEventListener('visibilitychange',()=>{if(document.hidden||window.CastlePlatformEmbedPaused?.()===true){pendingRoomVoice=null;cancelRec();cancelPlayback();update('Запись остановлена.') }});
const oldPlay=playWith;const handled=new Set(['sofa','chair','kchair','flowers','vase','plant','mobile','mirror','clock','books','table','fountain','drum','birdhouse','pond','teapot','jam','tree','grass','lamp','kitchencab','bathcab','petcab','chest']);
playWith=function(n){const k=n?.dataset?.word,allowed=!!k&&!n?.dataset?.pet&&!!common['object:'+k]&&!handled.has(k)&&window.CastleLifeR39?.safe();const result=oldPlay(n);if(allowed&&shade.hidden)event('object:'+k);return result};
// Native ambient pet recordings must not begin over a deliberate action recording.
const oldPetTick=tickPetSounds;tickPetSounds=function(t){if(playing||window.CastlePetVoiceR44?.busy?.())return;return oldPetTick(t)};
const oldPetRoutine=petRoutineSound;petRoutineSound=function(id,kind){if(playing||window.CastlePetVoiceR44?.busy?.())return false;return oldPetRoutine(id,kind)};
const oldPetGreeting=petGreetingSound;petGreetingSound=function(a,greet){if(playing||window.CastlePetVoiceR44?.busy?.())return;return oldPetGreeting(a,greet)};
window.CastleActionVoiceR40={event,has,open,playing:()=>!!playing,characterBlob,characterEvent,characterDuration,cancelPlayback,cancelCharacterPlayback};
})();
