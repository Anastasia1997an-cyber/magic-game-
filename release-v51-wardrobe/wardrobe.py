"""Wardrobe dock: steady avatar; leave the entire scene available for cosmetics."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
a=s.index('function previewCloset(){');b=s.index('function layout(){',a)
assert a>0 and b>a
s=s[:a]+"""function previewCloset(){
 if(!active()||!view.clothes||view.seated||view.walking)return;
 const sw=stage.clientWidth,sh=stage.clientHeight;if(!sw||!sh)return;
 // The real standing pose keeps its fixed height. A gallery must never size the avatar.
 const portrait=matchMedia('(orientation:portrait) and (max-width:1100px)').matches,short=matchMedia('(orientation:landscape) and (max-height:510px)').matches;
 let x=portrait?50:short?25:73,y=portrait?room.princess[1]:short?80:67;
 girl.style.removeProperty('--closetHeight');
 girl.style.setProperty('--closetX',x+'%');girl.style.setProperty('--closetY',y+'%');at(girl,x,y);
}
"""+s[b:]
old="left:var(--closetX,58%)!important;top:var(--closetY,67%)!important;height:var(--closetHeight,44%)!important;"
assert s.count(old)==1
s=s.replace(old,"left:var(--closetX,58%)!important;top:var(--closetY,67%)!important;")
# A compact seated pose uses slightly more of the stool area, leaving her face reachable.
old="const hemOnly=ratio>=.665,baseHeight=g.h*(hemOnly?.272:.303),maxW=Math.min(g.w*.19,w*.42);"
assert s.count(old)==1
s=s.replace(old,"const hemOnly=ratio>=.665,phone=compactPhone(),baseHeight=g.h*(phone?(hemOnly?.33:.36):(hemOnly?.272:.303)),maxW=Math.min(g.w*(phone?.225:.19),w*.42);")
# The original early wardrobe CSS pinned the avatar's coordinates even during seated poses.
for old in ['#stage[data-room=wardrobe] .girl{left:34%!important;top:80%!important;height:50%}', '#stage[data-room=wardrobe] .girl{top:58.5%!important}']:
 assert s.count(old)==1
 s=s.replace(old,'')
css="""
<style id="castleWardrobeDockV512">
/* Gallery and make-up drawer never participate in the standing avatar dimensions. */
#world #stage[data-room=wardrobe] .girl:not(.vanitySeated){height:min(var(--h,46%),49%)!important}
#world #stage[data-room=wardrobe].clothesOpen .girl:not(.vanitySeated){transition:left .2s ease-out,top .2s ease-out!important}
#world #stage[data-room=wardrobe] .girl.closetPreviewLeaving:not(.vanitySeated){transition:left .2s ease-out,top .2s ease-out!important}
#world[data-room=wardrobe],#world #stage[data-room=wardrobe]{touch-action:auto}
#world #stage[data-room=wardrobe] .wardrobePlay,#world #stage[data-room=wardrobe] .mirrorTrack,#world #stage[data-room=wardrobe] .mirrorTabs{touch-action:pan-x;overscroll-behavior:contain}
#world #stage[data-room=wardrobe] .vanityTools .vanityTool{touch-action:none}
@media (min-width:601px) and (orientation:landscape) and (min-height:511px){
 #world #stage[data-room=wardrobe] .vanityCosmetics{left:3%;right:auto;transform:none;width:min(560px,45%);top:calc(80px + env(safe-area-inset-top));}
 #world #stage[data-room=wardrobe] .vanityTools{grid-template-columns:repeat(3,minmax(0,1fr))}
}
@media (orientation:landscape) and (max-height:510px){
 #world #stage[data-room=wardrobe] .vanityCosmetics{left:3%;right:auto;transform:none;width:44%;top:12%;bottom:auto;max-height:85%;overflow:auto}
 #world #stage[data-room=wardrobe].clothesOpen .wardrobePlay{top:12%;left:auto;right:3%;bottom:auto;transform:none;width:48%;max-height:80%;overflow:auto}
 #world #stage[data-room=wardrobe] .vanityClose{width:38px;height:38px}
}
@media (max-width:1100px) and (orientation:portrait){
 :root:has(#stage[data-room=wardrobe]){--m-action:142px}
 #world #stage[data-room=wardrobe].clothesOpen .wardrobePlay,
 #world #stage[data-room=wardrobe] .vanityCosmetics{
  position:absolute;display:flex;top:calc(100% + 6px)!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;
  width:min(calc(100vw - 12px),760px)!important;max-width:calc(100vw - 12px)!important;
  max-height:calc(var(--m-action) - 8px)!important;box-sizing:border-box;gap:4px;padding:5px!important;border-radius:17px;
 }
 #world #stage[data-room=wardrobe] .vanityCosmetics[hidden]{display:none!important}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTabs{margin-right:40px;flex-shrink:0;justify-content:flex-start;overflow-x:auto;gap:3px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTab{min-height:38px;padding:4px 7px;flex:0 0 auto;font-size:12px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorHint{font-size:10px;line-height:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex-shrink:0}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorHint:empty{display:none}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorRow{grid-template-columns:38px minmax(0,1fr) 38px;flex-shrink:0;gap:3px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack{height:67px;max-height:67px;overflow-x:auto;overflow-y:hidden;touch-action:pan-x}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile{flex:0 0 64px;height:65px;min-height:65px;grid-template-rows:42px 1fr;gap:1px;padding:2px;touch-action:pan-x}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile img{height:42px}
 #world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile small{font-size:10px}
 #world #stage[data-room=wardrobe] .vanityCosmetics .vanityTopline{min-height:28px;padding-inline:37px}
 #world #stage[data-room=wardrobe] .vanityClose{width:38px;height:38px;font-size:19px;top:-2px;right:0}
 #world #stage[data-room=wardrobe] .vanityTools{grid-template-columns:repeat(6,minmax(0,1fr));gap:3px}
 #world #stage[data-room=wardrobe] .vanityTools .vanityTool{height:54px;min-height:54px;font-size:9px;padding:2px;gap:2px}
 #world #stage[data-room=wardrobe] .vanityTools .vanityTool img{width:31px;height:31px;max-width:100%}
 #world #stage[data-room=wardrobe] .vanityHint{font-size:11px;line-height:13px;min-height:13px;white-space:normal}
 #world #stage[data-room=wardrobe] .vanityHandTool{width:clamp(34px,14vw,51px);height:clamp(34px,14vw,51px)}
 #world #stage[data-room=wardrobe] .mirrorBackBar{top:3px!important}
}
@media (max-width:600px) and (orientation:portrait){
 :root:has(#stage[data-room=wardrobe]){--m-dock:calc(59px + env(safe-area-inset-bottom,0px))}
 body:has(#stage[data-room=wardrobe]) .toolbar.dock{
  grid-template-columns:repeat(7,minmax(0,1fr))!important;grid-auto-rows:44px!important;width:min(calc(100vw - 10px),370px)!important;
  max-width:calc(100vw - 10px)!important;gap:2px!important;padding:3px!important;
 }
 body:has(#stage[data-room=wardrobe]) .toolbar.dock .icon{min-width:0!important;width:100%!important;height:44px!important;min-height:44px!important}
}
</style>
"""
assert s.count('</head>')==1
p.write_text(s.replace('</head>',css+'</head>',1))
