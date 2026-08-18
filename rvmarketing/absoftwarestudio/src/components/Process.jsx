import { Compass, PencilRuler, Code2, ShieldCheck, Rocket, LifeBuoy } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';

const steps = [
  { title: 'Discovery & consultation', description: 'A structured kickoff to understand your goals, users and the outcome that defines success.', icon: Compass },
  { title: 'Planning & design', description: 'Intuitive workflows, wireframes and a polished visual direction signed off before a line of code.', icon: PencilRuler },
  { title: 'Development', description: 'Scalable websites, apps and systems built on modern, proven technology stacks.', icon: Code2 },
  { title: 'Testing & QA', description: 'Performance, accessibility and reliability validated across devices and real-world conditions.', icon: ShieldCheck },
  { title: 'Launch', description: 'Confident deployment with optimised hosting, monitoring and hands-on launch support.', icon: Rocket },
  { title: 'Ongoing support', description: 'We maintain, enhance and grow your digital products under a clear, dependable SLA.', icon: LifeBuoy }
];

function Process() {
  return (
    <section id="process" className="py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">How we work</p>
          <h2 className="section-title mt-5">
            A proven process that keeps every project on track
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Six clear stages, transparent communication and no surprises — from first call to long-term partnership.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal
                key={step.title}
                delay={(index % 3) * 90}
                className="group relative rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-amber/40 hover:shadow-premium"
              >
                <span className="absolute right-7 top-7 text-5xl font-bold text-slate-100 transition group-hover:text-brand-amber/20">
                  0{index + 1}
                </span>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-dark text-white transition group-hover:bg-gradient-to-br group-hover:from-brand-amber group-hover:to-brand-gold group-hover:text-slate-950">
                  <Icon size={22} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-brand-dark">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{step.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Process;
