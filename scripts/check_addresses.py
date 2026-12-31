"""Every address and anchor that was ever published must still open.

  python scripts/check_addresses.py SITE            check a finished site
  python scripts/check_addresses.py SITE --record   add its new addresses to the inventory

The inventory only grows. Take an entry out by hand, and only when the owner retires that address.
"""

import json, re, sys
from pathlib import Path

INVENTORY = Path(__file__).resolve().parent.parent / "docs/migration/route-inventory.json"
# Rebuilt under a new name whenever its content changes. No reader links to it.
HASHED = re.compile(r"^(_astro/|textbook-|design-release/|.*\bstyles-[0-9a-f]{12}\.css$|python/site_libs/)")
# Quarto numbers code cells at random in every build.
CELL = re.compile(r"^(cb\d.*|[0-9a-f]{8}(-\d+)?)$")


def addresses(site):
    pages, files = {}, []
    for file in sorted(site.rglob("*")):
        name = file.relative_to(site).as_posix()
        if not file.is_file() or HASHED.match(name):
            continue
        if name.endswith(".html"):
            text = re.sub(r"<(script|style)\b.*?</\1>", "", file.read_text(encoding="utf-8"), flags=re.S)
            # The template's own controls are the same on every page. Anchors belong to the text.
            text = text[text.index("<main"):] if "<main" in text else text
            pages[name] = sorted({a for a in re.findall(r'\s(?:id|name)="([^"]+)"', text) if not CELL.match(a)})
        else:
            files.append(name)
    return {"pages": pages, "files": files}


if __name__ == "__main__":
    site = Path(sys.argv[1])
    now = addresses(site)
    known = json.loads(INVENTORY.read_text(encoding="utf-8")) if INVENTORY.is_file() else {"pages": {}, "files": []}
    lost = [f"/{f}" for f in known["files"] if f not in set(now["files"])]
    for page, anchors in known["pages"].items():
        if page not in now["pages"]:
            lost.append(f"/{page}")
        else:
            lost += [f"/{page}#{a}" for a in anchors if a not in set(now["pages"][page])]
    if lost:
        sys.exit(f"{len(lost)} published addresses no longer open:\n" + "\n".join(lost[:60]))
    if "--record" in sys.argv:
        for page, anchors in now["pages"].items():
            known["pages"][page] = sorted(set(anchors) | set(known["pages"].get(page, [])))
        known = {"pages": dict(sorted(known["pages"].items())), "files": sorted(set(known["files"]) | set(now["files"]))}
        rows = ",\n".join(f"  {json.dumps(p)}: {json.dumps(a, ensure_ascii=False)}" for p, a in known["pages"].items())
        listed = ",\n".join(f"  {json.dumps(f, ensure_ascii=False)}" for f in known["files"])
        INVENTORY.parent.mkdir(parents=True, exist_ok=True)
        INVENTORY.write_text(f'{{\n "pages": {{\n{rows}\n }},\n "files": [\n{listed}\n ]\n}}\n', encoding="utf-8")
    print(f"{len(known['pages'])} pages, {sum(map(len, known['pages'].values()))} anchors and {len(known['files'])} files still open")
