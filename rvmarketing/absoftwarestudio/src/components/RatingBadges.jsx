import { Star } from 'lucide-react';

// Third-party review badges. Marks are drawn inline so the hero never waits on
// an external logo request — same reasoning as Flags.jsx.

function ClutchMark({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        d="M19 6.6A8.5 8.5 0 1 0 19 17.4"
        fill="none"
        stroke="#17313B"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="3.3" fill="#FF3D2E" />
    </svg>
  );
}

function UpworkMark({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#14A800" />
      <path
        d="M15.4 8.2c-1.9 0-3.2 1.3-3.8 3.1-.7-1.1-1.2-2.4-1.5-3.4H7.6v4.3c0 1-.7 1.7-1.6 1.7s-1.6-.7-1.6-1.7V7.9H2.6v4.3c0 2 1.5 3.5 3.4 3.5s3.4-1.5 3.4-3.5v-.7c.3.7.8 1.4 1.3 2l-1.1 5.2h1.9l.8-3.8c.7.4 1.5.7 2.4.7 2 0 3.7-1.7 3.7-3.8s-1.4-3.6-3-3.6zm0 5.6c-.7 0-1.4-.3-2-.8l.2-.8c.2-1 .8-2.1 1.8-2.1.8 0 1.4.7 1.4 1.8s-.6 1.9-1.4 1.9z"
        fill="#fff"
        transform="translate(2.6 0.6) scale(0.82)"
      />
    </svg>
  );
}

function GoogleMark({ size = 20 }) {
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} aria-hidden="true">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24s.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

const badges = [
  { name: 'Clutch', score: '4.8', suffix: '/5', note: 'Verified agency partner', stars: 5, Mark: ClutchMark },
  { name: 'Upwork', score: 'Top Rated', note: 'Repeat long-term clients', stars: 5, Mark: UpworkMark },
  { name: 'Google', score: '4.1', suffix: '/5', note: 'Client satisfaction', stars: 4, Mark: GoogleMark }
];

function Stars({ count }) {
  return (
    <span className="flex items-center gap-0.5" aria-hidden="true">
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

/** `variant="row"` for inline pills, `variant="stack"` for the hero card. */
function RatingBadges({ variant = 'row', className = '' }) {
  if (variant === 'stack') {
    return (
      <div className={`space-y-3 ${className}`}>
        {badges.map(({ name, score, suffix, note, stars, Mark }) => (
          <div
            key={name}
            className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-brand-amber/40 hover:shadow-soft"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-page">
              <Mark size={22} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold text-brand-dark">{name}</p>
              <p className="truncate text-xs text-slate-500">{note}</p>
            </div>
            <div className="flex flex-shrink-0 flex-col items-end gap-1">
              <p className="text-base font-semibold leading-none text-brand-dark">
                {score}
                {suffix && <span className="text-xs font-medium text-slate-400">{suffix}</span>}
              </p>
              <Stars count={stars} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {badges.map(({ name, score, suffix, stars, Mark }) => (
        <div
          key={name}
          className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-4 py-2 shadow-sm"
        >
          <Mark size={18} />
          <span className="text-sm font-semibold text-brand-dark">
            {name} {score}
            {suffix && <span className="font-medium text-slate-400">{suffix}</span>}
          </span>
          <Stars count={stars} />
        </div>
      ))}
    </div>
  );
}

export default RatingBadges;
