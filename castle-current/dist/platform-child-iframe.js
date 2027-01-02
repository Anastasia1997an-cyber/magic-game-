/* Receive state only from the same-origin immediate parent and propagate to
   nested castle modules. Existing visibility handlers are explicitly invoked
   by the build patch after the platform pause predicate changes. */
(function(w,d){
 'use strict';
 var state={paused:false,portalLanguage:'ru',language:'ru',sdkAvailable:false,ready:false};
 // Track only currently playing media, not every Audio object ever created.
 // Detached one-shot clips and metadata probes are now free to be garbage collected.
 var media=new Set(),observedMedia=new WeakSet(),contexts=new Set(),resumeContexts=new Set(),contextPauses=new WeakMap(),pageInactive=false;
 function pausedNow(){return state.paused||!!d.hidden||pageInactive}
 function sendNested(){d.querySelectorAll('iframe').forEach(function(f){try{f.contentWindow?.postMessage({kind:'castle-yandex-platform-state',state:state},location.origin)}catch{}})}
 function captureAudio(obj){
  if(!obj||typeof obj.pause!=='function')return obj;
  if(!observedMedia.has(obj)){
   observedMedia.add(obj);
   obj.addEventListener?.('play',function(){if(pausedNow()){try{obj.pause()}catch{}media.delete(obj)}else media.add(obj)});
   for(const name of ['pause','ended','error','emptied'])obj.addEventListener?.(name,function(){media.delete(obj)});
  }
  if(!obj.paused&&!obj.ended){if(pausedNow()){try{obj.pause()}catch{}media.delete(obj)}else media.add(obj)}
  return obj
 }
 function suspendContext(ctx){
  if(ctx.state!=='running'||contextPauses.has(ctx))return;
  resumeContexts.add(ctx);
  try{
   const work=Promise.resolve(ctx.suspend());contextPauses.set(ctx,work);
   work.catch(()=>{}).finally(()=>{
    if(contextPauses.get(ctx)===work)contextPauses.delete(ctx);
    // If visibility/platform resumed before suspend completed, don't strand a live context.
    if(!pausedNow()&&ctx.state==='suspended'&&resumeContexts.has(ctx)){
     resumeContexts.delete(ctx);ctx.resume().catch(()=>{});
    }
   });
  }catch{}
 }
 function captureContext(ctx){
  if(ctx&&typeof ctx.suspend==='function'&&!contexts.has(ctx)){
   contexts.add(ctx);
   ctx.addEventListener?.('statechange',function(){
    if(ctx.state==='closed'){contexts.delete(ctx);resumeContexts.delete(ctx);return}
    if(pausedNow()&&ctx.state==='running')suspendContext(ctx)
   });
   if(pausedNow())suspendContext(ctx)
  }
  return ctx
 }
 function wrap(name,track){var native=w[name];if(typeof native!=='function'||typeof Proxy!=='function')return;try{w[name]=new Proxy(native,{construct:function(t,args,n){return track(Reflect.construct(t,args,n))},apply:function(t,receiver,args){return track(Reflect.apply(t,receiver,args))}})}catch{}}
 wrap('Audio',captureAudio);wrap('AudioContext',captureContext);wrap('webkitAudioContext',captureContext);
 // Also track attached media not created through new Audio().
 d.addEventListener('play',function(e){captureAudio(e.target)},true);
 function pauseMedia(){
  d.querySelectorAll('audio,video').forEach(captureAudio);
  media.forEach(function(a){try{if(!a.paused&&!a.ended)a.pause()}catch{}media.delete(a)});
  contexts.forEach(function(ctx){if(ctx.state==='closed'){contexts.delete(ctx);resumeContexts.delete(ctx)}else suspendContext(ctx)});
  try{w.speechSynthesis?.cancel()}catch{}
 }
 function resumeExisting(){
  // No completed HTML one-shots are restarted, only contexts that were actually running.
  resumeContexts.forEach(function(ctx){
   if(contextPauses.has(ctx))return;resumeContexts.delete(ctx);
   try{if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{})}catch{}
  });
 }
 function syncMedia(){if(pausedNow())pauseMedia();else resumeExisting()}
 function apply(next){
  if(!next||typeof next.paused!=='boolean')return;
  var changed=state.paused!==next.paused;
  state={paused:next.paused,portalLanguage:typeof next.portalLanguage==='string'?next.portalLanguage:'ru',language:'ru',sdkAvailable:!!next.sdkAvailable,ready:!!next.ready};
  d.documentElement.toggleAttribute('data-castle-platform-paused',state.paused);
  if(changed){
   syncMedia();
   // This is a separate platform pause, not a forged browser visibility state.
   // HTML build changes existing predicates to consult this state as well.
   d.dispatchEvent(new Event('visibilitychange'));
   w.dispatchEvent(new CustomEvent('castle-platform-pause',{detail:{paused:state.paused}}));
  }
  sendNested();
 }
 d.addEventListener('visibilitychange',syncMedia);w.addEventListener('pagehide',()=>{pageInactive=true;syncMedia()});w.addEventListener('pageshow',()=>{pageInactive=false;syncMedia()});
 w.CastlePlatformChild={isPaused:function(){return state.paused},state:function(){return {...state}},language:function(supported,fallback){return supported?.includes(state.portalLanguage)?state.portalLanguage:(fallback||'ru')},trackMedia:captureAudio,trackAudioContext:captureContext};
 w.CastlePlatformState=function(){return {...state}};
 w.addEventListener('message',function(e){if(e.origin!==location.origin)return;if(e.source===w.parent&&e.data?.kind==='castle-yandex-platform-state')apply(e.data.state);else if(e.data?.kind==='castle-yandex-platform-request'){for(var f of d.querySelectorAll('iframe'))if(f.contentWindow===e.source){e.source.postMessage({kind:'castle-yandex-platform-state',state:state},location.origin);break}}});
 try{if(w.parent!==w){if(typeof w.parent.CastlePlatformState==='function')apply(w.parent.CastlePlatformState());w.parent.postMessage({kind:'castle-yandex-platform-request'},location.origin)}}catch{}
 ['pointerdown','pointerup','click','touchstart','keydown'].forEach(function(type){d.addEventListener(type,function(e){if(state.paused){e.preventDefault();e.stopImmediatePropagation()}},{capture:true,passive:false})});
 // Preserve attribution text, but keep external credits from navigating away.
 function secureLinks(){
  d.querySelectorAll('a[href]').forEach(function(a){try{var u=new URL(a.getAttribute('href'),location.href);if(!/^https?:$/.test(u.protocol)||u.origin===location.origin)return;a.removeAttribute('href');a.removeAttribute('target');a.setAttribute('data-platform-source',u.href);a.title='Источник: '+u.href;
   if(!a.textContent.includes(u.href)){var source=d.createElement('span');source.className='castlePlatformCreditSource';source.textContent=' ('+u.href+')';a.append(source)}
  }catch{}});
 }
 d.addEventListener('click',function(e){var a=e.target.closest?.('a[href]');if(!a)return;try{var u=new URL(a.href,location.href);if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin){e.preventDefault();e.stopImmediatePropagation();secureLinks()}}catch{}},true);
 var queued=false;function scheduleLinks(){if(queued)return;queued=true;Promise.resolve().then(function(){queued=false;secureLinks()})}
 d.addEventListener('DOMContentLoaded',function(){secureLinks();new MutationObserver(scheduleLinks).observe(d.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});sendNested()});
})(window,document);
