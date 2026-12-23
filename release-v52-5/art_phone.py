#!/usr/bin/env python3
"""Add responsive phone-only fixed art canvas and independent tool scrollers.
Usage: python patch_art_phone.py input.html output.html
"""
import sys
from pathlib import Path
src=Path(sys.argv[1]).read_text()
if 'art-phone-layout-v1' in src:
    raise SystemExit('Phone layout already installed')
css=r'''<style id="art-phone-layout-v1">
/* Phones only; iPad/tablet and desktop keep their original layout.
   A short side <= 480 CSS pixels catches both phone orientations. */
@media (pointer:coarse) and (max-width:480px), (pointer:coarse) and (max-height:480px) {
  body.artPhoneEditing{height:100vh;height:100dvh;min-height:0;
    overflow:hidden;padding:max(4px,env(safe-area-inset-top)) max(8px,env(safe-area-inset-right)) max(4px,env(safe-area-inset-bottom)) max(8px,env(safe-area-inset-left))}
  body.artPhoneEditing main{height:100%;min-height:0;display:flex;flex-direction:column;gap:4px;padding:0}
  body.artPhoneEditing nav{flex:none;gap:4px;flex-wrap:nowrap;min-width:0}
  body.artPhoneEditing nav .brand{min-width:0;font-size:.80rem;line-height:1.04;gap:3px}
  body.artPhoneEditing nav .brandIcon{display:none}
  body.artPhoneEditing nav button,body.artPhoneEditing nav a{min-height:44px;font-size:.72rem;line-height:1.1;padding:5px 8px;white-space:normal}
  body.artPhoneEditing #artVisitLink{margin-left:auto}
  body.artPhoneEditing #artRoundBar{flex:none;min-height:40px;margin:0;padding:4px 7px;gap:5px;border-radius:12px}
  body.artPhoneEditing #artRoundBar strong{font-size:.84rem;line-height:1.05;display:block}
  body.artPhoneEditing #artRoundBar small{font-size:.68rem;line-height:1.1;margin-top:1px}
  body.artPhoneEditing #artRoundBar output{font-size:.86rem;padding:5px}
  body.artPhoneEditing #artRoundBar button{min-height:44px;font-size:.75rem;padding:4px 7px}
  #editor:not([hidden]),#ownPaper:not([hidden]){flex:1;min-height:0;display:flex;flex-direction:column;max-width:none;width:100%;margin:0}
  #editor .toolLayout,#ownPaper .ownGrid{flex:1;min-height:0;display:grid;grid-template-columns:minmax(0,1fr);
    grid-template-rows:minmax(0,59fr) minmax(0,41fr);align-items:stretch;gap:6px;margin:0;overflow:hidden}
  #editor .boardArea{width:100%;min-height:0;display:flex;flex-direction:column;gap:3px}
  #editor .sheet-caption{flex:none;min-height:0;margin:0;gap:4px}
  #editor .sheet-caption h2{font-size:clamp(.94rem,4vw,1.35rem);line-height:1.08}
  #editor .sheet-caption small{font-size:.67rem;line-height:1.08;margin:1px 0 0}
  #editor .sheet-caption button{min-height:44px;font-size:.72rem;padding:5px 7px;flex:none}
  #editor .boardTools{flex:none;margin:0;gap:4px}
  #editor .boardTools button{min-height:44px;font-size:.74rem;line-height:1.1;padding:3px 8px}
  #editor .previewWrap{flex:1;min-height:0;overflow:hidden;padding:3px;border-radius:14px}
  #editor #board{height:100%;min-height:0;border-radius:10px;overflow:hidden;touch-action:none}
  #editor #board > svg{height:100%;max-height:100%;width:100%;min-height:0;padding:2px}
  #editor .toolbox,#ownPaper .ownPanel{width:100%;min-width:0;min-height:0;align-content:start;
    overflow-x:hidden;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;
    touch-action:pan-y;padding:8px;scroll-padding-bottom:12px;border-radius:15px;scrollbar-width:thin}
  #editor .toolbox>*,#ownPaper .ownPanel>*{min-width:0}
  #editor .toolbox{display:grid;gap:7px}
  #editor .toolbox #castleLooksArt{margin:0}
  #ownPaper .ownHeader{flex:none;flex-wrap:nowrap;align-items:center;margin:0 0 3px;gap:5px}
  #ownPaper .ownHeader h2{font-size:1.1rem;line-height:1.12;margin:0}
  #ownPaper .ownHeader button{font-size:.76rem;min-height:44px;padding:4px 8px;flex:none}
  #ownPaper .ownGrid{grid-template-rows:minmax(0,57fr) minmax(0,43fr)}
  #ownPaper #ownWorkViewport{width:100%;height:100%;min-height:0;display:grid;place-items:center;overflow:hidden;container-type:size}
  /* An actual square drawing surface: no stretching, and its transformed
     coordinate mapping remains identical to the existing pinch implementation. */
  #ownPaper #ownWorkDrawing{width:min(100cqw,100cqh);aspect-ratio:1;min-width:0;min-height:0}
  #ownPaper #ownCanvas{height:auto;aspect-ratio:1;width:100%;background:white}
  #ownPaper .ownOverlay canvas{width:100%;height:100%;aspect-ratio:1}
  #ownPaper #ownWorkViewport{width:min(100%,100%);background:#fffaf6}
  #ownPaper .ownPanel .ownTools{margin-bottom:8px}
  #ownPaper .ownPanel .ownTools button{font-size:.75rem;padding:5px 7px}
  #ownPaper .ownPanel #ownMaterialList{max-height:none;overflow:visible}
  #ownPaper .ownPanel .artPhoneHelp{font-size:.79rem;line-height:1.25;color:#745a73;margin-bottom:8px}
  body.artPhoneEditing #board,body.artPhoneEditing #ownWorkViewport,body.artPhoneEditing #ownCanvas{touch-action:none}
  body.artPhoneEditing .toolbox,body.artPhoneEditing .ownPanel{user-select:none;-webkit-user-select:none}
}
@media (pointer:coarse) and (max-height:480px) and (orientation:landscape) {
  #editor .toolLayout,#ownPaper .ownGrid{grid-template-columns:minmax(0,58fr) minmax(0,42fr);grid-template-rows:minmax(0,1fr)}
  #editor .boardArea{height:100%}
  #editor .sheet-caption small{display:inline}
  #editor .boardTools{margin-top:-1px}
  body.artPhoneEditing nav .brand{font-size:.9rem}
  body.artPhoneEditing #artRoundBar small{font-size:.69rem}
}
</style>'''
# Need use actual square viewport on own mode, as ownPinchChange uses work width/height.
# container-type size on ownGrid not viewport, divide available row using cqh. Better use a wrapper created dynamically for phone; ownWorkViewport stays square.
css=css.replace('#ownPaper #ownWorkViewport{width:100%;height:100%;min-height:0;display:grid;place-items:center;overflow:hidden;container-type:size}', '#ownPaper .artPhoneOwnFrame{width:100%;height:100%;min-height:0;display:grid;place-items:center;overflow:hidden;container-type:size}')
css=css.replace('#ownPaper #ownWorkDrawing{width:min(100cqw,100cqh);aspect-ratio:1;min-width:0;min-height:0}', '#ownPaper #ownWorkViewport{width:min(100cqw,100cqh);height:auto;aspect-ratio:1;min-width:0;min-height:0}\n  #ownPaper #ownWorkDrawing{width:100%;aspect-ratio:1}')
css=css.replace('#ownPaper #ownWorkViewport{width:min(100%,100%);background:#fffaf6}', '#ownPaper .artPhoneOwnFrame{background:#fffaf6;border-radius:14px}')
js=r'''<script id="art-phone-layout-script-v1">
(function(){
 const media=matchMedia('(pointer:coarse) and (max-width:480px), (pointer:coarse) and (max-height:480px)');
 const editor=document.getElementById('editor'), own=document.getElementById('ownPaper');
 const panel=own.querySelector('.ownPanel'), toolbox=editor.querySelector('.toolbox');
 const castle=document.getElementById('castleLooksArt'), ownTools=own.querySelector(':scope > .ownTools');
 const help=own.querySelector('.ownHeader p'), work=document.getElementById('ownWorkViewport');
 // Restore original structure on desktop/tablet, even after phone rotation.
 const homes=new Map();
 for(const x of [castle,ownTools,help,work]){
  const anchor=document.createComment('art phone original position');x.before(anchor);homes.set(x,anchor);
 }
 const frame=document.createElement('div');frame.className='artPhoneOwnFrame';
 function restore(x){homes.get(x).after(x);}
 function update(){
  const phone=media.matches,active=phone&&(!editor.hidden||!own.hidden);
  const was=document.body.classList.contains('artPhoneEditing');
  document.body.classList.toggle('artPhoneEditing',active);
  if(phone){
   if(castle.parentElement!==toolbox)toolbox.prepend(castle);
   if(ownTools.parentElement!==panel)panel.prepend(ownTools);
   if(help.parentElement!==panel){ownTools.before(help);help.classList.add('artPhoneHelp');}
   if(work.parentElement!==frame){homes.get(work).after(frame);frame.append(work);}
  }else{
   for(const x of [castle,ownTools,help,work])restore(x);
   frame.remove();help.classList.remove('artPhoneHelp');
  }
  if(active&&!was){toolbox.scrollTop=0;panel.scrollTop=0;window.scrollTo(0,0);}
 }
 if(media.addEventListener)media.addEventListener('change',update);else media.addListener(update);
 const observer=new MutationObserver(update);
 observer.observe(editor,{attributes:true,attributeFilter:['hidden']});
 observer.observe(own,{attributes:true,attributeFilter:['hidden']});
 update();
})();
</script>'''
assert '</head>' in src and '</body>' in src
out=src.replace('</head>',css+'\n</head>',1).replace('</body>',js+'\n</body>',1)
Path(sys.argv[2]).write_text(out)
