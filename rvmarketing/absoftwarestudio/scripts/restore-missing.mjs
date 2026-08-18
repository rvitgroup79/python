process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.resolve(__dirname, '../public/portfolio');

const SITES = [
  { slug: 'nucleonaudio',      url: 'https://nucleonaudio.com/' },
  { slug: 'rvtechnologies',    url: 'https://rvtechnologies.com/' },
  { slug: 'designjoy',         url: 'https://www.designjoy.co/' },
  { slug: 'thewaffleco',       url: 'https://www.thewaffleco.ca/' },
  { slug: 'creatably',         url: 'https://www.creatably.com/' },
  { slug: 'gourmet2go',        url: 'https://www.gourmet2go.com.au/' },
  { slug: 'roguecreatives',    url: 'https://www.roguecreatives.com/' },
  { slug: 'augmento',          url: 'https://augmento.com/' },
  { slug: 'autoguru',          url: 'https://autoguru.ie/' },
  { slug: 'gighealth',         url: 'https://gighealth.com/' },
  { slug: 'progyny',           url: 'https://progyny.com/' },
  { slug: 'rhoworld',          url: 'https://www.rhoworld.com/' },
  { slug: 'villagedentaldtc',  url: 'https://www.villagedentaldtc.com/' },
  { slug: 'austinoralsurgery', url: 'https://austinoralsurgery.com/' },
  { slug: 'genahealthx',       url: 'https://www.genahealthx.com/' },
  { slug: 'oaknorth',          url: 'https://www.oaknorth.co.uk/' },
  { slug: 'lendingexpert',     url: 'https://www.lendingexpert.co.uk/' },
  { slug: 'appreciatewealth',  url: 'https://appreciatewealth.com/' },
  { slug: 'fcmbuk',            url: 'https://www.fcmbuk.com/' },
  { slug: 'fvflawfirm',        url: 'https://www.fvflawfirm.com/' },
  { slug: 'whitehorselaw',     url: 'https://www.whitehorselaw.com/' },
  { slug: 'bilsonlaw',         url: 'https://bilsonlaw.com.au/' },
  { slug: 'smithandlee',       url: 'https://smithandlee.com/' },
  { slug: 'serhant',           url: 'https://serhant.com/' },
  { slug: 'compass',           url: 'https://www.compass.com/' },
  { slug: 'theagencyre',       url: 'https://www.theagencyre.com/' },
  { slug: 'ranchresortrealty', url: 'https://ranchresortrealty.com/' },
  { slug: 'motelrocks',        url: 'https://www.motelrocks.com/' },
  { slug: 'patersonleague',    url: 'https://patersonleague.com/' },
  { slug: 'lookbookstore',     url: 'https://lookbookstore.com/' },
  { slug: 'grownbrilliance',   url: 'https://www.grownbrilliance.com/' },
  { slug: 'mociun',            url: 'https://mociun.com/' },
  { slug: 'queensmith',        url: 'https://queensmith.co.uk/' },
  { slug: 'assayjewelers',     url: 'https://assayjewelers.com/' },
  { slug: 'bokchicken',        url: 'https://www.bokchicken.com/' },
  { slug: 'r3mote',            url: 'https://www.r3mote.io/' },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function fetchOne(item) {
  const out = path.join(OUT, `${item.slug}.webp`);
  if (fs.existsSync(out)) { console.log(`  SKIP  ${item.slug}`); return 'skip'; }
  const api = `https://image.thum.io/get/width/1280/crop/800/noanimate/${item.url}`;
  try {
    const res = await fetch(api, {
      headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': 'image/*' },
      signal: AbortSignal.timeout(30000)
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('image')) throw new Error(`not image: ${ct}`);
    const buf = Buffer.from(await res.arrayBuffer());
    const meta = await sharp(buf).metadata();
    await sharp(buf)
      .resize({ width: 1280, withoutEnlargement: true })
      .extract({ left: 0, top: 0, width: 1280, height: Math.min(800, meta.height || 800) })
      .webp({ quality: 75 })
      .toFile(out);
    const kb = Math.round(fs.statSync(out).size / 1024);
    console.log(`  SAVED ${item.slug} (${kb}KB)`);
    return 'ok';
  } catch (e) {
    console.log(`  FAIL  ${item.slug}: ${e.message}`);
    return 'fail';
  }
}

async function main() {
  console.log(`\nRestoring ${SITES.length} missing images via thum.io...\n`);
  let ok = 0, fail = 0, skip = 0;
  for (let i = 0; i < SITES.length; i += 3) {
    const batch = SITES.slice(i, i + 3);
    const results = await Promise.all(batch.map(fetchOne));
    results.forEach(r => { if (r==='ok') ok++; else if (r==='fail') fail++; else skip++; });
    if (i + 3 < SITES.length) await sleep(1200);
  }
  console.log(`\nDone: ${ok} saved, ${skip} skipped, ${fail} failed\n`);
}
main();
