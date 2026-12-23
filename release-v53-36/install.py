"""Add optional porcelain princess outfit to the verified existing castle."""
from pathlib import Path
import sys, json, shutil
root=Path(sys.argv[1])
here=Path(__file__).parent
game=root/'game.html'
s=game.read_text()
def repl(a,b):
 global s
 assert s.count(a)==1,(a[:120],s.count(a))
 s=s.replace(a,b,1)
ID='porcelainMira'
frames={}
dims={'idle':[381,640],'walk':[290,501],'walkB':[291,501],'sit':[314,484],'slide':[372,495],'wave':[309,513]}
for key,(w,h) in dims.items():
 fn='porcelain-mira-'+key+'.webp'
 assert (here/'assets'/fn).read_bytes()[:4]==b'RIFF'
 (root/'assets').mkdir(exist_ok=True)
 shutil.copyfile(here/'assets'/fn,root/'assets'/fn)
 frames[key]={'url':'assets/'+fn,'w':w,'h':h}
# Put this in the existing free Ball outfits, directly after the original.
item={"id":ID,"title":"Фарфоровая Мира · проба","prop":"crown","color":"#dba1a1","group":"ball","cost":0}
repl('clothes.push(...completeLooks);','clothes.push(...completeLooks);\n/* PORCELAIN_TRIAL_V1 */\nclothes.splice(1,0,'+json.dumps(item,ensure_ascii=False,separators=(',',':'))+');\nBUILTIN.paint.clothes.porcelainMira='+json.dumps(frames,separators=(',',':'))+';\n')
# Two authored walk poses, seated swing/slide, wave, and simple existing bow gesture.
repl('if(e.id==="evenkiBead"&&o?.walkB)', 'if(e.id==="porcelainMira"&&o?.walkB)Object.assign(n,{walkA:o.walk,walkB:o.walkB,sit:o.sit,sitSide:o.slide,patA:o.idle,patB:o.idle,wave:o.wave});if(e.id==="evenkiBead"&&o?.walkB)')
repl('e.id!=="daisy"&&e.id!=="myPortraitV37"&&(e.group||a)', 'e.id!=="daisy"&&e.id!=="myPortraitV37"&&e.id!=="porcelainMira"&&(e.group||a)')
repl('(e.dataset.outfit==="daisy"||e.dataset.outfit==="myPortraitV37")&&t.contains("ridingSwing")','(e.dataset.outfit==="daisy"||e.dataset.outfit==="myPortraitV37"||e.dataset.outfit==="porcelainMira")&&t.contains("ridingSwing")')
repl('["daisy","myPortraitV37"].includes(a.dataset.outfit)?wearAssets', '["daisy","myPortraitV37","porcelainMira"].includes(a.dataset.outfit)?wearAssets')
# Ball picker respects current trial outfit and allows switching back.
repl('partyDresses.push(["stardance","Звёздный бал"])','partyDresses.splice(1,0,["porcelainMira","Фарфоровая Мира · проба",""]),partyDresses.push(["stardance","Звёздный бал"])')
repl('if(keepNational)e=nationalWorn;else if(!partyDresses.some', 'if(keepNational||nationalWorn==="porcelainMira")e=nationalWorn;else if(!partyDresses.some')
# Pose CSS specific to this outfit; do not touch the existing character styles.
css='''<style id="porcelainTrialCSS">
#stage .girl[data-outfit="porcelainMira"].seatedPrincess.ridingSwing .pose-sit{opacity:0}
#stage .girl[data-outfit="porcelainMira"].seatedPrincess.ridingSwing .pose-sitSide{opacity:1}
#stage .girl[data-outfit="porcelainMira"].patting .paintedCharacter{animation:dressBow .42s ease-in-out infinite alternate}
</style>'''
repl('</head>',css+'\n</head>')
# Keep the rest of the published files identical, except the release cache routing.
game.write_text(s)
for name in ['index.html','sw.js']:
 p=root/name
 x=p.read_text()
 assert '53.35' in x
 p.write_text(x.replace('53.35','53.36'))
print('Porcelain outfit installed; previous outfit and saved state unchanged.')
