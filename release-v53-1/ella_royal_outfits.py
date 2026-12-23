"""Stage-six Ella's new outfit choices and outfit-aware game pose resolver."""
import json,sys
from pathlib import Path
p=Path(sys.argv[1]);s=p.read_text()
meta=json.loads(Path(__file__).with_name('outfits.json').read_text())
def rep(a,b,n=1):
 global s
 assert s.count(a)==n,(a[:100],s.count(a),n)
 s=s.replace(a,b)
# Existing outfit indices remain unchanged (append only); no look changes before seventh stage.
assets={key:entry['standing']['url'] for key,entry in meta.items()}
assets.update({key+'-dance':entry['dance']['url'] for key,entry in meta.items() if 'dance' in entry})
rep('const STORY_ASSETS={','const STORY_ASSETS={'+json.dumps(assets,ensure_ascii=False,separators=(',',':'))[1:-1]+',')
entries=','.join(json.dumps([key,entry['name']],ensure_ascii=False) for key,entry in meta.items())
rep("['gown-pink','Розовая принцесса']);","['gown-pink','Розовая принцесса'],"+entries+");")
poses={key:{kind:entry[kind]['url'] for kind in ['chair','swing','sofa','dance'] if kind in entry} for key,entry in meta.items()}
# A seated frame is also animation-safe if a specialized swing/book pose is not available.
# Prefer explicit custom swing and sofa sprites whenever provided. Bath always retains the game swim costume.
rep("function ellaPoseURL(kind,b=story.baby){\n const age=stageOf(b,nowSafe());","const ellaRoyalOutfitPoses=Object.freeze("+json.dumps(poses,separators=(',',':'))+");\nfunction ellaPoseURL(kind,b=story.baby){\n const age=stageOf(b,nowSafe());\n if(age===6&&['chair','swing','sofa'].includes(kind)){const key=outfitOptions(age)[b?.outfits?.[age]||0]?.[0],look=ellaRoyalOutfitPoses[key];if(look?.[kind]||look?.chair)return look[kind]||look.chair;}")
anchors={key:entry.get('anchor',[.50,.283,.24]) for key,entry in meta.items()}
rep('const babyFaceAnchors={','const babyFaceAnchors={\n '+json.dumps(anchors,separators=(',',':'))[1:-1]+',')
if any('dance' in entry for entry in meta.values()):
 # Keep their wardrobe selection when dancing and restore the standing sprite once the
 # existing timed dance animation ends. Other ages and other actions are untouched.
 rep("const age=stageOf(b,nowSafe()),asset=spriteFor(b,age),im=node.querySelector('img');", "const age=stageOf(b,nowSafe()),standing=spriteFor(b,age),dance=age===6&&(node.classList.contains('ellaDancing')||node.classList.contains('ellaWaltzParticipant'))&&ellaRoyalOutfitPoses[standing]?.dance,asset=dance?standing+'-dance':standing,im=node.querySelector('img');")
 rep("}else node.classList.add('ellaDancing');", "}else{node.classList.add('ellaDancing');syncEllaTravel();}")
 rep("node.classList.remove('ellaJumping','ellaDancing');if(kind==='jump')fromNode(node,'feather');", "node.classList.remove('ellaJumping','ellaDancing');if(kind==='jump')fromNode(node,'feather');else syncEllaTravel();")
p.write_text(s)
