import { Mail, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trustedCountries } from './Flags';
import { serviceCategories } from '../data/services';
import { solutionCategories } from '../data/solutions';

const footerLinks = [
  { label: 'Services', to: '/services' },
  { label: 'AI & Automation', to: '/ai-services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'About Us', to: '/about' }
];

// The full service list is driven off the same data the /services and /solutions
// pages render, so the footer can never drift out of sync with what we offer.
// Each block links to its category anchor; /solutions has no per-category
// anchors, so that block points at the page itself.
const serviceBlocks = [
  ...serviceCategories.map((cat) => ({
    label: cat.label,
    to: cat.id === 'ai' ? '/ai-services' : `/services#${cat.id}`,
    items: cat.services.map((service) => service.title)
  })),
  {
    label: 'Industry Solutions',
    to: '/solutions',
    items: [
      ...solutionCategories.filter((c) => c !== 'All'),
      'Custom Reporting & Dashboards'
    ]
  }
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms & Conditions', href: '#terms' },
  { label: 'Cookie Settings', href: '#cookies' }
];

// The two registered companies behind AB Software Studio, exactly as filed.
// Shown in the footer and on the contact page — keep them identical in both.
export const REGISTERED_OFFICES = [
  {
    company: 'ElTech Software Solutions',
    lines: ['555 Brush St, Suite 1410', 'Detroit, MI 48226', 'United States']
  },
  {
    company: 'Apexwebai',
    lines: ['3673 Lexington Ave N, Ste H-2 #345', 'Arden Hills, MN 55126', 'United States']
  }
];

function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-slate-200 bg-white text-slate-600">
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.05]" />

      <div className="relative mx-auto max-w-[1440px] px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
          <div>
            <div className="flex items-center gap-3 text-xl font-semibold text-brand-dark">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-white">
                <Sparkles size={20} />
              </span>
              AB Software Studio
            </div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">
              AB Software Studio builds e-commerce platforms, custom software and
              AI automation for businesses across the United States — from the
              first line of code to the systems that keep it all running.
            </p>

            {/* Registered offices. These are the legal entities behind the
                studio, so the names and addresses are shown exactly as filed. */}
            <div className="mt-6 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                Registered offices
              </p>
              {REGISTERED_OFFICES.map((office) => (
                <div key={office.company} className="flex gap-3 text-sm leading-6">
                  <MapPin size={16} className="mt-1 flex-shrink-0 text-brand-amber" />
                  <div>
                    <p className="font-semibold text-brand-dark">{office.company}</p>
                    <address className="not-italic text-slate-600">
                      {office.lines.map((line) => (
                        <span key={line} className="block">{line}</span>
                      ))}
                    </address>
                  </div>
                </div>
              ))}
            </div>
            <a
              href="mailto:hello@absoftwarestudio.com"
              className="mt-5 inline-flex items-center gap-3 text-sm text-slate-600 transition hover:text-brand-amber"
            >
              <Mail size={18} className="flex-shrink-0 text-brand-amber" />
              hello@absoftwarestudio.com
            </a>
            <div className="mt-6 flex flex-wrap gap-3 text-xs">
              <span className="rounded-full border border-slate-200 bg-page px-3 py-1.5 text-slate-700">Clutch 4.8★</span>
              <span className="rounded-full border border-slate-200 bg-page px-3 py-1.5 text-slate-700">Google 4.1★</span>
              <span className="rounded-full border border-slate-200 bg-page px-3 py-1.5 text-slate-700">Upwork Top Rated</span>
              <span className="rounded-full border border-slate-200 bg-page px-3 py-1.5 text-slate-700">DesignRush Featured</span>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-dark">Explore</p>
            <ul className="mt-6 space-y-3 text-sm">
              {footerLinks.map((item) => (
                <li key={item.label}>
                  <Link to={item.to} className="transition hover:text-brand-amber">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-dark">Legal</p>
            <ul className="mt-6 space-y-3 text-sm">
              {legalLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className="transition hover:text-brand-amber">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-dark">
              Trusted by businesses across
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {trustedCountries.map(({ label, Flag }) => (
                <li
                  key={label}
                  className="flex items-center gap-2 rounded-full border border-slate-200 bg-page px-3 py-1.5 text-xs font-medium text-slate-700"
                >
                  <Flag className="h-3.5 w-5" />
                  {label}
                </li>
              ))}
              <li className="self-center px-1 text-xs text-slate-500">&amp; more</li>
            </ul>
          </div>
        </div>

        {/* Every service we offer, grouped by category — two columns from tablet
            up, four on desktop, so the full list stays scannable. */}
        <div className="mt-14 border-t border-slate-200 pt-10">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-dark">Services</p>
            <Link
              to="/services"
              className="text-xs font-semibold text-brand-amber transition hover:underline"
            >
              View all services →
            </Link>
          </div>

          <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {serviceBlocks.map((block) => (
              <div key={block.label}>
                <Link
                  to={block.to}
                  className="text-sm font-semibold text-brand-dark transition hover:text-brand-amber"
                >
                  {block.label}
                </Link>
                <ul className="mt-4 space-y-2.5 text-sm">
                  {block.items.map((item) => (
                    <li key={item}>
                      <Link to={block.to} className="leading-6 transition hover:text-brand-amber">
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-slate-200 pt-8">
          <div className="flex flex-col justify-between gap-2 text-sm text-slate-500 md:flex-row md:items-center">
            <p>© 2026 AB Software Studio. All rights reserved.</p>
            {/* The "18+ years / 4,500+ projects" figures on the site are the
                delivery partner's track record, not these two US entities' —
                so the partner is named here as well as on /about. Removing it
                would leave those numbers unsupported. */}
            <p>
              Operated by ElTech Software Solutions (MI) and Apexwebai (MN),
              United States · delivery by{' '}
              <a
                href="https://rvtechnologies.com"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-brand-amber transition hover:underline"
              >
                RV Technologies
              </a>{' '}
              since 2007
            </p>
          </div>
          <p className="mt-4 text-xs leading-6 text-slate-400">
            All product and platform names are trademarks of their respective owners, used for
            identification only. Microsoft 365, Dynamics 365, Power Automate, SharePoint and Teams
            are trademarks of Microsoft Corporation; AB Software Studio provides independent
            implementation, integration and support services and is not affiliated with, endorsed
            by, or an official partner of Microsoft.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
