// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: 'Md. Khorshed Alam',
  shortName: 'Khorshed Alam',
  title: 'Technology & Business Transformation Leader',
  currentRole: 'Head of IT, Premier Cement Mills Limited',
  location: 'Dhaka, Bangladesh',
  phone: '01911-612696',
  phoneHref: 'tel:+8801911612696',
  email: 'alam689@gmail.com',
  seeking: 'CXO-level IT leadership',
  cvFile: 'Md_Khorshed_Alam_CV.docx', // served from public/; replace with a PDF if preferred
  photo: 'khorshed-alam.jpg', // served from public/
  linkedin: 'https://www.linkedin.com/in/md-khorshed-alam-90b74624/',
  // Web3Forms access key (from web3forms.com). Contact form messages are emailed to you.
  // Leave empty to fall back to opening the visitor's email app.
  web3formsKey: '',
  tagline:
    'I redesign how businesses work, then build the technology that runs them, from IT strategy and governance to ERP, data and secure infrastructure.',
  summary: [
    'Technology and business transformation leader with 17+ years of progressive experience across enterprise software engineering, ERP, IT operations and business process re-engineering, including 9 years leading the IT function of a major cement manufacturer and its sister concerns.',
    'As Head of IT at Premier Cement Mills Limited, I own IT strategy, governance, enterprise applications, infrastructure and information security, and lead ERP and digital initiatives across cement, LPG, agro-food and edible-oil businesses.',
    'I redesign end-to-end processes such as order-to-cash and procure-to-pay before automating them, combining a hands-on architecture background (Oracle, SQL Server, PostgreSQL, Python, Node.js, React) with governance, stakeholder management and change leadership.',
  ],
};

// About section: leadership principles, each backed by work described in Experience and Initiatives.
export const principles = [
  { icon: 'flow', title: 'Process before technology', text: 'Redesign how the work flows, as with order-to-cash and procure-to-pay, then automate the better process.' },
  { icon: 'compass', title: 'Governance the Board can see', text: 'IT policy, governance and security frameworks taken to the Board and overseen by an IT Steering Committee.' },
  { icon: 'layers', title: 'One IT function, many businesses', text: 'Shared platforms and expertise across cement, LPG, agro-food and edible-oil businesses.' },
  { icon: 'code', title: 'Hands-on depth behind decisions', text: 'An engineering and architecture background that keeps strategy grounded in what technology can deliver.' },
];

// About section: quick facts card.
export const atAGlance = [
  { label: 'Current role', value: 'Head of IT, Premier Cement Mills Limited' },
  { label: 'Sectors led', value: 'Cement · LPG · Agro-food · Edible oil' },
  { label: 'Earlier sectors', value: 'Garments & textile · Pharmaceuticals · Logistics · Ceramics · Microfinance · Diversified group · ERP software' },
  { label: 'Qualification', value: 'Master in Information Technology (MIT), University of Dhaka' },
  { label: 'Based in', value: 'Dhaka, Bangladesh' },
];

// Hero: the leadership mandate, three areas backed by work described elsewhere on the site.
export const heroMandate = [
  { icon: 'compass', title: 'Strategy & governance', text: 'IT policy and security frameworks taken to the Board' },
  { icon: 'flow', title: 'Transformation & ERP', text: 'Group-wide ERP and end-to-end process redesign' },
  { icon: 'shield', title: 'Secure, modern platforms', text: 'Cyber risk roadmap, infrastructure, data and BI' },
];

// Hero card: CXO-level IT leadership value, grouped from boardroom to engine room.
export const leadershipGroups = [
  { tier: 'Boardroom', items: ['Board-approved IT governance', 'Cyber risk roadmap', 'Change leadership'] },
  { tier: 'Business', items: ['Group-wide ERP', 'End-to-end process re-engineering', 'Data, BI & AI'] },
  { tier: 'Engine room', items: ['Platform modernization', 'Mobile & API delivery'] },
];
export const leadershipValue = leadershipGroups.flatMap((g) => g.items);

// Hero card: businesses currently led.
export const sectorsLed = ['Cement', 'LPG', 'Agro-food', 'Edible oil'];

export const stats = [
  { value: 17, suffix: '+', label: 'Years in enterprise technology' },
  { value: 9, suffix: '', label: 'Years as Head of IT' },
  { value: 4, suffix: '', label: 'Business units supported' },
  { value: 7, suffix: '+', label: 'Major ERP client engagements' },
];

// Expertise section: leadership tiers, from boardroom to engine room. Each competency names its tier.
export const expertiseTiers = [
  { key: 'board', label: 'Boardroom', title: 'Strategy, risk & people', text: 'Setting direction, governing risk and investment, and leading teams.' },
  { key: 'business', label: 'Business', title: 'Transformation & operations', text: 'Processes and systems that change how the business runs.' },
  { key: 'engine', label: 'Engine room', title: 'Technology & delivery', text: 'The technical depth that makes it work.' },
];

export const competencies = [
  { icon: 'compass', tier: 'board', title: 'IT Strategy & Governance', text: 'Technology roadmaps, IT policy and governance frameworks approved at Board level.' },
  { icon: 'layers', tier: 'engine', title: 'Enterprise Architecture', text: 'Infrastructure, networks and IT operations built for dependable, secure service.' },
  { icon: 'grid', tier: 'business', title: 'ERP Strategy & Delivery', text: 'End-to-end ERP implementation, customization and continuous optimization.' },
  { icon: 'flow', tier: 'business', title: 'Business Process Re-engineering', text: 'Redesigning order-to-cash and procure-to-pay before automating them.' },
  { icon: 'spark', tier: 'business', title: 'Digital Transformation', text: 'Change leadership that moves people and processes, not only systems.' },
  { icon: 'shield', tier: 'board', title: 'Information Security & Risk', text: 'Security policy, NGFW, WAF and SIEM roadmaps, plus business continuity.' },
  { icon: 'chart', tier: 'engine', title: 'Data, Analytics & AI', text: 'AI-assisted reporting, predictive analytics and decision support leadership can act on.' },
  { icon: 'code', tier: 'engine', title: 'Full-Stack Delivery', text: 'Hands-on with Python, Node.js and React, from API design to UI.' },
  { icon: 'wallet', tier: 'board', title: 'IT Budgeting & Vendors', text: 'Budget ownership, vendor selection and contract management.' },
  { icon: 'users', tier: 'board', title: 'Team Leadership', text: 'Mentoring teams and aligning stakeholders across business units.' },
  { icon: 'database', tier: 'engine', title: 'Database Performance', text: 'Database architecture, tuning, recovery and audit controls.' },
  { icon: 'factory', tier: 'business', title: 'Manufacturing & Supply Chain', text: 'Systems for production, supply chain, sales and distribution.' },
];

// Career progression strip above the timeline; the last step is the role being sought.
export const careerPath = [
  { year: '2009', role: 'Software Engineer', org: 'AdvancedERP' },
  { year: '2013', role: 'Senior Software Engineer', org: 'SM Group' },
  { year: '2015', role: 'General Manager (IT)', org: 'Shakti Foundation' },
  { year: '2017', role: 'Head of IT', org: 'Premier Cement Group' },
  { year: 'Next', role: 'CXO-level IT leadership', org: 'Enterprise leadership', next: true },
];

export const experience = [
  {
    role: 'Head of IT',
    company: 'Premier Cement Mills Limited',
    period: 'Oct 2017 – Present',
    location: 'Dhaka, Bangladesh',
    featured: true,
    level: 'Executive IT leadership',
    summary:
      'Lead the IT function for a listed cement manufacturer and its sister concerns, accountable for IT strategy, governance, business systems, infrastructure and information security.',
    scope: ['4 business units', 'Board-level IT governance', 'Group ERP owner', 'IT budget & vendors', 'Information security'],
    groups: [
      {
        icon: 'compass',
        title: 'Strategy & Governance',
        items: [
          { lead: 'IT strategy', text: 'Set the IT strategy and digital transformation agenda with senior management, prioritising technology investment against business value.' },
          { lead: 'Board-level IT governance', text: 'Led the IT Policy, IT Governance Framework and Information Security Policy for Board approval, with an IT Steering Committee governing IT and information security.' },
          { lead: 'Investment & vendors', text: 'Own the IT budget and technology investment priorities, and oversee infrastructure, networks, end-user services and technology vendors.' },
        ],
      },
      {
        icon: 'flow',
        title: 'Business Transformation',
        items: [
          { lead: 'Process re-engineering', text: 'Redesigned order-to-cash and procure-to-pay before automating them, removing manual handoffs, duplicate data entry and approval delays.' },
          { lead: 'Digital sales channel', text: 'Delivered a mobile sales-force platform on Python/Django REST APIs for dealer orders, challan allocation, retailer credit, collections, attendance and target-vs-achievement tracking.' },
          { lead: 'Group-wide reach', text: 'Extended ERP, technology and web platforms to sister concerns Delta LPG, Delta Agro Food Industries and Rupsha Edible Oil.' },
          { lead: 'ERP intelligence & AI', text: 'Led AI-powered enhancements to the ERP: AI-assisted reporting, natural-language querying of ERP data, automated management summaries, anomaly detection, predictive sales and demand analysis, inventory optimization and intelligent financial and operational performance monitoring.' },
        ],
      },
      {
        icon: 'shield',
        title: 'Platforms & Security',
        items: [
          { lead: 'ERP ownership', text: 'Own the ERP end to end, from development and implementation to continuous improvement, across finance, procurement, inventory, production, sales and distribution.' },
          { lead: 'Platform modernization', text: 'Led migration of the core ERP database from SQL Server 2016 to SQL Server 2025, with performance tuning, recovery and audit controls.' },
          { lead: 'Cyber risk roadmap', text: 'Defined a phased plan for next-generation firewall, web application firewall and SIEM-based monitoring.' },
        ],
      },
    ],
  },
  {
    role: 'General Manager (IT)',
    level: 'First IT leadership role',
    company: 'Shakti Foundation for Disadvantaged Women',
    period: 'Dec 2015 – Sep 2017',
    location: 'Banani, Dhaka',
    summary: 'Led IT and electronic data operations supporting organization-wide programs and back-office functions.',
    highlights: [
      'Planned, organized, controlled and evaluated IT systems and electronic data operations.',
      'Shaped ICT strategy, policies and procedures and led their rollout across the organization.',
      'Diagnosed technology and operational issues and delivered timely, practical solutions.',
      'Supported business analysis, business development and IT systems management.',
    ],
    tags: ['ICT Strategy', 'IT Operations', 'Policy'],
  },
  {
    role: 'Senior Software Engineer',
    level: 'Engineering foundation',
    company: 'SM Group of Companies Limited',
    period: 'Jul 2013 – Dec 2015',
    location: 'Gulshan, Dhaka',
    summary: 'Contributed to enterprise ERP development, implementation and business process analysis.',
    highlights: [
      'Developed and customized ERP modules: Accounts, Procurement, Inventory, Order Processing, Production, HR, Payroll, Fleet, Merchandising and Commercial.',
      'Worked with business stakeholders to analyze requirements and translate them into ERP functionality.',
      'Supported ERP implementation, customization and reporting with Crystal Reports and Jasper Reports.',
    ],
    tags: ['ERP Development', 'Business Analysis', 'Reporting'],
  },
  {
    role: 'Software Engineer',
    level: 'Engineering foundation',
    company: 'AdvancedERP (BD) Limited',
    period: 'Dec 2009 – Jun 2013',
    location: 'DOHS, Baridhara, Dhaka',
    summary: 'Worked on ERP product development, web-based ERP solutions and client implementation projects.',
    highlights: [
      'Delivered for Ibn Sina Pharmaceuticals, Meghna Group, Bestway Group, Narayanganj Club, Destiny Group, Concord Group and RAK Ceramics.',
      'Developed ERP modules for Accounts, Procurement, Inventory, Order Processing, Production, HR, Payroll, Fleet, Merchandising, Commercial and Loan Management.',
      'Participated in ERP implementation, customization and client-specific requirement analysis.',
      'Developed operational and management reports using Crystal Reports and Jasper Reports.',
    ],
    tags: ['ERP Product', 'Oracle', 'Implementation'],
  },
];

// Ordered by what an executive panel weighs first: governance, risk, group scope, then delivery.
// `why` explains what the work enables for the business.
// Initiatives section: the business outcome each initiative serves. Used as filters.
export const initiativeOutcomes = [
  { key: 'risk', icon: 'shield', label: 'Risk & control', text: 'Board oversight of technology and cyber risk' },
  { key: 'scale', icon: 'layers', label: 'Efficiency & scale', text: 'Better processes on shared platforms' },
  { key: 'growth', icon: 'chart', label: 'Commercial visibility', text: 'Field sales data in management’s hands' },
  { key: 'insight', icon: 'spark', label: 'Decision intelligence', text: 'AI and analytics behind faster decisions' },
];

export const initiatives = [
  {
    icon: 'compass',
    title: 'IT Governance Framework',
    outcome: 'risk',
    serves: 'Board of Directors',
    kicker: 'Governance',
    text: 'IT Policy, IT Governance Framework and Information Security Policy prepared for Board approval, overseen by an IT Steering Committee.',
    why: 'Gives the Board clear oversight of technology risk, investment and accountability.',
  },
  {
    icon: 'shield',
    title: 'Phased Security Roadmap',
    outcome: 'risk',
    serves: 'Board & senior management',
    kicker: 'Cyber risk',
    text: 'Staged plan for next-generation firewall, web application firewall and SIEM-based monitoring.',
    why: 'Turns cyber risk into a staged plan the business can approve, fund and track.',
  },
  {
    icon: 'layers',
    title: 'Group-wide ERP & Platforms',
    outcome: 'scale',
    serves: 'Four business units',
    kicker: 'Multi-business',
    text: 'ERP, technology and web platform support extended from Premier Cement to Delta LPG, Delta Agro Food Industries and Rupsha Edible Oil.',
    why: 'Extends one IT function’s platforms and expertise across four businesses.',
  },
  {
    icon: 'flow',
    title: 'Process Re-engineering',
    outcome: 'scale',
    serves: 'Sales, finance & procurement',
    kicker: 'Business process',
    text: 'Order-to-cash and procure-to-pay redesigned before automation, removing manual handoffs, duplicate data entry and approval delays.',
    why: 'Fixes the process first, so automation speeds up the right work.',
  },
  {
    icon: 'chart',
    title: 'Mobile Sales-Force Platform',
    outcome: 'growth',
    serves: 'Sales management',
    kicker: 'Digital sales',
    text: 'Field app on Django REST APIs covering dealer orders, challan allocation, retailer credit, collections, attendance and targets across the sales hierarchy.',
    why: 'Gives sales management direct visibility of orders, credit, collections and targets from the field.',
  },
  {
    icon: 'spark',
    title: 'ERP Intelligence, AI & Business Analytics',
    outcome: 'insight',
    serves: 'Management & decision-makers',
    kicker: 'AI & analytics',
    text: 'AI-powered capabilities added to the ERP: AI-assisted reporting, natural-language querying of ERP data, automated management summaries, anomaly detection, predictive sales and demand analysis, inventory optimization and intelligent performance monitoring.',
    why: 'Gives management faster insight and data-driven decisions across finance, sales, inventory and operations.',
  },
];

export const skills = [
  { group: 'Enterprise Systems', items: ['ERP', 'CRM', 'PMS', 'Business Analysis', 'Process Automation', 'Custom System Development'] },
  { group: 'ERP Modules', items: ['Finance', 'Procurement', 'Inventory', 'Production', 'Sales & Distribution', 'HR & Payroll', 'Fleet Management'] },
  { group: 'Databases', items: ['Oracle Database', 'Microsoft SQL Server', 'PostgreSQL', 'Performance Tuning', 'Backup & Recovery'] },
  { group: 'Backend & APIs', items: ['Python', 'Django / DRF', 'Node.js', 'Express.js', 'NestJS', 'REST API Design'] },
  { group: 'Frontend', items: ['JavaScript', 'TypeScript', 'React'] },
  { group: 'Platforms & Infrastructure', items: ['Linux', 'Windows Server', 'IIS', 'Oracle APEX', 'Oracle Application Server'] },
  { group: 'Security & Governance', items: ['IT Governance Frameworks', 'Information Security Policy', 'Firewall', 'WAF (Web Application Firewall)'] },
  { group: 'Reporting & BI', items: ['Crystal Reports', 'Jasper Reports', 'Decision Support', 'AI-assisted Analytics', 'Predictive Analytics'] },
];

// Skills section: skill groups gathered into executive capability areas.
export const skillPillars = [
  { icon: 'grid', title: 'Enterprise Applications', value: 'Runs the systems the whole business depends on.', groups: ['Enterprise Systems', 'ERP Modules'] },
  { icon: 'database', title: 'Data & Platforms', value: 'Reliable, recoverable data behind every management decision.', groups: ['Databases', 'Reporting & BI'] },
  { icon: 'code', title: 'Engineering & Integration', value: 'Can judge, and build, what delivery teams produce.', groups: ['Backend & APIs', 'Frontend'] },
  { icon: 'shield', title: 'Infrastructure, Security & Governance', value: 'Platforms and controls that keep the business running safely.', groups: ['Platforms & Infrastructure', 'Security & Governance'] },
];

// `key` marks a headline credential (its text is the card label); `schoolLevel` items start collapsed.
export const education = [
  { degree: 'Master in Information Technology (MIT)', school: 'Institute of Information Technology, University of Dhaka', year: '2015', key: 'Postgraduate degree', icon: 'cap' },
  { degree: 'PG Diploma in IT: Database Design & Development', school: 'IDB Scholarship Project', year: '2008' },
  { degree: 'BSc in Mathematics', school: 'Shahjalal University of Science & Technology', year: '2006' },
  { degree: 'Higher Secondary Certificate (Science)', school: 'Juranpur Adarsha College', year: '1999', schoolLevel: true },
  { degree: 'Secondary School Certificate (Science)', school: 'Jamal Kandi Osmania High School', year: '1997', schoolLevel: true },
];

export const certifications = [
  { name: 'Oracle Database Administrator Certified Professional', issuer: 'Oracle Corporation', year: '2015', key: 'Professional certification', icon: 'database' },
  { name: 'Project Management Certification', issuer: 'University of Dhaka', year: '2015', key: 'Management certification', icon: 'briefcase' },
  { name: 'Linux System Administration & Server Configuration', issuer: 'IAC, BUET, Dhaka', year: '2012' },
  { name: 'Oracle Certified Associate (OCA) & Oracle Certified Professional (OCP) — Developer', issuer: 'Oracle Corporation', year: '2008–2009' },
];

// Contact section: ways to work together. `topic` pre-fills the enquiry type in the form.
export const engagements = [
  { icon: 'briefcase', topic: 'Executive role', text: 'Full-time CXO-level IT leadership: strategy, governance, ERP and transformation.' },
  { icon: 'compass', topic: 'Advisory', text: 'Independent advice on IT strategy, governance, security or ERP decisions.' },
  { icon: 'flow', topic: 'Transformation program', text: 'Leading ERP, process re-engineering or digital transformation programs.' },
];

export const languages = [
  { name: 'Bangla', level: 'Fluent' },
  { name: 'English', level: 'Professional working proficiency' },
];

export const navLinks = [
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'experience', label: 'Experience' },
  { id: 'initiatives', label: 'Initiatives' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
