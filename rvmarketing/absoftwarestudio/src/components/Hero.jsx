import { ArrowRight, Play, Star, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Container from './Container';

const stats = [
  { label: 'Projects delivered', value: '4,500+' },
  { label: 'Years in business', value: '18+' },
  { label: 'Client retention', value: '96%' },
  { label: 'Avg. revenue growth', value: '3.2×' }
];

// Four flagship services the hero slowly cycles through, in priority order.
// Tech icons use the Simple Icons CDN (same approach as the rest of the site).
const slides = [
  {
    name: 'E-commerce',
    lead: 'E-commerce stores built to',
    accent: 'sell more.',
    description: 'Conversion-focused Shopify, WooCommerce, Wix and Squarespace builds and headless storefronts — wired into your payments, inventory and marketing stack, with AI-powered product recommendations, search and support.',
    tech: [
      { label: 'Shopify', slug: 'shopify', color: '7AB55C' },
      { label: 'WooCommerce', slug: 'woocommerce', color: '96588A' },
      { label: 'Wix', slug: 'wix', color: '0C6EFC' },
      { label: 'Squarespace', slug: 'squarespace', color: '111111' },
      { label: 'PrestaShop', slug: 'prestashop', color: 'DF0067' },
      { label: 'BigCommerce', slug: 'bigcommerce', color: '121118' }
    ]
  },
  {
    id: 'ai',
    name: 'AI Services & Automation',
    lead: 'AI & automation that',
    accent: 'pays for itself.',
    description: 'AI for e-commerce — smart search, recommendations, catalogue enrichment and 24/7 support agents — plus workflow automation across n8n, Zapier and Make, CRM and ERP intelligence, email automation, AI data enrichment and custom AI agents built on your own data.',
    tech: [
      { label: 'Gemini', slug: 'googlegemini', color: '8E75B2' },
      { label: 'Perplexity', slug: 'perplexity', color: '1FB8CD' },
      { label: 'Zapier', slug: 'zapier', color: 'FF4F00' },
      { label: 'Python', slug: 'python', color: '3776AB' },
      { label: 'HubSpot', slug: 'hubspot', color: 'FF7A59' },
      { label: 'Shopify', slug: 'shopify', color: '7AB55C' }
    ]
  },
  {
    name: 'Custom Solutions',
    lead: 'Custom software built around',
    accent: 'your business.',
    description: 'When off-the-shelf tools fall short, we build custom industry solutions — healthcare, restaurant-chain management, school management, manufacturing and real-estate platforms — with AI and automation built in where it adds real value.',
    tech: [
      { label: 'Python', slug: 'python', color: '3776AB' },
      { label: 'Laravel', slug: 'laravel', color: 'FF2D20' },
      { label: 'React', slug: 'react', color: '61DAFB' },
      { label: 'Node.js', slug: 'nodedotjs', color: '5FA04E' },
      { label: 'Next.js', slug: 'nextdotjs', color: '111111' },
      { label: 'PostgreSQL', slug: 'postgresql', color: '4169E1' }
    ]
  },
  {
    name: 'CRM & Marketing Automation',
    lead: 'CRM & marketing automation that',
    accent: 'scales revenue.',
    description: 'Zoho, HubSpot, Odoo and Mailchimp set up around your funnel — automating sales, lead nurturing and email, with AI lead scoring, copywriting and automated follow-ups.',
    tech: [
      { label: 'Zoho', slug: 'zoho', color: '226DB4' },
      { label: 'HubSpot', slug: 'hubspot', color: 'FF7A59' },
      { label: 'Odoo ERP', slug: 'odoo', color: '714B67' },
      { label: 'Mailchimp', slug: 'mailchimp', color: 'FFB81C' },
      { label: 'Brevo', slug: 'brevo', color: '0B996E' },
      { label: 'Zapier', slug: 'zapier', color: 'FF4F00' }
    ]
  },
  {
    name: 'SEO, GEO, Social & PPC',
    lead: 'SEO, GEO and paid campaigns that',
    accent: 'get you found.',
    description: 'Technical SEO plus AI-era GEO and answer-engine optimization, so you surface in Google, ChatGPT, Gemini and Perplexity — with organic and paid social across Meta, LinkedIn and Instagram, and Google Ads managed to clear ROAS targets.',
    tech: [
      { label: 'Google Ads', slug: 'googleads', color: '4285F4' },
      { label: 'Semrush', slug: 'semrush', color: 'FF642D' },
      { label: 'Gemini', slug: 'googlegemini', color: '8E75B2' },
      { label: 'Perplexity', slug: 'perplexity', color: '1FB8CD' },
      { label: 'Meta Ads', slug: 'meta', color: '0467DF' },
      { label: 'Instagram', slug: 'instagram', color: 'E4405F' }
    ]
  }
];

const SLIDE_MS = 8500;

function Hero() {
  const [active, setActive] = useState(0);

  // Slow auto-advance; respect reduced-motion and pause when the tab is hidden.
  useEffect(() => {
    const reduce = typeof window !== 'undefined'
      && window.matchMedia
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setActive((a) => (a + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  const slide = slides[active];

  return (
    <section className="surface-dark relative overflow-hidden">
      {/* glow blobs */}
      <div className="glow-amber animate-floaty pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full opacity-60" />
      <div className="glow-amber pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full opacity-40" />
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.07]" />

      <Container className="relative grid gap-16 pb-24 pt-36 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        {/* Left — content */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-amber-200 backdrop-blur">
            <Star size={14} className="fill-brand-gold text-brand-gold" />
            Technology services &amp; industry solutions · since 2007
          </span>

          {/* Rotating service headline */}
          <div key={active} className="animate-fadeIn min-h-[238px] sm:min-h-[230px] lg:min-h-[250px]">
            <h1 className="mt-7 text-4xl font-semibold leading-[1.14] text-white sm:text-5xl lg:text-[3.4rem]">
              {slide.lead}{' '}
              <span className="text-gradient-amber">{slide.accent}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-300">
              {slide.description}
            </p>
          </div>

          {/* Slide indicators */}
          <div className="mt-6 flex items-center gap-2.5" role="tablist" aria-label="Featured services">
            {slides.map((s, i) => (
              <button
                key={s.name}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={s.name}
                onClick={() => setActive(i)}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  i === active ? 'w-8 bg-gradient-to-r from-brand-amber to-brand-gold' : 'w-2.5 bg-white/25 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
            >
              Start your project
              <ArrowRight size={16} className="transition group-hover:translate-x-1" />
            </Link>
            <Link
              to="/case-studies"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
            >
              <Play size={15} />
              View our work
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-gold" /> Clutch 4.8★
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-gold" /> Google 4.1★
            </span>
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={16} className="text-brand-gold" /> Upwork Top Rated
            </span>
          </div>
        </div>

        {/* Right — tech stack card, synced to the active slide */}
        <div className="relative">
          <div className="animate-floaty rounded-[32px] border border-white/12 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl">
            <div key={active} className="animate-fadeIn">
              <div className="flex items-center justify-between rounded-2xl bg-white/[0.05] px-4 py-3">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Featured service</p>
                  <p className="truncate text-sm font-semibold text-white">{slide.name}</p>
                </div>
                <span className="flex-shrink-0 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-amber-200">
                  {active + 1} / {slides.length}
                </span>
              </div>

              <p className="mt-5 text-xs text-slate-400">Tech stack we build with</p>
              <div className="mt-3 grid grid-cols-2 gap-3">
                {slide.tech.map((t) => (
                  <div key={t.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
                    <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-white">
                      <img
                        src={`/icons/${t.slug}-${t.color}.svg`}
                        alt={`${t.label} logo`}
                        className="h-6 w-6"
                        loading="lazy"
                        width="24"
                        height="24"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    </span>
                    <span className="truncate text-sm font-medium text-slate-200">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
              {stats.map((stat) => (
                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-2xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* fade into the page background */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-page" />
    </section>
  );
}

export default Hero;
