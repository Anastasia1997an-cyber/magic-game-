from pathlib import Path
import base64,json,re,sys
D=Path(__file__).parent
def patch_culture(s,offline=False):
 old_start=s.index("/* Offline children's cooking play.")
 old_end=s.index('renderHome();',old_start)
 new=(D/'kitchen.js').read_text()
 s=s[:old_start]+new+'\n'+s[old_end:]
 paths={k:('./assets/culture-kitchen-'+k+'.mp3') for k in ('egg','pour','stir','ingredient','ready','serve')}
 if offline:
  paths={k:'data:audio/mpeg;base64,'+base64.b64encode((D/'assets'/Path(v).name).read_bytes()).decode() for k,v in paths.items()}
 patch="""const KITCHEN_AUDIO=__AUDIO__;
const kitchenPlayers=new Map();
function prepareKitchenAudio(){
 if(typeof Audio!=='function')return;
 for(const [kind,url] of Object.entries(KITCHEN_AUDIO)){if(kitchenPlayers.has(kind))continue;const player=new Audio(url);player.preload='auto';player.volume=.6;kitchenPlayers.set(kind,player);}
}
function playKitchenAudio(kind){
 if(!(kind in KITCHEN_AUDIO))return false;
 prepareKitchenAudio();
 const player=kitchenPlayers.get(kind);if(!player)return false;
 try{for(const other of kitchenPlayers.values()){if(other!==player&&!other.paused)other.pause();}player.currentTime=0;player.play().catch(()=>{});return true;}catch{return false;}
}
function warmKitchenArt(){
 if(typeof Image!=='function')return;
 for(const [k,v] of Object.entries(ASSETS)){if(/^(ingredient_|dish_|outfit_|kitchen_)/.test(k)){const image=new Image();image.src=v;}}
}
"""
 patch=patch.replace('__AUDIO__',json.dumps(paths,separators=(',',':')))
 s=s.replace("function beep(kind='tap'){if(!sound)return;",patch+"function beep(kind='tap'){if(!sound)return;if(playKitchenAudio(kind))return;",1)
 s=s.replace("currentRoom=id;$('roomTitle')", "currentRoom=id;if(id==='kitchen'){prepareKitchenAudio();warmKitchenArt();}$('roomTitle')",1)
 s=s.replace("sound=!sound;$('sound')","sound=!sound;if(!sound)for(const p of kitchenPlayers.values())p.pause();$('sound')",1)
 s=s.replace("renderHome();","renderHome();\nif(typeof requestIdleCallback==='function')requestIdleCallback(warmKitchenArt,{timeout:1500});",1)
 return s.replace('v=53.22','v=53.23')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():
  root.write_text(patch_culture(root.read_text(),True));sys.exit(0)
 p=root/'culture.html';p.write_text(patch_culture(p.read_text()))
 for src in (D/'assets').glob('*.mp3'):(root/'assets'/src.name).write_bytes(src.read_bytes())
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.22'","const release='53.23'").replace('v=53.22','v=53.23'))
