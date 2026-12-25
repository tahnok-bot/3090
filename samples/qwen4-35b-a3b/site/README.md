# Codename Generator

A static site that generates fictional NSA-style code names (e.g. `OBSIDIAN WRAITH-42 ZULU`). No build step, no dependencies — pure HTML/CSS/JS.

## Features

- **Generate** — random `ADJECTIVE NOUN` code names, optionally with a numeric suffix (`-42`) and NATO phonetic suffix (`ZULU`, `SIERRA`, …)
- **Copy** — clipboard copy (with fallback for older browsers)
- **Batch (6)** — six unique candidates at once, each selectable or individually copyable
- Keyboard shortcut: press **G** to generate
- CRT/classified-document aesthetic with scanlines, stamps, and a glitch reveal animation

## Run

Just open `index.html`, or serve it:

```bash
python3 -m http.server 8080
# → http://localhost:8080
```

## Files

| File         | Purpose                        |
|--------------|--------------------------------|
| `index.html` | Page structure                 |
| `styles.css` | Classified/terminal theme      |
| `script.js`  | Word banks + generation logic  |

> All generated names are fictional. Any resemblance to real programs is coincidental.