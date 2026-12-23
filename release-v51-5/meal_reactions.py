"""Keep the character's own face visible during kitchen reactions."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(old,new):
 global s
 if s.count(old)!=1: raise SystemExit(f'Expected exactly one match: {old[:90]} ({s.count(old)})')
 s=s.replace(old,new,1)
# The old illustrated emotion badge was positioned directly over the head, especially while sitting.
replace("if(actor===girl&&STORY_ASSETS['emotion-'+kind])b.append(useArt('emotion-'+kind,''));else{", "if(actor===girl&&room.id!=='kitchen'&&STORY_ASSETS['emotion-'+kind])b.append(useArt('emotion-'+kind,''));else{")
replace("stage.append(b);clearTimeout(sceneReactionTimer);sceneReactionTimer=setTimeout(()=>b.remove(),2200);", "stage.append(b);if(room.id==='kitchen'){b.classList.add('mealEmotionBadge');const follow=()=>{if(!b.isConnected||!actor.isConnected||room.id!=='kitchen')return;positionMealBadge(b,actor);requestAnimationFrame(follow);};follow();}sceneReactionTimer=setTimeout(()=>b.remove(),2200);")
# Measure the actual available space. Badge goes outside the actor, or below the actor's face if neither side fits.
replace("function react(actor,kind='joy',text=''){", """function mealBadgePoint(actor,board,badge){
 const gap=5,mid=(actor.left+actor.right)/2-board.left,half=badge.width/2;
 const left=actor.left-board.left-gap-half,right=actor.right-board.left+gap+half;
 const fits=x=>x-half>=gap&&x+half<=board.width-gap;
 const side=fits(right)?right:fits(left)?left:null;
 const x=side===null?limit(mid,half+gap,Math.max(half+gap,board.width-half-gap)):side;
 const y=side===null?actor.top-board.top+actor.height*.76:actor.top-board.top+actor.height*.48;
 return [x,limit(y,badge.height/2+gap,Math.max(badge.height/2+gap,board.height-badge.height/2-gap))];
}
function positionMealBadge(b,actor){
 if(!b.isConnected||!actor?.isConnected||room.id!=='kitchen')return;
 const [x,y]=mealBadgePoint(actor.getBoundingClientRect(),stage.getBoundingClientRect(),b.getBoundingClientRect());
 b.style.left=x+'px';b.style.top=y+'px';
}
function react(actor,kind='joy',text=''){""")
# Meal particles previously flew 130px up FROM the head/body, and at mobile scale obscured the whole character.
replace("function fromNode(e,t){const o=e.getBoundingClientRect(),a=stage.getBoundingClientRect();burst((o.x+o.width/2-a.x)/a.width*100,(o.y+.51*o.height-a.y)/a.height*100,t)}", """function fromNode(e,t){const o=e.getBoundingClientRect(),a=stage.getBoundingClientRect();if(room.id==='kitchen'&&(t==='food'||t==='heart')){
 if(reduced.matches)return;const side=o.right+35<a.right?1:-1;for(let i=0;i<4;i++){const spark=el('span','spark mealSpark');spark.textContent=i%2?'✧':'♡';spark.style.left=(side===1?o.right-a.left+2:o.left-a.left-12)+'px';spark.style.top=(o.top-a.top+o.height*.64)+'px';spark.style.color=i%2?'#e4ad55':'#f187b8';spark.style.setProperty('--dx',(side*(6+i*5))+'px');spark.style.setProperty('--dy',(-6-i*5)+'px');spark.style.setProperty('--dr','0deg');stage.append(spark);setTimeout(()=>spark.remove(),1280);}return;
 }burst((o.x+o.width/2-a.x)/a.width*100,(o.y+.51*o.height-a.y)/a.height*100,t)}""")
# Prevent the simultaneous, much larger happy message over the seated sprite. Retain voice, facial emotion and little hearts.
replace("const label=happy?heroFeelText:now<heroNeedShowUntil?", "const label=happy?(room.id==='kitchen'?'':heroFeelText):now<heroNeedShowUntil?")
css='''\n/* v51.5: small food reactions beside characters, never a face-sized badge. */
#stage[data-room=kitchen] .mealEmotionBadge{transform:translate(-50%,-50%);padding:3px 6px;gap:3px;max-width:min(36%,105px);border-radius:12px;animation:none}
#stage[data-room=kitchen] .mealEmotionBadge .storyMoodIcon{font-size:clamp(12px,2.1vmin,17px)}
#stage[data-room=kitchen] .mealEmotionBadge .storyReactionText{font-size:clamp(9px,1.5vmin,11px);white-space:normal;line-height:1.15;text-align:center}
#stage[data-room=kitchen] .mealSpark{font-size:clamp(9px,1.8vmin,15px);z-index:100;filter:none}
'''
replace('</head>','<style>'+css+'</style></head>')
p.write_text(s)
