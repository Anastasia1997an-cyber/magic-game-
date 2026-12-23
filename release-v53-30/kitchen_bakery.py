from pathlib import Path
import sys
CSS="""<style id="culture-bakery-polish">
.cultureKitchen .ckSweetPipeSurface{position:absolute;left:50%;bottom:16%;width:40%;height:68%;transform:translateX(-50%);pointer-events:none}
.cultureKitchen .ckSweetPipeSurface .ckMold.baked{background:radial-gradient(ellipse at 38% 30%,#ffddb1,#e8a65d 72%,#cc8340);box-shadow:inset 0 1px 3px #a16a4270}
.cultureKitchen .ckSweetPipeSurface .ckDecorMarks {inset:8% 8%}
.cultureKitchen .ckSweetPipeSurface.cake{width:53%;height:56%;bottom:23%;background:repeating-linear-gradient(0deg,#deb78e 0 18%,#f4c3cd 19% 23%);border-radius:8% 8% 45% 45%;box-shadow:0 6px 8px #73513245}
.cultureKitchen .ckSweetPipeSurface.cake .ckCakeTop{position:absolute;left:0;right:0;top:-18%;height:42%;border-radius:50%;background:radial-gradient(ellipse at 35% 30%,#ffefd3,#f3c397);border:1px solid #d5a878}
.cultureKitchen .ckSweetPipeSurface.cake .ckDecorMarks{inset:-15% 7% 72%}
.cultureKitchen .ckInsideOvenTray{position:absolute;left:26%;top:42%;width:48%;height:28%;object-fit:contain;opacity:.76;pointer-events:none}
</style>"""
INSERT="""      if(c.kind==='pipe'&&['cupcake','cake'].includes(r.id)){
        const cupcakes=r.id==='cupcake';
        const base=cupcakes?img('kitchen_tray','Испечённые кексы в форме','ckTrayAsset')+Array.from({length:4},(_,i)=>'<i class="ckMold filled baked" style="--dx:'+(i%2===0?29:71)+'%;--dy:'+(i<2?31:69)+'%"></i>').join(''):'<i class="ckCakeTop"></i>';
        return '<div class="ckSweetPipeSurface '+(cupcakes?'cupcakes':'cake')+'">'+base+'<span class="ckDecorMarks '+(decoration==='jam'?'jam':'')+'">'+marks.map(m=>'<i style="left:'+m.x+'%;top:'+m.y+'%"></i>').join('')+'</span></div><div class="ckPipeBag">'+(img(decoration==='jam'?'kitchen_jam':'kitchen_piping',decoration==='jam'?'Варенье':'Мешочек с кремом')||'◢')+'</div>';
      }
"""
def fix(s):
 s=s.replace('</head>',CSS+'</head>',1)
 anchor="      if(['stove','batter','spread','heat1','heat2','flip','pipe'].includes(c.kind)){"
 assert s.count(anchor)==1
 s=s.replace(anchor,INSERT+anchor,1)
 # Put the cupcake tray behind the oven glass during the short baking animation.
 anchor="||'<span>'+(fridge?'❄':'✧')+'</span>')+'</div>'+(c.wait?"
 assert s.count(anchor)==1
 s=s.replace(anchor,"||'<span>'+(fridge?'❄':'✧')+'</span>')+(c.kind==='baking'&&r.id==='cupcake'?img('kitchen_tray','Противень в печи','ckInsideOvenTray'):'')+'</div>'+(c.wait?",1)
 return s.replace('v=53.29','v=53.30')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():root.write_text(fix(root.read_text()));sys.exit(0)
 p=root/'culture.html';p.write_text(fix(p.read_text()))
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.29'","const release='53.30'").replace('v=53.29','v=53.30'))
