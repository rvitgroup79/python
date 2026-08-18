import { ArrowRight, Menu, X, MessageSquare, Mail, Sparkles, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navItems = [
  { label: 'Services', to: '/services' },
  { label: 'AI & Automation', to: '/ai-services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Case Studies', to: '/case-studies' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'About Us', to: '/about' }
];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Home has a dark hero (transparent nav at top); every other page has a
  // light hero, so the nav must stay solid there or the text is invisible.
  const solid = scrolled || open || pathname !== '/';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? 'border-b border-slate-200/80 bg-white/95 backdrop-blur-xl shadow-sm'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 lg:px-10">
        <Link
          to="/"
          className={`flex items-center gap-3 text-xl font-semibold tracking-tight ${solid ? 'text-brand-dark' : 'text-white'}`}
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-slate-950 shadow-soft">
            <Sparkles size={20} />
          </span>
          AB Software Studio
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className={`text-sm font-medium transition hover:text-brand-amber ${solid ? 'text-slate-700' : 'text-slate-200'}`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 lg:flex">
          <a
            href="https://wa.me/918289001780"
            target="_blank"
            rel="noreferrer"
            aria-label="Chat with us on WhatsApp"
            title="Chat on WhatsApp"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition ${
              solid ? 'bg-emerald-50 hover:bg-emerald-100' : 'bg-white/10 hover:bg-white/20'
            }`}
          >
            <img
              src="/icons/whatsapp-25D366.svg"
              alt="WhatsApp"
              className="h-5 w-5"
              width="20"
              height="20"
            />
          </a>
          <a
            href="tel:+918289001780"
            aria-label="Call us"
            title="Call us"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition ${
              solid ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100' : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <Phone size={18} />
          </a>
          <a
            href="mailto:hello@absoftwarestudio.com"
            aria-label="Email us at hello@absoftwarestudio.com"
            title="hello@absoftwarestudio.com"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-full transition ${
              solid ? 'bg-slate-100 text-slate-700 hover:bg-slate-200' : 'bg-white/10 text-slate-100 hover:bg-white/20'
            }`}
          >
            <Mail size={18} />
          </a>
          <Link
            to="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-amber/20 transition hover:opacity-95"
          >
            <MessageSquare size={16} /> Get in touch
          </Link>
        </div>

        <button
          type="button"
          className={`inline-flex items-center rounded-lg border p-2 transition lg:hidden ${
            solid ? 'border-slate-200 bg-white text-slate-700' : 'border-white/20 bg-white/10 text-white'
          }`}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="Toggle navigation"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="space-y-2 px-6 py-5">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.to}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/#contact"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-4 py-3 text-sm font-semibold text-slate-950 transition hover:opacity-95"
            >
              Get in touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
