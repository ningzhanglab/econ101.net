"""Compare two finished copies of the site, file by file and part by part.

  python scripts/compare_sites.py OLD NEW [--report report.json]

Exit code 1 means that something a reader can see, open or link to is different.
"""

import argparse, gzip, hashlib, json, re, sys, zipfile
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path

# Quarto gives code cells a random ID and builds in a random temporary folder.
RANDOM = [(re.compile(r"""(?<=["#])[0-9a-f]{8}(-\d+)?(?=")|(?<=id=\\")[0-9a-f]{8}(?=\\")"""), "ID"),
          (re.compile(r"(/private)?(/var/folders/\w+/\w+/T|/tmp)/(python-course-build-|tmp)\w+"), "TEMP")]
VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "wbr"}


class Page(HTMLParser):
    """The parts of a page that must survive: title, headings, anchors, links, code, formulas, text."""

    def __init__(self, text):
        super().__init__()
        self.parts = {k: [] for k in ("title", "headings", "anchors", "links", "media", "code", "math", "controls", "text")}
        self.open = []
        self.feed(text)
        for name in ("title", "headings", "code", "math"):
            self.parts[name] = [re.sub(r"\s+", " ", t).strip() for t in self.parts[name]]
        self.parts["text"] = [re.sub(r"\s+", " ", " ".join(self.parts["text"])).strip()]

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"):
            self.parts["anchors"].append(a["id"])
        if a.get("href"):
            self.parts["links"].append(a["href"])
        if a.get("src"):
            self.parts["media"].append(a["src"])
        if tag in ("input", "select", "textarea", "button"):
            self.parts["controls"].append(f"{tag} {a.get('type') or ''} {a.get('name') or ''} {a.get('value') or ''}")
        if tag in VOID:
            return
        kind = {"title": "title", "pre": "code", "code": "code", "math": "math"}.get(tag)
        kind = kind or ("headings" if re.fullmatch("h[1-6]", tag) else None)
        kind = kind or ("math" if re.search(r"\b(math|arithmatex|katex)\b", a.get("class") or "") else None)
        if kind:
            self.parts[kind].append(tag + ": " if kind == "headings" else "")
        self.open.append((tag, kind, len(self.parts[kind]) - 1 if kind else 0))

    def handle_endtag(self, tag):
        for i in range(len(self.open) - 1, -1, -1):
            if self.open[i][0] == tag:
                del self.open[i:]
                break

    def handle_data(self, data):
        if any(tag in ("script", "style") for tag, *_ in self.open):
            return
        for _, kind, i in self.open:
            if kind:
                self.parts[kind][i] += data
        self.parts["text"].append(data)


def steady(text):
    for pattern, name in RANDOM:
        text = pattern.sub(name, text)
    return text


def content(file):
    """Bytes that matter. A zip is judged by its members, not by when it was packed."""
    if file.suffix == ".zip":
        with zipfile.ZipFile(file) as z:
            return json.dumps(sorted((n, hashlib.sha256(z.read(n)).hexdigest()) for n in z.namelist())).encode()
    data = gzip.decompress(file.read_bytes()) if file.suffix == ".gz" else file.read_bytes()
    if file.name in ("search.json", "search-index.json", "sitemap.xml", "sitemap.xml.gz"):
        return re.sub(r"<lastmod>.*?</lastmod>", "", steady(data.decode())).encode()
    return data


def compare(old, new):
    files = [{f.relative_to(root).as_posix(): f for f in root.rglob("*") if f.is_file()} for root in (old, new)]
    names = [{n for n in found if not n.startswith("design-release/")} for found in files]
    report = {"files": [len(n) for n in names], "pages": [sum(x.endswith(".html") for x in n) for n in names],
              "missing": sorted(names[0] - names[1]), "added": sorted(names[1] - names[0]),
              "same": 0, "changed_files": [], "changed_pages": {}}
    totals = [Counter(), Counter()]
    for name in sorted(names[0] & names[1]):
        a, b = files[0][name], files[1][name]
        if name.endswith(".html"):
            one, two = (Page(steady(f.read_text(encoding="utf-8"))).parts for f in (a, b))
            for total, parts in zip(totals, (one, two)):
                total.update({k: len(v) for k, v in parts.items() if k != "text"})
            different = {}
            for part in one:
                if one[part] != two[part]:
                    gone, extra = Counter(one[part]) - Counter(two[part]), Counter(two[part]) - Counter(one[part])
                    different[part] = {"old": [x[:300] for x in gone][:5], "new": [x[:300] for x in extra][:5]}
            if different:
                report["changed_pages"][name] = different
                continue
            if steady(a.read_text(encoding="utf-8")) != steady(b.read_text(encoding="utf-8")):
                report["changed_pages"][name] = {"markup": {}}
                continue
            report["same"] += 1
        elif content(a) == content(b):
            report["same"] += 1
        else:
            report["changed_files"].append(name)
    report["totals"] = [dict(t) for t in totals]
    return report


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("old", type=Path)
    parser.add_argument("new", type=Path)
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    result = compare(args.old, args.new)
    if args.report:
        args.report.write_text(json.dumps(result, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    print(json.dumps({k: v if isinstance(v, (int, list)) and len(str(v)) < 2000 else len(v) for k, v in result.items() if k != "changed_pages"}, indent=1))
    for page, parts in list(result["changed_pages"].items())[:25]:
        print(page, json.dumps(parts, ensure_ascii=False)[:400])
    print(len(result["changed_pages"]), "pages differ")
    sys.exit(bool(result["missing"] or result["added"] or result["changed_files"] or result["changed_pages"]))
