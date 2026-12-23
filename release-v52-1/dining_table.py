from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text();old="if(key==='table'&&room?.id==='kitchen'&&v)return './assets/furniture-v517-table-'+v+'.webp';";assert s.count(old)==1;s=s.replace(old,"if(key==='table'&&room?.id==='kitchen'&&v)return './assets/royal-dining-table-'+v+'.webp';",1);p.write_text(s)
