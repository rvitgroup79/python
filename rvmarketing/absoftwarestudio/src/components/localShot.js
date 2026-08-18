import portfolioShots from 'virtual:portfolio-manifest';

// Shared local-screenshot resolver. Matches a project's brand (domain or name)
// against the images dropped into public/portfolio/ (listed by the
// virtual:portfolio-manifest vite plugin). Returns a local URL or null — never
// hits an external screenshot service, so the homepage loads instantly.
const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

const localShotIndex = portfolioShots
  .map((file) => ({
    key: normalize(file.replace(/\.[^.]+$/, '')),
    url: `/portfolio/${encodeURIComponent(file)}`
  }))
  .filter((entry) => entry.key.length >= 3);

const brandToken = (raw) => {
  try {
    const host = new URL(raw.startsWith('http') ? raw : `https://${raw}`)
      .hostname.replace(/^www\./, '');
    return normalize(host.split('.')[0]);
  } catch {
    return '';
  }
};

export function findLocalShot(url, name) {
  const tokens = [brandToken(url), normalize(name || '')].filter((t) => t.length >= 3);
  let best = null;
  for (const { key, url: assetUrl } of localShotIndex) {
    for (const t of tokens) {
      const hit = key === t || key.includes(t) || t.includes(key);
      if (!hit) continue;
      const score = (key === t ? 1000 : 0) + Math.min(key.length, t.length);
      if (!best || score > best.score) best = { url: assetUrl, score };
    }
  }
  return best ? best.url : null;
}
