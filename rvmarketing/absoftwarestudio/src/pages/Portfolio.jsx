import Portfolio from '../components/Portfolio';

function PortfolioPage() {
  return (
    <section className="space-y-10 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Portfolio</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-dark sm:text-4xl">
          Case studies and project highlights from our most successful engagements.
        </h1>
        <p className="mt-6 text-base leading-8 text-slate-600">
          Explore a selection of work that demonstrates our skill in building polished digital experiences for growth-focused businesses.
        </p>
      </div>
      <Portfolio />
    </section>
  );
}

export default PortfolioPage;
