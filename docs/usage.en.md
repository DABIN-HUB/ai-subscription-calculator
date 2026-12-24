# Calculator user and integration guide

## Run independently

Use Node.js 26.12.1 to reproduce the artifact; no npm install, Astro, API key, or backend is needed. From a fresh calculator checkout run:

```sh
node scripts/build.mjs
python -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Open `http://127.0.0.1:8080/`. Serve over HTTP(S), not by double-clicking the HTML file. HTTPS or localhost is needed for automatic clipboard access; otherwise copy the selected text manually.

## Compare and share

- Select a common billed currency (CNY, USD, or PHP), a price basis and a 1-, 3-, 6-, or 12-month horizon. Enter 2–8 monthly prices from your own sources. Region is a label, not a currency conversion. Do not mix offers with different eligibility or terms.
- In all-in mode, enter known recurring fees separately. If the entered price already includes fees, enter zero additional fee. Estimates assume the same monthly amount throughout; they are not renewal or checkout quotes.
- Optionally choose an API model and enter independent monthly input and output token counts. Rates are dated provider snapshots, not live prices. The displayed API difference applies only to USD base subscription prices. No conversion of subscription allowances into API usage is performed.
- Copy the share link or download the PNG after a valid calculation. The link contains the selected calculation parameters in a readable URL fragment, not an encrypted record. Share only scenarios you are willing to disclose. No names, credentials, prompts or billing details are required or uploaded.

## Integrate the pinned build on the main site

1. In a fresh calculator checkout, check out commit `3c632d8da76751927dd9265b9634a230373ffc1c` (not a moving branch) and run `node scripts/build.mjs` with Node.js 26.12.1. Copy the contents of `dist/` together into `public/ai/embed/calculator/` in the Astro site. This supplies `index.html`, `calculator.css` and `assets/*.js`; keep this directory separate from ordinary routes and preserve relative asset paths.
2. In `src/pages/ai/tools/cost.astro`, add a visible link to `/ai/embed/calculator/` (keep the trailing slash). Keep the existing cost calculator, catalogue inputs and pricing claims unchanged. Do not create a duplicate Astro route for the static document.
3. Check the **effective** headers at the serving layer. If framing is blocked, allow the intended HTTPS parent origins only on `/ai/embed/calculator/` and any direct `/ai/embed/calculator/index.html` alias. Check `nginx/hot-publish.conf` or `nginx/nginx.conf` as applicable, `public/_headers` only on hosts that consume it, and any upstream reverse proxy. A conflicting `X-Frame-Options` or restrictive `frame-ancestors` must be resolved on that document only. Never weaken default policies for other URLs. Do not rely on a meta tag for `frame-ancestors`.
4. Build the main site. Check that the link reaches the correct document, assets return JavaScript/CSS with correct MIME types, and the effective main-site policy for unrelated routes is unchanged. Use the deployed/preview calculator's copy button to obtain an iframe snippet and try it from a separate authorized origin. Verify 320 px and desktop layouts, language, theme, calculation, share restore, download and clipboard. Clipboard may also depend on the embedding site's permissions policy; manual copying remains available. Iframe height can be adjusted by the embedder; the document itself scrolls when needed.

The calculator build does not configure web-server headers or publish either site.
