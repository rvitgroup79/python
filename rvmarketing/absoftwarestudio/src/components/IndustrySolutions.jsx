import { ArrowUpRight, ArrowRight, CheckCircle2, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';
import { solutions } from '../data/solutions';

// Home overview — a curated teaser of the full catalogue that lives on /solutions.
const featured = solutions.slice(0, 6);

function IndustrySolutions() {
  return (
    <section id="solutions" className="bg-slate-50 py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Industry Solutions</p>
          <h2 className="section-title mt-5">Industry solutions built from real-world experience</h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            We help businesses streamline operations, automate workflows and build custom platforms
            across {solutions.length}+ industries — each with deep, tailored reporting dashboards.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {featured.map((solution, i) => {
            const Icon = solution.icon;
            return (
              <Reveal
                key={solution.title}
                delay={(i % 2) * 90}
                className="group relative flex flex-col overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-amber/40 hover:shadow-premium"
              >
                <div className="absolute inset-x-0 -top-px h-1 scale-x-0 bg-gradient-to-r from-brand-amber to-brand-gold transition-transform duration-300 group-hover:scale-x-100" />

                <div className="flex items-start justify-between gap-4">
                  <div className="inline-flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber/15 to-brand-gold/10 text-amber-600 transition group-hover:from-brand-amber group-hover:to-brand-gold group-hover:text-slate-950">
                    <Icon size={26} />
                  </div>
                  <ArrowUpRight size={22} className="mt-1 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-amber" />
                </div>

                <h3 className="mt-6 text-xl font-semibold text-brand-dark">{solution.title}</h3>

                <div className="mt-4 rounded-2xl border border-brand-amber/15 bg-brand-amber/5 px-4 py-3">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">Business outcome</p>
                  <p className="mt-1.5 text-sm font-medium leading-6 text-brand-dark">{solution.outcome}</p>
                </div>

                <ul className="mt-5 grid gap-x-5 gap-y-2.5 sm:grid-cols-2">
                  <li className="flex items-start gap-2 text-sm font-semibold leading-6 text-brand-dark sm:col-span-2">
                    <BarChart3 size={16} className="mt-0.5 flex-shrink-0 text-amber-600" />
                    {solution.reporting}
                  </li>
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2 text-sm leading-6 text-slate-600">
                      <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0 text-amber-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/solutions"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-amber/20 transition hover:shadow-brand-amber/40"
          >
            Explore all {solutions.length} solutions
            <ArrowRight size={16} />
          </Link>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
          >
            Discuss a solution for your industry
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export default IndustrySolutions;
