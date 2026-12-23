"""Keep every internal module on this release without changing the saved-data origin."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);version='53.10'
# Version direct link and programmatic returns. The shell catches custom or indirect module routes.
updates={
 'sound.html': [('href="game.html"','href="game.html?v='+version+'"')],
 'art.html': [('href="game.html"','href="game.html?v='+version+'"'),('href="game.html?artinvite=1"','href="game.html?artinvite=1&v='+version+'"'),(".href='game.html'", ".href='game.html?v="+version+"'")],
 'school.html': [("location.href='game.html'", "location.href='game.html?v="+version+"'")],
 'game.html': [('new URL("sound.html",location.href)','new URL("sound.html?v='+version+'",location.href)'),('new URL("school.html",location.href)','new URL("school.html?v='+version+'",location.href)'),('new URL("art.html?from=castle",location.href)','new URL("art.html?from=castle&v='+version+'",location.href)'),("location.assign('art.html?together=1')","location.assign('art.html?together=1&v="+version+"')"),('new URL("index.html",location.href);return t.hash="visit="+e','new URL("index.html?v='+version+'",location.href);return t.hash="visit="+e')],
}
for name,changes in updates.items():
 p=root/name;s=p.read_text()
 for old,new in changes:
  if old not in s:raise SystemExit(f'Missing expected route in {name}: {old}')
  s=s.replace(old,new)
 p.write_text(s)
p=root/'index.html';s=p.read_text();old="source.searchParams.delete('module');target.search=source.searchParams.toString();target.hash=source.hash;\ndocument.getElementById('app').src=target.href;"
new="""source.searchParams.delete('module');target.search=source.searchParams.toString();target.hash=source.hash;
// Cache-bust internal module requests, keeping the parent transport and local data intact.
const release='53.10',frame=document.getElementById('app'),root=new URL('./',location.href);
function versioned(input){try{const u=new URL(input,root);if(u.origin!==root.origin||!u.pathname.startsWith(root.pathname)||!/^(game|art|sound|school)\\.html$/.test(u.pathname.slice(root.pathname.length)))return null;u.searchParams.set('v',release);return u;}catch{return null;}}
frame.addEventListener('load',()=>{try{const here=new URL(frame.contentWindow.location.href),fresh=versioned(here);if(!fresh)return;if(here.searchParams.get('v')!==release){frame.contentWindow.location.replace(fresh.href);return;}frame.contentDocument.addEventListener('click',ev=>{const a=ev.target.closest?.('a[href]');if(!a||a.hasAttribute('download')||a.target&&a.target!=='_self'||ev.defaultPrevented||ev.ctrlKey||ev.metaKey||ev.shiftKey)return;const next=versioned(a.href);if(next&&next.href!==a.href){ev.preventDefault();frame.contentWindow.location.assign(next.href);}},true);}catch{}});
frame.src=versioned(target).href;"""
if old not in s:raise SystemExit('Shell changed')
p.write_text(s.replace(old,new,1))
