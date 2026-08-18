import { Award, CalendarCheck, Eye, Handshake, Layers, ShieldCheck } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';

const features = [
  { title: 'Senior, experienced team', description: 'Strategists, designers and developers who have shipped polished products for nearly two decades.', icon: Award },
  { title: 'On-time delivery', description: 'Clear milestones and disciplined execution keep every launch on schedule.', icon: CalendarCheck },
  { title: 'Transparent pricing', description: 'Fair, scoped packages with no hidden fees — confidence from discovery to deployment.', icon: Eye },
  { title: 'Dedicated support', description: 'Responsive account management and technical support long after launch day.', icon: Handshake },
  { title: 'Scalable solutions', description: 'Built to grow with you — from early-stage brands to enterprise systems.', icon: Layers },
  { title: 'Result-driven approach', description: 'Every decision is anchored to measurable traffic, conversions and customer value.', icon: ShieldCheck }
];

function WhyChooseUs() {
  return (
    <section className="bg-white py-24">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <p className="eyebrow">Why choose us</p>
          <h2 className="section-title mt-5">
            A trusted digital partner for ambitious, fast-moving teams
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
            We combine strategic planning, polished design and technical excellence so every
            digital experience performs beautifully across devices, channels and audiences.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
              <p className="text-3xl font-semibold text-gradient-amber">96%</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">Client retention</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
              <p className="text-3xl font-semibold text-gradient-amber">4.8★</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">Average rating</p>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <Reveal
                key={feature.title}
                delay={(i % 2) * 90}
                className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-amber/40 hover:shadow-soft"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber/15 to-brand-gold/10 text-amber-600 transition group-hover:from-brand-amber group-hover:to-brand-gold group-hover:text-slate-950">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-brand-dark">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{feature.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
