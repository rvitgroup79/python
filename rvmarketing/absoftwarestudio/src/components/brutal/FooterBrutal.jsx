import { Link } from 'react-router-dom';
import { serviceCategories } from '../../data/services';
import { REGISTERED_OFFICES } from '../Footer';

const explore = [
  { label: 'Services', to: '/services' },
  { label: 'AI & Automation', to: '/ai-services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'About', to: '/about' }
];

const legal = [
  { label: 'Privacy Policy', href: '#privacy' },
  { label: 'Terms & Conditions', href: '#terms' },
  { label: 'Cookie Settings', href: '#cookies' }
];

function FooterBrutal() {
  return (
    <footer className="bg-paper">
      {/* Oversized wordmark band */}
      <div className="overflow-hidden border-b-2 border-ink bg-ink">
        <p className="b-display whitespace-nowrap px-5 py-10 text-[13vw] leading-none text-paper/10 sm:px-8 xl:px-12">
          AB Software Studio — since 2007
        </p>
      </div>

      <div className="mx-auto max-w-[1600px]">
        <div className="grid gap-px border-b-2 border-ink bg-ink lg:grid-cols-[1.4fr_1fr_1fr]">
          {/* Identity + offices */}
          <div className="bg-paper px-5 py-12 sm:px-8 xl:px-12">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center bg-ink text-sm font-black text-volt">
                AB
              </span>
              <span className="b-display text-xl text-ink">Software Studio</span>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-7 text-ink/70">
              Commerce platforms, custom software and AI automation for US
              businesses — built, shipped and maintained by one team.
            </p>

            <p className="b-label mt-9 text-ink/40">Registered offices</p>
            <div className="mt-4 grid gap-px border-2 border-ink bg-ink sm:grid-cols-2">
              {REGISTERED_OFFICES.map((office) => (
                <address key={office.company} className="bg-paper px-4 py-4 not-italic">
                  <p className="text-sm font-black uppercase tracking-tight text-ink">
                    {office.company}
                  </p>
                  <span className="mt-2 block text-xs leading-6 text-ink/60">
                    {office.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </span>
                </address>
              ))}
            </div>

            <a
              href="mailto:hello@absoftwarestudio.com"
              className="b-label mt-6 inline-block border-b-2 border-ink text-ink transition-colors hover:bg-volt"
            >
              hello@absoftwarestudio.com
            </a>
          </div>

          {/* Explore */}
          <div className="bg-paper px-5 py-12 sm:px-8 xl:px-10">
            <p className="b-label text-ink/40">Explore</p>
            <ul className="mt-6 space-y-3.5">
              {explore.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    className="text-sm font-bold uppercase tracking-tight text-ink transition-colors hover:text-blaze"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="b-label mt-10 text-ink/40">Legal</p>
            <ul className="mt-6 space-y-3.5">
              {legal.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm font-medium text-ink/70 transition-colors hover:text-blaze"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="bg-paper px-5 py-12 sm:px-8 xl:px-10">
            <p className="b-label text-ink/40">Services</p>
            <ul className="mt-6 space-y-3.5">
              {serviceCategories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={cat.id === 'ai' ? '/ai-services' : `/services#${cat.id}`}
                    className="text-sm font-bold uppercase tracking-tight text-ink transition-colors hover:text-blaze"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/solutions"
                  className="text-sm font-bold uppercase tracking-tight text-ink transition-colors hover:text-blaze"
                >
                  Industry Solutions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="px-5 py-8 sm:px-8 xl:px-12">
          <div className="b-label flex flex-col gap-3 text-ink/50 md:flex-row md:items-center md:justify-between">
            <p>© 2026 AB Software Studio</p>
            <p>
              Operated by ElTech Software Solutions (MI) and Apexwebai (MN) · delivery by{' '}
              <a
                href="https://rvtechnologies.com"
                target="_blank"
                rel="noreferrer"
                className="text-ink underline decoration-2 underline-offset-2 hover:text-blaze"
              >
                RV Technologies
              </a>{' '}
              since 2007
            </p>
          </div>
          <p className="mt-6 max-w-4xl text-[11px] leading-6 text-ink/40">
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

export default FooterBrutal;
