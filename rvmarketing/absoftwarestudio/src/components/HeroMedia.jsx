import { Sparkles } from 'lucide-react';

// Premium glass "dashboard" card for sub-page heroes — matches the homepage hero
// style (logos, stats, tags, AI note) instead of stock photography.
const VARIANTS = {
  services: {
    title: 'Technology services',
    subtitle: 'Strategy · Design · Engineering',
    stats: [['4,500+', 'Projects delivered'], ['18+', 'Years in business']],
    tagsLabel: 'What we deliver',
    tags: ['E-commerce', 'Websites', 'Custom Software', 'CRM', 'AI Automation', 'Email & SEO'],
    logosLabel: 'Stacks we build with',
    logos: [
      { slug: 'react', color: '61DAFB' },
      { slug: 'nodedotjs', color: '5FA04E' },
      { slug: 'shopify', color: '7AB55C' },
      { slug: 'wordpress', color: '21759B' },
      { slug: 'python', color: '3776AB' },
      { slug: 'zoho', color: '226DB4' }
    ]
  },
  solutions: {
    title: 'Industry solutions',
    subtitle: 'Custom-built · AI-ready · Reporting-first',
    stats: [['20+', 'Industries served'], ['100%', 'Custom-built']],
    tagsLabel: 'Industries we serve',
    tags: ['Healthcare', 'Restaurants', 'Real Estate', 'Manufacturing', 'Finance', 'Retail', 'Education', 'Logistics'],
    note: 'AI, automation & deep reporting baked into every build.'
  },
  casestudies: {
    title: 'Proven delivery',
    subtitle: 'Live work for ambitious brands',
    stats: [['4,500+', 'Projects'], ['18+', 'Years'], ['4.8★', 'Avg rating'], ['20+', 'Industries']],
    badges: ['Clutch 4.8★', 'Google 4.1★', 'Upwork Top Rated']
  }
};

function HeroMedia({ variant = 'services' }) {
  const v = VARIANTS[variant] || VARIANTS.services;
  return (
    <div className="animate-floaty relative mx-auto w-full max-w-md rounded-[32px] border border-white/12 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl lg:max-w-none">
      {/* header */}
      <div className="flex items-center gap-3 rounded-2xl bg-white/[0.05] px-4 py-3">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white">
          <img src="/favicon.svg" alt="" className="h-6 w-6" width="24" height="24" />
        </span>
        <div>
          <p className="text-base font-semibold text-white">{v.title}</p>
          <p className="text-sm text-slate-400">{v.subtitle}</p>
        </div>
      </div>

      {/* stats */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {v.stats.map(([value, label]) => (
          <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
            <p className="text-3xl font-semibold text-white">{value}</p>
            <p className="mt-1 text-sm leading-5 text-slate-400">{label}</p>
          </div>
        ))}
      </div>

      {/* tags */}
      {v.tags && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-slate-400">{v.tagsLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {v.tags.map((t) => (
              <span key={t} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-sm font-medium text-slate-200">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* logos */}
      {v.logos && (
        <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-slate-400">{v.logosLabel}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {v.logos.map((l) => (
              <span key={l.slug} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white">
                <img
                  src={`/icons/${l.slug}-${l.color}.svg`}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5"
                  loading="lazy"
                  width="20"
                  height="20"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* AI note */}
      {v.note && (
        <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-brand-amber/20 bg-brand-amber/10 px-4 py-3">
          <Sparkles size={16} className="flex-shrink-0 text-brand-gold" />
          <p className="text-sm font-medium leading-6 text-amber-100">{v.note}</p>
        </div>
      )}

      {/* rating badges */}
      {v.badges && (
        <div className="mt-4 flex flex-wrap gap-2">
          {v.badges.map((b) => (
            <span key={b} className="rounded-full border border-white/10 bg-white/[0.05] px-3.5 py-2 text-sm font-medium text-amber-200">
              {b}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export default HeroMedia;
