import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { serviceCategories } from '../../data/services';

// New voice, same catalogue. Each entry maps onto a real service category —
// the expanded list is pulled straight from src/data/services.js, so this
// section can never claim something we don't actually offer.
const copy = {
  ecommerce: {
    name: 'E-commerce',
    line: 'Stores judged by checkout, not by hero images.',
    body: 'Shopify and Shopify Plus, WooCommerce, Magento, BigCommerce and headless builds — plus the migrations that move you between them without dropping SEO, data or revenue.'
  },
  ai: {
    name: 'AI & Automation',
    line: 'Automation that runs while nobody is watching.',
    body: 'Agents grounded in your own data, AI search and recommendations, document extraction, and pipelines across n8n, Zapier and Make — built with retries, logging and alerts rather than silent failure.'
  },
  custom: {
    name: 'Custom Software',
    line: 'The system no SaaS vendor will sell you.',
    body: 'Python, Django, FastAPI, Laravel, Node and React. Back-ends, internal platforms, APIs and integrations shaped around the way your business actually runs.'
  },
  crm: {
    name: 'CRM & ERP',
    line: 'One record of the customer. Everywhere.',
    body: 'Zoho One, Odoo, HubSpot, Salesforce, Dynamics 365 and Microsoft 365 — configured, migrated and wired into billing, support and the rest of your stack.'
  },
  mobile: {
    name: 'Mobile Apps',
    line: 'Two app stores, one team, one roadmap.',
    body: 'Native Swift and Kotlin where it matters, React Native and Flutter where it pays. Design, release management and maintenance long after launch.'
  },
  cms: {
    name: 'CMS & Websites',
    line: 'Fast sites your team can edit without us.',
    body: 'WordPress, Webflow, Squarespace, Wix and headless CMS builds on Strapi or Sanity — passing Core Web Vitals, structured for editors, covered by a support SLA.'
  },
  marketing: {
    name: 'Search & Demand',
    line: 'Found by people. Cited by models.',
    body: 'Technical SEO and the AI-era version of it — GEO and answer-engine optimisation, schema and entity work — alongside paid social and Google Ads run to a ROAS target.'
  },
  email: {
    name: 'Lifecycle Email',
    line: 'Flows measured in revenue, not in sends.',
    body: 'Klaviyo, Mailchimp, HubSpot, Brevo and Omnisend. Welcome, cart, post-purchase and win-back sequences, with the deliverability engineering underneath them.'
  }
};

// Display order — highest-demand first.
const order = ['ecommerce', 'ai', 'custom', 'crm', 'mobile', 'cms', 'marketing', 'email'];

const rows = order
  .map((id) => {
    const cat = serviceCategories.find((c) => c.id === id);
    if (!cat) return null;
    return {
      id,
      ...copy[id],
      to: id === 'ai' ? '/ai-services' : `/services#${id}`,
      items: cat.services.map((s) => s.title),
      logos: cat.logos
    };
  })
  .filter(Boolean);

function CapabilitiesBrutal() {
  const [open, setOpen] = useState('ecommerce');

  return (
    <section id="capabilities" className="border-b-2 border-ink bg-paper">
      <div className="mx-auto max-w-[1600px]">
        {/* Section header */}
        <div className="grid items-end gap-8 border-b-2 border-ink px-5 py-14 sm:px-8 lg:grid-cols-[1fr_auto] xl:px-12">
          <div>
            <p className="b-label text-blaze">[ 01 / CAPABILITIES ]</p>
            <h2 className="b-display mt-5 text-5xl leading-[0.9] text-ink sm:text-6xl lg:text-7xl">
              Eight things
              <br />
              we are good at.
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-ink/70 lg:text-right">
            No discovery-call mystery about scope. Open a row and you get the exact
            list of what sits inside it — the same list our delivery team works from.
          </p>
        </div>

        {/* Rows */}
        <div>
          {rows.map((row, idx) => {
            const isOpen = open === row.id;
            return (
              <div key={row.id} className="border-b-2 border-ink last:border-b-0">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : row.id)}
                  aria-expanded={isOpen}
                  className={`group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 px-5 py-7 text-left transition-colors sm:px-8 xl:px-12 ${
                    isOpen ? 'bg-ink text-paper' : 'bg-paper text-ink hover:bg-volt'
                  }`}
                >
                  <span
                    className={`b-label ${isOpen ? 'text-volt' : 'text-ink/40 group-hover:text-ink'}`}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <span className="min-w-0">
                    <span className="b-display block text-3xl leading-none sm:text-4xl lg:text-5xl">
                      {row.name}
                    </span>
                    <span
                      className={`mt-3 block text-base font-medium leading-7 ${
                        isOpen ? 'text-paper/70' : 'text-ink/60'
                      }`}
                    >
                      {row.line}
                    </span>
                  </span>

                  <span
                    className={`flex h-11 w-11 flex-shrink-0 items-center justify-center border-2 ${
                      isOpen ? 'border-volt text-volt' : 'border-ink text-ink'
                    }`}
                  >
                    {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="animate-fadeIn grid gap-10 border-t-2 border-ink bg-paper px-5 py-10 sm:px-8 lg:grid-cols-[1fr_1.35fr] xl:px-12">
                    <div>
                      <p className="max-w-md text-base leading-8 text-ink/80">{row.body}</p>

                      <div className="mt-7 flex flex-wrap gap-2.5">
                        {row.logos.map((logo) => (
                          <span
                            key={logo}
                            className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-paper"
                          >
                            <img
                              src={`/icons/${logo}.svg`}
                              alt=""
                              aria-hidden="true"
                              className="h-5 w-5"
                              loading="lazy"
                              width="20"
                              height="20"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                            />
                          </span>
                        ))}
                      </div>

                      <Link
                        to={row.to}
                        className="b-btn mt-8 bg-ink text-paper shadow-hard-sm hover:bg-volt hover:text-ink"
                      >
                        Full {row.name.toLowerCase()} scope →
                      </Link>
                    </div>

                    <ul className="grid gap-px self-start border-2 border-ink bg-ink sm:grid-cols-2">
                      {row.items.map((item) => (
                        <li
                          key={item}
                          className="bg-paper px-4 py-3.5 text-sm font-semibold leading-6 text-ink"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CapabilitiesBrutal;
