"""Choosing a ballroom outfit overrides the robe only when the player chooses a dress/starts the waltz."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
code=r"""
function partyWearChoice(id){
 // The bathrobe is deliberately retained for other rooms. Explicit ballroom
 // dressing is the exception, not an automatic costume change on navigation.
 if(room.id!=='home'||visiting()||!partyDresses.some(x=>x[0]===id))return false;
 const ordinary=id==='mintball'?'mint':id==='goldball'?'rose':id;
 if(!clothes.some(x=>x.id===ordinary))return false;
 // Goldball is the existing party-only overlay; retain its base wardrobe
 // without treating the temporary gold effect as a new ordinary clothing ID.
 if(id!=='goldball'||json('heroAfterBath',false)===true)putJSON('outfit',ordinary);
 putJSON('heroAfterBath',false);replaceHeroArt();return true;
}
"""
repl("function partyDressArt(e){",code+"\nfunction partyDressArt(e){")
repl('partyDressArt("robe"===dressingOutfit().id?"robe":t)','partyDressArt(t)')
repl('if("home"!==room.id||!partyModes.some(t=>t[0]===e))return;resetParty(),abortHero(),stopVoice(),lastActive=Date.now();',
'''if("home"!==room.id||!partyModes.some(t=>t[0]===e))return;resetParty(),abortHero(),stopVoice(),lastActive=Date.now();if(e==="waltz")partyWearChoice(t);''')
repl('e=t[0],putJSON("partyDress",e);for(const e of o.children)e.setAttribute("aria-pressed",String(e===a));tone("tap")',
'''e=t[0],putJSON("partyDress",e),partyWearChoice(e);for(const e of o.children)e.setAttribute("aria-pressed",String(e===a));tone("fabric")''')
repl("joinToyJump=function(pad){\n const reserve=ellaReservedPad(),t=pillowRoom;if(!reserve||!t)return ellaSceneGuestJump(pad);\n const all=t.pads;t.pads=all.filter(p=>p!==reserve);try{return ellaSceneGuestJump(pad);}finally{t.pads=all;}\n};","joinToyJump=function(pad,chosen=null){\n const reserve=ellaReservedPad(),t=pillowRoom;if(!reserve||!t)return ellaSceneGuestJump(pad,chosen);\n const all=t.pads;t.pads=all.filter(p=>p!==reserve);try{return ellaSceneGuestJump(pad,chosen);}finally{t.pads=all;}\n};")
p.write_text(s)
