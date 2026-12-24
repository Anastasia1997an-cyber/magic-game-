from pathlib import Path
import sys
here=Path(__file__).parent
root=Path(sys.argv[1])
game=(root/'game.html').read_text()
game=game.replace('</body>','<style id="phonePreview">'+(here/'mobile.css').read_text()+'</style></body>',1)
game=game.replace('</body>','<script id="phonePreviewCamera">'+(here/'mobile.js').read_text()+'</script></body>',1)
(root/'game-mobile.html').write_text(game)
wrapper=(root/'index.html').read_text()
wrapper=wrapper.replace("game:'game.html'","game:'game-mobile.html'").replace("||'game.html'","||'game-mobile.html'").replace("(game|art|sound|school|zoo|culture)","(game|game-mobile|art|sound|school|zoo|culture)")
wrapper=wrapper.replace("function versioned(input){try{const u=new URL(input,root);","function versioned(input){try{const u=new URL(input,root);if(u.origin===root.origin&&u.pathname===new URL('game.html',root).pathname)u.pathname=new URL('game-mobile.html',root).pathname;")
wrapper=wrapper.replace("if(here.searchParams.get('v')!==release)","if(here.href!==fresh.href)")
# Preserve ordinary module cache version checks and same-origin local save state.
(root/'mobile.html').write_text(wrapper)
print('Wrote mobile.html and game-mobile.html; original index/game unchanged.')
