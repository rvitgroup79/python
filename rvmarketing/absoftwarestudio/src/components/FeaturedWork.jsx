import { useMemo, useState } from 'react';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';
import { findLocalShot } from './localShot';

// A light, hand-picked set of live projects for the homepage — the full,
// filterable catalogue lives on the /case-studies page so the home stays light.
const featured = [
  { name: 'OakNorth', desc: 'Digital lending & banking platform (UK)', url: 'https://www.oaknorth.co.uk/', tag: 'Finance' },
  { name: 'Serhant', desc: 'Luxury real-estate platform', url: 'https://serhant.com/', tag: 'Real Estate' },
  { name: 'Motel Rocks', desc: "Women's fashion e-commerce", url: 'https://www.motelrocks.com/', tag: 'E-commerce' },
  { name: 'Goli', desc: 'High-volume supplements store', url: 'https://goli.com/', tag: 'Shopify' },
  { name: 'Appreciate Wealth', desc: 'Wealth management platform', url: 'https://appreciatewealth.com/', tag: 'Fintech' }
];

function Shot({ url, name }) {
  const localSrc = useMemo(() => findLocalShot(url, name), [url, name]);
  const [failed, setFailed] = useState(false);

  if (!localSrc || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-dark to-brand-navy p-4 text-center">
        <span className="text-lg font-semibold text-white">{name}</span>
      </div>
    );
  }
  return (
    <img
      src={localSrc}
      alt={`${name} website screenshot`}
      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
      loading="lazy"
      decoding="async"
      width="480"
      height="320"
      onError={() => setFailed(true)}
    />
  );
}

function FeaturedWork() {
  return (
    <section id="work" className="bg-slate-50 py-24">
      <Container>
        <Reveal className="mx-auto mb-12 max-w-3xl text-center">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title mt-5">Recent projects we've shipped</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            A small sample of live work across e-commerce, finance, real estate and custom
            platforms — explore the full, filterable catalogue on our case studies page.
          </p>
        </Reveal>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, idx) => (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              key={`${project.name}-${idx}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-brand-amber/40 hover:shadow-xl"
            >
              <div className="relative h-[220px] overflow-hidden bg-slate-100">
                <Shot url={project.url} name={project.name} />
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-900 shadow-sm">
                    {project.tag}
                  </span>
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{project.name}</h3>
                  <ArrowUpRight size={18} className="text-slate-300 transition group-hover:text-brand-amber" />
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-500">{project.desc}</p>
              </div>
            </a>
          ))}

          {/* CTA card to the full case-study page */}
          <Link
            to="/case-studies"
            className="group flex min-h-[220px] flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-brand-amber/40 bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:border-brand-amber hover:shadow-xl"
          >
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-slate-950">
              <ArrowRight size={24} />
            </span>
            <span className="text-lg font-semibold text-brand-dark">View all case studies</span>
            <span className="text-sm text-slate-500">Browse by technology, industry or solution</span>
          </Link>
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
          >
            Explore all case studies
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export default FeaturedWork;
