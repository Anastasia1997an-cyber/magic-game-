"""Float each bedroom pet nest on the painted cloud, not a bare floor shadow."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
needle='#stage .floatingNest .shadow{height:12%;opacity:.60;bottom:3%;filter:blur(7px)}'
assert s.count(needle)==1
# Reuse the illustrated fluffy lower lobes of the original cloud-nest asset.
# The upper part fades in behind the current bed; the new cloud cannot intercept touches.
s=s.replace(needle,'''#stage .floatingNest .shadow{display:none}
#stage[data-room=bedroom] .floatingNest::before{
 content:"";position:absolute;inset:-1% -5% -12%;pointer-events:none;
 background:url('./assets/a707d13eed278350f06ea4a7a14a199df84d4c658d1034e1c4ccfc2fb3f5e2d5.webp') center bottom/100% auto no-repeat;
 -webkit-mask-image:linear-gradient(to bottom,transparent 58%,#000 80%);mask-image:linear-gradient(to bottom,transparent 58%,#000 80%);
 animation:cloudDrift 4.8s ease-in-out infinite;animation-delay:var(--driftDelay,0ms);
}
#stage[data-room=bedroom] .floatingNest .piece{z-index:1}
#stage[data-room=bedroom] .floatingNest .hit{z-index:2}
body[data-castle-theme="celestial"] #stage[data-room=bedroom] .floatingNest::before{filter:brightness(.93) saturate(.72) hue-rotate(320deg)}
@media(prefers-reduced-motion:reduce){#stage[data-room=bedroom] .floatingNest::before{animation:none}}''',1)
p.write_text(s)
