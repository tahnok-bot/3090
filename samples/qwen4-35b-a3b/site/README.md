# SIGINT Codename Generator

A dependency-free static site that generates code names in the style of
signals-intelligence designations seen in the public record (leaked target
directories, program designations, and exploit/tool names documented via
Snowden-era releases, Vault 7 publications, and press reporting).

All word banks are original; the site imitates *naming conventions*, not any
actual classified content. It is fictional and not affiliated with any
government agency.

## Run it

Any static file server works:

```sh
python3 -m http.server 8000
# or: npx serve .
```

Then open http://localhost:8000. No build step, no dependencies.

## Features

- **GENERATE** button (or press `Space`) for a new designation
- Five designation profiles:
  - `CLASSIC` — adjective + noun (`MOLTEN MANTIS`, `CRIMSON LANCE`)
  - `ALLITERATIVE` — twin same-initial words (`DUSK DORADO`, `RAVEN RIFT`)
  - `FAUNA` — animal designators, sometimes qualified (`NORTH TERN`, `BITTER ORCA`)
  - `COMPOSITE` — one-word XKEYSCORE-style portmanteaus (`WIREWATCH`, `FROSTSCAPE`)
  - `MIXED` — any of the above
- `COPY` to clipboard, `BATCH ×10` for assignment sheets
- Assignment log persisted in `localStorage` (max 25 entries), `PURGE` to clear
- Terminal-classified-document styling: TOP SECRET // SI // NOFORN banners,
  doc-control header, monospace type, random serial number

## Files

| File         | Purpose                          |
|--------------|----------------------------------|
| `index.html` | Page structure                   |
| `style.css`  | Classified-document theme        |
| `script.js`  | Word banks + generator + UI logic |