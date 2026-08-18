import { Link } from 'react-router-dom';

// Outcomes from delivered engagements. Same figures the site has always
// carried — restated as the number and the thing it moved, nothing else.
const proof = [
  {
    value: '+72',
    unit: '%',
    metric: 'Revenue',
    detail: 'in six months for a D2C brand, after a rebuild and lifecycle rewrite.'
  },
  {
    value: '+48',
    unit: '%',
    metric: 'Checkout conversion',
    detail: 'on a Shopify redesign — same traffic, same catalogue, better flow.'
  },
  {
    value: '5.4',
    unit: '×',
    metric: 'Campaign ROI',
    detail: 'across digital product launches run to a hard ROAS target.'
  },
  {
    value: '−60',
    unit: '%',
    metric: 'Support tickets',
    detail: 'once the manual back-office handoffs were automated away.'
  }
];

function ProofBrutal() {
  return (
    <section id="results" className="border-b-2 border-ink bg-volt">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-end gap-8 border-b-2 border-ink px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] xl:px-12">
          <div>
            <p className="b-label text-ink/60">[ 02 / EVIDENCE ]</p>
            <h2 className="b-display mt-5 text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
              We get hired
              <br />
              to move numbers.
            </h2>
          </div>
          <Link
            to="/case-studies"
            className="b-btn shrink-0 bg-ink text-volt shadow-hard-sm hover:bg-paper hover:text-ink"
          >
            Read the case studies →
          </Link>
        </div>

        <div className="grid gap-px bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {proof.map((p) => (
            <div key={p.metric} className="flex flex-col justify-between bg-volt px-5 py-12 xl:px-10">
              <p className="b-display text-[4.5rem] leading-[0.82] text-ink xl:text-[5.5rem]">
                {p.value}
                <span className="text-blaze">{p.unit}</span>
              </p>
              <div className="mt-10">
                <p className="b-label text-ink">{p.metric}</p>
                <p className="mt-3 text-sm leading-7 text-ink/75">{p.detail}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="b-label border-t-2 border-ink bg-ink px-5 py-4 text-paper/60 sm:px-8 xl:px-12">
          Figures from delivered engagements · full context in the case studies
        </p>
      </div>
    </section>
  );
}

export default ProofBrutal;
