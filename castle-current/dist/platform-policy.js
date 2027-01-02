/* Local family game: no external navigation, network invites, tracking or payments. */
(()=>{'use strict';
 window.CastlePlatformEmbed=true;
 window.CastlePlatformEmbedPaused=()=>window.CastlePlatformChild?.isPaused?.()===true||window.CastleVK?.state.paused===true;
 window.CastlePlatformLocalVisit=()=>Promise.resolve(new Response(JSON.stringify({error:'Сетевые визиты пока недоступны. Играйте локально.'}),{status:503,headers:{'Content-Type':'application/json'}}));
 window.CastlePeerFetch=window.CastlePlatformLocalVisit;
 const external=a=>{try{const u=new URL(a.getAttribute('href'),location.href);return /^https?:$/.test(u.protocol)&&u.origin!==location.origin||/^(mailto|tel|sms):$/.test(u.protocol)}catch{return false}};
 function secure(a){if(!a?.href||!external(a))return;const href=a.href;a.removeAttribute('href');a.removeAttribute('target');a.setAttribute('data-platform-source',href);a.title='Источник: '+href;if(!a.textContent.includes(href)){const span=document.createElement('span');span.className='castlePlatformCreditSource';span.textContent=' ('+href+')';a.append(span)}}
 function scan(n){if(n.nodeType!==1)return;if(n.matches?.('a[href]'))secure(n);n.querySelectorAll?.('a[href]').forEach(secure)}
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a||!external(a))return;e.preventDefault();e.stopImmediatePropagation();secure(a)},true);
 document.addEventListener('DOMContentLoaded',()=>{scan(document.body);new MutationObserver(records=>{for(const r of records){if(r.type==='attributes'){if(r.target.matches('a[href]'))secure(r.target)}else for(const n of r.addedNodes)scan(n)}}).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['href']})});
 try{const open=window.open.bind(window);window.open=(url,...args)=>{if(!url)return null;try{const u=new URL(url,location.href);if(u.origin!==location.origin||!/^https?:$/.test(u.protocol))return null;location.assign(u.href);return null}catch{return null}}}catch{}
})();
