"""Fill the standard lesson pages from one course's native static build."""
from pathlib import Path
import json, re, shutil, subprocess, sys
from urllib.parse import urlsplit, unquote
from build import catalogue
from strict import Kit

key, source, output = sys.argv[1:]
source, output = Path(source), Path(output)
dest = Path('dist', key)
if key not in ('python','latex','markdown','github','ai'):
    raise ValueError(key)
if key == 'github':
    dest.mkdir(parents=True)
    for name in ('assets','lessons','examples'):
        if (source/name).is_dir():
            shutil.copytree(source/name, dest/name, ignore=shutil.ignore_patterns('.git','node_modules'))
    for name in ('index.html','course.html','help.html','topics.html','learn.html','examples.html','workflows.html','LICENSE','econ101.catalog.json'):
        if (source/name).is_file():
            shutil.copy2(source/name,dest/name)
else:
    shutil.copytree(source,dest)
# MkDocs builds do not copy the catalog, which sets the page order.
for place in (source, source.parent, source.parent.parent):
    if (place/'econ101.catalog.json').is_file():
        shutil.copy2(place/'econ101.catalog.json',dest/'econ101.catalog.json')
        break
if not (dest/'index.html').is_file():
    sys.exit('Run the native course build first')
subprocess.run([sys.executable,'design-system/build.py'],check=True)
entries = catalogue(key,dest)
subprocess.run(['node','lesson/fill.mjs'],input=json.dumps({key:entries}),text=True,check=True)
shutil.copy2('public/exercises.js',dest/'exercises.js')
shutil.copytree('design-system/fonts',dest/'design-fonts',dirs_exist_ok=True)
def template(s):
    return re.findall(r'<(?:style|script)>.*?</(?:style|script)>',s,re.S)
approved = [template(Path('design-system/Econ101-'+name+'.html').read_text()) for name in ('Starter','Lesson-Numbered')]
kit = Kit()
for f in dest.rglob('*.html'):
    if 'downloads' in f.relative_to(dest).parts and f!=dest/'downloads/index.html': continue
    s=f.read_text()
    if key=="github" and f==dest/"workflows.html" and "location.replace" in s: continue
    if re.search(r'<meta[^>]+http-equiv=["\x27]refresh',s,re.I): continue
    # Only rewrite URL attributes. Never edit sample text, styles or scripts.
    root='../'*(len(f.relative_to(dest).parts)-1) or './'
    def link(m):
        attr,path=m.groups()
        if path.startswith('/'+key+'/'):
            path=root+path[len(key)+2:]
        elif path=='/exercises.js':
            path=root+'exercises.js'
        elif path.startswith('/') and not path.startswith('//'):
            path='https://econ101.net'+path
        return attr+path+'"'
    s=re.sub(r'((?:href|src)=")(/[^"]*)"',link,s)
    if template(s) not in approved or s.count('<nav class="pager"')!=1 or re.search(r'<footer|<link[^>]*stylesheet|data-local-reader|<econ-reader',s):
        raise ValueError(f'Unexpected page design: {f}')
    if kit.problems(s):
        raise ValueError(f'Not in the template: {f}: '+', '.join(kit.problems(s)))
    for src in re.findall(r'<script[^>]+src="([^"]+)"',s):
        if not urlsplit(src).scheme and not (f.parent/unquote(urlsplit(src).path)).is_file():
            raise ValueError(f'{f}: missing activity script {src}')
    f.write_text(s)
for script in ('activities.js','tasks.js','practice.js'):
    if (dest/script).is_file():
        subprocess.run(['node','--check',dest/script],check=True)
print('Verified',len(entries),'pages for',key)
shutil.copytree(dest,output)
