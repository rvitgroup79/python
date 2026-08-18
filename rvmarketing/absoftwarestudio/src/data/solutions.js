import {
  ShoppingCart, Shirt, Store, UtensilsCrossed, Car, Scissors, Factory,
  Warehouse, Truck, Building2, Landmark, ShieldCheck, Wrench, Users,
  Briefcase, Plane, Contact, Stethoscope, GraduationCap, Dumbbell
} from 'lucide-react';

// Single source of truth for industry solutions — used by the home teaser and the
// full /solutions catalog. Extend `features`/add a `reference` per item as detailed
// docs come in. `category` must match one of solutionCategories (minus "All").
export const solutionCategories = [
  'All',
  'Commerce & Retail',
  'Manufacturing & Supply Chain',
  'Property & Finance',
  'Services & Workforce',
  'Health & Education'
];

export const solutions = [
  {
    category: 'Commerce & Retail',
    icon: UtensilsCrossed,
    title: 'Restaurant & Food Delivery',
    outcome: 'Manage multiple restaurant locations through one centralized platform.',
    reporting: 'Full multi-location restaurant reporting system',
    features: [
      'Multi-branch management', 'Custom POS systems', 'Kitchen operations',
      'Online ordering & delivery', 'Franchise management', 'Inventory & loyalty'
    ]
  },
  {
    category: 'Commerce & Retail',
    icon: ShoppingCart,
    title: 'Ecommerce Operations Platforms',
    outcome: 'Improve the efficiency and scalability of ecommerce operations.',
    reporting: 'Custom ecommerce reporting dashboards',
    features: [
      'Vendor & marketplace management', 'Inventory automation', 'Fulfilment automation',
      'Order management', 'Customer-service automation', 'AI-driven workflows'
    ]
  },
  {
    category: 'Commerce & Retail',
    icon: Shirt,
    title: 'Fashion & Apparel Solutions',
    outcome: 'Run apparel collections, drops and omnichannel sales from one platform.',
    reporting: 'Sell-through & collection performance dashboards',
    features: [
      'Product & variant catalogues', 'Lookbook storefronts', 'Size / colour inventory',
      'Seasonal drop management', 'Wholesale & B2B portals', 'Returns & exchange workflows'
    ]
  },
  {
    category: 'Commerce & Retail',
    icon: Store,
    title: 'Retail & POS Management',
    outcome: 'Unify in-store and online retail operations.',
    reporting: 'Real-time sales & stock reporting dashboards',
    features: [
      'Cloud POS', 'Multi-store inventory', 'Barcode & SKU management',
      'Promotions & discounts', 'Customer loyalty', 'Cash & shift reconciliation'
    ]
  },
  {
    category: 'Manufacturing & Supply Chain',
    icon: Factory,
    title: 'Manufacturing & Operations Management',
    outcome: 'Increase operational visibility and efficiency across the floor.',
    reporting: 'Full operations reporting & analytics system',
    features: [
      'Production tracking', 'Inventory management', 'Workflow automation',
      'Operations dashboards', 'Vendor management', 'Internal portals'
    ]
  },
  {
    category: 'Manufacturing & Supply Chain',
    icon: Car,
    title: 'Automobile Manufacturing Solutions',
    outcome: 'Coordinate assembly, parts and quality across the automotive line.',
    reporting: 'Production, OEE & quality reporting dashboards',
    features: [
      'BOM & parts management', 'Assembly-line tracking', 'Quality control & defects',
      'Supplier & dealer portals', 'Spare-parts inventory', 'Maintenance scheduling'
    ]
  },
  {
    category: 'Manufacturing & Supply Chain',
    icon: Scissors,
    title: 'Textile & Garment Manufacturing',
    outcome: 'Manage fabric, production runs and orders end to end.',
    reporting: 'Production & order-status reporting dashboards',
    features: [
      'Fabric & raw-material tracking', 'Cutting & stitching workflows', 'Production planning',
      'Order & sampling management', 'Quality inspection', 'Vendor & job-work management'
    ]
  },
  {
    category: 'Manufacturing & Supply Chain',
    icon: Warehouse,
    title: 'Inventory & Warehouse Management',
    outcome: 'Gain real-time control over stock across locations.',
    reporting: 'Stock-movement & valuation reporting',
    features: [
      'Multi-warehouse stock', 'Barcode / RFID', 'Goods receipt & dispatch',
      'Stock transfers', 'Reorder automation', 'Batch & expiry tracking'
    ]
  },
  {
    category: 'Manufacturing & Supply Chain',
    icon: Truck,
    title: 'Supply Chain & Logistics',
    outcome: 'Streamline procurement, shipping and delivery.',
    reporting: 'Logistics & delivery performance dashboards',
    features: [
      'Procurement workflows', 'Shipment tracking', 'Fleet & route management',
      'Vendor management', 'Delivery & proof-of-delivery', 'Cost & SLA reporting'
    ]
  },
  {
    category: 'Property & Finance',
    icon: Landmark,
    title: 'Lending & Financial Services',
    outcome: 'Automate customer onboarding and lending workflows.',
    reporting: 'Full financial reporting & compliance system',
    features: [
      'Loan management', 'Broker portals', 'Lead distribution',
      'Document workflows', 'Application tracking', 'Compliance & risk analytics'
    ]
  },
  {
    category: 'Property & Finance',
    icon: Building2,
    title: 'Real Estate & Property Management',
    outcome: 'Manage listings, leads, tenants and property operations in one place.',
    reporting: 'Portfolio, occupancy & revenue dashboards',
    features: [
      'Listing & inventory portals', 'Lead & CRM management', 'Tenant & lease management',
      'Maintenance requests', 'Agreement & document workflows', 'Rent & payment tracking'
    ]
  },
  {
    category: 'Property & Finance',
    icon: ShieldCheck,
    title: 'Insurance Management Solutions',
    outcome: 'Digitise policies, claims and customer servicing.',
    reporting: 'Policy & claims reporting dashboards',
    features: [
      'Policy administration', 'Quote & proposal workflows', 'Claims processing',
      'Agent & broker portals', 'Renewal automation', 'Document management'
    ]
  },
  {
    category: 'Services & Workforce',
    icon: Users,
    title: 'Recruitment & Job Portals',
    outcome: 'Streamline hiring and recruitment operations.',
    reporting: 'Custom recruitment reporting dashboards',
    features: [
      'Job portals', 'Recruitment CRM', 'Candidate tracking',
      'Employer dashboards', 'Interview scheduling', 'Resume & hiring automation'
    ]
  },
  {
    category: 'Services & Workforce',
    icon: Wrench,
    title: 'Field Service & Workforce Management',
    outcome: 'Improve workforce productivity and service delivery.',
    reporting: 'Custom field-service reporting dashboards',
    features: [
      'Technician scheduling', 'Work-order management', 'Dispatch systems',
      'Mobile workforce apps', 'Customer portals', 'GPS & SLA tracking'
    ]
  },
  {
    category: 'Services & Workforce',
    icon: Briefcase,
    title: 'Professional Services Automation',
    outcome: 'Run projects, time and billing for service firms.',
    reporting: 'Utilisation & profitability dashboards',
    features: [
      'Project & task management', 'Time & expense tracking', 'Resource planning',
      'Billing & invoicing', 'Client portals', 'Profitability tracking'
    ]
  },
  {
    category: 'Services & Workforce',
    icon: Plane,
    title: 'Travel & Hospitality Solutions',
    outcome: 'Manage bookings, guests and operations across properties.',
    reporting: 'Occupancy & revenue reporting dashboards',
    features: [
      'Booking & reservation engine', 'Channel manager', 'Guest management',
      'Housekeeping & operations', 'Payments', 'Reviews & loyalty'
    ]
  },
  {
    category: 'Services & Workforce',
    icon: Contact,
    title: 'CRM & Customer Management',
    outcome: 'Centralise customers, sales and support in one system.',
    reporting: 'Pipeline & customer-360 dashboards',
    features: [
      'Custom CRM build', 'Pipeline & deal management', 'Marketing automation',
      'Support & ticketing', 'Third-party integrations', 'Customer-360 view'
    ]
  },
  {
    category: 'Health & Education',
    icon: Stethoscope,
    title: 'Healthcare & Medical Solutions',
    outcome: 'Improve operational efficiency and patient experience.',
    reporting: 'Detailed healthcare reporting dashboards',
    features: [
      'Patient management', 'Appointment scheduling', 'Doctor portals',
      'Hospital management', 'Healthcare CRM', 'Telehealth & patient comms'
    ]
  },
  {
    category: 'Health & Education',
    icon: GraduationCap,
    title: 'Education & Learning Solutions',
    outcome: 'Improve educational administration and learning experiences.',
    reporting: 'Performance & progress reporting dashboards',
    features: [
      'Student portals', 'Learning management systems', 'Course management',
      'Enrolment workflows', 'Assessments', 'Teacher dashboards'
    ]
  },
  {
    category: 'Health & Education',
    icon: Dumbbell,
    title: 'Fitness & Wellness Solutions',
    outcome: 'Run memberships, classes and bookings smoothly.',
    reporting: 'Membership & attendance reporting dashboards',
    features: [
      'Membership management', 'Class & booking scheduling', 'Trainer portals',
      'Payments & renewals', 'Mobile member app', 'Engagement tracking'
    ]
  }
];
