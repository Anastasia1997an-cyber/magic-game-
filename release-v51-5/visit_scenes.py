#!/usr/bin/env python3
"""Add friendly mirrored greetings and explicit farewells to v51.4 visits."""
from pathlib import Path
import sys
p=Path(sys.argv[1])
s=p.read_text()
def replace(old,new):
 global s
 count=s.count(old)
 assert count==1,(old[:150],count)
 s=s.replace(old,new,1)
css=r"""
<style id="visit-scene-style">
.visitFriendScene{position:fixed;inset:0;z-index:2500;display:grid;place-items:center;pointer-events:none;padding:calc(10px + env(safe-area-inset-top,0px)) calc(10px + env(safe-area-inset-right,0px)) calc(10px + env(safe-area-inset-bottom,0px)) calc(10px + env(safe-area-inset-left,0px));box-sizing:border-box;font:inherit;}
.visitFriendScene.isFinal{pointer-events:auto;background:#57334a59;backdrop-filter:blur(3px);}
.visitFriendSceneCard{width:min(360px,calc(100vw - 32px));max-height:calc(100dvh - 26px);box-sizing:border-box;overflow:auto;pointer-events:auto;background:radial-gradient(ellipse at 50% 5%,#fff 0%,#fff2e9 42%,#ead4f5 100%);border:2px solid #e6bf8c;border-radius:26px;box-shadow:0 12px 38px #40223f57,inset 0 0 0 4px #ffffff90;padding:12px 12px 15px;text-align:center;color:#693f68;animation:visitScenePop .30s ease-out both;}
.visitFriendSceneCard h2{margin:0 0 2px;font-size:clamp(17px,4.4vw,23px);line-height:1.2;color:#73456a}
.visitFriendSceneCard p{margin:2px 0 10px;font-size:clamp(13px,3.8vw,16px);line-height:1.25;color:#664466;}
.visitFriendArt{position:relative;width:100%;height:min(200px,43vh);overflow:hidden;isolation:isolate;border-radius:18px;background:radial-gradient(ellipse at 50% 98%,#e0bbde 0 10%,#fdf1ff 39%,transparent 42%),linear-gradient(180deg,#f6e8fe,#fff6e8 70%,#e8d4ed);margin:7px auto;display:grid;place-items:end center;}
.visitFriendArt::before,.visitFriendArt::after{content:"";position:absolute;bottom:-5%;width:48%;height:13%;border-radius:50%;background:#fffaf6cc;box-shadow:0 -8px 20px #fff9;z-index:-1}
.visitFriendArt::before{left:-8%}.visitFriendArt::after{right:-8%}
.visitFriendActor{position:absolute;bottom:6%;height:75%;width:43%;object-fit:contain;object-position:50% 100%;transform-origin:50% 90%;filter:drop-shadow(0 5px 3px #8b5e7d28);will-change:transform}.visitFriendActor.isRight{scale:-1 1}
.visitFriendActor.isLeft{left:10%;animation:visitFriendLeft 2.8s ease-in-out both}
.visitFriendActor.isRight{right:10%;animation:visitFriendRight 2.8s ease-in-out both}
.visitFriendHeart{position:absolute;left:50%;top:3%;font-size:clamp(20px,5vw,29px);line-height:1;transform:translateX(-50%);animation:visitFriendHeart 2.8s ease both;z-index:2;color:#e67aab;text-shadow:0 2px #fff}
.visitFriendSceneCard button{font:inherit;font-weight:650;font-size:14px;min-height:44px;min-width:120px;padding:8px 18px;border:1px solid #cf9abc;border-radius:99px;background:#fff8fc;color:#74446a;box-shadow:0 2px 6px #aa71942a;touch-action:manipulation;cursor:pointer}
.visitFriendSceneCard button:focus-visible{outline:2px solid #7d5285;outline-offset:3px}
@keyframes visitScenePop{from{opacity:0;transform:scale(.94)}to{opacity:1;transform:scale(1)}}
@keyframes visitFriendLeft{0%{transform:translateX(-21%) rotate(-2deg)}24%{transform:translateX(12%) rotate(5deg)}42%,66%{transform:translateX(17%) rotate(6deg)}100%{transform:translateX(7%) rotate(0)}}
@keyframes visitFriendRight{0%{transform:translateX(21%) rotate(2deg)}24%{transform:translateX(-12%) rotate(-5deg)}42%,66%{transform:translateX(-17%) rotate(-6deg)}100%{transform:translateX(-7%) rotate(0)}}
@keyframes visitFriendHeart{0%,15%{opacity:0;transform:translate(-50%,8px) scale(.5)}37%,68%{opacity:1;transform:translate(-50%,-4px) scale(1.15)}100%{opacity:1;transform:translate(-50%,0) scale(.9)}}
@media (max-height:420px) and (orientation:landscape){.visitFriendSceneCard{width:min(440px,calc(100vw - 32px));padding:7px 10px}.visitFriendArt{height:34vh;margin:4px auto}.visitFriendSceneCard p{margin-bottom:4px}.visitFriendSceneCard button{min-height:38px}}
@media(prefers-reduced-motion:reduce){.visitFriendActor,.visitFriendHeart,.visitFriendSceneCard{animation:none!important}.visitFriendActor.isLeft{transform:translateX(17%) rotate(5deg)}.visitFriendActor.isRight{transform:translateX(-17%) rotate(-5deg)}}
</style>
"""
replace("</head>",css+"\n</head>")
helpers=r"""
// Derive friend presence from approved snapshots, not arbitrary event timing.
// The same change is observed by both browser clients; no new wire protocol.
let visitFriendSceneQueue=[],visitFriendSceneNode=null,visitFriendSceneTimer=0;
function visitFriendPortrait(member){
 try{const id=member?.skin||"rose",outfit=wearAssets(id);return outfit?.walk?.url||outfit?.idle?.url||BUILTIN.paint.hero.walkA?.url||BUILTIN.paint.hero.idle.url}
 catch{return BUILTIN.paint.hero.idle.url}
}
function visitFriendWave(member){
 return (!member?.skin||member.skin==="rose")?BUILTIN.paint.hero.wave?.url:null;
}
function visitFriendCloseScene(next=true){
 clearTimeout(visitFriendSceneTimer);visitFriendSceneTimer=0;
 if(visitFriendSceneNode){visitFriendSceneNode.remove();visitFriendSceneNode=null}
 if(next)visitFriendRenderScene();
}
function visitFriendRenderScene(){
 if(visitFriendSceneNode||!visitFriendSceneQueue.length)return;
 const info=visitFriendSceneQueue.shift(),outer=el("div","visitFriendScene"+(info.final?" isFinal":"")),card=el("section","visitFriendSceneCard"),title=el("h2"),art=el("div","visitFriendArt"),msg=el("p"),button=el("button"),friendA=el("img","visitFriendActor isLeft"),friendB=el("img","visitFriendActor isRight"),heart=el("span","visitFriendHeart");
 outer.setAttribute("role",info.final?"dialog":"status");outer.setAttribute("aria-label",info.title);
 if(info.final)outer.setAttribute("aria-modal","true");
 title.textContent=info.title;msg.textContent=info.message;
 art.setAttribute("aria-hidden","true");heart.textContent="♡";
 for(const [img,member] of [[friendA,info.a],[friendB,info.b]]){
  img.alt="";img.draggable=false;img.src=visitFriendPortrait(member);
  const wave=visitFriendWave(member);if(wave){const pic=new Image();pic.src=wave;setTimeout(()=>{if(img.isConnected&&pic.complete&&pic.naturalWidth)img.src=wave},2150)}
  img.onerror=()=>{img.onerror=null;img.src=BUILTIN.paint.hero.idle.url};
 }
 button.type="button";button.textContent=info.final?"Продолжить игру":"Хорошо";
 button.onclick=()=>visitFriendCloseScene();
 art.append(friendA,friendB,heart);card.append(title,art,msg,button);outer.append(card);
 document.body.append(outer);visitFriendSceneNode=outer;
 if(info.final){try{button.focus({preventScroll:true})}catch{}}
 else visitFriendSceneTimer=setTimeout(()=>visitFriendCloseScene(),3550);
 try{tone("hello")}catch{}
}
function visitFriendScene(kind,a,b,opts={}){
 if(!a||!b)return;
 const final=!!opts.final,welcome=kind==="hello";
 if(final){visitFriendSceneQueue=[];visitFriendCloseScene(false)}
 visitFriendSceneQueue.push({a,b,final,title:opts.title||(welcome?"Как здорово, что ты пришла!":"До скорой встречи!"),message:opts.message||(welcome?"Подружки обнялись и готовы играть вместе.":"Подружки обнялись на прощание.")});
 visitFriendRenderScene();
}
function visitFriendSelf(session){
 return {...session?.members?.find(m=>m.id===session.id),...session?.self,skin:visitSkin()}
}
function visitFriendApproved(members,selfId){
 return new Map((members||[]).filter(m=>m.id!==selfId&&m.status==="approved").map(m=>[m.id,m]));
}
function visitFriendSyncScenes(session,previous,priorStatus){
 if(session.self?.status!=="approved"||priorStatus==="restoring")return;
 const now=visitFriendApproved(session.members,session.id),old=visitFriendApproved(previous,session.id),self=visitFriendSelf(session);
 // A newly admitted guest hugs the host once, even if other guests were already approved.
 if(priorStatus!=="approved"){
  const host=[...now.values()].find(m=>m.role==="host")||[...now.values()][0];
  if(host)visitFriendScene("hello",self,host,{message:"Хозяйка встретила тебя с объятием. Пора играть!"});
  return;
 }
 for(const [id,m] of now)if(!old.has(id))visitFriendScene("hello",self,m,{message:"Подруга пришла! Как радостно увидеться."});
 for(const [id,m] of old)if(!now.has(id))visitFriendScene("bye",self,m,{message:"Подруга попрощалась и вернулась в свой замок."});
}
function visitFriendEndInfo(session,reason){
 if(!session||!["approved","restoring"].includes(session.self?.status)||!reason)return null;
 const approved=[...visitFriendApproved(session.members,session.id).values()];
 const friend=approved.find(m=>m.role==="host")||approved[0]||(session.self?.role==="guest"&&session.self.status==="restoring"?{skin:"rose",role:"host"}:null);
 if(!friend)return null; // No guests: ordinary existing finish toast.
 const guest=session.self.role!=="host";
 if(reason==="remote"&&!guest)return null;
 return {a:visitFriendSelf(session),b:friend,opts:{final:guest,title:"До скорой встречи!",message:guest?(reason==="remote"?"Хозяйка закрыла встречу или время визита закончилось. Ты снова дома.":"Вы обнялись на прощание. Ты снова в своём замке."):"Подружки обнялись на прощание и возвращаются домой."}};
}
"""
replace("function visitName(e)",helpers+"\nfunction visitName(e)")
replace("const o=e.self?.status;if(e.self=t.self,e.members=t.members||[],e.party=t.party||0,","const o=e.self?.status,previousMembers=e.members||[];if(e.self=t.self,e.members=t.members||[],e.party=t.party||0,")
replace("visitLastDoor=t,visitSprites()}for(const o of t.events", "visitLastDoor=t,visitSprites()}visitFriendSyncScenes(e,previousMembers,o);if(['approved','restoring'].includes(o)&&e.self?.status!=='approved')return void endVisit('Хозяйка завершила встречу. Ты снова дома.','remote',o,previousMembers);for(const o of t.events")
replace('return void endVisit("До скорой встречи!");if(3===++e.fail','return void endVisit(e.self?.status==="waiting"?"Хозяйка пока не открыла дверь. Можно постучать позже.":"Встреча закончилась. До скорой встречи!","remote");if(3===++e.fail')
replace('410===e.status||401===e.status?(endVisit("До скорой встречи!"),!1)', '410===e.status||401===e.status||404===e.status?(endVisit("Встреча закончилась. До скорой встречи!","remote"),!1)')
replace('if(visit!==o)return!1;try{return await visitRequest(e,t,o),!0}catch(e){','if(visit!==o)return!1;if(e==="close"||e==="leave")o.friendEnding=e;try{return await visitRequest(e,t,o),!0}catch(e){const terminal=410===e.status||401===e.status||404===e.status;if(!terminal)o.friendEnding=null;')
replace('function endVisit(e){const t=visit;if(t){','function endVisit(e,reason=null,priorStatus=null,priorMembers=null){const t=visit;if(t){if(priorStatus&&priorMembers){t.self={...priorMembers.find(m=>m.id===t.id),...t.self,status:priorStatus};t.members=priorMembers}const goodbye=visitFriendEndInfo(t,t.friendEnding||reason);')
replace('visitsHUD(),visitToast(e||"До скорой встречи!","👋")}}','visitsHUD(),visitToast(e||"До скорой встречи!","👋");if(goodbye)visitFriendScene("bye",goodbye.a,goodbye.b,goodbye.opts)}}')
replace('"host"!==t.self?.role&&"approved"===t.self?.status','"host"!==t.self?.role&&["approved","restoring"].includes(t.self?.status)')
replace('home:visit.home,room:room.id,after:visit.after','home:visit.home,room:room.id,after:visit.after,friends:visit.members.filter(m=>m.status==="approved").map(({id,role,status,skin})=>({id,role,status,skin}))')
replace("role:a.role==='host'?'host':'guest'},members:[],after:", "role:a.role==='host'?'host':'guest'},members:Array.isArray(a.friends)?a.friends:[],after:")
replace('endVisit("Помахали гостям. Двери закрыты!")','endVisit("Помахали гостям. Двери закрыты!","close")')
replace('endVisit("Ты помахала и вернулась домой.")','endVisit("Ты помахала и вернулась домой.","leave")')
p.write_text(s)
