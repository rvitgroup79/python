import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Services', to: '/services' },
  { label: 'AI', to: '/ai-services' },
  { label: 'Solutions', to: '/solutions' },
  { label: 'Work', to: '/case-studies' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' }
];

/**
 * Brutalist header: a black rule across the top, a square mark, mono links
 * that underline on hover, and one volt-yellow action block. No blur, no
 * gradient, no radius — the bar either sits on paper or on ink.
 */
function NavBrutal() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b-2 border-ink bg-paper transition-shadow duration-150 ${
        scrolled ? 'shadow-[0_4px_0_0_#0B0B0C]' : ''
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-[1600px] items-stretch">
        {/* Mark */}
        <Link
          to="/"
          className="group flex items-center gap-3 border-r-2 border-ink px-5 transition-colors hover:bg-ink lg:px-7"
        >
          <span className="flex h-9 w-9 items-center justify-center bg-ink text-[13px] font-black tracking-tighter text-volt transition-colors group-hover:bg-volt group-hover:text-ink">
            AB
          </span>
          <span className="text-[13px] font-black uppercase tracking-tight text-ink transition-colors group-hover:text-paper sm:text-[15px]">
            Software Studio
          </span>
        </Link>

        {/* Links */}
        <nav aria-label="Primary" className="hidden flex-1 items-stretch lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              className="b-label flex items-center border-r-2 border-ink px-6 text-ink transition-colors hover:bg-volt"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end lg:flex-none">
          {/* Status readout */}
          <span className="b-label mr-5 hidden items-center gap-2 text-ink/60 xl:flex">
            <span className="h-2 w-2 animate-blink bg-blaze" />
            Booking builds for Q4
          </span>

          <Link
            to="/#contact"
            className="b-label hidden h-full items-center border-l-2 border-ink bg-volt px-8 text-ink transition-colors hover:bg-ink hover:text-volt lg:flex"
          >
            Start a build →
          </Link>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation"
            className="flex h-full items-center border-l-2 border-ink px-5 text-ink transition-colors hover:bg-volt lg:hidden"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t-2 border-ink bg-paper lg:hidden">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setOpen(false)}
              className="b-label block border-b-2 border-ink px-5 py-4 text-ink transition-colors hover:bg-volt"
            >
              {item.label}
            </Link>
          ))}
          <Link
            to="/#contact"
            onClick={() => setOpen(false)}
            className="b-label block bg-ink px-5 py-4 text-volt"
          >
            Start a build →
          </Link>
        </div>
      )}
    </header>
  );
}

export default NavBrutal;
