# Code Name Generator

A static site that generates NSA-style operation code names, tuned to match the
patterns of real names in the public record (ECHELON, GINWALL, TURBOWATCH,
HIGHSPEED, CLOBBERMEN, TESSERACT, STARGATE, …).

No build step, no dependencies, no network calls — open `index.html` and go.

## Run

```sh
cd codenames
python3 -m http.server 8080
# → http://localhost:8080
```

(Or just double-click `index.html`.)

## What it does

- Generates a name in one of four styles, weighted like the real thing:
  - **Compound** — welded all-caps morphemes: `TURBO`+`WATCH`, `GOLD`+`YBUG`
  - **Pair** — adjective + physical object: `GOLDEN EYEBALL`, `IRON LANTERN`
  - **Abstract** — a real dictionary word with zero military connotation:
    `TESSERACT`, `PARABOLA`, `NUCLEUS`
  - **Noun pair** — `STAR GATE`-energy two-word names
- Wraps each name in a fake tasking slip: classification banner, tasking
  authority, mission descriptor, origin timestamp.
- **STAMP** slaps a red double-border stamp on the result.
- Session history of the last 8 names.
- Keyboard: `SPACE` generate, `C` copy, `S` stamp.

## Disclaimer

Fan-made novelty. The "names of record" section lists names that surfaced via
declassified documents, court filings, and journalism; descriptions are kept
conservative. Nothing here is affiliated with, or endorsed by, the U.S.
government. Generated names are fictitious; resemblance to actual operations
is statistically inevitable.
