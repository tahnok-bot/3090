# Codename Generator — NSA-style names

A static, dependency-free site that generates fictional NSA-style codenames for
programs, operations, devices, personas, projects, and facilities.

## Run it

No build step, no server required:

```sh
# just open index.html in a browser, or serve the folder:
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Features

- **Single + batch generation** — one dossier at a time, or a roster of 1–200 names.
- **Six codename types** — PROGRAM, OPERATION, DEVICE, PERSONA, PROJECT, FACILITY (or Any).
- **Fictional dossiers** — each name gets a classification stamp, domain, active years, status, threat level, and a generated backstory.
- **Seeded generation** — enter a seed (e.g. `OP-LANTERN-7`) to reproduce the same sequence; blank = fully random.
- **Export** — copy one name, copy the whole batch, or download `.txt`, `.csv`, or `.json`.
- **Favorites & history** — persisted in `localStorage` only; nothing leaves the browser.
- **Keyboard shortcuts** — `G` / `Space` generate, `B` batch, `C` copy.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure |
| `styles.css` | Classified-terminal styling |
| `data.js` | Word pools and dossier templates (`window.CODENAME_DATA`) |
| `app.js` | Seeded PRNG, generators, rendering, persistence, export |

## Disclaimer

Entirely fictional, for training and entertainment only. Not affiliated with,
endorsed by, or connected to the National Security Agency or the U.S. government.
No real classified information is used or implied.
