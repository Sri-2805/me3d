export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  dates: string;
  badge: string;
  type: 'internship' | 'leadership';
  responsibilities: string[];
  skills: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  accent: string;
  description: string;
  tools: string[];
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  overview: string;
  objective: string;
  strategy: string[];
  contribution: string;
  outcome: string;
  tools: string[];
  liveUrl?: string;
  githubUrl?: string;
  metricsLabel?: string;
  projectedMetrics?: { label: string; value: string }[];
  funnelStages?: { stage: string; channel: string; detail: string }[];
  auditFindings?: {
    area: string;
    finding: string;
    severity: 'Critical' | 'Needs Work' | 'Mixed';
  }[];
  auditRoadmap?: string[];
  auditKeywords?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  focus: string;
  category: 'marketing' | 'seo' | 'data' | 'strategy';
}

export interface AwardItem {
  id: string;
  title: string;
  event: string;
  badge: string;
  description: string;
}

export const PROFILE = {
  name: 'Sri Vatsa G.',
  brand: 'SRI — THE GROWTH EXPERIENCE',
  positioning: [
    'Performance Marketing',
    'Digital Marketing',
    'Growth Strategy',
    'Business Development',
  ],
  location: 'Chennai, Tamil Nadu, India',
  email: 'vsri4209@gmail.com',
  phone: '+91 93841 67606',
  phoneRaw: '9384167606',
  whatsappUrl: 'https://wa.me/919384167606',
  linkedinUrl: 'https://www.linkedin.com/in/sri-vatsa-g-a8a0782b9/',
  githubUrl: 'https://github.com/Sri-2805',
  resumeUrl: '/Sri-Vatsa-G-Resume.pdf',
  portraitUrl: '/sri-vatsa-portrait.jpg',
  availability: 'Open to Performance Marketing, Growth & Business Development roles',
  languages: [
    { name: 'English', level: 'Fluent • Professional' },
    { name: 'Tamil', level: 'Native • Primary' },
    { name: 'Telugu', level: 'Proficient • Conversational' },
  ],
};

export const HERO_SPECIALTIES = [
  'Performance Marketing',
  'SEO & Search Strategy',
  'Meta Ads & Google Ads',
  'Marketing Analytics',
  'CRM & Automation',
  'Business Development',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'annular',
    role: 'Digital Marketing Intern',
    organization: 'Annular Technologies',
    location: 'Chennai, India',
    dates: 'June 2026 – October 2026',
    badge: 'Industry Internship',
    type: 'internship',
    responsibilities: [
      'Performed keyword research and on-page SEO optimization (meta tags, headings, internal linking) to improve organic visibility and search rankings.',
      'Edited short-form marketing videos for social media campaigns to strengthen brand promotion and audience engagement.',
      'Created AI-generated video content and creatives using generative AI tools to accelerate content production.',
      'Planned and published content across social platforms, tracking reach and engagement to refine content strategy.',
    ],
    skills: ['On-Page SEO', 'Keyword Research', 'Short-Form Video', 'AI Creatives', 'Social Strategy'],
  },
  {
    id: 'blue-silicon',
    role: 'Digital Marketing Intern',
    organization: 'Blue Silicon Info Tech Pvt Ltd',
    location: 'Chennai, India',
    dates: 'February 2026 – April 2026',
    badge: 'Industry Internship',
    type: 'internship',
    responsibilities: [
      'Planned, executed, and monitored live digital campaigns across multiple platforms, tracking CTR, CPC, CPL, and conversions to recommend data-driven optimizations.',
      'Managed social media platforms with structured content calendars and audience engagement strategies.',
      'Applied SEO fundamentals to improve organic search visibility and collaborated with the marketing team on trend analysis and multi-channel execution.',
    ],
    skills: ['Live Ad Campaigns', 'CTR & CPL Tracking', 'Content Calendars', 'SEO Fundamentals'],
  },
  {
    id: 'fine-arts',
    role: 'Associate Cultural Secretary',
    organization: 'Fine Arts Club of AVIT',
    location: 'AVIT, Chennai',
    dates: 'February 2026 – Present',
    badge: 'Campus Leadership',
    type: 'leadership',
    responsibilities: [
      'Spearheading cultural fest strategy and multi-channel student outreach across campus departments.',
      'Directing promotional campaigns, coordinating creative teams, and increasing event participation through structured marketing tactics.',
    ],
    skills: ['Event Marketing', 'Team Coordination', 'Multi-Channel Outreach'],
  },
  {
    id: 'rotaract',
    role: 'Joint Treasurer & Vice President',
    organization: 'Rotaract Club of VMRF',
    location: 'Chennai',
    dates: 'July 2025 – Present',
    badge: 'Executive Leadership',
    type: 'leadership',
    responsibilities: [
      'Managing financial planning, fund allocation, and transparent reporting for community service initiatives.',
      'Leading social impact programs, coordinating sponsorships, and applying structured budgeting methodologies.',
    ],
    skills: ['Budgeting', 'Sponsorships', 'Community Leadership'],
  },
  {
    id: 'nss',
    role: 'NSS Coordinator',
    organization: 'National Service Scheme (NSS)',
    location: 'AVIT, Chennai',
    dates: 'July 2025 – 2026',
    badge: 'Social Impact',
    type: 'leadership',
    responsibilities: [
      'Mobilized student volunteers for health, literacy, and environmental welfare drives.',
      'Implemented structured project timelines, volunteer tracking systems, and executive summary reports.',
    ],
    skills: ['Operations', 'Volunteer Mobilization', 'Reporting'],
  },
  {
    id: 'google-ambassador',
    role: 'Google Student Ambassador',
    organization: 'Aarupadai Veedu Institute of Technology (AVIT)',
    location: 'Chennai',
    dates: '2023 – Present',
    badge: 'Campus Ambassador',
    type: 'leadership',
    responsibilities: [
      'Official campus ambassador for the Google developer ecosystem, organizing technical bootcamps and promoting cloud and digital productivity tools.',
      'Sustained a 9.5 / 10.0 CGPA in B.E. Computer Science & Engineering alongside community leadership.',
    ],
    skills: ['Community Building', 'Technical Advocacy', 'Public Speaking'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'perf-marketing',
    title: 'Performance Marketing',
    accent: '#7C3AED',
    description: 'Full-funnel paid acquisition focused on lowering CPL, lifting CTR, and improving ROAS.',
    tools: ['Google Ads', 'Meta Ads Manager', 'LinkedIn Ads', 'Meta Advantage+', 'Campaign Strategy', 'A/B Testing'],
  },
  {
    id: 'seo-search',
    title: 'SEO & Search',
    accent: '#06B6D4',
    description: 'Technical crawlability audits, search intent mapping, and AI-search-ready content.',
    tools: ['Technical SEO', 'Keyword Research', 'On-Page SEO', 'Semrush', 'AI Search Optimization', 'PageSpeed Audits'],
  },
  {
    id: 'analytics',
    title: 'Analytics',
    accent: '#EC4899',
    description: 'Attribution hygiene, event tracking, and clear spreadsheet reporting for campaign decisions.',
    tools: ['Google Analytics (GA4)', 'Excel', 'UTM Tracking', 'Campaign Reporting', 'CTR / CPC / CPL Analysis'],
  },
  {
    id: 'crm-automation',
    title: 'CRM & Automation',
    accent: '#F97316',
    description: 'Automated lead capture, segmentation, and zero-delay WhatsApp & email nurture sequences.',
    tools: ['HubSpot CRM', 'Mailchimp', 'Klaviyo', 'WhatsApp Workflows', 'ICP & Buyer Personas'],
  },
  {
    id: 'creative-marketing',
    title: 'Creative Marketing',
    accent: '#8B5CF6',
    description: 'Scroll-stopping ad visuals, short-form video editing, and pain-based direct-response copy.',
    tools: ['Canva', 'Ad Creative Design', 'Content Strategy', 'Copywriting', 'Short-Form Video', 'AI Video Gen'],
  },
  {
    id: 'business-dev',
    title: 'Business Development',
    accent: '#14B8A6',
    description: 'Structured lead qualification, competitor benchmarking, and client-aligned growth pitches.',
    tools: ['Lead Generation', 'Client Acquisition', 'Market Research', 'Communication', 'Negotiation'],
  },
  {
    id: 'technical',
    title: 'Technical Foundation',
    accent: '#4C1D95',
    description: 'Computer Science Engineering foundation enabling custom landing pages, debugging, and data modeling.',
    tools: ['SQL', 'MongoDB', 'JavaScript (ES6)', 'HTML5 & CSS3', 'CRUD Web Apps', 'LocalStorage'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'solmart-seo',
    number: '01',
    category: 'Technical SEO Audit',
    title: 'Technical SEO Audit — Solmart India',
    subtitle: 'Independent / Client SEO Site Audit • Solar Energy E-Commerce',
    overview:
      'A newly registered solar energy e-commerce site had solid technical infrastructure (robots.txt, sitemap.xml, GZIP compression) yet zero organic visibility — 0 indexed pages and 0 backlinks after 6+ months live.',
    objective:
      'Run a full-stack audit spanning on-page elements, crawlability, rendering, mobile usability, and off-page authority to isolate root causes rather than surface-level fixes.',
    strategy: [
      'Audited crawlability, sitemap directives, robots.txt, and server compression headers.',
      'Inspected rendered DOM output visible to search crawlers vs. client-side JavaScript.',
      'Evaluated mobile usability, Core Web Vitals, metadata hygiene, and domain authority signals.',
    ],
    contribution:
      'Key Finding: Despite a clean codebase, the site rendered only 74 bytes of visible text to crawlers (indicating a JS-rendering/SSR gap) — explaining the complete absence of indexing despite proper sitemap/robots configuration.',
    outcome:
      'Delivered a severity-tagged findings table, a 5-point prioritized remediation roadmap, and India-specific clean-energy keyword recommendations (MNRE, PM Surya Ghar schemes).',
    tools: ['Site Crawler', 'PageSpeed Insights', 'W3C Validator', 'Technical SEO', 'Keyword Mapping'],
    auditFindings: [
      {
        area: 'Crawl & Rendering',
        finding: 'Only 74 bytes of visible text rendered to crawlers (JS-rendering / SSR gap); 0 indexed pages.',
        severity: 'Critical',
      },
      {
        area: 'Off-Page Authority',
        finding: '0 referring backlinks after 6+ months live; zero domain authority signals.',
        severity: 'Critical',
      },
      {
        area: 'On-Page & Metadata',
        finding: 'Missing/unoptimized title tags, meta descriptions, and heading hierarchy across product pages.',
        severity: 'Needs Work',
      },
      {
        area: 'Mobile & Performance',
        finding: 'Mobile usability friction and unoptimized asset delivery impacting Core Web Vitals.',
        severity: 'Needs Work',
      },
      {
        area: 'Technical Infra',
        finding: 'robots.txt, sitemap.xml, and GZIP compression properly configured at server level.',
        severity: 'Mixed',
      },
    ],
    auditRoadmap: [
      'Content rendering / SSR fix for crawler-visible text',
      'Mobile usability & viewport responsiveness fixes',
      'Metadata & semantic heading cleanup',
      'Technical & security hygiene verification',
      'Off-page authority & clean-energy backlink building',
    ],
    auditKeywords: ['MNRE Solar Subsidy', 'PM Surya Ghar Yojana', 'Solar Rooftop India', 'Solar E-Commerce'],
  },
  {
    id: 'meta-fitness',
    number: '02',
    category: 'Performance Marketing Strategy',
    title: 'Meta Ads Lead Generation — Fitness Coaching',
    subtitle: 'Facebook & Instagram • End-to-End Mock Campaign Architecture',
    overview:
      'An end-to-end Meta Ads lead-generation blueprint engineered for a digital fitness coaching brand targeting Indian audiences (ages 20–40) with fitness interests.',
    objective:
      'Design a low-friction acquisition funnel using native Instant Forms and WhatsApp nurturing to establish realistic CPL and reach estimates.',
    strategy: [
      'Creative Angle Testing: 3 distinct hooks — Transformation pain-point, Busy professional routine, and Nutrition debunking.',
      'Audience Targeting: India, ages 20–40, segmented fitness & wellness interest clusters.',
      'Instant Lead Forms: Auto-filled contact fields + 2 qualifying questions (fitness goal & workout commitment).',
      'WhatsApp Nurture Strategy: Immediate automated welcome message with a free workout guide within 5 minutes.',
      'Campaign Optimization: Reallocate 70% of daily budget toward the lowest-CPL, highest-contact-rate creative set.',
    ],
    contribution:
      'Architected the full campaign structure, ad copy variations, audience segmentation, Instant Form qualifying logic, and post-lead WhatsApp follow-up loop.',
    outcome:
      'Structured a repeatable testing framework with clearly labeled target estimates (not actual live client results).',
    tools: ['Meta Ads Manager', 'Instant Forms', 'Canva', 'A/B Testing', 'WhatsApp Workflows'],
    metricsLabel: 'Projected Targets & Estimates (Mock Campaign)',
    projectedMetrics: [
      { label: 'Est. Qualified Leads', value: '80 – 130' },
      { label: 'Estimated Reach', value: '40K – 60K' },
      { label: 'Target CPL (Portfolio)', value: '₹30 – ₹60' },
      { label: 'Resume Est. CPL Range', value: '₹2,785 – ₹5,571' },
    ],
  },
  {
    id: 'full-funnel-saas',
    number: '03',
    category: 'Full-Funnel Marketing Strategy',
    title: 'Omnichannel Growth Funnel — Marketing Automation SaaS',
    subtitle: 'TOFU → MOFU → BOFU • Google, Meta, LinkedIn, HubSpot & WhatsApp',
    overview:
      'A comprehensive full-funnel performance marketing architecture designed for a Marketing Automation SaaS serving SaaS, D2C, and agency segments.',
    objective:
      'Align Ideal Customer Profile (ICP) messaging across paid search, paid social, landing pages, and automated CRM/WhatsApp conversion workflows.',
    strategy: [
      'Defined ICPs and buyer personas for SaaS, D2C, and agency decision-makers.',
      'Wrote pain-based, benefit-driven, and curiosity-led ad copy across Meta, Google, and LinkedIn.',
      'Built a Notion-based landing page with lead capture feeding directly into HubSpot CRM and WhatsApp sequences.',
    ],
    contribution:
      'Designed the complete Ad → Landing Page → Lead Form → Automation → Conversion architecture and established target funnel benchmarks.',
    outcome:
      'Created a unified multi-channel blueprint connecting paid acquisition directly to automated CRM lifecycle nurturing.',
    tools: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'HubSpot CRM', 'WhatsApp API', 'Notion'],
    metricsLabel: 'Target Funnel Benchmarks (Estimated)',
    projectedMetrics: [
      { label: 'Target Ad CTR', value: '2% – 5%' },
      { label: 'LP Conversion Rate', value: '10% – 20%' },
      { label: 'Target CPL', value: '₹100 – ₹500' },
      { label: 'Target ROI', value: '2.0x+' },
    ],
    funnelStages: [
      {
        stage: 'TOFU — Awareness',
        channel: 'Meta, Google & LinkedIn Ads',
        detail: 'Video demo hooks, high-intent search keywords, and founder pain-point creatives.',
      },
      {
        stage: 'MOFU — Consideration',
        channel: 'Landing Page & Lead Form',
        detail: 'Above-the-fold value proposition, ROI framing, social proof, and low-friction capture.',
      },
      {
        stage: 'BOFU — Conversion',
        channel: 'HubSpot CRM & WhatsApp',
        detail: 'Instant WhatsApp trigger + automated CRM drip sequence for demo booking.',
      },
    ],
  },
  {
    id: 'srivexa-digital',
    number: '04',
    category: 'Entrepreneurial Brand',
    title: 'SriVexa Digital',
    subtitle: 'Digital Marketing & Web Development Agency Initiative',
    overview:
      'My entrepreneurial digital marketing brand focused on helping growing businesses establish high-converting web experiences, brand identity, and performance marketing foundations.',
    objective:
      'Combine creative direction, web development, and digital marketing strategy under one cohesive brand experience.',
    strategy: [
      'Positioned service offerings around digital marketing, website development, and creative production.',
      'Designed a modern, conversion-focused web presence showcasing brand capabilities and service clarity.',
    ],
    contribution:
      'Conceived the brand identity, service architecture, copywriting, and front-end web deployment.',
    outcome:
      'Launched live brand presence demonstrating end-to-end execution across branding, web engineering, and marketing.',
    tools: ['Brand Strategy', 'Web Development', 'Digital Marketing', 'UI/UX', 'Vercel'],
    liveUrl: 'https://srivexadigital.vercel.app/',
  },
  {
    id: 'student-tracker',
    number: '05',
    category: 'Technical Web Application',
    title: 'Student Management Tracker',
    subtitle: 'Full CRUD Web Application • Deployed Live on Vercel',
    overview:
      'A responsive web application built to demonstrate front-end engineering fundamentals, clean state management, and intuitive data workflows without heavy external dependencies.',
    objective:
      'Streamline student record registration, editing, searching, and deletion with instant client-side validation and persistent browser storage.',
    strategy: [
      'Implemented full CRUD operations with real-time form validation and dynamic table filtering.',
      'Persisted records reliably via browser LocalStorage with a clean, responsive mobile UI.',
    ],
    contribution:
      'Designed and engineered the entire application, UI components, validation logic, and Vercel CI/CD deployment.',
    outcome:
      'Live, zero-dependency web application showcasing the technical precision behind my marketing analytics work.',
    tools: ['HTML5', 'CSS3', 'JavaScript ES6', 'LocalStorage', 'Git', 'Vercel'],
    liveUrl: 'https://student-management-five-xi.vercel.app/',
    githubUrl: 'https://github.com/Sri-2805/lms-tracker.git',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { id: 'c1', title: 'Google Ads Search Certification', issuer: 'Google Skillshop', focus: 'PPC & Search', category: 'marketing' },
  { id: 'c2', title: 'Google Analytics (GA4) Certification', issuer: 'Google Skillshop', focus: 'Web Analytics', category: 'marketing' },
  { id: 'c3', title: 'Meta Blueprint Certification', issuer: 'Meta Blueprint', focus: 'Paid Social Strategy', category: 'marketing' },
  { id: 'c4', title: 'Advertising on Facebook & Instagram', issuer: 'Meta Blueprint', focus: 'Facebook & IG Ads', category: 'marketing' },
  { id: 'c5', title: 'Optimize Your Campaign with Meta Advantage+', issuer: 'Meta Blueprint', focus: 'AI Ads Optimization', category: 'marketing' },
  { id: 'c6', title: 'AI Creative Tools & Features in Advertising', issuer: 'Meta Blueprint', focus: 'Ad Creative Tech', category: 'marketing' },
  { id: 'c7', title: 'Digital Marketing Certified', issuer: 'HubSpot Academy', focus: 'Inbound & Email', category: 'marketing' },
  { id: 'c8', title: 'HubSpot Social Media Marketing', issuer: 'HubSpot Academy', focus: 'Social & CRM', category: 'marketing' },
  { id: 'c9', title: 'Customer Relationship Management (CRM)', issuer: 'Industry Credential', focus: 'CRM Operations', category: 'marketing' },
  { id: 'c10', title: 'Content Marketing Essentials for SEO & AI Search', issuer: 'Semrush Academy', focus: 'Search Visibility', category: 'seo' },
  { id: 'c11', title: 'Technical SEO & AI Search Essentials', issuer: 'Semrush Academy', focus: 'Technical Audits', category: 'seo' },
  { id: 'c12', title: 'SEO for Beginners', issuer: 'Simplilearn', focus: 'Organic Search', category: 'seo' },
  { id: 'c13', title: 'Introduction to Large Language Models (LLMs)', issuer: 'IBM SkillsBuild', focus: 'AI & GenAI', category: 'seo' },
  { id: 'c14', title: 'Technology Virtual Job Simulation', issuer: 'Deloitte • via Forage', focus: 'Tech Consulting', category: 'strategy' },
  { id: 'c15', title: 'Data for Decision Makers Simulation', issuer: 'BCG (Boston Consulting Group)', focus: 'Business Strategy', category: 'strategy' },
  { id: 'c16', title: 'Project Manager Job Simulation', issuer: 'Siemens Mobility • via Forage', focus: 'Project Lifecycle', category: 'strategy' },
  { id: 'c17', title: 'Relational (SQL) to MongoDB Document Model', issuer: 'MongoDB University', focus: 'Database Architecture', category: 'data' },
  { id: 'c18', title: 'MongoDB Basics for Students', issuer: 'MongoDB University', focus: 'NoSQL Data', category: 'data' },
];

export const AWARDS: AwardItem[] = [
  {
    id: 'a1',
    title: 'Won PALS 3-Day Residential Workshop',
    event: 'IIT Madras • Premier Workshop',
    badge: 'IIT Madras',
    description: 'Selected to attend the prestigious 3-day residential innovation and leadership workshop at IIT Madras.',
  },
  {
    id: 'a2',
    title: 'Innovation in Emerging Technologies Award',
    event: 'Innoventia 2K26',
    badge: 'Award Winner',
    description: 'Honored with top recognition for novel implementation of emerging technologies in solving real-world problems.',
  },
  {
    id: 'a3',
    title: 'Best Presentation Skill Award',
    event: 'Ideathon Inter-College Hackathon • AVIT',
    badge: 'Best Presenter',
    description: 'Awarded Best Presenter for communicating complex technical and business ideas with clarity and persuasive impact.',
  },
  {
    id: 'a4',
    title: 'PALS Student Leader',
    event: 'PALS Programme',
    badge: 'Leadership',
    description: 'Recognized for campus coordination, student mentorship, and driving peer-assisted learning initiatives.',
  },
  {
    id: 'a5',
    title: 'Smart India Hackathon (SIH)',
    event: 'Government of India',
    badge: 'National Hackathon',
    description: 'Competed in India’s premier national hackathon tackling nationwide technological challenges.',
  },
  {
    id: 'a6',
    title: 'Walmart Hackathon',
    event: 'Walmart Technology Track',
    badge: 'Retail Tech',
    description: 'Built retail technology solutions addressing supply chain visibility and customer journey friction.',
  },
  {
    id: 'a7',
    title: 'Mahakumbh Hackathon',
    event: 'Crowd Management Track',
    badge: 'Civic Tech',
    description: 'Engineered technological solutions for large-scale pedestrian safety and real-time crowd dynamics.',
  },
  {
    id: 'a8',
    title: 'TINKATHON Workshop',
    event: 'Sai Ram Engineering College',
    badge: 'Prototyping',
    description: 'Hands-on ideation and rapid product prototyping workshop in collaborative engineering design.',
  },
  {
    id: 'a9',
    title: 'Innowah Hackathon',
    event: 'Innovation & Prototyping',
    badge: 'Product Pitch',
    description: 'Collaborated on agile product development, user persona design, and rapid pitch delivery.',
  },
];

export const INTERESTS = [
  { title: 'Video Editing', detail: 'Color grading, pacing & narrative retention hooks.' },
  { title: 'Content Creation', detail: 'Designing educational & engaging digital content.' },
  { title: 'YouTube', detail: 'Long-form video storytelling & channel analytics.' },
  { title: 'Event Organizing', detail: 'Directing campus fests, logistics & promotions.' },
  { title: 'Esports Gaming', detail: 'Tactical teamwork & split-second decision-making.' },
  { title: 'Cooking', detail: 'Experimenting with flavors, precision & creativity.' },
];
