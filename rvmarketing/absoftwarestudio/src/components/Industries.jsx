import {
  ShoppingBag, Shirt, HeartPulse, Stethoscope, GraduationCap, Building2,
  Landmark, Cloud, Plane, UtensilsCrossed, Sparkles, Dumbbell
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';

const industries = [
  { name: 'E-commerce & Retail', description: 'High-converting stores and omnichannel experiences.', icon: ShoppingBag },
  { name: 'Fashion & Apparel', description: 'Lookbook storefronts built to sell collections.', icon: Shirt },
  { name: 'Health & Wellness', description: 'Trusted, compliant experiences for wellness brands.', icon: HeartPulse },
  { name: 'Healthcare & MedTech', description: 'Secure platforms and apps for care providers.', icon: Stethoscope },
  { name: 'Education & E-learning', description: 'Course platforms and LMS builds learners love.', icon: GraduationCap },
  { name: 'Real Estate', description: 'Listing portals with rich search and lead capture.', icon: Building2 },
  { name: 'Finance & FinTech', description: 'Secure, data-driven products and dashboards.', icon: Landmark },
  { name: 'SaaS & Technology', description: 'Scalable web apps, MVPs and product UIs.', icon: Cloud },
  { name: 'Travel & Hospitality', description: 'Booking-ready sites that turn browsers into guests.', icon: Plane },
  { name: 'Food & Beverage', description: 'Tasty menus, ordering and delivery flows.', icon: UtensilsCrossed },
  { name: 'Beauty & Cosmetics', description: 'Conversion-first beauty commerce and brand sites.', icon: Sparkles },
  { name: 'Fitness & Sports', description: 'Memberships, booking and content platforms.', icon: Dumbbell }
];

function Industries() {
  return (
    <section id="industries" className="py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Industries we serve</p>
          <h2 className="section-title mt-5">
            Deep expertise across nearly every sector
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            From e-commerce to healthcare, finance to education — we arrive understanding your
            customers, not just your brief, so the work fits the way your market actually behaves.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <Reveal
                key={industry.name}
                delay={(i % 4) * 70}
                className="group relative overflow-hidden rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-amber/40 hover:shadow-premium"
              >
                <div className="absolute inset-x-0 -top-px h-1 scale-x-0 bg-gradient-to-r from-brand-amber to-brand-gold transition-transform duration-300 group-hover:scale-x-100" />
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber/15 to-brand-gold/10 text-amber-600 transition group-hover:from-brand-amber group-hover:to-brand-gold group-hover:text-slate-950">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-base font-semibold text-brand-dark">{industry.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{industry.description}</p>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
          >
            Don't see your industry? Let's talk
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export default Industries;
