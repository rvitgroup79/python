import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Target,
  Lightbulb,
  Wrench,
  TrendingUp,
  Quote,
  Check
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import CtaBanner from '../components/CtaBanner';
import Container from '../components/Container';
import Reveal from '../components/Reveal';

// Detailed, end-to-end case studies told as a story: the challenge we inherited,
// how we approached it, what we built, and the measurable outcome it drove.
const caseStudies = [
  {
    id: 'oaknorth',
    sector: 'Finance · Custom Platform',
    name: 'OakNorth',
    url: 'https://www.oaknorth.co.uk/',
    summary:
      'A digital lending and banking experience engineered for speed, security and scale — built to handle complex financial products behind a clean, trustworthy interface.',
    challenge:
      'Complex financial products were trapped behind a slow, hard-to-navigate interface. Onboarding leaked applicants, and the data teams needed live dashboards rather than overnight reports.',
    approach:
      'We mapped the full customer journey, rebuilt onboarding as a guided multi-step flow, and designed a component system that keeps every product page fast and consistent.',
    solution:
      'A secure, scalable front end backed by data-rich dashboards — instrumented end to end so the business can see exactly where customers convert and where they stall.',
    results: [
      { value: '2.4×', label: 'Faster onboarding completion' },
      { value: '99.9%', label: 'Platform uptime' },
      { value: '–38%', label: 'Drop-off during signup' }
    ],
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'AWS'],
    quote: {
      text: 'They shipped a platform our customers trust and our data team finally loves.',
      author: 'Product Lead, OakNorth'
    }
  },
  {
    id: 'serhant',
    sector: 'Real Estate',
    name: 'Serhant',
    url: 'https://serhant.com/',
    summary:
      'A luxury real-estate platform that turns browsing into leads — immersive listings, bold brand storytelling and conversion-focused journeys throughout.',
    challenge:
      'A premium brand needed a digital home that matched its reputation — immersive enough to sell luxury property, yet fast and built to convert casual browsers into qualified leads.',
    approach:
      'We led with brand storytelling, then engineered rich listing experiences and wired lead capture directly into the CRM so the sales team acts on intent in real time.',
    solution:
      'Immersive listings, premium brand design and conversion journeys that move visitors from first scroll to booked conversation without friction.',
    results: [
      { value: '+63%', label: 'Qualified lead volume' },
      { value: '3.1×', label: 'Listing engagement' },
      { value: '–45%', label: 'Bounce on key pages' }
    ],
    stack: ['Next.js', 'Tailwind CSS', 'HubSpot CRM', 'Vercel'],
    quote: {
      text: 'Our site finally feels as premium as the properties we sell — and it actually books meetings.',
      author: 'Marketing Director, Serhant'
    }
  },
  {
    id: 'convr',
    sector: 'AI · Insurance',
    name: 'Convr',
    url: 'https://convr.com/',
    summary:
      'AI-driven underwriting automation — Python microservices and machine-learning pipelines that turn documents and data into faster, smarter insurance decisions.',
    challenge:
      'Underwriters were buried in unstructured documents, making decisions slow and inconsistent. The business needed automation it could trust on regulated, high-stakes data.',
    approach:
      'We built document-intelligence pipelines and modular Python microservices, with humans kept in the loop for review so accuracy and accountability never slipped.',
    solution:
      'AI / ML automation that reads documents, extracts the signal and surfaces faster, smarter underwriting decisions at scale.',
    results: [
      { value: '5×', label: 'Faster document processing' },
      { value: '+27%', label: 'Underwriting accuracy' },
      { value: '70%', label: 'Manual review removed' }
    ],
    stack: ['Python', 'FastAPI', 'PyTorch', 'Docker', 'AWS'],
    quote: {
      text: 'They turned our document backlog into a decision engine our underwriters rely on daily.',
      author: 'Head of Engineering, Convr'
    }
  }
];

const phases = [
  { icon: Target, label: 'The challenge', key: 'challenge' },
  { icon: Lightbulb, label: 'Our approach', key: 'approach' },
  { icon: Wrench, label: 'What we built', key: 'solution' }
];

const hostOf = (raw) => {
  try {
    return new URL(raw.startsWith('http') ? raw : `https://${raw}`).hostname.replace(/^www\./, '');
  } catch {
    return raw;
  }
};

function CaseStudy() {
  return (
    <div>
      <PageHeader
        eyebrow="Case Study"
        title="How we ship work that moves the numbers"
        subtitle="A closer look at three platforms we designed, built and shipped — the challenge we inherited, the approach we took, and the measurable results that followed."
      >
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
          Browse all work
        </Link>
      </PageHeader>

      {/* Full case-study breakdown */}
      <section className="bg-slate-50 py-24">
        <Container>
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title mt-5">Every project, in detail</h2>
          </Reveal>

          <div className="mt-14 space-y-8">
            {caseStudies.map((cs) => (
              <Reveal
                key={cs.id}
                id={cs.id}
                className="scroll-mt-28 rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm sm:p-10"
              >
                <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                  <div>
                    <span className="inline-flex items-center rounded-full border border-brand-amber/20 bg-brand-amber/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-700">
                      {cs.sector}
                    </span>
                    <h3 className="mt-4 text-3xl font-semibold text-brand-dark">{cs.name}</h3>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">{cs.summary}</p>
                  </div>
                  <a
                    href={cs.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-shrink-0 items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
                  >
                    Visit {hostOf(cs.url)}
                    <ArrowUpRight size={15} />
                  </a>
                </div>

                {/* Story: challenge → approach → solution */}
                <div className="mt-8 grid gap-4 lg:grid-cols-3">
                  {phases.map((phase) => {
                    const Icon = phase.icon;
                    return (
                      <div
                        key={phase.key}
                        className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition hover:border-brand-amber/40 hover:bg-white hover:shadow-soft"
                      >
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-slate-950 shadow-soft">
                          <Icon size={20} />
                        </span>
                        <h4 className="mt-4 text-sm font-semibold uppercase tracking-wide text-brand-dark">
                          {phase.label}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-slate-600">{cs[phase.key]}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Results */}
                <div className="mt-8 rounded-2xl border border-slate-200 bg-brand-dark p-6 sm:p-8">
                  <div className="flex items-center gap-2 text-amber-300">
                    <TrendingUp size={16} />
                    <p className="text-xs font-semibold uppercase tracking-[0.18em]">The results</p>
                  </div>
                  <div className="mt-5 grid gap-6 sm:grid-cols-3">
                    {cs.results.map((r) => (
                      <div key={r.label}>
                        <p className="text-3xl font-semibold text-white sm:text-4xl">{r.value}</p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{r.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack + quote */}
                <div className="mt-8 grid gap-6 lg:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                      Tech stack
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {cs.stack.map((tech) => (
                        <li
                          key={tech}
                          className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-medium text-brand-dark"
                        >
                          <Check size={13} className="text-amber-600" />
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <figure className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                    <Quote size={20} className="text-brand-amber" />
                    <blockquote className="mt-3 text-sm leading-7 text-slate-700">
                      “{cs.quote.text}”
                    </blockquote>
                    <figcaption className="mt-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
                      {cs.quote.author}
                    </figcaption>
                  </figure>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </div>
  );
}

export default CaseStudy;
