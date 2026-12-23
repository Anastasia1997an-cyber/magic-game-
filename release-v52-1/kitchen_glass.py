"""Keep the moving sky inside the new celestial kitchen's actual glass panes."""
from pathlib import Path
import sys
p=Path(sys.argv[1]);s=p.read_text()
def replace(a,b):
 global s
 n=s.count(a);assert n==1,(a,n);s=s.replace(a,b,1)
# Two rectangular panes behind the diagonal projecting stove hood were too wide;
# keep the narrow remaining visible glass and leave the occluded portions untouched.
replace('"M296.8 148.0L312.8 148.0L312.8 196.0L296.8 196.0Z","M296.8 200.8L312.8 200.8L312.8 234.4L296.8 234.4Z"', '"M296.8 148.0L312.8 148.0L306.0 190.0L296.8 190.0Z"')
replace('"M487.2 148.0L504.0 148.0L504.0 196.0L487.2 196.0Z","M487.2 200.8L504.0 200.8L504.0 234.4L487.2 234.4Z"','"M487.2 148.0L504.0 148.0L504.0 190.0L494.0 190.0Z"')
p.write_text(s)
