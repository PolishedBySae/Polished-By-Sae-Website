import { chromium } from '/Users/stewartcohen/Desktop/Business/Websites/dj-adrian/node_modules/playwright-core/index.mjs';

const browser = await chromium.launch({ args: ['--use-gl=angle'] });
const page = await browser.newPage({ viewport: { width: 1240, height: 700 }, deviceScaleFactor: 1 });
await page.goto('http://localhost:8799/og-lab.html', { waitUntil: 'networkidle' });
await page.waitForFunction('window.__ogReady === true', { timeout: 15000 });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
await page.locator('.card').screenshot({ path: 'assets/og.png' });
await browser.close();
console.log('og.png saved');
