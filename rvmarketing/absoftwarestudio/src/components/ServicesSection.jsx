import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from './Container';
import Reveal from './Reveal';
import { serviceCategories as categories } from '../data/services';

function ServicesSection() {
  const [activeTab, setActiveTab] = useState(categories[0].id);

  const activeCategory = categories.find(cat => cat.id === activeTab);

  return (
    <section id="services" className="bg-white py-24">
      <Container className="space-y-12">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">What we do</p>
          <h2 className="section-title mt-5">
            Full-service delivery for ambitious digital programs
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Connected capabilities, one accountable team — pick a track to see exactly what we ship.
          </p>
        </Reveal>

        {/* Tabs Row — single line on desktop, horizontally scrollable on small screens */}
        <div className="-mx-6 flex flex-nowrap gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0 sm:pb-0">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveTab(cat.id)}
                className={`flex flex-shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? 'border-transparent bg-gradient-to-r from-brand-amber to-brand-gold text-slate-950 shadow-md shadow-brand-amber/20'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-brand-amber/40 hover:text-brand-dark'
                }`}
              >
                <Icon size={16} />
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Active Tab Description */}
        <div className="mx-auto max-w-4xl rounded-[28px] border border-slate-200 bg-slate-50 px-8 py-6 text-center">
          <p className="text-base leading-8 text-slate-600 sm:text-lg">
            {activeCategory.description}
          </p>
          {activeCategory.logos && (
            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
              {activeCategory.logos.map((logo) => (
                <span key={logo} className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-sm">
                  <img src={`/icons/${logo}.svg`} alt="" className="h-5 w-5 object-contain" loading="lazy" width="20" height="20" onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }} />
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Cards Grid */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {activeCategory.services.map((service, i) => (
            <Reveal
              key={service.title}
              delay={(i % 3) * 80}
              className="group rounded-[24px] border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-brand-amber/40 hover:shadow-soft"
            >
              <div className="flex items-start justify-between">
                <h3 className="pr-8 text-lg font-semibold text-brand-dark">{service.title}</h3>
                <span className="text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-brand-amber">
                  <ArrowUpRight size={22} />
                </span>
              </div>
              <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-lg shadow-brand-amber/20 transition hover:shadow-brand-amber/40"
          >
            Explore all services in detail
            <ArrowRight size={16} />
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

export default ServicesSection;
