import { useMemo, useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';
import { findLocalShot } from './localShot';

// Hand-picked marquee projects shown as large, premium browser-frame mockups.
const spotlights = [
  {
    name: 'Reason Clothing',
    sector: 'Fashion · E-commerce',
    url: 'https://reasonclothing.com/',
    description:
      'A bold fashion storefront for a men’s, women’s and kids’ label — fast browsing, rich product pages and a checkout built to convert across the full collection.',
    highlights: ['Conversion-led storefront', 'Full apparel catalogue', 'Fast, scalable build']
  },
  {
    name: 'Mughal Mahal',
    sector: 'Restaurant · Food',
    url: 'https://mughalmahal.com/',
    description:
      'A multi-location restaurant brand with online ordering built in — appetising menus, smooth ordering flows and a site that turns hungry visitors into orders.',
    highlights: ['Online ordering & menus', 'Multi-location ready', 'Conversion-focused design']
  },
  {
    name: 'State Bicycle Co.',
    sector: 'E-commerce · Cycling',
    url: 'https://www.statebicycle.com/',
    description:
      'A high-energy bicycle storefront — striking product imagery, configurable builds and a smooth path from browse to checkout for a passionate cycling brand.',
    highlights: ['Product-rich storefront', 'Configurable builds', 'Conversion-focused UX']
  }
];

const hostOf = (raw) => {
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`).hostname.replace(/^www\./, '');
  } catch {
    return raw;
  }
};

function FrameShot({ url, name, local }) {
  const localSrc = useMemo(() => local || findLocalShot(url, name), [url, name, local]);
  const [failed, setFailed] = useState(false);

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-premium transition duration-500 group-hover:-translate-y-1.5">
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 truncate text-xs text-slate-400">{hostOf(url)}</span>
      </div>
      <div className="relative aspect-[16/10] bg-slate-100">
        {!localSrc || failed ? (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-dark to-brand-navy">
            <span className="text-xl font-semibold text-white">{name}</span>
          </div>
        ) : (
          <img
            src={localSrc}
            alt={`${name} website screenshot`}
            className="h-full w-full object-cover object-top"
            loading="lazy"
            decoding="async"
            width="900"
            height="620"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </div>
  );
}

function FeaturedCaseStudies() {
  return (
    <section className="bg-white py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Featured work</p>
          <h2 className="section-title mt-5">Case studies in focus</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            A closer look at a few live platforms we've designed, built and shipped — across
            finance, real estate and AI.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16 lg:space-y-24">
          {spotlights.map((p, i) => {
            const flip = i % 2 === 1;
            const num = String(i + 1).padStart(2, '0');
            return (
              <Reveal key={p.name} className="group grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={flip ? 'lg:order-2' : ''}
                  aria-label={`Visit ${p.name}`}
                >
                  <FrameShot url={p.url} name={p.name} local={p.local} />
                </a>

                <div className={flip ? 'lg:order-1' : ''}>
                  <div className="flex items-center gap-4">
                    <span className="text-4xl font-bold leading-none text-brand-amber/25">{num}</span>
                    <span className="h-px flex-1 bg-slate-200" />
                    <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                      {p.sector}
                    </span>
                  </div>
                  <h3 className="mt-5 text-3xl font-semibold text-brand-dark sm:text-4xl">{p.name}</h3>
                  <p className="mt-4 max-w-xl text-base leading-8 text-slate-600">{p.description}</p>

                  <ul className="mt-6 space-y-3">
                    {p.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3 text-sm font-medium text-brand-dark">
                        <span className="inline-flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-amber/15 text-amber-600">
                          <Check size={14} />
                        </span>
                        {h}
                      </li>
                    ))}
                  </ul>

                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn mt-8 inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
                  >
                    Visit live site
                    <ArrowUpRight size={16} className="transition group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default FeaturedCaseStudies;
