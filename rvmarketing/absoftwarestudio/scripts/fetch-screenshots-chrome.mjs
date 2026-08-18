/**
 * Take hero-section screenshots using real Chrome (puppeteer-core).
 * Targets sites that returned captcha/blank from thum.io (small files < 20KB
 * or known problem sites).
 * Run: node scripts/fetch-screenshots-chrome.mjs
 */
import puppeteer from 'puppeteer-core';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/portfolio');
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';

// Sites to re-screenshot — small file size suggests captcha/error page
// We re-do ALL newly fetched ones to verify quality
const SITES = [
  { name: 'Melora', url: 'https://melora.se/', slug: 'melora' },
  { name: 'Natalie Welch', url: 'https://www.nataliewelch.com.au/', slug: 'nataliewelch' },
  { name: 'Penhaligons', url: 'https://www.penhaligons.com.au/', slug: 'penhaligons' },
  { name: 'Michael Conley', url: 'https://michaelconley.com.au/', slug: 'michaelconley' },
  { name: 'Little Dutch', url: 'https://little-dutch.com/en-uk', slug: 'littledutch' },
  { name: 'Monica Vinader', url: 'https://www.monicavinader.com/', slug: 'monicavinader' },
  { name: 'Mughal Mahal', url: 'https://mughalmahal.com/', slug: 'mughalmahal' },
  { name: 'Olipop', url: 'https://drinkolipop.com/', slug: 'olipop' },
  { name: 'Poppi', url: 'https://drinkpoppi.com/', slug: 'poppi' },
  { name: 'Hippeas', url: 'https://hippeas.com/', slug: 'hippeas' },
  { name: 'Nine Yards', url: 'https://nineyardsaustralia.com/', slug: 'nineyards' },
  { name: 'Skin Bargains', url: 'https://skinbargains.com/', slug: 'skinbargains' },
  { name: 'We Are Wild', url: 'https://wearewild.com/', slug: 'wearewild' },
  { name: 'High End Beauty', url: 'https://www.highendbeauty.com/', slug: 'highendbeauty' },
  { name: 'Ilona', url: 'https://ilona.com/', slug: 'ilona' },
  { name: 'Cleo and Coco', url: 'https://cleoandcoco.com/', slug: 'cleoandcoco' },
  { name: 'CBS Builders', url: 'https://cbsbuilders.com.au/', slug: 'cbsbuilders' },
  { name: 'Hyvest Homes', url: 'https://hyvesthomes.com/', slug: 'hyvesthomes' },
  { name: 'Merion Projects', url: 'https://www.merionprojects.com.au/', slug: 'merionprojects' },
  { name: 'Get Apex Builders', url: 'https://getapexbuilders.com/', slug: 'getapexbuilders' },
  { name: 'CladMe', url: 'https://www.cladme.com/', slug: 'cladme' },
  { name: 'Masaya Experience', url: 'https://www.masaya-experience.com/', slug: 'masayaexperience' },
  { name: 'Top Tier Vacation Rentals', url: 'https://toptiervacationrentals.com/', slug: 'toptiervacationrentals' },
  { name: 'Queen Travels', url: 'https://www.queentravels.us/', slug: 'queentravels' },
  { name: 'Outpost Goa', url: 'https://outpostgoa.com/', slug: 'outpostgoa' },
  { name: 'Manausa', url: 'https://www.manausa.com/', slug: 'manausa' },
  { name: 'Gayup Travel', url: 'https://www.gayuptravel.com/', slug: 'gayuptravel' },
  { name: 'Wimpy Kid', url: 'https://wimpykid.com/', slug: 'wimpykid' },
  { name: 'The Spark Center', url: 'https://thesparkcenter.net/', slug: 'thesparkcenter' },
  { name: 'Craft Box Girls', url: 'https://craftboxgirls.com/', slug: 'craftboxgirls' },
  { name: 'The Lucky Needle', url: 'https://theluckyneedle.com/', slug: 'theluckyneedle' },
  { name: 'Smiles and Steps', url: 'https://smilesandsteps.com/', slug: 'smilesandsteps' },
  { name: 'Meghan Currie Yoga', url: 'https://meghancurrieyoga.com/', slug: 'meghancurrieyoga' },
  { name: 'YouAligned', url: 'https://youaligned.com/', slug: 'youaligned' },
  { name: 'Kavaalya', url: 'https://kavaalya.com/', slug: 'kavaalya' },
  { name: 'Vurb Wellness', url: 'https://www.vurbwellness.com/', slug: 'vurbwellness' },
  { name: 'Trilogy Energy', url: 'https://trilogyenergy.com/', slug: 'trilogyenergy' },
  { name: 'Luv Solar', url: 'https://luvsolar.com.au/', slug: 'luvsolar' },
  { name: 'Sunblast Solar', url: 'https://sunblastsolar.com.au/', slug: 'sunblastsolar' },
  { name: 'Langy Energy', url: 'https://www.langy-energy.com/', slug: 'langyenergy' },
  { name: 'SkyCell', url: 'https://skycell.ch/', slug: 'skycell' },
  { name: 'Rednovius', url: 'https://www.rednovius.com/', slug: 'rednovius' },
  { name: 'Solara', url: 'https://solara.co.in/', slug: 'solara' },
  { name: 'emc3', url: 'https://emc3.com/', slug: 'emc3' },
  { name: 'OBJX Studio', url: 'https://www.objx.studio/', slug: 'objxstudio' },
  { name: 'Uptown Events', url: 'https://uptownevents.co.uk/', slug: 'uptownevents' },
  { name: 'Alix', url: 'https://alix.gent/', slug: 'alix' },
  { name: 'Cure org', url: 'https://cure.org/', slug: 'cureorg' },
  { name: 'US Hunger', url: 'https://ushunger.org/', slug: 'ushunger' },
  { name: 'Queensboro Dance Festival', url: 'https://queensborodancefestival.org/', slug: 'queensborodance' },
  { name: 'Sparrows Landing Global', url: 'https://sparrowslandingglobal.org/', slug: 'sparrowslanding' },
  { name: 'Katal Center', url: 'https://katalcenter.org/', slug: 'katalcenter' },
  { name: 'Furgrove', url: 'https://www.furgrove.com.au/', slug: 'furgrove' },
  { name: 'Bibim Paws', url: 'https://bibimpaws.com/', slug: 'bibimpaws' },
  { name: 'Scallywags Pet Supplies', url: 'https://www.scallywagspetsupplies.com.au/', slug: 'scallywags' },
  { name: 'Bow Wow Pet Pal', url: 'https://www.bowwowpetpal.com/', slug: 'bowwowpetpal' },
  { name: 'VA Tire', url: 'https://vatire.com/', slug: 'vatire' },
  { name: 'Kelly Peters Art', url: 'https://www.kellypetersart.com/', slug: 'kellypetersart' },
  { name: 'Inka Art House', url: 'https://inkaarthouse.com/', slug: 'inkaarthouse' },
  { name: 'PriPri Design', url: 'https://pripridesign.com/', slug: 'pripridesign' },
  { name: 'Garrott Designs', url: 'https://garrottdesigns.com/', slug: 'garrottdesigns' },
  { name: 'Christopher Brown Photo', url: 'https://christopherbrownphoto.com/', slug: 'christopherbrown' },
  { name: 'Daniel Heider', url: 'https://danielheider.com/', slug: 'danielheider' },
  { name: 'Stykka', url: 'https://www.stykka.com/', slug: 'stykka' },
  { name: 'EV Real Estate', url: 'https://www.evrealestate.com/', slug: 'evrealestate' },
  { name: 'Stellar Accounts', url: 'https://stellaraccounts.com.au/', slug: 'stellaraccounts' },
  { name: 'Holly Birch Photography', url: 'https://www.hollybirchphotography.com/', slug: 'hollybirch' },
  { name: 'Citizen Components', url: 'https://www.citizencomponents.com/', slug: 'citizencomponents' },
];

async function screenshot(browser, item) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  let page;
  try {
    console.log(`  SHOOT ${item.name}`);
    page = await browser.newPage();

    // Set real-browser viewport + user agent to avoid bot detection
    await page.setViewport({ width: 1280, height: 800, deviceScaleFactor: 1 });
    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
    );
    await page.setExtraHTTPHeaders({
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
    });

    // Navigate — wait until network is mostly idle
    await page.goto(item.url, { waitUntil: 'networkidle2', timeout: 25000 });

    // Close cookie banners / modals if they exist
    await page.evaluate(() => {
      const selectors = [
        '[class*="cookie"]', '[id*="cookie"]', '[class*="consent"]',
        '[id*="consent"]', '[class*="gdpr"]', '[id*="gdpr"]',
        '[class*="popup"]', '[class*="modal"]', '[class*="overlay"]',
        '[class*="banner"]'
      ];
      for (const sel of selectors) {
        document.querySelectorAll(sel).forEach(el => el.remove());
      }
    }).catch(() => {});

    // Small pause to let hero animations settle
    await new Promise(r => setTimeout(r, 800));

    // Scroll to top to ensure hero is visible
    await page.evaluate(() => window.scrollTo(0, 0));

    const buf = await page.screenshot({ type: 'png', clip: { x: 0, y: 0, width: 1280, height: 800 } });

    // Compress to WebP quality 82
    await sharp(buf).webp({ quality: 82 }).toFile(outPath);
    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`  SAVED ${item.name} → ${item.slug}.webp (${kb}KB)`);
    return 'ok';
  } catch (err) {
    console.log(`  FAIL  ${item.name}: ${err.message.split('\n')[0]}`);
    return 'fail';
  } finally {
    if (page) await page.close().catch(() => {});
  }
}

async function main() {
  console.log(`\nLaunching Chrome for ${SITES.length} screenshots...\n`);

  const browser = await puppeteer.launch({
    executablePath: CHROME,
    headless: 'new',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-blink-features=AutomationControlled',
      '--disable-infobars',
      '--window-size=1280,800',
    ],
    ignoreHTTPSErrors: true,
  });

  let ok = 0, fail = 0;
  // One at a time — parallel causes ERR_INTERNET_DISCONNECTED in Chrome headless
  for (const item of SITES) {
    const result = await screenshot(browser, item);
    result === 'ok' ? ok++ : fail++;
    // Brief pause between sites to let Chrome settle
    await new Promise(r => setTimeout(r, 400));
  }

  await browser.close();
  console.log(`\nDone: ${ok} saved, ${fail} failed\n`);
}

main().catch(console.error);
