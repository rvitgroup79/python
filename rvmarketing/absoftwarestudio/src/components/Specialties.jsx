import { ArrowUpRight, BarChart3, Layers, ShoppingCart, Target, Rocket } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';

const specialties = [
  {
    title: 'Growth Strategy',
    description: 'We map your digital roadmap around the KPIs that move the business — revenue, retention and marketing ROI.',
    icon: BarChart3
  },
  {
    title: 'Conversion Design',
    description: 'High-impact UX, landing pages and checkout experiences engineered for clarity, trust and action.',
    icon: ArrowUpRight
  },
  {
    title: 'Commerce Engineering',
    description: 'Shopify, WooCommerce and headless storefronts with fast checkout, easy content and reliable fulfilment.',
    icon: ShoppingCart
  },
  {
    title: 'Systems Integration',
    description: 'CRM, payments, inventory and automation connected cleanly so data stays in sync across your stack.',
    icon: Layers
  },
  {
    title: 'Brand Positioning',
    description: 'Premium visual systems, messaging and digital storytelling for ambitious product brands.',
    icon: Target
  },
  {
    title: 'Launch & Support',
    description: 'Confident launches, support retainers and growth optimisation that keep your platform moving forward.',
    icon: Rocket
  }
];

function Specialties() {
  return (
    <section id="specialties" className="py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Our specialties</p>
          <h2 className="section-title mt-5">
            Strategy, engineering and growth under one roof
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            For close to two decades we have been the single team behind brands that needed
            more than a website. Strategy, design, full-stack engineering, commerce and the
            CRM automation that ties it all together live in-house — so your roadmap is owned
            end to end, not handed between vendors.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {specialties.map((item, i) => {
            const Icon = item.icon;
            return (
              <Reveal
                key={item.title}
                delay={(i % 3) * 90}
                className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-amber/40 hover:shadow-premium"
              >
                <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-amber/5 transition group-hover:bg-brand-amber/10" />
                <div className="relative inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber/15 to-brand-gold/10 text-amber-600 transition group-hover:from-brand-amber group-hover:to-brand-gold group-hover:text-slate-950">
                  <Icon size={22} />
                </div>
                <h3 className="relative mt-6 text-xl font-semibold text-brand-dark">{item.title}</h3>
                <p className="relative mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default Specialties;
