from pathlib import Path
import sys
src=dst=Path(sys.argv[1]);assert src.is_dir()
old="openPanel('localFriend',toyGuestName(id)||'Друг с бала')"
new="openPanel('localFriend',friendDisplayName(id)||toyGuestName(id)||'Друг с бала')"
marker='</style><style>/* PET_NAMING_V1 */'
css='''
/* R21 mobile waltz: keep the original desktop sizes and trajectory. On a
   narrow portrait stage the side couples need a little more inward space. */
@media(max-width:600px) and (orientation:portrait), (max-width:1024px) and (max-height:500px) and (orientation:landscape) and (pointer:coarse){
 #world #stage .partyScene .partyPair1{left:31%!important}
 #world #stage .partyScene .partyPair2{left:65%!important}
}
@media(min-width:601px) and (max-width:1024px) and (orientation:portrait) and (pointer:coarse){
 #world #stage .partyScene .partyPair2{left:74%!important}
}
@media(max-width:600px) and (orientation:portrait) and (prefers-reduced-motion:no-preference), (max-width:1024px) and (max-height:500px) and (orientation:landscape) and (pointer:coarse) and (prefers-reduced-motion:no-preference){
 #world #stage .partyScene .partyPair{animation-name:partyWaltzPhoneR21}
 @keyframes partyWaltzPhoneR21{
  0%,100%{translate:-5px 0;rotate:-2deg}
  35%{translate:6px -4px;rotate:2deg}
  70%{translate:1px 4px;rotate:-1deg}
 }
}
'''
for name in ['game.html','game-mobile.html']:
 s=(src/name).read_text()
 assert s.count(old)==1 and s.count(marker)==1
 s=s.replace(old,new).replace(marker,css+marker)
 (dst/name).write_text(s)
 print(name,'patched')
