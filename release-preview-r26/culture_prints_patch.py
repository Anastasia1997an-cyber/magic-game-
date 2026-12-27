"""Castle R30 original game patterns. Run patch_culture_prints(target) against R29 preview tree.
Patterns are artistic interpretations of the game's existing documented costume motifs, not museum copies.
"""
from pathlib import Path
import json, math, html

# group, motif labels and original swatch palette, inspired by the documented game looks.
MOTIFS = {
'kokoshnik': ('Цветы и жемчуг','#b54657','pearlflower'),
'halaadaay': ('Серебряные подвески','#328c91','silverdrop'),
'buryat': ('Цветная окантовка','#465b93','ribbondiamond'),
 'tatar': ('Цветочная вышивка','#386d55','tulip'),
 'evenki': ('Бисерные полоски','#896d5b','beadstripe'),
 'chechen': ('Нарядные застёжки','#964365','clasp'),
 'avar': ('Тесьма и подвески','#66507f','pendant'),
 'bashkir': ('Коралловые бусины','#a24250','coralcoins'),
 'chuvash': ('Геометрическая вышивка','#b44b47','crossweave'),
 'kubachi': ('Золочёная веточка','#785170','goldvine'),
 'kumyk': ('Блестящий пояс','#377e73','metalbelt'),
 'lezgin': ('Золотые косички','#822d48','braid'),
 'tuvan': ('Цветные полоски','#446b9d','tuvstrip'),
 'dolgan': ('Бисерные зигзаги','#76564f','beadzig'),
 'even': ('Бисер и подвески','#427594','beaddrop'),
 'marimeadow': ('Вышитые квадраты','#a5464e','marisquare'),
 'udmurtnorth': ('Тканая клеточка','#9c5967','wovencheck'),
 'erzya': ('Вышитые розетки','#a44549','redrosette'),
 'moksha': ('Отделка нагрудника','#834c57','brocade'),
 'komiizhma': ('Узор парчи','#9a7cb0','silkflower'),
 'saami': ('Бисерный венчик','#46678f','beadband'),
 'nenets': ('Мозаика кромок','#8e6855','furmosaic'),
 'khanty': ('Угловая окантовка','#477b81','cornerfold'),
 'chukchi': ('Зимняя окантовка','#a78662','winterband'),
 'altai': ('Мягкая отделка','#606f89','framedribbon'),
 'khakas': ('Бусины пого','#84456e','beadfan'),
 'kalmyk': ('Золотая отделка','#b35652','goldloop'),
 'nanai': ('Амурские завитки','#4a8791','curlriver'),
 'kabardin': ('Золотой галун','#714964','goldtrim'),
 'ossetian': ('Нарядные пояски','#345b54','claspweave'),
 'ingush': ('Нагрудный блеск','#8d5572','chestchain'),
 'balkar': ('Тесьма платья','#4b5a82','ribbonrose'),
 'karelnorth': ('Расшитый край','#7d9a67','wovenbuds'),
 'veps': ('Красная пестрядь','#aa554d','vepscheck'),
 'dargin': ('Маленькие подвески','#665884','darginchain'),
 'crimeanTatar': ('Окантовка и цветы','#397c6d','leafdiamond'),
 'yukaghirSummer': ('Трёхцветная кромка','#965148','threeband'),
 'kazakhBurk': ('Монеты и узоры','#b1813f','coinram'),
 'kyrgyzTebetey': ('Вышитые завитки','#a85a4e','doublecurl'),
 'belarusNamitka': ('Красная тканая лента','#bd5654','linenweave'),
 'uzbekIkat': ('Икат и вышитые края','#6257a4','ikat'),
 'egyptRoyal': ('Бусины воротника','#2d8a9b','broadcollar'),
 'japanFurisode': ('Сакура и гортензии','#c385a5','sakura'),
 'indiaLehenga': ('Золотые лепестки','#a45a84','goldpetal'),
 'koreaSaekdong': ('Цветные ленты','#4c8fbb','saekdong'),
 'mongoliaDeel': ('Узорчатая ткань','#6779ac','cloudscroll'),
 'moroccoCaftan': ('Золотая тесьма','#387d69','moroccobraid'),
}

# 44x44 tiles. Tokens A, B and C are relative to the chosen paint, so all hues work.
def shape(tag,**attrs):
 return [tag,{k.replace('_','-'):str(v) for k,v in attrs.items()}]
def path(d,col='A',w=1.6,fill='none'):
 return shape('path',d=d,fill=fill,stroke=col,stroke_width=w,stroke_linecap='round',stroke_linejoin='round')
def circ(x,y,r,col='B',stroke='none',w=1):return shape('circle',cx=x,cy=y,r=r,fill=col,stroke=stroke,stroke_width=w)
def rect(x,y,w,h,col='A'):return shape('rect',x=x,y=y,width=w,height=h,fill=col)
def diamond(x,y,r,col='A',fill='none',rr=None):
 rr=r if rr is None else rr;return path(f'M{x-r} {y}L{x} {y-rr} {x+r} {y} {x} {y+rr}Z',col,1.5,fill)
def flower(x,y,r,n=5,col='B',center='C'):
 a=[]
 for k in range(n):
  t=k*math.tau/n-math.pi/2;a.append(circ(round(x+math.cos(t)*r*.57,2),round(y+math.sin(t)*r*.57,2),round(r*.42,2),col,'A',.6))
 a.append(circ(x,y,round(r*.26,2),center,'A',.6));return a
def beadrow(y,x0=4,step=6,r=1.8,col='B',xmax=43):return [circ(x,y,r,col,'A',.5) for x in range(x0,xmax,step)]
def stripe(y,col='A',w=1.4):return path(f'M0 {y}H44',col,w)
def zig(y,ampl=5,step=11,col='A',w=1.8):return path('M0 '+str(y)+' '+' '.join(f'L{x} {y-ampl if i%2==0 else y}' for i,x in enumerate(range(step//2,44,step//2)))+f' L44 {y}',col,w)
def star(x,y,r,col='B'):
 return path('M'+' '.join(f'{x+math.cos(i*math.pi/4)*r*(1 if i%2==0 else .44):.2f} {y+math.sin(i*math.pi/4)*r*(1 if i%2==0 else .44):.2f}' for i in range(8))+'Z','A',1,col)
def drop(x,y,r=5,col='B'):
 return path(f'M{x} {y-r} Q{x+r} {y+1} {x} {y+r} Q{x-r} {y+1} {x} {y-r}Z','A',1,col)
def curl(x,y,flip=1,col='A',w=1.8):
 return path(f'M{x} {y+7} Q{x+flip*13} {y+7} {x+flip*13} {y-2} Q{x+flip*11} {y-11} {x+flip*5} {y-8}Q{x+flip*0} {y-5} {x+flip*6} {y-2}',col,w)
def motif(key):
 a=[]; add=a.append; ext=a.extend
 if key=='pearlflower':
  ext(flower(22,22,10,6));ext([path('M0 10Q11 4 15 13M44 34Q33 40 29 31','A'),path('M5 11Q10 19 14 13Q13 7 5 11ZM39 33Q34 25 30 31Q31 37 39 33Z','A',1,'B')]);ext(beadrow(3,3,7,1.4));ext(beadrow(41,3,7,1.4))
 elif key=='silverdrop':
  ext([circ(22,13,9,'B','A',1.8),circ(22,13,5,'C','A',1.3),diamond(22,13,2.4,'A','none'),path('M13 21L11 29M22 22V31M31 21L33 29','A',1.6),drop(11,33,4),drop(22,36,5),drop(33,33,4),circ(4,4,2,'C'),circ(40,4,2,'C')])
 elif key=='ribbondiamond':
  for x in [-22,0,22,44]:ext([path(f'M{x} 0 l22 22 -22 22','B',7),path(f'M{x} 0 l22 22 -22 22','A',1.8)])
  ext([diamond(22,22,5,'A','C'),diamond(0,22,3,'A','C'),diamond(44,22,3,'A','C')])
 elif key=='tulip':
  ext([path('M22 35V19M22 29Q11 18 7 24Q10 34 22 33M22 29Q33 18 37 24Q34 34 22 33','A',1.6,'B'),path('M22 23C8 18 10 5 18 12Q18 3 22 6Q26 3 26 12C34 5 36 18 22 23Z','A',1.4,'C'),diamond(4,7,3,'A','B'),diamond(40,37,3,'A','B')])
 elif key=='beadstripe':
  for y in [4,40]:ext(beadrow(y,3,6,1.55,'B'));add(stripe(y+3 if y<10 else y-3,'A'))
  for i in range(3):ext([diamond(8+14*i,22,5,'A','C',7),circ(8+14*i,22,1.8,'B','A',.5)])
 elif key=='clasp':
  for y in [11,33]:ext([rect(4,y-2,36,4,'B'),diamond(22,y,8,'A','C',4),circ(8,y,3,'C','A',1),circ(36,y,3,'C','A',1)])
  ext([path('M0 22H44','A',1.2),diamond(22,22,4,'A','B')])
 elif key=='pendant':
  ext([path('M0 4H44M0 8H44','B',2),path('M7 8v9M22 8v12M37 8v9','A',1.5),drop(7,22,4),drop(22,27,6,'C'),drop(37,22,4)])
  ext(beadrow(36,5,8,2,'C'))
 elif key=='coralcoins':
  ext(beadrow(6,4,6,2.3,'C'));ext(beadrow(38,4,6,2.3,'C'))
  for x in [9,22,35]:ext([circ(x,22,6,'B','A',1.1),circ(x,22,3,'none','C',1.4),circ(x,16,1.4,'A'),circ(x,28,1.4,'A')])
 elif key=='crossweave':
  for x in [11,33]:
   for y in [11,33]:ext([diamond(x,y,9,'A','B'),diamond(x,y,5,'C','none'),path(f'M{x-2} {y-2}l4 4m0-4-4 4','A',1.2)])
  ext([path('M0 22H44M22 0V44','A',2)])
 elif key=='goldvine':
  ext([path('M0 35Q8 5 22 22T44 9','C',2.2),path('M9 17Q1 8 5 4Q13 7 9 17ZM20 21Q14 5 23 10Q29 15 20 21ZM31 28Q24 38 34 38Q40 34 31 28ZM36 20Q44 21 41 13Q36 9 36 20Z','A',1.2,'B')]);ext(flower(22,22,4,4,'C'))
 elif key=='metalbelt':
  ext([rect(0,2,44,4,'A'),rect(0,38,44,4,'A'),rect(2,12,40,20,'B'),path('M2 12H42V32H2Z','A',1.5),diamond(22,22,15,'A','C',8),diamond(22,22,8,'A','B',4),circ(22,22,2,'A')])
 elif key=='braid':
  for x in [11,33]:ext([path(f'M{x} 0q-20 11 0 22t0 22','A',3.3),path(f'M{x} 0q20 11 0 22t0 22','B',3.3),circ(x,22,2,'C')])
 elif key=='tuvstrip':
  for y,w,c in [(4,4,'C'),(12,2,'A'),(20,6,'B'),(32,3,'A'),(39,5,'C')]:add(rect(0,y,44,w,c))
  ext([diamond(11,23,4,'A','C',3),diamond(33,23,4,'A','C',3)])
 elif key=='beadzig':
  ext([zig(18,9,11,'A',2),zig(34,9,11,'C',2),stripe(3,'B',2)])
  for x in range(3,44,6):ext([circ(x,8+(x%12),1.6,'B','A',.4),circ(x,35+(x%6),1.6,'B','A',.4)])
 elif key=='beaddrop':
  ext([diamond(22,15,12,'A','none',10),diamond(22,15,7,'C','B',6),path('M10 15l4 13M22 25v8M34 15l-4 13','A',1.2),drop(14,32,4),drop(22,38,4,'C'),drop(30,32,4)])
  ext(beadrow(3,4,6,1.4,'B'))
 elif key=='marisquare':
  for x in [11,33]:
   for y in [11,33]:ext([rect(x-9,y-9,18,18,'B'),path(f'M{x-9} {y-9}h18v18h-18Z','A',1.7),star(x,y,7,'C')])
 elif key=='wovencheck':
  for i in range(4):ext([rect(i*11,0,4,44,'B'),rect(0,i*11,44,4,'A')])
  for x in [2,13,24,35]:
   for y in [2,13,24,35]:add(rect(x-1,y-1,4,4,'C'))
 elif key=='redrosette':
  ext(flower(22,22,14,8,'C'));ext([diamond(22,22,19,'A','none'),diamond(0,0,7,'B','none'),diamond(44,44,7,'B','none')])
 elif key=='brocade':
  ext([path('M0 7H44M0 37H44','A',2.2),path('M0 25L11 12 22 25 33 12 44 25','C',2.2),path('M0 19L11 32 22 19 33 32 44 19','B',2.2)])
  for x in [11,33]:add(circ(x,22,3,'A','B',.9))
 elif key=='silkflower':
  ext(flower(22,22,12,4));ext([path('M22 1V9M22 35V43M1 22H9M35 22H43','A',2),path('M3 3Q13 2 12 12Q2 13 3 3ZM41 3Q31 2 32 12Q42 13 41 3ZM3 41Q13 42 12 32Q2 31 3 41ZM41 41Q31 42 32 32Q42 31 41 41Z','A',1,'B')])
 elif key=='beadband':
  for y in [5,39]:ext(beadrow(y,3,5,1.6,'C'))
  ext([rect(0,11,44,4,'A'),rect(0,29,44,4,'A'),path('M0 22H44','B',1.8)])
  for x in range(5,44,11):ext([diamond(x,22,4,'A','C',6),circ(x,22,1.4,'B')])
 elif key=='furmosaic':
  for x in [0,22,44]:
   for y in [0,22,44]:ext([diamond(x,y,10,'A','B'),diamond(x+11,y+11,7,'A','C')])
  add(path('M0 0H44V44H0Z','A',1.2))
 elif key=='cornerfold':
  for x,y in [(0,0),(22,0),(0,22),(22,22)]:ext([path(f'M{x+3} {y+18}V{y+3}H{x+18}V{y+7}H{x+7}V{y+18}Z','A',1,'B'),diamond(x+15,y+15,4,'A','C')])
 elif key=='winterband':
  ext([rect(0,0,44,6,'A'),rect(0,38,44,6,'A'),zig(20,6,11,'B',4),zig(33,6,11,'C',3)])
  for x in range(4,44,8):add(path(f'M{x} 4v5m0 26v5','B',1.3))
 elif key=='framedribbon':
  ext([path('M0 4H44M0 12H44M0 32H44M0 40H44','C',2),path('M0 22H44','A',2)])
  for x in [8,22,36]:ext([diamond(x,22,6,'A','B',8),diamond(x,22,2,'A','C',3)])
 elif key=='beadfan':
  ext([path('M4 23Q22 1 40 23Q22 43 4 23Z','A',1.6,'B'),path('M8 23Q22 8 36 23Q22 35 8 23Z','A',1,'C')])
  for x,y in [(7,23),(14,15),(22,12),(30,15),(37,23),(14,31),(22,34),(30,31)]:add(circ(x,y,2,'A','B',.6))
  add(circ(22,23,4,'B','A',1.1))
 elif key=='goldloop':
  for x in [11,33]:ext([curl(x,10,1,'C'),curl(x,34,-1,'C'),diamond(x,22,3,'A','B')])
  ext([stripe(2,'A'),stripe(42,'A')])
 elif key=='curlriver':
  ext([path('M0 22Q11 0 22 22T44 22','B',4),curl(7,13,1,'A'),curl(37,31,-1,'A'),circ(22,22,4,'C','A',1.4)])
 elif key=='goldtrim':
  ext([rect(0,4,44,3,'C'),rect(0,37,44,3,'C'),path('M0 19Q11 7 22 19T44 19M0 25Q11 37 22 25T44 25','A',2)])
  for x in [11,33]:ext([flower(x,22,6,4,'B','C')[0],circ(x,22,4,'C','A',.9)])
 elif key=='claspweave':
  ext([rect(0,14,44,16,'B'),path('M0 18H44M0 26H44','A',1.5),path('M2 22h40','C',3),diamond(22,22,11,'A','B',7),diamond(22,22,6,'A','C',4)])
 elif key=='chestchain':
  for x in [10,22,34]:
   ext([path(f'M{x} 0V11m0 9v10m0 8v6','A',1.4),circ(x,16,5,'B','A',1.3),diamond(x,34,4,'A','C',5)])
 elif key=='ribbonrose':
  ext([path('M0 8Q11 4 22 8T44 8M0 36Q11 40 22 36T44 36','C',2.5),path('M0 14H44M0 30H44','A',1.2)])
  for x in [11,33]:ext(flower(x,22,6,4,'B'))
 elif key=='wovenbuds':
  for x in [11,33]:
   ext([path(f'M{x} 5V38M{x} 17l-5-5m5 5 5-5m-5 17-5 5m5-5 5 5','A',1.5),diamond(x,7,4,'A','C'),diamond(x,23,6,'A','B',4),diamond(x,37,4,'A','C')])
 elif key=='vepscheck':
  ext([rect(0,0,11,44,'B'),rect(22,0,11,44,'B'),rect(0,0,44,11,'C'),rect(0,22,44,11,'C')])
  for x in [0,22]:
   for y in [0,22]:add(rect(x,y,11,11,'A'))
  ext([path('M11 0V44M33 0V44M0 11H44M0 33H44','C',1)])
 elif key=='darginchain':
  ext([path('M0 6Q11 19 22 6T44 6M0 28Q11 41 22 28T44 28','A',1.6)])
  for x in [5,16,27,38]:ext([drop(x,17,5,'B'),drop(x,39,4,'C')])
 elif key=='leafdiamond':
  ext([diamond(22,22,19,'A','none'),path('M22 22Q9 11 8 21Q10 32 22 22ZM22 22Q35 11 36 21Q34 32 22 22ZM22 22Q11 9 21 8Q32 10 22 22ZM22 22Q11 35 21 36Q32 34 22 22Z','A',1.2,'B'),circ(22,22,3,'C','A',.7)])
 elif key=='threeband':
  for y in [6,22,38]:ext([stripe(y-4,'A',1.4),stripe(y+4,'C',1.4),zig(y,3,11,'B',2)])
 elif key=='coinram':
  for x in [11,33]:ext([curl(x,11,1,'A'),curl(x,33,-1,'A'),circ(x,22,4,'C','A',1.2)])
  ext(beadrow(2,4,9,1.4,'B'))
 elif key=='doublecurl':
  ext([curl(22,14,-1,'A',2.6),curl(22,14,1,'A',2.6),curl(22,30,-1,'B',2.6),curl(22,30,1,'B',2.6),diamond(22,22,4,'A','C')])
 elif key=='linenweave':
  for x in [11,33]:
   for y in [11,33]:ext([path(f'M{x-8} {y-8}l16 16m0-16-16 16','A',2.2),diamond(x,y,8,'C','none'),diamond(x,y,2.4,'A','B')])
 elif key=='ikat':
  ext([path('M0 22L5 16 11 18 16 8 22 0 28 8 33 18 39 16 44 22 39 28 33 26 28 36 22 44 16 36 11 26 5 28Z','A',1,'B'),path('M6 22L15 17 22 6 29 17 38 22 29 27 22 38 15 27Z','C',2,'A'),diamond(22,22,10,'B','C',5)])
 elif key=='broadcollar':
  for y in [5,17,29,41]:
   for x in range(3,44,7):add(path(f'M{x} {y-4}q4 4 0 8q-4-4 0-8Z','A',.8,['B','C'][(x+y)//7%2]))
 elif key=='sakura':
  ext(flower(12,12,8,5,'B'));ext(flower(32,31,9,5,'C'));ext([path('M2 34Q15 31 22 6M22 31Q25 37 41 42','A',1.3),path('M10 27Q4 19 2 24Q5 32 10 27ZM27 35Q33 40 40 32Q32 27 27 35Z','A',1,'B')])
 elif key=='goldpetal':
  ext([path('M22 3Q39 16 22 30Q5 16 22 3Z','A',1,'C'),path('M22 11Q29 19 22 25Q15 19 22 11Z','A',1,'B'),path('M1 37Q11 24 22 37Q33 24 43 37','A',2)])
  for x in [11,33]:ext(flower(x,37,5,4,'B','C'))
 elif key=='saekdong':
  for i,c in enumerate(['B','A','C','B','C','A','B','C']):add(rect(i*5.5,0,5.5,44,c))
  add(path('M0 6H44M0 38H44','A',1.2))
 elif key=='cloudscroll':
  ext([path('M0 10Q9 0 18 10Q29 2 37 10Q47 15 44 22H0Q-5 16 0 10ZM0 32Q9 22 18 32Q29 24 37 32Q47 37 44 44H0Q-5 38 0 32Z','A',1.5,'B'),curl(9,13,1,'C'),curl(31,35,-1,'C')])
 elif key=='moroccobraid':
  ext([path('M4 0Q35 11 4 22T4 44M40 0Q9 11 40 22T40 44','C',2),path('M0 0Q35 11 0 22T0 44M44 0Q9 11 44 22T44 44','A',1.2)])
  for y in [5,17,29,41]:ext([circ(22,y,2.6,'C','A',1),circ(22,y,1,'B')])
 else: raise ValueError(key)
 return a

def patch_culture_prints(root):
 root=Path(root); art=root/'art.html'; s=art.read_text(); gifts=root/'assets/national-colorings-r15/gifts.js'; g=gifts.read_text()
 guide=(root/'assets/culture-color-guides-r16.js').read_text(); guides=json.JSONDecoder().raw_decode(guide[guide.index('const DATA=')+11:].lstrip())[0]
 cards=json.JSONDecoder().raw_decode(g[g.index('const cards=')+12:])[0]
 assert set(MOTIFS)==set(cards)==set(guides), (set(MOTIFS)^set(cards),set(MOTIFS)^set(guides))
 folder=root/'assets/culture-prints-r30';folder.mkdir(exist_ok=True)
 rows={}
 def mix(c,z,t):return '#'+''.join(f'{round(int(c[i:i+2],16)*(1-t)+z[j]*t):02x}' for i,j in [(1,0),(3,1),(5,2)])
 for group,(label,color,design) in MOTIFS.items():
  fx='cultureR30'+group[0].upper()+group[1:]; title=cards[group]['label']+' · '+label
  data={'group':group,'title':title,'color':color,'shapes':motif(design),'source':guides[group].get('source',''),'label':label}
  rows[fx]=data
  pal={'A':mix(color,[47,30,52],.69),'B':mix(color,[255,249,234],.65),'C':mix(color,[255,211,136],.52)}
  def element(pair):
   tag,attrs=pair;return '<'+tag+' '+' '.join(f'{k}="{html.escape(pal.get(v,v),quote=True)}"' for k,v in attrs.items())+'/>'
  # Artwork is a real seamless pattern swatch (no copied culture artwork), visible in chest.
  svg='<svg xmlns="http://www.w3.org/2000/svg" width="132" height="132" viewBox="0 0 132 132"><defs><pattern id="ornament" patternUnits="userSpaceOnUse" width="44" height="44"><rect width="44" height="44" fill="'+color+'"/>'+''.join(map(element,data['shapes']))+'</pattern></defs><rect width="132" height="132" fill="url(#ornament)"/></svg>'
  (folder/(group+'.svg')).write_text(svg)
 js='''(function(root){'use strict';if(root.CastleCulturePrintsR30)return;
const data=DATA;
const legacy={sakha:'halaadaay',tatar:'tatar',chuvash:'chuvash',felt:'kyrgyzTebetey'};
const keys=Object.keys(data),group=fx=>data[fx]?.group||legacy[fx]||null;
const is=fx=>!!group(fx);
const allowed=fx=>!is(fx)||root.CastleCultureGifts?.hasGroup(group(fx))===true;
const any=()=>keys.some(allowed);
const rgb=(c,to,t)=>{const v=parseInt(c.slice(1),16);return '#'+[v>>16,v>>8&255,v&255].map((n,i)=>Math.round(n+(to[i]-n)*t).toString(16).padStart(2,'0')).join('')};
function draw(def,id,c,fx){const a=data[fx];if(!a)return false;
 const ns='http://www.w3.org/2000/svg',make=(tag,attrs)=>{const el=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el;};
 const pal={A:rgb(c,[47,30,52],.69),B:rgb(c,[255,249,234],.65),C:rgb(c,[255,211,136],.52)};
 const p=make('pattern',{id,patternUnits:'userSpaceOnUse',width:44,height:44});p.append(make('rect',{width:44,height:44,fill:c}));
 for(const [tag,attrs] of a.shapes)p.append(make(tag,Object.fromEntries(Object.entries(attrs).map(([k,v])=>[k,pal[v]||v]))));def.append(p);return true;
}
root.CastleCulturePrintsR30={data,keys,group,is,allowed,any,draw,options:keys.map(k=>[k,data[k].title,'']),note:'Авторский игровой мотив по образу коллекции, не музейная копия.'};
})(typeof window==='undefined'?globalThis:window);
'''.replace('DATA',json.dumps(rows,ensure_ascii=False,separators=(',',':')))
 (folder/'prints.js').write_text(js)
 docs=['# Игровые орнаменты: национальная коллекция','', 'Оригинальные игровые мотивы по образам коллекции. Не музейные копии, не утверждение о единственно традиционном узоре народа. Источник справочной информации об одежде приведён отдельно; орнаменты нарисованы специально для игры без копирования изображений.','']
 for row in rows.values():docs.extend([f"- {row['title']}: {row['source']}"])
 (folder/'SOURCES.md').write_text('\n'.join(docs)+'\n')
 # Existing data and saved effect IDs are deliberately unchanged. New metadata only.
 def rep(old,new):
  nonlocal s
  assert s.count(old)==1,(old[:90],s.count(old));s=s.replace(old,new,1)
 rep('<script src="./assets/national-colorings-r15/gifts.js"></script>','<script src="./assets/national-colorings-r15/gifts.js"></script><script src="./assets/culture-prints-r30/prints.js"></script>')
 rep("['Народные орнаменты',['sakha','tatar','chuvash','felt']]", "['Народные орнаменты · игровые мотивы',[...window.CastleCulturePrintsR30.keys,'sakha','tatar','chuvash','felt']]")
 rep("const FX=[...window.CastleWonderPaintR21.list", "const cultureR30=window.CastleCulturePrintsR30;\nconst FX=[...cultureR30.options,...window.CastleWonderPaintR21.list")
 rep("function patterned(d,id,c,fx,blend=null){\n", "function patterned(d,id,c,fx,blend=null){\n if(cultureR30.draw(d,id,c,fx))return;\n")
 # Gate selection and shelf heading; rendering remains available for all previously saved strokes.
 rep("function showPaintTab(){\n", """function cultureR30Hidden(el){
 if(cultureR30.is(el.dataset.fx))return !cultureR30.allowed(el.dataset.fx);
 if(el.dataset.group==='Народные орнаменты · игровые мотивы')return !cultureR30.any();
 return false;
}
function showPaintTab(){
 if(!cultureR30.allowed(effect))effect='solid';
 if(!cultureR30.allowed(brushKind))brushKind='ink';
 if(!cultureR30.allowed(chosenFx.print))chosenFx.print='leopard';
""")
 # showPaintTab called once before brushKind initialization — use guard via local declaration placement.
 # brushKind is declared later; it must not be read until artwork mode exists. current guards that.
 s=s.replace("if(!cultureR30.allowed(brushKind))brushKind='ink';", "if(current&&!cultureR30.allowed(brushKind))brushKind='ink';",1)
 rep("const hidden=(el.dataset.shelf||tabFor(el.dataset.fx))!==paintTab", "const drawCulture=current&&isDraw()&&!mandalaIsBucket();const hidden=cultureR30Hidden(el)||(drawCulture?!(cultureR30.is(el.dataset.fx)||el.dataset.group==='Народные орнаменты · игровые мотивы'):(el.dataset.shelf||tabFor(el.dataset.fx))!==paintTab)")
 rep("||(only&&el.dataset.group!==artGroup)", "||(only&&!drawCulture&&el.dataset.group!==artGroup)")
 # The old hidden logic must be cleared in brush mode for the display group itself.
 rep("if(artVisit)setVisitColorPick(false);effect=k;chosenFx[tabFor(k)]=k;erase=false;selectPaint();if(magicToolHint[k])", "if(!cultureR30.allowed(k))return;if(artVisit)setVisitColorPick(false);effect=k;chosenFx[tabFor(k)]=k;erase=false;if(current&&isDraw()&&!mandalaIsBucket()&&cultureR30.is(k)){brushKind=k;updateDrawingMode();}$('status').textContent=cultureR30.is(k)?cultureR30.note:$('status').textContent;selectPaint();if(magicToolHint[k])")
 rep(" const extra=[...window.CastleWonderPaintR21.list", " const extra=[...window.CastleWonderPaintR21.list") # sanity anchor
 rep(" }else if(extra){\n  const id='swatch-'+k", """ }else if(cultureR30.is(k)){
  const id='swatch-'+k,defs=node('defs'),svg=node('svg',{viewBox:'0 0 44 44',width:28,height:24,'aria-hidden':'true'});
  const swatch=cultureR30.data[k]?.color||'#b57792';patterned(defs,id,swatch,k);svg.append(defs,node('rect',{width:44,height:44,fill:'url(#'+id+')'}));span.append(svg);b.title=t+' — '+cultureR30.note;
 }else if(extra){
  const id='swatch-'+k""")
 rep("for(const opt of fxById.values())addFx(opt);\nshowPaintTab();", "for(const opt of fxById.values())addFx(opt);\nshowPaintTab();\naddEventListener('storage',e=>{if(e.key===window.CastleCultureGifts?.storageKey||e.key===null)showPaintTab();});")
 # Drawing mode: expose same culturally unlocked brush selector; keep old regular brush controls.
 rep("kind:o.kind==='uvInk'?'uvInk':o.kind==='pastel'?'pastel':'ink'", "kind:cultureR30.is(o.kind)?o.kind:o.kind==='uvInk'?'uvInk':o.kind==='pastel'?'pastel':'ink'")
 rep("$('effects').hidden=draw&&!mb;$('paintTabs').hidden=draw&&!mb;", "$('effects').hidden=draw&&!mb&&!cultureR30.any();$('paintTabs').hidden=draw&&!mb;")
 rep("if(draw&&!mb)$('artShelves').hidden=true;else showPaintTab();", "showPaintTab();if(draw&&!mb)$('artShelves').hidden=true;")
 rep("for(const n of $('effects').querySelectorAll('button[data-fx]')){const v=String(n.dataset.fx===effect&&!erase);", "for(const n of $('effects').querySelectorAll('button[data-fx]')){const v=String(n.dataset.fx===(current&&isDraw()&&!mandalaIsBucket()?brushKind:effect)&&!erase);")
 rep("stroke:v.color,'stroke-width':v.width,fill:'none'", "stroke:cultureR30.is(v.kind)?brushPaintR18(svg,{c:v.color,fx:v.kind,w:v.width}):v.color,'stroke-width':v.width,fill:'none'")
 rep("stroke:s.color,'stroke-width':s.width,fill:'none'", "stroke:cultureR30.is(s.kind)?brushPaintR18(svg,{c:s.color,fx:s.kind,w:s.width}):s.color,'stroke-width':s.width,fill:'none'")
 rep("const n=node('path',{fill:'none',stroke:o.color,'stroke-width':o.width", "const n=node('path',{fill:'none',stroke:cultureR30.is(o.kind)?brushPaintR18(drawSvg.svg,{c:o.color,fx:o.kind,w:o.width}):o.color,'stroke-width':o.width")
 rep("for(const [id,t] of [['ink','Фломастер'],['pastel','Пастель'],['uvInk','✨ Неоновая кисть']]){const b=btn(t,()=>{brushKind=id;erase=false;selectPaint();updateDrawingMode();});", "for(const [id,t] of [['ink','Фломастер'],['pastel','Пастель'],['uvInk','✨ Неоновая кисть']]){const b=btn(t,()=>{brushKind=id;erase=false;selectPaint();updateDrawingMode();});")
 # Own photo/freestyle: still supports regular region filling; optional pattern-pen button.
 rep("let matChoice='solid',matTab='fill',matShelf='',materialsTiles=new Map(),drawingVersion=0;", """let matChoice='solid',matTab='fill',matShelf='',materialsTiles=new Map(),drawingVersion=0,ownCulturePenR30=false;
const ownCulturePenButtonR30=document.createElement('button');ownCulturePenButtonR30.type='button';ownCulturePenButtonR30.className='ownAction';ownCulturePenButtonR30.textContent='Кисть узором';ownCulturePenButtonR30.hidden=true;
$('ownMaterialTabs').after(ownCulturePenButtonR30);
ownCulturePenButtonR30.onclick=()=>{ownCulturePenR30=!ownCulturePenR30;eraser=false;tool();requestTile(color,matChoice);};
""")
 rep(" $('ownMaterials').hidden=trace;\n", " $('ownMaterials').hidden=trace;if(!cultureR30.allowed(matChoice)){matChoice='solid';ownCulturePenR30=false;}const culture= !trace&&cultureR30.is(matChoice)&&cultureR30.allowed(matChoice);if(!culture)ownCulturePenR30=false;ownCulturePenButtonR30.hidden=!culture;ownCulturePenButtonR30.setAttribute('aria-pressed',String(ownCulturePenR30));ownCulturePenButtonR30.textContent=ownCulturePenR30?'Кисть узором ✓':'Кисть узором';\n")
 rep("n.hidden=t!==matTab||(only&&n.dataset.group!==matShelf);", "n.hidden=cultureR30Hidden(n)||t!==matTab||(only&&n.dataset.group!==matShelf);")
 rep(" matChoice=n.dataset.fx;eraser=false;tool();requestTile(color,matChoice);", " if(!cultureR30.allowed(n.dataset.fx))return;matChoice=n.dataset.fx;eraser=false;tool();requestTile(color,matChoice);")
 rep("entry.tile={width:tile.width,height:tile.height,pixels:", "entry.tile={canvas:tile,width:tile.width,height:tile.height,pixels:")
 rep("uv:o.uv===true,c:typeof o.c==='string'&&hex.test(o.c)?o.c:'#141118'};", "uv:o.uv===true,c:typeof o.c==='string'&&hex.test(o.c)?o.c:'#141118',...(o.k==='p'&&cultureR30.is(o.m)?{m:o.m}:{})};")
 rep("ctx.strokeStyle=ctx.fillStyle=a.k==='p'?a.c:'#141118';ctx.lineWidth=a.w;", "ctx.strokeStyle=ctx.fillStyle=a.k==='p'?a.c:'#141118';if(a.k==='p'&&cultureR30.is(a.m)){const t=requestTile(a.c,a.m)?.tile?.canvas;if(t){const p=ctx.createPattern(t,'repeat');if(p){if(p.setTransform&&typeof DOMMatrix!=='undefined')p.setTransform(new DOMMatrix().scale(Math.max(.12,Math.min(.7,a.w/25))));ctx.strokeStyle=ctx.fillStyle=p;}}}ctx.lineWidth=a.w;")
 rep("for(const o of list)if(o?.k==='f'&&fillMaterial(o.m)!=='solid')q.push([o.c,o.m]);", "for(const o of list)if((o?.k==='f'&&fillMaterial(o.m)!=='solid')||(o?.k==='p'&&cultureR30.is(o.m)))q.push([o.c,o.m]);")
 rep("$('ownBrush').hidden=!trace;$('ownPalette').hidden=trace;", "$('ownBrush').hidden=!trace&&!(ownCulturePenR30&&cultureR30.is(matChoice)&&cultureR30.allowed(matChoice));$('ownPalette').hidden=trace;")
 rep("board.style.cursor=trace||uvLine(matChoice)?'crosshair':'pointer';", "board.style.cursor=trace||uvLine(matChoice)||ownCulturePenR30?'crosshair':'pointer';")
 rep("ops.push({k:a.k,p,w:a.w,e:a.e,c:a.c,uv:a.uv===true});", "ops.push({k:a.k,p,w:a.w,e:a.e,c:a.c,uv:a.uv===true,...(a.k==='p'&&cultureR30.is(a.m)?{m:a.m}:{})});")
 rep("if(trace||uvLine(matChoice))track.offset=false;", "if(trace||uvLine(matChoice)||ownCulturePenR30)track.offset=false;")
 rep("if(trace||uvLine(matChoice)||(eraser&&matChoice==='starStamp')){\n  stroke={k:trace?'s':'p',id:e.pointerId,track,w:trace?+$('ownWidth').value:eraser?18:5,e:eraser,c:color,uv:!trace&&matChoice==='uvInk'&&!eraser,p:[x,y]};", "if(trace||uvLine(matChoice)||ownCulturePenR30||(eraser&&matChoice==='starStamp')){\n  const culture=ownCulturePenR30&&!trace&&cultureR30.is(matChoice)&&cultureR30.allowed(matChoice);if(culture&&!eraser&&!requestTile(color,matChoice)?.tile){ArtAim.release(board,e.pointerId);status.textContent='Готовлю узор. Коснись листа ещё раз.';return;}\n  stroke={k:trace?'s':'p',id:e.pointerId,track,w:trace||culture?+$('ownWidth').value:eraser?18:5,e:eraser,c:color,uv:!trace&&matChoice==='uvInk'&&!eraser,p:[x,y],...(culture?{m:matChoice}:{})};")
 rep("const o=data[k],b=o.k==='f'?requestTile(o.c,fillMaterial(o.m)):null;", "const o=data[k],b=o.k==='f'?requestTile(o.c,fillMaterial(o.m)):o.k==='p'&&cultureR30.is(o.m)?requestTile(o.c,o.m):null;")
 # For both palettes: no visible placeholder or heading until an owned group exists.
 rep("function tool(){\n", "function tool(){\n")
 # Accessible and compact new controls; existing CSS otherwise untouched.
 rep('</head>', '<style>.ownMaterials #ownMaterialTabs+button[aria-pressed=true]{background:#e8cdea;color:#71436e}.ownMaterials #ownMaterialTabs+button{min-height:44px;width:100%;margin:5px 0}.effects [hidden],#ownMaterialList [hidden]{display:none!important}.cultureGiftGridR15{grid-template-columns:repeat(auto-fit,minmax(78px,1fr))!important}</style></head>')
 art.write_text(s)
 # Chest reward grid adapts to narrow phones and keeps all three tiles side by side when possible.
 for name in ('game.html','game-mobile.html'):
  game=root/name; body=game.read_text(); oldgrid='.cultureGiftGridR15{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'
  newgrid='.cultureGiftGridR15{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(88px,100%),1fr));gap:8px}'
  assert body.count(oldgrid)==1,(name,'chest reward grid missing');game.write_text(body.replace(oldgrid,newgrid,1))
 # Chest uses same real pattern source, exactly same acquired group logic, and no new storage key.
 old=" tile('Раскраска',card.sheet,card.sheet?'Арт-студия · Народы':'Добавим после проверки');"
 assert g.count(old)==1
 g=g.replace(old,old+"\n tile('Узор','./assets/culture-prints-r30/'+group+'.svg','Арт-студия · Принты');")
 old='Один подарочный набор на культуру. Другие наряды этого народа дополняют коллекцию.'
 assert g.count(old)==1
 g=g.replace(old,'Один подарочный набор на культуру: раскраска, инструмент и игровой узор. Узор можно выбрать в Арт-студии в разделе «Принты» и рисовать кистью или заливкой. Другие наряды этого народа дополняют коллекцию.')
 gifts.write_text(g)
 print('R30 Culture prints:',len(rows),'groups, SVG swatches, shared painting recipes, chest reward tiles')

if __name__=='__main__':
 import sys
 patch_culture_prints(sys.argv[1])
