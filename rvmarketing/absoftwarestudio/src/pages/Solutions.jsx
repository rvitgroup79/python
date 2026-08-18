import { Link } from 'react-router-dom';
import { ArrowRight, Boxes } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import HeroMedia from '../components/HeroMedia';
import SolutionsCatalog from '../components/SolutionsCatalog';
import SolutionsCta from '../components/SolutionsCta';
import Container from '../components/Container';
import Reveal from '../components/Reveal';
import { solutions } from '../data/solutions';

const customBuilds = [
  'Multi-location & franchise management',
  'Manufacturing & production systems',
  'Real-estate & property platforms',
  'Lending & financial automation',
  'Custom CRM & sales platforms',
  'Business intelligence & reporting',
  'Internal business portals',
  'Operations & inventory management'
];

function Solutions() {
  return (
    <div>
      <PageHeader
        eyebrow="Industry Solutions"
        title="Software solutions built around your business"
        subtitle={`We solve operational, reporting, automation, workflow and customer-experience challenges through technology and AI — ${solutions.length} ready-to-tailor solutions across commerce, manufacturing, property, services, healthcare and education.`}
        points={[
          'Software built around your exact processes',
          'AI & automation where it adds real value',
          'Deep, tailored reporting in every solution'
        ]}
        media={<HeroMedia variant="solutions" />}
      >
        <Link
          to="/#contact"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
        >
          Book a consultation
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
        <Link
          to="/case-studies"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
        >
          See our work
        </Link>
      </PageHeader>

      {/* The full catalog (filterable) */}
      <SolutionsCatalog />

      {/* When off-the-shelf isn't enough */}
      <section className="py-24">
        <Container>
          <Reveal className="surface-dark relative overflow-hidden rounded-[40px] px-8 py-16 shadow-premium sm:px-14">
            <div className="glow-amber pointer-events-none absolute -left-16 top-10 h-72 w-72 rounded-full opacity-40" />
            <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.06]" />

            <div className="relative grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">Custom software</p>
                <h2 className="mt-4 max-w-xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
                  When off-the-shelf software isn't enough
                </h2>
                <div className="mt-6 max-w-xl space-y-4 text-base leading-8 text-slate-300">
                  <p>Many growing businesses eventually outgrow standard software platforms.</p>
                  <p>
                    That's when custom solutions become valuable — we build software around your
                    business processes instead of forcing teams to adapt to generic tools, with
                    deep, tailored reporting baked into every build.
                  </p>
                </div>
                <Link
                  to="/#contact"
                  className="group mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
                >
                  Talk to our solution team
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="rounded-[28px] border border-white/12 bg-white/[0.05] p-7 backdrop-blur-xl sm:p-8">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-400">What we build</p>
                  <Boxes size={18} className="text-brand-gold" />
                </div>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {customBuilds.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5 text-sm font-medium leading-6 text-slate-200 transition hover:border-brand-amber/30 hover:bg-white/[0.08]"
                    >
                      <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gradient-to-br from-brand-amber to-brand-gold" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <SolutionsCta />
    </div>
  );
}

export default Solutions;
