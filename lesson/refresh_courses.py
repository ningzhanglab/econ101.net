"""Resolve only the five configured public course repositories, without credentials."""
import json, re, subprocess
from pathlib import Path

path=Path('courses.json')
courses=json.loads(path.read_text())
for name,item in courses.items():
    repo=item['repo']
    if not re.fullmatch('[A-Za-z0-9_-]+',repo): raise ValueError(name)
    sha=subprocess.check_output(['git','ls-remote','https://github.com/ningzhanglab/'+repo+'.git','refs/heads/main'],text=True).split()[0]
    if not re.fullmatch('[0-9a-f]{40}',sha): raise ValueError(repo)
    print(name,item['sha'],'=>',sha)
    item['sha']=sha
path.write_text(json.dumps(courses,indent=2)+'\n')
