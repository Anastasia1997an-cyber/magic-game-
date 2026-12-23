"""Fix kitchen sprite layout collision with the general room image selector."""
from pathlib import Path
import sys
root=Path(sys.argv[1])
p=root/'culture.html';s=p.read_text()
css="""<style id="culture-kitchen-layer-fix">
.cultureKitchen .ckKitchenScene>.ckBackdrop{position:absolute;inset:0;width:100%;height:100%;max-height:none;object-fit:cover;z-index:-3}
.cultureKitchen .ckKitchenScene>.ckMira{position:absolute;left:50%;bottom:12%;width:65%;height:81%;max-height:none;object-fit:contain;object-position:center bottom;transform:translateX(-50%);z-index:1}
.cultureKitchen .ckKitchenScene>.ckCountertop{height:25.6%;background-size:auto 100%;background-position:center bottom}
.cultureKitchen .ckRecipe .ckThumb{object-fit:contain;max-height:64px}
@media(max-width:720px){.cultureKitchen .ckKitchenScene>.ckMira{height:80%;width:64%;bottom:12%}}
</style>"""
assert s.count('</head>')==1 and 'culture-kitchen-layer-fix' not in s
p.write_text(s.replace('</head>',css+'</head>',1).replace('v=53.21','v=53.22'))
p=root/'index.html';s=p.read_text();assert s.count("const release='53.21'")==1;p.write_text(s.replace("const release='53.21'","const release='53.22'"))
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=root/name;s=p.read_text();assert 'v=53.21' in s,name;p.write_text(s.replace('v=53.21','v=53.22'))
