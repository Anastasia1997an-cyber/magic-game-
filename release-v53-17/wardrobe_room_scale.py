"""Restore the same stage dimensions as the other rooms on tablets/desktops."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);p=root/'game.html';s=p.read_text();i=s.index('<style id="castleWardrobeBottomV5315">');j=s.index('</style>',i)+len('</style>');old=s[i:j];c=old
# Restrict the extra reserved wardrobe band to phones, not tablets.
needle='@media(max-width:1100px) and (orientation:portrait){';assert c.count(needle)==1;c=c.replace(needle,'@media(max-width:600px) and (orientation:portrait){',1)
# Remove the exclusive wide/landscape (including tablet) stage geometry. The already-established
# castle stage width/height/inset rules apply again, just as in kitchen, nursery and the hall.
a=c.index('@media(min-width:1101px),(orientation:landscape) and (min-height:501px){');b=c.index('@media(orientation:landscape) and (max-height:500px){',a)
c=c[:a]+'''/* Tablet and desktop: keep the usual full castle room, and lay the shelf over its lower floor. */
@media(min-width:1101px),(orientation:landscape) and (min-height:501px){
 #world #stage[data-room=wardrobe] .wardrobePlay{
   top:auto!important;bottom:calc(87px + env(safe-area-inset-bottom,0px))!important;
   width:min(760px,calc(100vw - 245px))!important;max-height:134px!important;
 }
}
/* Tablet portrait uses exactly the standard mobile stage budget. If the shelf does not
   fit below the artwork, allow it to gently overlap only its low floor instead of shrinking it. */
@media(min-width:601px) and (max-width:1100px) and (orientation:portrait){
 :root:has(#stage[data-room=wardrobe]){--m-action:116px;--m-dock:calc(59px + env(safe-area-inset-bottom,0px))}
 #world #stage[data-room=wardrobe] .wardrobePlay{
   top:max(0px,min(calc(100% + 6px),calc(100dvh - var(--m-board-top) - 134px - 122px - env(safe-area-inset-bottom,0px))))!important;
   bottom:auto!important;width:min(760px,calc(100vw - 16px))!important;max-height:134px!important;
 }
}
'''+c[b:]
assert c!=old and 'top:auto!important;bottom:calc(87px' in c
s=s[:i]+c+s[j:];p.write_text(s)
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=root/name;s=p.read_text();p.write_text(s.replace('v=53.16','v=53.17'))
p=root/'index.html';s=p.read_text();assert s.count("const release='53.16'")==1;p.write_text(s.replace("const release='53.16'","const release='53.17'",1))
