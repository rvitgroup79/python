import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';

function CtaBanner() {
  return (
    <section className="py-12">
      <Container>
        <Reveal className="surface-dark relative overflow-hidden rounded-[40px] px-8 py-16 shadow-premium sm:px-14">
          <div className="glow-amber pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-50" />
          <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.06]" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-amber-300">
                Ready to grow online?
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">
                Launch a premium digital presence that turns visitors into customers.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-slate-300">
                Tell us where you want to be in 6 months. We'll show you exactly how to get there.
              </p>
            </div>

            <Link
              to="/#contact"
              className="group inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
            >
              Contact our team
              <ArrowRight size={18} className="transition group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default CtaBanner;
