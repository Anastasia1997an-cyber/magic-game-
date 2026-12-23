"""Kitchen meals use the existing natural munch/sip samples, not spoken reactions."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
repl('fromNode(girl,"food"),tone("food"),r=!0','fromNode(girl,"food"),tone(["water","juice"].includes(a)?"sip":"munch"),r=!0')
repl(',"princess-pleased":"./assets/princess-yum-v523.mp3"','')
repl("k==='food'?'♡ Ммм, вкусно!'","k==='food'?'♡'")
repl("heroNoteAt=now;playReaction('princess',kind);","heroNoteAt=now;if(k!=='food')playReaction('princess',kind);")
repl("react(girl,'yum','Ням-ням!');princessCare('food');","react(girl,'yum','');princessCare('food');")
repl("p.bellySleep?'Посплю':'Ням!');react(girl,'yum','Вкусно!');","p.bellySleep?'Посплю':'');react(girl,'yum','');")
# Ella's kitchen meals should not trigger vocal giggling or a spoken food word on top of the munch sound.
repl("playReaction('ella',small&&['food','clean','hug'].includes(k)?'coo':'giggle');syncBaby();",
"""if(k==='food'&&room.id==='kitchen')babyFeelText='♡';else playReaction('ella',small&&['food','clean','hug'].includes(k)?'coo':'giggle');syncBaby();""")
repl("function careParticles(k,child){","function careParticles(k,child,mealKey=null){")
repl("if(prefs.fx)tone(k==='food'?'munch':k==='clean'?'bubble'","if(prefs.fx)tone(k==='food'?(['water','juice'].includes(mealKey)?'sip':'munch'):k==='clean'?'bubble'")
repl("recordCare(b,'food',nowSafe());writeStory();careParticles('food',node);","recordCare(b,'food',nowSafe());writeStory();careParticles('food',node,a);")
p.write_text(s)
