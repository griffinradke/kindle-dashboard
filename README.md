# Kindle Dashboard

Generates a 1072×1448 e‑ink dashboard image (weather, to‑do, education goals,
Catholic Mass readings) every 30 minutes using GitHub Actions, and publishes it
to GitHub Pages. A jailbroken Kindle fetches the image and shows it full‑screen.

**Your image URL (after setup):** `https://USERNAME.github.io/REPO/dashboard.png`
**Preview page:** `https://USERNAME.github.io/REPO/`

---

## One‑time setup

1. **Make a free GitHub account** at https://github.com (skip if you have one).

2. **Create a new repository**
   - Click **+ → New repository**.
   - Name it e.g. `kindle-dashboard`.
   - Set it to **Public** (required for free GitHub Pages).
   - Do **not** add a README (this folder already has one).
   - Click **Create repository**.

3. **Upload these files**
   - On the new repo page click **uploading an existing file**.
   - Open this `kindle-cloud` folder on your PC, select **everything inside it**
     (including the `.github` and `public` folders), and **drag it all** into the
     upload box. Folder structure is kept.
   - Click **Commit changes**.

4. **Turn on GitHub Pages**
   - Repo **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **GitHub Actions**.

5. **Run it the first time**
   - Go to the **Actions** tab. If prompted, click to enable workflows.
   - Open **Render Kindle Dashboard → Run workflow → Run workflow**.
   - Wait ~2 minutes. When it's green, open
     `https://USERNAME.github.io/REPO/` to see your dashboard.

After this it regenerates automatically every ~30 minutes.

---

## Changing the content

Edit these files right on GitHub (click the file → pencil icon → commit). The
image updates within ~30 min, or run the workflow manually for an instant update.

- **`config.json`** — your location and units
  ```json
  { "place": "Kaiserslautern", "lat": 49.4447, "lon": 7.7689, "units": "fahrenheit" }
  ```
  Use `"celsius"` for °C.

- **`todos.json`** — the To‑Do list. Each item: `{ "text": "...", "done": false }`
  Set `"done": true` to check it off.

- **`goals.json`** — the Education Goals list (same format).

(Or just tell Claude what to change and it will update these for you.)

---

## How it fits together

- `dashboard.html` — the page that gets screenshotted (not opened on the Kindle).
- `render.mjs` — Playwright screenshots the page to `public/dashboard.png`.
- `.github/workflows/render.yml` — runs every 30 min + on demand, then deploys.
- Weather: Open‑Meteo (no key). Readings: Universalis (US liturgical calendar).
