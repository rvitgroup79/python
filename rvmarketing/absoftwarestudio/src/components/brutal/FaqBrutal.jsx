import { useState } from 'react';

// The questions that actually come up on a first call, answered short.
const faqs = [
  {
    q: 'What does a project cost?',
    a: 'Scope decides it, so we price after a discovery call rather than before. You get a written scope with a fixed number and a date on it — or, for longer platform work, a phased price per phase. No hourly surprises mid-build.'
  },
  {
    q: 'How long does it take?',
    a: 'Most websites and stores land in 8–12 weeks. Custom software and business platforms are phased so you see working software inside the first month and we re-plan as priorities move.'
  },
  {
    q: 'Do you work with our existing team and tools?',
    a: 'Yes — most of our work plugs into stacks that already exist. We integrate with your CRM, commerce, accounting and support tools and work alongside in-house developers without taking the keys off them.'
  },
  {
    q: 'Who actually writes the code?',
    a: 'A named team at RV Technologies, the software company that has delivered every one of the 4,500+ projects since 2007. AB Software Studio is the US-facing brand, operated by ElTech Software Solutions (Detroit, MI) and Apexwebai (Arden Hills, MN).'
  },
  {
    q: 'Can you take over a build someone else started?',
    a: 'Regularly. We audit what exists, tell you plainly what is salvageable and what is not, then either finish it or rebuild the part that is costing you money. Emergency recovery work included.'
  },
  {
    q: 'What happens after launch?',
    a: 'Maintenance, monitoring, security updates and an improvement roadmap under a named SLA. It is why 96% of clients are still with us after the first project — most of our work is repeat work.'
  },
  {
    q: 'Is the AI work real, or a wrapper?',
    a: 'Real: retrieval grounded in your own data, evals before anything goes live, human-in-the-loop on customer-facing output, and private deployment where the data demands it. If a rules engine would do the job better and cheaper, we will say so.'
  }
];

function FaqBrutal() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-[1600px] grid lg:grid-cols-[0.85fr_1.15fr]">
        <div className="border-ink px-5 py-14 sm:px-8 lg:border-r-2 xl:px-12">
          <p className="b-label text-blaze">[ 07 / QUESTIONS ]</p>
          <h2 className="b-display mt-5 text-5xl leading-[0.9] text-ink sm:text-6xl">
            Asked
            <br />
            on every
            <br />
            first call.
          </h2>
          <p className="mt-7 max-w-sm text-base leading-8 text-ink/70">
            Answered here so the call can be about your project instead.
          </p>
        </div>

        <div>
          {faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className="border-b-2 border-ink last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center gap-5 px-5 py-6 text-left transition-colors sm:px-8 xl:px-12 ${
                    isOpen ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-volt'
                  }`}
                >
                  <span className={`b-label ${isOpen ? 'text-volt' : 'text-ink/40'}`}>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="flex-1 text-lg font-extrabold leading-7 tracking-tight sm:text-xl">
                    {item.q}
                  </span>
                  <span
                    className={`b-display flex-shrink-0 text-2xl leading-none ${
                      isOpen ? 'text-volt' : 'text-ink'
                    }`}
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <p className="animate-fadeIn border-t-2 border-ink bg-paper px-5 py-7 text-base leading-8 text-ink/80 sm:px-8 xl:px-12">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FaqBrutal;
