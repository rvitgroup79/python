import PageHeader from '../components/PageHeader';
import Portfolio from '../components/Portfolio';
import CtaBanner from '../components/CtaBanner';

const stats = [
  { value: '4,500+', label: 'Projects delivered' },
  { value: '18+', label: 'Years delivering' },
  { value: '4.8★', label: 'Clutch rating' },
  { value: '20+', label: 'Industries served' }
];

function CaseStudies() {
  return (
    <div>
      <PageHeader
        eyebrow="Case Studies"
        title="Real, live work for ambitious brands"
        subtitle="Projects shipped for companies across the US, Australia, the UK and beyond — browse by the technology we built on, the industry we built it for, or the business solution it powers."
      >
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-white/10 bg-white/[0.05] px-6 py-4 text-center backdrop-blur"
          >
            <p className="text-2xl font-semibold text-white sm:text-3xl">{s.value}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{s.label}</p>
          </div>
        ))}
      </PageHeader>

      <Portfolio />
      <CtaBanner />
    </div>
  );
}

export default CaseStudies;
