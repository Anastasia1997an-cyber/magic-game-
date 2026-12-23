from pathlib import Path
import sys
CSS="""<style id="culture-stove-layer-fix">
.cultureKitchen .ckActionZone .ckStove {bottom:7%}
.cultureKitchen :is(.ckGame-batter,.ckGame-spread,.ckGame-heat1,.ckGame-flip,.ckGame-heat2) .ckMagicPan:not(.ckPanMove){bottom:31%}
</style>"""
def fix(s):return s.replace('</head>',CSS+'</head>',1).replace("label:'Пузырьки!'","label:'Пузырьки'").replace('v=53.26','v=53.27')
if __name__=='__main__':
 root=Path(sys.argv[1])
 if root.is_file():root.write_text(fix(root.read_text()));sys.exit(0)
 p=root/'culture.html';p.write_text(fix(p.read_text()))
 for name in ('index.html','game.html','art.html','sound.html','school.html','zoo.html'):
  p=root/name;s=p.read_text();p.write_text(s.replace("const release='53.26'","const release='53.27'").replace('v=53.26','v=53.27'))
