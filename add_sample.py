#!/usr/bin/env python3
"""Add one pi run to samples/ and data/samples.json, then run build.py.

add_sample.py <run dir> <model page slug> [name for samples/<name>]

The run dir holds codenames/ (what the model wrote), session/*.jsonl (pi's session),
transcript.html (pi --export) and run.json (wall time, pi version). Files are copied unedited.
"""
import json
import pathlib
import shutil
import sys

ROOT = pathlib.Path(__file__).parent
run, slug = pathlib.Path(sys.argv[1]), sys.argv[2]
name = sys.argv[3] if len(sys.argv) > 3 else slug
dest = ROOT / "samples" / name
if dest.exists():
    sys.exit(f"{dest} exists")
(session,) = (run / "session").glob("*.jsonl")
meta = json.loads((run / "run.json").read_text())

tot = dict(input=0, cacheRead=0, output=0)
turns = 0
for line in session.read_text().splitlines():
    msg = json.loads(line).get("message", {})
    if msg.get("role") == "assistant":
        turns += 1
        for k in tot:
            tot[k] += (msg.get("usage") or {}).get(k) or 0

dest.mkdir(parents=True)
shutil.copy(session, dest / "transcript.jsonl")
shutil.copy(run / "transcript.html", dest / "transcript.html")
site = run / "codenames"
entry = None
if any(site.iterdir()):
    shutil.copytree(site, dest / "site", ignore=shutil.ignore_patterns("node_modules", ".git"))
    pages = sorted((dest / "site").rglob("index.html"), key=lambda p: len(p.parts)) or sorted((dest / "site").rglob("*.html"))
    entry = str(pages[0].relative_to(dest / "site")) if pages else None

path = ROOT / "data" / "samples.json"
rows = json.loads(path.read_text()) if path.exists() else []
rows.append({"model": slug, "dir": name, "entry": entry, "wall_s": round(float(meta["wall_s"]), 1),
             "started": meta["started"], "pi": meta["pi"], "rc": meta["rc"], "output": tot["output"], "input": tot["input"],
             "cached": tot["cacheRead"], "turns": turns})
path.write_text(json.dumps(rows, indent=1) + "\n")
print(rows[-1])
