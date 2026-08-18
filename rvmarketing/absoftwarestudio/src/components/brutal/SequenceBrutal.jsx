// How an engagement actually runs, stated as six steps with the deliverable
// each one ends on. Same six-stage process the studio has always worked to.
const steps = [
  {
    tag: 'SCOPE',
    title: 'One call, one document',
    body: 'We define what success is in numbers before anyone estimates anything. You leave with a written scope, a price and a date.',
    out: 'Scope + fixed estimate'
  },
  {
    tag: 'DESIGN',
    title: 'Screens before code',
    body: 'Flows, wireframes and the visual direction signed off while changes still cost minutes instead of sprints.',
    out: 'Approved designs'
  },
  {
    tag: 'BUILD',
    title: 'Two-week increments',
    body: 'You get a working environment from week two and watch it fill up. No six-week silence ending in a demo.',
    out: 'Staging you can click'
  },
  {
    tag: 'HARDEN',
    title: 'Break it on purpose',
    body: 'Performance budgets, accessibility, load, edge cases and the real devices your customers are actually holding.',
    out: 'QA + Core Web Vitals pass'
  },
  {
    tag: 'SHIP',
    title: 'Deploy and watch',
    body: 'Cutover with monitoring in place and the team on hand through the first week of real traffic.',
    out: 'Live + monitored'
  },
  {
    tag: 'KEEP',
    title: 'Someone still answers',
    body: 'Maintenance, security updates and a roadmap of improvements under a named SLA — the reason 96% of clients stay.',
    out: 'Named SLA'
  }
];

function SequenceBrutal() {
  return (
    <section id="process" className="b-grid-light border-b-2 border-ink bg-ink">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid items-end gap-8 border-b-2 border-paper/25 px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] xl:px-12">
          <div>
            <p className="b-label text-volt">[ 05 / SEQUENCE ]</p>
            <h2 className="b-display mt-5 text-5xl leading-[0.9] text-paper sm:text-6xl lg:text-7xl">
              Six steps.
              <br />
              No surprises.
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-paper/60 lg:text-right">
            The same sequence on a one-page landing build and on an eighteen-month
            platform. Only the length of each step changes.
          </p>
        </div>

        <ol className="grid gap-px bg-paper/25 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => (
            <li key={step.tag} className="group relative bg-ink px-6 py-10 transition-colors hover:bg-smoke xl:px-10">
              <div className="flex items-baseline justify-between">
                <span className="b-display text-6xl leading-none text-paper/15 transition-colors group-hover:text-volt">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="b-label text-blaze">{step.tag}</span>
              </div>

              <h3 className="b-display mt-8 text-3xl leading-none text-paper">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-paper/60">{step.body}</p>

              <p className="b-label mt-8 inline-block border-2 border-paper/30 px-3 py-2 text-paper/70 transition-colors group-hover:border-volt group-hover:text-volt">
                → {step.out}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default SequenceBrutal;
