from pathlib import Path
import sys
D=Path(__file__).parent
FILES=('index.html','game.html','culture.html','art.html','sound.html','school.html','zoo.html')
START="/* Offline children's cooking play. Educational, not a practical recipe. */"
END='\n})();'
def patch(text):
    if START in text:
        assert text.count(START)==1
        a=text.index(START)
        b=text.index(END,a)+len(END)
        module=(D/'kitchen.js').read_text().rstrip()
        assert module.startswith(START) and module.endswith('})();')
        text=text[:a]+module+text[b:]
    return text.replace("const release='53.33'","const release='53.34'").replace('v=53.33','v=53.34')
def patch_file(p):
    p.write_text(patch(p.read_text()))
if __name__=='__main__':
    root=Path(sys.argv[1])
    if root.is_file():patch_file(root)
    else:
        for name in FILES:
            p=root/name
            assert p.exists(),p
            patch_file(p)
