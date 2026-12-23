"""Bundle all six performers' artwork; no pose fetch during animation."""
import base64, json, re, sys
from pathlib import Path
from io import BytesIO
try:
    from PIL import Image
except ImportError:
    Image = None
p=Path(sys.argv[1])
s=p.read_text()
m=re.search(r'const ART=(\{.*?\});</script>',s)
assert m, "studio art manifest missing"
art=json.loads(m[1])
assert set(art['portraits3d'])=={'cat','rabbit','dog','sheep','unicorn','dragon'}
total=0
for pet,poses in art['portraits3d'].items():
    assert set(poses)=={'rest','open','paw'}
    for phase,uri in poses.items():
        assert re.fullmatch(r'\./assets/[0-9a-f]{64}\.webp',uri)
        file=p.parent/uri
        raw=file.read_bytes()
        assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP',file
        if Image:
            im=Image.open(BytesIO(raw)).convert('RGBA')
            # Full alpha mapping. Larger than displayed sizes even on tablets.
            im.thumbnail((144,144) if phase=='paw' else (288,288),Image.Resampling.LANCZOS)
            buf=BytesIO(); im.save(buf,'WEBP',quality=84,method=4,alpha_quality=100)
            if len(buf.getvalue())<len(raw):raw=buf.getvalue()
        total+=len(raw)
        poses[phase]='data:image/webp;base64,'+base64.b64encode(raw).decode('ascii')
s=s[:m.start(1)]+json.dumps(art,separators=(',',':'))+s[m.end(1):]
def replace(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a))
    s=s.replace(a,b)
replace('sx=1+.018*half*strength;sy=1-.018*half*strength;break;',
        'sx=1+.018*half*strength;sy=1-.018*half*strength;if(!rhythm&&phase%3<1.35)wave=1;break;')
# SVG instrument icons are local vectors, with no external image loading.
# Rendering once per kind avoids repeated construction when changing categories.
replace('function iconArt(kind){','const studioIconCache=new Map();\nfunction makeIconArt(kind){')
replace("const tabGrid=$('tabs'),band=$('band'),pads=$('pads');","function iconArt(kind){if(!studioIconCache.has(kind))studioIconCache.set(kind,makeIconArt(kind));return studioIconCache.get(kind);}\nconst tabGrid=$('tabs'),band=$('band'),pads=$('pads');")
# Keep audio loading separate from visual display. Decode embedded poses eagerly after first paint,
# so switching the mouth/hoof has no waiting for a network request.
replace("renderBand();renderTabs();renderPads();voiceLoadTask=loadVoices();",
        "renderBand();renderTabs();renderPads();requestAnimationFrame(()=>{for(const poses of Object.values(ART.portraits3d)){for(const src of Object.values(poses)){const img=new Image();img.src=src;if(img.decode)img.decode().catch(()=>{});}}});voiceLoadTask=loadVoices();")
p.write_text(s)
print('Embedded 18 studio assets:',total,'bytes', 'optimized' if Image else 'original')
