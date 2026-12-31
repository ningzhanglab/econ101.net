"""Build every course in courses/, each in its own environment. courses.json says how.

A build works on a copy in .build/<course>/src and never changes the sources. The result
goes to .courses/<course>. It is reused only while nothing that goes into it has changed.
"""

import argparse, hashlib, json, os, platform, shlex, shutil, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
WORK = ROOT / ".build"
STAGE = ROOT / ".courses"
COURSES = json.loads((ROOT / "courses.json").read_text(encoding="utf-8"))


def sources(key):
    """The course's files that belong to the repository, new ones included, ignored ones not."""
    names = subprocess.check_output(
        ["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", f"courses/{key}"], cwd=ROOT
    ).decode().split("\0")
    return sorted({ROOT / n for n in names if n and (ROOT / n).is_file()})


def version(tool):
    return subprocess.check_output([tool, "--version"], text=True).strip()


def fingerprint(key):
    """Changes with every source file, build rule and tool that the result depends on."""
    course = COURSES[key]
    rule = {k: v for k, v in course.items() if "checks" not in k}
    total = hashlib.sha256(json.dumps([rule, platform.python_version(), sys.platform]).encode())
    if key == "python":
        total.update(version("quarto").encode())
    if any(c.startswith("node ") for c in course["build"]):
        total.update(version("node").encode())
    for file in [Path(__file__), ROOT / "scripts/course_data/sitecustomize.py", *sources(key)]:
        total.update(f"{file.relative_to(ROOT).as_posix()}\0".encode() + hashlib.sha256(file.read_bytes()).digest())
    return total.hexdigest()


def environment(key, log=None):
    """Variables for the course's own commands. Its packages live in a separate venv."""
    course = COURSES[key]
    env = {**os.environ, "PYTHONDONTWRITEBYTECODE": "1"}
    if "requirements" in course:
        wanted = ROOT / "courses" / key / course["requirements"]
        name = hashlib.sha256(wanted.read_bytes() + platform.python_version().encode()).hexdigest()[:12]
        venv = WORK / key / f"venv-{name}"
        if not (venv / "ready").is_file():
            shutil.rmtree(venv, ignore_errors=True)
            subprocess.run([sys.executable, "-m", "venv", venv], check=True, stdout=log, stderr=log)
            subprocess.run([venv / "bin/python", "-m", "pip", "install", "-r", wanted], check=True, stdout=log, stderr=log)
            (venv / "ready").touch()
        env["PATH"] = f"{venv / 'bin'}{os.pathsep}{env['PATH']}"
        env["QUARTO_PYTHON"] = str(venv / "bin/python")
    if "data" in course:
        env["PYTHONPATH"] = str(ROOT / "scripts/course_data")
        env["ECON101_DATA_ADDRESS"] = course["data"]
        env["ECON101_DATA_FOLDER"] = str(WORK / key / "src")
    return env


def run(key, command, log=None, env=None):
    """Run one command from courses.json inside the course's working copy."""
    env = env or environment(key)
    words = shlex.split(command)
    words[0] = shutil.which(words[0], path=env["PATH"]) or words[0]
    subprocess.run(words, cwd=WORK / key / "src", env=env, check=True, stdout=log, stderr=log)


def published(key):
    """(file, address inside the course) for everything that the course puts online."""
    course, src = COURSES[key], WORK / key / "src"
    site = src / course["site"]
    files = {f for pattern in course.get("publish", ["**/*"]) for f in site.glob(pattern) if f.is_file()}
    found = {f.relative_to(site): f for f in files}
    for name in ("econ101.catalog.json", "LICENSE"):
        if (src / name).is_file():
            found[Path(name)] = src / name
    return found


def build(key, clean=False):
    """Return True when the course was built and False when the last result still holds."""
    folder, stage = WORK / key, STAGE / key
    mark = fingerprint(key)
    stamp = folder / "stamp"
    if not clean and stage.is_dir() and stamp.is_file() and stamp.read_text() == mark:
        return False
    stamp.unlink(missing_ok=True)
    if clean and folder.is_dir():
        shutil.rmtree(folder)
    src = folder / "src"
    shutil.rmtree(src, ignore_errors=True)
    for file in sources(key):
        target = src / file.relative_to(ROOT / "courses" / key)
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(file, target)
    with open(folder / "build.log", "w", encoding="utf-8") as log:
        env = environment(key, log)
        for command in COURSES[key]["build"]:
            run(key, command, log, env)
    shutil.rmtree(stage, ignore_errors=True)
    for address, file in published(key).items():
        target = stage / address
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(file, target)
    if not (stage / "index.html").is_file():
        raise RuntimeError(f"{key}: the build made no index.html")
    stamp.write_text(mark)
    return True


def prepare(keys=None, clean=False):
    """Build courses side by side. One failure is reported after the others have finished."""
    keys = list(keys or COURSES)

    def one(key):
        start = time.time()
        try:
            done = build(key, clean)
        except (OSError, RuntimeError, subprocess.CalledProcessError) as error:
            return key, str(error)
        print(f"{key}: " + (f"built in {time.time() - start:.0f} s" if done else "unchanged"), flush=True)
        return key, None

    with ThreadPoolExecutor(len(keys)) as pool:
        failed = [(key, error) for key, error in pool.map(one, keys) if error]
    for key, error in failed:
        log = WORK / key / "build.log"
        tail = log.read_text(encoding="utf-8", errors="replace")[-6000:] if log.is_file() else ""
        print(f"\n=== {key} failed: {error}\n{tail}\nFull log: {log}", file=sys.stderr)
    if failed:
        raise SystemExit(1)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--course", choices=COURSES, action="append", help="build only this course")
    parser.add_argument("--clean", action="store_true", help="start over, environments included")
    args = parser.parse_args()
    prepare(args.course, args.clean)
