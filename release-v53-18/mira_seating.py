"""Castle v53.18: consistent Mira scale on portrait tablets, properly seated poses."""
from pathlib import Path
import sys
root=Path(sys.argv[1]);p=root/'game.html';s=p.read_text()
marker='id="castleMiraTabletSeatV5318"'
if marker in s:
    print('Mira tablet seating patch already present');sys.exit(0)

def change(old,new):
    global s
    assert s.count(old)==1, (old[:120],s.count(old))
    s=s.replace(old,new,1)

# Standing reference used for furniture fitting and pet scales: the portrait
# tablet board now has a shared physical size in every room, so the former
# room-by-room fractions (25% to 46%) caused an actual 84% change in height.
change('function makeGirl(){const e=dressingOutfit()',
'''function portraitTabletHeroMode(){return matchMedia('(min-width:601px) and (max-width:1100px) and (orientation:portrait)').matches}
function heroStandingRoomHeight(r){return portraitTabletHeroMode()?35:compactPhone()?Math.min(49,r*1.14):r}
addEventListener('resize',()=>{
 if(!girl?.isConnected||!room?.princess)return;
 const h=heroStandingRoomHeight(room.princess[2]);
 stage.style.setProperty('--heroStandingHeight',Math.min(h,49)+'%');
 girl.style.setProperty('--h',h+'%');
});
function makeGirl(){const e=dressingOutfit()''')
change('h=compactPhone()?Math.min(49,r*1.14):r;stage.style.setProperty("--heroStandingHeight"',
       'h=heroStandingRoomHeight(r);stage.style.setProperty("--heroStandingHeight"')

# Portrait-tablet seats should be genuinely shorter than a standing girl, but
# not miniature. Use the existing chair fit and enlarge her own chair only.
change('t.width*(4===e?.391:e<2?.318:.354)',
       't.width*(4===e?(portraitTabletHeroMode()?.46:.391):e<2?.318:.354)')
change('c=n.width*(r?.86:"rabbit"===e?.p?.look?.75:s?.73:.72)',
       'c=n.width*(r?(portraitTabletHeroMode()?.88:.86):"rabbit"===e?.p?.look?.75:s?.73:.72)')
change('r?1/0:Math.min(f,h)*m),[b,v]=normalized(',
       'r?(portraitTabletHeroMode()?.78*h:1/0):Math.min(f,h)*m),[b,v]=normalized(')

# Hunger/dirty state continues to have its sad expression, notice and care
# logic. It must not replace the walking/standing sprite with a miniature
# sit-on-the-floor pose merely because she is idle in a room.
change(""" const happy=now<heroFeelUntil,need=mood.hungry||mood.dirty,canRest=!happy&&need&&heroCanRest()&&girl.querySelector('.paintedCharacter>img.pose-sit')?.complete&&girl.querySelector('.paintedCharacter>img.pose-sit')?.naturalWidth;
 // Do not touch the actual seated/held/standing game state. This is simply a quiet idle pose.
 girl.classList.toggle('needsRest',!!canRest);""",
""" const happy=now<heroFeelUntil,need=mood.hungry||mood.dirty;
 // Tired, hungry or dirty Mira remains standing/walking unless the player
 // explicitly uses a seat. Keep facial feedback and the request bubble.
 girl.classList.remove('needsRest');""")

# Playroom's independent standing scale previously bypassed the shared --h;
# preserve miniature special reading/ride poses and all actual seated anchors.
css='''<style id="castleMiraTabletSeatV5318">
@media(min-width:601px) and (max-width:1100px) and (orientation:portrait){
 #stage[data-room=pillows]{--playCastHeight:35%}
 #stage[data-room=pillows] .girl:not(.seatedPrincess):not(.toyReadingHero):not(.toyRidingHide){height:var(--h,35%)}
}
</style>'''
assert s.count('</head>')==1
s=s.replace('</head>',css+'\n</head>',1)
p.write_text(s)
print('Mira portrait-tablet standing/seating and needs state corrected')
