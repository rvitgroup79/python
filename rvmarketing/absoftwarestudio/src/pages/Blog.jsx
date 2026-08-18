function Blog() {
  return (
    <section className="space-y-10 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Blog</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-dark sm:text-4xl">
          Insights, strategy, and digital growth guidance for modern businesses.
        </h1>
        <p className="mt-6 text-base leading-8 text-slate-600">
          Browse our latest thinking on web design, e-commerce, software, and marketing trends for ambitious brands.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {['Crafting high-converting websites for modern audiences', 'How to choose the right CRM for your business', 'E-commerce trends to boost sales in 2026'].map((title) => (
          <article key={title} className="rounded-[28px] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Article</p>
            <h2 className="mt-4 text-xl font-semibold text-brand-dark">{title}</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">A practical guide to help your business make better digital decisions and launch more confident projects.</p>
            <button className="mt-6 rounded-full bg-brand-teal px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark">
              Read More
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Blog;
