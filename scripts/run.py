"""The commands behind npm run dev, build, check, test and preview.

  build    all courses, then the whole site in dist/
  check    quick source checks. With --course: build that course and run its own checks
  test     open the finished site in a browser. With --course: only that course, in the template
  preview  serve the finished site
  dev      build, serve and build again after each edit

Add --course NAME to work on one course. Its preview is in .build/NAME/reader.
"""

import argparse, functools, http.server, json, os, shutil, subprocess, sys, tempfile, threading, time, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
local = ROOT / ".venv/bin/python"
if local.is_file() and Path(sys.prefix) != ROOT / ".venv":
    os.execv(local, [str(local), *sys.argv])
if sys.version_info < (3, 10):
    sys.exit("Use Python 3.12. See CONTRIBUTING.md for the setup.")
sys.path.insert(0, str(ROOT))
os.chdir(ROOT)

import prepare
from lesson.catalog import load
from lesson.package_design import package


def call(*command, **options):
    print("$", *command, flush=True)
    subprocess.run(command, check=True, **options)


def git(*args):
    return subprocess.check_output(["git", *args], text=True).strip()


def site(clean=False):
    """Everything that econ101.net serves, in dist/."""
    prepare.prepare(clean=clean)
    call(sys.executable, "case/generate.py", "--check")
    call("node_modules/.bin/astro", "build")
    call(sys.executable, "assemble.py")
    package(Path("dist/design-release"))
    # One commit names the whole site. The tree names say which courses changed between two of them.
    versions = {"commit": git("rev-parse", "HEAD"), "modified": bool(git("status", "--porcelain")),
                "courses": {key: git("rev-parse", f"HEAD:courses/{key}") for key in prepare.COURSES}}
    Path("dist/course-versions.json").write_text(json.dumps(versions, indent=2) + "\n")


def reader(key):
    """One course alone in the approved template, made with the package that standalone sites download."""
    prepare.prepare([key])
    out = ROOT / ".build" / key / "reader"
    shutil.rmtree(out, ignore_errors=True)
    with tempfile.TemporaryDirectory() as folder:
        work = Path(folder)
        package(work / "release")
        with zipfile.ZipFile(next((work / "release").glob("*.zip"))) as kit:
            kit.extractall(work)
        (work / "node_modules").symlink_to(ROOT / "node_modules")
        call(sys.executable, "lesson/standalone.py", key, prepare.STAGE / key, work / "out", cwd=work)
        shutil.copytree(work / "out", out)
    return out


def check(key=None):
    for name in [key] if key else prepare.COURSES:
        load(name, ROOT / "courses" / name)
        print(name, "catalog: IDs, addresses, prerequisites and chapters are valid")
    if not key:
        call(sys.executable, "case/generate.py", "--check")
        call(sys.executable, "-m", "unittest", "discover", "-s", "tests")
        return
    prepare.prepare([key])
    course, src = prepare.COURSES[key], ROOT / ".build" / key / "src"
    # Some generated pages are committed, so that they can be read on GitHub. They must match their source.
    home = ROOT / "courses" / key
    old = [f.relative_to(home).as_posix() for f in prepare.sources(key)
           if not (src / f.relative_to(home)).is_file() or (src / f.relative_to(home)).read_bytes() != f.read_bytes()]
    # Include new outputs too. Comparing only known inputs misses newly generated lessons.
    tracked_outputs = {"ai": ("site/**/*",), "github": ("lessons/*.html",), "python": ("notebooks/*.ipynb",)}
    for pattern in tracked_outputs.get(key, ()):
        old.extend(f.relative_to(src).as_posix() for f in sorted(src.glob(pattern))
                   if f.is_file() and not (home / f.relative_to(src)).is_file())
    if old:
        sys.exit(f"Generated files are out of date in courses/{key}. Run there: {'; '.join(course['build'])}\n" + "\n".join(old[:20]))
    env = prepare.environment(key)
    for command in course["checks"]:
        print("$", command, flush=True)
        prepare.run(key, command, env=env)
    if "browser_checks" in course:
        prepare.run(key, f"python -m pip install -q -r '{ROOT / 'requirements.txt'}'", env=env)
        for command in course["browser_checks"]:
            print("$", command, flush=True)
            prepare.run(key, command, env=env)
    for command in course.get("tex_checks", []):
        if shutil.which("latexmk"):
            print("$", command, flush=True)
            prepare.run(key, command, env=env)
        else:
            print("NOT RUN, needs latexmk from TeX Live:", command)


def test(key=None):
    if key:
        call(sys.executable, "tests/check_reader.py", key, reader(key))
        return
    if not Path("dist/index.html").is_file():
        sys.exit("Run npm run build first.")
    call(sys.executable, "scripts/check_addresses.py", "dist")
    call(sys.executable, "smoke.py")
    call(sys.executable, "design-system/tests/check.py")


def serve(folder, port):
    handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(folder))
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), handler)
    print(f"Open http://127.0.0.1:{port}/ and stop with Ctrl+C.", flush=True)
    return server


def edits():
    """Modification times of every repository file."""
    names = git("ls-files", "--cached", "--others", "--exclude-standard", "-z").split("\0")
    return {n: os.stat(n).st_mtime_ns for n in names if n and os.path.isfile(n)}


def dev(key, port):
    make = functools.partial(reader, key) if key else site
    make()
    threading.Thread(target=serve(ROOT / ".build" / key / "reader" if key else ROOT / "dist", port).serve_forever, daemon=True).start()
    before = edits()
    while True:
        time.sleep(1)
        now = edits()
        if now != before:
            before = now
            try:
                make()
                print("Ready. Reload the page.", flush=True)
            except (SystemExit, subprocess.CalledProcessError) as error:
                print("Not updated:", error, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("command", choices=["build", "check", "test", "preview", "dev"])
    parser.add_argument("--course", choices=prepare.COURSES)
    parser.add_argument("--clean", action="store_true", help="build every course from nothing")
    parser.add_argument("--port", type=int, default=4321)
    args = parser.parse_args()
    if args.command == "build":
        if args.course:
            prepare.prepare([args.course], args.clean)
            print("Built", reader(args.course))
        else:
            site(args.clean)
    elif args.command == "check":
        check(args.course)
    elif args.command == "test":
        test(args.course)
    elif args.command == "dev":
        dev(args.course, args.port)
    else:
        folder = ROOT / ".build" / args.course / "reader" if args.course else ROOT / "dist"
        if not (folder / "index.html").is_file():
            sys.exit("Build it first.")
        serve(folder, args.port).serve_forever()


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        pass
    except subprocess.CalledProcessError as error:
        sys.exit(f"Failed: {error}")
