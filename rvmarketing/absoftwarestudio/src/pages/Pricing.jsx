import Pricing from '../components/Pricing';

function PricingPage() {
  return (
    <section className="space-y-10 py-16">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-teal">Pricing</p>
        <h1 className="mt-4 text-3xl font-semibold text-brand-dark sm:text-4xl">
          Flexible pricing for small teams, growing businesses, and enterprise-level digital programs.
        </h1>
        <p className="mt-6 text-base leading-8 text-slate-600">
          Choose a package that fits your goals, or contact us for a custom enterprise proposal.
        </p>
      </div>
      <Pricing />
    </section>
  );
}

export default PricingPage;
