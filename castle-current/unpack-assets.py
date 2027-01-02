#!/usr/bin/env python3
"""Reconstruct the unchanged game artwork/audio/font assets after a GitHub clone."""
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory
import hashlib, json, zipfile, shutil
here = Path(__file__).resolve().parent
manifest = json.loads((here / 'asset-parts.json').read_text())
with TemporaryDirectory(dir=here) as temp:
    archive = Path(temp) / 'assets.zip'
    with archive.open('wb') as out:
        full = hashlib.sha256()
        for part in manifest['parts']:
            data = (here / 'assets-parts' / part['name']).read_bytes()
            if len(data) != part['size'] or hashlib.sha256(data).hexdigest() != part['sha256']:
                raise SystemExit('Damaged or missing asset part: ' + part['name'])
            full.update(data); out.write(data)
    if archive.stat().st_size != manifest['archive_size'] or full.hexdigest() != manifest['archive_sha256']:
        raise SystemExit('Asset archive checksum mismatch')
    with zipfile.ZipFile(archive) as z:
        files = z.infolist()
        if len(files) != manifest['file_count']:
            raise SystemExit('Asset file count mismatch')
        for item in files:
            p = PurePosixPath(item.filename)
            if p.is_absolute() or '..' in p.parts or p.parts[0] != 'assets' or item.is_dir():
                raise SystemExit('Unexpected path: ' + item.filename)
        z.extractall(temp)
    dst = here / 'dist' / 'assets'
    dst.mkdir(parents=True, exist_ok=True)
    shutil.copytree(Path(temp) / 'assets', dst, dirs_exist_ok=True)
print(f'OK: {manifest["file_count"]} original assets restored to dist/assets')
