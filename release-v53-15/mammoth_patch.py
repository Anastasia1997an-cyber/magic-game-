"""Install the animated mammoth renderer on the isolated zoo location."""
from pathlib import Path
import sys,re,shutil
root=Path(sys.argv[1]);here=Path(__file__).parent
p=root/'zoo.html';s=p.read_text();assert s.count('<script>')==1 and s.count('</script>')==1
s=re.sub(r'<script>.*?</script>',lambda _: '<script>\n'+(here/'mammoth.js').read_text()+'</script>',s,count=1,flags=re.S)
s=s.replace('М-м-м, свежая травка!','Как вкусно! Спасибо!')
css='''<style id="mammoth-motion-v5315">
.hint{white-space:normal}
.character{transition:left var(--walk-time,.85s) linear,top var(--walk-time,.85s) linear;}
.character.walking .mammoth-body,.character.eating .mammoth-body{animation:none}
.character.happy .mammoth-body{animation:happy .6s ease-in-out 2}
.character.playing .mammoth-body{animation:play .72s ease-in-out 2}
.character[data-action=feeding] .mammoth-shadow{filter:blur(4px)}
</style>'''
assert '<title>Сказочный зоопарк' in s and '</head>' in s
s=s.replace('</head>',css+'</head>',1)
s=s.replace('Нажми на полянку, чтобы мамонтёнок подошёл','Мамонтёнок гуляет. Нажми на полянку, чтобы позвать его')
p.write_text(s)
for name in ('idle','walk-a','walk-b','reach','bite','chew'):
 target='zoo-mammoth.webp' if name=='idle' else f'zoo-mammoth-{name}.webp'
 src=here/'frames'/f'zoo-mammoth-{name}.webp';raw=src.read_bytes();assert raw[:4]==b'RIFF' and raw[8:12]==b'WEBP'
 (root/'assets'/target).write_bytes(raw)
# Preserve base credits and add an explicit new asset note.
credits=root/'ZOO-SOURCES.md';credits.write_text(credits.read_text()+'\n- Версия 53.15: новый оригинальный атлас персонажа с шестью отдельными кадрами — стоя, два шага, хобот к траве, трава у рта и жевание, подготовлен специально для игры.\n')
