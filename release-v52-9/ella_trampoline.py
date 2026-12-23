"""One interactive cushion trampoline in Ella's nursery before her last stage."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:90],s.count(a))
 s=s.replace(a,b,1)
repl("const ellaCloudBedUrls={", """// The infant stays in her cradle; the sitting/walking stages get a soft play cushion.
for(let age=2;age<=5;age++)ellaAgeFurniture[age].push(['trampoline','Подушка-батут Эллы',88,83,17,20,'bounce','pillow']);
const ellaCloudBedUrls={""")
repl("img.src='./assets/ella-furniture-'+id+'.webp';", """img.src=id==='trampoline'?(theme==='celestial'?'./assets/furniture-v52-pillow-1.webp':theme==='floral'?'./assets/furniture-v52-pillow-2.webp':'./assets/7ccbd18af8979ac4e4d97d2cffc287bd94a9c29f24f8341fc5e9744cb9516845.webp'):'./assets/ella-furniture-'+id+'.webp';""")
repl("if(prefs.speech)return void educationalTap(btn,wordKey);babyCare(act);", """if(prefs.speech)return void educationalTap(btn,wordKey);if(act==='bounce')return ellaNurseryBounce(btn);babyCare(act);""")
repl("function renderEllaAgeRoom(age){",r"""
function ellaNurseryBounce(pad){
 const b=babyState(),q=babyElement(),age=b?stageOf(b,nowSafe()):0;
 if(!storySafe()||room.id!=='nursery'||nurseryBusy||!q||!pad?.isConnected||age<2||age>5||b.asleep)return;
 if(nurseryHeld)nurseryDrop();
 nurseryBusy=true;const ticket=++nurseryRun;
 const r=pad.getBoundingClientRect(),box=stage.getBoundingClientRect();
 const x=(r.left+r.width*.5-box.left)/box.width*100,y=(r.top+r.height*.66-box.top)/box.height*100;
 q.style.transition='left .32s ease,top .32s ease';positionBaby(q,x,y);q.style.zIndex='101';
 const valid=()=>ticket===nurseryRun&&q.isConnected&&pad.isConnected&&room.id==='nursery';
 const done=()=>{q.classList.remove('ellaNurseryBounce','ellaGentleBounce');pad.classList.remove('ellaNurseryPadBounce');q.style.removeProperty('transition');if(valid()){nurseryBusy=false;syncBaby();}};
 setTimeout(()=>{
  if(!valid()){if(ticket===nurseryRun)nurseryBusy=false;return;}
  recordCare(b,'play',nowSafe());writeStory();babyCareEmotion('play');
  q.classList.add('ellaNurseryBounce');q.classList.toggle('ellaGentleBounce',age===2);
  pad.classList.add('ellaNurseryPadBounce');if(prefs.fx)tone('pillow');
  if(!reduced.matches){fromNode(pad,'feather');setTimeout(()=>{if(valid())fromNode(pad,'feather')},410);}
  setTimeout(done,reduced.matches?300:880);
 },reduced.matches?0:340);
}
function renderEllaAgeRoom(age){
""")
repl("</head>",r"""
<style id="ellaNurseryTrampoline">
#stage[data-room=nursery] .nurseryBaby.ellaNurseryBounce img {animation:ellaNurseryJump .85s ease-in-out!important;transform-origin:center bottom}
#stage[data-room=nursery] .nurseryBaby.ellaNurseryBounce.ellaGentleBounce img {animation:ellaNurserySoftJump .85s ease-in-out!important}
#stage[data-room=nursery] .ellaAgeProp.ellaNurseryPadBounce img {animation:ellaPadCompress .85s ease-in-out;transform-origin:center 85%}
@keyframes ellaNurseryJump {0%,100%{transform:translateY(0)}40%{transform:translateY(-46%)}75%{transform:translateY(2%)}}
@keyframes ellaNurserySoftJump {0%,100%{transform:translateY(0)}42%{transform:translateY(-12%)}75%{transform:translateY(2%)}}
@keyframes ellaPadCompress {0%,100%{transform:scaleY(1)}15%,76%{transform:scale(1.05,.84)}40%{transform:scale(1,1)}}
@media(prefers-reduced-motion:reduce){#stage[data-room=nursery] .nurseryBaby.ellaNurseryBounce img,#stage[data-room=nursery] .ellaAgeProp.ellaNurseryPadBounce img{animation:none!important}}
</style></head>
""")
p.write_text(s)
