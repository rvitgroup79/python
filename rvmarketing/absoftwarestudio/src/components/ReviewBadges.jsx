const badges = [
  { name: 'Clutch', score: '4.8/5', note: 'Verified agency partner' },
  { name: 'Google', score: '4.1/5', note: 'Client satisfaction rating' },
  { name: 'Upwork', score: 'Top Rated', note: 'High quality and repeat work' },
  { name: 'DesignRush', score: 'Featured', note: 'Recommended professional service' }
];

function ReviewBadges() {
  return (
    <section className="py-16">
      <div className="mx-auto max-w-6xl space-y-10 px-6 lg:px-10">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-amber">Reviews</p>
          <h2 className="mt-4 text-3xl font-semibold text-brand-dark sm:text-4xl">
            Recognized for quality, reliability and client success.
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {badges.map((badge) => (
            <div key={badge.name} className="rounded-[28px] border border-slate-200 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm uppercase tracking-[0.26em] text-slate-500">{badge.name}</p>
              <p className="mt-4 text-3xl font-semibold text-brand-dark">{badge.score}</p>
              <p className="mt-3 text-sm leading-7 text-slate-600">{badge.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ReviewBadges;
