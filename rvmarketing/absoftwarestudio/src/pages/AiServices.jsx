import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Boxes,
  Brain,
  ChevronDown,
  CreditCard,
  Database,
  FileText,
  Gauge,
  Headphones,
  Image as ImageIcon,
  Languages,
  LineChart,
  Mail,
  MessageSquare,
  Mic,
  Network,
  Package,
  PhoneCall,
  Plug,
  RefreshCw,
  Rocket,
  ScanLine,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  SquareStack,
  Tags,
  Target,
  TrendingUp,
  Truck,
  Users,
  Wand2,
  Webhook,
  Workflow,
  Zap
} from 'lucide-react';
import Container from '../components/Container';
import Reveal from '../components/Reveal';
import PageHeader from '../components/PageHeader';
import CtaBanner from '../components/CtaBanner';

// ---------------------------------------------------------------------------
// AI Services — one page covering the full AI & automation catalogue.
// E-commerce leads (it is where most of this work lands), then workflow
// automation, CRM/ERP, email, data enrichment and custom AI for any business.
// Content is deliberately brand-neutral so the page is identical across the
// network; only the surrounding template supplies the brand.
// ---------------------------------------------------------------------------

// Platforms shown in the hero card. Every slug here ships in /public/icons on
// all brands, so nothing renders as a broken image.
const heroTech = [
  { label: 'Shopify', slug: 'shopify', color: '7AB55C' },
  { label: 'HubSpot', slug: 'hubspot', color: 'FF7A59' },
  { label: 'Zoho', slug: 'zoho', color: '226DB4' },
  { label: 'Odoo ERP', slug: 'odoo', color: '714B67' },
  { label: 'Zapier', slug: 'zapier', color: 'FF4F00' },
  { label: 'Gemini', slug: 'googlegemini', color: '8E75B2' },
  { label: 'Perplexity', slug: 'perplexity', color: '1FB8CD' },
  { label: 'Python', slug: 'python', color: '3776AB' }
];

const heroRatings = ['Clutch 4.8★', 'Google 4.1★', 'Upwork Top Rated'];

const heroStats = [
  { value: '4,500+', label: 'Projects delivered' },
  { value: '2-4 wks', label: 'To your first pilot' }
];

// Right-hand hero card: what we automate with, plus the review badges.
function HeroCard() {
  return (
    <div className="rounded-[32px] border border-white/12 bg-white/[0.06] p-6 shadow-2xl backdrop-blur-xl">
      <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.05] px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs text-slate-400">Featured service</p>
          <p className="truncate text-sm font-semibold text-white">AI &amp; Automation</p>
        </div>
        <span className="flex-shrink-0 rounded-full border border-white/10 bg-white/[0.06] text-slate-200 px-2.5 py-1 text-xs font-medium">
          Since 2007
        </span>
      </div>

      <p className="mt-5 text-xs text-slate-400">Platforms &amp; tools we automate</p>
      <div className="mt-3 grid grid-cols-2 gap-3">
        {heroTech.map((t) => (
          <div key={t.label} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
            <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white">
              <img
                src={`/icons/${t.slug}-${t.color}.svg`}
                alt={`${t.label} logo`}
                className="h-6 w-6"
                loading="lazy"
                width="24"
                height="24"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            </span>
            <span className="truncate text-sm font-medium text-slate-200">{t.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-2 border-t border-white/10 pt-5">
        {heroRatings.map((r) => (
          <span
            key={r}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] text-slate-200 px-3 py-1.5 text-xs font-medium"
          >
            <ShieldCheck size={13} className="text-brand-gold" />
            {r}
          </span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/10 pt-5">
        {heroStats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
            <p className="text-2xl font-semibold text-white">{s.value}</p>
            <p className="mt-1 text-xs leading-5 text-slate-400">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const outcomes = [
  { value: '60-80%', label: 'of repetitive manual steps removed from a typical ops workflow' },
  { value: '10-25%', label: 'lift in store conversion from AI search, recommendations and CRO' },
  { value: '24/7', label: 'AI support and sales coverage without adding headcount' },
  { value: '2-4 wks', label: 'to a working pilot you can measure before committing further' }
];

const ecommerceAi = [
  {
    icon: FileText,
    title: 'AI product descriptions & catalogue enrichment',
    description:
      'Generate on-brand titles, descriptions, bullet points, specs and metafields across thousands of SKUs — with tone rules, translation and a human review step before anything publishes.'
  },
  {
    icon: Search,
    title: 'AI site search & merchandising',
    description:
      'Semantic and vector search that understands intent, synonyms and typos, plus automated merchandising rules that push margin, stock-heavy and best-converting products to the top.'
  },
  {
    icon: SquareStack,
    title: 'Personalised recommendations',
    description:
      'Related, upsell, cross-sell and "complete the look" blocks driven by real behaviour and purchase history — on product pages, cart, checkout and post-purchase.'
  },
  {
    icon: Headphones,
    title: 'AI support agents for stores',
    description:
      'Chat and email agents trained on your catalogue, policies and order data — answering "where is my order", sizing, stock and returns questions, and handing off to a human with full context.'
  },
  {
    icon: RefreshCw,
    title: 'Abandoned cart & win-back automation',
    description:
      'Browse, cart and checkout abandonment flows with AI-written variants, smart send times and product-aware content — plus win-back and replenishment sequences tied to real revenue.'
  },
  {
    icon: MessageSquare,
    title: 'Review & UGC intelligence',
    description:
      'Summarise reviews into buyer-useful highlights, auto-surface objections to fix, route negative feedback to support, and request reviews at the moment a customer is most likely to leave one.'
  },
  {
    icon: CreditCard,
    title: 'Pricing & promotion intelligence',
    description:
      'Competitor and margin-aware pricing recommendations, automated promotion scheduling, and guardrails so discounts never quietly eat your contribution margin.'
  },
  {
    icon: Package,
    title: 'Demand forecasting & inventory automation',
    description:
      'Forecast demand per SKU and location, trigger reorder points automatically, flag dead stock, and keep your store, ERP and 3PL in agreement about what is actually available.'
  },
  {
    icon: Truck,
    title: 'Order, fulfilment & returns automation',
    description:
      'Order routing, split shipments, carrier selection, tracking notifications and self-serve returns — wired between store, ERP, WMS and 3PL so nobody re-keys an order again.'
  },
  {
    icon: ShieldCheck,
    title: 'Fraud & chargeback screening',
    description:
      'Risk-scoring on incoming orders, automatic holds and review queues for the edge cases, and evidence packs assembled automatically when a chargeback does land.'
  },
  {
    icon: ImageIcon,
    title: 'AI product imagery & variants',
    description:
      'Background clean-up, lifestyle and on-model variants, consistent aspect ratios and alt text generated at catalogue scale — with brand-safety review built into the pipeline.'
  },
  {
    icon: TrendingUp,
    title: 'AI search visibility (SEO, GEO & AEO)',
    description:
      'Structured data, entity markup and content built so your products surface in Google AI Overviews, ChatGPT, Gemini and Perplexity — not just in classic blue-link results.'
  }
];

const automation = [
  {
    icon: Workflow,
    title: 'n8n workflow automation',
    description:
      'Self-hosted or cloud n8n workflows for the logic Zapier cannot reach — branching, retries, queues, custom code steps and full audit trails, owned by you rather than rented.'
  },
  {
    icon: Zap,
    title: 'Zapier & Make automations',
    description:
      'Fast, reliable app-to-app automation for the long tail of everyday handoffs, built with proper error handling and alerting instead of silent failures.'
  },
  {
    icon: Settings2,
    title: 'Power Automate & RPA',
    description:
      'Microsoft Power Automate flows and robotic process automation for legacy systems with no API — the screens and spreadsheets your team still works around.'
  },
  {
    icon: ScanLine,
    title: 'Document & invoice processing',
    description:
      'OCR plus LLM extraction that turns invoices, POs, packing slips, contracts and forms into structured records in your ERP or accounting system, with confidence thresholds and exception queues.'
  },
  {
    icon: Users,
    title: 'Approval & escalation workflows',
    description:
      'Quote, discount, purchase and leave approvals routed by rules, chased automatically, escalated on SLA breach, and logged so audits stop being a scavenger hunt.'
  },
  {
    icon: Plug,
    title: 'Integration & data sync',
    description:
      'Two-way sync between store, CRM, ERP, helpdesk, accounting and warehouse systems — with conflict rules, idempotency and reconciliation, so the same customer is one customer everywhere.'
  },
  {
    icon: BarChart3,
    title: 'Automated reporting & alerting',
    description:
      'Daily and weekly operating reports assembled and delivered on their own, plus anomaly alerts when revenue, stock, ad spend or error rates move outside their normal band.'
  },
  {
    icon: MessageSquare,
    title: 'Slack, Teams & WhatsApp bots',
    description:
      'Internal bots that answer questions from your own systems, capture requests, post approvals and let your team trigger workflows without opening another dashboard.'
  },
  {
    icon: Database,
    title: 'Scheduled data pipelines',
    description:
      'Scheduled extraction, cleaning, transformation and loading between platforms, warehouses and spreadsheets — with monitoring so a broken run is noticed by us, not by your client.'
  },
  {
    icon: Webhook,
    title: 'APIs, webhooks & custom middleware',
    description:
      'When no connector exists, we build one — typed APIs, webhook receivers, retry queues and middleware services that hold the whole automation estate together.'
  }
];

const crmErp = [
  {
    icon: Bot,
    title: 'Zoho CRM & Zoho One automation',
    description:
      'Blueprints, workflow rules, Deluge functions and Zoho Flow orchestration across CRM, Books, Desk, Inventory and Campaigns — plus AI summaries and next-step suggestions for reps.'
  },
  {
    icon: Target,
    title: 'HubSpot AI workflows',
    description:
      'Lifecycle stages, lead scoring, sequences and AI-assisted content inside HubSpot, connected to your store and billing data so reporting reflects reality.'
  },
  {
    icon: LineChart,
    title: 'Salesforce automation',
    description:
      'Flows, custom objects, validation and integration work in Salesforce, with AI assistance for summarisation, drafting and pipeline hygiene.'
  },
  {
    icon: Workflow,
    title: 'GoHighLevel (GHL) automation',
    description:
      'GHL workflows, pipelines, funnels and calendars built out properly — SMS and email sequences, missed-call text-back, review requests, sub-account setup for agencies, and AI agents plugged into the workflow builder.'
  },
  {
    icon: Boxes,
    title: 'Odoo ERP automation',
    description:
      'Automated purchasing, inventory moves, manufacturing steps, invoicing and custom Odoo modules — with AI on top for forecasting and document handling.'
  },
  {
    icon: Network,
    title: 'Dynamics 365 & Power Platform',
    description:
      'Dynamics 365 configuration with Power Automate, Power Apps and Power BI, integrated with Microsoft 365, Teams and SharePoint the way your team already works.'
  },
  {
    icon: Gauge,
    title: 'AI lead scoring & routing',
    description:
      'Score inbound leads on fit and intent the moment they arrive, route them to the right owner instantly, and stop good enquiries ageing in an unassigned queue.'
  },
  {
    icon: PhoneCall,
    title: 'Call & meeting intelligence',
    description:
      'Automatic transcription, summaries, action items and CRM field updates from sales calls and meetings — so notes get written whether or not anyone remembers to write them.'
  },
  {
    icon: FileText,
    title: 'Quote & proposal generation',
    description:
      'Quotes, proposals and SOWs generated from CRM data and your pricing rules, sent for e-signature, and written back to the deal record automatically.'
  },
  {
    icon: TrendingUp,
    title: 'Forecasting & pipeline analytics',
    description:
      'Forecasts built on actual historical conversion behaviour rather than rep optimism, with dashboards that show where deals really stall.'
  },
  {
    icon: Headphones,
    title: 'Ticket triage & deflection',
    description:
      'Auto-classify, prioritise and route support tickets, draft replies from your knowledge base, and deflect the repetitive questions before they reach a human.'
  }
];

const emailAutomation = [
  {
    icon: Mail,
    title: 'Lifecycle & e-commerce flows',
    description:
      'Welcome, browse and cart abandonment, post-purchase, replenishment, win-back and VIP flows in Klaviyo or Omnisend, segmented on real store behaviour and attributed to revenue.'
  },
  {
    icon: Send,
    title: 'Campaign & journey automation',
    description:
      'Newsletters, onboarding journeys and nurture tracks in Mailchimp, Brevo, ActiveCampaign or Zoho Campaigns, with clean templates and reusable modular blocks.'
  },
  {
    icon: Rocket,
    title: 'Cold outreach at scale',
    description:
      'Multi-inbox outbound with Instantly, Smartlead, Apollo or Lemlist — domain and inbox rotation, sensible daily volumes, and sequencing that does not get you blocklisted.'
  },
  {
    icon: Wand2,
    title: 'AI copy, subject lines & variants',
    description:
      'On-brand email copy and subject-line variants generated per segment and per product, so testing is not limited by how much writing time you have.'
  },
  {
    icon: ShieldCheck,
    title: 'Deliverability engineering',
    description:
      'SPF, DKIM and DMARC set up correctly, domain warm-up, list hygiene, bounce and complaint handling, and seed testing — the unglamorous work that decides whether any of it gets seen.'
  },
  {
    icon: Languages,
    title: 'Reply classification & routing',
    description:
      'AI reads and classifies replies — interested, not now, wrong person, unsubscribe, out of office — routes the real ones to a human and updates the CRM for the rest.'
  },
  {
    icon: Tags,
    title: 'Segmentation & personalisation',
    description:
      'Behaviour, value and lifecycle-based segments with dynamic content blocks, so a first-time browser and a repeat VIP never receive the same email.'
  },
  {
    icon: BarChart3,
    title: 'Testing & revenue attribution',
    description:
      'Structured A/B testing on subject, offer, timing and creative, reported against revenue per recipient rather than open rates alone.'
  }
];

const enrichment = [
  {
    icon: Database,
    title: 'Company & contact enrichment',
    description:
      'Turn a bare domain or company name into a full record — size, industry, location, tech stack, funding and decision-maker contacts — appended automatically.'
  },
  {
    icon: Mail,
    title: 'Email discovery & verification',
    description:
      'Find and validate work email addresses through multi-source discovery and verification, so bounce rates stay low and sending reputation stays intact.'
  },
  {
    icon: Gauge,
    title: 'ICP scoring & prioritisation',
    description:
      'Score every record against your ideal customer profile so sales works the top of the list instead of the top of the alphabet.'
  },
  {
    icon: ScanLine,
    title: 'Technographic & platform detection',
    description:
      'Detect the platforms, apps and payment stack a business actually runs — the difference between a generic pitch and one that names their real problem.'
  },
  {
    icon: RefreshCw,
    title: 'Deduplication & data hygiene',
    description:
      'Fuzzy-match duplicates, normalise names, addresses and domains, and run continuous hygiene so your CRM does not decay back into noise.'
  },
  {
    icon: TrendingUp,
    title: 'Intent & buying signals',
    description:
      'Monitor hiring, funding, technology changes, reviews and site activity, and trigger outreach when a signal says the timing is right.'
  },
  {
    icon: Brain,
    title: 'AI research briefs & personalisation',
    description:
      'AI reads each prospect’s site and public footprint and writes a short brief plus a genuinely specific opening line — personalisation at list scale.'
  },
  {
    icon: Plug,
    title: 'Auto-enrichment inside your CRM',
    description:
      'Enrichment runs on record creation, so every new lead lands complete, scored and routed without anyone opening a spreadsheet.'
  }
];

const customAi = [
  {
    icon: Brain,
    title: 'RAG assistants on your own data',
    description:
      'Retrieval-augmented assistants grounded in your documents, policies, tickets and product data, with citations and strict scoping so answers stay accurate.'
  },
  {
    icon: Bot,
    title: 'Multi-step AI agents',
    description:
      'Agents that plan and execute real tasks against your tools and APIs, with permissions, spend limits, approvals and human-in-the-loop checkpoints.'
  },
  {
    icon: Sparkles,
    title: 'Internal copilots',
    description:
      'Role-specific copilots for sales, support, finance and operations that answer from internal systems and draft the work rather than just discussing it.'
  },
  {
    icon: FileText,
    title: 'Document intelligence',
    description:
      'Classification, extraction, comparison and summarisation across contracts, claims, invoices and reports, with structured output your systems can consume.'
  },
  {
    icon: ImageIcon,
    title: 'Computer vision & inspection',
    description:
      'Image classification, defect detection, counting and OCR for manufacturing, logistics, retail and field operations.'
  },
  {
    icon: Mic,
    title: 'Speech & call analytics',
    description:
      'Transcription, diarisation, sentiment and compliance checks across sales and support calls, in the languages your customers actually speak.'
  },
  {
    icon: LineChart,
    title: 'Forecasting & anomaly detection',
    description:
      'Demand, revenue, churn and cost forecasting, plus anomaly detection that flags the unusual before it becomes a month-end surprise.'
  },
  {
    icon: SquareStack,
    title: 'Recommendation engines',
    description:
      'Custom recommendation and ranking models where an off-the-shelf app does not fit your catalogue, margins or business rules.'
  },
  {
    icon: Settings2,
    title: 'Model selection, tuning & evals',
    description:
      'Choosing the right model for cost and quality, prompt and retrieval tuning, fine-tuning where it earns its keep, and evaluation suites that catch regressions.'
  },
  {
    icon: ShieldCheck,
    title: 'Private deployment & governance',
    description:
      'Self-hosted or VPC deployments, data-residency controls, PII redaction, access policies and audit logging for regulated and privacy-sensitive workloads.'
  }
];

const toolGroups = [
  {
    label: 'AI models & frameworks',
    tools: [
      'OpenAI GPT', 'Anthropic Claude', 'Google Gemini', 'Llama', 'Mistral', 'LangChain',
      'LlamaIndex', 'Hugging Face', 'Whisper', 'Pinecone', 'Weaviate', 'pgvector'
    ]
  },
  {
    label: 'Automation & integration',
    tools: [
      'n8n', 'Zapier', 'Make', 'Power Automate', 'Workato', 'Tray.io', 'Celigo',
      'Pipedream', 'Airbyte', 'Webhooks & REST', 'Cron & queues', 'Custom middleware'
    ]
  },
  {
    label: 'E-commerce',
    tools: [
      'Shopify & Shopify Plus', 'Hydrogen (headless)', 'WooCommerce', 'Magento / Adobe Commerce',
      'BigCommerce', 'Algolia', 'Searchspring', 'Rebuy', 'Gorgias', 'Yotpo',
      'Recharge', 'Loop Returns', 'ShipStation'
    ]
  },
  {
    label: 'CRM & ERP',
    tools: [
      'Zoho CRM & Zoho One', 'HubSpot', 'GoHighLevel (GHL)', 'Salesforce', 'Odoo',
      'Dynamics 365', 'Pipedrive', 'Freshworks', 'NetSuite', 'SAP Business One'
    ]
  },
  {
    label: 'Email & outbound',
    tools: [
      'Klaviyo', 'Mailchimp', 'Brevo', 'ActiveCampaign', 'Omnisend', 'Zoho Campaigns',
      'GoHighLevel', 'Instantly', 'Smartlead', 'Apollo', 'Lemlist', 'SendGrid', 'Postmark'
    ]
  },
  {
    label: 'Data & enrichment',
    tools: [
      'Clay', 'Apollo', 'Clearbit', 'Hunter', 'ZeroBounce', 'NeverBounce',
      'BuiltWith', 'Store Leads', 'Google Sheets', 'BigQuery', 'Airtable'
    ]
  },
  {
    label: 'Support & messaging',
    tools: [
      'Intercom', 'Zendesk', 'Gorgias', 'Freshdesk', 'Slack', 'Microsoft Teams',
      'WhatsApp Business API', 'Twilio'
    ]
  },
  {
    label: 'Analytics & BI',
    tools: [
      'GA4', 'Looker Studio', 'Power BI', 'Metabase', 'Segment', 'Mixpanel', 'Hotjar'
    ]
  }
];

const process = [
  {
    step: '01',
    title: 'Automation audit',
    description:
      'We map how work actually flows today, time the manual steps, and put a number on what each one costs you per month.'
  },
  {
    step: '02',
    title: 'Blueprint & business case',
    description:
      'A prioritised roadmap ranked by payback — what to automate first, which tools to use, what it costs to build and to run.'
  },
  {
    step: '03',
    title: 'Pilot in 2-4 weeks',
    description:
      'We build the highest-value workflow first and put it in front of real users, so you are judging a working system rather than a slide.'
  },
  {
    step: '04',
    title: 'Rollout & integration',
    description:
      'The rest of the roadmap gets built, connected to your store, CRM and ERP, documented and handed over with your team trained on it.'
  },
  {
    step: '05',
    title: 'Run, monitor & improve',
    description:
      'Monitoring, error handling, model and cost tuning, and a monthly review of what the automation is actually returning.'
  }
];

const engagements = [
  {
    title: 'Automation sprint',
    timeline: '2-3 weeks',
    description:
      'A fixed-scope sprint to remove one painful manual process end to end — audit, build, test and handover.',
    points: ['Best for a single workflow', 'Fixed price, fixed scope', 'Working system at the end, not a report']
  },
  {
    title: 'AI build',
    timeline: '4-10 weeks',
    description:
      'A custom AI assistant, agent, enrichment pipeline or e-commerce AI feature designed, built, evaluated and deployed.',
    points: ['Discovery, build and evals included', 'Your data, your infrastructure', 'Documented and handed over']
  },
  {
    title: 'Managed AI & automation',
    timeline: 'Monthly retainer',
    description:
      'An ongoing team running and extending your automation estate — monitoring, fixes, new workflows and cost optimisation.',
    points: ['Dedicated hours each month', 'Monitoring and incident response', 'Continuous roadmap delivery']
  }
];

const faqs = [
  {
    q: 'Where should we start if we have never automated anything?',
    a: 'With the automation audit. We map your current workflows, time the manual steps and rank them by payback. Most teams find two or three processes that justify the whole programme on their own — we start there, prove the return, and expand from that.'
  },
  {
    q: 'Do you work with our existing tools or replace them?',
    a: 'We work with what you already have wherever it is sensible. Most of this is connecting Shopify, your CRM, your ERP, your helpdesk and your email platform properly. We only recommend replacing a tool when keeping it costs more than moving off it.'
  },
  {
    q: 'Is our data used to train AI models?',
    a: 'No. We use enterprise API tiers where inputs are not used for training, and for sensitive workloads we deploy self-hosted or VPC models so your data never leaves your environment. PII redaction, access controls and audit logging are part of the build, not an add-on.'
  },
  {
    q: 'What does it cost to run once it is live?',
    a: 'Running costs are usually model or API usage plus any platform subscriptions, and we design for that from the start — routing simple work to cheaper models, caching, and batching. You get a projected monthly running cost in the blueprint, before anything is built.'
  },
  {
    q: 'Can AI handle customer conversations without embarrassing us?',
    a: 'Only with the right guardrails, which is exactly how we build them. Agents are scoped to your data, answer with citations, refuse rather than guess when they are unsure, and escalate to a human with full context. We start with the safest use cases and widen the scope as the evaluation results earn it.'
  },
  {
    q: 'Do you build on Shopify specifically?',
    a: 'Yes — Shopify and Shopify Plus are where most of our e-commerce AI and automation work lands, including custom apps, Flow automations, headless Hydrogen storefronts and integrations to ERP, 3PL and marketing platforms. We do the same on WooCommerce, Magento and BigCommerce.'
  },
  {
    q: 'How do you measure whether it worked?',
    a: 'Every workflow ships with a baseline. Hours saved, tickets deflected, conversion rate, revenue per recipient, error rates — agreed before we build and reported after, so the value is a measurement rather than an opinion.'
  },
  {
    q: 'Can you work alongside our in-house developers?',
    a: 'Yes. We work as an extension of in-house teams regularly — shared repositories, your code standards, your review process — and we can hand over completely with documentation and training whenever you want to take it in-house.'
  }
];

function ServiceGrid({ items }) {
  return (
    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item, i) => {
        const Icon = item.icon;
        return (
          <Reveal
            key={item.title}
            delay={(i % 3) * 70}
            className="group rounded-3xl border border-slate-200 bg-white p-6 transition hover:border-brand-amber/40 hover:shadow-soft"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-amber to-brand-gold text-white shadow-soft">
              <Icon size={22} />
            </span>
            <h3 className="mt-5 text-base font-semibold text-brand-dark">{item.title}</h3>
            <p className="mt-2.5 text-sm leading-6 text-slate-600">{item.description}</p>
          </Reveal>
        );
      })}
    </div>
  );
}

// Two-column accordion, same interaction as the site-wide FaqSection: one
// panel open at a time, click the open one to close it.
function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="mt-12 grid items-start gap-4 md:grid-cols-2">
      {faqs.map((item, index) => {
        const isOpen = index === openIndex;
        return (
          <div
            key={item.q}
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
                {item.q}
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
                <p className="px-6 pb-5 text-sm leading-7 text-slate-600">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function SectionIntro({ id, eyebrow, title, description }) {
  return (
    <Reveal id={id} className="mx-auto max-w-3xl scroll-mt-28 text-center">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title mt-5">{title}</h2>
      <p className="mt-5 text-base leading-8 text-slate-600">{description}</p>
    </Reveal>
  );
}

function AiServices() {
  return (
    <div>
      <PageHeader
        eyebrow="AI & Automation"
        title="AI & automation that pays for itself"
        subtitle="AI-powered e-commerce, workflow automation, CRM and ERP intelligence, email automation and data enrichment — designed, built and run by one senior team. We start with the processes costing you the most, prove the return on a pilot, then scale it across the business."
        points={[
          'E-commerce AI: search, recommendations, catalogue, support & forecasting',
          'Automation across n8n, Zapier, Make, Power Automate and custom middleware',
          'CRM & ERP intelligence for Zoho, HubSpot, GoHighLevel, Salesforce and Odoo',
          'Custom AI agents, RAG assistants and enrichment pipelines on your own data'
        ]}
        media={<HeroCard />}
      >
        <Link
          to="/#contact"
          className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-amber to-brand-gold px-7 py-3.5 text-sm font-semibold text-slate-950 shadow-xl shadow-brand-amber/25 transition hover:shadow-brand-amber/40"
        >
          Book a free automation audit
          <ArrowRight size={16} className="transition group-hover:translate-x-1" />
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:border-white/40 hover:bg-white/10"
        >
          See all services
        </Link>
      </PageHeader>

      {/* Outcomes + primary CTA */}
      <section className="bg-page py-16">
        <Container>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map((item, i) => (
              <Reveal
                key={item.label}
                delay={i * 70}
                className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-soft"
              >
                <p className="text-3xl font-semibold text-brand-dark">{item.value}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.label}</p>
              </Reveal>
            ))}
          </div>

        </Container>
      </section>

      {/* E-commerce AI — the flagship block */}
      <section className="bg-white py-24">
        <Container>
          <SectionIntro
            id="ecommerce-ai"
            eyebrow="AI for e-commerce"
            title="Every part of a store an AI can make better"
            description="Most of our AI work lands on e-commerce, because that is where it pays back fastest — more conversion at the front, less manual work at the back. Built on Shopify and Shopify Plus, WooCommerce, Magento, BigCommerce and headless storefronts."
          />
          <ServiceGrid items={ecommerceAi} />
        </Container>
      </section>

      {/* Workflow & business automation */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionIntro
            id="automation"
            eyebrow="Workflow automation"
            title="Automate the work nobody should be doing by hand"
            description="Copy-paste between systems, chasing approvals, re-keying invoices, assembling the same report every Monday. We connect your tools properly and let the workflow run itself — with error handling and alerting, so a silent failure is not discovered by your customer."
          />
          <ServiceGrid items={automation} />
        </Container>
      </section>

      {/* CRM & ERP */}
      <section className="bg-white py-24">
        <Container>
          <SectionIntro
            id="crm-erp"
            eyebrow="CRM & ERP"
            title="Make your CRM and ERP do the admin"
            description="A CRM that reps avoid is an expensive address book. We automate the data entry, score and route leads on arrival, summarise calls, generate quotes and connect the CRM to your ERP and store — so the system does the recording and your team does the selling."
          />
          <ServiceGrid items={crmErp} />
        </Container>
      </section>

      {/* Email automation */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionIntro
            id="email-automation"
            eyebrow="Email & outbound"
            title="Email automation that reaches the inbox"
            description="Lifecycle flows that recover revenue, outbound that scales without burning domains, and the deliverability engineering underneath both. AI writes and tests the variants; the measurement stays tied to revenue."
          />
          <ServiceGrid items={emailAutomation} />
        </Container>
      </section>

      {/* Enrichment */}
      <section className="bg-white py-24">
        <Container>
          <SectionIntro
            id="ai-enrichment"
            eyebrow="AI data enrichment"
            title="Turn a thin list into intelligence you can act on"
            description="Enrichment, verification and scoring pipelines that take raw records and return complete, deduplicated, prioritised data — with AI research briefs that make personalisation possible at list scale rather than one prospect at a time."
          />
          <ServiceGrid items={enrichment} />
        </Container>
      </section>

      {/* Custom AI */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionIntro
            id="custom-ai"
            eyebrow="Custom AI solutions"
            title="Custom AI for any business, not just online stores"
            description="Manufacturing, healthcare, logistics, professional services, education, real estate and field operations. When an off-the-shelf tool does not fit the way you work, we build the assistant, agent or model pipeline around your actual process — with governance and private deployment where the data demands it."
          />
          <ServiceGrid items={customAi} />
        </Container>
      </section>

      {/* Tools */}
      <section className="bg-white py-24">
        <Container>
          <SectionIntro
            id="tools"
            eyebrow="Tools & platforms"
            title="The stack we build and automate with"
            description="We are not tied to one vendor. We pick the tool that fits the job, your budget and the systems you already run — and we are happy to work inside whatever you have already chosen."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {toolGroups.map((group, i) => (
              <Reveal
                key={group.label}
                delay={(i % 4) * 60}
                className="rounded-3xl border border-slate-200 bg-slate-50/60 p-6"
              >
                <p className="text-sm font-semibold text-brand-dark">{group.label}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700"
                    >
                      {tool}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-8 text-center text-xs leading-6 text-slate-500">
            All product and platform names are trademarks of their respective owners and are used for
            identification only. We provide independent implementation, integration and support services.
          </Reveal>
        </Container>
      </section>

      {/* Process */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionIntro
            id="process"
            eyebrow="How we deliver"
            title="From audit to running system in weeks"
            description="No twelve-month transformation programme. We find the expensive manual work, automate the highest-value piece first, and expand once it has proven itself in production."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {process.map((item, i) => (
              <Reveal
                key={item.step}
                delay={i * 70}
                className="rounded-3xl border border-slate-200 bg-white p-6"
              >
                <span className="text-sm font-semibold text-brand-amber">{item.step}</span>
                <h3 className="mt-3 text-base font-semibold text-brand-dark">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-6 text-slate-600">{item.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Engagement models */}
      <section className="bg-white py-24">
        <Container>
          <SectionIntro
            id="engagements"
            eyebrow="Ways to work with us"
            title="Pick the commitment that fits the problem"
            description="Whether you want one process fixed or an ongoing team running your automation estate, the starting point is the same conversation about what is costing you the most right now."
          />

          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {engagements.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 80}
                className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50/60 p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-amber">
                  {item.timeline}
                </p>
                <h3 className="mt-4 text-xl font-semibold text-brand-dark">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <Sparkles size={15} className="mt-1 flex-shrink-0 text-brand-amber" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/#contact"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-brand-amber transition hover:underline"
                >
                  Talk to us about this
                  <ArrowRight size={15} />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-24">
        <Container>
          <SectionIntro
            id="ai-faq"
            eyebrow="FAQ"
            title="The questions we get asked most"
            description="If yours is not here, ask us directly — we will give you a straight answer, including when AI is not the right tool for the job."
          />

          <FaqAccordion />
        </Container>
      </section>

      <CtaBanner />
    </div>
  );
}

export default AiServices;
