import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

// The six things we get hired for, in the order we get hired for them.
// The spec panel on the right is driven entirely off this list.
const capabilities = [
  {
    key: 'ECOMMERCE',
    line: 'Storefronts that check out',
    stack: ['Shopify', 'WooCommerce', 'Magento', 'BigCommerce'],
    note: 'Rebuilds, replatforms and headless front-ends.'
  },
  {
    key: 'AI_AUTOMATION',
    line: 'Automation that runs unattended',
    stack: ['Python', 'n8n', 'Zapier', 'RAG agents'],
    note: 'With retries, logs and alerts — not silent failures.'
  },
  {
    key: 'CUSTOM_SOFTWARE',
    line: 'The system no SaaS sells you',
    stack: ['Django', 'FastAPI', 'Laravel', 'Node'],
    note: 'Built around your process, not the other way round.'
  },
  {
    key: 'CRM_ERP',
    line: 'Pipelines wired end to end',
    stack: ['Zoho', 'Odoo', 'HubSpot', 'Dynamics 365'],
    note: 'One record of the customer, everywhere.'
  },
  {
    key: 'MOBILE',
    line: 'Two stores, one team',
    stack: ['Swift', 'Kotlin', 'React Native', 'Flutter'],
    note: 'Shipped, reviewed and maintained after launch.'
  },
  {
    key: 'DEMAND',
    line: 'Found by humans and by models',
    stack: ['SEO', 'GEO / AEO', 'Google Ads', 'Klaviyo'],
    note: 'Technical search plus AI-era answer optimisation.'
  }
];

const stats = [
  { value: '18', unit: 'YRS', label: 'Shipping since 2007' },
  { value: '4,500', unit: '+', label: 'Projects delivered' },
  { value: '96', unit: '%', label: 'Client retention' },
  { value: '4.8', unit: '★', label: 'Clutch · 56 reviews' }
];

const ROTATE_MS = 3600;

function HeroBrutal() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;

    const id = setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      setI((v) => (v + 1) % capabilities.length);
    }, ROTATE_MS);
    return () => clearInterval(id);
  }, []);

  const cap = capabilities[i];

  return (
    <section className="b-grid relative border-b-2 border-ink bg-paper pt-[72px]">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid lg:grid-cols-[1.55fr_1fr]">
          {/* ---------- Headline ---------- */}
          <div className="border-ink px-5 py-14 sm:px-8 lg:border-r-2 lg:py-16 xl:px-12">
            <p className="b-label flex flex-wrap items-center gap-x-3 gap-y-2 text-ink/70">
              <span className="bg-ink px-2 py-1 text-paper">EST. 2007</span>
              Detroit, MI · Arden Hills, MN · Worldwide
            </p>

            <h1 className="b-display mt-9 text-[14vw] leading-[0.84] text-ink sm:text-[10vw] lg:text-[6.4vw]">
              We build
              <br />
              the machinery
              <br />
              <span className="relative inline-block">
                <span className="absolute inset-x-[-0.12em] bottom-[0.08em] top-[0.16em] -z-0 bg-volt" />
                <span className="relative z-10">behind</span>
              </span>{' '}
              the
              <br />
              business.
            </h1>

            <p className="mt-10 max-w-xl text-lg font-medium leading-8 text-ink/80">
              Commerce platforms, custom software and AI automation — engineered,
              shipped and then kept running. Four and a half thousand builds since
              2007, and not one of them came out of a template.
            </p>

            <div className="mt-11 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/#contact"
                className="b-btn bg-volt text-ink shadow-hard hover:bg-ink hover:text-volt"
              >
                Start a build →
              </Link>
              <Link
                to="/case-studies"
                className="b-btn bg-paper text-ink hover:bg-ink hover:text-paper"
              >
                See the work
              </Link>
            </div>

            <div className="b-label mt-11 flex flex-wrap items-center gap-x-6 gap-y-3 text-ink/60">
              <span>Clutch 4.8★</span>
              <span className="hidden h-3 w-px bg-ink/30 sm:block" />
              <span>Google 4.1★</span>
              <span className="hidden h-3 w-px bg-ink/30 sm:block" />
              <span>Upwork Top Rated</span>
              <span className="hidden h-3 w-px bg-ink/30 sm:block" />
              <span>DesignRush Featured</span>
            </div>
          </div>

          {/* ---------- Spec panel ---------- */}
          <div className="flex flex-col border-t-2 border-ink lg:border-t-0">
            <div className="b-label flex items-center justify-between border-b-2 border-ink bg-ink px-5 py-3.5 text-paper xl:px-7">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 animate-blink bg-volt" />
                What we do
              </span>
              <span className="text-volt">
                {String(i + 1).padStart(2, '0')} / {String(capabilities.length).padStart(2, '0')}
              </span>
            </div>

            <div
              key={cap.key}
              className="animate-fadeIn flex flex-1 flex-col justify-center px-5 py-10 xl:px-7"
            >
              <p className="b-label text-blaze">{cap.key}</p>
              <p className="b-display mt-4 text-4xl leading-[0.92] text-ink xl:text-5xl">
                {cap.line}
              </p>
              <p className="mt-5 text-base leading-7 text-ink/70">{cap.note}</p>

              <div className="mt-8 grid grid-cols-2 gap-px border-2 border-ink bg-ink">
                {cap.stack.map((tech) => (
                  <div
                    key={tech}
                    className="b-label bg-paper px-4 py-4 text-ink"
                  >
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            {/* Progress rail */}
            <div className="flex gap-px border-t-2 border-ink bg-ink" role="tablist" aria-label="Capabilities">
              {capabilities.map((c, idx) => (
                <button
                  key={c.key}
                  type="button"
                  role="tab"
                  aria-selected={idx === i}
                  aria-label={c.key.replace(/_/g, ' ')}
                  onClick={() => setI(idx)}
                  className={`h-9 flex-1 transition-colors ${
                    idx === i ? 'bg-volt' : 'bg-paper hover:bg-ink/10'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---------- Stat strip ---------- */}
      <div className="border-t-2 border-ink bg-ink">
        <div className="mx-auto grid max-w-[1600px] grid-cols-2 gap-px bg-paper/20 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-ink px-5 py-8 xl:px-12">
              <p className="b-display text-5xl text-paper xl:text-6xl">
                {s.value}
                <span className="text-volt">{s.unit}</span>
              </p>
              <p className="b-label mt-3 text-paper/55">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroBrutal;
