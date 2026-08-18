import { CalendarCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';

function SolutionsCta() {
  return (
    <section className="py-12">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[40px] border border-slate-200 bg-white px-8 py-16 shadow-premium sm:px-14">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-brand-amber/20 to-brand-gold/10 blur-2xl" />
          <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">Let's build</p>
              <h2 className="section-title mt-5 max-w-3xl">
                Need Software Built Around Your Business?
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600">
                Whether you're managing restaurant locations, healthcare operations, recruitment
                workflows, lending processes, ecommerce operations, or complex internal systems,
                we can help design and build the right solution.
              </p>
            </div>

            <Link
              to="/#contact"
              className="group inline-flex flex-shrink-0 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-8 py-4 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
            >
              <CalendarCheck size={18} />
              Book A Consultation
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default SolutionsCta;
