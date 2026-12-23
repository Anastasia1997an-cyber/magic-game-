from pathlib import Path
import re,sys
D=Path(__file__).parent
VERSION='53.32'
HTMLS=('index.html','game.html','culture.html','art.html','sound.html','school.html','zoo.html')
START="/* Offline children's cooking play. Educational, not a practical recipe. */"
END='\n})();'
REMOVE=('culture-kitchen-layer-fix','culture-kitchen-scale-fix','culture-stove-layer-fix')
CSS="""<style id="culture-royal-kitchen-shell">
/* Only the active kitchen, never the other rooms or the home gallery. */
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .shell{width:100%;max-width:none;padding:0 6px 12px}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .topbar{min-height:0;padding:4px 9px;justify-content:flex-end;gap:4px}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .topbar .brand,
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) #albumOpen,
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) #roomTitle,
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) #roomPage>.foot{display:none!important}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .roomHeader{margin:2px 0 4px;gap:4px}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .roomHeader .round,
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .topbar .round{min-height:30px;padding:4px 9px;font-size:12px}
@media (orientation:landscape) and (max-height:620px){
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .topbar{position:static}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .roomHeader{position:absolute;top:3px;left:8px;z-index:11;margin:0}
body:has(#roomPage:not([hidden]) #roomMount>.cultureKitchen) .cultureKitchen .ckKitchenScene{width:min(100%,calc((100dvh - 106px)*1.5))}
}
</style>"""
def replace_kitchen(text):
    assert text.count(START)==1, 'Expected exactly one kitchen module'
    start=text.index(START)
    stop=text.index(END,start)+len(END)
    new=(D/'kitchen.js').read_text().rstrip()
    assert new.startswith(START) and new.endswith('})();')
    text=text[:start]+new+text[stop:]
    for style in REMOVE:
        text=re.sub(r'<style id="'+style+r'"[^>]*>.*?</style>','',text,count=1,flags=re.S)
    # The pot is now positioned against the permanently rendered marble stove.
    text=re.sub(r'^\.cultureKitchen \.ckGame-boil \.ckStockPot \{bottom:29%\}\s*$', '', text,flags=re.M)
    assert '</head>' in text
    if 'id="culture-royal-kitchen-shell"' not in text:
        text=text.replace('</head>',CSS+'</head>',1)
    return text
def update_version(text):
    return text.replace("const release='53.31'","const release='53.32'").replace('v=53.31','v=53.32')
def patch_file(p):
    old=p.read_text()
    out=replace_kitchen(old) if START in old else old
    p.write_text(update_version(out))
if __name__=='__main__':
    root=Path(sys.argv[1])
    if root.is_file():patch_file(root)
    else:
        for name in HTMLS:
            p=root/name
            assert p.exists(),p
            patch_file(p)
