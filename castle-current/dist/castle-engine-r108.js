/* Cloud Castle R108 — cooperative scene/runtime work queue.
 * Continuous movement and user input remain native. Only autonomous work uses
 * this queue; it never accumulates missed ticks or runs all timers at once.
 * No network, storage modifications, tracking or dependency. */
(()=>{'use strict';
 const nativeSet=setTimeout.bind(window),nativeClear=clearTimeout.bind(window),raf=requestAnimationFrame.bind(window),caf=cancelAnimationFrame.bind(window);
 const jobs=new Map();let seq=0,alarm=0,frame=0,running=false,spent=0,lastFrame=-1;let stopped=false;
 const isPaused=()=>document.hidden||window.CastlePlatformEmbedPaused?.()===true;
 const now=()=>performance.now();
 const budget=()=>matchMedia('(pointer:coarse)').matches?4:6;
 function cancelWake(){if(alarm){nativeClear(alarm);alarm=0}if(frame){caf(frame);frame=0}}
 function wake(){if(stopped||running||frame||alarm||isPaused()||!jobs.size)return;let due=Infinity;for(const j of jobs.values())due=Math.min(due,j.due);alarm=nativeSet(()=>{alarm=0;if(!isPaused()&&!stopped)frame=raf(tick)},Math.max(0,due-now()-2));}
 function tick(t){frame=0;if(stopped||isPaused())return;running=true;const start=now();let heavy=false;
  try{const queue=[...jobs.values()].filter(j=>j.due<=start+1).sort((a,b)=>a.due-b.due||a.id-b.id);
   for(const j of queue){if(!jobs.has(j.id))continue;const elapsed=now()-start;if(elapsed>=budget()||(j.heavy&&heavy))break;
    if(j.period)j.due=now()+j.period;else jobs.delete(j.id);
    if(j.heavy)heavy=true;
    try{j.fn(t)}catch(e){console.error('Castle runtime:',j.label||j.id,e)}
   }
  }finally{spent=now()-start;lastFrame=t;running=false;wake()}
 }
 function register(fn,delay,period,opt){if(typeof fn!=='function')throw new TypeError('Expected function');const id=++seq;const wait=Math.max(0,Number(delay)||0);jobs.set(id,{id,fn,period,due:now()+wait,heavy:!!opt?.heavy,label:opt?.label||''});if(!running){cancelWake();wake()}return id}
 function every(fn,ms,opt={}){ms=Math.max(75,Number(ms)||75);return register(fn,ms+(seq%11)*13,ms,opt)}
 function once(fn,ms,opt={}){return register(fn,ms,0,opt)}
 function cancel(id){if(jobs.delete(id)&&!running){cancelWake();wake()}}
 function visibility(){cancelWake();if(isPaused())return;const t=now();let i=0;for(const j of jobs.values())if(j.due<t)j.due=t+(i++%12)*18;wake()}
 document.addEventListener('visibilitychange',visibility);addEventListener('castle-platform-pause',visibility);addEventListener('pagehide',()=>{stopped=true;cancelWake()});addEventListener('pageshow',()=>{stopped=false;visibility()});
 window.CastleRuntimeR108=Object.freeze({every,once,cancel,stats:()=>({scheduled:jobs.size,lastWorkMs:spent,lastFrame})});
})();
