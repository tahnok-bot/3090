#!/usr/bin/env python3
"""Add a Claude Code subagent run to samples/ and data/samples.json, then run build.py.

add_reference.py <Claude Code session .jsonl> <site dir> <name for samples/<name>>

Keeps the task, the model's messages, tool calls and tool results. Drops everything Claude Code
added itself (system prompt, project context, bookkeeping) and shortens the home directory to ~.
"""
import datetime
import html
import json
import pathlib
import re
import shutil
import sys

ROOT = pathlib.Path(__file__).parent
src, site, name = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]), sys.argv[3]
dest = ROOT / "samples" / name
if dest.exists():
    sys.exit(f"{dest} exists")

text = src.read_text().replace(str(pathlib.Path.home()), "~")
kept, usage, times = [], {}, []
for line in text.splitlines():
    o = json.loads(line)
    if o["type"] not in ("user", "assistant") or o.get("isMeta"):
        continue
    m, blocks = o["message"], []
    content = m["content"] if isinstance(m["content"], list) else [{"type": "text", "text": m["content"]}]
    for b in content:
        if b["type"] == "thinking":
            blocks.append({"type": "thinking", "thinking": b["thinking"]})
        elif b["type"] == "text":
            # T3 Code puts a line about the sending thread above a delegated task
            blocks.append({"type": "text", "text": re.sub(r"^\[T3 Code: [^\n]*\]\n+", "", b["text"])})
        elif b["type"] == "tool_use":
            blocks.append({"type": "tool_use", "name": b["name"], "input": b["input"]})
        elif b["type"] == "tool_result":
            blocks.append({"type": "tool_result", "content": b["content"]})
    row = {"timestamp": o["timestamp"], "role": m["role"], "content": blocks}
    if m["role"] == "assistant":
        row["model"] = m["model"]
        u = m["usage"]
        usage[m["id"]] = u  # one message spans several lines, each repeating its usage
        row["usage"] = {k: u.get(k, 0) for k in ("input_tokens", "cache_creation_input_tokens", "cache_read_input_tokens", "output_tokens")}
    kept.append(row)
    times.append(datetime.datetime.fromisoformat(o["timestamp"]))

out = []
for r in kept:
    for b in r["content"]:
        if b["type"] == "tool_use":
            label, body = f'Tool call: {b["name"]}', "\n\n".join(f"{k}:\n{v}" for k, v in b["input"].items())
        elif b["type"] == "tool_result":
            c = b["content"]
            label, body = "Tool result", c if isinstance(c, str) else json.dumps(c, indent=1)
        elif b["type"] == "thinking":
            label, body = "Thinking", b["thinking"] or "(not included by the API)"
        else:
            label, body = ("Task" if r["role"] == "user" else "Reply"), b["text"]
        out.append(f'<h2>{html.escape(label)}</h2>\n<pre>{html.escape(body)}</pre>')
page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Transcript: {html.escape(name)}</title>
<style>:root{{color-scheme:light dark}}body{{max-width:60rem;margin:2rem auto;padding:0 1rem;font:16px/1.5 system-ui,sans-serif}}
h2{{font-size:1rem;margin:1.5rem 0 .3rem}}pre{{white-space:pre-wrap;overflow-wrap:anywhere;border:1px solid #8886;padding:.8rem;font-size:.85rem}}</style>
</head><body><h1>{html.escape(name)}</h1>
<p>Claude Code's own setup messages are left out.</p>
{chr(10).join(out)}
</body></html>
"""
dest.mkdir(parents=True)
(dest / "transcript.jsonl").write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in kept))
(dest / "transcript.html").write_text(page)
shutil.copytree(site, dest / "site")

us = usage.values()
path = ROOT / "data" / "samples.json"
rows = json.loads(path.read_text()) if path.exists() else []
rows.append({"model": name, "dir": name, "entry": "index.html", "wall_s": round((times[-1] - times[0]).total_seconds(), 1),
             "started": times[0].strftime("%Y-%m-%dT%H:%M:%SZ"), "harness": "Claude Code",
             "output": sum(u["output_tokens"] for u in us),
             "input": sum(u["input_tokens"] + u.get("cache_creation_input_tokens", 0) for u in us),
             "cached": sum(u.get("cache_read_input_tokens", 0) for u in us), "turns": len(usage)})
path.write_text(json.dumps(rows, indent=1) + "\n")
print(rows[-1])
