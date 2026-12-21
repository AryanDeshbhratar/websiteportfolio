import heroWorkspaceImg from '../assets/images/hero_analytics_workspace_1797832345573.jpg';
import powerBiSalesImg from '../assets/images/powerbi_sales_dashboard_1797832345666.jpg';
import powerBiAnalysisImg from '../assets/images/powerbi_analysis_dashboard_1797832346330.jpg';
import soundAuraImg from '../assets/images/soundaura_booking_showcase_1797832346728.jpg';

/**
 * ============================================================================
 * EDITABLE PORTFOLIO CONFIGURATION — ARYAN
 * ============================================================================
 * Replace the empty strings ("") below with your real links and PDF path
 * whenever you are ready to publish. Leave any field empty to keep it as
 * a clearly marked editable placeholder (no broken or fake URLs).
 */

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  focus: string;
  levelLabel: string;
  proficiency: number;
  icon: 'excel' | 'sql' | 'powerbi' | 'python' | 'tally' | 'tax';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  duration: string;
  summary: string;
  responsibilities: string[];
  analyticalBridge: string;
}

export interface EducationItem {
  id: string;
  degree: string;
  shortTitle: string;
  institution: string;
  status: string;
  highlights: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: 'powerbi' | 'web';
  categoryLabel: string;
  tools: string[];
  description: string;
  overview: string;
  highlights: string[];
  features?: string[];
  image: string;
  imageAlt: string;
  isConceptPreview: boolean;
  /** Paste your published Power BI public link or live website URL here */
  liveUrl: string;
  liveButtonLabel: string;
  /** Paste your GitHub repository or documentation link here */
  repoUrl: string;
  configKeyHint: string;
}

export interface LearningItem {
  id: string;
  title: string;
  status: 'Currently Learning' | 'Active Practice';
  focus: string;
}

export const PROFILE_CONFIG = {
  name: 'Aryan',
  roleHeadline: 'Aspiring Data Analyst',
  specializations: 'Power BI Developer · SQL Enthusiast',
  location: 'Nagpur, Maharashtra, India',
  heroIntro:
    'I turn raw business and financial records into clear, decision-ready dashboards. Combining 1.5 years of hands-on accounting experience with practical skills in Excel, SQL, Power BI, and Python.',

  /**
   * --------------------------------------------------------------------------
   * EDIT THESE 4 CONTACT & RESUME PLACEHOLDERS
   * --------------------------------------------------------------------------
   * 1. email: e.g., "aryan.name@example.com"
   * 2. linkedinUrl: e.g., "https://www.linkedin.com/in/your-profile"
   * 3. githubUrl: e.g., "https://github.com/your-username"
   * 4. resumePdfUrl: e.g., "/Aryan-Data-Analyst-Resume.pdf" (place PDF in /public)
   */
  email: '',
  linkedinUrl: '',
  githubUrl: '',
  resumePdfUrl: '',

  heroImage: heroWorkspaceImg,
  heroImageAlt: 'Dark data analyst workstation displaying interactive business intelligence charts',
};

export const HERO_METRICS = [
  {
    value: '1.5 Yrs',
    label: 'Accounting Experience',
    detail: 'Prosound System, Nagpur',
  },
  {
    value: 'MCCM',
    label: 'Final Year Postgraduate',
    detail: 'RTM Nagpur University',
  },
  {
    value: '4 Tools',
    label: 'Core Analytics Stack',
    detail: 'Excel · SQL · Power BI · Python',
  },
  {
    value: '3 Projects',
    label: 'Applied Portfolio Work',
    detail: 'BI Dashboards & Web System',
  },
];

export const ABOUT_CONTENT = {
  lead:
    'I am a BCCA graduate currently pursuing my final year of M.Com in Computer Management (MCCM) at Dr. Ambedkar Institute of Management Studies & Research, RTM Nagpur University.',
  paragraphs: [
    'Before focusing on data analytics, I worked for approximately 1.5 years as an Accounts / Junior Accountant at Prosound System in Nagpur (May 2025 – September 2026). Day to day, I managed accounting records, billing workflows, GST and TDS documentation, financial reporting, Tally entries, and structured Excel sheets.',
    'That practical exposure taught me how real business numbers behave — from reconciling invoices to noticing revenue patterns and cost leakages. Today, I am actively transitioning my career into Data Analytics by building hands-on fluency in Microsoft Excel, SQL, Power BI, and Python.',
    'My goal is to join an organisation as a junior Data Analyst where I can combine disciplined business and financial understanding with modern analytical tools to produce reliable insights and clean, interactive reporting.',
  ],
  edgePoints: [
    {
      title: 'Business-first context',
      detail: 'Real accounting operations give me clarity on revenue, margins, billing accuracy, and financial records.',
    },
    {
      title: 'Structured data discipline',
      detail: 'Daily work with GST/TDS documentation and ledgers built strong habits around clean, auditable spreadsheets.',
    },
    {
      title: 'Practical analytics transition',
      detail: 'Focused on real dashboards, repeatable SQL queries, and readable visual storytelling over vanity complexity.',
    },
  ],
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'excel',
    name: 'Microsoft Excel',
    category: 'Spreadsheet Analysis',
    focus: 'Data Cleaning, Pivot Tables, Charts, Data Analysis',
    levelLabel: 'Practical Working Knowledge',
    proficiency: 75,
    icon: 'excel',
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    category: 'Business Intelligence',
    focus: 'Interactive Dashboards, Data Visualisation, Reports',
    levelLabel: 'Hands-On Project Experience',
    proficiency: 68,
    icon: 'powerbi',
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'Database Querying',
    focus: 'Queries, Joins, Subqueries, Data Retrieval',
    levelLabel: 'Developing Strong Foundations',
    proficiency: 60,
    icon: 'sql',
  },
  {
    id: 'python',
    name: 'Python',
    category: 'Programming',
    focus: 'Basics, Functions, Data Analysis Fundamentals',
    levelLabel: 'Foundational / Learning',
    proficiency: 42,
    icon: 'python',
  },
  {
    id: 'tally',
    name: 'Tally',
    category: 'Financial Software',
    focus: 'Accounting and Financial Records',
    levelLabel: 'Professional Experience',
    proficiency: 78,
    icon: 'tally',
  },
  {
    id: 'gst-tds',
    name: 'GST & TDS',
    category: 'Accounting Domain',
    focus: 'Basic Accounting and Taxation Knowledge',
    levelLabel: 'Practical Exposure',
    proficiency: 65,
    icon: 'tax',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'prosound-system',
    company: 'Prosound System',
    role: 'Accounts / Junior Accountant',
    location: 'Nagpur, Maharashtra',
    duration: 'May 2025 – September 2026',
    summary:
      'Handled day-to-day accounting operations, billing documentation, statutory tax support, and structured financial record keeping across Tally and Microsoft Excel.',
    responsibilities: [
      'Maintained accounting records and financial documentation.',
      'Worked on billing and accounting operations.',
      'Assisted with GST and TDS-related work.',
      'Used Tally and Microsoft Excel for daily accounting activities.',
      'Managed financial data and business records.',
      'Prepared and maintained reports and documentation.',
    ],
    analyticalBridge:
      'Working directly with live billing, ledger, and tax records sharpened my eye for data quality, reconciliation discrepancies, and how operational transactions translate into business performance metrics.',
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: 'mccm',
    degree: 'Master of Commerce in Computer Management (MCCM)',
    shortTitle: 'MCCM',
    institution: 'Dr. Ambedkar Institute of Management Studies & Research, RTM Nagpur University',
    status: 'Final Year / Pursuing',
    highlights:
      'Combining commerce, management accounting, and computer applications with focused self-directed projects in business intelligence and SQL.',
  },
  {
    id: 'bcca',
    degree: 'Bachelor of Commerce in Computer Applications (BCCA)',
    shortTitle: 'BCCA',
    institution: 'RTM Nagpur University',
    status: 'Completed · 2025',
    highlights:
      'Built core foundations across commerce fundamentals, accounting principles, relational databases, and business computing.',
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'powerbi-sales-dashboard',
    number: '01',
    title: 'Power BI Sales Dashboard',
    shortTitle: 'Sales Performance BI',
    category: 'powerbi',
    categoryLabel: 'Power BI & Excel',
    tools: ['Power BI', 'Excel'],
    description:
      'An interactive business intelligence dashboard designed to analyse sales performance, revenue, profit, product performance, and business trends.',
    overview:
      'Built to transform flat sales spreadsheets into a clean executive reporting view. The dashboard structures raw transaction records in Excel before modelling revenue trends, profit margins, product-level contributions, and period-over-period comparisons inside Power BI.',
    highlights: [
      'Tracks revenue, profit, and order volume KPIs with clear period comparisons.',
      'Highlights top-performing and slow-moving product categories through interactive visuals.',
      'Supports dynamic slicing by time period, region, and product category.',
      'Structured Excel source data cleaned and formatted prior to Power BI import.',
    ],
    image: powerBiSalesImg,
    imageAlt: 'Concept preview of Power BI Sales Dashboard showing revenue trend, category bars, and KPI blocks',
    isConceptPreview: true,
    liveUrl: '',
    liveButtonLabel: 'View Live Dashboard',
    repoUrl: '',
    configKeyHint: 'PROJECTS_DATA[0].liveUrl',
  },
  {
    id: 'powerbi-data-analysis-dashboard',
    number: '02',
    title: 'Power BI Data Analysis Dashboard',
    shortTitle: 'Business Insights BI',
    category: 'powerbi',
    categoryLabel: 'Power BI Analytics',
    tools: ['Power BI'],
    description:
      'A data visualisation project showcasing business insights through interactive charts, filters, KPIs, and structured analytical reports.',
    overview:
      'Focused on clear visual hierarchy and exploratory decision support. Users can filter metrics by channel, segment, or date window to quickly spot distribution shifts, retention patterns, and key operational drivers.',
    highlights: [
      'Organises multi-panel visualisations into an intuitive, scannable report layout.',
      'Interactive slicers and cross-filtering allow instant drill-down across segments.',
      'Balances summary KPI cards with distribution, breakdown, and trend visuals.',
      'Designed specifically to avoid clutter and keep insights readable for non-technical stakeholders.',
    ],
    image: powerBiAnalysisImg,
    imageAlt: 'Concept preview of Power BI Data Analysis Dashboard featuring channel breakdown donut, regional distribution, and retention chart',
    isConceptPreview: true,
    liveUrl: '',
    liveButtonLabel: 'View Live Dashboard',
    repoUrl: '',
    configKeyHint: 'PROJECTS_DATA[1].liveUrl',
  },
  {
    id: 'soundaura-booking-system',
    number: '03',
    title: 'SoundAura – Online Sound Equipment Booking and Management System',
    shortTitle: 'SoundAura',
    category: 'web',
    categoryLabel: 'Web & Database Project',
    tools: ['WordPress', 'Website Development', 'Database Management'],
    description:
      'A web-based sound equipment booking and management project developed to simplify equipment rental, booking management, and availability checking.',
    overview:
      'SoundAura addresses real operational coordination challenges in audio equipment rental. By centralising inventory details and calendar-driven booking rules, the system removes manual scheduling friction and prevents overlapping equipment reservations.',
    highlights: [
      'Structured equipment catalogue with clear specifications and availability status.',
      'Centralised booking records simplify rental tracking and customer follow-ups.',
      'Date-based availability checking prevents costly double-booking conflicts.',
      'Dedicated admin workflow for overseeing inventory and reservation schedules.',
    ],
    features: [
      'Equipment listing and details.',
      'Booking management.',
      'Date-based availability checking.',
      'Prevention of double bookings.',
      'Admin dashboard.',
    ],
    image: soundAuraImg,
    imageAlt: 'Concept preview of SoundAura sound equipment rental and date-availability booking interface',
    isConceptPreview: true,
    liveUrl: '',
    liveButtonLabel: 'View Project Website',
    repoUrl: '',
    configKeyHint: 'PROJECTS_DATA[2].liveUrl',
  },
];

export const LEARNING_DATA: LearningItem[] = [
  {
    id: 'data-analytics-training',
    title: 'Data Analytics Training',
    status: 'Currently Learning',
    focus: 'Structured end-to-end analytics workflow: cleaning, exploratory analysis, modelling, and reporting.',
  },
  {
    id: 'learning-excel',
    title: 'Microsoft Excel',
    status: 'Active Practice',
    focus: 'Applied formulas, data cleaning, pivot tables, lookup workflows, and dashboard charts.',
  },
  {
    id: 'learning-sql',
    title: 'SQL',
    status: 'Active Practice',
    focus: 'Filtering, aggregations, multi-table joins, subqueries, and structured data retrieval.',
  },
  {
    id: 'learning-powerbi',
    title: 'Power BI',
    status: 'Active Practice',
    focus: 'Data modelling, interactive visualisations, slicer design, and business report layout.',
  },
  {
    id: 'learning-python',
    title: 'Python Fundamentals',
    status: 'Currently Learning',
    focus: 'Core syntax, reusable functions, and foundational concepts for data manipulation.',
  },
];
