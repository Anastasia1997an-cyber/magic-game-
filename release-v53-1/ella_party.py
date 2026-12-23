#!/usr/bin/env python3
"""Distinct Ella ball/disco and controlled pillow travel using existing castle scene physics."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:100],s.count(a))
 s=s.replace(a,b,1)
code=r'''
// ELLA_PARTY_V53: independent child participant; no extra copy of any character.
function ellaLeaveParty(node=ellaTravelNode()){
 if(!node?.ellaParty)return;
 node.ellaParty.layer?.setAttribute?.('role','img');node.ellaParty=null;node.classList.remove('ellaWaltzParticipant','ellaDiscoParticipant');node.style.removeProperty('--ellaDancePhase');
 if(node.isConnected&&node.parentElement!==stage)stage.append(node);
 if(node.isConnected&&room.id==='home')positionBaby(node,...ellaSafeFloor());
}
function ellaDanceRequest(mode){
 const b=story.baby,node=ellaTravelNode();
 if(!storySafe()||!ellaFollowing(b)||!node||prefs.speech||room.id!=='home'||!['waltz','disco'].includes(mode))return;
 if(mode==='waltz'&&stageOf(b,nowSafe())<6)return;
 if(node.ellaParty?.mode===mode&&node.ellaParty===partyData){ellaLeaveParty(node);return;}
 if(partyData?.mode!==mode){let dress=json('partyDress','rose');if(!partyDresses.some(x=>x[0]===dress))dress='rose';launchParty(mode,dress);}
 if(!partyData||partyData.mode!==mode||!node.isConnected)return;
 ellaClearPose(node);ellaLeaveParty(node);
 node.ellaParty=partyData;partyData.layer.setAttribute?.('role','group');partyData.layer.append(node);
 node.classList.add(mode==='waltz'?'ellaWaltzParticipant':'ellaDiscoParticipant');
 node.style.setProperty('--ellaDancePhase','-.73s');
 positionBaby(node,mode==='waltz'?19:14,mode==='waltz'?94:96);node.style.zIndex='26';
 recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');
 if(!reduced.matches&&mode==='disco')fromNode(node,'star');
}
function ellaPartySync(node){
 if(!node?.ellaParty)return false;
 if(room.id!=='home'||node.ellaParty!==partyData||visiting()){ellaLeaveParty(node);return false;}
 return true;
}
function ellaPillowBlocked(pad,node){
 const t=pillowRoom;if(!t||!pad?.isConnected||!pad.getClientRects().length)return true;
 if(t.stand===pad||t.flight?.pad===pad)return true;
 const [x,y]=padAnchor(pad);
 for(const friend of toyRoom?.friends?.values()||[]){
  const fx=parseFloat(friend.style.getPropertyValue('--posX')),fy=parseFloat(friend.style.getPropertyValue('--posY'));
  if(Number.isFinite(fx)&&Number.isFinite(fy)&&Math.abs(fx-x)<9&&Math.abs(fy-y)<7)return true;
 }
 return false;
}
function ellaPillowRelease(node=ellaTravelNode(),floor=true){
 if(!node)return;
 if(node.ellaPillowFlight){cancelAnimationFrame(node.ellaPillowFlight.raf);node.ellaPillowFlight.pad?.classList.remove('ellaPillowReserved');node.ellaPillowFlight=null;}
 if(node.ellaPillowStand){node.ellaPillowStand.classList.remove('ellaPillowReserved');node.ellaPillowStand=null;}
 node.classList.remove('ellaPillowFlight','ellaPillowStanding','ellaPillowLanding');node.style.removeProperty('--ellaAir');
 if(floor&&node.isConnected&&room.id==='pillows')positionBaby(node,...ellaSafeFloor());
}
function ellaPillowFreePads(node,exclude=null){
 return (pillowRoom?.pads||[]).filter(p=>p!==exclude&&p!==node?.ellaPillowStand&&p!==node?.ellaPillowFlight?.pad&&!ellaPillowBlocked(p,node));
}
function ellaPillowStep(now,node,flight){
 if(node.ellaPillowFlight!==flight)return;
 if(!node.isConnected||room.id!=='pillows'||pillowRoom!==flight.room||toyRoom?.zone==='toys'||visiting()){ellaPillowRelease(node,false);return;}
 if(!flight.returning&&ellaPillowBlocked(flight.pad,node)){ellaPillowRelease(node);return;}
 const dest=flight.returning?flight.end:padAnchor(flight.pad),progress=limit((now-flight.start)/flight.duration,0,1),height=Math.sin(Math.PI*progress)*flight.arc;
 positionBaby(node,flight.x+(dest[0]-flight.x)*progress,flight.y+(dest[1]-flight.y)*progress);
 node.style.zIndex='107';node.style.setProperty('--ellaAir',(-height)+'px');
 if(progress<1){flight.raf=requestAnimationFrame(t=>ellaPillowStep(t,node,flight));return;}
 node.ellaPillowFlight=null;node.classList.remove('ellaPillowFlight');node.style.removeProperty('--ellaAir');
 if(flight.returning){node.classList.remove('ellaPillowStanding');positionBaby(node,...flight.end);node.classList.add('ellaPillowLanding');setTimeout(()=>node.classList.remove('ellaPillowLanding'),240);return;}
 node.ellaPillowStand=flight.pad;node.classList.add('ellaPillowStanding','ellaPillowLanding');
 animate(flight.pad,'puffLanding',455);setTimeout(()=>node.classList.remove('ellaPillowLanding'),300);
 featherFountain(flight.room,dest[0],dest[1],now);
 if(!flight.room.raf)flight.room.raf=requestAnimationFrame(t=>pillowFlightFrame(t,flight.room));
 pillowSound(false);const b=story.baby;recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');
}
function ellaPillowJump(returning=false){
 const b=story.baby,node=ellaTravelNode();
 if(!storySafe()||room.id!=='pillows'||!ellaFollowing(b)||!node||!pillowRoom||node.ellaPillowFlight||prefs.speech)return;
 if(toyRoom?.zone==='toys'){if(pillowRoom.flight)return;setToyZone('cushions');}
 if(toyRoom?.circle||toyRoom?.reading)return;
 const x=parseFloat(node.style.left),y=parseFloat(node.style.top);
 if(!Number.isFinite(x)||!Number.isFinite(y))return;
 const prev=node.ellaPillowStand;
 if(returning&&!prev)return;
 const pads=ellaPillowFreePads(node).sort((a,b)=>{const A=padAnchor(a),B=padAnchor(b);return Math.hypot(A[0]-x,A[1]-y)-Math.hypot(B[0]-x,B[1]-y);});
 const pad=returning?null:pads[0];if(!returning&&!pad){storyNotice('Все подушки заняты');return;}
 if(prev){animate(prev,'puffPush',290);prev.classList.remove('ellaPillowReserved');node.ellaPillowStand=null;}
 node.classList.remove('ellaPillowStanding','ellaPillowLanding');node.classList.add('ellaPillowFlight');
 if(pad)pad.classList.add('ellaPillowReserved');
 const flight={room:pillowRoom,pad,returning,end:ellaSafeFloor(),x,y,start:performance.now(),duration:reduced.matches?160:returning?520:750,arc:reduced.matches?8:limit(stage.clientHeight*.16,34,120),raf:0};
 node.ellaPillowFlight=flight;pillowSound(true);flight.raf=requestAnimationFrame(t=>ellaPillowStep(t,node,flight));
}
function ellaPillowSync(node){
 if(!node?.ellaPillowFlight&&!node?.ellaPillowStand)return false;
 if(room.id!=='pillows'||!pillowRoom||toyRoom?.zone==='toys'||visiting()){ellaPillowRelease(node);return false;}
 if(node.ellaPillowStand&&ellaPillowBlocked(node.ellaPillowStand,node)){ellaPillowRelease(node);return false;}
 return true;
}
function ellaReservedPad(){const node=ellaTravelNode();return node?.ellaPillowFlight?.pad||node?.ellaPillowStand||null;}
const ellaSceneResetParty=resetParty,ellaSceneResetPillows=resetPillowRoom,ellaSceneZone=setToyZone,ellaSceneJump=jumpOnPillow,ellaSceneGuestJump=joinToyJump;
resetParty=function(...a){ellaLeaveParty();return ellaSceneResetParty(...a)};
resetPillowRoom=function(...a){ellaPillowRelease(ellaTravelNode(),false);return ellaSceneResetPillows(...a)};
setToyZone=function(zone){if(zone==='toys')ellaPillowRelease();return ellaSceneZone(zone);};
jumpOnPillow=function(pad){
 const reserve=ellaReservedPad(),t=pillowRoom;
 if(reserve&&t){if(!pad||pad===reserve){const free=t.pads.filter(p=>p!==reserve);if(!free.length)return;const x=parseFloat(girl?.style.left)||50;pad=free.reduce((a,b)=>Math.abs(padAnchor(a)[0]-x)<Math.abs(padAnchor(b)[0]-x)?a:b);}}
 return ellaSceneJump(pad);
};
joinToyJump=function(pad){
 const reserve=ellaReservedPad(),t=pillowRoom;if(!reserve||!t)return ellaSceneGuestJump(pad);
 const all=t.pads;t.pads=all.filter(p=>p!==reserve);try{return ellaSceneGuestJump(pad);}finally{t.pads=all;}
};
'''
repl("function ellaMoveTravel(node){",code+"\nfunction ellaMoveTravel(node){")
repl("if(!shade.hidden||roomTransition||nurseryBusy||!girl?.isConnected||node.matches?.('.ellaJumping,.ellaDancing'))return;","if(!shade.hidden||roomTransition||nurseryBusy||!girl?.isConnected||ellaPartySync(node)||ellaPillowSync(node)||node.matches?.('.ellaJumping,.ellaDancing'))return;")
repl("if(room.id==='pillows')add('🪶','Прыгать на подушках',()=>ellaTravelCare('jump'));\n  if(room.id==='home')add('🎵','Танцевать',()=>ellaTravelCare('dance'));","""if(room.id==='pillows'){add('🪶',node?.ellaPillowStand?'Ещё прыжок':'Прыгнуть на подушку',()=>ellaPillowJump());if(node?.ellaPillowStand)add('👣','Спуститься на пол',()=>ellaPillowJump(true));}
  if(room.id==='home'){if(stageOf(b,nowSafe())>=6)add('🎼',node?.ellaParty?.mode==='waltz'?'Закончить вальс':'Вальс',()=>ellaDanceRequest('waltz'));add('🎉',node?.ellaParty?.mode==='disco'?'Закончить танец':'Дискотека с питомцами',()=>ellaDanceRequest('disco'));}""")
repl("if(!storySafe()||!ellaFollowing(b)||!node)return;\n if(kind==='wear')", """if(!storySafe()||!ellaFollowing(b)||!node)return;
 if(kind==='jump')return ellaPillowJump();
 if(kind==='dance')return ellaDanceRequest(partyData?.mode||(stageOf(b,nowSafe())>=6?'waltz':'disco'));
 if(kind==='wear')""")
# Clean up before a node is removed or transferred to another room.
repl("if(!ellaFollowing(b)||visiting()||!storyOpen(room.id)||ellaPrivateScene()){ellaClearPose(node);node?.remove();return;}","if(!ellaFollowing(b)||visiting()||!storyOpen(room.id)||ellaPrivateScene()){ellaLeaveParty(node);ellaPillowRelease(node,false);ellaClearPose(node);node?.remove();return;}")
# Own CSS for the two movements and physical cushion travel. It leaves princess and guest art unchanged.
css=r'''
/* Ella participates in her own place, in her own current outfit, with distinct choreography. */
#stage .ellaTravel.ellaWaltzParticipant,#stage .ellaTravel.ellaDiscoParticipant{pointer-events:auto!important;transition:none;max-width:22%;overflow:visible}
#stage .ellaTravel.ellaWaltzParticipant{animation:ellaWaltzOrbit 5.808s var(--ellaDancePhase) ease-in-out infinite}
#stage .ellaTravel.ellaWaltzParticipant img{animation:ellaWaltzStep 1.452s var(--ellaDancePhase) ease-in-out infinite;transform-origin:center bottom}
#stage .ellaTravel.ellaDiscoParticipant{animation:ellaDiscoGroove 1.2s ease-in-out infinite}
#stage .ellaTravel.ellaDiscoParticipant img{animation:ellaDiscoStep .6s ease-in-out infinite;transform-origin:center bottom}
@keyframes ellaWaltzOrbit{0%,100%{transform:translate(-50%,-100%) translate(-12%,0)}25%{transform:translate(-50%,-100%) translate(28%,-10%)}50%{transform:translate(-50%,-100%) translate(75%,-1%)}75%{transform:translate(-50%,-100%) translate(24%,4%)}}
@keyframes ellaWaltzStep{0%,100%{transform:translateY(0)}35%{transform:translate(-4%,-3%)}68%{transform:translate(4%,-1%)}}
@keyframes ellaDiscoGroove{0%,100%{transform:translate(-50%,-100%) translateX(-6%)}50%{transform:translate(-50%,-100%) translateX(10%)}}
@keyframes ellaDiscoStep{0%,100%{transform:translateY(0) scaleY(.97)}25%{transform:translateY(-13%) scaleY(1.02)}52%{transform:translateY(0) scaleY(.94)}75%{transform:translateY(-9%) scaleY(1.01)}}
#stage .ellaTravel.ellaPillowFlight{transition:none!important;transform:translate(-50%,-100%) translateY(var(--ellaAir,0px));pointer-events:none}
#stage .ellaTravel.ellaPillowFlight img,#stage .ellaTravel.ellaPillowStanding img{animation:none}
#stage .ellaTravel.ellaPillowLanding img{animation:ellaSoftLanding .28s ease-out}
#stage .ellaTravel.ellaPillowStanding{transition:none}
@keyframes ellaSoftLanding{0%{transform:scaleY(.88) translateY(3%)}60%{transform:scaleY(1.04)}100%{transform:none}}
@media(prefers-reduced-motion:reduce){#stage .ellaTravel:is(.ellaWaltzParticipant,.ellaDiscoParticipant),#stage .ellaTravel:is(.ellaWaltzParticipant,.ellaDiscoParticipant,.ellaPillowLanding) img{animation:none!important}}
'''
repl('</head>','<style id="ellaPartyV53">'+css+'</style></head>')
p.write_text(s)
