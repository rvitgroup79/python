import { Star, Quote } from 'lucide-react';
import { useMemo, useState } from 'react';
import Container from './Container';
import Reveal from './Reveal';
import { testimonials } from '../data/reviews';

const avatarColors = [
  '#2563eb', '#16a34a', '#0891b2', '#dc2626',
  '#d97706', '#7c3aed', '#059669', '#0284c7'
];

function getAvatarColor(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return avatarColors[Math.abs(hash) % avatarColors.length];
}


const sourceStyles = {
  Clutch: { text: 'text-red-600', bg: 'bg-red-50', ring: 'border-red-200' },
  Google: { text: 'text-blue-600', bg: 'bg-blue-50', ring: 'border-blue-200' },
  Upwork: { text: 'text-emerald-600', bg: 'bg-emerald-50', ring: 'border-emerald-200' }
};

const filters = ['All', 'Clutch', 'Google', 'Upwork'];
const PAGE = 9;

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={15} className={i < rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'} />
      ))}
    </div>
  );
}

function ReviewCard({ item }) {
  const s = sourceStyles[item.source] || { text: 'text-slate-600', bg: 'bg-slate-50' };
  return (
    <div className="mb-5 break-inside-avoid rounded-[22px] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-amber/40 hover:shadow-soft">
      <div className="flex items-center justify-between">
        <Stars rating={item.rating} />
        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${s.text} ${s.bg}`}>{item.source}</span>
      </div>
      <p className="mt-4 text-sm leading-7 text-slate-700">{item.quote}</p>
      <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
        <div
          className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold uppercase text-white"
          style={{ backgroundColor: getAvatarColor(item.name) }}
        >
          {item.initials}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-brand-dark">{item.name}</p>
          <p className="truncate text-xs text-slate-500">
            {item.title}{item.company ? ` · ${item.company}` : ''}
          </p>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  const [filter, setFilter] = useState('All');
  const [count, setCount] = useState(PAGE);

  const featured = testimonials[0];

  const list = useMemo(() => {
    const rest = testimonials.slice(1);
    return filter === 'All' ? rest : rest.filter((t) => t.source === filter);
  }, [filter]);

  const visible = list.slice(0, count);

  const handleFilter = (f) => {
    setFilter(f);
    setCount(PAGE);
  };

  return (
    <section id="reviews" className="bg-page py-24">
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="eyebrow">Reviews</p>
            <h2 className="section-title mt-5">Loved by founders and teams worldwide</h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600">
              Verified Clutch, Google and Upwork ratings reflecting the track record of
              RV Technologies — the software company behind AB Software Studio.
            </p>
          </div>

          {/* Featured quote */}
          <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm">
            <Quote size={56} className="absolute -right-2 -top-2 text-brand-amber/10" />
            <Stars rating={featured.rating} />
            <p className="mt-4 text-lg font-medium leading-8 text-brand-dark">"{featured.quote}"</p>
            <div className="mt-6 flex items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold uppercase text-white"
                style={{ backgroundColor: getAvatarColor(featured.name) }}
              >
                {featured.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-brand-dark">{featured.name}</p>
                <p className="text-xs text-slate-500">{featured.title}{featured.company ? ` · ${featured.company}` : ''}</p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Rating badges */}
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="https://clutch.co/profile/rv-technologies" className="rounded-full border border-red-200 bg-white px-4 py-2 text-sm font-semibold transition hover:bg-red-50">
            <span className="text-red-600">Clutch</span> 4.8★ · 56 reviews
          </a>
          <a href="https://share.google/4MXu1MfPhfL6Dx80d" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-sm font-semibold transition hover:bg-blue-50">
            <span className="text-blue-600">Google</span> 4.1★
          </a>
          <a href="https://www.upwork.com/agencies/rvtechnologies/" className="rounded-full border border-emerald-200 bg-white px-4 py-2 text-sm font-semibold transition hover:bg-emerald-50">
            <span className="text-emerald-600">Upwork</span> Top Rated
          </a>
        </div>

        {/* Source filter */}
        <div className="mt-8 flex flex-wrap gap-2.5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => handleFilter(f)}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition ${
                filter === f
                  ? 'border-brand-dark bg-brand-dark text-white shadow-md'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-brand-amber/50 hover:text-amber-700'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="mt-8 [column-fill:_balance] sm:columns-2 lg:columns-3" style={{ columnGap: '1.25rem' }}>
          {visible.map((item, index) => (
            <ReviewCard key={`${item.initials}-${index}`} item={item} />
          ))}
        </div>

        {count < list.length && (
          <div className="mt-6 text-center">
            <button
              onClick={() => setCount((c) => c + PAGE)}
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-brand-dark transition hover:border-brand-amber hover:text-amber-700"
            >
              Show more reviews
            </button>
          </div>
        )}
      </Container>
    </section>
  );
}

export default Testimonials;
