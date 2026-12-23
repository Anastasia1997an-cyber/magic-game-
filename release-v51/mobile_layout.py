"""Responsive game board, safe phone controls, bath staging and avatar-only nanny."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(old,new):
 global s
 n=s.count(old)
 if n!=1: raise RuntimeError(f'{n} matches for {old[:110]!r}')
 s=s.replace(old,new,1)
# The helper never occupies a walkable spot, even while completing tasks.
a=s.index('function mountNanny(){');b=s.index('function dismissNanny(){',a)
s=s[:a]+"function mountNanny(){stage.querySelector('.nannyScene')?.remove();return null;}\n"+s[b:]
replace("const[o,a,r]=room.princess,n=paintedHero(e);stage.style.setProperty(\"--heroStandingHeight\",Math.min(r,46)+\"%\"),girl=makeEntity(\"princess\",\"princess\",o,a,r,", "const[o,a,r]=room.princess,n=paintedHero(e),h=compactPhone()?Math.min(49,r*1.14):r;stage.style.setProperty(\"--heroStandingHeight\",Math.min(h,49)+\"%\"),girl=makeEntity(\"princess\",\"princess\",o,a,h,")
# Keep bath animals in the clear foreground lane; explicit bathing anchors still use their own geometry.
replace('function defaultPetSpot(e,t){','function compactPhone(){return matchMedia("(max-width:600px) and (orientation:portrait), (orientation:landscape) and (max-height:500px)").matches}function bathFloor(x,y){return[limit(Number.isFinite(x)?x:50,10,90),limit(Number.isFinite(y)?y:94,92,95)]}function defaultPetSpot(e,t){if(room.id==="bathroom")return[13+((e%5)*18.5),92+Math.floor(e/5)%2*2];')
replace('function mountLocalPet(e,t,o){const[a,r]=e.position||defaultPetSpot(t,o),n=pic(', 'function mountLocalPet(e,t,o){const base=e.position||defaultPetSpot(t,o),[a,r]=room.id==="bathroom"?bathFloor(...base):base,n=pic(')
replace('"kitchen"===room.id&&([t,o]=kitchenNearest(t,o),at(e,t,o)),a.position=[t,o];', '"kitchen"===room.id&&([t,o]=kitchenNearest(t,o),at(e,t,o)),"bathroom"===room.id&&([t,o]=bathFloor(t,o),at(e,t,o)),a.position=[t,o];')
replace('const i="kitchen"===room.id?kitchenRoute(e.x,e.y,t,o):walkLine([[e.x,e.y],[t,o]]);', 'const i="kitchen"===room.id?kitchenRoute(e.x,e.y,t,o):"bathroom"===room.id?walkLine([bathFloor(e.x,e.y),bathFloor(t,o)]):walkLine([[e.x,e.y],[t,o]]);')
# Duck placement is tied to actual bath bounds, not stray floor coordinates.
replace('function layoutCare(e=!0){if("bathroom"!==room.id)return;', 'function layoutBathDuck(){const duck=itemNode("duck"),tub=itemNode("bath");if(!duck||!tub)return;const b=fitImage(tub);if(!b.width||!b.height)return;duck.style.setProperty("--h",Math.max(3,Math.min(7,100*b.height/stage.clientHeight*.24))+"%");at(duck,...normalized(b.left+.76*b.width,b.top+.57*b.height));duck.style.zIndex=String(actionState.inBath?104:82);duck.classList.add("bathDuckDocked");}\nfunction layoutCare(e=!0){if("bathroom"!==room.id)return;')
replace('e&&actionState.carePet&&!heroWalk&&posePetHelper(!1),relocateSoap()}function careShelf', 'e&&actionState.carePet&&!heroWalk&&posePetHelper(!1),layoutBathDuck(),relocateSoap()}function careShelf')
# The bath private layer can change state independently of the layout pass.
replace('function refreshBath(){const e=itemNode("bath");if(girl&&e){','function refreshBath(){const e=itemNode("bath");if(girl&&e){') # anchor only
replace('at(girl,...t)}markDirt()}}function stopPrincessBath', 'at(girl,...t)}layoutBathDuck();markDirt()}}function stopPrincessBath')
# Reapply proportional hero standing sizing and anchors on orientation changes without losing saved poses.
# Full room redraw on orientation is avoided; existing resize geometry updates seats and baths.
# Use a dedicated body class for narrow phones; CSS also handles Android and desktop resized windows.
css='''
/* Responsive compact board for phones (iOS and Android). Desktop/tablet layouts retain their original sizes. */
#stage .nannyScene{display:none!important;pointer-events:none!important}
#stage .bathDuckDocked{max-width:8%;pointer-events:auto}
#stage .bathDuckDocked>.hit{pointer-events:auto}
@media (max-width:1100px) and (orientation:portrait){
 :root{--m-top:calc(150px + env(safe-area-inset-top,0px));--m-dock:calc(108px + env(safe-area-inset-bottom,0px));--m-action:102px;--m-board-w:min(calc(100vw - 12px),calc(max(125px,100dvh - var(--m-top) - var(--m-dock) - var(--m-action)) * 1.3383));--m-board-h:calc(var(--m-board-w) * .7472);--m-board-top:max(var(--m-top),min(calc((100dvh - var(--m-board-h) - 70px)/2),calc(100dvh - var(--m-dock) - var(--m-action) - var(--m-board-h))));--m-board-end:calc(var(--m-board-top) + var(--m-board-h));}
 #world,#world[data-room]{background:radial-gradient(ellipse at 48% 38%,#fff5fb,#f9e3ed 50%,#e0c3e6)!important;}
 #world #stage{inset:auto;left:50%;top:var(--m-board-top);transform:translateX(-50%);margin:0;width:var(--m-board-w)!important;height:var(--m-board-h)!important;overflow:visible!important;border:0;border-radius:20px!important;box-shadow:0 6px 25px #856a9657!important;}
 #stage>.art{overflow:hidden;border-radius:20px;}
 #stage .paintBackdrop,#stage>.art>.custom{object-fit:fill!important;}
 #stage .worldSky,#stage .wallLights,#stage .art .worldSky{left:0!important;width:100%!important;transform:none!important;}
 .toolbar.top{top:calc(7px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;gap:4px;}
 .toolbar.top.left{left:calc(8px + env(safe-area-inset-left,0px))!important;right:auto!important;}
 .toolbar.top .icon,.nav,.characterNamesButton,.nannyBell{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;}
 #petOverview{top:calc(7px + env(safe-area-inset-top,0px))!important;left:50%!important;}
 #petOverview .petOverviewToggle{width:48px;min-width:48px;min-height:44px;padding:0;gap:2px;}
 #petOverview .petOverviewToggleLabel{display:none!important;}
 #petOverview .petOverviewToggleBadge{min-width:17px;width:17px;height:17px;padding:0;font-size:10px;}
 #petOverview .petOverviewPanel{top:calc(100% + 8px);width:calc(100vw - 16px);max-height:calc(100dvh - 72px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));}
 .storyBookButton{top:calc(56px + env(safe-area-inset-top,0px))!important;left:calc(8px + env(safe-area-inset-left,0px))!important;transform:none!important;min-height:44px;padding:4px 8px;gap:3px;}
 .characterNamesButton{top:calc(56px + env(safe-area-inset-top,0px))!important;left:calc(50% - 51px)!important;right:auto!important;}
 .nannyBell{top:calc(56px + env(safe-area-inset-top,0px))!important;right:calc(8px + env(safe-area-inset-right,0px))!important;}
 #visitEntry,body[data-visiting] #visitEntry{position:fixed;top:calc(56px + env(safe-area-inset-top,0px))!important;bottom:auto!important;left:calc(50% + 5px)!important;right:auto!important;transform:none!important;min-width:44px;width:44px;height:44px;padding:0;border-radius:50%;display:grid;place-items:center;}
 #visitEntry span{display:none!important;}
 #visitEntry svg{width:25px;height:25px;}
 .nav{top:calc(var(--m-board-top) - 47px)!important;bottom:auto!important;transform:none!important;}
 .prev{left:calc(8px + env(safe-area-inset-left,0px))!important;}
 .next{right:calc(8px + env(safe-area-inset-right,0px))!important;}
 #dots{top:calc(var(--m-board-top) - 27px)!important;bottom:auto!important;}
 .toolbar.dock{display:grid!important;grid-template-columns:repeat(4,44px);grid-auto-rows:44px;gap:4px 8px;padding:4px 7px!important;bottom:calc(5px + env(safe-area-inset-bottom,0px))!important;max-width:calc(100vw - 20px);border-radius:24px;}
 .toolbar.dock .icon{min-width:44px!important;min-height:44px!important;width:44px!important;height:44px!important;}
 body[data-visiting] .toolbar.dock{display:none!important;}
 #visitHUD{position:fixed!important;top:calc(var(--m-board-end) + 10px)!important;bottom:auto!important;left:50%;width:min(95vw,440px);max-width:95vw;padding:5px;box-sizing:border-box;}
 #visitHUD .visitRow{gap:4px;flex-wrap:wrap;}
 #visitHUD button{min-height:44px;padding:4px 7px;font-size:12px;}
 #stage .royalPlanter{max-width:20%!important;height:var(--h)!important;}
 #stage :is(.actionStrip,.dayBar):not(.partyBar):not(.toyZoneControls):not(#timePopover):not(.mirrorBackBar){top:calc(100% + 6px)!important;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;width:max-content;max-width:calc(100vw - 16px)!important;box-sizing:border-box;flex-wrap:wrap;gap:4px;padding:4px;}
 #stage[data-room=kitchen] .pantryMenu{top:calc(100% + 6px)!important;bottom:auto!important;grid-template-columns:repeat(6,minmax(40px,1fr))!important;width:min(94vw,400px)!important;max-width:94vw!important;gap:3px;padding:3px;}
 #stage[data-room=kitchen] .pantryMenu .actionIcon{height:44px!important;min-width:0!important;}
 #stage[data-room=kitchen] .pantryMenu .pantryLabel{font-size:9px;}
 #stage .seatBar,#stage.hasTray .seatBar{top:4px!important;bottom:auto!important;left:50%;width:max-content;max-width:95%;gap:3px;padding:3px;}
 #stage .seatBar .actionIcon{width:40px!important;min-width:40px!important;height:35px!important;}
 #stage .care-tools .actionIcon{min-width:41px!important;width:41px!important;height:41px!important;}
 #stage .toyZoneControls{top:3px!important;bottom:auto!important;}
 #stage .toyZoneControls .actionIcon{min-width:44px;min-height:34px;padding:3px 6px;font-size:11px;}
 #stage .partyBar{top:4px!important;bottom:auto!important;}
 #stage .partyBar .partyTrigger{width:42px;height:42px;}
 #stage .mirrorBackBar{top:3px!important;bottom:auto!important;}
 #stage[data-room=wardrobe].clothesOpen .wardrobePlay{top:calc(100% + 5px)!important;bottom:auto!important;width:calc(100vw - 16px)!important;max-height:96px!important;overflow:auto;gap:2px;padding:4px;}
 #stage .wardrobePlay .mirrorTrack{max-height:65px;}
 #stage .wardrobePlay .mirrorTile{height:57px;min-height:57px;}
 #stage .babyCareBar{bottom:auto!important;top:calc(100% + 6px)!important;width:max-content;max-width:96vw;flex-wrap:wrap;gap:3px;padding:4px;}
 #stage .babyCareButton{min-width:41px;min-height:41px;width:41px;height:41px;}
 #stage .nannyNotice{top:3px;max-width:90%;font-size:11px;padding:3px 7px;}
 #stage .nannyNotice img{width:28px;height:28px;}
 #stage .castleNeedBubble,#stage .heroNeedWhisper{font-size:9px!important;max-width:105px;overflow:hidden;text-overflow:ellipsis;padding:3px 5px!important;}
 #stage .storyGlimmer{width:30px;height:30px;}
 .panel{width:min(95vw,540px)!important;max-height:calc(100dvh - 20px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px))!important;padding:13px;border-radius:20px;box-sizing:border-box;}
 .panel h2{font-size:18px;}
}
@media (orientation:landscape) and (max-height:500px){
 :root{--m-side:max(clamp(100px,18vw,146px),calc(env(safe-area-inset-left,0px) + 99px),calc(env(safe-area-inset-right,0px) + 99px));--m-board-w:min(calc(100vw - 2*var(--m-side)),calc((100dvh - 12px)*1.3383));--m-board-h:calc(var(--m-board-w)*.7472);}
 #world,#world[data-room]{background:radial-gradient(ellipse at 50% 50%,#fff2fb,#e8cce8)!important;}
 #world #stage{width:var(--m-board-w)!important;height:var(--m-board-h)!important;inset:0!important;margin:auto!important;border-radius:16px!important;}
 #stage .paintBackdrop,#stage>.art>.custom{object-fit:fill!important;}
 #stage .art .worldSky,#stage .wallLights,#stage .worldSky{left:0!important;width:100%!important;transform:none!important;}
 .toolbar.top{top:calc(5px + env(safe-area-inset-top,0px))!important;right:calc(5px + env(safe-area-inset-right,0px))!important;gap:3px;}
 .toolbar.top.left{left:calc(5px + env(safe-area-inset-left,0px))!important;right:auto!important;}
 .toolbar.top .icon,.toolbar.dock .icon,.nav,.nannyBell,.characterNamesButton{min-width:40px!important;min-height:40px!important;width:40px!important;height:40px!important;}
 .storyBookButton{left:calc(5px + env(safe-area-inset-left,0px))!important;top:calc(49px + env(safe-area-inset-top,0px))!important;transform:none!important;min-height:40px;}
 #petOverview{left:calc(5px + env(safe-area-inset-left,0px))!important;top:calc(94px + env(safe-area-inset-top,0px))!important;transform:none!important;}
 #petOverview .petOverviewToggleLabel{display:none!important;}
 #petOverview .petOverviewToggle{min-width:40px;height:40px;min-height:40px;padding:0 4px;}
 #petOverview .petOverviewPanel{left:0;transform:none;width:min(520px,84vw);top:calc(100% + 5px);max-height:70dvh;}
 .nannyBell{left:calc(5px + env(safe-area-inset-left,0px))!important;right:auto!important;top:calc(139px + env(safe-area-inset-top,0px))!important;}
 .characterNamesButton{left:calc(49px + env(safe-area-inset-left,0px))!important;right:auto!important;top:calc(139px + env(safe-area-inset-top,0px))!important;}
 #visitEntry,body[data-visiting] #visitEntry{top:calc(49px + env(safe-area-inset-top,0px))!important;bottom:auto!important;right:calc(5px + env(safe-area-inset-right,0px))!important;left:auto!important;transform:none!important;width:40px;min-width:40px;height:40px;min-height:40px;padding:2px;display:grid;place-items:center;border-radius:50%;}
 #visitEntry span{display:none!important;}
 .toolbar.dock{display:grid!important;grid-template-columns:repeat(2,40px);gap:3px;left:auto!important;right:calc(5px + env(safe-area-inset-right,0px));top:calc(94px + env(safe-area-inset-top,0px));bottom:auto!important;transform:none!important;padding:3px;}
 body[data-visiting] .toolbar.dock{display:none!important;}
 .prev,.next{top:auto!important;bottom:calc(5px + env(safe-area-inset-bottom,0px))!important;transform:none!important;}
 #dots{bottom:4px!important;}
 #visitHUD{width:min(95vw,480px);max-width:95vw;bottom:6px;max-height:92px;}
 #visitHUD button{min-height:38px;}
 #stage :is(.care-tools,.pantryMenu,.dayBar,.toyBar,.pillowBar):not(#timePopover){top:4px!important;bottom:auto!important;}
 #stage[data-room=kitchen] .seatBar{top:50px!important;gap:3px;}
 #stage .actionIcon{min-width:38px;min-height:38px;}
 #stage[data-room=wardrobe].clothesOpen .wardrobePlay{max-height:110px;overflow:auto;}
 #stage .castleNeedBubble,#stage .heroNeedWhisper{font-size:10px!important;}
 .panel{max-height:calc(100dvh - 12px)!important;}
}
@media (min-width:601px) and (max-width:1100px) and (orientation:portrait){
 :root{--m-top:calc(145px + env(safe-area-inset-top,0px));--m-dock:calc(71px + env(safe-area-inset-bottom,0px));--m-action:112px;}
 .toolbar.dock{grid-template-columns:repeat(8,50px);grid-auto-rows:50px;gap:8px;}
 .toolbar.dock .icon{min-width:50px!important;min-height:50px!important;width:50px!important;height:50px!important;}
 #stage[data-room=kitchen] .pantryMenu{width:min(94vw,560px)!important;}
 #stage[data-room=wardrobe].clothesOpen .wardrobePlay{max-height:105px!important;}
}
 /* Maintain princess-to-pet proportions on small screens; bath/seated/bed poses retain their precise anchors. */
@media (max-width:600px) and (orientation:portrait),(orientation:landscape) and (max-height:500px){
 #world #stage .entity.pet[data-pet]:not(.trueSeat):not(.kitchenBelly):not(.inPetTub):not(.sleepActor):not(.storyPetSit){height:min(var(--h),calc(var(--heroStandingHeight,30%) * .46),15%)!important;}
 #stage .entity.pet[data-look=horse]:not(.trueSeat):not(.kitchenBelly):not(.inPetTub):not(.sleepActor),#stage .entity.pet[data-look=pony]:not(.trueSeat):not(.kitchenBelly):not(.inPetTub):not(.sleepActor),#stage .entity.pet[data-look=unicorn]:not(.trueSeat):not(.kitchenBelly):not(.inPetTub):not(.sleepActor),#stage .entity.pet[data-look=sheep]:not(.trueSeat):not(.kitchenBelly):not(.inPetTub):not(.sleepActor){height:min(var(--h),calc(var(--heroStandingHeight,30%) * .55),18%)!important;}
 #stage .entity.pet[data-pet=cloud-kitten]:not(.trueSeat):not(.inPetTub),#stage .entity.pet[data-pet=snow-kitten]:not(.trueSeat):not(.inPetTub){height:min(var(--h),calc(var(--heroStandingHeight,30%) * .35),12%)!important;}
}
'''
idx=s.lower().find('</head>');assert idx>0;s=s[:idx]+'<style id="castleCompactPhoneV51">'+css+'</style>'+s[idx:]
p.write_text(s)
