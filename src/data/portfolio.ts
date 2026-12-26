import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  LeadershipItem,
  MetricItem,
  ProfileData,
  ProjectCategory,
  ProjectItem,
  SkillGroup,
} from '../types/portfolio';

/**
 * Single source of truth for your entire portfolio.
 * Edit text, add/reorder projects, update links, or swap resume PDF paths here.
 *
 * Verified GitHub profile & repositories:
 *   https://github.com/gooolu-git
 *
 * NOTE: Some PDF links (LinkedIn, live demos, and exact repo URLs for v2 /
 * Shagun / BEU / e-Yantra / AnswerHub) were embedded annotations in the PDFs
 * and aren't indexed publicly yet — swap them in below whenever ready!
 */

export const PROFILE: ProfileData = {
  name: 'Golu Kumar',
  brandName: 'Gooolu',
  domain: 'gooolu-dev.vercel.app',
  handle: 'gooolu-git',
  initials: 'G',
  location: 'India',
  timezone: 'IST (UTC +5:30)',
  availability: 'Open to Internships',
  email: 'gooluiitm@gmail.com',
  phone: '+91 7739741533',
  githubUrl: 'https://github.com/gooolu-git',
  linkedinUrl: '', // Paste your LinkedIn URL here to surface it across the site
  heroSummary:
    'Data Science at IIT Madras & Robotics at GEC Arwal — building full-stack web apps, automation tools, and smart embedded systems.',
  aboutHeading: 'Bridging software',
  aboutAccent: 'with hardware.',
  aboutParagraphs: [
    "I'm Golu Kumar — pursuing a B.S. in Data Science at IIT Madras and a B.Tech in Robotics & Automation at GEC Arwal.",
    'I build clean full-stack web apps, automation pipelines, and ESP32 IoT systems.',
  ],
  currentFocus: 'Full-stack, robotics & IoT',
  currentFocusTags: ['React', 'Vue 3', 'Python', 'ESP32'],
  resumes: [
    {
      id: 'software',
      label: 'Software & Data Resume',
      subtitle: 'Full-stack, Python, Vue, React, SQL & Automation',
      href: '/resumes/Golu_Kumar_Software_Resume.pdf',
      filename: 'Golu_Kumar_Software_Resume.pdf',
    },
    {
      id: 'robotics',
      label: 'Robotics & Embedded Resume',
      subtitle: 'ESP32, Arduino, Ackermann PID, IoT & ML',
      href: '/resumes/Golu_Kumar_Robotics_Resume.pdf',
      filename: 'Golu_Kumar_Robotics_Resume.pdf',
    },
  ],
};

export const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export const METRICS: MetricItem[] = [
  {
    value: '10/10',
    label: 'IITM MAD-1 & MAD-2',
    meta: 'S grade in both courses',
  },
  {
    value: '4',
    label: 'Internships',
    meta: 'NIT Patna · IIT Ropar · Bracket & Bit',
  },
  {
    value: '8+',
    label: 'Projects',
    meta: 'Web · Automation · Robotics',
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Robotics & IoT',
  'Automation',
  'Tools',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'placement-portal-v2',
    title: 'Placement Portal Application (v2)',
    year: '2026',
    badge: '10/10 S Grade · IITM',
    summary:
      'Centralized campus placement platform with role-based access control, live dashboards, JWT auth, and scheduled Celery/Redis background jobs for students and recruiters.',
    highlights: [
      'Secured 10/10 (S) grade in IIT Madras BS Modern Application Development 2.',
      'Automated monthly reports and daily alert jobs with Celery, Redis & Celery Beat.',
      'Built separate student, recruiter, and admin dashboards with dynamic tracking.',
    ],
    category: 'Full-Stack',
    tags: ['Python', 'Flask', 'Vue.js', 'Celery', 'Redis', 'JWT'],
    githubUrl: 'https://github.com/gooolu-git/Placement-Portal-Application---V1',
    featuredSpan: 'wide',
    previewType: 'placement',
  },
  {
    id: 'shagun-billing',
    title: 'Shagun Enterprises Billing Portal',
    year: '2026',
    badge: 'Production Client App',
    summary:
      'Retail billing & analytics dashboard with real-time sales tracking, Supabase Edge Functions (Deno/TypeScript), PostgreSQL security, and automated multi-page jsPDF ledgers.',
    highlights: [
      'Real-time sales tracking, category breakdowns, and payment method charts.',
      'Serverless financial data streaming with Supabase Edge Functions (Deno/TS).',
      'One-click multi-page PDF ledgers and executive summaries via jsPDF.',
    ],
    category: 'Full-Stack',
    tags: ['Vue 3', 'Tailwind CSS', 'Supabase', 'Chart.js', 'TypeScript', 'jsPDF'],
    // Add liveUrl and exact githubUrl when ready:
    githubUrl: 'https://github.com/gooolu-git',
    featuredSpan: 'narrow',
    previewType: 'shagun',
  },
  {
    id: 'eyantra-steering',
    title: 'Autonomous Vehicle Steering Control',
    year: '2025',
    badge: 'e-Yantra · IIT Bombay',
    summary:
      'Steering control subsystem engineered for an autonomous vehicle using Ackermann steering kinematics and a tuned PID controller for accurate trajectory tracking.',
    highlights: [
      'Modeled steering angle geometry using Ackermann steering kinematics.',
      'Implemented and tuned PID control loops for stable, responsive path following.',
    ],
    category: 'Robotics & IoT',
    tags: ['Ackermann Kinematics', 'PID Control', 'Python / C++', 'Control Systems'],
    githubUrl: 'https://github.com/gooolu-git',
    featuredSpan: 'narrow',
    previewType: 'steering',
  },
  {
    id: 'smart-irrigation',
    title: 'IoT Smart Irrigation System',
    year: '2025',
    badge: 'Smart India Hackathon 2025',
    summary:
      'Bidirectional ESP32 sensor-actuator network streaming real-time environmental telemetry to Firebase Realtime Database over Wi-Fi with remote actuator control.',
    highlights: [
      'Designed the sensor-actuator circuit and embedded C++ firmware on ESP32.',
      'Built bidirectional cloud sync for live telemetry and remote pump commands.',
    ],
    category: 'Robotics & IoT',
    tags: ['ESP32', 'Firebase', 'Embedded C++', 'Wi-Fi', 'IoT'],
    githubUrl: 'https://github.com/gooolu-git/Project-Esp32',
    featuredSpan: 'wide',
    previewType: 'irrigation',
  },
  {
    id: 'beu-result-engine',
    title: 'BEU Result Engine & PDF Merger',
    year: '2025',
    badge: 'Automation Tool',
    summary:
      'End-to-end automation pipeline using Playwright (Chromium) and Flask to scrape Bihar Engineering University results, batch-download marksheets, and merge PDFs via PyPDF2.',
    highlights: [
      'Automated headless browser scraping for fast batch marksheet retrieval.',
      'Built a PyPDF2 pipeline merging student records into organized documents.',
    ],
    category: 'Automation',
    tags: ['Playwright', 'PyPDF2', 'Flask', 'Requests', 'Python'],
    githubUrl: 'https://github.com/gooolu-git',
    featuredSpan: 'wide',
    previewType: 'beu',
  },
  {
    id: 'answerhub-vled',
    title: 'AnswerHub — Admin Panel',
    year: '2025',
    badge: 'IIT Ropar · Internship',
    summary:
      'Built the admin user management system inside the AnswerHub FAQ platform during my Software Engineering internship at VLED Labs, IIT Ropar.',
    highlights: [
      'Developed modular React.js components for role & user administration.',
      'Collaborated with peers through structured Git workflows and code reviews.',
    ],
    category: 'Full-Stack',
    tags: ['React.js', 'JavaScript', 'Git', 'GitHub'],
    githubUrl: 'https://github.com/gooolu-git',
    featuredSpan: 'narrow',
    previewType: 'answerhub',
  },
  {
    id: 'parkmatrix',
    title: 'ParkMatrix (Vehicle Parking App)',
    year: '2025',
    badge: 'Open Source · GitHub',
    summary:
      'Full-stack vehicle parking management system architected cleanly on Python Flask using the MVC design pattern for lot tracking, bookings, and administration.',
    highlights: [
      'Structured MVC architecture separating models, routes, and templates.',
      'Public repository available on GitHub under vehicle_parking_app-v1.',
    ],
    category: 'Full-Stack',
    tags: ['Python', 'Flask', 'MVC', 'SQLite3'],
    githubUrl: 'https://github.com/gooolu-git/vehicle_parking_app-v1',
    featuredSpan: 'narrow',
    previewType: 'parkmatrix',
  },
  {
    id: 'print-the-doc',
    title: 'Print the Doc',
    year: '2025',
    badge: 'Utility · GitHub',
    summary:
      'Dynamic PDF report generator web utility built with Flask, Bootstrap 5, and Flask-WeasyPrint to compose structured parameters into clean downloadable reports.',
    highlights: [
      'Compiles custom report parameters into styled PDF documents instantly.',
      'Lightweight Python backend paired with responsive Bootstrap 5 UI.',
    ],
    category: 'Tools',
    tags: ['Flask', 'WeasyPrint', 'Bootstrap 5', 'Python'],
    githubUrl: 'https://github.com/gooolu-git/print-the-doc',
    featuredSpan: 'wide',
    previewType: 'printdoc',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'FrontEnd Engineer Intern',
    organization: 'Bracket and Bit',
    location: 'Remote',
    period: 'Dec 28, 2026 – Feb 28, 2027',
    highlights: ['Building modern, modular frontend web interfaces.'],
    tech: ['Frontend', 'React.js'],
  },
  {
    role: 'Winter Research Intern',
    organization: 'NIT Patna',
    location: 'Patna · Onsite',
    period: 'Dec 23, 2026 – Jan 24, 2027',
    highlights: ['Onsite winter research internship at NIT Patna.'],
    tech: ['Research', 'Onsite'],
  },
  {
    role: 'Robotics Intern',
    organization: 'DRoboZone',
    location: 'Patna',
    period: 'Dec 2025 – Jan 2026',
    highlights: ['Embedded circuits & Arduino C/C++ control via Wokwi.'],
    tech: ['Arduino', 'C/C++', 'Wokwi'],
  },
  {
    role: 'Software Engineering Intern',
    organization: 'VLED Labs, IIT Ropar',
    location: 'Remote',
    period: 'May – Jun 2025',
    highlights: ['Built AnswerHub admin user management in React.js.'],
    tech: ['React.js', 'Git', 'GitHub'],
    repoUrl: 'https://github.com/gooolu-git',
    repoLabel: 'GitHub',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Indian Institute of Technology (IIT) Madras',
    degree: 'B.S. in Data Science and Applications (Online Mode)',
    period: '2023 – Present',
    location: 'Chennai, India',
  },
  {
    institution: 'Government Engineering College Arwal',
    degree: 'B.Tech in Robotics and Automation Engineering',
    period: '2024 – 2028',
    location: 'Arwal, Bihar, India',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages',
    description: 'Core languages for web, automation, data, and firmware.',
    skills: ['Python', 'JavaScript', 'TypeScript', 'C', 'C++', 'SQL'],
  },
  {
    title: 'Full-Stack & Cloud',
    description: 'Modern reactive frontends paired with async & serverless APIs.',
    skills: [
      'React.js',
      'Vue.js 3',
      'Flask RESTful API',
      'Tailwind CSS',
      'Bootstrap 5',
      'Supabase',
      'Deno',
      'PostgreSQL',
      'SQLite3',
      'Celery',
      'Redis',
      'Jinja2',
    ],
  },
  {
    title: 'Robotics & Embedded',
    description: 'Microcontrollers, kinematics, control loops, and IoT telemetry.',
    skills: [
      'ESP32',
      'Arduino',
      'Ackermann Kinematics',
      'PID Control',
      'Firebase Realtime DB',
      'Wokwi Simulator',
      'Circuit Design',
      'HTTP / WebSockets',
    ],
  },
  {
    title: 'Data, ML & Automation',
    description: 'Foundational ML, visualizations, scraping, and PDF pipelines.',
    skills: [
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'Chart.js',
      'Playwright',
      'PyPDF2',
      'jsPDF',
      'WeasyPrint',
      'Requests',
      'Git & GitHub',
      'Linux / CLI',
      'MVC & REST',
    ],
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    role: 'Student Coordinator',
    organization: 'Startup Cell, Government Engineering College Arwal',
    period: 'Mar 2024 – Present',
    description:
      'Coordinate entrepreneurial workshops and ideation sessions to promote innovation across the campus.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  { title: 'Intermediate JavaScript Certification', issuer: 'HackerRank' },
  { title: 'Basic SQL Certification', issuer: 'HackerRank' },
];
