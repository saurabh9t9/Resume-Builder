export type SectionId =
  | 'summary'
  | 'experience'
  | 'education'
  | 'projects'
  | 'skills'
  | 'certifications';

export interface PersonalInfo {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  linkedin: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  highlights: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field: string;
  location: string;
  startDate: string;
  endDate: string;
  gpaOrHonors: string;
}

export interface ProjectItem {
  id: string;
  name: string;
  roleOrTech: string;
  link: string;
  date: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  level?: number; // 1-5 optional proficiency
}

export interface CertificationItem {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface ResumeData {
  personal: PersonalInfo;
  summary: string;
  experience: ExperienceItem[];
  education: EducationItem[];
  projects: ProjectItem[];
  skills: SkillGroup[];
  certifications: CertificationItem[];
  sectionOrder: SectionId[];
  hiddenSections: SectionId[];
}

export type ColumnsMode = 'single' | 'sidebar-split';
export type SidebarPosition = 'left' | 'right';
export type HeaderStyle = 'left-aligned' | 'centered' | 'split' | 'banner';
export type SectionDividerStyle = 'hairline' | 'thick-rule' | 'double-line' | 'bracket' | 'minimal';
export type DensityLevel = 'compact' | 'comfortable' | 'spacious';
export type FontPairingId = 'swiss-sans' | 'editorial-serif' | 'technical-mono' | 'geometric-modern';

export interface TemplateLayoutConfig {
  columns: ColumnsMode;
  sidebarPosition: SidebarPosition;
  sidebarWidthPercent: number;
  headerStyle: HeaderStyle;
  sectionDivider: SectionDividerStyle;
  density: DensityLevel;
  fontPairing: FontPairingId;
  accentColor: string;
  sidebarBg: string;
  headerBg: string;
  headerText: string;
  showSkillBars: boolean;
  dateAlignment: 'right' | 'inline';
  pageMarginMm: number;
}

export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  isAiGenerated?: boolean;
  layout: TemplateLayoutConfig;
}

export interface SavedResumeBundle {
  version: number;
  exportedAt: string;
  resumeData: ResumeData;
  activeTemplateId: string;
  customLayout: TemplateLayoutConfig;
  customTemplates: ResumeTemplate[];
}

export interface PaginatedSectionSlice {
  sectionId: SectionId;
  title: string;
  isContinuation: boolean;
  summaryText?: string;
  experienceItems?: ExperienceItem[];
  educationItems?: EducationItem[];
  projectItems?: ProjectItem[];
  skillGroups?: SkillGroup[];
  certificationItems?: CertificationItem[];
}

export interface PaginatedPage {
  pageNumber: number;
  includeHeader: boolean;
  mainSlices: PaginatedSectionSlice[];
  sidebarSlices: PaginatedSectionSlice[];
}
