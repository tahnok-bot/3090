# CODE NAME FORGE

A static, fictional NSA-style codename generator. It recombines the
*naming habits* visible in publicly reported names — MUSCULAR, TEMPORA,
XKEYSCORE, PINWALE and friends — from local word banks. Every output is
invented at runtime; no classified, stolen or non-public material is used.

## Run it

No build step, no dependencies, no network calls:

```sh
python3 -m http.server 8000   # then open http://localhost:8000
# or simply open index.html in a browser (works from file:// too)
```

## Features

- 7 themes (Full Archive, Leaked Classic 2013, TAO/Access, Collection,
  Implant, Vault 7 Style, Mythic/Classical) × 5 pattern families
  (single word, two-word pair, X-prefix, animal/tech mashup, Latin/classical)
- Seeded generation: same seed + theme + pattern reproduces the same name
- Dossier view: breakdown, fictional summary, simulated designation/status
- Batch × 6, copy-to-clipboard, REDACT toggle, recent-history (localStorage only)
- Pattern decoder + a public-record reference table for contrast

## Disclaimer

Parody / study tool for writers, game designers and the curious. Not
affiliated with the NSA or any intelligence agency. Generated names are
fictional even if one coincidentally matches a real program — verify
against primary public reporting before claiming otherwise.
