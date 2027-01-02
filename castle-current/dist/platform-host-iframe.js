/* Own-host iframe platform candidate ONLY. SDK script must be loaded from
   https://sdk.games.s3.yandex.net/sdk.js; not valid for Yandex-hosted ZIP. */
(function(w,d){
 'use strict';
 var sdk=null,initPromise=null,ready=false,readyRequested=false,readyFrame=null,platformPaused=false,focusPaused=false,hidden=!!d.hidden,portalLanguage='ru',raf=0;
 function currentFrame(){return d.getElementById('app')}
 function state(){return {paused:platformPaused||focusPaused||hidden,portalLanguage:portalLanguage,language:language(['ru'],'ru'),sdkAvailable:!!sdk,ready:ready}}
 function language(supported,fallback){return supported&&supported.indexOf(portalLanguage)!==-1?portalLanguage:(fallback||'ru')}
 function send(){var f=currentFrame();if(!f?.contentWindow)return;f.contentWindow.postMessage({kind:'castle-yandex-platform-state',state:state()},location.origin)}
 function readyCheck(){
  raf=0;if(!sdk||!readyRequested||ready||readyFrame!==currentFrame()?.contentWindow)return;
  try{if(readyFrame.CastleLoading?.isReady?.()===false||d.querySelector('.castleTransit:not([hidden])')){raf=requestAnimationFrame(readyCheck);return}}catch{return}
  if(!sdk.features?.LoadingAPI||typeof sdk.features.LoadingAPI.ready!=='function'){console.error('Yandex LoadingAPI unavailable');return}
  try{sdk.features.LoadingAPI.ready();ready=true;send()}catch(e){console.error('Yandex ready failed',e)}
 }
 function scheduleReady(){if(!raf)raf=requestAnimationFrame(readyCheck)}
 function init(){
  if(initPromise)return initPromise;
  initPromise=Promise.resolve().then(function(){
   if(!w.YaGames||typeof w.YaGames.init!=='function')throw Error('Yandex SDK unavailable');
   return w.YaGames.init();
  }).then(function(v){if(!v)throw Error('Yandex SDK unavailable');sdk=v;
   portalLanguage=typeof sdk.environment?.i18n?.lang==='string'?sdk.environment.i18n.lang:'ru';
   if(typeof sdk.on==='function'){sdk.on('game_api_pause',function(){platformPaused=true;send()});sdk.on('game_api_resume',function(){platformPaused=false;send()})}
   send();scheduleReady();return sdk;
  }).catch(function(e){console.warn('Yandex SDK init failed; not ready for moderation',e);return null});
  return initPromise;
 }
 w.CastlePlatformInit=init;
 w.CastlePlatformState=state;
 w.CastlePlatformLanguage=language;
 w.CastlePlatformReady=function(source){if(source!==currentFrame()?.contentWindow)return false;readyRequested=true;readyFrame=source;scheduleReady();return true};
 w.addEventListener('message',function(e){var f=currentFrame();if(e.origin===location.origin&&e.source===f?.contentWindow&&e.data?.kind==='castle-yandex-platform-request')send()});
 d.addEventListener('visibilitychange',function(){hidden=!!d.hidden;send()});
 // Focus changes inside the same-origin game iframe must not be interpreted as loss of game focus.
 function checkFocus(){setTimeout(function(){focusPaused=!d.hasFocus();send()},0)}
 w.addEventListener('focus',checkFocus);w.addEventListener('blur',checkFocus);
 d.addEventListener('DOMContentLoaded',function(){var f=currentFrame();if(f)f.addEventListener('load',send);send()});
})(window,document);
