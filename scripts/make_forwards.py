"""Make the last edition of a former course site: every page sends readers on to econ101.net.

  npm run build -- --course python
  python scripts/make_forwards.py python OUT

GitHub Pages cannot redirect. Each old page therefore becomes a small page that opens the same
page on econ101.net and keeps the section in the address. Files such as PDFs, notebooks and data
cannot forward, so they stay where they are. See docs/migration/compatibility.md.
"""

import json, shutil, sys
from html import escape
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>This page has moved to econ101.net</title>
<link rel="canonical" href="{url}">
<script>location.replace({script} + location.search + location.hash)</script>
<meta http-equiv="refresh" content="1; url={url}">
</head>
<body>
<p>This page has moved to <a href="{url}">{url}</a>.</p>
</body>
</html>
"""


def forwards(key, site, out):
    pages = files = 0
    for file in sorted(f for f in site.rglob("*") if f.is_file()):
        name = file.relative_to(site)
        target = out / name
        target.parent.mkdir(parents=True, exist_ok=True)
        # Student files inside downloads stay files, even when they are HTML.
        if file.suffix == ".html" and ("downloads" not in name.parts or name.name == "index.html"):
            path = "" if name.as_posix() == "404.html" else name.as_posix().removesuffix("index.html")
            url = f"https://econ101.net/{key}/{quote(path)}"
            target.write_text(PAGE.format(url=escape(url), script=json.dumps(url)), encoding="utf-8")
            pages += 1
        else:
            shutil.copyfile(file, target)
            files += 1
    return pages, files


if __name__ == "__main__":
    key, out = sys.argv[1], Path(sys.argv[2])
    if key not in json.loads((ROOT / "courses.json").read_text(encoding="utf-8")):
        sys.exit(f"Unknown course: {key}")
    if out.exists():
        sys.exit(f"Use a new folder: {out}")
    print("%d pages forward, %d files stay" % forwards(key, ROOT / ".build" / key / "reader", out))
