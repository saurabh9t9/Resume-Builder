import {
  ResumeData,
  ResumeTemplate,
  SectionId,
  TemplateLayoutConfig,
  PaginatedPage,
  PaginatedSectionSlice,
  SavedResumeBundle,
} from '../types/resume';

export const SECTION_LABELS: Record<SectionId, string> = {
  summary: 'Executive Summary',
  experience: 'Professional Experience',
  projects: 'Selected Projects & Architecture',
  education: 'Education',
  skills: 'Core Competencies & Stack',
  certifications: 'Certifications & Honors',
};

export const BUILT_IN_TEMPLATES: ResumeTemplate[] = [
  {
    id: 'swiss-editorial',
    name: 'Zurich Swiss Grid',
    description: 'Crisp single-column modernist grid with bold structural rules, left-aligned asymmetric rhythm, and neo-grotesque typography.',
    category: 'Architectural',
    layout: {
      columns: 'single',
      sidebarPosition: 'left',
      sidebarWidthPercent: 30,
      headerStyle: 'split',
      sectionDivider: 'thick-rule',
      density: 'comfortable',
      fontPairing: 'swiss-sans',
      accentColor: '#991B1B',
      sidebarBg: '#F8FAFC',
      headerBg: '#FFFFFF',
      headerText: '#0F172A',
      showSkillBars: false,
      dateAlignment: 'right',
      pageMarginMm: 15,
    },
  },
  {
    id: 'executive-serif',
    name: 'Oxford Monograph',
    description: 'Authoritative literary serif composition with centered masthead, double-line editorial rules, and classic book-print proportions.',
    category: 'Editorial',
    layout: {
      columns: 'single',
      sidebarPosition: 'left',
      sidebarWidthPercent: 30,
      headerStyle: 'centered',
      sectionDivider: 'double-line',
      density: 'comfortable',
      fontPairing: 'editorial-serif',
      accentColor: '#1E3A8A',
      sidebarBg: '#FAF8F5',
      headerBg: '#FFFFFF',
      headerText: '#0F172A',
      showSkillBars: false,
      dateAlignment: 'right',
      pageMarginMm: 16,
    },
  },
  {
    id: 'architectural-sidebar',
    name: 'Nordic Studio Split',
    description: 'Asymmetric two-column architectural layout pairing a tinted competency & credentials sidebar with a high-contrast experience timeline.',
    category: 'Technical',
    layout: {
      columns: 'sidebar-split',
      sidebarPosition: 'left',
      sidebarWidthPercent: 32,
      headerStyle: 'banner',
      sectionDivider: 'bracket',
      density: 'compact',
      fontPairing: 'technical-mono',
      accentColor: '#065F46',
      sidebarBg: '#F1F5F9',
      headerBg: '#0F172A',
      headerText: '#F8FAFC',
      showSkillBars: true,
      dateAlignment: 'right',
      pageMarginMm: 14,
    },
  },
];

export const INITIAL_RESUME_DATA: ResumeData = {
  personal: {
    fullName: 'Elena Vance-Richter',
    jobTitle: 'Principal Systems Architect & Staff Frontend Engineer',
    email: 'elena.richter@studiovance.dev',
    phone: '+1 (415) 890-4312',
    location: 'San Francisco, CA',
    website: 'studiovance.dev',
    linkedin: 'linkedin.com/in/elenavancerichter',
  },
  summary:
    'Principal Systems Architect with 11+ years designing local-first web applications, high-frequency telemetry interfaces, and distributed design systems. Proven track record leading cross-functional engineering groups from zero-to-one architecture through multi-region production scale.',
  experience: [
    {
      id: 'exp-1',
      company: 'KronoLabs Cloud Infrastructure',
      role: 'Principal Frontend & Systems Architect',
      location: 'San Francisco, CA',
      startDate: '2022.04',
      endDate: 'Present',
      highlights: [
        'Architected a local-first collaborative document and vector layout engine serving 1.4M monthly active engineers with sub-16ms frame times.',
        'Spearheaded migration of 42 micro-frontends to a unified TypeScript + Vite federation pipeline, cutting CI build duration from 24m to 3.5m.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Veridian Financial Systems',
      role: 'Staff Software Engineer — Core Trading Workstation',
      location: 'New York, NY',
      startDate: '2018.08',
      endDate: '2022.03',
      highlights: [
        'Engineered deterministic state synchronization and offline-resilient IndexedDB caching for institutional fixed-income analytics desks.',
        'Reduced memory footprint by 62% on multi-monitor workspaces rendering 80,000+ real-time order book ticks per second.',
      ],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'TypoGraphia — Client-Side OpenType Layout Inspector',
      roleOrTech: 'TypeScript · WebGL · OpenType.js',
      link: 'github.com/elenavance/typographia',
      date: '2024',
      highlights: [
        'Open-source browser utility for inspecting kerning pairs, glyph metrics, and variable font axes with 6,400+ GitHub stars.',
      ],
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Massachusetts Institute of Technology (MIT)',
      degree: 'M.Eng. in Electrical Engineering & Computer Science',
      field: 'Distributed Systems',
      location: 'Cambridge, MA',
      startDate: '2013',
      endDate: '2015',
      gpaOrHonors: 'GPA 4.9 / 5.0 · Siebel Scholar',
    },
    {
      id: 'edu-2',
      institution: 'University of Michigan',
      degree: 'B.S.E. in Computer Science',
      field: 'Software Engineering',
      location: 'Ann Arbor, MI',
      startDate: '2009',
      endDate: '2013',
      gpaOrHonors: 'Summa Cum Laude',
    },
  ],
  skills: [
    {
      id: 'sk-1',
      category: 'Systems & Languages',
      items: ['TypeScript', 'Rust', 'JavaScript (ES2024)', 'HTML5 / CSS3', 'SQL', 'WebAssembly'],
      level: 5,
    },
    {
      id: 'sk-2',
      category: 'Frontend Architecture',
      items: ['React 19', 'State Machines', 'Local-First Sync', 'Vector Print Engines', 'Tailwind CSS'],
      level: 5,
    },
    {
      id: 'sk-3',
      category: 'Platform & Quality',
      items: ['Node.js', 'Playwright E2E', 'WCAG AA Accessibility', 'Performance Profiling'],
      level: 4,
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'Certified Kubernetes Application Developer (CKAD)',
      issuer: 'Cloud Native Computing Foundation',
      year: '2023',
    },
    {
      id: 'cert-2',
      name: 'W3C Web Accessibility Specialist Certification',
      issuer: 'IAAP / W3C',
      year: '2021',
    },
  ],
  sectionOrder: ['summary', 'experience', 'projects', 'education', 'skills', 'certifications'],
  hiddenSections: [],
};

export const TWO_PAGE_EXTENDED_RESUME_DATA: ResumeData = {
  ...INITIAL_RESUME_DATA,
  summary:
    'Principal Systems Architect and Engineering Leader with 13+ years designing mission-critical local-first web applications, deterministic document typesetting engines, and distributed cloud-edge telemetry platforms. Recognised for bridging Swiss typographic precision with high-throughput systems engineering across Fortune 500 financial desks and hyper-growth developer infrastructure organizations.',
  experience: [
    {
      id: 'exp-1',
      company: 'KronoLabs Cloud Infrastructure',
      role: 'Principal Frontend & Systems Architect',
      location: 'San Francisco, CA',
      startDate: '2022.04',
      endDate: 'Present',
      highlights: [
        'Architected a local-first collaborative document and vector layout engine serving 1.4M monthly active engineers with sub-16ms frame times.',
        'Spearheaded migration of 42 micro-frontends to a unified TypeScript + Vite federation pipeline, cutting CI build duration from 24 minutes to 3.5 minutes.',
        'Mentored 18 senior engineers across 4 product squads and authored the company-wide Accessibility & Zero-Latency UI Constitution.',
      ],
    },
    {
      id: 'exp-2',
      company: 'Veridian Financial Systems',
      role: 'Staff Software Engineer — Core Trading Workstation',
      location: 'New York, NY',
      startDate: '2018.08',
      endDate: '2022.03',
      highlights: [
        'Engineered deterministic state synchronization and offline-resilient IndexedDB caching for institutional fixed-income analytics desks.',
        'Reduced memory footprint by 62% on multi-monitor workspaces rendering 80,000+ real-time order book ticks per second.',
        'Partnered with quantitative researchers to ship custom WebAssembly portfolio risk simulation modules directly in the browser.',
      ],
    },
    {
      id: 'exp-3',
      company: 'Atelier Grid Digital',
      role: 'Senior UI/UX Systems Engineer',
      location: 'Boston, MA',
      startDate: '2015.06',
      endDate: '2018.07',
      highlights: [
        'Built multi-brand editorial publishing tools and print-ready A4 PDF generation pipelines for international architectural journals.',
        'Delivered WCAG AA compliant component primitives adopted across 14 client web properties with 99.98% uptime.',
      ],
    },
    {
      id: 'exp-4',
      company: 'Helios Aerospace Telemetry',
      role: 'Lead Mission Control Interface Engineer',
      location: 'Pasadena, CA',
      startDate: '2013.09',
      endDate: '2015.05',
      highlights: [
        'Designed fault-tolerant browser telemetry displays for low-earth-orbit satellite constellation ground stations.',
        'Implemented deterministic replay timelines allowing propulsion engineers to scrub 72-hour flight logs with zero frame drops.',
        'Co-authored internal human-factors specification for high-contrast dark-room operator consoles.',
      ],
    },
    {
      id: 'exp-5',
      company: 'Nordic Press & Typesetting Lab',
      role: 'Research Fellow — Digital Print Systems',
      location: 'Zurich, Switzerland',
      startDate: '2012.05',
      endDate: '2013.08',
      highlights: [
        'Researched algorithmic line-breaking and multi-page A4 pagination heuristics for automated academic monograph publishing.',
        'Built vector PDF verification harnesses validating glyph selection and copy-paste fidelity across PDF viewers.',
      ],
    },
  ],
  projects: [
    ...INITIAL_RESUME_DATA.projects,
    {
      id: 'proj-2',
      name: 'LocalVault Schema Migrator',
      roleOrTech: 'Rust · WebAssembly · IndexedDB',
      link: 'github.com/elenavance/localvault',
      date: '2023',
      highlights: [
        'Zero-dependency client-side schema versioning library enabling lossless JSON snapshot imports and cryptographic checksum verification.',
      ],
    },
    {
      id: 'proj-3',
      name: 'A4Grid — Deterministic Multi-Page Print Layout Engine',
      roleOrTech: 'TypeScript · CSS Paged Media · DOM Metrics',
      link: 'github.com/elenavance/a4grid',
      date: '2025',
      highlights: [
        'Splits long-form structured resumes and technical dossiers cleanly across multiple A4 sheets without mid-sentence clipping.',
        'Preserves 100% native DOM text nodes so exported PDFs remain fully searchable, selectable, and ATS-parseable.',
      ],
    },
    {
      id: 'proj-4',
      name: 'Chronos Trace Profiler',
      roleOrTech: 'React · Canvas · PerformanceObserver API',
      link: 'github.com/elenavance/chronos-trace',
      date: '2022',
      highlights: [
        'Flamegraph visualization toolkit for identifying long tasks and layout thrashing in complex single-page applications.',
      ],
    },
  ],
  certifications: [
    ...INITIAL_RESUME_DATA.certifications,
    {
      id: 'cert-3',
      name: 'ACM SIGCHI Best Systems Paper Honorable Mention — Local-First Collaborative Canvas',
      issuer: 'Association for Computing Machinery',
      year: '2024',
    },
    {
      id: 'cert-4',
      name: 'US Patent #11,482,910 — Deterministic Client-Side Document Pagination',
      issuer: 'USPTO',
      year: '2022',
    },
  ],
};

/**
 * Reorders sections by moving an item from `fromIndex` to `toIndex`.
 */
export function reorderSectionList(
  order: SectionId[],
  fromIndex: number,
  toIndex: number
): SectionId[] {
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= order.length ||
    toIndex >= order.length ||
    fromIndex === toIndex
  ) {
    return [...order];
  }
  const updated = [...order];
  const [moved] = updated.splice(fromIndex, 1);
  updated.splice(toIndex, 0, moved);
  return updated;
}

/**
 * Moves a section up or down by delta (-1 or +1).
 */
export function moveSectionByDelta(
  order: SectionId[],
  sectionId: SectionId,
  delta: -1 | 1
): SectionId[] {
  const idx = order.indexOf(sectionId);
  if (idx === -1) return [...order];
  const targetIdx = idx + delta;
  return reorderSectionList(order, idx, targetIdx);
}

/**
 * Estimates vertical height on an A4 page and splits sections cleanly across Page 1, Page 2, etc.,
 * so a long resume breaks cleanly across 2+ pages without clipping items at the bottom edge.
 */
export function paginateResumeData(
  data: ResumeData,
  layout: TemplateLayoutConfig
): PaginatedPage[] {
  const densityMultiplier =
    layout.density === 'compact' ? 0.88 : layout.density === 'spacious' ? 1.14 : 1.0;

  const isSplitColumn = layout.columns === 'sidebar-split';
  const mainCharsPerLine = isSplitColumn ? 60 : 88;

  const marginAdjustment = (layout.pageMarginMm - 15) * 8;
  const PAGE_CAPACITY = Math.max(740, Math.round(835 - marginAdjustment));
  const HEADER_COST = Math.round(
    (layout.headerStyle === 'banner' ? 105 : layout.headerStyle === 'centered' ? 96 : 88) *
      densityMultiplier
  );
  const SECTION_HEADER_COST = Math.round(24 * densityMultiplier);

  const visibleSections = data.sectionOrder.filter(
    (id) => !data.hiddenSections.includes(id)
  );

  const sidebarSectionIds: Set<SectionId> = isSplitColumn
    ? new Set<SectionId>(['skills', 'education', 'certifications'])
    : new Set<SectionId>();

  const pages: PaginatedPage[] = [
    {
      pageNumber: 1,
      includeHeader: true,
      mainSlices: [],
      sidebarSlices: [],
    },
  ];

  let mainPageIndex = 0;
  let mainUsed = HEADER_COST;

  let sidebarPageIndex = 0;
  let sidebarUsed = layout.headerStyle === 'banner' ? HEADER_COST : 24;

  const ensurePage = (pageIdx: number): PaginatedPage => {
    while (pages.length <= pageIdx) {
      pages.push({
        pageNumber: pages.length + 1,
        includeHeader: false,
        mainSlices: [],
        sidebarSlices: [],
      });
    }
    return pages[pageIdx];
  };

  for (const sectionId of visibleSections) {
    const isSidebar = sidebarSectionIds.has(sectionId);
    const title = SECTION_LABELS[sectionId];

    const getUsed = () => (isSidebar ? sidebarUsed : mainUsed);
    const setUsed = (val: number) => {
      if (isSidebar) sidebarUsed = val;
      else mainUsed = val;
    };
    const getPageIdx = () => (isSidebar ? sidebarPageIndex : mainPageIndex);
    const advancePage = () => {
      if (isSidebar) {
        sidebarPageIndex += 1;
        ensurePage(sidebarPageIndex);
        sidebarUsed = 24;
      } else {
        mainPageIndex += 1;
        ensurePage(mainPageIndex);
        mainUsed = 24;
      }
    };
    const pushSlice = (slice: PaginatedSectionSlice) => {
      const p = ensurePage(getPageIdx());
      if (isSidebar) p.sidebarSlices.push(slice);
      else p.mainSlices.push(slice);
    };

    if (sectionId === 'summary') {
      const text = data.summary.trim();
      if (!text) continue;
      const lines = Math.ceil(text.length / (isSidebar ? 36 : mainCharsPerLine));
      const cost = SECTION_HEADER_COST + Math.round((lines * 16 + 10) * densityMultiplier);
      if (getUsed() + cost > PAGE_CAPACITY && getUsed() > HEADER_COST + 30) {
        advancePage();
      }
      pushSlice({
        sectionId: 'summary',
        title,
        isContinuation: false,
        summaryText: text,
      });
      setUsed(getUsed() + cost);
    } else if (sectionId === 'experience') {
      const items = data.experience;
      if (!items.length) continue;
      let currentSliceItems: typeof items = [];
      let isContinuation = false;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const bulletLines = item.highlights.reduce(
          (acc, h) => acc + Math.max(1, Math.ceil(h.length / mainCharsPerLine)),
          0
        );
        const itemCost = Math.round((42 + bulletLines * 19) * densityMultiplier);
        const headerOverhead = currentSliceItems.length === 0 ? SECTION_HEADER_COST : 0;

        if (
          getUsed() + headerOverhead + itemCost > PAGE_CAPACITY &&
          (getUsed() > HEADER_COST + 30 || currentSliceItems.length > 0)
        ) {
          if (currentSliceItems.length > 0) {
            pushSlice({
              sectionId: 'experience',
              title,
              isContinuation,
              experienceItems: currentSliceItems,
            });
            currentSliceItems = [];
            isContinuation = true;
          }
          advancePage();
        }

        if (currentSliceItems.length === 0) {
          setUsed(getUsed() + SECTION_HEADER_COST);
        }
        currentSliceItems.push(item);
        setUsed(getUsed() + itemCost);
      }

      if (currentSliceItems.length > 0) {
        pushSlice({
          sectionId: 'experience',
          title,
          isContinuation,
          experienceItems: currentSliceItems,
        });
      }
    } else if (sectionId === 'projects') {
      const items = data.projects;
      if (!items.length) continue;
      let currentSliceItems: typeof items = [];
      let isContinuation = false;

      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const bulletLines = item.highlights.reduce(
          (acc, h) => acc + Math.max(1, Math.ceil(h.length / mainCharsPerLine)),
          0
        );
        const itemCost = Math.round((34 + bulletLines * 16) * densityMultiplier);
        const headerOverhead = currentSliceItems.length === 0 ? SECTION_HEADER_COST : 0;

        if (
          getUsed() + headerOverhead + itemCost > PAGE_CAPACITY &&
          (getUsed() > HEADER_COST + 30 || currentSliceItems.length > 0)
        ) {
          if (currentSliceItems.length > 0) {
            pushSlice({
              sectionId: 'projects',
              title,
              isContinuation,
              projectItems: currentSliceItems,
            });
            currentSliceItems = [];
            isContinuation = true;
          }
          advancePage();
        }

        if (currentSliceItems.length === 0) {
          setUsed(getUsed() + SECTION_HEADER_COST);
        }
        currentSliceItems.push(item);
        setUsed(getUsed() + itemCost);
      }

      if (currentSliceItems.length > 0) {
        pushSlice({
          sectionId: 'projects',
          title,
          isContinuation,
          projectItems: currentSliceItems,
        });
      }
    } else if (sectionId === 'education') {
      const items = data.education;
      if (!items.length) continue;
      let currentSliceItems: typeof items = [];
      let isContinuation = false;

      for (const item of items) {
        const itemCost = Math.round((isSidebar ? 54 : 38) * densityMultiplier);
        const headerOverhead = currentSliceItems.length === 0 ? SECTION_HEADER_COST : 0;

        if (
          getUsed() + headerOverhead + itemCost > PAGE_CAPACITY &&
          (getUsed() > HEADER_COST + 30 || currentSliceItems.length > 0)
        ) {
          if (currentSliceItems.length > 0) {
            pushSlice({
              sectionId: 'education',
              title,
              isContinuation,
              educationItems: currentSliceItems,
            });
            currentSliceItems = [];
            isContinuation = true;
          }
          advancePage();
        }

        if (currentSliceItems.length === 0) {
          setUsed(getUsed() + SECTION_HEADER_COST);
        }
        currentSliceItems.push(item);
        setUsed(getUsed() + itemCost);
      }

      if (currentSliceItems.length > 0) {
        pushSlice({
          sectionId: 'education',
          title,
          isContinuation,
          educationItems: currentSliceItems,
        });
      }
    } else if (sectionId === 'skills') {
      const groups = data.skills;
      if (!groups.length) continue;
      let currentGroups: typeof groups = [];
      let isContinuation = false;

      for (const group of groups) {
        const groupCost = Math.round((isSidebar ? 46 : 30) * densityMultiplier);
        const headerOverhead = currentGroups.length === 0 ? SECTION_HEADER_COST : 0;

        if (
          getUsed() + headerOverhead + groupCost > PAGE_CAPACITY &&
          (getUsed() > HEADER_COST + 30 || currentGroups.length > 0)
        ) {
          if (currentGroups.length > 0) {
            pushSlice({
              sectionId: 'skills',
              title,
              isContinuation,
              skillGroups: currentGroups,
            });
            currentGroups = [];
            isContinuation = true;
          }
          advancePage();
        }

        if (currentGroups.length === 0) {
          setUsed(getUsed() + SECTION_HEADER_COST);
        }
        currentGroups.push(group);
        setUsed(getUsed() + groupCost);
      }

      if (currentGroups.length > 0) {
        pushSlice({
          sectionId: 'skills',
          title,
          isContinuation,
          skillGroups: currentGroups,
        });
      }
    } else if (sectionId === 'certifications') {
      const items = data.certifications;
      if (!items.length) continue;
      let currentItems: typeof items = [];
      let isContinuation = false;

      for (const item of items) {
        const itemCost = Math.round((isSidebar ? 36 : 20) * densityMultiplier);
        const headerOverhead = currentItems.length === 0 ? SECTION_HEADER_COST : 0;

        if (
          getUsed() + headerOverhead + itemCost > PAGE_CAPACITY &&
          (getUsed() > HEADER_COST + 30 || currentItems.length > 0)
        ) {
          if (currentItems.length > 0) {
            pushSlice({
              sectionId: 'certifications',
              title,
              isContinuation,
              certificationItems: currentItems,
            });
            currentItems = [];
            isContinuation = true;
          }
          advancePage();
        }

        if (currentItems.length === 0) {
          setUsed(getUsed() + SECTION_HEADER_COST);
        }
        currentItems.push(item);
        setUsed(getUsed() + itemCost);
      }

      if (currentItems.length > 0) {
        pushSlice({
          sectionId: 'certifications',
          title,
          isContinuation,
          certificationItems: currentItems,
        });
      }
    }
  }

  return pages.filter(
    (p, idx) => idx === 0 || p.mainSlices.length > 0 || p.sidebarSlices.length > 0
  );
}

/**
 * Serializes the full resume state into a formatted JSON string for file download.
 */
export function serializeResumeBundle(
  resumeData: ResumeData,
  activeTemplateId: string,
  customLayout: TemplateLayoutConfig,
  customTemplates: ResumeTemplate[]
): string {
  const bundle: SavedResumeBundle = {
    version: 1,
    exportedAt: new Date().toISOString(),
    resumeData,
    activeTemplateId,
    customLayout,
    customTemplates,
  };
  return JSON.stringify(bundle, null, 2);
}

/**
 * Parses and validates a saved JSON file, restoring either a full SavedResumeBundle
 * or raw ResumeData object without data loss.
 */
export function parseAndValidateResumeBundle(rawJson: string): {
  resumeData: ResumeData;
  activeTemplateId?: string;
  customLayout?: TemplateLayoutConfig;
  customTemplates?: ResumeTemplate[];
} {
  const parsed = JSON.parse(rawJson);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid JSON structure: expected an object.');
  }

  const candidateData: ResumeData =
    parsed.resumeData && typeof parsed.resumeData === 'object'
      ? parsed.resumeData
      : parsed;

  if (
    !candidateData.personal ||
    typeof candidateData.personal.fullName !== 'string' ||
    !Array.isArray(candidateData.experience) ||
    !Array.isArray(candidateData.education) ||
    !Array.isArray(candidateData.sectionOrder)
  ) {
    throw new Error(
      'Invalid resume file: missing required personal details, experience, education, or sectionOrder fields.'
    );
  }

  return {
    resumeData: {
      personal: {
        fullName: candidateData.personal.fullName ?? '',
        jobTitle: candidateData.personal.jobTitle ?? '',
        email: candidateData.personal.email ?? '',
        phone: candidateData.personal.phone ?? '',
        location: candidateData.personal.location ?? '',
        website: candidateData.personal.website ?? '',
        linkedin: candidateData.personal.linkedin ?? '',
      },
      summary: typeof candidateData.summary === 'string' ? candidateData.summary : '',
      experience: candidateData.experience,
      education: candidateData.education,
      projects: Array.isArray(candidateData.projects) ? candidateData.projects : [],
      skills: Array.isArray(candidateData.skills) ? candidateData.skills : [],
      certifications: Array.isArray(candidateData.certifications)
        ? candidateData.certifications
        : [],
      sectionOrder: candidateData.sectionOrder,
      hiddenSections: Array.isArray(candidateData.hiddenSections)
        ? candidateData.hiddenSections
        : [],
    },
    activeTemplateId:
      typeof parsed.activeTemplateId === 'string' ? parsed.activeTemplateId : undefined,
    customLayout:
      parsed.customLayout && typeof parsed.customLayout === 'object'
        ? parsed.customLayout
        : undefined,
    customTemplates: Array.isArray(parsed.customTemplates)
      ? parsed.customTemplates
      : undefined,
  };
}
