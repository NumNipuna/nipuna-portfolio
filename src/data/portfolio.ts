export interface SocialLink {
  label: string;
  href: string;
  icon: 'github' | 'linkedin' | 'mail';
  placeholder?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  highlights: string[];
  tags: string[];
  screenshotLabel: string;
  githubUrl: string | null;
  liveUrl: string | null;
  demoCredentials?: {
    username: string;
    password: string;
  };
}

export interface CareerInterest {
  title: string;
  description: string;
  focusType: 'Developing Direction' | 'Core Strength';
}

export const siteConfig = {
  title: 'Nipuna Charuka Bandara | Data Analytics, BI & Data Engineering',
  description:
    'Personal portfolio of Nipuna Charuka Bandara - Financial Mathematics & Industrial Statistics graduate, MIS Assistant, and aspiring Data & Big Data Engineer.',
  url: 'https://your-domain.vercel.app',
};

export const personalInfo = {
  name: 'Nipuna Bandara',
  shortName: 'Nipuna Bandara',
  shortDegree: 'B.Sc. Honours (Fin. Math & Ind. Stat.)',
  initials: 'NCB',
  location: 'Colombo, Sri Lanka',
  currentRole: 'MIS Assistant at Imo Chicken & Agro (Pvt) Ltd.',
  headline: 'Turning Data into Insights, Building Solutions for Tomorrow.',
  intro:
    'Financial Mathematics & Industrial Statistics graduate from the University of Ruhuna, currently working as an MIS Assistant. Passionate about data analytics, business intelligence, automation, and building data-driven solutions.',
  // Replace with your real email, CV file path (e.g., '/Nipuna-Charuka-Bandara-CV.pdf'), and profile image path
  email: 'charukab81@gmail.com',
  // Get a free access key at https://web3forms.com (enter charukab81@gmail.com) and paste it here:
  web3formsAccessKey: '5059d9f9-58f5-4d4f-ab78-1a986122b28d',
  resumeUrl: '#contact',
  resumeNote: 'Add your PDF CV to /public/cv.pdf and update resumeUrl in src/data/portfolio.ts',
  profileImageUrl: '/images/profile.jpg' as string | null,
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/NumNipuna',
      icon: 'github',
      placeholder: false,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/nipuna-bandara-630266255/',
      icon: 'linkedin',
      placeholder: false,
    },
    {
      label: 'Email',
      href: 'mailto:charukab81@gmail.com',
      icon: 'mail',
      placeholder: false,
    },
  ] satisfies SocialLink[],
};

export const aboutContent = {
  summary: [
    'With an academic foundation in Financial Mathematics and Industrial Statistics from the University of Ruhuna, I approach business problems with analytical rigor-combining statistical thinking, structured data modelling, and practical software tools.',
    'In my professional work across manufacturing and agro-industrial operations, I build management information systems, interactive BI dashboards, and automated reporting workflows that turn raw operational data into clear, actionable decisions.',
    'Alongside my current work in analytics and BI, I am actively building my capabilities toward Data Engineering and Big Data Engineering-focusing on scalable data pipelines and cloud data platforms.',
  ],
  quickFacts: [
    { label: 'Location', value: 'Colombo, Sri Lanka' },
    { label: 'Current Role', value: 'MIS Assistant' },
    { label: 'Degree', value: 'BSc (Hons) FMIS' },
    { label: 'Focus', value: 'BI, Analytics & Data Eng.' },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'imo-mis-assistant',
    role: 'MIS Assistant',
    company: 'Imo Chicken & Agro (Pvt) Ltd',
    period: 'May 2026 - Present',
    current: true,
    highlights: [
      'Poultry Production Optimization - Excel-based ILP model for production optimization.',
      'Extension Department KPI Automation - Automated KPI tracking and reporting.',
      'Sales & Operational Analytics - Sales analysis, KPI monitoring, and interactive dashboards.',
      'Cash Balance Automation - Excel VBA-based cash calculations and automated PDF reporting.',
      'Procurement KPI Automation - PostgreSQL-based KPI tracking and automated reporting using Supabase.',
    ],
  },
  {
    id: 'stretchline-qa-intern',
    role: 'Data Analyst Intern (Quality Assurance Department)',
    company: 'Stretchline (Pvt) Ltd · Biyagama',
    period: 'February 2025 - August 2025',
    current: false,
    highlights: [
      'Automated CSV data imports with VBA, cutting manual data entry time by over 50%.',
      'Built a P2P dashboard to clarify key production metrics in QA meetings.',
      'Prepared Dimensional Output Quality Control reports for customers.',
      'Applied statistical analysis to evaluate data and improve QA processes.',
      'Coordinated with production teams on workflow efficiency and documentation accuracy.',
    ],
  },
];

export const education = {
  degree: 'BSc (Hons) in Financial Mathematics and Industrial Statistics',
  institution: 'University of Ruhuna, Sri Lanka',
  status: 'Graduated - Member of the First FMIS Batch',
  subjects: [
    'Statistics and Probability',
    'Financial Mathematics',
    'Industrial Statistics',
    'Operations Research',
    'Optimization',
    'Statistical Quality Control',
    'Mathematical Modelling',
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Analytical computing & scripting',
    skills: ['Python', 'R', 'MATLAB'],
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis',
    subtitle: 'Data wrangling & numerical computing',
    skills: ['Pandas', 'NumPy'],
  },
  {
    id: 'visualization',
    title: 'Data Visualization',
    subtitle: 'Interactive BI & statistical charts',
    skills: ['Power BI', 'Plotly', 'Matplotlib'],
  },
  {
    id: 'databases',
    title: 'Database',
    subtitle: 'Relational storage & cloud backends',
    skills: ['MySQL', 'Supabase'],
  },
  {
    id: 'spreadsheets',
    title: 'Spreadsheet & Automation',
    subtitle: 'Workflow automation & reporting',
    skills: ['Microsoft Excel', 'Advanced Excel', 'VBA'],
  },
  {
    id: 'statistics',
    title: 'Statistical Software',
    subtitle: 'Quality control & MSA / GR&R',
    skills: ['Minitab', 'JMP'],
  },
  {
    id: 'development',
    title: 'Development',
    subtitle: 'Data apps & modern web interfaces',
    skills: ['Streamlit', 'Next.js'],
  },
  {
    id: 'version-control',
    title: 'Version Control',
    subtitle: 'Source management & collaboration',
    skills: ['Git', 'GitHub'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'vba-cash-balance-reporter',
    title: 'VBA Cash Balance Reporter',
    category: 'Process Automation',
    summary:
      'Excel-based cash balance automation using formulas, structured tables, and VBA macros (.xlsb) with screenshot and PDF export.',
    highlights: [
      'Automates daily cash balance calculations.',
      'Reduces manual calculation errors.',
    ],
    tags: ['Excel', 'VBA', '.xlsb'],
    screenshotLabel: 'Workbook & Export UI Placeholder',
    githubUrl: 'https://github.com/NumNipuna/VBA-Cash-Balance-Reporter',
    liveUrl: null,
  },
  {
    id: 'extension-kpi-reporter',
    title: 'Extension Department KPI & Report Automation',
    category: 'KPI & Automation',
    summary:
      'KPI monitoring and report automation system built for the Extension Department to streamline tracking and reporting.',
    highlights: [
      'KPI monitoring for Extension Department operations.',
      'Automated report generation and tracking.',
    ],
    tags: ['TypeScript', 'JavaScript', 'CSS'],
    screenshotLabel: 'Extension KPI UI Placeholder',
    githubUrl: 'https://github.com/NumNipuna/BuyBack_App',
    liveUrl: 'https://buy-back-app.vercel.app/login',
    demoCredentials: {
      username: 'MIS',
      password: 'MIS123',
    },
  },
  {
    id: 'poultry-production-optimizer',
    title: 'Poultry Production Optimization System',
    category: 'Operations Research',
    summary:
      'Linear Programming optimization tool using Microsoft Excel Solver and VBA macros to minimize total birds required while meeting portion production and availability constraints.',
    highlights: [
      'Linear Programming model minimizing total birds used.',
      'Automated Excel Solver execution via VBA macros.',
    ],
    tags: ['Excel Solver', 'VBA', 'Linear Programming', 'Operations Research'],
    screenshotLabel: 'Solver & Optimization Dashboard',
    githubUrl: 'https://github.com/NumNipuna/Poultry-Production-Optimizer',
    liveUrl: null,
  },
];

export const careerInterests: CareerInterest[] = [
  {
    title: 'Data Engineering',
    description:
      'Designing reliable, structured systems to ingest, clean, transform, and serve operational datasets.',
    focusType: 'Developing Direction',
  },
  {
    title: 'Big Data Engineering',
    description:
      'Exploring distributed processing architectures and scalable storage patterns for high-volume data workloads.',
    focusType: 'Developing Direction',
  },
  {
    title: 'Data Pipeline Development',
    description:
      'Building repeatable ETL/ELT workflows that automate reporting and keep analytical datasets accurate.',
    focusType: 'Developing Direction',
  },
  {
    title: 'Cloud Data Platforms',
    description:
      'Learning modern cloud-native warehousing, orchestration, and managed database ecosystems.',
    focusType: 'Developing Direction',
  },
  {
    title: 'Data Analytics',
    description:
      'Uncovering trends, anomalies, and operational drivers from structured business and quality datasets.',
    focusType: 'Core Strength',
  },
  {
    title: 'Business Intelligence',
    description:
      'Translating raw metrics into clear KPI dashboards and executive-ready reporting systems.',
    focusType: 'Core Strength',
  },
  {
    title: 'Statistical Modelling',
    description:
      'Applying probability, optimization, and industrial statistics to forecasting and quality control.',
    focusType: 'Core Strength',
  },
];
