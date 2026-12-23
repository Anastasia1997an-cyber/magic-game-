from pathlib import Path
import sys
CSS="""<style id="culture-kitchen-scale-fix">
.cultureKitchen .ckKitchenScene .ckPlate {bottom:9%;height:23%;left:28%;right:28%;display:block}
.cultureKitchen .ckKitchenScene .ckPlate>.ckFood {position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;min-width:0;min-height:0;object-fit:contain;display:block}
.cultureKitchen .ckMagicPan.hasAsset .ckPanCake{inset:17% 16% 23% 14%}
</style>"""
def fix(s):return s.replace('</head>',CSS+'</head>',1).replace('v=53.24','v=53.25')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():root.write_text(fix(root.read_text()));sys.exit(0)
 p=root/'culture.html';p.write_text(fix(p.read_text()))
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.24'","const release='53.25'").replace('v=53.24','v=53.25'))
