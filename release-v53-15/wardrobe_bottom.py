"""Fix only wardrobe opening position, pose, and the lower clothing tray.
Usage: python3 wardrobe_bottom.py /path/to/working-copy/game.html
Idempotent; original input for testing is left untouched by using a copy.
"""
from pathlib import Path
import re,sys
p=Path(sys.argv[1]);s=p.read_text()
marker='id="castleWardrobeBottomV5315"'
if marker in s:
 print('Wardrobe bottom layout already installed');raise SystemExit(0)
def replace(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a));s=s.replace(a,b,1)
def remove_css(selector):
 global s
 pattern=r'(?m)^[ \t]*'+re.escape(selector)+r'\s*\{[^{}]*\}'
 s,n=re.subn(pattern,'',s)
 assert n==1,(selector,n)
# Opening used to move the avatar with BOTH inline coordinates and overriding CSS.
# Do not replace these with another forced location; preserve the current pose.
remove_css('#stage[data-room=wardrobe].clothesOpen .girl:not(.vanitySeated)')
remove_css('#stage[data-room=wardrobe] .girl.closetPreviewLeaving:not(.vanitySeated)')
remove_css('#world #stage[data-room=wardrobe].clothesOpen .girl:not(.vanitySeated)')
remove_css('#world #stage[data-room=wardrobe] .girl.closetPreviewLeaving:not(.vanitySeated)')
remove_css('#stage[data-room=wardrobe].clothesFocus .paintBackdrop')
remove_css('#stage[data-room=wardrobe].clothesFocus .art .worldSky')
replace("const position=stage.classList.contains('vanityFocus')?1:stage.classList.contains('clothesFocus')?0:.5;", "const position=stage.classList.contains('vanityFocus')?1:.5;")
# There must be no move, stand-up, scale change, scene pan, or focus-induced viewport scroll
# just because the wardrobe doors are opened/closed.
m=re.search(r'function previewCloset\(\)\{.*?\n\}(?=\nfunction layout\()',s,re.S);assert m
replace(m[0],'')
replace('if(v.seated)seatGeometry();else if(v.clothes)previewCloset();','if(v.seated)seatGeometry();')
m=re.search(r'function closeCloset\(\)\{.*?\n\}(?=\nfunction toggleCloset\()',s,re.S);assert m
replace(m[0],"""function closeCloset(){
 if(!active())return;view.clothes=false;stage.classList.remove('clothesFocus');
 updateButtons();layout();
}""")
replace(""" if(v.seated||v.walking)stand(true);
 if(v.drawer)shutDrawer();
 v.clothes=true;stage.classList.add('clothesFocus');updateButtons();layout();tone('tap');
 const picked=v.host.querySelector('.mirrorTile[aria-pressed=true]');if(picked)picked.scrollIntoView({block:'nearest',inline:'nearest',behavior:'auto'});""",""" if(v.drawer)shutDrawer();
 v.clothes=true;updateButtons();layout();tone('tap');
 const track=v.host.querySelector('.mirrorTrack'),picked=track?.querySelector('.mirrorTile[aria-pressed=true]');
 if(track&&picked){const a=track.getBoundingClientRect(),b=picked.getBoundingClientRect();const dx=b.left<a.left?b.left-a.left:b.right>a.right?b.right-a.right:0;if(dx)track.scrollBy({left:dx,behavior:'auto'});}
""")
css="""<style id="castleWardrobeBottomV5315">
/* The room and its actor use exactly the same geometry with closed/open doors.
   The wardrobe list is a separate horizontal shelf outside the room artwork. */
#world #stage[data-room=wardrobe]{overflow:visible!important;}
#world #stage[data-room=wardrobe]>.art{overflow:hidden;border-radius:inherit}
#world #stage[data-room=wardrobe] .girl:not(.vanitySeated){transition:none!important}
#world #stage[data-room=wardrobe] .wardrobePlay{
 box-sizing:border-box;position:absolute;left:50%!important;right:auto!important;top:calc(100% + 6px)!important;
 bottom:auto!important;transform:translateX(-50%)!important;width:min(760px,calc(100vw - 16px))!important;
 max-width:calc(100vw - 16px)!important;max-height:134px!important;overflow:hidden!important;
 z-index:116;gap:3px;padding:5px!important;border-radius:18px;
 background:linear-gradient(145deg,#fff3e7f7,#f8e1edf7);border:1px solid #fff9;
 box-shadow:0 6px 16px #855b7b35,inset 0 0 0 1px #e6bca355;
 touch-action:pan-x;overscroll-behavior:contain
}
#world #stage[data-room=wardrobe].clothesOpen .wardrobePlay{display:flex!important}
#world #stage[data-room=wardrobe]:not(.clothesOpen) .wardrobePlay{display:none!important}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTabs{
 min-height:40px;flex-shrink:0;margin-right:44px;justify-content:flex-start;overflow-x:auto;overflow-y:hidden;gap:4px;
 scrollbar-width:none;touch-action:pan-x
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTabs::-webkit-scrollbar{display:none}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTab{
 min-height:40px;flex:0 0 auto;padding:4px 9px;font-size:12px;white-space:nowrap;touch-action:pan-x
}
#world #stage[data-room=wardrobe] .wardrobePlay>.vanityClose{
 position:absolute!important;right:4px!important;top:4px!important;width:40px!important;height:40px!important;min-height:40px!important;
 z-index:2
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorHint{
 font-size:11px;line-height:13px;flex-shrink:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding-inline:5px
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorRow{
 display:grid;grid-template-columns:38px minmax(0,1fr) 38px;gap:4px;min-width:0;flex-shrink:0
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorNudge{
 min-width:38px;min-height:62px;padding:0;touch-action:manipulation
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack{
 height:64px!important;max-height:64px!important;min-height:64px;overflow-x:auto!important;overflow-y:hidden!important;
 gap:5px;flex-shrink:0;touch-action:pan-x;overscroll-behavior-x:contain;scrollbar-width:thin
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile{
 height:62px!important;min-height:62px!important;flex:0 0 70px;grid-template-rows:40px 1fr;gap:1px;padding:2px;touch-action:pan-x
}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile img{height:40px;max-width:100%;object-fit:contain}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile small{font-size:10px;line-height:11px}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile.worldRewardTile{flex-basis:94px;min-width:94px}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile.worldFirstTile{flex-basis:94px;min-width:94px}
/* Portrait already has a reserved room/action/dock layout. Reserve the friend's
   existing button as well, whether the closet is open or closed. */
@media(max-width:1100px) and (orientation:portrait){
 :root:has(#stage[data-room=wardrobe]){--m-action:146px;--m-dock:calc(132px + env(safe-area-inset-bottom,0px))}
 #world #stage[data-room=wardrobe] .wardrobePlay{width:min(calc(100vw - 12px),760px)!important}
}
@media(max-width:600px) and (max-height:680px) and (orientation:portrait){
 :root:has(#stage[data-room=wardrobe]){--m-action:132px}
 #world #stage[data-room=wardrobe] .wardrobePlay{max-height:126px!important;gap:2px;padding:4px!important}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTabs,
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTab{min-height:38px}
 #world #stage[data-room=wardrobe] .wardrobePlay>.vanityClose{height:38px!important;min-height:38px!important;width:38px!important}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack{height:60px!important;max-height:60px!important;min-height:60px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile{height:58px!important;min-height:58px!important;grid-template-rows:37px 1fr}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile img{height:37px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorNudge{min-height:58px}
}
/* Landscape/wide desktop: keep a fixed-size 4:3 stage above the tray; the same
   space is already reserved while closed, so opening cannot shift or scale Mira. */
@media(min-width:1101px),(orientation:landscape) and (min-height:501px){
 #world[data-room=wardrobe]{
  --ward-head:calc(8px + env(safe-area-inset-top,0px));--ward-foot:calc(91px + env(safe-area-inset-bottom,0px));--ward-tray:142px;
  --ward-w:min(calc(100vw - 120px),calc(max(125px,100dvh - var(--ward-head) - var(--ward-foot) - var(--ward-tray) - 8px)*1.3383));
  --ward-h:calc(var(--ward-w)*.7472)
 }
 #world #stage[data-room=wardrobe]{
  inset:auto!important;left:50%!important;top:var(--ward-head)!important;margin:0!important;transform:translateX(-50%)!important;
  width:var(--ward-w)!important;height:var(--ward-h)!important;overflow:visible!important;border-radius:20px!important;
  box-shadow:0 6px 25px #856a9657!important
 }
 #world #stage[data-room=wardrobe] .paintBackdrop,#world #stage[data-room=wardrobe]>.art>.custom{object-fit:fill!important}
 #world #stage[data-room=wardrobe] .wardrobePlay{width:min(760px,calc(100vw - 270px))!important}
}
@media(orientation:landscape) and (max-height:500px){
 :root:has(#stage[data-room=wardrobe]){
  --ward-tray:calc(132px + env(safe-area-inset-top,0px) + env(safe-area-inset-bottom,0px));--ward-w:min(calc(100vw - 2*var(--m-side)),calc(max(100px,100dvh - var(--ward-tray) - 10px)*1.3383));--ward-h:calc(var(--ward-w)*.7472)
 }
 #world #stage[data-room=wardrobe]{
  inset:auto!important;left:50%!important;top:calc(4px + env(safe-area-inset-top,0px))!important;margin:0!important;transform:translateX(-50%)!important;
  width:var(--ward-w)!important;height:var(--ward-h)!important;overflow:visible!important
 }
 #world #stage[data-room=wardrobe] .wardrobePlay{width:min(760px,calc(100vw - 2*var(--m-side)))!important;max-height:126px!important;padding:4px!important;gap:2px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTabs,
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTab{min-height:38px}
 #world #stage[data-room=wardrobe] .wardrobePlay>.vanityClose{height:38px!important;min-height:38px!important;width:38px!important}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack{height:62px!important;max-height:62px!important;min-height:62px}
}
</style>"""
# Last style in head takes precedence over old responsive positions.
replace('</head>',css+'\n</head>')
p.write_text(s)
print('Installed fixed wardrobe room and separate lower clothing shelf')
