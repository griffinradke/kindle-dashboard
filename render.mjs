// Screenshots dashboard.html to public/dashboard.png at the Kindle's resolution.
// Run by GitHub Actions. A local static server must already be serving the repo
// root on port 8000 (the workflow starts `python3 -m http.server 8000`).
import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const W = 1072, H = 1448;
mkdirSync('public', { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });

await page.goto('http://localhost:8000/dashboard.html', { waitUntil: 'load', timeout: 30000 }).catch(() => {});
// Wait for the page to signal all data is loaded (it also self-releases after 12s).
await page.waitForFunction(() => window.__READY__ === true, { timeout: 20000 }).catch(() => {});
await page.waitForTimeout(1000); // let fonts/layout settle

await page.screenshot({ path: 'public/dashboard.png', clip: { x: 0, y: 0, width: W, height: H } });
await browser.close();
console.log('Wrote public/dashboard.png');
