"""Wardrobe's earlier !important standing rules must not hide a ready seated sprite."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
css="""<style id="wardrobeSeatPoseContinuityV5310">
/* Only switch when the real seated art has loaded; the existing poseKeepStill
   guard leaves the standing artwork visible during a slow image response. */
#world #stage[data-room="wardrobe"] .girl.vanitySeated:not(.poseKeepStill):has(.paintedCharacter .pose-sit) .pose-idle{opacity:0!important;animation:none!important}
#world #stage[data-room="wardrobe"] .girl.vanitySeated:not(.poseKeepStill):has(.paintedCharacter .pose-sit) .pose-sit{opacity:1!important;animation:none!important}
</style>"""
assert s.count('</head>')==1
p.write_text(s.replace('</head>',css+'</head>'))
