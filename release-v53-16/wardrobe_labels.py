from pathlib import Path
import sys
root=Path(sys.argv[1]);p=root/'game.html';s=p.read_text();assert 'castleWardrobeBottomV5315' in s
css='''<style id="castleWardrobeLabelFixV5316">
/* Arrows and horizontal touch scrolling already provide navigation. Do not lose the caption area to a desktop scrollbar. */
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack{scrollbar-width:none!important;-ms-overflow-style:none;}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTrack::-webkit-scrollbar{display:none!important;width:0!important;height:0!important;}
#world #stage[data-room=wardrobe] .wardrobePlay .mirrorTile small{display:block;min-height:12px;line-height:11px;}
</style>'''
assert s.count('</head>')==1;s=s.replace('</head>',css+'\n</head>',1);p.write_text(s)
for name in ('game.html','art.html','sound.html','school.html','zoo.html'):
 p=root/name;s=p.read_text();p.write_text(s.replace('v=53.15','v=53.16'))
p=root/'index.html';s=p.read_text();assert s.count("const release='53.15'")==1;p.write_text(s.replace("const release='53.15'","const release='53.16'",1))
