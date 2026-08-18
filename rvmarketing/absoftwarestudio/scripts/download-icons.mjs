import https from 'node:https';
import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve('public/icons');
if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

const icons = [
  // Hero — E-commerce slide
  ['shopify',      '7AB55C'],
  ['woocommerce',  '96588A'],
  ['wix',          '0C6EFC'],
  ['squarespace',  '111111'],
  ['prestashop',   'DF0067'],
  ['bigcommerce',  '121118'],
  // Hero — Custom Solutions slide
  ['python',       '3776AB'],
  ['laravel',      'FF2D20'],
  ['react',        '61DAFB'],
  ['nodedotjs',    '5FA04E'],
  ['nextdotjs',    '111111'],
  ['postgresql',   '4169E1'],
  // Hero — CRM slide
  ['zoho',         '226DB4'],
  ['hubspot',      'FF7A59'],
  ['odoo',         '714B67'],
  ['mailchimp',    'FFB81C'],
  ['brevo',        '0B996E'],
  ['zapier',       'FF4F00'],
  // Hero — SEO / GEO / Social / PPC slide.
  // Note: Simple Icons no longer carries `linkedin` or `openai` (both 404), so
  // this slide uses Gemini + Perplexity to stand for AI-search visibility.
  ['googleads',    '4285F4'],
  ['semrush',      'FF642D'],
  ['googlegemini', '8E75B2'],
  ['perplexity',   '1FB8CD'],
  ['meta',         '0467DF'],
  ['instagram',    'E4405F'],
  // PartnerLogos + Portfolio filters (slightly different shopify shade)
  ['shopify',      '96BF48'],
  ['wordpress',    '21759B'],
  ['webflow',      '146EF5'],
  ['framer',       '0055FF'],
  ['thinkific',    '243DFF'],
  ['flutter',      '02569B'],
  // Navbar
  ['whatsapp',     '25D366'],
];

// Deduplicate
const unique = [...new Map(icons.map(([s, c]) => [`${s}-${c}`, [s, c]])).values()];

function download(slug, color) {
  return new Promise((resolve, reject) => {
    const file = path.join(outDir, `${slug}-${color}.svg`);
    if (fs.existsSync(file)) { console.log(`  skip ${slug}-${color}.svg`); resolve(); return; }
    const url = `https://cdn.simpleicons.org/${slug}/${color}`;
    https.get(url, (res) => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        // follow redirect
        https.get(res.headers.location, (res2) => {
          const chunks = [];
          res2.on('data', d => chunks.push(d));
          res2.on('end', () => { fs.writeFileSync(file, Buffer.concat(chunks)); console.log(`  ✓ ${slug}-${color}.svg`); resolve(); });
          res2.on('error', reject);
        }).on('error', reject);
        return;
      }
      const chunks = [];
      res.on('data', d => chunks.push(d));
      res.on('end', () => { fs.writeFileSync(file, Buffer.concat(chunks)); console.log(`  ✓ ${slug}-${color}.svg`); resolve(); });
      res.on('error', reject);
    }).on('error', reject);
  });
}

console.log(`Downloading ${unique.length} icons to public/icons/ ...`);
for (const [slug, color] of unique) {
  try { await download(slug, color); }
  catch (e) { console.error(`  ✗ ${slug}-${color}: ${e.message}`); }
}
console.log('Done.');
