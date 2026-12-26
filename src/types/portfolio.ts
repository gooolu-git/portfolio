export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'Robotics & IoT'
  | 'Automation'
  | 'Tools';

export type ProjectPreviewType =
  | 'placement'
  | 'shagun'
  | 'steering'
  | 'irrigation'
  | 'beu'
  | 'parkmatrix'
  | 'printdoc'
  | 'answerhub';

export interface ResumeOption {
  id: string;
  label: string;
  subtitle: string;
  href: string;
  filename: string;
}

export interface ProfileData {
  name: string;
  brandName: string;
  domain: string;
  handle: string;
  initials: string;
  location: string;
  timezone: string;
  availability: string;
  email: string;
  phone: string;
  githubUrl: string;
  linkedinUrl: string;
  heroSummary: string;
  aboutHeading: string;
  aboutAccent: string;
  aboutParagraphs: string[];
  currentFocus: string;
  currentFocusTags: string[];
  resumes: ResumeOption[];
}

export interface MetricItem {
  value: string;
  label: string;
  meta: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  year: string;
  badge?: string;
  summary: string;
  highlights: string[];
  category: Exclude<ProjectCategory, 'All'>;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveLabel?: string;
  featuredSpan?: 'wide' | 'narrow';
  previewType: ProjectPreviewType;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  period: string;
  highlights: string[];
  tech: string[];
  repoUrl?: string;
  repoLabel?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  location: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
}

export interface LeadershipItem {
  role: string;
  organization: string;
  period: string;
  description: string;
}
