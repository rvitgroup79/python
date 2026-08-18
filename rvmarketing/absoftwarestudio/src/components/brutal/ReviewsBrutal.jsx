import { useMemo, useState } from 'react';
import { testimonials } from '../../data/reviews';

const sources = ['All', 'Clutch', 'Upwork', 'Google'];
const PAGE = 8;

const badges = [
  { source: 'Clutch', score: '4.8★', meta: '56 reviews', href: 'https://clutch.co/profile/rv-technologies' },
  { source: 'Google', score: '4.1★', meta: 'Local reviews', href: 'https://share.google/4MXu1MfPhfL6Dx80d' },
  { source: 'Upwork', score: 'Top Rated', meta: 'Agency', href: 'https://www.upwork.com/agencies/rvtechnologies/' }
];

function Stars({ rating }) {
  return (
    <span className="b-label text-blaze" aria-label={`${rating} out of 5`}>
      {'★'.repeat(rating)}
      <span className="text-ink/25">{'★'.repeat(5 - rating)}</span>
    </span>
  );
}

function ReviewsBrutal() {
  const [filter, setFilter] = useState('All');
  const [count, setCount] = useState(PAGE);

  const featured = testimonials[0];

  const list = useMemo(() => {
    const rest = testimonials.slice(1);
    return filter === 'All' ? rest : rest.filter((t) => t.source === filter);
  }, [filter]);

  const pick = (f) => {
    setFilter(f);
    setCount(PAGE);
  };

  return (
    <section id="reviews" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-[1600px]">
        {/* Header + featured quote */}
        <div className="grid border-b-2 border-ink lg:grid-cols-[1fr_1.15fr]">
          <div className="border-ink px-5 py-14 sm:px-8 lg:border-r-2 xl:px-12">
            <p className="b-label text-blaze">[ 06 / RECEIPTS ]</p>
            <h2 className="b-display mt-5 text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
              Verified,
              <br />
              not curated.
            </h2>
            <p className="mt-7 max-w-md text-base leading-8 text-ink/70">
              Every quote below is pulled from a public Clutch, Upwork or Google
              profile belonging to RV Technologies — the delivery company behind
              AB Software Studio. Nothing here was written by us.
            </p>

            <div className="mt-9 grid gap-px border-2 border-ink bg-ink sm:grid-cols-3">
              {badges.map((b) => (
                <a
                  key={b.source}
                  href={b.href}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-paper px-4 py-5 transition-colors hover:bg-volt"
                >
                  <p className="b-label text-ink/50">{b.source}</p>
                  <p className="b-display mt-2 text-2xl text-ink">{b.score}</p>
                  <p className="b-label mt-2 text-ink/40">{b.meta}</p>
                </a>
              ))}
            </div>
          </div>

          <figure className="flex flex-col justify-between bg-ink px-5 py-14 sm:px-8 xl:px-12">
            <Stars rating={featured.rating} />
            <blockquote className="b-display mt-8 text-3xl leading-[1.02] text-paper sm:text-4xl lg:text-5xl">
              “{featured.quote}”
            </blockquote>
            <figcaption className="b-label mt-10 border-t-2 border-paper/25 pt-6 text-paper/60">
              {featured.name} · {featured.title}
              {featured.company ? ` · ${featured.company}` : ''}
              <span className="ml-2 text-volt">[{featured.source}]</span>
            </figcaption>
          </figure>
        </div>

        {/* Filter */}
        <div className="flex flex-wrap border-b-2 border-ink">
          {sources.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => pick(s)}
              className={`b-label border-r-2 border-ink px-7 py-4 transition-colors ${
                filter === s ? 'bg-ink text-volt' : 'bg-paper text-ink hover:bg-volt'
              }`}
            >
              {s}
              <span className="ml-2 opacity-50">
                {s === 'All'
                  ? testimonials.length - 1
                  : testimonials.slice(1).filter((t) => t.source === s).length}
              </span>
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid gap-px bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {list.slice(0, count).map((t, idx) => (
            <figure
              key={`${t.initials}-${idx}`}
              className="group flex flex-col justify-between bg-paper px-6 py-8 transition-colors hover:bg-volt"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Stars rating={t.rating} />
                  <span className="b-label text-ink/40">{t.source}</span>
                </div>
                <blockquote className="mt-5 text-[15px] font-medium leading-7 text-ink">
                  {t.quote}
                </blockquote>
              </div>
              <figcaption className="mt-7 flex items-center gap-3 border-t-2 border-ink/15 pt-5">
                <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center bg-ink text-[11px] font-black text-volt">
                  {t.initials}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-bold text-ink">{t.name}</span>
                  <span className="b-label block truncate text-ink/50">
                    {t.title}
                    {t.company ? ` · ${t.company}` : ''}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        {count < list.length && (
          <button
            type="button"
            onClick={() => setCount((c) => c + PAGE)}
            className="b-label w-full border-t-2 border-ink bg-paper py-6 text-ink transition-colors hover:bg-ink hover:text-volt"
          >
            Load {Math.min(PAGE, list.length - count)} more reviews
            <span className="ml-2 opacity-50">
              ({count} / {list.length})
            </span>
          </button>
        )}
      </div>
    </section>
  );
}

export default ReviewsBrutal;
