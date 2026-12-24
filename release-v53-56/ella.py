from pathlib import Path
import sys
root=Path(sys.argv[1]);f=root/'game.html';s=f.read_text()
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
start=s.index('function renderBabyEmotion(q,asset,mood,dirty){');end=s.index('function syncBabyFeel(',start)
core=(Path(__file__).parent/'mouth-core.js').read_text().replace('__ELLA_MOUTH_MAP__',(Path(__file__).parent/'mouth-map.json').read_text());s=s[:start]+core+'''function renderBabyEmotion(q,asset,mood,dirty){
 const img=q?.querySelector('img');if(!img)return;const base=ellaArtURL(asset);if(!base)return;
 // The artist's own natural smile is the happy/coo expression, not a
 // painted-on replacement. Keep the existing sounds, tears, and care cues.
 const mark=ellaMouthMap[base.split('/').pop()],sad=mood==='sad'&&!!mark&&mark[7]!==2,key=base+'|'+(sad?'natural-pout':'')+'|'+Number(dirty);
 if(img.reactionKey===key&&(img.getAttribute('src')===base||img.ellaPendingURL||babyFaceCache.has(key)))return;
 img.reactionKey=key;
 if(!sad&&!dirty){if(img.ellaPendingURL&&img.ellaPendingURL!==base){img.ellaImageTicket=(img.ellaImageTicket||0)+1;img.ellaPendingURL='';}ellaSwapImage(img,base,asset);return;}
 if(babyFaceCache.has(key)){ellaSwapImage(img,babyFaceCache.get(key),asset);return;}
 const source=new Image();source.onload=()=>{if(!img.isConnected||img.reactionKey!==key||img.dataset.asset!==asset)return;try{
 const w=source.naturalWidth,h=source.naturalHeight,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const c=canvas.getContext('2d');c.drawImage(source,0,0);
 const changed=sad&&ellaNaturalPout(c,source,asset);if(!changed&&!dirty){ellaSwapImage(img,base,asset);return;}
 if(dirty){c.globalCompositeOperation='source-atop';babyMarks(c,source);c.globalCompositeOperation='source-over';}
 const url=canvas.toDataURL('image/png');if(babyFaceCache.size>=12)babyFaceCache.delete(babyFaceCache.keys().next().value);babyFaceCache.set(key,url);ellaSwapImage(img,url,asset);
 }catch{ellaSwapImage(img,base,asset);}};
 source.onerror=()=>{if(img.reactionKey===key)ellaSwapImage(img,base,asset);};source.src=base;
}
'''+s[end:];assert 'ELLA_NATURAL_MOUTH_V555' in s;f.write_text(s)
