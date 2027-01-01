#!/usr/bin/env python3
"""Deterministic final Pages patch: a single-player public beta only, no network visits.
Run AFTER draft/preview packaging, against the assembled Pages root. The root HTML
and peer endpoints are changed, not the independent Yandex/private builds.
"""
from pathlib import Path
import base64, hashlib, html, re, sys
root=Path(sys.argv[1])
PAGES=('index.html','mobile.html','game.html','game-mobile.html','art.html','sound.html','school.html','zoo.html','culture.html','island.html','dragon-talk.html','parent.html','restoration-room.html')
MSG='Онлайн-визиты пока отключены. Можно играть одной.'
SAFETY='''(()=>{'use strict';
 const message='Онлайн-визиты пока отключены. Можно играть одной.';
 Object.defineProperty(window,'CastleReleaseLocalOnly',{value:true,writable:false});
 const localResponse=async()=>new Response(JSON.stringify({error:message}),{status:410,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}});
 Object.defineProperty(window,'CastlePeerFetch',{value:localResponse,writable:false});
 // Only the expired network handoff is removed. Never clear localStorage or IndexedDB.
 try{sessionStorage.removeItem('cloud-castle.visit.art.v1')}catch{}
 // Old invitations open the solo game and explain why the network room is unavailable.
 try{const u=new URL(location.href),invite=/^#visit=/.test(u.hash)||u.searchParams.get('artinvite')==='1'||u.searchParams.get('together')==='1';
 if(invite){if(/^#visit=/.test(u.hash))u.hash='';u.searchParams.delete('artinvite');u.searchParams.delete('together');history.replaceState(null,'',u.href);if(window===window.top){document.addEventListener('DOMContentLoaded',()=>{const p=document.createElement('p');p.setAttribute('role','status');p.className='castleLocalStatus';p.textContent=message;document.body.append(p);setTimeout(()=>p.remove(),6000)},{once:true})}}}catch{}
 document.addEventListener('click',e=>{const a=e.target.closest?.('a[href]');if(!a)return;try{const u=new URL(a.getAttribute('href'),location.href);if(u.protocol==='javascript:'){e.preventDefault();e.stopImmediatePropagation();return}if(/^https?:$/.test(u.protocol)&&u.origin!==location.origin){a.rel='noopener noreferrer'}}catch{}},true);
})();\n'''
(root/'castle-release-safety-r21.js').write_text(SAFETY)
CSS='''<style id="castlePublicSafety">#visitEntry,#visitHUD,#artVisitLink,#artLobby,#artExhibit{display:none!important}.castleLocalStatus{position:fixed;z-index:2147483647;inset:auto 12px 12px;padding:12px;background:#fff2df;color:#67416d;border:1px solid #d5a28a;border-radius:12px;text-align:center;font:600 16px/1.4 system-ui;pointer-events:none}</style>'''
BOOT_RE=r'<script src="peer/peerjs-1\.5\.5\.min\.js"></script>\s*<script>\s*const transportReady=Promise\.all\(.*?\n</script>'

def exactly(text,old,new,name):
 if text.count(old)!=1: raise ValueError(f'{name}: expected exactly one {old[:80]!r}, got {text.count(old)}')
 return text.replace(old,new,1)

def content_policy(text):
 # Hash the original inline blocks, preserving all actual game JS including scripts
 # sensitive to whitespace. No unsafe-inline/eval for script and no arbitrary handlers.
 hashes=[]
 for attrs,body in re.findall(r'<script\b([^>]*)>(.*?)</script\s*>',text,re.I|re.S):
  if re.search(r'\bsrc\s*=',attrs,re.I) or not body:continue
  hashes.append("'sha256-"+base64.b64encode(hashlib.sha256(body.encode()).digest()).decode()+"'")
 scripts="script-src 'self' "+' '.join(dict.fromkeys(hashes))
 return "; ".join(["default-src 'none'",scripts,"script-src-attr 'none'","style-src 'self' 'unsafe-inline'","img-src 'self' data: blob:","media-src 'self' data: blob:","font-src 'self' data:","connect-src 'self' blob: data:","frame-src 'self'","worker-src 'self' blob:","manifest-src 'self'","object-src 'none'","base-uri 'none'","form-action 'self'"])

for name in PAGES:
 p=root/name;s=p.read_text()
 if name in ('index.html','mobile.html'):
  s,n=re.subn(BOOT_RE,'',s,flags=re.S);assert n==1,(name,n)
 if name in ('game.html','game-mobile.html'):
  s=exactly(s,'function readVisitInvite(e=location.hash){return/^#visit=([0-9]{8})$/.exec(e)?.[1]||""}','function readVisitInvite(){return ""}',name)
  s=exactly(s,'function visitOpenMenu(e="main"){if(bridge)return;','function visitOpenMenu(e="main"){if(window.CastleReleaseLocalOnly)return;if(bridge)return;',name)
  s=exactly(s,'(typeof top.CastlePeerFetch===\'function\'?top.CastlePeerFetch:fetch)("visit",','window.CastlePeerFetch("visit",',name)
 if name=='art.html':
  s=exactly(s,"(typeof top.CastlePeerFetch==='function'?top.CastlePeerFetch:fetch)('visit',","window.CastlePeerFetch('visit',",name)
  s=exactly(s,"function lobbyOpen(){paint();dialog(lobby,true);}","function lobbyOpen(){if(window.CastleReleaseLocalOnly)return;paint();dialog(lobby,true);}",name)
  s=exactly(s,"function session(){try{const a=JSON.parse(sessionStorage.getItem(KEY)||'null');","function session(){if(window.CastleReleaseLocalOnly)return null;try{const a=JSON.parse(sessionStorage.getItem(KEY)||'null');",name)
 # Keep all assets and stored progress; invalidate cached old HTML so future visits do not
 # silently run the previous network-enabled build on the next online launch.
 s=s.replace('53.65r20','53.65r20-safe1')
 s=exactly(s,'<head>','<head><script src="castle-release-safety-r21.js?v=1"></script>'+CSS,name)
 policy=content_policy(s)
 meta='<meta http-equiv="Content-Security-Policy" content="'+html.escape(policy,quote=True)+'"><meta name="referrer" content="no-referrer">'
 s=exactly(s,'<head>','<head>'+meta,name)
 p.write_text(s)

# Old cached pages may still request these same endpoint paths. Those modules must fail
# closed too; leave their prior implementations in Git history, not the new build.
(root/'peer/transport.mjs').write_text("export function createTransport(){const deny=async()=>new Response(JSON.stringify({error:"+repr(MSG)+"}),{status:410,headers:{'Content-Type':'application/json'}});return {request:deny,fetch:deny,reset(){}}}\n")
(root/'peer/firebase-config.mjs').write_text("// No Firebase configuration is shipped by this local-only release.\nexport default Object.freeze({enabled:false});\n")
(root/'peer/firebase-peer.mjs').write_text("export const FirebasePeer=null; export async function sdk(){throw Error('Network visits disabled')}\n")
# Keep license notices; old direct vendor URLs are not runtime code in this release.
for name in ('peerjs-1.5.5.min.js','firebase-app-compat.js','firebase-auth-compat.js','firebase-database-compat.js'):
 (root/'peer'/name).write_text('/* Network library not active in this local-only release. License notices retained. */\n')
sw=root/'sw.js';s=sw.read_text().replace('53.65r20','53.65r20-safe1')
s=exactly(s,"'assets/app-icon-512.png','national-costumes.js'","'assets/app-icon-512.png','castle-release-safety-r21.js','national-costumes.js'",'sw.js')
s=exactly(s,"await cache.addAll(shell.map(p=>new URL(p,BASE).href));","await cache.addAll(shell.map(p=>new URL(p,BASE).href));await self.skipWaiting();",'sw.js')
s=exactly(s,".map(k=>caches.delete(k)))))});",".map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});",'sw.js')
sw.write_text(s)
print('Local-only release: 13 pages, exact CSP hashes, no PeerJS/Firebase boot, SW migration')
