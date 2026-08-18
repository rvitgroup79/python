import { useMemo, useState } from 'react';
import { CheckCircle2, BarChart3, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';
import { solutions, solutionCategories } from '../data/solutions';

function SolutionsCatalog() {
  const [active, setActive] = useState('All');

  const list = useMemo(
    () => (active === 'All' ? solutions : solutions.filter((s) => s.category === active)),
    [active]
  );
  const countFor = (cat) => (cat === 'All' ? solutions.length : solutions.filter((s) => s.category === cat).length);

  return (
    <section id="catalog" className="bg-slate-50 py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Solutions catalog</p>
          <h2 className="section-title mt-5">{solutions.length} solutions across every major industry</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Browse by sector. Every solution is custom-built around your processes and ships with
            deep, tailored reporting dashboards.
          </p>
        </Reveal>

        {/* Category filter with counts */}
        <div className="mt-10 flex flex-wrap justify-center gap-2.5">
          {solutionCategories.map((cat) => {
            const isActive = active === cat;
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'border-transparent bg-brand-dark text-white shadow-md'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-brand-amber/50 hover:text-amber-700'
                }`}
              >
                {cat}
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {countFor(cat)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {list.map((solution, i) => {
            const Icon = solution.icon;
            return (
              <Reveal
                key={solution.title}
                delay={(i % 3) * 60}
                className="group relative flex animate-fadeIn flex-col overflow-hidden rounded-[26px] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-amber/40 hover:shadow-premium"
              >
                <div className="absolute inset-x-0 -top-px h-1 scale-x-0 bg-gradient-to-r from-brand-amber to-brand-gold transition-transform duration-300 group-hover:scale-x-100" />

                <div className="flex items-center justify-between gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber/15 to-brand-gold/10 text-amber-600 transition group-hover:from-brand-amber group-hover:to-brand-gold group-hover:text-slate-950">
                    <Icon size={22} />
                  </div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {solution.category}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-brand-dark">{solution.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{solution.outcome}</p>

                <ul className="mt-4 flex-1 space-y-2">
                  {solution.features.slice(0, 5).map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle2 size={15} className="mt-0.5 flex-shrink-0 text-amber-500" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-brand-amber/15 bg-brand-amber/5 px-3 py-2.5 text-xs font-semibold text-amber-700">
                  <BarChart3 size={14} className="flex-shrink-0" />
                  {solution.reporting}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-amber/20 transition hover:shadow-brand-amber/40"
          >
            Discuss your solution
            <ArrowUpRight size={16} />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export default SolutionsCatalog;
