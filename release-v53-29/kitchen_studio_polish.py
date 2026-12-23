from pathlib import Path
import sys
CSS="""<style id="culture-studio-polish">
.cultureKitchen .ckStageTray.ckCupcakeTray {width:40%;height:68%}
.cultureKitchen .ckTransferTray .ckStageTray.ckCupcakeTray {width:68%;height:100%}
.cultureKitchen .ckCupcakeTray .ckMold:not(.filled) {background:transparent;box-shadow:none}
.cultureKitchen .ckCustomer .ckCustomerArt {width:44px;height:44px}
.cultureKitchen :is([data-customer=mira],[data-customer=nanny],[data-customer=friend1],[data-customer=friend2]) .ckCustomerArt {object-fit:cover;object-position:center top}
.cultureKitchen .ckPotStove {position:absolute;left:50%;bottom:6%;width:43%;height:55%;transform:translateX(-50%);object-fit:contain;z-index:1;pointer-events:none}
.cultureKitchen .ckGame-boil .ckStockPot {bottom:29%}
</style>"""
def fix(s):
 s=s.replace('</head>',CSS+'</head>',1)
 s=s.replace("let category='national',r=recipes[0]", "const directStudio=typeof location!=='undefined'&&new URLSearchParams(location.search).get('room')==='kitchen';\n  let category=directStudio?'sweets':'national',r=directStudio?recipes.find(x=>x.id==='cupcake'):recipes[0]",1)
 s=s.replace('tableRecipe&&(!ready||tableRecipe.id!==r.id)?','tableRecipe&&!pending&&!added.size&&!mix&&(!ready||tableRecipe.id!==r.id)?',1)
 s=s.replace("return '<div class=\"ckStockPot\">'+", "return (c.kind==='boil'?img('kitchen_stove','Волшебная плита','ckPotStove'):'')+'<div class=\"ckStockPot\">'+",1)
 return s.replace('v=53.28','v=53.29')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():root.write_text(fix(root.read_text()));sys.exit(0)
 p=root/'culture.html';p.write_text(fix(p.read_text()))
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.28'","const release='53.29'").replace('v=53.28','v=53.29'))
