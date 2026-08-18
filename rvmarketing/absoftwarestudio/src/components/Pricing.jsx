import { useState } from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';

/**
 * Pricing, grouped the way microworldmeta.com/pricing-plans presents it: one
 * block of tiers per service line rather than a single ladder, because an
 * e-commerce build and an AI pilot are not points on the same scale.
 *
 * Tabs instead of one long stacked page — four services x four tiers is
 * sixteen cards, and stacking them buries the last one.
 *
 * Every tier after the first opens with "Everything in <previous>", so the
 * reader never has to diff two lists in their head.
 */

const PLANS = [
  {
    id: 'ecommerce',
    label: 'E-commerce',
    blurb: 'Shopify, WooCommerce and headless storefronts — built to sell, not just to launch.',
    tiers: [
      {
        name: 'Basic',
        price: '$1,499',
        cadence: 'one-time',
        summary: 'A clean, fast store on a proven theme.',
        features: [
          'Up to 10 pages / 50 products',
          'Theme setup & brand styling',
          'Payments, shipping & tax config',
          'Mobile-first responsive build',
          '30 days post-launch support'
        ]
      },
      {
        name: 'Lite',
        price: '$3,499',
        cadence: 'one-time',
        summary: 'A custom look and the integrations a real catalogue needs.',
        features: [
          'Custom homepage & PDP design',
          'Up to 500 products, bulk import',
          'Email & review app integration',
          'Speed and Core Web Vitals pass',
          '90 days support'
        ]
      },
      {
        name: 'Premium',
        price: '$7,499',
        cadence: 'one-time',
        popular: true,
        summary: 'Fully bespoke storefront with the back office wired in.',
        features: [
          'Bespoke UX across the funnel',
          'ERP / CRM / inventory sync',
          'Subscriptions or B2B pricing',
          'Multi-currency & multi-language',
          'Analytics & conversion tracking',
          '6 months support'
        ]
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        cadence: 'quoted per scope',
        summary: 'Headless, multi-store or migration at scale.',
        features: [
          'Headless (Hydrogen / Next.js)',
          'Replatform & data migration',
          'Custom checkout & apps',
          'Dedicated team + SLA',
          'Ongoing optimisation retainer'
        ]
      }
    ]
  },
  {
    id: 'software',
    label: 'Custom Software',
    blurb: 'Web apps, portals and internal tools that replace the spreadsheet holding everything together.',
    tiers: [
      {
        name: 'Basic',
        price: '$4,500',
        cadence: 'one-time',
        summary: 'A focused internal tool or MVP.',
        features: [
          'Discovery & clickable prototype',
          'Single-role web application',
          'Auth, roles & audit trail',
          'Cloud deployment & handover',
          '30 days support'
        ]
      },
      {
        name: 'Lite',
        price: '$9,500',
        cadence: 'one-time',
        summary: 'A multi-user product with real workflows.',
        features: [
          'Multi-role permissions',
          'Third-party API integrations',
          'Reporting & exports',
          'Automated test suite',
          '90 days support'
        ]
      },
      {
        name: 'Premium',
        price: '$18,000',
        cadence: 'one-time',
        popular: true,
        summary: 'A platform your operation runs on.',
        features: [
          'Everything in Lite',
          'Custom dashboards & BI',
          'Payment / billing workflows',
          'Mobile-responsive PWA',
          'CI/CD pipeline & staging',
          '6 months support'
        ]
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        cadence: 'quoted per scope',
        summary: 'Long-run product engineering with a dedicated squad.',
        features: [
          'Dedicated engineering team',
          'Architecture & security review',
          'Legacy system modernisation',
          'SLA-backed support',
          'Quarterly roadmap planning'
        ]
      }
    ]
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    blurb: 'Start with one workflow that costs you hours every week, and prove the return before scaling.',
    tiers: [
      {
        name: 'Basic',
        price: '$1,200',
        cadence: 'one-time',
        summary: 'One automation, live in weeks.',
        features: [
          'Process audit workshop',
          'One workflow automated',
          'Email or document handling',
          'Team walkthrough & docs',
          '30 days tuning'
        ]
      },
      {
        name: 'Lite',
        price: '$3,900',
        cadence: 'one-time',
        summary: 'An assistant trained on your own content.',
        features: [
          'Everything in Basic',
          'RAG chatbot on your data',
          'Website or Slack deployment',
          'Guardrails & fallback to human',
          '90 days tuning'
        ]
      },
      {
        name: 'Premium',
        price: '$8,900',
        cadence: 'one-time',
        popular: true,
        summary: 'Several processes automated and measured.',
        features: [
          'Everything in Lite',
          'Up to 5 automated workflows',
          'CRM / ERP / helpdesk hooks',
          'Custom model evaluation',
          'Savings dashboard',
          '6 months tuning'
        ]
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        cadence: 'quoted per scope',
        summary: 'AI across the business, governed properly.',
        features: [
          'Private / on-premise models',
          'Data governance & compliance',
          'Fine-tuning on your corpus',
          'Staff enablement programme',
          'Dedicated AI engineer'
        ]
      }
    ]
  },
  {
    id: 'care',
    label: 'Care Plans',
    blurb: 'Monthly cover once you are live — updates, monitoring and a team that already knows your build.',
    monthly: true,
    tiers: [
      {
        name: 'Basic',
        price: '$149',
        cadence: 'per month',
        summary: 'Keep the lights on.',
        features: [
          'Managed hosting & backups',
          'Security patches',
          'Uptime monitoring',
          '2 hours of changes / month',
          'Email support'
        ]
      },
      {
        name: 'Lite',
        price: '$349',
        cadence: 'per month',
        summary: 'Steady small improvements.',
        features: [
          'Everything in Basic',
          '6 hours of changes / month',
          'Monthly performance report',
          'Content & product updates',
          'Priority email support'
        ]
      },
      {
        name: 'Premium',
        price: '$749',
        cadence: 'per month',
        popular: true,
        summary: 'An extension of your team.',
        features: [
          'Everything in Lite',
          '16 hours of work / month',
          'Conversion & SEO reviews',
          'Quarterly roadmap call',
          'Slack channel, 4h response'
        ]
      },
      {
        name: 'Enterprise',
        price: 'Custom',
        cadence: 'per month',
        summary: 'Cover that matches your uptime promises.',
        features: [
          'Dedicated account team',
          'Custom SLA & response times',
          '24/7 on-call escalation',
          'Staging & release management',
          'Security & compliance reporting'
        ]
      }
    ]
  }
];

const FAQS = [
  {
    q: 'Are these prices fixed?',
    a: 'They are honest starting points for the scope described. After a short discovery call we send a fixed-price proposal — no hourly surprises.'
  },
  {
    q: 'What if my project spans two of these?',
    a: 'Most do. A store with an AI support agent, for example, is quoted as one combined project rather than two invoices.'
  },
  {
    q: 'How do payments work?',
    a: 'Project work is milestone-based, typically 40% to start and the balance across agreed deliverables. Care plans are billed monthly and can be cancelled with 30 days notice.'
  },
  {
    q: 'Who owns the code?',
    a: 'You do — in full, on final payment, in your own repository. No licence fees and no lock-in to us.'
  }
];

function TierCard({ tier, delay }) {
  return (
    <Reveal
      delay={delay}
      className={`relative flex h-full flex-col rounded-[28px] border p-7 transition duration-300 hover:-translate-y-1.5 ${
        tier.popular
          ? 'border-brand-amber/50 bg-white shadow-premium ring-1 ring-brand-amber/20'
          : 'border-slate-200 bg-white shadow-soft hover:shadow-premium'
      }`}
    >
      {tier.popular && (
        <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg">
          <Sparkles size={12} /> Most popular
        </span>
      )}

      <h3 className="text-lg font-semibold text-brand-dark">{tier.name}</h3>
      <p className="mt-1 text-sm leading-6 text-slate-500">{tier.summary}</p>

      <div className="mt-6 flex items-baseline gap-2">
        <span className="text-4xl font-semibold tracking-tight text-brand-dark">{tier.price}</span>
        <span className="text-sm text-slate-500">{tier.cadence}</span>
      </div>

      <ul className="mt-7 flex-1 space-y-3 text-sm leading-6 text-slate-600">
        {tier.features.map((feature) => (
          <li key={feature} className="flex gap-2.5">
            <Check size={16} className="mt-1 flex-shrink-0 text-brand-amber" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        to="/#contact"
        className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition ${
          tier.popular
            ? 'bg-gradient-to-r from-brand-amber to-brand-gold text-white hover:shadow-lg'
            : 'border border-slate-300 text-brand-dark hover:border-brand-amber hover:text-brand-amber'
        }`}
      >
        {tier.price === 'Custom' ? 'Request a quote' : 'Get started'}
        <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
      </Link>
    </Reveal>
  );
}

function Pricing() {
  const [active, setActive] = useState(PLANS[0].id);
  const plan = PLANS.find((p) => p.id === active) || PLANS[0];

  return (
    <section className="py-16">
      <Container>
        {/* Service switcher — keyed by plan id so the cards remount and
            re-run their reveal animation on every change. */}
        <div className="flex flex-wrap justify-center gap-2.5">
          {PLANS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(p.id)}
              aria-pressed={active === p.id}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition duration-300 ${
                active === p.id
                  ? 'bg-brand-dark text-white shadow-premium'
                  : 'border border-slate-200 bg-white text-slate-600 hover:border-brand-amber hover:text-brand-amber'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <Reveal key={`${plan.id}-blurb`} className="mx-auto mt-8 max-w-2xl text-center">
          <p className="text-base leading-8 text-slate-600">{plan.blurb}</p>
        </Reveal>

        <div key={plan.id} className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {plan.tiers.map((tier, i) => (
            <TierCard key={`${plan.id}-${tier.name}`} tier={tier} delay={i * 90} />
          ))}
        </div>

        <Reveal className="mt-10 rounded-[28px] border border-slate-200 bg-page p-7 text-center">
          <p className="text-sm leading-7 text-slate-600">
            Prices are in USD and exclude applicable taxes. Not sure which fits?
            Tell us the outcome you need and we will scope it —{' '}
            <Link to="/#contact" className="font-semibold text-brand-amber hover:underline">
              book a free consultation
            </Link>
            .
          </p>
        </Reveal>

        {/* A pricing page without these questions just sends people to email. */}
        <div className="mt-16">
          <h3 className="text-center text-2xl font-semibold text-brand-dark">
            Questions we get asked before signing
          </h3>
          <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
            {FAQS.map((item, i) => (
              <Reveal
                key={item.q}
                delay={i * 70}
                className="rounded-[24px] border border-slate-200 bg-white p-6 shadow-soft"
              >
                <p className="text-sm font-semibold text-brand-dark">{item.q}</p>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.a}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Pricing;
