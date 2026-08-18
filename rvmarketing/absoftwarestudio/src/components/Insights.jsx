import { ArrowUpRight } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';

const articles = [
  {
    title: 'Design systems that convert',
    excerpt: 'How polished UX and brand consistency increase visitor loyalty and sales.',
    category: 'UX Strategy',
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=70&w=600&auto=format&fit=crop'
  },
  {
    title: 'Optimizing checkout for growth',
    excerpt: 'Practical improvements to reduce drop-offs and lift average order value.',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1556742044-3c52d6e88c62?q=70&w=600&auto=format&fit=crop'
  },
  {
    title: 'Automate customer journeys',
    excerpt: 'Use automation and CRM data to deliver more relevant experiences at scale.',
    category: 'Growth',
    image: 'https://images.unsplash.com/photo-1518186285589-2f7649de83e0?q=70&w=600&auto=format&fit=crop'
  }
];

function Insights() {
  return (
    <section id="insights" className="py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Insights</p>
          <h2 className="section-title mt-5">
            Ideas for digital leaders who want stronger growth
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map((post, i) => (
            <Reveal
              as="article"
              key={post.title}
              delay={(i % 3) * 90}
              className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-brand-amber/40 hover:shadow-premium"
            >
              <div className="h-[210px] w-full overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="420"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=70&w=600&auto=format&fit=crop';
                  }}
                />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-600">{post.category}</p>
                <h3 className="mt-4 text-xl font-semibold text-brand-dark">{post.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{post.excerpt}</p>
                <a href="#" className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-dark transition hover:text-amber-700">
                  Read article
                  <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default Insights;
