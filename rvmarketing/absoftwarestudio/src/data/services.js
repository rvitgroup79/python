import { Sparkles as AiServicesIcon } from 'lucide-react';
import { Code2, Monitor, ShoppingCart, Bot, Megaphone, Mail , Smartphone } from 'lucide-react';

// Single source of truth for service categories — used by the home ServicesSection
// (tabbed overview) and the detailed /services page.
export const serviceCategories = [
  {
    id: 'ecommerce',
    logos: ['shopify-7AB55C', 'woocommerce-96588A', 'bigcommerce-121118', 'prestashop-DF0067'],
    label: 'E-commerce',
    icon: ShoppingCart,
    description: 'High-converting stores and connected commerce operations — built on the right platform, optimised to sell and integrated cleanly with the rest of your stack.',
    services: [
      { title: 'Shopify & Shopify Plus', description: 'Conversion-led Shopify and Shopify Plus builds — custom Liquid themes, apps, checkout extensions and headless storefronts.' },
      { title: 'WooCommerce', description: 'Flexible WooCommerce stores on WordPress with custom plugins, subscriptions and payment-gateway integrations.' },
      { title: 'Magento / Adobe Commerce', description: 'Enterprise catalogues, B2B pricing and multi-store setups on Magento / Adobe Commerce.' },
      { title: 'BigCommerce', description: 'Scalable hosted commerce on BigCommerce with headless storefronts and ERP integrations.' },
      { title: 'Headless commerce', description: 'API-first storefronts with React / Next.js front-ends on Shopify Hydrogen or commerce APIs for maximum speed.' },
      { title: 'Store migration & replatforming', description: 'Migrate between Shopify, WooCommerce and Magento without losing SEO, data or sales.' },
      { title: 'Conversion rate optimization (CRO)', description: 'Systematic testing and UX improvements that lift conversion rates across your store.' },
      { title: 'ERP, payment & POS integration', description: 'Connect your commerce stack to ERP, payment providers and point-of-sale systems.' }
    ]
  },
  {
    id: 'ai',
    logos: ['googlegemini-8E75B2', 'perplexity-1FB8CD', 'zapier-FF4F00', 'python-3776AB'],
    label: 'AI Services & Automation',
    icon: AiServicesIcon,
    description: 'Practical AI and automation wired into the systems you already run — AI-powered e-commerce, workflow automation, CRM and ERP intelligence, email automation, data enrichment and custom AI agents built on your own data.',
    services: [
      { title: 'AI for e-commerce', description: 'AI site search, personalised recommendations, catalogue and product-description enrichment, review intelligence and 24/7 AI support agents for Shopify, WooCommerce, Magento and BigCommerce stores.' },
      { title: 'Workflow automation (n8n · Zapier · Make)', description: 'Automated handoffs between store, CRM, ERP, helpdesk and accounting — with retries, error handling and alerting instead of silent failures.' },
      { title: 'AI agents, chatbots & RAG assistants', description: 'Assistants grounded in your own documents and data, with citations, permissions and human-in-the-loop checkpoints for anything customer-facing.' },
      { title: 'CRM & ERP automation', description: 'AI lead scoring and routing, call summarisation, quote generation and forecasting across Zoho, HubSpot, GoHighLevel, Salesforce, Odoo and Dynamics 365.' },
      { title: 'Email & outbound automation', description: 'Lifecycle flows, cold-outreach sequencing, AI copy and subject-line testing, reply classification and the deliverability engineering underneath it all.' },
      { title: 'AI data enrichment & lead intelligence', description: 'Company and contact enrichment, email verification, ICP scoring, deduplication and AI research briefs that make personalisation possible at list scale.' },
      { title: 'Document intelligence & RPA', description: 'OCR plus LLM extraction turning invoices, POs and contracts into structured records, and RPA for legacy systems with no API.' },
      { title: 'Custom AI development', description: 'Forecasting, computer vision, speech analytics, recommendation engines, model selection and evals — deployed privately where the data demands it.' }
    ]
  },
  {
    id: 'mobile',
    logos: ['apple-000000', 'android-3DDC84', 'react-61DAFB', 'flutter-02569B'],
    label: 'Mobile App Development',
    icon: Smartphone,
    description: 'Native and cross-platform mobile apps — designed, built and maintained by one team, so your product ships fast and keeps performing across iOS and Android.',
    services: [
      { title: 'iOS (Swift)', description: 'Native iOS apps built in Swift for the Apple ecosystem — smooth, secure and tuned for the App Store.' },
      { title: 'Android (Kotlin)', description: 'Native Android apps in Kotlin — robust, scalable and optimised across the full range of devices.' },
      { title: 'React Native', description: 'Cross-platform apps from a single React Native codebase, shipping to iOS and Android together.' },
      { title: 'Flutter', description: 'High-performance cross-platform apps with Flutter — one codebase, a native feel on both platforms.' },
      { title: 'On-demand & marketplace apps', description: 'Food delivery, taxi booking, healthcare, fintech and marketplace platforms built to scale.' },
      { title: 'Custom business apps', description: 'Tailored apps across fitness, real estate, e-commerce, education and social — mapped to your workflow.' },
      { title: 'App UI/UX design', description: 'Interface and experience design that makes your app easy to use — and easy to trust.' },
      { title: 'App maintenance & support', description: 'Ongoing updates, monitoring, store releases and dedicated developers long after launch.' }
    ]
  },
  {
    id: 'cms',
    logos: ['wordpress-21759B', 'webflow-146EF5', 'wix-0C6EFC', 'squarespace-111111'],
    label: 'CMS & Websites',
    icon: Monitor,
    description: 'Fast, beautiful, easy-to-manage websites on the platform that fits your team — designed to convert and built to be maintained without a developer on call.',
    services: [
      { title: 'WordPress', description: 'Custom WordPress themes and plugins with ACF, Gutenberg blocks and headless WordPress builds.' },
      { title: 'Webflow', description: 'Designer-grade, CMS-driven Webflow sites with clean structure and easy client handover.' },
      { title: 'Squarespace', description: 'Polished, low-maintenance Squarespace sites with custom code and integrations.' },
      { title: 'Wix', description: 'Fast to launch Wix and Wix Studio sites with Velo custom functionality.' },
      { title: 'Headless CMS (Strapi / Sanity)', description: 'Content APIs on Strapi or Sanity powering web and app front-ends in React / Next.js.' },
      { title: 'Landing pages & microsites', description: 'High-converting campaign pages built for speed and A/B testing.' },
      { title: 'Core Web Vitals & performance', description: 'Speed, accessibility and SEO-ready foundations that pass Core Web Vitals.' },
      { title: 'Website care & maintenance', description: 'Updates, backups, security and ongoing improvements under a clear SLA.' }
    ]
  },
  {
    id: 'custom',
    logos: ['react-61DAFB', 'nodedotjs-5FA04E', 'python-3776AB', 'laravel-FF2D20'],
    label: 'Custom Development',
    icon: Code2,
    description: 'Bespoke software engineered around your exact workflow — robust, secure and scalable back-ends and applications built with the right stack for the job.',
    services: [
      { title: 'Python', description: 'Backends, automation, data pipelines and services built in Python.' },
      { title: 'Django', description: 'Secure, batteries-included web apps and admin tools on Django.' },
      { title: 'FastAPI', description: 'High-performance REST APIs and microservices with FastAPI and async Python.' },
      { title: 'PHP', description: 'Reliable PHP back-ends, custom platforms and legacy maintenance.' },
      { title: 'Laravel', description: 'Elegant, maintainable apps with Laravel — APIs, queues, jobs and dashboards.' },
      { title: 'CodeIgniter', description: 'Lightweight CodeIgniter apps and modernization of older PHP systems.' },
      { title: 'Node.js & React', description: 'Full-stack web apps and SaaS products with Node.js, React and Next.js.' },
      { title: 'REST & GraphQL APIs', description: 'Robust REST and GraphQL APIs and third-party integrations.' }
    ]
  },
  {
    id: 'crm',
    logos: ['zoho-226DB4', 'odoo-714B67', 'hubspot-FF7A59'],
    label: 'CRM',
    icon: Bot,
    description: 'Unify your operations and remove manual work — CRM and ERP done right, business-productivity platforms set up around your team, plus practical automation wired into the workflows you run every day.',
    services: [
      { title: 'Zoho CRM & Zoho One', description: 'Full Zoho CRM and Zoho One implementation — pipelines, blueprints, lead routing and adoption, connected to your email, telephony and finance tools.' },
      { title: 'Odoo ERP', description: 'Odoo across CRM, inventory, purchasing and accounting, with custom modules and clean migration from legacy ERP systems.' },
      { title: 'Salesforce & HubSpot', description: 'CRM configuration, automation, custom objects and integrations built around how your sales and service teams actually work.' },
      { title: 'Microsoft 365, Teams & SharePoint', description: 'Independent setup, migration, configuration and support for Microsoft 365, Teams, SharePoint and OneDrive — secure communication, collaboration and document management.' },
      { title: 'Dynamics 365 & Power Automate', description: 'Microsoft Dynamics 365 CRM configuration and Power Automate workflow automation, integrated with the tools your team already uses.' },
      { title: 'Workflow automation (n8n · Zapier · Make)', description: 'Connect your apps and automate handoffs with n8n, Zapier and Make — no more copy-paste between CRM, billing and support.' },
      { title: 'AI agents & chatbots', description: 'Custom AI assistants and chatbots built on OpenAI and RAG, trained on your data, with human-in-the-loop controls.' },
      { title: 'OpenAI / GenAI integration', description: 'Production-ready GenAI features — drafting, summarisation, classification — wired into your products via the OpenAI API.' }
    ]
  },
  {
    id: 'marketing',
    logos: ['hubspot-FF7A59', 'mailchimp-FFB81C', 'zapier-FF4F00'],
    label: 'Digital Marketing',
    icon: Megaphone,
    description: 'Get found, get traffic, get customers — modern search, AI-era visibility and marketing automation that turn attention into measurable pipeline.',
    services: [
      { title: 'SEO (technical & on-page)', description: 'Technical SEO, site architecture, Core Web Vitals and on-page content that builds and compounds over time.' },
      { title: 'GEO / AEO', description: 'AI search optimization — Generative & Answer Engine Optimization so your brand surfaces in ChatGPT, Gemini, Perplexity and Google AI Overviews.' },
      { title: 'LLM visibility & schema', description: 'Structured data, entity and schema markup that helps AI engines understand and cite your content.' },
      { title: 'Social media marketing', description: 'Organic and paid social across Meta, LinkedIn and Instagram that builds audience and pipeline.' },
      { title: 'PPC & Google Ads', description: 'Search, Shopping and Performance Max campaigns managed to clear ROAS targets.' }
    ]
  },
  {
    id: 'email',
    logos: ['mailchimp-FFB81C', 'brevo-0B996E', 'zoho-226DB4', 'hubspot-FF7A59'],
    label: 'Email Marketing',
    icon: Mail,
    description: 'Lifecycle email and marketing automation that turns subscribers into repeat customers — the right platform, well-structured flows, clean data and messaging that actually gets opened and clicked.',
    services: [
      { title: 'Klaviyo', description: 'Advanced Klaviyo flows and segmentation for e-commerce — welcome, abandoned cart, browse abandonment, post-purchase and win-back automations tied directly to revenue.' },
      { title: 'Mailchimp', description: 'Mailchimp campaigns, customer journeys and audience segmentation for newsletters, onboarding and re-engagement.' },
      { title: 'HubSpot Marketing', description: 'HubSpot email, workflows and lead nurturing connected to the CRM, with lifecycle stages, lead scoring and reporting.' },
      { title: 'Brevo & ActiveCampaign', description: 'Marketing automation, transactional email and multi-step journeys built in Brevo (Sendinblue) and ActiveCampaign.' },
      { title: 'Zoho Campaigns & Omnisend', description: 'Email and SMS automation in Zoho Campaigns and Omnisend, integrated cleanly with your store and CRM data.' },
      { title: 'Cold email & outreach', description: 'Automated cold-email and sales-outreach sequences with built-in deliverability and inbox rotation, using tools like Instantly.ai, Apollo.io, Smartlead and Lemlist.' },
      { title: 'Automation & lifecycle flows', description: 'Welcome series, abandoned-cart, post-purchase, re-engagement and win-back sequences mapped to the full customer journey.' },
      { title: 'Segmentation & personalization', description: 'Behaviour- and data-driven segments with dynamic content and personalization that lift open, click and conversion rates.' },
      { title: 'Deliverability & A/B testing', description: 'Domain authentication (SPF, DKIM, DMARC), list hygiene and ongoing subject-line and content A/B testing to improve inbox placement and ROI.' }
    ]
  }
];
