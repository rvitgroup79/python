import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bot,
  Building2,
  ClipboardList,
  Cloud,
  Code2,
  Compass,
  Eye,
  GraduationCap,
  Handshake,
  HeartPulse,
  Landmark,
  Layers,
  LifeBuoy,
  Lightbulb,
  Medal,
  Megaphone,
  Palette,
  Plane,
  Quote,
  RefreshCw,
  Rocket,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Target,
  ThumbsUp,
  TrendingUp,
  Trophy,
  Users,
  Zap
} from 'lucide-react';
import Container from '../components/Container';
import Reveal from '../components/Reveal';
import { FlagIN, FlagUK } from '../components/Flags';

/* ------------------------------------------------------------------ *
 * Hooks
 * ------------------------------------------------------------------ */

/** Fires once when the element scrolls into view. Used for rails + counters. */
function useInView(threshold = 0.25) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}

/** Counts up to `target` the first time it enters the viewport. */
function useCountUp(target, decimals = 0, duration = 1900) {
  const [ref, inView] = useInView(0.4);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduce =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setValue(target);
      return;
    }

    let frame;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
      else setValue(target);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, duration]);

  return [ref, decimals ? value.toFixed(decimals) : Math.round(value).toLocaleString('en-US')];
}

/** Cards visible per slide in the testimonial carousel. */
function usePerView() {
  const [perView, setPerView] = useState(1);
  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 3 : w >= 640 ? 2 : 1);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);
  return perView;
}

/* ------------------------------------------------------------------ *
 * Content — AB Software Studio
 * ------------------------------------------------------------------ */

/** Third-party ratings shown in the hero card and the reviews section. */
const RATINGS = [
  { name: 'Clutch', score: '4.8', suffix: '/5', note: 'Verified agency partner', stars: 5 },
  { name: 'Google', score: '4.1', suffix: '/5', note: 'Client satisfaction rating', stars: 4 },
  { name: 'Upwork', score: 'Top Rated', note: 'High quality and repeat work', stars: 5 },
  { name: 'DesignRush', score: 'Featured', note: 'Recommended professional service', stars: 5 }
];

const HERO_STATS = [
  { value: '18+', label: 'Years in business' },
  { value: '4,500+', label: 'Projects delivered' },
  { value: '96%', label: 'Client retention' }
];

const NUMBERS = [
  { value: 18, suffix: '+', label: 'Years in business' },
  { value: 4500, suffix: '+', label: 'Projects delivered' },
  { value: 1000, suffix: '+', label: 'Happy clients' },
  { value: 100, suffix: '+', label: 'In-house experts' },
  { value: 96, suffix: '%', label: 'Client retention' },
  { value: 3.2, suffix: '×', label: 'Avg. revenue growth', decimals: 1 }
];

const VALUES = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    body: 'We go looking for the better route — cleaner architecture, automation that earns its place, sharper execution — rather than rerunning last year’s playbook.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparency',
    body: 'Scopes you can read, timelines we actually believe, reports without the jargon. Nothing hidden in the hours, nothing surprising on the invoice.'
  },
  {
    icon: Handshake,
    title: 'Partnership',
    body: 'Treat us as part of your team. Our interest in the outcome does not expire the week after go-live.'
  },
  {
    icon: TrendingUp,
    title: 'Results',
    body: 'Shipping is the halfway mark. What we report on is what moves the business — load times, conversion, revenue, repeat customers.'
  },
  {
    icon: BadgeCheck,
    title: 'Ownership',
    body: 'The code, the designs and the data are yours. Responsibility runs end to end — when something breaks, it is our problem to solve.'
  },
  {
    icon: RefreshCw,
    title: 'Continuous improvement',
    body: 'A launch is a starting line. We keep testing and tightening so the gains stack up month after month.'
  }
];

const EXPERTS = [
  { icon: Compass, role: 'Technology consultants', blurb: 'They match the business goal to the right platform before anyone opens an editor.' },
  { icon: Code2, role: 'Developers & engineers', blurb: 'Storefronts, web apps, mobile and bespoke platforms built to hold up under load.' },
  { icon: Palette, role: 'UI/UX & brand designers', blurb: 'Screens and identities people find easy to use — and easy to trust.' },
  { icon: Megaphone, role: 'Marketing & SEO specialists', blurb: 'Organic, paid, email and CRO programmes that build on themselves each month.' },
  { icon: Bot, role: 'AI & automation experts', blurb: 'Integrations, workflows and assistants that take the repetitive work off your desk.' },
  { icon: ClipboardList, role: 'Project managers & support', blurb: 'A single person to call, holding scope, dates and quality together.' }
];

const WHY_US = [
  { icon: Award, title: 'Senior, experienced team', body: 'Strategists, designers and developers who have been shipping polished work for the better part of two decades.' },
  { icon: Layers, title: 'Everything under one roof', body: 'Sites, apps, commerce, cloud, security, CRM, marketing and support — one contract, no vendor ping-pong.' },
  { icon: Eye, title: 'Transparent pricing', body: 'Scoped packages at a fair price, no fees appearing later — you know the cost from discovery to launch.' },
  { icon: Rocket, title: 'On-time delivery', body: 'Milestones agreed up front and disciplined execution mean launch dates hold.' },
  { icon: Handshake, title: 'Long-term partner', body: '96% of our clients stay on — we look after, extend and grow what we build under a clear SLA.' },
  { icon: Users, title: 'Global client network', body: 'Startups, SMEs, agencies and enterprises across the UK, US, Australia, the Gulf and India rely on us.' }
];

const INDUSTRIES = [
  { icon: ShoppingCart, label: 'E-commerce & retail' },
  { icon: HeartPulse, label: 'Healthcare & wellness' },
  { icon: GraduationCap, label: 'Education & e-learning' },
  { icon: Building2, label: 'Real estate' },
  { icon: Landmark, label: 'Finance & fintech' },
  { icon: Cloud, label: 'SaaS & technology' },
  { icon: Plane, label: 'Travel & hospitality' },
  { icon: Rocket, label: 'Startups & D2C' }
];

const RV_HIGHLIGHTS = [
  { icon: Award, label: '18+ years experience' },
  { icon: Users, label: '100+ experts' },
  { icon: ShoppingCart, label: 'E-commerce & CMS' },
  { icon: Code2, label: 'Custom software' },
  { icon: Megaphone, label: 'Digital marketing' },
  { icon: LifeBuoy, label: 'Managed IT support' }
];

const AWARDS = [
  { icon: Trophy, title: 'Clutch verified partner', note: 'Verified agency, rated 4.8★' },
  { icon: Medal, title: 'DesignRush featured', note: 'Listed as a recommended provider' },
  { icon: BadgeCheck, title: 'Upwork Top Rated', note: 'Consistent quality, clients who come back' },
  { icon: ThumbsUp, title: 'Client satisfaction', note: '4.1★ average across Google reviews' },
  { icon: Award, title: 'Industry recognition', note: 'Listed across technology directories' }
];

const PROCESS = [
  { icon: Search, title: 'Discover', body: 'We go through the business, the systems and the data until the real bottleneck shows up.' },
  { icon: Compass, title: 'Plan & design', body: 'A roadmap in priority order and a signed-off design, both tied to what the business needs to earn.' },
  { icon: Zap, title: 'Build', body: 'Design, development and QA run in tight sprints, with one team answerable for the lot.' },
  { icon: Rocket, title: 'Launch', body: 'Deployment with hosting tuned, monitoring switched on and someone watching on the day.' },
  { icon: RefreshCw, title: 'Grow', body: 'Measure, adjust, repeat every month — then put more behind whatever is working.' }
];

/** Real, attributed client reviews (Clutch · Upwork). Never fabricated. */
const TESTIMONIALS = [
  { name: 'John Tomlinson', role: 'CEO, Equalizer Games Inc', source: 'Clutch', rating: 5, quote: 'Their expertise, reliability, and excellent communication make them a top choice.' },
  { name: 'Amrik Singh Gill', role: 'Founder & Director, Seecloud Limited', source: 'Clutch', rating: 5, quote: 'RV Technologies has consistently met or exceeded our expectations.' },
  { name: 'Wade Schroeder', role: 'CEO, Wantwire, Inc.', source: 'Clutch', rating: 5, quote: 'The team was very flexible with feedback, and they were adaptable to our requirements.' },
  { name: 'Bashar Al-Hussaini', role: 'Founder, Documentation Service', source: 'Clutch', rating: 5, quote: 'They were able to address the issues on a daily basis in a quick manner despite the time difference.' },
  { name: 'Amogh Joshi', role: 'Game Researcher, Purdue Polytechnic Institute', source: 'Clutch', rating: 5, quote: 'The project was delivered on time and the company worked hard to meet the milestones.' },
  { name: 'Rachel Adams', role: 'WordPress engagement', source: 'Upwork', rating: 5, quote: 'Always professional and excellent quality of work! A pleasure to work with the entire team. Very quickly fixed the issues with the site. Will hire again 100%!' },
  { name: 'Kevin Murphy', role: 'Shopify customer accounts', source: 'Upwork', rating: 5, quote: 'Deep knowledge of Shopify — handled complex fixes quickly and has been a tremendous help to our development projects.' },
  { name: 'Victoria Hughes', role: 'iOS & Android app', source: 'Upwork', rating: 5, quote: 'Easy to work with, understands your ideas clearly, communicates well, delivers on time, and shows great attention to detail.' },
  { name: 'Megan Carter', role: 'WordPress migration', source: 'Upwork', rating: 5, quote: 'The site transfer was completed quickly and accurately with all modifications finished as required. Always a pleasure to work with this dedicated team! A+' }
];

const SOURCE_STYLES = {
  Clutch: 'bg-[#17313B]/10 text-[#17313B]',
  Google: 'bg-blue-50 text-blue-600',
  Upwork: 'bg-[#14A800]/10 text-[#14A800]'
};

/* ------------------------------------------------------------------ *
 * Small building blocks
 * ------------------------------------------------------------------ */

function SectionHeading({ eyebrow, title, children, align = 'left' }) {
  const centered = align === 'center';
  return (
    <Reveal className={centered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-5">{title}</h2>
      {children && (
        <p className={`mt-5 text-base leading-8 text-slate-600 ${centered ? 'mx-auto max-w-2xl' : ''}`}>
          {children}
        </p>
      )}
    </Reveal>
  );
}

function Stars({ count = 5 }) {
  return (
    <span className="flex items-center gap-0.5" aria-label={`${count} out of 5`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={12}
          className={i < count ? 'fill-brand-gold text-brand-gold' : 'fill-slate-200 text-slate-200'}
        />
      ))}
    </span>
  );
}

function Counter({ value, suffix, label, decimals = 0, delay = 0 }) {
  const [ref, current] = useCountUp(value, decimals);
  return (
    <Reveal
      delay={delay}
      className="about-ring group rounded-[28px] border border-slate-200 bg-white/80 p-7 text-center shadow-sm backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:shadow-premium"
    >
      <p ref={ref} className="text-4xl font-semibold tracking-tight text-brand-dark sm:text-[2.75rem]">
        <span className="text-gradient-amber">{current}</span>
        <span className="text-amber-500">{suffix}</span>
      </p>
      <p className="mt-3 text-sm font-medium leading-6 text-slate-500">{label}</p>
    </Reveal>
  );
}

/** Auto-advancing, pausable testimonial carousel. */
function TestimonialCarousel() {
  const perView = usePerView();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const maxIndex = Math.max(0, TESTIMONIALS.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 5200);
    return () => clearInterval(id);
  }, [paused, maxIndex]);

  return (
    <div
      className="mt-14"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="overflow-hidden">
        <div
          className="about-track flex"
          style={{ transform: `translateX(-${safeIndex * (100 / perView)}%)` }}
        >
          {TESTIMONIALS.map((t) => (
            <div
              key={`${t.name}-${t.quote.slice(0, 12)}`}
              className="shrink-0 px-3"
              style={{ flexBasis: `${100 / perView}%` }}
            >
              <figure className="about-ring flex h-full flex-col rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition duration-500 hover:-translate-y-1.5 hover:shadow-premium">
                <Quote size={26} className="text-amber-400" />
                <blockquote className="mt-4 flex-1 text-sm leading-7 text-slate-600">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5">
                  <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-amber to-brand-gold text-sm font-semibold text-white">
                    {t.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-brand-dark">{t.name}</span>
                    <span className="block truncate text-xs text-slate-500">{t.role}</span>
                  </span>
                  <span className="flex flex-shrink-0 flex-col items-end gap-1.5">
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${SOURCE_STYLES[t.source]}`}>
                      {t.source}
                    </span>
                    <Stars count={t.rating} />
                  </span>
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-9 flex items-center justify-center gap-2.5">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Go to review ${i + 1}`}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === safeIndex ? 'w-9 bg-gradient-to-r from-brand-amber to-brand-gold' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Page
 * ------------------------------------------------------------------ */

function About() {
  const [processRef, processIn] = useInView(0.3);

  useEffect(() => {
    document.title = 'About Us — AB Software Studio | Web, Apps, Cloud & Digital Growth';
  }, []);

  // One-section-per-screen: turn the document into a vertical scroll-snap
  // container while this page is mounted, then restore on unmount.
  useEffect(() => {
    const el = document.documentElement;
    const prevType = el.style.scrollSnapType;
    const prevPad = el.style.scrollPaddingTop;
    el.style.scrollSnapType = 'y mandatory';
    el.style.scrollPaddingTop = '0px';
    return () => {
      el.style.scrollSnapType = prevType;
      el.style.scrollPaddingTop = prevPad;
    };
  }, []);

  return (
    <div className="overflow-x-hidden">
      {/* ============================================================
          1 — Premium hero
      ============================================================ */}
      <section className="relative flex min-h-screen snap-start snap-always flex-col justify-center overflow-hidden border-b border-slate-200 bg-gradient-to-b from-white to-slate-50">
        {/* soft accent blobs — same treatment as the home hero */}
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />

        <Container className="relative grid items-center gap-14 pb-24 pt-36 text-left lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="max-w-3xl">
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-amber-700 shadow-sm">
                <Sparkles size={14} className="fill-amber-500 text-amber-500" />
                About us
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-7 text-4xl font-semibold leading-[1.14] text-slate-900 sm:text-5xl lg:text-[3.4rem]">
                Your business.{' '}
                <span className="text-gradient-amber">One technology partner.</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600">
                AB Software Studio is the all-in-one digital &amp; IT brand of{' '}
                <span className="font-semibold text-slate-900">RV Technologies Softwares Pvt. Ltd.</span>,
                building for growing businesses since 2007. E-commerce, custom software, apps,
                cloud, security, CRM and marketing all sit in one team — so the plan, the build
                and the numbers afterwards come from the same people.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-9 flex flex-col justify-start gap-4 sm:flex-row">
                <Link
                  to="/services"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-amber-600/20 transition hover:shadow-amber-600/40"
                >
                  Explore our services
                  <ArrowRight size={16} className="transition group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/#contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:border-amber-400 hover:text-amber-700"
                >
                  Book a consultation
                </Link>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-10 flex flex-wrap items-center justify-start gap-x-6 gap-y-3 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} className="text-amber-600" /> Clutch 4.8★
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} className="text-amber-600" /> Google 4.1★
                </span>
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} className="text-amber-600" /> Upwork Top Rated
                </span>
                <span className="inline-flex items-center gap-2">
                  <FlagUK className="h-3.5 w-5" />
                  <FlagIN className="h-3.5 w-5" />
                  UK &amp; India
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right — "At a glance" card */}
          <Reveal delay={320} className="relative">
            <div className="pointer-events-none absolute -right-6 -top-8 h-48 w-48 rounded-full bg-amber-200/50 blur-3xl" />
            <div className="relative rounded-[32px] border border-slate-200 bg-white/85 p-7 shadow-xl shadow-slate-900/[0.06] backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between gap-4">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                  At a glance
                </p>
                <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                  Since 2007
                </span>
              </div>

              <div className="mt-6 divide-y divide-slate-200">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label} className="flex items-baseline justify-between gap-4 py-4">
                    <span className="text-sm text-slate-600">{stat.label}</span>
                    <span className="text-xl font-semibold text-brand-dark">{stat.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-200 pt-5 text-sm text-slate-500">
                <FlagUK className="h-3.5 w-5" />
                <FlagIN className="h-3.5 w-5" />
                Registered in the UK &amp; India
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* ============================================================
          11 — Powered by RV Technologies
      ============================================================ */}
      <section className="flex min-h-screen snap-start flex-col justify-center bg-white py-24 lg:py-32">
        <Container>
         <div className="grid gap-12 rounded-[36px] border border-amber-200 bg-gradient-to-br from-amber-50 to-white p-8 shadow-sm sm:p-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16 lg:p-14">
          {/* Left — heading + highlights (sticky) */}
          <Reveal className="lg:sticky lg:top-28">
            <h2 className="text-3xl font-semibold leading-tight text-brand-dark sm:text-4xl lg:text-[2.75rem]">
              Your Goals. <span className="text-gradient-amber">Our Commitment.</span>
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              Strategy, consulting, and execution — all under one experienced technology ecosystem.
            </p>

            <div className="mt-8 space-y-3">
              {[
                { icon: Layers, text: 'Consulting, engineering & delivery in one accountable team' },
                { icon: ShieldCheck, text: 'Nearly two decades of enterprise-grade experience' },
                { icon: Handshake, text: 'A single long-term partner, from strategy to support' }
              ].map((h) => (
                <div key={h.text} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                    <h.icon size={16} />
                  </span>
                  <p className="text-sm leading-7 text-slate-600">{h.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right — vertical numbered stepper, same words */}
          <Reveal delay={120}>
            {[
              {
                no: 1,
                label: 'A global ecosystem',
                body: 'AB Software Studio is supported by a well-established global technology ecosystem with nearly two decades of experience in digital transformation, custom software development, and enterprise technology solutions. While you collaborate directly with AB Software Studio for strategy, planning, and business consulting, every recommendation is backed by the technical capabilities and delivery expertise of RV Technologies Softwares Pvt. Ltd., an international software development company serving clients worldwide since 2007. This partnership ensures that every business strategy is practical, scalable, and technically achievable.'
              },
              {
                no: 2,
                label: 'One connected team',
                body: 'Instead of working with separate consulting and development firms, you benefit from a connected team where business consultants, solution architects, UI/UX designers, developers, QA engineers, and project managers work together to transform ideas into successful digital products. Whether your business requires a modern website, eCommerce platform, CRM/ERP implementation, AI-powered automation, cloud infrastructure, mobile application, or a fully custom enterprise solution, our consulting approach is supported by experienced engineering teams capable of delivering complex projects from planning to deployment.'
              },
              {
                no: 3,
                label: 'Strategy meets execution',
                body: 'The result is a seamless experience where strategy is never disconnected from execution. Every recommendation is created with implementation in mind, reducing project risks, improving delivery timelines, and ensuring that your technology investments generate measurable business value. When you choose AB Software Studio, you gain more than a consulting partner—you gain access to an experienced technology ecosystem with the knowledge, resources, and engineering strength required to help your business grow confidently and sustainably.'
              }
            ].map((s, i, arr) => (
              <div key={s.no} className="group relative flex gap-5 pb-9 last:pb-0 sm:gap-6">
                {i < arr.length - 1 && (
                  <span className="absolute left-[22px] top-12 h-[calc(100%-3rem)] w-px bg-slate-200" />
                )}
                <span className="relative z-10 flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-sm font-bold text-white shadow-soft transition duration-500 group-hover:scale-110">
                  {s.no}
                </span>
                <div className="pt-1">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-600">{s.label}</p>
                  <p className="mt-2.5 text-[15px] leading-7 text-slate-600">{s.body}</p>
                </div>
              </div>
            ))}
          </Reveal>
         </div>
        </Container>
      </section>

      {/* ============================================================
          4 — Company numbers
      ============================================================ */}
      <section className="relative flex min-h-screen snap-start snap-always flex-col justify-center overflow-hidden border-y border-slate-200 bg-white py-24">
        <div className="about-glow about-orb pointer-events-none absolute -left-32 bottom-0 h-80 w-80 rounded-full opacity-30" />
        <Container className="relative">
          <SectionHeading eyebrow="By the numbers" title="The record behind the promise">
            A number is only worth quoting when real clients and real projects sit behind it. These have both.
          </SectionHeading>

          <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {NUMBERS.map((n, i) => (
              <Counter
                key={n.label}
                value={n.value}
                suffix={n.suffix}
                label={n.label}
                decimals={n.decimals || 0}
                delay={i * 70}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* ============================================================
          8 — Awards & recognition
      ============================================================ */}
      <section className="relative flex min-h-screen snap-start snap-always flex-col justify-center overflow-hidden border-y border-slate-200 bg-white py-24 lg:py-32">
        <div className="about-glow about-orb pointer-events-none absolute -right-40 top-16 h-96 w-96 rounded-full opacity-25" />
        <Container className="relative">
          <SectionHeading eyebrow="Awards & recognition" title="What the platforms — and the clients — say" />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {AWARDS.map((award, i) => (
              <Reveal
                key={award.title}
                delay={(i % 5) * 70}
                className="about-ring group relative overflow-hidden rounded-[28px] border border-slate-200 bg-page/70 p-7 text-center transition duration-500 hover:-translate-y-2 hover:bg-white hover:shadow-premium"
              >
                <div className="pointer-events-none absolute inset-x-0 -top-12 mx-auto h-28 w-28 rounded-full bg-amber-500/5 transition duration-700 group-hover:scale-150" />
                <span className="relative mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-brand-amber to-brand-gold text-white shadow-soft transition duration-500 group-hover:scale-110">
                  <award.icon size={22} />
                </span>
                <h3 className="relative mt-5 text-sm font-semibold text-brand-dark">{award.title}</h3>
                <p className="relative mt-2 text-xs leading-6 text-slate-500">{award.note}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* ============================================================
          9 — Client success & reviews
      ============================================================ */}
      <section className="relative flex min-h-screen snap-start snap-always flex-col justify-center overflow-hidden bg-page py-24 lg:py-32">
        <Container className="relative">
          <SectionHeading eyebrow="Client success" title="In our clients' own words">
            Verified reviews pulled from Clutch, Google and Upwork, covering the work of
            AB Software Studio and RV Technologies.
          </SectionHeading>

          <Reveal delay={100} className="mt-10 flex flex-wrap items-center justify-start gap-3">
            {RATINGS.map((badge) => (
              <div
                key={badge.name}
                className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
              >
                <span className="text-sm font-semibold text-brand-dark">
                  {badge.name} {badge.score}
                  {badge.suffix && <span className="font-medium text-slate-400">{badge.suffix}</span>}
                </span>
                <Stars count={badge.stars} />
              </div>
            ))}
          </Reveal>

          <TestimonialCarousel />
        </Container>
      </section>



    </div>
  );
}

export default About;
