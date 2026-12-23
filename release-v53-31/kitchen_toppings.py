from pathlib import Path
import sys
CSS="""<style id="culture-dessert-topping-fix">
.cultureKitchen .ckSweetTop{width:53%;height:70%;background:none;border:0;box-shadow:none}
.cultureKitchen .ckSweetTopFood{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;pointer-events:none}
.cultureKitchen .ckSweetTop .ckSweetGarnish{position:absolute;left:var(--dx);top:var(--dy);width:15%;height:18%;transform:translate(-50%,-50%);object-fit:contain;filter:drop-shadow(0 1px 2px #70534150)}
.cultureKitchen .ckSweetTop .ckSweetGarnish.next{left:92%;top:32%;width:26%;height:30%;transform:translate(calc(-50% + var(--ck-part-x,0px)),calc(-50% + var(--ck-part-y,0px)))}
</style>"""
INSERT="""      if(r.cat==='sweets'&&c.kind==='topping'){
        const key=r.id==='cookies'?'ingredient_chocolate':'ingredient_berries',label=r.id==='cookies'?'Шоколад':'Ягоды';
        return '<div class="ckStageTray ckSweetTop">'+dishImg(r.id,r.name,'ckSweetTopFood')+Array.from({length:Math.min(3,c.done)},(_,i)=>'<img src="'+esc(a[key]||a.ingredient_sugar||'')+'" alt="" class="ckSweetGarnish" draggable="false" style="--dx:'+(37+i*13)+'%;--dy:'+(28+(i%2)*12)+'%">').join('')+(a[key]?'<img src="'+esc(a[key])+'" alt="'+label+'" class="ckSweetGarnish next" draggable="false">':'')+'</div>';
      }
"""
def fix(s):
 s=s.replace('</head>',CSS+'</head>',1)
 anchor="    function trayArt(c){\n"
 assert s.count(anchor)==1
 s=s.replace(anchor,anchor+INSERT,1)
 return s.replace('v=53.30','v=53.31')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():root.write_text(fix(root.read_text()));sys.exit(0)
 p=root/'culture.html';p.write_text(fix(p.read_text()))
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.30'","const release='53.31'").replace('v=53.30','v=53.31'))
