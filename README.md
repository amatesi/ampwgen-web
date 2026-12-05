# ampwGEN Web (`ampwgen.pwrusr.com`)

The official home website for **ampwGEN** — a 100% local, XKCD 936-inspired passphrase generator matching the `ampwgen` browser extension `v1.0.0` feature for feature.

## Features (v1.0.0)
- **Immediate Passphrase Generation:** Opens directly into the generator for users who cannot or prefer not to install a browser extension.
- **100% Local & Private:** Uses `crypto.getRandomValues()` with rejection sampling directly in your browser. Zero external network requests, zero analytics, zero tracking.
- **7,776-Word List:** Exact 1:1 wordlist and generator logic shared with the `ampwgen` extension (`1`–`6` words, random or chosen separator, 4-digit number, 3 trailing symbols, and inline MFA guidance for 1–2 words).
- **Official Links:** Direct access to the Chrome Web Store extension, GitHub, and Ko-Fi.

## Local Preview
No build step or dependencies required. Serve the repository root with any static HTTP server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Cloudflare Pages Deployment
1. Connect the `ampwgen-web` GitHub repository in **Cloudflare Pages**.
2. Leave **Build command** empty and set **Build output directory** to `/`.
3. Add custom domain `ampwgen.pwrusr.com` under **Custom domains**.

## License
Copyright 2026 Andrea Matesi. Licensed under the Apache License, Version 2.0.
