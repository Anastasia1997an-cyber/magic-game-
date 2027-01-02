/* Separate test world: a shared radial action menu for every local NPC friend. */
(()=>{'use strict';if(!window.CastlePlaytestR34||!window.CastleLifeR39)return;
const ui=window.CastleLifeR39,root='./assets/playtest-friends-r39/',cache=new Map(),ids=['prince0','lady1','lady2','prince1','prince2'];let current=null,serial=0,voice=null;
const idOf=n=>n.matches('.ward33Lilia')?'lady1':n.dataset.id;
const valid=n=>!!n?.isConnected&&ids.includes(idOf(n))&&friendIsKnown(idOf(n))&&ui.safe()&&!n.matches('.guestHeld,.friendLifeSwing,.springGuest,.toyRidingHide');
const get=k=>{if(!cache.has(k)){const im=new Image();im.src=root+k+'.webp';cache.set(k,im)}return cache.get(k)};
const ready=im=>im?.complete&&im.naturalWidth;
function warm(n){const id=idOf(n);for(const k of ['hug','five','talk','laugh'])get(k+'-'+id)}
function pauseFriend(n,ms=12000){npcGuestFinishWalk();friendLifeClearJob(n);if(friendSwing?.node===n)friendLifeStopSwing();friendLifeNext=performance.now()+ms; if(toyRoom){toyRoom.npcBusyUntil=performance.now()+ms;npcNextTurn=performance.now()+ms}if(n.classList.contains('toyGuestSeated')){n.classList.remove('toyGuestSeated');delete n.dataset.seatPad;const spot=toyRoom?.spots?.[toyRoom.zone]?.[n.dataset.id];if(spot)setGuestSpot(n,...spot)}}
function stop(){serial++;if(voice){try{speechSynthesis.cancel()}catch{}voice=null}const old=current;current=null;if(!old)return;const stopped=window.CastleCostumeR55?.clearContact(old.hero,old.n);if(stopped&&old.hero?.classList.contains('r36ObjectTouch')){clearTimeout(old.hero.r36ObjectTouchTimer);old.hero.classList.remove('r36ObjectTouch')}window.CastleActionVoiceR40?.cancelCharacterPlayback('friend',idOf(old.n));for(const t of old.timers)clearTimeout(t);old.pair?.remove();old.face?.remove();old.n?.classList.remove('r39FriendHidden','r39FriendExpression');old.hero?.classList.remove('r38Paired','r39FriendTalk');if(old.hero)delete old.hero.dataset.r39Facing;friendLifeNext=performance.now()+900;if(toyRoom)toyRoom.npcBusyUntil=performance.now()+900}
function later(ms,fn){const c=current,ticket=serial;if(c)c.timers.push(setTimeout(()=>{if(current===c&&serial===ticket&&valid(c.n))fn()},ms))}
function exact(){try{const d=dressingData();return girl.dataset.outfit==='rose'&&!worldPreviewId()&&d.eyes==='natural'&&d.lips==='natural'&&['glasses','necklace','earrings','clip'].every(x=>d[x]==='none')}catch{return false}}
function pair(n,kind,side){const im=get(kind+'-'+idOf(n));if(!exact()||!ready(im))return false;
 const a=girl.querySelector('.piece')?.getBoundingClientRect()||girl.getBoundingClientRect(),b=n.getBoundingClientRect(),s=stage.getBoundingClientRect();
 const h=Math.min(Math.max(a.height,b.height),a.height*1.1),w=h*im.naturalWidth/im.naturalHeight,mid=(a.left+a.right+b.left+b.right)/4,y=Math.max(a.bottom,b.bottom);
 const picture=el('img','r39FriendPair');picture.src=im.src;picture.alt='';picture.style.cssText=`left:${(mid-s.left)/s.width*100}%;top:${(y-s.top)/s.height*100}%;height:${h/s.height*100}%;width:${w/s.width*100}%;--r39Flip:${side>0?-1:1}`;stage.append(picture);current.pair=picture;girl.classList.add('r38Paired');n.classList.add('r39FriendHidden');return true
}
function expression(n,kind,side){const im=get(kind+'-'+idOf(n));if(!ready(im)||!current)return;current.face?.remove();const f=el('img','r39FriendFace');f.src=im.src;f.alt='';f.style.setProperty('--r39Flip',side>0?-1:1);n.append(f);n.classList.add('r39FriendExpression');current.face=f}
function say(n,txt,who='friend'){if(!valid(current?.n))return;friendLifeBubble(n,txt,Math.max(1500,Math.min(4200,txt.length*62)));if(!prefs.fx||!window.speechSynthesis||!window.SpeechSynthesisUtterance)return;
 const voices=speechSynthesis.getVoices().filter(v=>v.lang.toLowerCase().startsWith('ru'));if(!voices.length)return;try{friendStopVoice();if(voice)speechSynthesis.cancel();const v=new SpeechSynthesisUtterance(txt);v.lang='ru-RU';v.voice=voices.find(x=>/milena|oksana|katya|irina|alena|tatiana/i.test(x.name))||voices[0];v.rate=.95;v.pitch=who==='hero'?1.16:1.04;voice=v;v.onend=v.onerror=()=>{if(voice===v)voice=null};speechSynthesis.speak(v)}catch{}
}
function chat(n,side){const id=idOf(n),lines={
 lady1:[['Как здорово, что мы вместе!','И мне очень весело с тобой!'],['Какой наряд тебе нравится больше?','Давай выберем вместе!']],
 lady2:[['У меня столько идей для игр!','Давай придумаем что-нибудь новое!'],['Мне нравятся цветы в нашем замке.','Они такие красивые!']],
 prince0:[['Хочешь, придумаем новое приключение?','Конечно, давай!'],['Здесь столько интересных комнат!','Пойдём исследовать вместе!']],
 prince1:[['Мне нравится играть с нашими друзьями.','Дружить очень здорово!'],['Какой чудесный день!','Давай ещё поиграем!']],
 prince2:[['Я рад видеть тебя!','Я тоже очень рада!'],['А давай найдём что-нибудь интересное?','Отличная идея!']]
 };const all=lines[id]||lines.lady1,seq=all[Math.floor(Math.random()*all.length)];expression(n,'talk',side);npcGuestReaction(n,'curious');const api=window.CastleActionVoiceR40,custom=api?.characterEvent('friend',id,'talk');
 if(custom)friendLifeBubble(n,'♫',1800);else say(n,seq[0]);
 later(custom?Math.max(1200,Math.min(8500,api.characterDuration('friend',id,'talk')*1000+300)):Math.min(3900,Math.max(1700,seq[0].length*61)),()=>{expression(n,'laugh',side);girl.classList.add('r39FriendTalk');if(!window.CastleActionVoiceR40?.event('friend.talk'))say(girl,seq[1],'hero');later(Math.min(3500,Math.max(1500,seq[1].length*58)),stop)})
}
function act(n,kind){if(!valid(n))return;stop();pauseFriend(n,17000);warm(n);const sr=stage.getBoundingClientRect(),r=n.getBoundingClientRect(),h=girl.getBoundingClientRect(),gap=limit((r.width*.34+h.width*.33)/sr.width*100,5,13);ui.approach(n,(actor,side)=>{if(!valid(n))return;side=n.getBoundingClientRect().left+n.getBoundingClientRect().width/2>actor.getBoundingClientRect().left+actor.getBoundingClientRect().width/2?1:-1;face(actor,side);actor.dataset.r39Facing=side<0?'left':'right';current={n,hero:actor,timers:[],pair:null,face:null,room:room.id};if(kind==='talk'){chat(n,side);return}
 const actual=kind==='kiss'?false:pair(n,kind,side),api=window.CastleActionVoiceR40,custom=api?.characterEvent('friend',idOf(n),kind),hero=!custom&&api?.event('friend.'+kind);if(!actual){window.CastleCostumeR55?.contact(actor,n,kind,1800);expression(n,'laugh',side);npcGuestReaction(n,'joy');animate(actor,'r36ObjectTouch',1400)}
 if(kind==='kiss'){fromNode(n,'heart');window.CastleContactSoundR53?.play('kiss');if(!custom&&!hero)say(n,'Как мило!')}else if(kind==='five'){tone('tap');if(!custom&&!hero)try{playReaction('princess','giggle')}catch{};if(!actual&&!custom&&!hero)say(n,'Дай пять!')}else{fromNode(n,'heart');if(!actual&&!custom&&!hero)say(n,'Как я рада!')}
 later(custom?Math.max(1800,Math.min(8500,api.characterDuration('friend',idOf(n),kind)*1000+200)):1800,stop)
 },{gap})}
const originalLife=friendLifeInteract,originalToy=npcGuestMenu;
function menu(n,source='life'){if(!valid(n)){if(source==='life')return originalLife(n);if(source==='toy')return originalToy(n);return}
 stop();pauseFriend(n);warm(n);const actions=[['hug','Обнять',()=>act(n,'hug')],['talk','Поговорить',()=>act(n,'talk')],['five','Дать пять',()=>act(n,'five')]];
 if(window.CastleFullPoseR57?.hasPose(girl,'kiss'))actions.push(['kiss','Воздушный поцелуй',()=>act(n,'kiss')]);
 if(source!=='wardrobe'){actions.push(['more','Ещё',()=>{if(source==='toy')originalToy(n);else originalLife(n)}])}else actions.push(['more','Платья',()=>{window.CastleWardrobeR33?.callFriend()}]);
 ui.radial(n,friendDisplayName(idOf(n)),actions)
}
friendLifeInteract=n=>menu(n,'life');npcGuestMenu=n=>menu(n,'toy');
stage.addEventListener('click',e=>{const n=e.target.closest('.ward33Lilia');if(n&&valid(n)){e.preventDefault();e.stopImmediatePropagation();menu(n,'wardrobe')}},true);
stage.addEventListener('pointerdown',e=>{if(current&&!e.target.closest('.life35Menu button'))stop()},true);
let lastRoom='';setInterval(()=>{if(lastRoom!==room.id){lastRoom=room.id;stop()}if(current&&(!valid(current.n)||current.room!==room.id||heroWalk))stop();for(const n of stage.querySelectorAll('.toyFriend,.ward33Lilia'))if(ids.includes(idOf(n)))warm(n)},500);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});addEventListener('pagehide',stop);
window.CastleFriendLifeR39={menu,act};
})();
