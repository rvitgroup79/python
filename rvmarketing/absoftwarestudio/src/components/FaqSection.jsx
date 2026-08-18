import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import Container from './Container';
import Reveal from './Reveal';

const faqs = [
  {
    question: 'What kind of projects do you take on?',
    answer: 'We work across two tracks: technology services — websites, e-commerce, mobile apps and digital marketing — and industry solutions, where we design and build custom software, CRM, automation and reporting platforms around a client\'s business processes.'
  },
  {
    question: 'Do you only build websites, or also custom software and business systems?',
    answer: 'Both. Alongside websites and stores, we build custom software, internal portals, dashboards and operations platforms for businesses that have outgrown off-the-shelf tools and need software shaped around how they actually work.'
  },
  {
    question: 'Which platforms and technologies do you work with?',
    answer: 'We work with Shopify, WooCommerce, WordPress, Wix and Squarespace; Zoho, Odoo, HubSpot and Salesforce; Microsoft 365, Dynamics 365, Power Automate, SharePoint and Teams; and custom stacks in React, Node.js, Laravel and Python.'
  },
  {
    question: 'Can you implement and support Microsoft 365 and the Power Platform?',
    answer: 'Yes. We provide independent implementation, configuration, migration, customization and ongoing support for Microsoft 365, Teams, SharePoint, Dynamics 365 and Power Automate — set up and managed around your team\'s needs.'
  },
  {
    question: 'Do you build custom CRM and workflow automation?',
    answer: 'Yes. We configure and customize CRMs, automate approvals and handoffs, connect your apps, and build custom business workflows so your team spends less time on manual, repetitive work.'
  },
  {
    question: 'Which industries do you build solutions for?',
    answer: 'We have delivered solutions across healthcare, restaurants and food delivery, recruitment, lending and financial services, e-commerce operations, education, field service and manufacturing — pairing platform expertise with real industry knowledge.'
  },
  {
    question: 'Do you work with our existing team and tools?',
    answer: 'Yes. We integrate with your existing marketing, CRM, commerce, accounting and operations tools, and work alongside your in-house team so day-to-day work keeps running smoothly.'
  },
  {
    question: 'How much does a project cost?',
    answer: 'Project costs vary by scope, platform and integrations. We usually provide a clear estimate after discovery and aligning on deliverables, and can structure work as a fixed project or an ongoing engagement.'
  },
  {
    question: 'How long does a typical project take?',
    answer: 'Most website and store projects are delivered in 8–12 weeks. Custom software and larger business platforms are scoped in phases, so you see working software early and we adjust as priorities become clearer.'
  },
  {
    question: 'Do you provide ongoing support and managed services?',
    answer: 'Yes. Beyond launch we offer maintenance, support, monitoring and continuous improvement under a clear SLA — covering websites, custom software, integrations and the business platforms your team relies on.'
  }
];

function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-white py-24" id="faq">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title mt-5">
            Answers for teams choosing a technology &amp; solutions partner
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            From websites and e-commerce to custom software, CRM, automation and business
            platforms — here's how we work and what to expect.
          </p>
        </Reveal>

        <div className="mt-14 grid items-start gap-4 md:grid-cols-2">
          {faqs.map((item, index) => {
            const isOpen = index === openIndex;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-[20px] border bg-white shadow-sm transition ${
                  isOpen ? 'border-brand-amber/40 shadow-soft' : 'border-slate-200'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition hover:bg-slate-50"
                >
                  <span className={`text-base font-semibold transition-colors ${isOpen ? 'text-amber-700' : 'text-brand-dark'}`}>
                    {item.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`flex-shrink-0 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-amber-600' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-5 text-sm leading-7 text-slate-600">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default FaqSection;
