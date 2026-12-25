# NSA // Code Name Generator

A static site that generates intelligence-agency-style code names, in the
spirit of names that have appeared in the public record (Snowden-era
disclosures and GCHQ reporting).

## Run

Open `index.html` in a browser. No server needed. Or:

```sh
python3 -m http.server 8000
```

## Features

- **Pattern selector** — X-KEY series, `PROJECT <word>`, bare codenames, or random
- **Suffix option** — numeric (1–9) or hex (A–F)
- **Full "dossier"** — classification, originating office, tasking line, date, distribution list
- **Scramble animation** on generation, transmission log (last 20)
- **Copy** to clipboard, **download** as `.txt`
- Keyboard: `Space` generates

## Naming conventions used

Drawn from patterns in the public record:

| Pattern | Examples from public record |
|---|---|
| `X-KEY<WORD>` | X-KEYCALYPTRO, X-KEYCASSIDY, X-KEYMASTER, X-KEYBURNER, X-KEYGRUM, X-KEYLUMBER, X-KEYSILVER |
| Single word | STING, WARRIOR, BLINK, MOSSY, MISTY, PIRATE, FROG |
| GCHQ-style single word | QUARRY, BIRCH, HONEY, PRISM |

Word pools combine real names with style-consistent words (personal names,
tools, materials, technical terms).

> **Disclaimer:** all generated names are random and are *not* actual NSA,
> GCHQ, or other intelligence agency programs.
