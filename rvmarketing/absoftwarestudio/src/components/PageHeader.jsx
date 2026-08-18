import { CheckCircle2 } from 'lucide-react';
import Container from './Container';

// Dark hero header used at the top of sub-pages so the transparent fixed navbar
// stays legible. With `media`, it becomes a two-column hero (content left, glass
// card right); `points` adds a highlight check-list above the CTAs.
function PageHeader({ eyebrow, title, subtitle, points, children, media }) {
  const hasMedia = Boolean(media);
  return (
    <section className="surface-dark relative overflow-hidden">
      <div className="glow-amber animate-floaty pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full opacity-50" />
      <div className="glow-amber pointer-events-none absolute right-0 top-32 h-96 w-96 rounded-full opacity-40" />
      <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-[0.07]" />

      <Container
        className={`relative pb-20 pt-40 ${
          hasMedia ? 'grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]' : 'text-center'
        }`}
      >
        <div className={hasMedia ? 'max-w-xl' : 'mx-auto max-w-4xl'}>
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-amber-200 backdrop-blur">
              {eyebrow}
            </span>
          )}
          <h1 className="mt-6 text-4xl font-semibold leading-[1.14] text-white sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              {subtitle}
            </p>
          )}

          {points && points.length > 0 && (
            <ul className={`mt-6 grid gap-2.5 ${hasMedia ? '' : 'mx-auto max-w-xl text-left sm:grid-cols-2'}`}>
              {points.map((p) => (
                <li key={p} className="flex items-start gap-2.5 text-sm leading-6 text-slate-200">
                  <CheckCircle2 size={17} className="mt-0.5 flex-shrink-0 text-brand-gold" />
                  {p}
                </li>
              ))}
            </ul>
          )}

          {children && (
            <div className={`mt-9 flex flex-wrap gap-4 ${hasMedia ? '' : 'justify-center'}`}>
              {children}
            </div>
          )}
        </div>

        {hasMedia && <div className="relative">{media}</div>}
      </Container>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-b from-transparent to-page" />
    </section>
  );
}

export default PageHeader;
