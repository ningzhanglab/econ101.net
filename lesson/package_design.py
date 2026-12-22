"""Publish the exact template sources and renderer that passed the hub build."""
from pathlib import Path
import hashlib, json, sys, zipfile

def package(out):
    out.mkdir(parents=True, exist_ok=True)
    files = [Path(p) for p in (
        'lesson/fill.mjs', 'lesson/standalone.py', 'lesson/strict.py',
        'public/exercises.js', 'design-system/build.py', 'design-system/VERSION',
        'design-system/README.md','design-system/SPEC.md','design-system/AGENTS.md')]
    for folder in ['src', 'fonts', 'logo']:
        files.extend(sorted((Path('design-system') / folder).glob('*')))
    target = out / 'econ101.zip'
    with zipfile.ZipFile(target, 'w') as bundle:
        source=Path('lesson/build.py').read_text()
        functions=source[source.index('def catalogue('):source.index('def local_index(')]
        info=zipfile.ZipInfo('lesson/build.py')
        info.create_system=3
        bundle.writestr(info,'import json, os, re, html\n'+functions)
        for p in files:
            if p.is_file():
                info = zipfile.ZipInfo(p.as_posix())
                info.create_system = 3
                bundle.writestr(info, p.read_bytes())
    meta = dict(version=Path('design-system/VERSION').read_text().strip(),
                sha256=hashlib.sha256(target.read_bytes()).hexdigest())
    (out / 'release.json').write_text(json.dumps(meta, indent=2) + '\n')
    target.replace(out / (meta['sha256']+'.zip'))
    print(meta)

if __name__ == '__main__':
    package(Path(sys.argv[1]))
