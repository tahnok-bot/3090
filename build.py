#!/usr/bin/env python3
"""Build index.html and models/*.html from MODELS below and data/*.jsonl.

Run: python3 build.py   (no dependencies)

Each MODELS entry is one llama.cpp preset. Entries with the same "page"
share a model page (e.g. a second preset of the same model).
"""
import collections
import datetime
import html
import json
import pathlib

ROOT = pathlib.Path(__file__).parent
UPDATED = "2026-12-25"

SYSTEM = [
    ("GPU", "NVIDIA GeForce RTX 3090, 24 GiB, 350 W limit"),
    ("CPU", "AMD Ryzen 5 7600X, 6 cores / 12 threads"),
    ("RAM", "32 GB DDR5-4800 (2 × 16 GB)"),
    ("Board", "MSI PRO B650-S WIFI"),
    ("Model storage", "1 TB NVMe SSD"),
    ("OS", "Debian 13 (trixie), Linux 6.12"),
    ("Driver", "NVIDIA 550.163.01, CUDA 12.4"),
]

LLAMA = {
    "tag": "b13656-mix-68a3149",
    "upstream": "b13656",
    "since": "2026-12-24",
}

# Opening text on the home page (Wesley's words, unedited).
INTRO = """    <p>This site is intended to serve as a log / reference of my personal experiments running llms locally. A year ago, it was so hard to dig through the models and settings and answer the question:</p>
    <p class="question"><strong>What's the best model for coding that I can run on my RTX 3090?</strong></p>
    <p>I'm also trying to build out a gameboy game exclusively with local models. You can see it here: <a href="https://github.com/tahnok-bot/morseboy1">https://github.com/tahnok-bot/morseboy1</a></p>"""

# Current best picks, shown first on the home page (MODELS names).
PICKS = ["Qwen4-35B-A3B", "Muse Glimmer 1.5 30B"]

# Settings shared by every preset ([*] in the presets file).
GLOBAL_SETTINGS = [("jinja", "true"), ("cache-ram", "8192")]

# Short reasons for the settings table. A preset's own "why" overrides these.
WHY = {
    "n-gpu-layers": "All layers on GPU",
    "n-gpu-layers-draft": "Drafter on GPU",
    "cache-type-k": "Half-size KV cache",
    "cache-type-v": "Half-size KV cache",
    "cache-ram": "Prompt cache in RAM, MiB",
    "parallel": "One user",
    "repeat-penalty": "Off",
    "jinja": "Model's own chat template",
}

QWEN_SAMPLING = {k: "Qwen's recommendation" for k in ("temp", "top-p", "top-k", "min-p")}
CARD_SAMPLING = {k: "Model card" for k in ("temp", "top-p", "top-k", "min-p")}
MTP_SPEC = [("spec-type", "draft-mtp"), ("spec-draft-n-min", "0"), ("spec-draft-n-max", "3"),
            ("spec-draft-p-min", "0.0")]
QWEN_SAMPLE = [("temp", "1.0"), ("top-p", "0.95"), ("top-k", "20"), ("min-p", "0.0"),
               ("presence-penalty", "0.0"), ("repeat-penalty", "1.0")]
BATCH = [("batch-size", "4096"), ("ubatch-size", "1024")]
KV_Q8 = [("cache-type-k", "q8_0"), ("cache-type-v", "q8_0")]

ENGRAM = ("Shard 2: Engram n-gram table", "11.52 GB", "CPU (mmap)",
          "419b93856e79a6f2338160d98d3b6b75042c57786af92c3010405b7b808dc4b4")
QWEN4_MMPROJ = "3805de49141d2695d7d399ec67766b9f9d9b5f7b00050c1f3e78b3793be77ac6"

MODELS = [
    {
        "page": "qwen4-35b-a3b",
        "name": "Qwen4-35B-A3B",
        "base": "Qwen/Qwen4-35B-A3B",
        "gguf": "unsloth/Qwen4-35B-A3B-GGUF",
        "quant": "UD-IQ4_XS",
        "files": [
            ("Shard 1: weights + MTP head", "20.52 GB", "GPU", "9ac1d6d207656af457571f7acd06896f0af1a71c40cd14ea1c99d2c1d2bd1832"),
            ENGRAM,
            ("mmproj-F16.gguf", "0.90 GB", "CPU", QWEN4_MMPROJ),
        ],
        "speed": "qwen4-68a3149-20261224.jsonl",
        "measured": ("2026-12-24", "b13656-mix-68a3149"),
        "draft": "MTP",
        "vram": "22.2–22.7 GB",
        "resources": [
            ("VRAM, llama-server", "22.2–22.7 GB", "24 GiB"),
            ("VRAM, whole GPU (peak)", "23.0 GB", "24 GiB"),
            ("RAM, Engram table", "11.5 GB", "32 GB"),
        ],
        "settings": [("n-gpu-layers", "99"), ("override-tensor", "per_layer_token_embd=CPU"),
                     ("no-mmproj-offload", "true"), ("ctx-size", "98304"), ("flash-attn", "on"),
                     *KV_Q8, ("parallel", "1"), *BATCH, *MTP_SPEC, *QWEN_SAMPLE],
        "why": {"override-tensor": "Engram table in RAM", "no-mmproj-offload": "Vision on CPU, saves VRAM",
                "ctx-size": "Largest that fits", "spec-type": "Use the MTP head",
                "spec-draft-n-max": "Fastest in testing", **QWEN_SAMPLING},
    },
    {
        "page": "qwen4-35b-a3b",
        "anchor": "262k-vision",
        "name": "Qwen4-35B-A3B 262k + vision",
        "base": "Qwen/Qwen4-35B-A3B",
        "gguf": "ISTA-DASLab/Qwen4-35B-A3B-GSQ-RCO-GGUF",
        "quant": "GSQ-RCO IQ3_XXS",
        "files": [
            ("Shard 1: weights + MTP head", "15.54 GB", "GPU", "6c9edd5ee7913f23bb57160408b0f9c7acf9d92354b84dcaba7bdbc0a0e5b033"),
            ENGRAM,
            ("mmproj-F16.gguf", "0.90 GB", "GPU", QWEN4_MMPROJ),
        ],
        "speed": "qwen4-gsq-iq3xxs.jsonl",
        "measured": ("2026-12-14", "b13171-mix-fb9792b"),
        "draft": "MTP",
        "vram": "21.8 GB",
        "resources": [
            ("VRAM, whole GPU", "21.8 GB", "24 GiB"),
            ("RAM, Engram table", "11.5 GB", "32 GB"),
        ],
        "settings": [("n-gpu-layers", "99"), ("override-tensor", "per_layer_token_embd=CPU"),
                     ("ctx-size", "262144"), ("flash-attn", "on"), *KV_Q8, ("parallel", "1"),
                     *BATCH, *MTP_SPEC, *QWEN_SAMPLE],
        "why": {"override-tensor": "Engram table in RAM", "spec-type": "Use the MTP head", **QWEN_SAMPLING},
    },
    {
        "page": "nemotron-cascade-3-30b",
        "name": "Nemotron Cascade 3 30B",
        "base": "nvidia/Nemotron-Labs-Cascade-3-30B-A3B",
        "gguf": "Xylolabs/Nemotron-Labs-Cascade-3-30B-A3B-GGUF",
        "quant": "Q4_1",
        "files": [
            ("Nemotron-Labs-Cascade-3-30B-A3B-Q4_1.gguf", "19.90 GB", "GPU", "e35cc7bddac9a4fd500baa1735b0973662da8593c02f9611c8635b2a52294733"),
        ],
        "speed": "nc3-262k.jsonl",
        "measured": ("2026-12-24", "b13656-mix-68a3149"),
        "draft": "—",
        "vram": "21.4 GiB",
        "resources": [("VRAM, whole GPU", "21.4 GiB", "24 GiB")],
        "settings": [("n-gpu-layers", "99"), ("ctx-size", "262144"), ("flash-attn", "on"), *KV_Q8,
                     ("parallel", "1"), *BATCH, ("temp", "1.0"), ("top-p", "0.95"), ("top-k", "0"),
                     ("min-p", "0.0")],
        "why": {k: "Model card" for k in ("temp", "top-p", "top-k")},
    },
    {
        "page": "muse-glimmer-1.5-30b",
        "name": "Muse Glimmer 1.5 30B",
        "base": "meta-models/Muse-Glimmer-1.5-30B",
        "gguf": "meta-models/Muse-Glimmer-1.5-30B-GGUF",
        "quant": "INT4-Q4_K (QAT)",
        "files": [
            ("Muse-Glimmer-1.5-30B-INT4-Q4_K.gguf", "15.69 GB", "GPU", "ded20b3bb3e98b9872a53e6e4c59b4b2e4c77d793c9559ac5c534d415addeb91"),
            ("dflash-…-INT4-Q4_K.gguf (drafter)", "1.88 GB", "GPU", "f60ab6dee1087d830cea161e8b9aa0190fe4e1dd857a78caa892aa2664f461d2"),
            ("mmproj-…-INT4.gguf", "1.66 GB", "GPU", "7b7ccaf0d05732d42c6c41add16616086cffdf426c7c55b9460db82429da2827"),
        ],
        "speed": "glimmer-vis-20261224.jsonl",
        "measured": ("2026-12-24", "b13656-mix-68a3149"),
        "draft": "DFlash-2",
        "vram": "22.7 GB",
        "resources": [("VRAM, whole GPU", "22.7 GB", "24 GiB")],
        "settings": [("n-gpu-layers", "99"), ("n-gpu-layers-draft", "99"), ("ctx-size", "131072"),
                     ("flash-attn", "on"), ("parallel", "1"), *BATCH,
                     ("spec-type", "draft-dflash2"), ("spec-draft-n-max", "7"),
                     ("temp", "1.0"), ("top-p", "0.95"), ("top-k", "64"), ("min-p", "0.0"),
                     ("reasoning-effort", "high")],
        "why": {"spec-type": "Use the DFlash-2 drafter", "reasoning-effort": "Best in testing", **CARD_SAMPLING},
    },
    {
        "page": "qwen3.8-27b",
        "name": "Qwen3.8-27B",
        "base": "Qwen/Qwen3.8-27B",
        "gguf": "unsloth/Qwen3.8-27B-GGUF",
        "quant": "UD-IQ4_XS",
        "files": [
            ("Qwen3.8-27B-UD-IQ4_XS.gguf", "14.35 GB", "GPU", "4b194b34ecec99fdfb74caef84445ccd01c987de87d96ae8ca50dc434b4b0a38"),
            ("mmproj-F16.gguf", "0.93 GB", "GPU", "cbb841a9ee0636b2ec172f5bb8df2ea8dfeb01e90fe7c6126581d662a0b4e43e"),
        ],
        "speed": "pi-Q38-IQ4XS.jsonl",
        "measured": ("2026-11-30", "b12651-mix-c7059d6"),
        "draft": "MTP",
        "vram": "~20.8 GiB",
        "resources": [("VRAM, llama-server", "~20.8 GiB", "24 GiB")],
        "settings": [("n-gpu-layers", "99"), ("ctx-size", "98304"), ("flash-attn", "on"), *KV_Q8,
                     ("parallel", "1"), ("image-min-tokens", "1024"), *BATCH,
                     ("spec-type", "draft-mtp"), ("spec-draft-n-max", "3"), *QWEN_SAMPLE],
        "why": {"spec-type": "Use the MTP head", **QWEN_SAMPLING},
    },
    {
        "page": "mistral-5-nano",
        "name": "Mistral 5 Nano",
        "base": "mistralai/NemoChonk-Nano-95B-A7B-Preview",
        "gguf": "unsloth/NemoChonk-Nano-95B-A7B-Preview-GGUF",
        "quant": "UD-Q2_K_XL",
        "files": [
            ("NemoChonk-Nano-95B-A7B-Preview-UD-Q2_K_XL.gguf", "38.33 GB", "Experts in RAM, rest on GPU",
             "fd09188dc98e3e33729367362be9d7287440c0c5a727de7b8f621d54efbad329"),
        ],
        "speed": "nc-q2kxl-c18k-cs25.jsonl",
        "measured": ("2026-12-20", "mainline b13527"),
        "draft": "—",
        "vram": "23.8 GB",
        "resources": [
            ("VRAM, whole GPU", "23.8 GB", "24 GiB"),
            ("VRAM, expert cache", "18.0 GB", "24 GiB"),
            ("RAM, page cache (experts)", "~26 GB", "32 GB"),
        ],
        "settings": [("n-gpu-layers", "99"), ("n-cpu-moe", "99"), ("moe-cache-mib", "18000"),
                     ("moe-cache-cpu-share", "0.25"), ("ctx-size", "65536"), ("flash-attn", "on"),
                     ("parallel", "1"), ("temp", "1.0"), ("top-p", "1.0"), ("top-k", "0"),
                     ("min-p", "0.005"), ("repeat-penalty", "1.0"),
                     ("chat-template-kwargs", '{"reasoning_effort":"high"}')],
        "why": {"n-cpu-moe": "All experts in RAM", "moe-cache-mib": "GPU cache for hot experts",
                "moe-cache-cpu-share": "CPU computes 25% of cache misses; fastest in testing",
                "ctx-size": "Largest that fits", **CARD_SAMPLING},
    },
    {
        "page": "inkling-2-mini",
        "name": "Inkling 2 Mini",
        "base": "thinkingmachines/Inkling-2-Mini",
        "gguf": "unsloth/Inkling-2-Mini-GGUF",
        "quant": "UD-Q4_K_XL",
        "files": [
            ("Inkling-2-Mini-UD-Q4_K_XL.gguf", "17.63 GB", "GPU", "e64276656f072e9b2197a61723667cbdb71da66a716ffd966e572c21088f3cd3"),
            ("mmproj-F16.gguf", "0.64 GB", "GPU", "3bff75ffeb2d6e0371ba7bd42e30d26a7d98aea681fa44b03b5a20891cfa2c5f"),
        ],
        "speed": "ink-q4.jsonl",
        "measured": ("2026-11-23", "b12649-mix-c7059d6"),
        "draft": "—",
        "vram": "19.6 GB",
        "resources": [("VRAM, whole GPU", "19.6 GB", "24 GiB")],
        "settings": [("n-gpu-layers", "99"), ("ctx-size", "65536"), ("flash-attn", "on"), *KV_Q8,
                     ("parallel", "1"), *BATCH, ("temp", "1.0"), ("top-p", "1.0"), ("top-k", "0"),
                     ("min-p", "0.0"), ("repeat-penalty", "1.0")],
        "why": {**CARD_SAMPLING},
    },
    {
        "page": "bonsai-2.5-27b",
        "name": "Ternary Bonsai 2.5 27B",
        "base": "Qwen/Qwen3.8-27B",
        "base_label": "Based on",
        "gguf": "prism-ml/Ternary-Bonsai-2.5-27B-GGUF",
        "quant": "Q2_0 (ternary) + MTP",
        "files": [
            ("Ternary-Bonsai-2.5-27B-Q2_0-mtp.gguf", "7.91 GB", "GPU", "b0f83de8481c3200c529aef5fb495dbfedf2a4a3f017f7a3ea0a69c67be1d306"),
        ],
        "speed": "bonsai-262k.jsonl",
        "measured": ("2026-12-04", "b12651-mix-c7059d6"),
        "draft": "MTP",
        "vram": "21.1 GiB",
        "resources": [("VRAM, whole GPU", "21.1 GiB", "24 GiB")],
        "settings": [("n-gpu-layers", "99"), ("ctx-size", "262144"), ("flash-attn", "on"), *KV_Q8,
                     ("parallel", "1"), *BATCH, *MTP_SPEC, *QWEN_SAMPLE],
        "why": {"ctx-size": "Long-context model", "spec-type": "Use the MTP head", **QWEN_SAMPLING},
    },
]


def e(s):
    return html.escape(str(s))


def speed_rows(path):
    groups = collections.OrderedDict()
    for line in (ROOT / "data" / path).read_text().splitlines():
        r = json.loads(line)
        groups.setdefault((r["task"], round(r["ctx"], -3)), []).append(r)
    rows = []
    for (task, _), rs in groups.items():
        n = len(rs)
        dn = sum(r.get("draft_n") or 0 for r in rs)
        rows.append({
            "task": task,
            "ctx": sum(r["ctx"] for r in rs) / n,
            "pp": sum(r["pp_tps"] for r in rs) / n,
            "tg": sum(r["tg_tps"] for r in rs) / n,
            "acc": (sum(r.get("draft_acc") or 0 for r in rs) / dn) if dn else None,
            "n": n,
        })
    rows.sort(key=lambda r: (r["task"], r["ctx"]))
    return rows


def pct(x):
    return "—" if x is None else f"{x * 100:.0f}%"


def ctx_k(c):
    return f"{c / 1000:.1f}k" if c < 10000 else f"{c / 1000:.0f}k"


def runs_note(rows):
    ns = {r["n"] for r in rows}
    if ns == {1}:
        return "One run per row"
    if len(ns) == 1:
        return f"Mean of {ns.pop()} runs"
    return "Mean of 1–{} runs".format(max(ns))


def page(title, body, prefix=""):
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(title)}</title>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Share+Tech+Mono|Ubuntu:300,400,700&display=swap">
  <link rel="stylesheet" href="{prefix}style.css">
</head>
<body>

<header class="site-header">
  <div class="wrapper">
    <a class="site-title" href="{prefix or './'}">3090</a>
  </div>
</header>

<main class="wrapper">
{body}
</main>

<footer class="site-footer">
  <div class="wrapper">
    Updated {UPDATED} · <a href="https://github.com/tahnok-bot/3090">source</a>
  </div>
</footer>

</body>
</html>
"""


def dl(items):
    out = ["    <dl>"]
    for k, v in items:
        out.append(f"      <dt>{k}</dt>\n      <dd>{v}</dd>")
    out.append("    </dl>")
    return "\n".join(out)


def hf(repo):
    return f'<a href="https://huggingface.co/{e(repo)}">{e(repo)}</a>'


def load_samples():
    """data/samples.json, written by add_sample.py: one entry per run, in order."""
    out = collections.OrderedDict()
    for r in json.loads((ROOT / "data" / "samples.json").read_text()):
        out.setdefault(r["model"], []).append(r)
    return out


SAMPLES = load_samples()
PROMPT = (ROOT / "samples" / "prompt.txt").read_text().strip()


# Cloud models run on the same prompt for comparison. They have no model page.
REFERENCE = [{"page": "claude-opus-4.8", "name": "Claude Opus 4.8 (cloud, for reference)"}]


def mmss(s):
    return f"{int(round(s)) // 60}:{int(round(s)) % 60:02d}"


def sample_rows(m, prefix, link):
    """Table rows for a model's runs. link: page to link the model name to, or None on the model's own page."""
    runs = SAMPLES.get(m["page"], [])
    out = []
    for i, r in enumerate(runs, 1):
        base = f'{prefix}samples/{r["dir"]}'
        result = f'<a href="{base}/site/{e(r["entry"])}">View</a>' if r["entry"] else "No files"
        run = f" (run {i})" if len(runs) > 1 else ""
        name = f'<a href="{link}">{e(m["name"])}</a>{run}' if link else e(m["name"]) if m in REFERENCE else f"Run {i}"
        out.append(
            f'        <tr><td>{name}</td><td>{result}</td>'
            f'<td><a href="{base}/transcript.html">Read</a> · <a href="{base}/transcript.jsonl">raw</a></td>'
            f'<td class="num">{mmss(r["wall_s"])}</td>'
            f'<td class="num">{r["output"]:,}</td><td class="num">{r["input"]:,}</td>'
            f'<td class="num">{r["cached"]:,}</td></tr>')
    return "\n".join(out)


def sample_table(first, rows):
    return f"""    <div class="scroll"><table>
      <thead><tr><th>{first}</th><th>Result</th><th>Transcript</th><th class="num">Time</th><th class="num">Tokens out</th><th class="num">Tokens in</th><th class="num">Cached</th></tr></thead>
      <tbody>
{rows}
      </tbody>
    </table></div>"""


def sample_note(page=None):
    """Caption under a samples table, plus any notes on the runs in it (one model page's, or all)."""
    notes = "".join(f'\n    <p class="caption">{e(x["note"])}</p>' for k, v in SAMPLES.items() if page in (None, k) for x in v if x.get("note"))
    r = next(iter(SAMPLES.values()))[0]
    day = datetime.datetime.fromisoformat(r["started"]).astimezone().date()
    return (f'    <p class="caption">Run {day} in <a href="https://github.com/earendil-works/pi">pi</a> {e(r["pi"])} '
            "with its default tools: internet access, but no search tool. Unedited. Time (min:s) excludes model loading.</p>" + notes)


REFERENCE_NOTE = """    <p class="caption">Opus 4.8 ran as a Claude Code subagent at high effort, not in pi, so its time and tokens aren't directly comparable. It was also told where to put the files. Its transcript leaves out Claude Code's own setup messages.</p>"""


def ctx_of(m):
    return int(dict(m["settings"])["ctx-size"])


def section(m, first):
    rows = speed_rows(m["speed"])
    m["mean_tg"] = sum(r["tg"] for r in rows) / len(rows)
    date, build = m["measured"]
    anchor = m.get("anchor", "model")

    files = "\n".join(
        f'        <tr><td>{e(f)}</td><td class="num">{e(sz)}</td><td>{e(on)}</td>'
        f'<td class="hash"><code>{h}</code></td></tr>'
        for f, sz, on, h in m["files"])
    speed = "\n".join(
        f'        <tr><td>{r["task"]}</td><td class="num">{ctx_k(r["ctx"])}</td>'
        f'<td class="num">{r["pp"]:,.0f}</td><td class="num">{r["tg"]:.1f}</td>'
        f'<td class="num">{pct(r["acc"])}</td></tr>'
        for r in rows)
    res = list(m["resources"]) + [("Context", f"{ctx_of(m):,}", "tokens")]
    resources = "\n".join(
        f'        <tr><td>{e(a)}</td><td class="num">{e(b)}</td><td class="num">{e(c)}</td></tr>'
        for a, b, c in res)
    why = dict(WHY, **m["why"])
    settings = "\n".join(
        f'        <tr><td><code>{e(k)}</code></td><td><code>{e(v)}</code></td><td>{e(why.get(k, ""))}</td></tr>'
        for k, v in m["settings"] + GLOBAL_SETTINGS)

    sample = f"""
    <h3>Sample</h3>
    <blockquote>{e(PROMPT)}</blockquote>
{sample_table("Run", sample_rows(m, "../", None))}
{sample_note(m["page"])}
""" if first and m["page"] in SAMPLES else ""

    h = "h2" if first else "h2 class=\"preset\""
    return f"""
  <section id="{anchor}">
    <{h}>{e(m["name"])}</h2>
{dl([(m.get("base_label", "Model"), hf(m["base"])), ("GGUF", hf(m["gguf"])), ("Quantization", f'<code>{e(m["quant"])}</code>')])}

    <h3>Files</h3>
    <table>
      <thead><tr><th>File</th><th class="num">Size</th><th>Runs on</th><th>SHA-256</th></tr></thead>
      <tbody>
{files}
      </tbody>
    </table>

    <h3>Speed and resources</h3>
    <div class="headline">
      <span class="big">{m["mean_tg"]:.0f}</span> <span class="unit">tokens/s</span>
      <div class="caption">Generation speed, mean of all runs below</div>
    </div>
    <table>
      <thead>
        <tr><th>Task</th><th class="num">Context</th><th class="num">PP tok/s</th><th class="num">TG tok/s</th><th class="num">Draft accepted</th></tr>
      </thead>
      <tbody>
{speed}
      </tbody>
    </table>
    <p class="caption">Measured {date} on llama.cpp {e(build)}. {runs_note(rows)}, up to 1,024 tokens generated per run.</p>
    <table>
      <thead><tr><th>Resource</th><th class="num">Used</th><th class="num">Of</th></tr></thead>
      <tbody>
{resources}
      </tbody>
    </table>

    <h3>Settings</h3>
    <table>
      <thead><tr><th>Setting</th><th>Value</th><th>Why</th></tr></thead>
      <tbody>
{settings}
      </tbody>
    </table>
{sample}  </section>
"""


def index_page():
    rows = []
    for m in MODELS:
        href = f'models/{m["page"]}.html' + (f'#{m["anchor"]}' if "anchor" in m else "")
        rows.append(
            f'        <tr><td><a href="{href}">{e(m["name"])}</a></td>'
            f'<td><code>{e(m["quant"])}</code></td>'
            f'<td class="num">{ctx_of(m) // 1024}k</td>'
            f'<td class="num">{m["mean_tg"]:.0f}</td>'
            f'<td class="num">{e(m["vram"])}</td><td>{e(m["draft"])}</td></tr>')
    by_name = {m["name"]: m for m in MODELS}
    picks = "\n".join(
        f'      <div class="pick"><a href="models/{by_name[n]["page"]}.html">{e(n)}</a>'
        f'<span class="big">{by_name[n]["mean_tg"]:.0f}</span> <span class="unit">tokens/s</span>'
        f'<div class="caption">{ctx_of(by_name[n]) // 1024}k context · {e(by_name[n]["vram"])} VRAM</div></div>'
        for n in PICKS)
    seen, samples = set(), []
    for m in MODELS:
        if m["page"] in SAMPLES and m["page"] not in seen:
            seen.add(m["page"])
            samples.append(sample_rows(m, "", f'models/{m["page"]}.html'))
    samples += [sample_rows(m, "", None) for m in REFERENCE if m["page"] in SAMPLES]
    samples = "\n".join(samples)
    t = LLAMA
    body = f"""
  <section id="intro">
{INTRO}
  </section>

  <section id="picks">
    <h2>Best picks</h2>
    <div class="picks">
{picks}
    </div>
  </section>

  <section id="system">
    <h2>System</h2>
{dl(SYSTEM)}
  </section>

  <section id="models">
    <h2>Models</h2>
    <table>
      <thead><tr><th>Model</th><th>Quant</th><th class="num">Context</th><th class="num">TG tok/s</th><th class="num">VRAM</th><th>Draft</th></tr></thead>
      <tbody>
{chr(10).join(rows)}
      </tbody>
    </table>
    <p class="caption">TG tok/s is the mean generation speed on each model's page. Measurement dates and builds differ; see each page.</p>
  </section>

  <section id="samples">
    <h2>Samples</h2>
    <blockquote>{e(PROMPT)}</blockquote>
{sample_table("Model", samples)}
{sample_note()}
{REFERENCE_NOTE if any(m["page"] in SAMPLES for m in REFERENCE) else ""}
  </section>

  <section id="llama-cpp">
    <h2>llama.cpp</h2>
{dl([
    ("Running", f'<a href="https://github.com/unslothai/llama.cpp/releases/tag/{t["tag"]}">unslothai/llama.cpp {t["tag"]}</a>'),
    ("Upstream", f'<a href="https://github.com/ggml-org/llama.cpp/releases/tag/{t["upstream"]}">ggml-org/llama.cpp {t["upstream"]}</a> (<a href="https://github.com/ggml-org/llama.cpp">repo</a>)'),
    ("Since", t["since"]),
    ("Built", "Locally from the release source tarball, CUDA 12.4, <code>sm_86</code>"),
    ("Mode", "Router (<code>--models-preset</code>, <code>--models-max 1</code>)"),
])}
  </section>
"""
    return page("3090", body)


def main():
    out = ROOT / "models"
    out.mkdir(exist_ok=True)
    pages = collections.OrderedDict()
    for m in MODELS:
        pages.setdefault(m["page"], []).append(m)
    for slug, ms in pages.items():
        body = "".join(section(m, i == 0) for i, m in enumerate(ms))
        (out / f"{slug}.html").write_text(page(f'{ms[0]["name"]} · 3090', body, prefix="../"))
    for f in out.glob("*.html"):
        if f.stem not in pages:
            f.unlink()
    (ROOT / "index.html").write_text(index_page())


if __name__ == "__main__":
    main()
