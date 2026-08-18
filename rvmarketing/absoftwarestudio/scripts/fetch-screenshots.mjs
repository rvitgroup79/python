/**
 * Fetch missing portfolio screenshots via thum.io (free, no API key)
 * and compress them to WebP with sharp.
 * Run: node scripts/fetch-screenshots.mjs
 */
// Allow self-signed / unverifiable SSL certs (needed in this environment)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../public/portfolio');

const MISSING = [
  { name: 'Melora', url: 'https://melora.se/', slug: 'melora' },
  { name: 'Natalie Welch', url: 'https://www.nataliewelch.com.au/', slug: 'nataliewelch' },
  { name: 'Penhaligons', url: 'https://www.penhaligons.com.au/', slug: 'penhaligons' },
  { name: 'Holly Birch Photography', url: 'https://www.hollybirchphotography.com/', slug: 'hollybirch' },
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
  { name: 'Citizen Components', url: 'https://www.citizencomponents.com/', slug: 'citizencomponents' },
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
  { name: 'iChemist', url: 'https://ichemist.md/', slug: 'ichemist' },
  { name: 'Stykka', url: 'https://www.stykka.com/', slug: 'stykka' },
  { name: 'EV Real Estate', url: 'https://www.evrealestate.com/', slug: 'evrealestate' },
  { name: 'Stellar Accounts', url: 'https://stellaraccounts.com.au/', slug: 'stellaraccounts' },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchScreenshot(url) {
  // thum.io — free, no API key, returns image directly
  // width=1280, crop=800 gives exactly the hero/above-fold viewport
  const apiUrl = `https://image.thum.io/get/width/1280/crop/800/noanimate/${url}`;
  const res = await fetch(apiUrl, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'image/webp,image/png,image/*'
    },
    signal: AbortSignal.timeout(30000)
  });
  if (!res.ok) throw new Error(`thum.io ${res.status}`);
  const ct = res.headers.get('content-type') || '';
  if (!ct.includes('image')) throw new Error(`not an image: ${ct}`);
  return Buffer.from(await res.arrayBuffer());
}

async function processOne(item) {
  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    console.log(`  SKIP  ${item.name} (already exists)`);
    return 'skip';
  }
  try {
    console.log(`  FETCH ${item.name} ...`);
    const buf = await fetchScreenshot(item.url);
    // Compress: resize to 1280px wide, crop top 800px (above-fold), convert to WebP quality 82
    await sharp(buf)
      .resize({ width: 1280, withoutEnlargement: true })
      .extract({ left: 0, top: 0, width: 1280, height: Math.min(800, (await sharp(buf).metadata()).height || 800) })
      .webp({ quality: 82 })
      .toFile(outPath);
    const kb = Math.round(fs.statSync(outPath).size / 1024);
    console.log(`  SAVED ${item.name} → ${item.slug}.webp (${kb}KB)`);
    return 'ok';
  } catch (err) {
    console.log(`  FAIL  ${item.name}: ${err.message}`);
    return 'fail';
  }
}

async function main() {
  console.log(`\nFetching ${MISSING.length} screenshots...\n`);
  let ok = 0, fail = 0, skip = 0;
  // Process in batches of 3 (microlink free tier rate limit)
  const BATCH = 3;
  for (let i = 0; i < MISSING.length; i += BATCH) {
    const batch = MISSING.slice(i, i + BATCH);
    const results = await Promise.all(batch.map(processOne));
    results.forEach(r => { if (r === 'ok') ok++; else if (r === 'fail') fail++; else skip++; });
    if (i + BATCH < MISSING.length) await sleep(1500); // rate limit pause
  }
  console.log(`\nDone: ${ok} saved, ${skip} skipped, ${fail} failed\n`);
}

main();
