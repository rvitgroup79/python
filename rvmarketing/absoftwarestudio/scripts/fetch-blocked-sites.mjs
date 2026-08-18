/**
 * Screenshot Cloudflare-protected sites - single page, reuse tab approach.
 * Run: node scripts/fetch-blocked-sites.mjs
 */
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/portfolio');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const SITES = [
  { name: 'High End Beauty',         url: 'https://www.highendbeauty.com/',          slug: 'highendbeauty' },
  { name: 'Wimpy Kid',               url: 'https://wimpykid.com/',                   slug: 'wimpykid' },
  { name: 'Gayup Travel',            url: 'https://www.gayuptravel.com/',             slug: 'gayuptravel' },
  { name: 'The Lucky Needle',        url: 'https://theluckyneedle.com/',              slug: 'theluckyneedle' },
  { name: 'Bibim Paws',              url: 'https://bibimpaws.com/',                  slug: 'bibimpaws' },
  { name: 'Kelly Peters Art',        url: 'https://www.kellypetersart.com/',          slug: 'kellypetersart' },
  { name: 'Garrott Designs',         url: 'https://garrottdesigns.com/',             slug: 'garrottdesigns' },
  { name: 'Christopher Brown Photo', url: 'https://christopherbrownphoto.com/',      slug: 'christopherbrown' },
  { name: 'Holly Birch Photography', url: 'https://www.hollybirchphotography.com/',  slug: 'hollybirch' },
];

async function main() {
  console.log(`\nLaunching Chrome for ${SITES.length} screenshots...\n`);

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-features=IsolateOrigins',
      '--disable-site-isolation-trials',
      '--window-size=1280,900',
    ],
    ignoreHTTPSErrors: true,
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
  await page.setUserAgent(
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
  );
  await page.setExtraHTTPHeaders({
    'Accept-Language': 'en-US,en;q=0.9',
  });

  // Remove navigator.webdriver
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
  });

  let ok = 0, fail = 0;

  for (const item of SITES) {
    const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
    try {
      console.log(`  SHOOT ${item.name}`);
      await page.goto(item.url, { waitUntil: 'domcontentloaded', timeout: 40000 });
      await new Promise(r => setTimeout(r, 3500));

      // Remove overlays
      await page.evaluate(() => {
        ['[class*="cookie"]','[id*="cookie"]','[class*="consent"]','[id*="consent"]',
         '[class*="gdpr"]','[id*="gdpr"]','[class*="popup"]','[class*="modal"]',
         '[class*="overlay"]','[class*="banner"]','[class*="notice"]',
        ].forEach(sel => document.querySelectorAll(sel).forEach(el => el.remove()));
      }).catch(() => {});

      await page.evaluate(() => window.scrollTo(0, 0));

      const buf = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1280, height: 800 } });
      await sharp(buf).webp({ quality: 85 }).toFile(outPath);
      const kb = Math.round(fs.statSync(outPath).size / 1024);
      console.log(`  SAVED ${item.name} → ${item.slug}.webp (${kb}KB)`);
      ok++;
    } catch (err) {
      console.log(`  FAIL  ${item.name}: ${err.message.split('\n')[0]}`);
      fail++;
    }
    await new Promise(r => setTimeout(r, 800));
  }

  await browser.close();
  console.log(`\nDone: ${ok} saved, ${fail} failed\n`);
}

main().catch(console.error);
