import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import HeroMedia from '../components/HeroMedia';
import CtaBanner from '../components/CtaBanner';
import Container from '../components/Container';
import Reveal from '../components/Reveal';
import { serviceCategories } from '../data/services';

function Services() {
  return (
    <div>
      <PageHeader
        eyebrow="Services"
        title="Technology services, delivered end to end"
        subtitle="One senior, accountable team covering strategy, design, engineering and growth — websites, e-commerce, custom software, CRM, marketing, and practical AI & automation wired into the workflows you run every day."
        points={[
          'Strategy, design & engineering in-house — no vendor handoffs',
          'Practical AI & automation built into your stack',
          'Clear pricing, on-time delivery and ongoing support'
        ]}
        media={<HeroMedia variant="services" />}
      >
        <Link
          to="/#contact"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
        >
          Start your project
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
        <Link
          to="/solutions"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
        >
          Explore solutions
        </Link>
      </PageHeader>

      {/* Full service breakdown by category */}
      <section className="bg-slate-50 py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">What we do</p>
            <h2 className="section-title mt-5">Every service, in detail</h2>
          </Reveal>

          <div className="mt-14 space-y-8">
            {serviceCategories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Reveal
                  key={cat.id}
                  id={cat.id}
                  className="scroll-mt-28 rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
                >
                  <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-slate-950 shadow-soft">
                        <Icon size={26} />
                      </span>
                      <div>
                        <h3 className="text-2xl font-semibold text-brand-dark">{cat.label}</h3>
                        <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-600">{cat.description}</p>
                      </div>
                    </div>
                    <Link
                      to="/#contact"
                      className="inline-flex flex-shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
                    >
                      Get a quote
                      <ArrowUpRight size={15} />
                    </Link>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {cat.services.map((service) => (
                      <div
                        key={service.title}
                        className="group rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition hover:border-brand-amber/40 hover:bg-white hover:shadow-soft"
                      >
                        <h4 className="text-sm font-semibold text-brand-dark">{service.title}</h4>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{service.description}</p>
                      </div>
                    ))}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </div>
  );
}

export default Services;
