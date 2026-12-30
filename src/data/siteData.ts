import notesVidyaImg from '../assets/images/portfolio_notes_marketplace_1798573690508.jpg';
import freshoImg from '../assets/images/template_fresho_produce_1798631002533.jpg';
import smartMartImg from '../assets/images/template_smartmart_grocery_1798631001172.jpg';
import mediCareImg from '../assets/images/template_medicare_clinic_1798631002469.jpg';
import woodCraftImg from '../assets/images/template_woodcraft_furniture_1798631003937.jpg';
import studyHubImg from '../assets/images/template_studyhub_library_1798631002815.jpg';

/**
 * Easy-to-edit studio URLs, contact links, and founder profile configuration.
 * Replace placeholder URLs (e.g., https://github.io and #demo-*) with your live links.
 */
export const SITE_CONFIG = {
  brandName: 'MSKodex Labs',
  portfolioUrl: 'https://mskodex.github.io/portfolio/',
  portfolioDisplayUrl: 'mskodex.github.io/portfolio',
  githubUrl: 'https://github.com',
  linkedinUrl: 'https://linkedin.com',
  email: 'devmrityunjaykr@gmail.com',
  inquiryEndpoint:
    'https://script.google.com/macros/s/AKfycbykiO5r8bzevueQ-3qyYaIHsQG_oMAiPmLh1hMY_ACoKCnnGiDnvUnawkCt_fmsC1Vm/exec',
  whatsappNumber: '919876543210',
  whatsappMessage:
    "Hi MSKodex Labs, I'd like to discuss a software, web, or AI project.",
  responseGuarantee: 'Replies within 2 hours',
  founder: {
    role: 'Lead Engineer & Founder',
    credentials: 'B.Tech CSE · Full-Stack & AI Engineer',
    bio: 'Architects high-speed web platforms, AI automation workflows, and scalable custom software with clean maintainable code, transparent pricing, and direct engineer-to-client communication.',
    skills: ['React & Next.js', 'Node.js & TypeScript', 'AI Automation & APIs', 'PostgreSQL & Cloud'],
    highlights: [
      { label: 'Architecture', value: '100% Custom Code' },
      { label: 'Pricing Model', value: 'Transparent Milestones' },
      { label: 'Collaboration', value: 'Direct Communication' },
    ],
  },
};

export const PROJECT_URLS = {
  notesVidya: 'https://notesvidya.store',
  devPortfolio: SITE_CONFIG.portfolioUrl,
  freshoTemplate: '#template-fresho',
  smartMartTemplate: '#template-smartmart',
  mediCareTemplate: '#template-medicare',
  woodCraftTemplate: '#template-woodcraft',
  studyHubTemplate: '#template-studyhub',
};

export const MARQUEE_ITEMS = [
  'AI Automation',
  'Custom Software',
  'Full-Stack Web Apps',
  'SaaS MVPs',
  'Scalable Architecture',
  'Fast Delivery',
  'UI/UX Engineering',
];

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Industries', href: '#industries' },
  { label: 'Live Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
];

export type IndustryBadge = 'POPULAR' | 'AI READY' | 'FAST LAUNCH';

export interface IndustryUseCase {
  title: string;
  detail: string;
  badge?: IndustryBadge;
}

export interface IndustryPillar {
  id: string;
  title: string;
  shortDesc: string;
  iconName: 'education' | 'retail' | 'healthcare' | 'startups';
  accent: 'cyan' | 'emerald';
  items: IndustryUseCase[];
}

export const INDUSTRIES: IndustryPillar[] = [
  {
    id: 'education-edtech',
    title: 'Education & EdTech',
    shortDesc: 'ERPs, portals, and digital content platforms.',
    iconName: 'education',
    accent: 'cyan',
    items: [
      {
        title: 'Coaching Institutes & Academies',
        detail: 'Admission & batch portals',
      },
      {
        title: 'Schools & Colleges',
        detail: 'Smart ERP, attendance & fee management',
        badge: 'POPULAR',
      },
      {
        title: 'Digital Notes & Course Marketplaces',
        detail: 'Automated PDF & content delivery',
      },
      {
        title: 'Online Test & Quiz Platforms',
        detail: 'Timed assessments & instant scorecards',
      },
    ],
  },
  {
    id: 'retail-ecommerce',
    title: 'Retail, Grocery & E-Commerce',
    shortDesc: 'Online stores, catalogs, and POS workflows.',
    iconName: 'retail',
    accent: 'emerald',
    items: [
      {
        title: 'Local Stores & Supermarkets',
        detail: 'Digital product catalogs & WhatsApp ordering',
        badge: 'FAST LAUNCH',
      },
      {
        title: 'Online E-Commerce Brands',
        detail: 'Cart, Razorpay/Stripe checkout & order tracking',
      },
      {
        title: 'Wholesale & Inventory Businesses',
        detail: 'Billing, POS & stock management',
      },
      {
        title: 'Service & Repair Centers',
        detail: 'On-demand technician & service booking',
      },
    ],
  },
  {
    id: 'healthcare-local',
    title: 'Healthcare, Clinics & Local Services',
    shortDesc: 'Booking systems, records, and lead portals.',
    iconName: 'healthcare',
    accent: 'cyan',
    items: [
      {
        title: 'Clinics & Diagnostic Labs',
        detail: 'Online appointment scheduling & patient records',
        badge: 'POPULAR',
      },
      {
        title: 'Pharmacies & Wellness Stores',
        detail: 'Fast informative websites & inventory tracking',
      },
      {
        title: 'Real Estate & Property Consultants',
        detail: 'Property listing & lead capture portals',
      },
      {
        title: 'Salons, Gyms & Hospitality',
        detail: 'Membership & booking websites',
      },
    ],
  },
  {
    id: 'startups-saas',
    title: 'Startups, SaaS & Agencies',
    shortDesc: 'MVPs, AI bots, portfolios, and custom CRMs.',
    iconName: 'startups',
    accent: 'emerald',
    items: [
      {
        title: 'Early-Stage Startups',
        detail: 'Rapid SaaS MVP development & cloud deployment',
        badge: 'FAST LAUNCH',
      },
      {
        title: 'AI-Driven Businesses',
        detail: 'Custom WhatsApp & website AI support bots',
        badge: 'AI READY',
      },
      {
        title: 'Personal Brands & Creators',
        detail: 'High-converting portfolios & landing pages',
      },
      {
        title: 'B2B Service Companies',
        detail: 'Custom CRM & automated lead pipelines',
      },
    ],
  },
];

export const CORE_TECH_STACK = [
  'React & Next.js',
  'Node.js & Express',
  'Python & AI Agents',
  'PostgreSQL & MongoDB',
  'Tailwind CSS',
  'Razorpay / WhatsApp APIs',
];

export type ServiceTab =
  | 'Web Development & Design'
  | 'Custom Software & Business'
  | 'AI & Workflow Automation'
  | 'Growth & Maintenance';

export const SERVICE_TABS: ServiceTab[] = [
  'Web Development & Design',
  'Custom Software & Business',
  'AI & Workflow Automation',
  'Growth & Maintenance',
];

export interface ServiceItem {
  id: string;
  number: string;
  category: ServiceTab;
  title: string;
  description: string;
  badge?: 'Trending' | 'High Demand';
  iconName: 'bot' | 'rocket' | 'globe' | 'database' | 'shoppingBag' | 'gauge' | 'workflow' | 'shield';
  inquiryValue: string;
  capabilities: string[];
}

export interface PricingPlan {
  id: string;
  tierLabel: string;
  name: string;
  price: string;
  priceNote: string;
  description: string;
  features: string[];
  note?: string;
  popular?: boolean;
  inquiryValue: string;
}

export type ProjectCategory =
  | 'All'
  | 'Live Websites'
  | 'Store & Retail Demos'
  | 'Clinic & Library Demos';

export type TemplateKey =
  | 'fresho'
  | 'smartmart'
  | 'medicare'
  | 'woodcraft'
  | 'studyhub';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  categories: Exclude<ProjectCategory, 'All'>[];
  clientType: string;
  summary: string;
  liveUrl: string;
  displayUrl: string;
  isExternal: boolean;
  isDemoTemplate?: boolean;
  templateKey?: TemplateKey;
  externalCtaLabel?: string;
  previewType: 'image' | 'portfolio-graphic';
  image?: string;
  imageAlt: string;
  techStack: string[];
  outcome: string;
  timeline: string;
  inquiryValue: string;
  challenge: string;
  solution: string;
  highlights: string[];
  metrics: { label: string; value: string }[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorRole: string;
  authorLabel: string;
  category: string;
  rating: number;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-web',
    number: '01',
    category: 'Web Development & Design',
    title: 'Custom Full-Stack Web Development',
    description:
      'Blazing-fast, SEO-optimized websites and web applications built with React, Next.js, and Node.js.',
    iconName: 'globe',
    inquiryValue: 'Custom Full-Stack Web Development',
    capabilities: ['React & Next.js', 'Node.js APIs', 'SEO Optimization'],
  },
  {
    id: 'ecommerce-marketplaces',
    number: '02',
    category: 'Web Development & Design',
    title: 'E-Commerce & Digital Marketplaces',
    description:
      'High-converting online stores, digital product/notes marketplaces, Razorpay/Stripe gateways, and OTP verification.',
    iconName: 'shoppingBag',
    inquiryValue: 'E-Commerce & Digital Marketplaces',
    capabilities: ['Digital Marketplaces', 'Razorpay & Stripe', 'OTP Verification'],
  },
  {
    id: 'saas-mvp',
    number: '03',
    category: 'Custom Software & Business',
    title: 'SaaS & Startup MVP Development',
    description:
      'Rapid end-to-end product builds with authentication, role-based dashboards, subscription billing, and cloud deployment.',
    badge: 'High Demand',
    iconName: 'rocket',
    inquiryValue: 'SaaS & Startup MVP Development',
    capabilities: ['Auth & Dashboards', 'Payment Integration', 'Cloud Hosting'],
  },
  {
    id: 'business-erp',
    number: '04',
    category: 'Custom Software & Business',
    title: 'Custom Business Software & ERPs',
    description:
      'Tailored billing/POS systems, school & institute management ERPs, CRMs, and real-time inventory portals.',
    iconName: 'database',
    inquiryValue: 'Custom Business Software & ERPs',
    capabilities: ['POS & Billing', 'School ERPs', 'CRMs & Inventory'],
  },
  {
    id: 'ai-automation',
    number: '05',
    category: 'AI & Workflow Automation',
    title: 'AI Chatbots & Workflow Automation',
    description:
      'Custom WhatsApp & web AI support agents, lead-qualification bots, and smart business automation to reclaim manual hours.',
    badge: 'Trending',
    iconName: 'bot',
    inquiryValue: 'AI Chatbots & Workflow Automation',
    capabilities: ['WhatsApp & Web AI', 'Lead Qualification', 'API Automation'],
  },
  {
    id: 'ai-pipelines',
    number: '06',
    category: 'AI & Workflow Automation',
    title: 'Internal AI Agents & API Pipelines',
    description:
      'Document Q&A assistants, automated CRM/Sheets sync, email triage, and n8n webhook integrations connected to your tools.',
    iconName: 'workflow',
    inquiryValue: 'AI Chatbots & Workflow Automation',
    capabilities: ['RAG Knowledge Base', 'n8n Workflows', 'CRM Sync'],
  },
  {
    id: 'ui-ux-speed',
    number: '07',
    category: 'Growth & Maintenance',
    title: 'UI/UX Redesign & Speed Optimization',
    description:
      'Modern mobile-first interface redesigns, Core Web Vitals optimization, and responsive conversion polish.',
    iconName: 'gauge',
    inquiryValue: 'UI/UX Redesign & Speed Optimization',
    capabilities: ['Mobile-First UI', 'Core Web Vitals', 'Conversion Polish'],
  },
  {
    id: 'maintenance-support',
    number: '08',
    category: 'Growth & Maintenance',
    title: 'Ongoing Maintenance & Support',
    description:
      'Reliable post-launch care including content updates, security patching, hosting/domain management, and priority fixes.',
    iconName: 'shield',
    inquiryValue: 'UI/UX Redesign & Speed Optimization',
    capabilities: ['Security Updates', 'Uptime Care', 'Priority Support'],
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'single-page-site',
    tierLabel: 'Tier 1',
    name: 'Single-Page Informative Site',
    price: '₹1,499/-',
    priceNote: 'Starting price',
    description:
      'Clean, fast online presence designed for small businesses, creators, and local services.',
    features: [
      'Home & About sections',
      'Name-wise Product List',
      'Interactive Inquiry Form',
      'Direct WhatsApp Button',
      '100% Mobile-Responsive Layout',
    ],
    note: 'No Admin Panel or Payment Gateway. Domain & Hosting separate. Maintenance charges apply for future updates.',
    inquiryValue: 'Single-Page Informative Site (Starting ₹1,499/-)',
  },
  {
    id: 'dynamic-admin-site',
    tierLabel: 'Prime Service',
    name: 'Dynamic Website + Admin Panel',
    price: '₹4,999/-',
    priceNote: 'Starting price',
    description:
      'Full dynamic website with a self-managed dashboard so you control products and content anytime.',
    features: [
      'Self-managed Admin Panel',
      '1 Year Free Domain & Hosting included',
      'Dynamic content & product updates',
      'Inquiry Form & WhatsApp integration',
      'Maintenance support included',
    ],
    popular: true,
    inquiryValue: 'Dynamic Website + Admin Panel (Starting ₹4,999/-)',
  },
  {
    id: 'custom-software-ai',
    tierLabel: 'Enterprise / Custom',
    name: 'Custom Software / AI & SaaS',
    price: 'Custom Quote',
    priceNote: 'Tailored scope',
    description:
      'End-to-end engineering for startups, institutes, and businesses automating core workflows.',
    features: [
      'Custom ERP, CRM & Billing Systems',
      'E-Commerce & Digital Marketplaces',
      'AI Chatbots & Workflow Automation',
      'SaaS MVPs with Auth & Payments',
      'Scalable Cloud Deployment & Support',
    ],
    inquiryValue: 'Custom Software / AI & SaaS (Custom Quote)',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'notesvidya-marketplace',
    title: 'NotesVidya — Digital Notes & Study Marketplace',
    category: 'Live Websites',
    categories: ['Live Websites'],
    clientType: 'Live EdTech Marketplace',
    summary:
      'A full-stack digital study material and notes marketplace featuring secure anti-leak PDF delivery, student purchase library, OTP authentication, and Razorpay/UPI payment integration.',
    liveUrl: PROJECT_URLS.notesVidya,
    displayUrl: 'notesvidya.store',
    isExternal: true,
    externalCtaLabel: 'Visit Live Site',
    previewType: 'image',
    image: notesVidyaImg,
    imageAlt: 'NotesVidya digital study material and notes marketplace showcase',
    techStack: ['React', 'Next.js', 'Node.js', 'Razorpay API', 'OTP Auth'],
    outcome: 'Live platform with anti-leak instant digital delivery',
    timeline: 'Live Site',
    inquiryValue: 'E-Commerce & Digital Marketplaces',
    challenge:
      'Students faced broken payment links and manual WhatsApp PDF sharing, while educators needed reliable piracy protection, instant delivery, and organized purchase libraries.',
    solution:
      'Engineered NotesVidya as a full-stack marketplace featuring mobile/email OTP authentication, verified Razorpay/UPI checkout, anti-leak signed PDF streaming, a personal student library, and a self-managed admin upload dashboard.',
    highlights: [
      'Instant digital delivery with anti-leak, time-limited PDF access and student purchase library',
      'Self-managed admin upload dashboard for organizing notes, subjects, pricing, and orders',
      'Payment security powered by verified Razorpay/UPI webhooks plus OTP authentication',
    ],
    metrics: [
      { label: 'Delivery', value: 'Instant PDF' },
      { label: 'Security', value: 'OTP + Signed' },
      { label: 'Payments', value: 'Razorpay / UPI' },
    ],
  },
  {
    id: 'lead-dev-portfolio',
    title: 'Founder & Lead Engineer Portfolio',
    category: 'Live Websites',
    categories: ['Live Websites'],
    clientType: 'Personal Engineering Showcase',
    summary:
      'Personal engineering showcase highlighting full-stack web apps, system architecture decisions, technical stack, and credentials.',
    liveUrl: PROJECT_URLS.devPortfolio,
    displayUrl: SITE_CONFIG.portfolioDisplayUrl,
    isExternal: true,
    externalCtaLabel: 'Visit Portfolio',
    previewType: 'portfolio-graphic',
    imageAlt: 'Founder and Lead Engineer personal portfolio preview',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'GitHub Pages'],
    outcome: 'Live engineering showcase & credential hub',
    timeline: 'Live Site',
    inquiryValue: 'Custom Full-Stack Web Development',
    challenge:
      'Founders, clients, and technical partners need an immediate way to evaluate real shipped applications, code architecture, and engineering credentials.',
    solution:
      'Engineered a high-speed dark-mode developer portfolio hosted on GitHub Pages with clean project filtering, live links, and direct contact pathways.',
    highlights: [
      'Sub-second static performance tuned for Core Web Vitals across devices',
      'Curated full-stack showcase connecting directly to demos and repositories',
      'Accessible typography and responsive layout matching MSKodex Labs standards',
    ],
    metrics: [
      { label: 'Hosting', value: 'GitHub Pages' },
      { label: 'Performance', value: '98 / 100' },
      { label: 'Responsive', value: '100%' },
    ],
  },
  {
    id: 'fresho-produce-store',
    title: 'Fresho — Vegetable & Fruits Store',
    category: 'Store & Retail Demos',
    categories: ['Store & Retail Demos'],
    clientType: 'Ready-to-Launch Store Template',
    summary:
      'Clean single-page & admin-ready store template with daily rate list, fresh produce catalog, and direct WhatsApp ordering.',
    liveUrl: PROJECT_URLS.freshoTemplate,
    displayUrl: 'fresho.mskodex.demo',
    isExternal: false,
    isDemoTemplate: true,
    templateKey: 'fresho',
    previewType: 'image',
    image: freshoImg,
    imageAlt: 'Fresho fresh vegetable and fruits store template preview',
    techStack: ['React', 'Tailwind CSS', 'WhatsApp Order', 'Admin Ready'],
    outcome: 'Launch-ready daily rate list & WhatsApp order flow',
    timeline: '3–5 Days Launch',
    inquiryValue: 'Dynamic Website + Admin Panel (Starting ₹4,999/-)',
    challenge:
      'Local vegetable and fruit vendors need an easy way to share updated morning prices and accept doorstep orders without expensive marketplace commissions.',
    solution:
      'Built a clean, fast-loading fresh green storefront template with category filtering, interactive quantity controls, and one-tap WhatsApp order summaries.',
    highlights: [
      'Daily rate list updatable in minutes from mobile or admin dashboard',
      'Interactive item counter calculating total order value for WhatsApp checkout',
      'Clean fresh produce layout optimized for fast neighborhood mobile browsing',
    ],
    metrics: [
      { label: 'Launch Time', value: '3–5 Days' },
      { label: 'Order Flow', value: 'WhatsApp' },
      { label: 'Theme', value: 'Fresh Green' },
    ],
  },
  {
    id: 'smartmart-grocery-store',
    title: 'SmartMart — Grocery & Supermarket Store',
    category: 'Store & Retail Demos',
    categories: ['Store & Retail Demos'],
    clientType: 'Ready-to-Launch Supermarket Template',
    summary:
      'Multi-category online grocery catalog with search, offer banners, cart/inquiry list, and local delivery slots.',
    liveUrl: PROJECT_URLS.smartMartTemplate,
    displayUrl: 'smartmart.mskodex.demo',
    isExternal: false,
    isDemoTemplate: true,
    templateKey: 'smartmart',
    previewType: 'image',
    image: smartMartImg,
    imageAlt: 'SmartMart online grocery and supermarket store template preview',
    techStack: ['Next.js', 'Product Catalog', 'Cart & Inquiry', 'Mobile-First'],
    outcome: 'Full supermarket catalog with search & delivery slots',
    timeline: '5–7 Days Launch',
    inquiryValue: 'E-Commerce & Digital Marketplaces',
    challenge:
      'Growing grocery stores and marts lose repeat customers to big delivery apps because they lack a searchable online catalog and flexible slot booking.',
    solution:
      'Crafted a mobile-first supermarket template featuring real-time product search, promotional offer banners, category tabs, cart list, and scheduled local delivery slots.',
    highlights: [
      'Instant keyword search across staples, dairy, bakery, and produce aisles',
      'Promo offer ribbon highlighting free delivery thresholds and weekly deals',
      'Built-in local delivery slot selector to organize dispatch batches',
    ],
    metrics: [
      { label: 'Launch Time', value: '5–7 Days' },
      { label: 'Discovery', value: 'Live Search' },
      { label: 'Theme', value: 'Market Green' },
    ],
  },
  {
    id: 'medicare-clinic-portal',
    title: 'MediCare — Clinic & Healthcare Portal',
    category: 'Clinic & Library Demos',
    categories: ['Clinic & Library Demos'],
    clientType: 'Ready-to-Launch Healthcare Template',
    summary:
      'Professional doctor & clinic website featuring specialist profiles, OPD timings, lab test list, and online appointment booking.',
    liveUrl: PROJECT_URLS.mediCareTemplate,
    displayUrl: 'medicare.mskodex.demo',
    isExternal: false,
    isDemoTemplate: true,
    templateKey: 'medicare',
    previewType: 'image',
    image: mediCareImg,
    imageAlt: 'MediCare clinic and healthcare portal template preview',
    techStack: ['React', 'Appointment Booking', 'Patient Inquiry', 'SEO Ready'],
    outcome: 'Streamlined online OPD booking & diagnostic info hub',
    timeline: '4–6 Days Launch',
    inquiryValue: 'Dynamic Website + Admin Panel (Starting ₹4,999/-)',
    challenge:
      'Clinics spend hours answering repetitive phone calls about doctor timings, consultation fees, and diagnostic lab availability.',
    solution:
      'Designed a calm teal-and-white healthcare template showcasing specialist profiles, clear OPD hours, preventive lab test pricing, and interactive appointment slot selection.',
    highlights: [
      'Specialist directory showing qualifications, experience, and live OPD shifts',
      'Transparent diagnostic lab test table with report turnaround times',
      'Guided online appointment slot selector reducing front-desk call load',
    ],
    metrics: [
      { label: 'Launch Time', value: '4–6 Days' },
      { label: 'Booking', value: 'OPD Slots' },
      { label: 'Theme', value: 'Calm Teal' },
    ],
  },
  {
    id: 'woodcraft-furniture-showroom',
    title: 'WoodCraft — Modern Furniture Showroom',
    category: 'Store & Retail Demos',
    categories: ['Store & Retail Demos'],
    clientType: 'Ready-to-Launch Showroom Template',
    summary:
      'Elegant visual showcase template for furniture stores with room-wise galleries (Sofa, Bed, Office), dimensions, and custom quote requests.',
    liveUrl: PROJECT_URLS.woodCraftTemplate,
    displayUrl: 'woodcraft.mskodex.demo',
    isExternal: false,
    isDemoTemplate: true,
    templateKey: 'woodcraft',
    previewType: 'image',
    image: woodCraftImg,
    imageAlt: 'WoodCraft modern furniture showroom template preview',
    techStack: ['UI/UX Showcase', 'Gallery Filter', 'Lead Capture', 'Fast Load'],
    outcome: 'High-trust editorial showcase with custom quote leads',
    timeline: '3–5 Days Launch',
    inquiryValue: 'Single-Page Informative Site (Starting ₹1,499/-)',
    challenge:
      'Furniture showrooms need a warm, premium digital catalog where buyers can check exact dimensions and finishes before visiting or requesting custom sizes.',
    solution:
      'Created an editorial oak-and-amber furniture showroom layout with room-wise gallery filtering (Sofa, Bed, Office), dimensions, material finishes, and one-click quote requests.',
    highlights: [
      'Room-wise filter tabs separating Sofa, Bed, and Office collections effortlessly',
      'Clear product specifications with exact width, depth, height, and wood finish',
      'Direct custom quote capture designed for interior designers and homeowners',
    ],
    metrics: [
      { label: 'Launch Time', value: '3–5 Days' },
      { label: 'Catalog', value: 'Room Filter' },
      { label: 'Theme', value: 'Warm Walnut' },
    ],
  },
  {
    id: 'studyhub-reading-library',
    title: 'StudyHub — Digital & Reading Library Portal',
    category: 'Clinic & Library Demos',
    categories: ['Clinic & Library Demos'],
    clientType: 'Ready-to-Launch Library Template',
    summary:
      'Complete self-study library & reading room website with seat availability status, shift timings, fee plans, and student registration.',
    liveUrl: PROJECT_URLS.studyHubTemplate,
    displayUrl: 'studyhub.mskodex.demo',
    isExternal: false,
    isDemoTemplate: true,
    templateKey: 'studyhub',
    previewType: 'image',
    image: studyHubImg,
    imageAlt: 'StudyHub self-study reading library portal template preview',
    techStack: ['React', 'Seat/Shift Management', 'Admission Form', 'Admin Dashboard'],
    outcome: 'Digital desk booking, shift schedules & student onboarding',
    timeline: '5–8 Days Launch',
    inquiryValue: 'Custom Business Software & ERPs',
    challenge:
      'Self-study libraries struggle with tracking occupied seats, overlapping morning/evening shifts, and manual monthly fee renewals on paper registers.',
    solution:
      'Engineered a focused indigo-themed reading room portal featuring an interactive live seat availability map, shift fee plan selection, and streamlined student registration.',
    highlights: [
      'Visual live seat availability map showing open, occupied, and selected desks',
      'Transparent shift timings (Morning, Afternoon, Evening, Full-Day) and fee plans',
      'Ready to pair with admin dashboard for renewals, lockers, and student records',
    ],
    metrics: [
      { label: 'Launch Time', value: '5–8 Days' },
      { label: 'Booking', value: 'Seat Map' },
      { label: 'Theme', value: 'Focus Indigo' },
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'MSKodex Labs turned our study-notes marketplace idea into a fast, reliable platform with smooth Razorpay checkout and automatic PDF delivery. Communicating directly with the engineer saved weeks of back-and-forth.',
    authorLabel: 'Arjun M.',
    authorRole: 'Founder, EdTech Startup',
    category: 'E-Commerce & Marketplace',
    rating: 5,
  },
  {
    id: 't2',
    quote:
      'Our custom billing and inventory dashboard replaced three messy spreadsheets. Staff picked it up the very first day, and monthly reporting now takes minutes instead of an entire weekend.',
    authorLabel: 'Priya S.',
    authorRole: 'Director, Local Retail Business',
    category: 'Business Software & ERP',
    rating: 5,
  },
  {
    id: 't3',
    quote:
      'The WhatsApp and web AI assistant qualifies inbound inquiries around the clock before routing warm leads to our team. Clean delivery, clear pricing, and rapid post-launch support.',
    authorLabel: 'Rohan K.',
    authorRole: 'Operations Lead, Service Platform',
    category: 'AI & Workflow Automation',
    rating: 5,
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    description:
      'We align on product goals, spot high-impact AI automation opportunities, and define scope, milestones, and stack.',
    deliverable: 'Clear Technical Roadmap',
  },
  {
    number: '02',
    title: 'UI/UX Architecture',
    description:
      'Mobile-first wireframes, database schema design, and API contracts ensure effortless usability before coding starts.',
    deliverable: 'Wireframes & System Spec',
  },
  {
    number: '03',
    title: 'Agile Development',
    description:
      'Fast sprint iterations with live staging previews keep you informed as we build frontend, backend, AI, and payment flows.',
    deliverable: 'Weekly Staging Builds',
  },
  {
    number: '04',
    title: 'Testing & Launch',
    description:
      'Thorough QA, Core Web Vitals optimization, cloud deployment, and reliable post-launch support for a smooth release.',
    deliverable: 'Live Production Handover',
  },
];

export const ABOUT_METRICS = [
  { value: '100%', label: 'Custom Code' },
  { value: 'AI-First', label: 'Architecture' },
  { value: 'On-Time', label: 'Delivery' },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pricing',
    question: 'How does pricing and payment work for projects?',
    answer:
      'Every project starts with a free discovery call and a transparent, fixed-scope or milestone-based proposal—no hidden retainers or surprise hourly bills. Payments are split across clear milestones (discovery, staging demo, and final launch handover).',
  },
  {
    id: 'faq-timeline',
    question: 'What is the typical delivery timeline?',
    answer:
      'High-converting business websites and landing pages typically ship in 1–2 weeks. Custom AI chatbots and workflow automations take 2–4 weeks, while full-stack SaaS MVPs, marketplaces, and business ERPs generally deliver within 5–8 weeks with weekly staging demos.',
  },
  {
    id: 'faq-support',
    question: 'Do you provide post-launch support and maintenance?',
    answer:
      'Yes. Every build includes a dedicated post-launch warranty window covering bug fixes, performance checks, and handover documentation. Optional ongoing maintenance retainers are also available for continuous feature updates, scaling, and monitoring.',
  },
  {
    id: 'faq-mobile',
    question: 'Will my website or software be 100% mobile-responsive?',
    answer:
      'Absolutely. We design mobile-first and test across phones, tablets, laptops, and wide desktop screens. We also tune asset loading, typography, and Core Web Vitals so pages stay fast even on slower mobile networks.',
  },
  {
    id: 'faq-integrations',
    question: 'Can you integrate custom AI agents, WhatsApp, and payment gateways?',
    answer:
      'Yes. We regularly build WhatsApp Business and web AI assistants using RAG knowledge bases and n8n/API automations, alongside Razorpay, Stripe, OTP authentication, CRM webhooks, email automation, and custom third-party REST/GraphQL APIs.',
  },
];

export const SERVICE_OPTIONS = [
  'Single-Page Informative Site (Starting ₹1,499/-)',
  'Dynamic Website + Admin Panel (Starting ₹4,999/-)',
  'Custom Software / AI & SaaS (Custom Quote)',
  'AI Chatbots & Workflow Automation',
  'SaaS & Startup MVP Development',
  'Custom Full-Stack Web Development',
  'Custom Business Software & ERPs',
  'E-Commerce & Digital Marketplaces',
  'UI/UX Redesign & Speed Optimization',
  'Other / General Consultation',
];

export interface EstimatorBaseOption {
  id: string;
  label: string;
  shortDesc: string;
  basePrice: number;
  minWeeks: number;
  maxWeeks: number;
  serviceValue: string;
  includesAdmin?: boolean;
  includesDomain?: boolean;
}

export interface EstimatorAddonOption {
  id: string;
  label: string;
  shortDesc?: string;
  price: number;
  extraWeeks: number;
  includedWhenAdmin?: boolean;
  includedWhenDomain?: boolean;
}

export const ESTIMATOR_BASE_PROJECTS: EstimatorBaseOption[] = [
  {
    id: 'single-page',
    label: 'Single-Page Site',
    shortDesc: 'Home, About, Product List, Form & WhatsApp',
    basePrice: 1499,
    minWeeks: 1,
    maxWeeks: 1,
    serviceValue: 'Single-Page Informative Site (Starting ₹1,499/-)',
  },
  {
    id: 'dynamic-admin',
    label: 'Dynamic Site + Admin',
    shortDesc: 'Self-managed dashboard + 1 yr domain/hosting',
    basePrice: 4999,
    minWeeks: 1,
    maxWeeks: 2,
    serviceValue: 'Dynamic Website + Admin Panel (Starting ₹4,999/-)',
    includesAdmin: true,
    includesDomain: true,
  },
  {
    id: 'ai-automation',
    label: 'AI Bot & Automation',
    shortDesc: 'WhatsApp/Web AI agent & n8n API flows',
    basePrice: 8999,
    minWeeks: 2,
    maxWeeks: 4,
    serviceValue: 'AI Chatbots & Workflow Automation',
  },
  {
    id: 'ecommerce',
    label: 'Digital Notes & Storefront',
    shortDesc: 'Anti-leak PDF delivery, student/user library & admin panel',
    basePrice: 6999,
    minWeeks: 2,
    maxWeeks: 4,
    serviceValue: 'E-Commerce & Digital Marketplaces',
    includesAdmin: true,
  },
  {
    id: 'custom-erp-saas',
    label: 'SaaS MVP / Custom ERP',
    shortDesc: 'Multi-role auth, billing & cloud architecture',
    basePrice: 21999,
    minWeeks: 5,
    maxWeeks: 8,
    serviceValue: 'Custom Software / AI & SaaS (Custom Quote)',
    includesAdmin: true,
  },
];

export const ESTIMATOR_ADDONS: EstimatorAddonOption[] = [
  {
    id: 'domain-hosting',
    label: '1 Yr Domain & Hosting',
    price: 2000,
    extraWeeks: 0,
    includedWhenDomain: true,
  },
  {
    id: 'payment-otp',
    label: 'Payment Gateway & OTP Integration',
    shortDesc: 'Razorpay/UPI checkout, mobile OTP & email verification',
    price: 2999,
    extraWeeks: 1,
  },
  {
    id: 'whatsapp-ai',
    label: 'WhatsApp AI Assistant',
    price: 4500,
    extraWeeks: 1,
  },
  {
    id: 'seo-speed',
    label: 'SEO & Core Web Vitals Boost',
    price: 1500,
    extraWeeks: 0,
  },
  {
    id: 'maintenance-care',
    label: 'Priority Support (3 Months)',
    price: 2000,
    extraWeeks: 0,
  },
];
