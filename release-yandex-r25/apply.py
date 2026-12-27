"""Install iframe candidate into a new directory without changing the existing R20 site."""
from pathlib import Path, PurePosixPath
from zipfile import ZipFile
from hashlib import sha256
import sys, shutil, tempfile, json, os

root=Path(sys.argv[1]).resolve()
release=Path(sys.argv[2]).resolve()
destination=root/'yandex-r25'
assert root.is_dir() and not destination.exists()
expected_patch='7d5e2e50c9388a6b6790332f320a6fab1df62fe6da6ea9213c88e8a508db4d22'
def sha(b):return sha256(b).hexdigest()
raw=b''.join(p.read_bytes() for p in sorted(release.glob('part-*')))
assert sha(raw)==expected_patch, "R25 patch checksum mismatch"
def safe(name):
    p=PurePosixPath(name)
    assert name and not p.is_absolute() and '..' not in p.parts and '\\' not in name
    return Path(*p.parts)
with tempfile.TemporaryDirectory() as temp:
    temp=Path(temp)
    archive_path=temp/'patch.zip';archive_path.write_bytes(raw)
    target=temp/'site'
    shutil.copytree(root,target)
    with ZipFile(archive_path) as z:
        assert z.testzip() is None
        m=json.loads(z.read('manifest.json'))
        assert m['version']=='53.65r25' and len(m['files'])==3832
        for name in m['delete']:
            (target/safe(name)).unlink(missing_ok=True)
        for ent in m['changed']:
            p=target/safe(ent['path'])
            old=p.read_bytes() if p.is_file() else b''
            assert (sha(old) if p.is_file() else None)==ent['before_sha'], "Unexpected R20 base: "+ent['path']
            data=z.read(ent['literal'])
            new=b''.join((old if k=='copy' else data)[i:i+n] for k,i,n in ent['commands'])
            assert sha(new)==ent['after_sha'], ent['path']
            p.parent.mkdir(parents=True,exist_ok=True)
            p.write_bytes(new)
    actual={str(p.relative_to(target)):sha(p.read_bytes()) for p in target.rglob('*') if p.is_file()}
    assert actual==m['files'], ('R25 file verification failed',len(actual),len(m['files']),set(actual)^set(m['files']))
    print("R25 byte-for-byte verified:",len(actual),"files")
    # Same GitHub Pages origin, separate save namespaces to protect public R20 progress.
    # This adapter only changes the new subdirectory and never reads/writes existing game keys.
    scope=release/'platform-storage-scope.js'
    shutil.copyfile(scope,target/scope.name)
    for p in sorted(target.glob('*.html')):
        s=p.read_text()
        import re
        s,n=re.subn(r'(<head\b[^>]*>)',r'\1<script src="platform-storage-scope.js"></script>',s,count=1,flags=re.I)
        assert n==1, p.name
        p.write_text(s)
    (target/'.nojekyll').touch()
    shutil.move(str(target),str(destination))
    print("Separate iframe candidate:",destination)
