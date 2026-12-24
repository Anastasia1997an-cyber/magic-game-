from pathlib import Path
import sys
root=Path(sys.argv[1]); f=root/'game.html'; s=f.read_text()
a=s.index('/* CARE_GAZE_V554'); b=s.index('</script>',a);js=s[a:b]
def rep(old,new):
 global js
 assert js.count(old)==1,(old[:120],js.count(old));js=js.replace(old,new,1)
rep('/* CARE_GAZE_V554 — fixed eye, iris interior only, manually registered source pixels. */','/* CARE_GAZE_V556 — direct-treatment pupil tracking, fixed eye and iris boundary. */')
rep(' const slots=new Map(),expectUntil=new WeakMap();let frame=0,lastPaint=0;', ' const slots=new Map(),expectUntil=new WeakMap(),gazePointers=new Set();let frame=0,lastPaint=0;')
start=js.index(' function paintPatch(');end=js.index(' function clearNode',start);js=js[:start]+(Path(__file__).parent/'pupil-shift.js').read_text()+js[end:]
rep('   let info;try{info=current(n)}catch{}if(!info){for(const q of s.patches||[])q.canvas.remove();s.patches=[];s.img=null;if(now>s.until)clearNode(n,s);continue}', '''   // A stationary finger keeps the last direction while that direct treatment
   // remains active. Released/cancelled gestures settle and leave idle art alone.
   const tracking=now<=s.until||s.held&&gazePointers.size>0&&now<=s.until+15000;
   let info;try{info=current(n)}catch{}if(!info){for(const q of s.patches||[])q.canvas.remove();s.patches=[];s.img=null;if(!tracking)clearNode(n,s);continue}''')
rep('''   const targetX=now>s.until?0:clamp((s.x-(box.left+(box.width-info.w*scale)/2+(sign>0?cx:info.w*scale-cx)))/Math.max(10,box.width*.36),-1,1)*sign;
   const targetY=now>s.until?0:clamp((s.y-(box.bottom-info.h*scale+cy))/Math.max(10,box.height*.25),-1,1);
   // Gentle tracking, little dead zone at the face centre, no whole-eye motion.
   const quietX=Math.abs(targetX)<.095?0:targetX,quietY=Math.abs(targetY)<.12?0:targetY;
   s.dx+=(quietX-s.dx)*.22;s.dy+=(quietY-s.dy)*.22;
   if(now>s.until&&Math.abs(s.dx)+Math.abs(s.dy)<.035){clearNode(n,s);continue}''','''   // Measure the face in screen pixels, not the entire sprite. A tool over the
   // left/right eye now yields opposing gaze at phone size, even in a tiny pose.
   const span=info.eyes.length>1?Math.abs(info.eyes[0][0]-info.eyes[1][0])*scale:0;
   const irisX=Math.max(...info.eyes.map(e=>e[2]))*scale,irisY=Math.max(...info.eyes.map(e=>e[3]))*scale;
   const sx=Math.max(4,span*.52,irisX*2.7),sy=Math.max(4,span*.55,irisY*2.9);
   const targetX=!tracking?0:clamp((s.x-(box.left+(box.width-info.w*scale)/2+(sign>0?cx:info.w*scale-cx)))/sx,-1,1)*sign;
   const targetY=!tracking?0:clamp((s.y-(box.bottom-info.h*scale+cy))/sy,-1,1);
   const quietX=Math.abs(targetX)<.055?0:targetX,quietY=Math.abs(targetY)<.065?0:targetY;
   const response=tracking?.34:.27;s.dx+=(quietX-s.dx)*response;s.dy+=(quietY-s.dy)*response;
   if(!tracking&&Math.abs(s.dx)+Math.abs(s.dy)<.035){clearNode(n,s);continue}''')
rep('''  let s=slots.get(n);if(!s){s={room:room.id,dx:0,dy:0,patches:[],img:null};slots.set(n,s)}
  Object.assign(s,{x,y,until:performance.now()+1100});n.classList.add('careWatching');if(!frame)frame=requestAnimationFrame(step);
 }
 function end(n){const s=slots.get(n);if(s)s.until=performance.now()+180}''','''  const now=performance.now();
  // At most the actively treated character follows the tool. A previous target
  // gently settles when the player starts handling a different character.
  for(const [other,old] of slots)if(other!==n){old.held=false;old.until=Math.min(old.until,now)}
  let s=slots.get(n);if(!s){s={room:room.id,dx:0,dy:0,patches:[],img:null};slots.set(n,s)}
  Object.assign(s,{x,y,held:gazePointers.size>0,until:now+420});n.classList.add('careWatching');if(!frame)frame=requestAnimationFrame(step);
 }
 function end(n){const s=slots.get(n);if(s){s.held=false;s.until=Math.min(s.until,performance.now()+70)}}''')
rep(" document.addEventListener('visibilitychange',()=>{if(document.hidden)clearAll()});window.addEventListener('pagehide',clearAll);window.addEventListener('resize',clearAll);",''' // Capture direct gestures only; this does not change drag/food/room state.
 document.addEventListener('pointerdown',e=>{gazePointers.add(e.pointerId)},{capture:true,passive:true});
 const releaseGaze=e=>{gazePointers.delete(e.pointerId);if(!gazePointers.size){const now=performance.now();for(const s of slots.values()){s.held=false;s.until=Math.min(s.until,now+70)}}};
 for(const event of ['pointerup','pointercancel','lostpointercapture'])document.addEventListener(event,releaseGaze,{capture:true,passive:true});
 const resetGaze=()=>{gazePointers.clear();clearAll()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)resetGaze()});window.addEventListener('blur',resetGaze);window.addEventListener('pagehide',resetGaze);window.addEventListener('resize',resetGaze);''')
# Deliberately do not modify eligible, wait, hold, drop, food logic or other scripts.
s=s[:a]+js+s[b:];f.write_text(s)
