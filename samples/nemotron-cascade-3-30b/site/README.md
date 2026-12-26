# NULL SECTOR

A static, browser-native generator for fictional NSA-style project and operation codenames.

## Run it

No build step is required. Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Features

- Generates callsigns and designations locally using curated word lists.
- Six name formats: Operation, Project, Station, Directorate, Task Force, and Initiative.
- Copy, save, and reload saved designations from `localStorage`.
- Persistent light/dark theme.
- `R` regenerates a new designation.
- Responsive layout with reduced-motion support.
- No external dependencies, fonts, or network requests.

All output is fictional and generated in the browser.
