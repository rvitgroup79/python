// One-off: compress public/portfolio screenshots to WebP.
// Converts png/jpg/jpeg -> webp, caps width at 1600px, quality 80.
// Keeps the basename (manifest matches by name) and deletes the original.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const dir = path.resolve('public/portfolio');
const MAX_WIDTH = 1600;
const QUALITY = 80;
const SRC_RE = /\.(png|jpe?g)$/i;

const files = fs.readdirSync(dir).filter((f) => SRC_RE.test(f));
let before = 0, after = 0, n = 0;

for (const file of files) {
  const src = path.join(dir, file);
  const out = path.join(dir, file.replace(SRC_RE, '.webp'));
  const inBytes = fs.statSync(src).size;

  try {
    const img = sharp(src, { failOn: 'none' });
    const meta = await img.metadata();
    if (meta.width > MAX_WIDTH) img.resize({ width: MAX_WIDTH });
    await img.webp({ quality: QUALITY, effort: 5 }).toFile(out);

    const outBytes = fs.statSync(out).size;
    // Only drop the original once the webp is written; if webp ended up larger
    // (rare for screenshots) we still prefer it for format consistency.
    fs.unlinkSync(src);

    before += inBytes; after += outBytes; n++;
    const pct = ((1 - outBytes / inBytes) * 100).toFixed(0);
    console.log(
      `${(outBytes / 1024).toFixed(0).padStart(5)}KB  (-${pct}%)  ${path.basename(out)}`
    );
  } catch (e) {
    console.error(`FAILED ${file}: ${e.message}`);
  }
}

const mb = (b) => (b / 1048576).toFixed(1);
console.log(`\n${n} files  ${mb(before)}MB -> ${mb(after)}MB  (saved ${mb(before - after)}MB, -${((1 - after / before) * 100).toFixed(0)}%)`);
