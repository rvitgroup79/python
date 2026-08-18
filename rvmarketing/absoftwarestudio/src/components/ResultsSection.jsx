import { TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';

const results = [
  { label: 'Revenue uplift', value: '+72%', detail: 'in 6 months for a D2C brand' },
  { label: 'Checkout conversion', value: '+48%', detail: 'on a premium Shopify redesign' },
  { label: 'Campaign ROI', value: '5.4×', detail: 'across digital product launches' },
  { label: 'Support load', value: '−60%', detail: 'tickets after backend automation' }
];

function ResultsSection() {
  return (
    <section className="surface-dark relative overflow-hidden py-24">
      <div className="glow-amber pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full opacity-40" />
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.06]" />

      <Container className="relative grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200">
            <TrendingUp size={14} /> Results
          </span>
          <h2 className="mt-5 text-3xl font-semibold leading-tight text-white sm:text-4xl">
            Digital products engineered for measurable business results.
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
            We don't ship pretty pages and walk away. Every project is built to move revenue,
            cut friction and create customer experiences that feel premium and dependable —
            then we measure it.
          </p>
          <Link
            to="/case-studies"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-6 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-amber/25 transition hover:opacity-95"
          >
            See the case studies
          </Link>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {results.map((item, i) => (
            <Reveal
              key={item.label}
              delay={(i % 2) * 100}
              className="rounded-[28px] border border-white/10 bg-white/[0.05] p-8 backdrop-blur transition hover:border-brand-amber/30 hover:bg-white/[0.08]"
            >
              <p className="text-xs uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
              <p className="mt-4 text-4xl font-semibold text-gradient-amber sm:text-5xl">{item.value}</p>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.detail}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default ResultsSection;
