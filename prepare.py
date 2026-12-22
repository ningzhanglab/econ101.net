"""Build only the reviewed public repositories, in isolated environments."""

import json, re, subprocess, sys
from pathlib import Path
from shutil import copytree


def run(*args, cwd=None):
    subprocess.run(args, cwd=cwd, check=True)


def catalog(source, dest):
    file = source / "econ101.catalog.json"
    if file.is_file():
        (dest / file.name).write_bytes(file.read_bytes())


for key, item in json.loads(Path("courses.json").read_text()).items():
    repo, sha = item["repo"], item["sha"]
    if key not in ("ai", "markdown", "latex", "python", "github") or not re.fullmatch(
        "[0-9a-f]{40}", sha
    ):
        raise ValueError(key)
    source = Path(".sources", key, sha).resolve()
    dest = Path(".courses", key)
    if dest.exists():
        sys.exit(f"{dest} exists. Start from a clean staging directory.")
    source.mkdir(parents=True, exist_ok=True)
    run("git", "init", "-q", cwd=source)
    run(
        "git",
        "fetch",
        "--depth=1",
        f"https://github.com/ningzhanglab/{repo}.git",
        sha,
        cwd=source,
    )
    run("git", "checkout", "--detach", sha, cwd=source)
    if key == "ai":
        copytree(source / "site", dest)
        catalog(source, dest)
        continue
    if key == "github":
        copytree(source / "assets", dest / "assets")
        for name in [
            "index.html",
            "help.html",
            "course.html",
            "workflows.html",
            "LICENSE",
        ]:
            (dest / name).write_bytes((source / name).read_bytes())
        # Pages a newer course may add. Older pins simply do not have them.
        for name in ["learn.html", "topics.html", "examples.html"]:
            if (source / name).is_file():
                (dest / name).write_bytes((source / name).read_bytes())
        for folder in ["lessons", "examples"]:
            for f in (source / folder).rglob("*"):
                if f.is_file() and (folder == "examples" or f.suffix == ".html"):
                    target = dest / f.relative_to(source)
                    target.parent.mkdir(parents=True, exist_ok=True)
                    target.write_bytes(f.read_bytes())
        catalog(source, dest)
        continue
    env = source.parent / "venv"
    run(sys.executable, "-m", "venv", env)
    python = env / "bin/python"
    root = source / "website" if key == "markdown" else source
    run(python, "-m", "pip", "install", "-r", root / "requirements.txt", cwd=source)
    if key == "python":
        import os

        os.environ.update(
            PATH=str(env / "bin") + ":" + os.environ["PATH"], QUARTO_PYTHON=str(python)
        )
        run(python, "scripts/build.py", cwd=source)
    else:
        run(
            python,
            "website/prepare.py" if key == "markdown" else "scripts/prepare_site.py",
            cwd=source,
        )
        run(
            python,
            "-m",
            "mkdocs",
            "build",
            "--strict",
            "-f",
            root / "mkdocs.yml",
            cwd=source,
        )
    copytree(root / ("site" if key == "latex" else "_site"), dest)
    catalog(source, dest)
    if (source / "LICENSE").exists():
        (dest / "LICENSE").write_bytes((source / "LICENSE").read_bytes())
