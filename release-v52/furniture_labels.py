"""Readable labels for newly illustrated furniture; preserve the dining table geometry."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(a,b):
 global s
 n=s.count(a);assert n==1,(a[:120],n);s=s.replace(a,b,1)
replace("['sofa','Диван','Диван-ракушка','Садовый диван']", "['sofa','Диван','Фиолетовый бархат','Перламутровый диван']")
replace("['chair','Стулья','Стул со звёздами','Стул-цветок']", "['chair','Стулья','Лунное кресло','Перламутровое кресло']")
replace("txt.textContent=n===0?'Классика':n===1?'Лунный':'Цветочный';", "txt.textContent=n===0?'Классика':name;")
# The new living-room coffee table is deliberately lower; keep the two authored
# dining table versions in the kitchen rather than changing seat and food coordinates.
replace("function furnitureSvg(key,v){", "function furnitureSvg(key,v){\n if(key==='table'&&room?.id==='kitchen'&&v)return './assets/furniture-v517-table-'+v+'.webp';")
replace('</head>', '<style>.furnitureDesignChoice span{overflow-wrap:anywhere;line-height:1.15}</style></head>')
p.write_text(s)
