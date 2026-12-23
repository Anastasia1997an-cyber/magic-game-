from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text();assert s.count('</head>')==1
s=s.replace('</head>','''<style id="royalServiceScale">
/* Authored food illustrations fit their real portion slot, not intrinsic raster pixels. */
#stage .tablePortion .piece .furnitureDish,.foodGhost .furnitureDish{position:absolute;inset:0;display:grid!important;place-items:center;min-width:0;min-height:0;overflow:visible}
#stage .tablePortion .piece .furnitureDish>img.foodIllustration,.foodGhost .furnitureDish>img.foodIllustration{position:absolute;inset:0;display:block;width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important;object-fit:contain!important;object-position:center bottom!important;pointer-events:none}
#stage .pantryMenu .furnitureDish{display:contents}
#stage .pantryMenu .furnitureDish>img.foodIllustration{width:100%;height:100%;min-width:0;min-height:0;max-height:100%;object-fit:contain;pointer-events:none}
</style></head>''');p.write_text(s)
