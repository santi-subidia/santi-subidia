/*
 * Genera public/cv-santiago-subidia.pdf a partir de src/render/cv.ts (los mismos datos que la web).
 * Uso: npm run cv
 *
 * Necesita un Chromium. Busca, en este orden: la variable CHROME_PATH, el Chromium
 * que descarga Playwright (npx playwright-core install chromium) y Google Chrome instalado.
 */
import { existsSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

function findChromium() {
  if (process.env.CHROME_PATH) return process.env.CHROME_PATH;
  const cache = join(homedir(), '.cache', 'ms-playwright');
  if (existsSync(cache)) {
    const dirs = readdirSync(cache).filter((d) => /^chromium-\d+$/.test(d)).sort().reverse();
    for (const dir of dirs) {
      for (const sub of ['chrome-linux64/chrome', 'chrome-linux/chrome']) {
        const path = join(cache, dir, sub);
        if (existsSync(path)) return path;
      }
    }
  }
  return undefined; // playwright-core probará con el canal "chrome" (Chrome instalado)
}

// Vite carga los módulos TypeScript del proyecto sin compilarlos aparte.
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { renderCv, CV_PATH } = await vite.ssrLoadModule('/src/render/cv.ts');
await vite.close();

const executablePath = findChromium();
const browser = await chromium.launch(executablePath ? { executablePath } : { channel: 'chrome' });
const page = await browser.newPage();
await page.setContent(renderCv(), { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
const output = join('public', CV_PATH);
await page.pdf({ path: output, format: 'A4', preferCSSPageSize: true, printBackground: true });
await browser.close();
console.log(`CV generado en ${output}`);
