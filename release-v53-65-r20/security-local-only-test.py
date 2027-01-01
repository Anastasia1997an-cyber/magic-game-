#!/usr/bin/env python3
import pathlib,re,hashlib,base64,html,subprocess,sys
r=pathlib.Path(sys.argv[1]);count=0
for p in r.glob('*.html'):
 s=p.read_text();m=re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]+)"',s)
 assert m,p
 policy=html.unescape(m[1]);assert "script-src-attr 'none'" in policy
 for attrs,body in re.findall(r'<script\b([^>]*)>(.*?)</script\s*>',s,re.I|re.S):
  if re.search(r'\bsrc\s*=',attrs,re.I) or not body:continue
  digest=base64.b64encode(hashlib.sha256(body.encode()).digest()).decode();assert 'sha256-'+digest in policy,(p,digest)
  if 'type=' in attrs and 'module' not in attrs and 'javascript' not in attrs:continue
  subprocess.run(['node']+(['--input-type=module'] if 'module' in attrs else [])+['--check'],input=body,text=True,check=True);count+=1
 assert 'peer/peerjs-' not in s and "import('./peer/" not in s,p
 assert "unsafe-inline" not in re.search(r'script-src [^;]*',policy)[0]
 assert "https:" not in re.search(r'connect-src [^;]*',policy)[0]
print('CSP hashes and executable blocks verified:',count)
for file in ('sw.js','castle-release-safety-r21.js','peer/transport.mjs','peer/firebase-peer.mjs','peer/firebase-config.mjs'):
 subprocess.run(['node','--check',str(r/file)],check=True)
# Isolated test of the actual new runtime module; constructing a transport or opening
# any network connection is a failure. No real network user/room is created.
transport=(r/'peer/transport.mjs').resolve().as_uri();firebase=(r/'peer/firebase-peer.mjs').resolve().as_uri();cfg=(r/'peer/firebase-config.mjs').resolve().as_uri()
j=f'''import {{createTransport}} from {transport!r};import {{FirebasePeer}} from {firebase!r};import cfg from {cfg!r};
if(FirebasePeer!==null || cfg.enabled!==false)throw Error('Firebase alive');
class ForbiddenPeer{{constructor(){{throw Error('Peer object must not construct')}}}}
for(const op of ['create','join','sync','send','artFill','close']){{let r=await createTransport(ForbiddenPeer,{{fallbackPeer:ForbiddenPeer}}).request({{op}});if(r.status!==410)throw Error(op+' sent');}}
console.log('All six network operations denied locally; transport cannot construct Peer objects');'''
subprocess.run(['node','--input-type=module'],input=j,text=True,check=True)
# Verify old invite links fail closed without modifying any player progress.
boot=(r/'castle-release-safety-r21.js').resolve().as_uri()
j=f'''import {{readFileSync}} from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const src=readFileSync(new URL({boot!r}),'utf8');let removed=[];let nav='';let fetchCalls=0;
const env={{localStorage:{{clear(){{throw Error('must preserve saves')}},getItem(){{return 'old'}}}},sessionStorage:{{removeItem(k){{removed.push(k)}}}},indexedDB:{{deleteDatabase(){{throw Error('must preserve db')}}}},fetch(){{fetchCalls++;throw Error('network denied')}},document:{{addEventListener(){{}}}},location:{{href:'https://test.example/game?artinvite=1#visit=12345678'}},history:{{replaceState(a,b,u){{nav=u}}}},URL,Response,Object,window:null,setTimeout:()=>0}};
env.window=env;env.top=env;vm.createContext(env);vm.runInContext(src,env);assert.equal(env.CastleReleaseLocalOnly,true);assert.deepEqual(removed,['cloud-castle.visit.art.v1']);assert.equal(nav,'https://test.example/game');let result=await env.CastlePeerFetch('visit');assert.equal(result.status,410);assert.equal(fetchCalls,0);assert.equal(env.localStorage.getItem('anything'),'old');console.log('PASS obsolete invite stripped, only visit session removed, no network and saves untouched');'''
subprocess.run(['node','--input-type=module'],input=j,text=True,check=True)
