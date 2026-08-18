import { GraduationCap } from 'lucide-react';
import Container from './Container';
import Reveal from './Reveal';

// Official partnerships only — logos served from the Simple Icons CDN (brand marks, brand colours).
const partners = [
  { label: 'Shopify Partner', slug: 'shopify', color: '96BF48' },
  { label: 'Wix Partner', slug: 'wix', color: '0C6EFC' },
  { label: 'Squarespace Gold Partner', slug: 'squarespace', color: '111111' },
  { label: 'Thinkific Partner', slug: 'thinkific', color: '243DFF' },
  { label: 'Zoho Partner', slug: 'zoho', color: '226DB4' },
  { label: 'Odoo Partner', slug: 'odoo', color: '714B67' }
];

function PartnerLogos() {
  return (
    <section className="py-20">
      <Container className="space-y-14">
        {/* Official partners */}
        <Reveal className="space-y-8">
          <div className="text-center">
            <p className="eyebrow">Official partners</p>
            <h2 className="section-title mt-5">
              Certified across the platforms your business runs on
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base leading-8 text-slate-600">
              Recognised partner status means direct platform support, early access and
              proven expertise — so your build is in officially certified hands.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {partners.map((item) => (
              <div
                key={item.slug}
                className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-brand-amber/40 hover:shadow-soft"
              >
                <div className="flex h-9 items-center justify-center">
                  {item.slug === 'thinkific' ? (
                    <GraduationCap size={34} strokeWidth={1.75} style={{ color: `#${item.color}` }} />
                  ) : (
                    <img
                      src={`/icons/${item.slug}-${item.color}.svg`}
                      alt={`${item.label} logo`}
                      className="h-9 w-9"
                      loading="lazy"
                      width="36"
                      height="36"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                </div>
                <span className="text-sm font-semibold leading-tight text-slate-800">{item.label}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export default PartnerLogos;
