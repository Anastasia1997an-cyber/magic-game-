"""Original Cloud Castle triangle mosaics; standard-library-only and deterministic.
Call add_triangle_mosaics(target) from the preview build after its art source edits.
It writes independent SVG sheets (new IDs only) and registers them in the existing catalog.
"""
from pathlib import Path
import math, json, random
from collections import defaultdict

def pts(s):
    if not isinstance(s,str): return [tuple(map(float,p)) for p in s]
    return [tuple(map(float,t.split(','))) for t in s.split()]
def cross(a,b,c): return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
def signed(p): return sum(a[0]*b[1]-a[1]*b[0] for a,b in zip(p,p[1:]+p[:1]))/2
def dist(a,b): return math.hypot(a[0]-b[0],a[1]-b[1])
def segdist(p,a,b):
    d2=(b[0]-a[0])**2+(b[1]-a[1])**2
    t=max(0,min(1,((p[0]-a[0])*(b[0]-a[0])+(p[1]-a[1])*(b[1]-a[1]))/d2))
    return dist(p,(a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])))
def inside(p,poly):
    # Ray crossing; boundary treated explicitly by callers.
    hit=False;x,y=p
    for a,b in zip(poly,poly[1:]+poly[:1]):
        if (a[1]>y)!=(b[1]>y) and x < a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1]):hit=not hit
    return hit
def contains(p,a,b,c,threshold=-1e-8):
    return min(cross(a,b,p),cross(b,c,p),cross(c,a,p))>=threshold
def og(a,b,c):return (a,b,c)
def circum(a,b,c,d):
    ax,ay=a[0]-d[0],a[1]-d[1];bx,by=b[0]-d[0],b[1]-d[1];cx,cy=c[0]-d[0],c[1]-d[1]
    return (ax*ax+ay*ay)*(bx*cy-cx*by)-(bx*bx+by*by)*(ax*cy-cx*ay)+(cx*cx+cy*cy)*(ax*by-bx*ay)
def mesh(poly,spacing,rng):
    # Ear-clipping, interior Steiner vertices, then constrained Delaunay-style edge flips.
    p=pts(poly); assert len(p)>=3 and len(set(p))==len(p),p
    if signed(p)<0:p.reverse()
    n=len(p);remain=list(range(n));t=[]
    def ccw(a,b,c):return (a,b,c) if cross(p[a],p[b],p[c])>0 else (a,c,b)
    for _ in range(n*n):
        if len(remain)<=3:break
        candidates=[]
        for i,b in enumerate(remain):
            a,c=remain[i-1],remain[(i+1)%len(remain)]
            area=cross(p[a],p[b],p[c])
            if area<=1e-8:continue
            if any(contains(p[k],p[a],p[b],p[c]) for k in remain if k not in (a,b,c)):continue
            candidates.append((area/(dist(p[a],p[b])**2+dist(p[b],p[c])**2+dist(p[c],p[a])**2),i,(a,b,c)))
        assert candidates,('bad contour',p,remain)
        _,i,tri=max(candidates);t.append(tri);remain.pop(i)
    assert len(remain)==3 and cross(*(p[i] for i in remain))>0,('degenerate contour',p)
    t.append(tuple(remain))
    constraints={tuple(sorted((i,(i+1)%n))) for i in range(n)}
    def optimize():
        for _ in range(500):
            edges=defaultdict(list)
            for i,(a,b,c) in enumerate(t):
                for j,k,h in ((a,b,c),(b,c,a),(c,a,b)):edges[tuple(sorted((j,k)))].append((i,h))
            changed=False
            for (a,b),s in edges.items():
                if len(s)!=2 or (a,b) in constraints:continue
                (i,c),(j,d)=s
                if cross(p[c],p[d],p[a])*cross(p[c],p[d],p[b])>=-1e-7:continue
                u,v,w=t[i]
                if circum(p[u],p[v],p[w],p[d])>1e-6:
                    t[i]=ccw(c,d,a);t[j]=ccw(c,d,b);changed=True;break
            if not changed:break
    optimize()
    if spacing:
        lo=[min(q[i] for q in p) for i in (0,1)];hi=[max(q[i] for q in p) for i in (0,1)]
        for yy in range(math.floor(lo[1]/spacing),math.ceil(hi[1]/spacing)):
            for xx in range(math.floor(lo[0]/spacing),math.ceil(hi[0]/spacing)):
                q=(round((xx+.5+rng.uniform(-.24,.24))*spacing,2),round((yy+.5+rng.uniform(-.24,.24))*spacing,2))
                if not inside(q,p[:n]):continue
                if min(segdist(q,a,b) for a,b in zip(p[:n],p[1:n]+p[:1]))<spacing*.32:continue
                if min(dist(q,z) for z in p)<spacing*.58:continue
                ti=next((i for i,(a,b,c) in enumerate(t) if contains(q,p[a],p[b],p[c],1)),None)
                if ti is None:continue
                a,b,c=t.pop(ti);k=len(p);p.append(q);t.extend(((a,b,k),(b,c,k),(c,a,k)));optimize()
    out=[tuple(p[i] for i in tri) for tri in t]
    assert all(cross(*tri)>0.001 for tri in out),('degenerate triangle',poly)
    assert abs(sum(cross(*tri)/2 for tri in out)-signed(p[:n]))<.01,('area',poly)
    return out

def mirror(p): return [(600-x,y) for x,y in pts(p)]
def path(p):
    def fmt(x):return str(int(x)) if int(x)==x else f'{x:.2f}'.rstrip('0').rstrip('.')
    return 'M'+' L'.join(f'{fmt(a)},{fmt(b)}' for a,b in p)+'Z'

class Scene:
    def __init__(self,id,title,tint,seed,gated=None):
        self.id='r30_mosaic_'+id;self.title=title;self.tint=tint; self.rng=random.Random(seed)
        self.meshes=[];self.ink=[];self.gated=gated
    def shape(self,label,p,spacing=38):
        p=pts(p); triangles=mesh(p,spacing,self.rng);self.meshes.append((label,p,triangles));return self
    def both(self,label,p,spacing=38):
        return self.shape(label,p,spacing).shape(label,mirror(p),spacing)
    def line(self,d,width=3,fill='none'):
        self.ink.append(f'<path class="ink" d="{d}" stroke="#28222b" stroke-width="{width}" fill="{fill}"/>');return self
    def dot(self,x,y,r=6):
        self.ink.append(f'<circle class="ink" cx="{x}" cy="{y}" r="{r}" fill="#28222b" stroke="none"/>');return self
    def diamond(self,x,y,r,label='Звёздочка'):
        return self.shape(label,[(x,y-r),(x+r*.62,y),(x,y+r),(x-r*.62,y)],0)
    def star(self,x,y,r,label='Звезда'):
        p=[(round(x+(r if not i%2 else r*.43)*math.cos(-math.pi/2+i*math.pi/5),2),
            round(y+(r if not i%2 else r*.43)*math.sin(-math.pi/2+i*math.pi/5),2)) for i in range(10)]
        return self.shape(label,p,r*.75)
    def svg(self):
        # The background is one separate fillable region, as in the other mosaic sheets.
        # All silhouette polygons are designed to meet at shared edges, or be disjoint.
        rect=path([(0,0),(600,0),(600,600),(0,600)])
        holes=''.join(path(poly) for _,poly,_ in self.meshes)
        elements=[f'<path class="paint" data-label="Фон" fill-rule="evenodd" stroke-width="1.8" d="{rect+holes}"/>'];points=[[3,3]]
        for label,_,ts in self.meshes:
            for i,tri in enumerate(ts,1):
                elements.append(f'<path class="paint" data-label="{label} · грань {i}" fill-rule="evenodd" stroke-width="2.25" d="{path(tri)}"/>')
                points.append([round(sum(p[0] for p in tri)/3,2),round(sum(p[1] for p in tri)/3,2)])
        elements+=self.ink
        return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600">'+''.join(elements)+'</svg>',points

def blossom(s,x,y,r,label='Цветок'):
    # Separate connected polygon petals and center; no line crosses petal interiors by accident.
    center=[(round(x+r*.26*math.cos(-math.pi/2+i*math.pi/3),2),round(y+r*.26*math.sin(-math.pi/2+i*math.pi/3),2)) for i in range(6)]
    s.shape('Серединка '+label.lower(),center,0)
    for i in range(6):
        a,b=center[i],center[(i+1)%6];theta=-math.pi/2+(i+.5)*math.pi/3
        pp=[a]+[(round(x+r*math.cos(theta+j),2),round(y+r*math.sin(theta+j),2)) for j in [-.42,0,.42]]+[b]
        s.shape('Лепесток '+label.lower(),pp,r*1.1)

def flower_rose(s,cx,cy,r):
    n=10;layers=[]
    for k,rr in enumerate([.17,.43,.72,1.0]):
        layers.append([(round(cx+r*rr*(1+.085*math.sin(i*2.7+k))*math.cos(-math.pi/2+i*2*math.pi/n+k*.12),2),round(cy+r*rr*(1+.085*math.sin(i*2.7+k))*math.sin(-math.pi/2+i*2*math.pi/n+k*.12),2)) for i in range(n)])
    s.shape('Сердцевина розы',layers[0],0)
    for k in range(3):
        for i in range(n):
            j=(i+1)%n
            s.shape('Лепесток розы',[layers[k][i],layers[k+1][i],layers[k+1][j],layers[k][j]],0)

def all_scenes():
    scenes=[]
    def new(id,title,tint,gated=None):
        s=Scene(id,title,tint,20271227+len(scenes)*13,gated);scenes.append(s);return s
    # 01: Monarch inspired, a broad, faceted wing silhouette, not a game character.
    s=new('butterfly_flower','Бабочка над цветами','#f5e4ef')
    s.both('Верхнее крыло','286,300 247,237 202,169 122,105 64,80 34,115 42,185 77,258 127,302 214,331 286,324',36)
    s.both('Нижнее крыло','286,324 214,331 127,302 79,352 73,417 109,473 165,494 223,462 274,375',34)
    s.shape('Тельце бабочки','286,300 283,266 300,245 317,266 314,300 314,324 306,382 300,415 294,382 286,324',30)
    s.line('M291 251 Q260 204 236 210 M309 251 Q340 204 364 210',3)
    blossom(s,77,521,38);blossom(s,525,521,31);s.diamond(300,78,21)
    # 02: elongated dragonfly wings over a geometric lily.
    s=new('dragonfly_pond','Стрекоза у кувшинки','#e4f0ed')
    s.shape('Голова стрекозы','281,139 300,123 319,139 325,160 300,180 275,160',0)
    s.shape('Тельце стрекозы','275,160 300,180 325,160 318,206 316.84,261 316,301 311,387 300,463 289,387 284,301 283.16,261 282,206',30)
    s.both('Длинное крыло','282,206 223,168 151,130 89,106 36,98 32,126 61,167 122,209 208,247 283.16,261',31)
    s.both('Заднее крыло','283.16,261 208,247 122,209 73,237 53,278 78,310 148,321 221,304 284,301',32)
    s.dot(289,151,3.8);s.dot(311,151,3.8)
    s.shape('Лист кувшинки','69,493 107,466 174,470 244,507 184,541 112,544 52,520',30)
    s.shape('Лист кувшинки','370,505 445,476 516,478 554,505 534,536 468,546 400,534',31)
    blossom(s,300,526,51,'лилии')
    # 03: three elegant tulips; each stem is joined under the petal cup.
    s=new('tulip_trio','Три весенних тюльпана','#fae6e2')
    for x,y,scale in [(121,194,.86),(300,133,1.13),(479,194,.86)]:
        def xy(p):return [(round(x+u*scale,2),round(y+v*scale,2)) for u,v in pts(p)]
        s.shape('Чаша тюльпана',xy('-72,-63 -28,-31 -12,-85 15,-38 68,-63 57,27 28,56 8,72 -8,72 -29,56 -57,27'),39*scale)
        stemend=round(509,2)
        s.shape('Стебель',[(x-8*scale,y+72*scale),(x+8*scale,y+72*scale),(x+8*scale,stemend),(x-8*scale,stemend)],54)
        # Disjoint leaves on opposite sides, exactly touching the stalk.
        s.shape('Лист',[(x-8*scale,y+195*scale),(x-56,y+156*scale),(x-76,y+115*scale),(x-26,y+139*scale),(x-8*scale,y+178*scale)],30*scale)
        s.shape('Лист',[(x+8*scale,y+246*scale),(x+65,y+188*scale),(x+77,y+145*scale),(x+32,y+174*scale),(x+8*scale,y+228*scale)],31*scale)
    s.diamond(77,83,10);s.diamond(520,83,10)
    # 04: geometric rose in layers, with three angular petals/leaves around it.
    s=new('rose_garden','Роза в алмазных гранях','#f1e2ea')
    flower_rose(s,300,225,172)
    s.shape('Стебель розы','292,389.10 308,393.30 308,551 292,551',50)
    s.shape('Лист розы','292,470 230,427 153,419 86,439 143,485 221,497 292,489',34)
    s.shape('Лист розы','308,455 380,416 448,414 515,441 459,481 385,489 308,475',34)
    s.diamond(86,162,20);s.diamond(515,162,20);s.diamond(130,318,15);s.diamond(470,318,15)
    # 05: kitten portrait with a bow; the markings are ordinary pet art, not unlock spoilers.
    s=new('kitten_bow','Котёнок с бантиком','#f9e6d9','cat')
    s.shape('Мордочка котёнка','120,230 209,175 258,154 342,154 391,175 480,230 484,302 455,375 392,426 300,448 208,426 145,375 116,302',45)
    s.both('Ушко котёнка','120,230 105,92 209,175',31)
    # eyes, nose, and tiny highlights remain fixed ink, like the linework of the existing drawings.
    s.line('M196 272 Q225 239 254 271 Q225 305 196 272Z M346 271 Q375 239 404 272 Q375 305 346 271Z',3,'#28222b')
    s.ink.append('<circle class="ink" cx="215" cy="263" r="5" fill="#ffffff" stroke="none"/><circle class="ink" cx="365" cy="263" r="5" fill="#ffffff" stroke="none"/>')
    s.line('M286 327 L314 327 L300 341 Z',3,'#28222b')
    s.line('M300 341 Q300 362 279 365 Q265 364 258 355 M300 341 Q300 362 321 365 Q335 364 342 355 M177 319 L127 307 M177 339 L115 342 M423 319 L473 307 M423 339 L485 342',3)
    s.shape('Бантик','278,491 205,461 182,494 197,542 278,518',30)
    s.shape('Узелок бантика','278,491 300,481 322,491 322,518 300,528 278,518',0)
    s.shape('Бантик','322,491 395,461 418,494 403,542 322,518',30)
    s.diamond(77,411,18);s.diamond(523,411,18)
    # 06: a puppy with expressive floppy ears and small blossoms.
    s=new('puppy','Щенок и ромашки','#f6e8d2','dog')
    s.shape('Мордочка щенка','176,166 224,115 300,101 376,115 424,166 440,280 417,365 355,423 300,439 245,423 183,365 160,280',42)
    s.both('Ухо щенка','224,115 176,166 160,280 117,381 69,351 58,250 78,159 147,110',38)
    s.line('M189 255 Q217 227 244 255 Q217 283 189 255Z M356 255 Q383 227 411 255 Q383 283 356 255Z',3,'#28222b')
    s.ink.append('<circle class="ink" cx="211" cy="246" r="5" fill="#fff" stroke="none"/><circle class="ink" cx="377" cy="246" r="5" fill="#fff" stroke="none"/>')
    s.line('M277 319 L300 312 L323 319 L300 345Z',3,'#28222b')
    s.line('M300 345 Q290 368 271 363 Q258 360 254 351 M300 345 Q310 368 329 363 Q342 360 346 351',3)
    blossom(s,162,496,45);blossom(s,300,519,36);blossom(s,438,496,45)
    # 07: bunny with high ears and two clover-like flowers.
    s=new('bunny_clover','Кролик на лугу','#e6efe2','rabbit')
    s.shape('Мордочка кролика','178,216 222,182 262,178 338,178 378,182 422,216 461,273 458,366 397,426 300,448 203,426 142,366 139,273',42)
    s.both('Длинное ухо кролика','178,216 139,145 143,66 167,33 195,40 232,99 262,178 222,182',40)
    s.line('M194 293 Q218 266 243 291 Q217 319 194 293Z M357 291 Q382 266 406 293 Q382 319 357 291Z',3,'#28222b')
    s.ink.append('<circle class="ink" cx="211" cy="284" r="5" fill="#fff" stroke="none"/><circle class="ink" cx="375" cy="284" r="5" fill="#fff" stroke="none"/>')
    s.line('M288 352 L312 352 L300 365Z',3,'#28222b')
    s.line('M300 365 Q296 386 279 383 M300 365 Q304 386 321 383 M173 342 L141 330 M173 362 L134 367 M427 342 L459 330 M427 362 L466 367',3)
    blossom(s,125,504,37,'клевера');blossom(s,475,504,37,'клевера')
    s.diamond(300,518,23)
    # 08: graceful swan on an open lake.
    s=new('swan_lake','Лебедь на тихом озере','#e4e9f4')
    s.shape('Лебедь','270,310 305,267 308,215 290,174 262,161 230,173 213,203 179,214 160,200 182,181 191,149 224,117 278,111 331,128 359,167 372,227 359,279 328,310 396,288 450,245 520,226 494,286 528,278 482,342 516,339 457,402 407,435 317,446 245,426 190,396 155,353 160,321 216,303',37)
    s.shape('Клюв','160,200 179,214 213,203 181,229 121,211',0)
    s.dot(230,189,6);s.line('M195 198 L217 195',3)
    s.shape('Вода','92,471 212,458 278,470 365,459 506,472 452,488 333,481 250,493 145,487',46)
    s.shape('Вода','145,521 272,510 353,524 467,513 436,535 322,540 233,532 183,543',42)
    s.diamond(100,109,24);s.diamond(479,124,17)
    # 09: a swallow in flight, with faceted extended wings, tail and a blossoming sprig.
    s=new('swallow_spring','Ласточка и весенняя ветка','#e4edf1')
    s.shape('Тело ласточки','226,284 267,253 326,244 386,218 433,227 448,250 425,270 384,279 352,316 295,333 250,322',37)
    s.shape('Поднятое крыло','226,284 267,253 326,244 294,180 245,117 198,73 122,42 148,101 100,76 136,133 93,126 158,193',36)
    s.shape('Нижнее крыло','250,322 295,333 352,316 315,397 267,446 200,481 211,431 166,458 181,407 144,423 181,356',34)
    s.shape('Хвост ласточки','226,284 190,275 128,249 52,214 100,274 69,306 148,307 176,345 250,322',34)
    s.shape('Клюв ласточки','433,227 476,246 448,250',0)
    s.dot(419,241,5)
    s.shape('Веточка','360,546 410,489 472,433 548,374 553,384 479,446 421,505 369,555',48)
    blossom(s,455,401,36,'цветка');blossom(s,535,326,31,'цветка');blossom(s,379,453,29,'цветка');s.line('M398 474 L416 487 M481 410 L487 423 M541 356 L547 377',3)
    s.shape('Лист','466,467 514,444 552,451 524,483 489,491',26)
    # 10: shell like a jeweled fan; decorative starfish and pearls.
    s=new('shell_pearl','Морская ракушка и жемчуг','#efe1f3')
    for contour in [
      '300,476 257,450 222,418 184,372 145,337 119,290 100,246 89,218 104,194 140,180 157,190',
      '300,476 157,190 156,149 179,118 211,113 231,129',
      '300,476 231,129 242,89 272,64 300,73',
      '300,476 300,73 328,64 358,89 369,129',
      '300,476 369,129 389,113 421,118 444,149 443,190',
      '300,476 443,190 460,180 496,194 511,218 500,246 481,290 455,337 416,372 378,418 343,450'
    ]:s.shape('Грань раковины',contour,39)
    s.star(88,455,51,'Морская звезда');s.star(516,446,42,'Морская звезда')
    s.diamond(205,522,20,'Морской кристалл');s.diamond(300,542,26,'Морской кристалл');s.diamond(395,522,20,'Морской кристалл')
    # 11: filigree crown and geometric stars, entirely an ordinary decorative motif.
    s=new('crown_stars','Хрустальная корона','#f8eaca')
    s.shape('Корона','112,354 71,181 177,255 223,120 300,216 377,120 423,255 529,181 488,354 456,402 378,402 300,402 222,402 144,402',36)
    s.shape('Обод короны','144,402 222,402 300,402 378,402 456,402 445,453 373,453 300,453 227,453 155,453',40)
    s.shape('Обод короны','155,453 227,453 300,453 373,453 445,453 428,487 364,487 300,487 236,487 172,487',36)
    s.star(300,63,28)
    s.diamond(71,122,17);s.diamond(529,122,17);s.star(78,458,28);s.star(522,458,28)
    s.diamond(300,549,19)
    # 12: mountain peaks, distinct ranges and a reflective lake. Regions meet exactly.
    s=new('mountain_moon','Горное озеро под луной','#e4edf5')
    s.shape('Луна','269,45 310,31 351,46 373,83 367,125 338,153 296,158 259,138 244,99 251,66',30)
    s.shape('Левая гора','23,318 142,119 206,211 255,283 301,327 198,383 23,384',47)
    s.shape('Правая гора','301,327 353,255 416,138 577,329 577,384 401,383',47)
    s.shape('Дальняя вершина','206,211 273,183 322,246 353,255 301,327 255,283',36)
    s.shape('Лесная опушка','23,384 198,383 301,327 401,383 577,384 530,420 398,427 315,401 214,425 83,430',44)
    s.shape('Озеро','83,430 214,425 315,401 398,427 530,420 577,384 577,544 470,544 360,544 250,544 140,544 23,544 23,384',44)
    s.diamond(79,98,17);s.diamond(528,105,19)
    return scenes

def add_triangle_mosaics(target):
    target=Path(target); folder=target/'assets'/'triangle-mosaics-r30';folder.mkdir(parents=True,exist_ok=False)
    cards=[];gates={}
    for s in all_scenes():
        svg,points=s.svg(); n=len(points)-1
        (folder/(s.id+'.json')).write_text(json.dumps({'svg':svg,'points':points},ensure_ascii=False,separators=(',',':')),encoding='utf-8')
        cards.append(dict(id=s.id,name=s.title,category='triangles',culture='Легко' if n<70 else 'Много деталей' if n>140 else 'Средне',tint=s.tint,level=1,
                          info='Выбери краску и коснись треугольника. Мелкие грани удобно раскрашивать с увеличением.',
                          parts=n,fresh=True,raster=False,hasOuter=True,lazyR15='./assets/triangle-mosaics-r30/'+s.id+'.json'))
        if s.gated:gates[s.id]=s.gated
    game=target/'art.html';src=game.read_text(encoding='utf-8')
    anchor='SHEETS.splice(0,0,...artR15Catalog);'
    assert src.count(anchor)==1 and 'r30_mosaic_' not in src
    # Keep every existing catalog entry and all saved IDs untouched. Add new lazy sheets next to existing ones.
    payload=json.dumps(cards,ensure_ascii=False,separators=(',',':'))
    src=src.replace(anchor,anchor+'SHEETS.push(...'+payload+');',1)
    pet_marker='const petsR18={';assert src.count(pet_marker)==1
    gateprefix=','.join(json.dumps(k)+':'+json.dumps(v) for k,v in gates.items())
    src=src.replace(pet_marker,pet_marker+gateprefix+',',1)
    game.write_text(src,encoding='utf-8')
    print('Mosaic sheets:',len(cards),'; total triangle cells:',sum(c['parts'] for c in cards))
    return cards

if __name__=='__main__':
    import sys
    add_triangle_mosaics(Path(sys.argv[1]))
