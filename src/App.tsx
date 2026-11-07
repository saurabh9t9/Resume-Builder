import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Download,
  FileText,
  Moon,
  Printer,
  Sun,
  Upload,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import {
  ResumeData,
  ResumeTemplate,
  SectionId,
  TemplateLayoutConfig,
} from './types/resume';
import {
  BUILT_IN_TEMPLATES,
  INITIAL_RESUME_DATA,
  TWO_PAGE_EXTENDED_RESUME_DATA,
  paginateResumeData,
  parseAndValidateResumeBundle,
  serializeResumeBundle,
} from './utils/resumeLogic';
import { A4ResumePreview } from './components/A4ResumePreview';
import { ResumeFormEditor } from './components/ResumeFormEditor';
import { TemplateAndAiStudio } from './components/TemplateAndAiStudio';
import { DataAndExportPanel } from './components/DataAndExportPanel';

const STORAGE_KEY = 'foliopress_local_state_v1';
const THEME_STORAGE_KEY = 'foliopress_theme_v1';

type WorkspaceTab = 'content' | 'templates' | 'customize' | 'data';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
    } catch {
      return false;
    }
  });

  const [resumeData, setResumeData] = useState<ResumeData>(INITIAL_RESUME_DATA);
  const [customTemplates, setCustomTemplates] = useState<ResumeTemplate[]>([]);
  const [activeTemplateId, setActiveTemplateId] = useState<string>(
    BUILT_IN_TEMPLATES[0].id
  );
  const [customLayout, setCustomLayout] = useState<TemplateLayoutConfig>(
    BUILT_IN_TEMPLATES[0].layout
  );

  const [activeTab, setActiveTab] = useState<WorkspaceTab>('content');
  const [focusedSection, setFocusedSection] = useState<SectionId | 'personal'>(
    'personal'
  );
  const [mobileView, setMobileView] = useState<'editor' | 'preview'>('editor');
  const [zoom, setZoom] = useState<number>(0.76);
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(false);
  const [toastBanner, setToastBanner] = useState<string | null>(null);

  const quickLoadInputRef = useRef<HTMLInputElement | null>(null);

  // Hydrate saved state from localStorage on first mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const restored = parseAndValidateResumeBundle(saved);
        setResumeData(restored.resumeData);
        if (restored.activeTemplateId) {
          setActiveTemplateId(restored.activeTemplateId);
        }
        if (restored.customLayout) {
          setCustomLayout(restored.customLayout);
        }
        if (restored.customTemplates) {
          setCustomTemplates(restored.customTemplates);
        }
      }
    } catch {
      // Keep default state if localStorage is empty or invalid
    }
  }, []);

  // Persist changes automatically to localStorage (local-first guarantee)
  useEffect(() => {
    try {
      const serialized = serializeResumeBundle(
        resumeData,
        activeTemplateId,
        customLayout,
        customTemplates
      );
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors
    }
  }, [resumeData, activeTemplateId, customLayout, customTemplates]);

  // Sync dark mode class with documentElement
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // Ignore
    }
  }, [darkMode]);

  // Responsive viewport listener to auto-scale A4 sheet on mobile screens
  useEffect(() => {
    const updateViewport = () => {
      const mobile = window.innerWidth < 768;
      setIsMobileViewport(mobile);
      if (window.innerWidth < 480) {
        setZoom(0.42);
      } else if (window.innerWidth < 1100) {
        setZoom(0.62);
      } else {
        setZoom(0.76);
      }
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const allTemplates = useMemo(
    () => [...BUILT_IN_TEMPLATES, ...customTemplates],
    [customTemplates]
  );

  const pages = useMemo(
    () => paginateResumeData(resumeData, customLayout),
    [resumeData, customLayout]
  );

  // Real editorial word & character count across all resume text
  const editorialMetrics = useMemo(() => {
    const chunks = [
      resumeData.personal.fullName,
      resumeData.personal.jobTitle,
      resumeData.summary,
      ...resumeData.experience.flatMap((e) => [e.role, e.company, ...e.highlights]),
      ...resumeData.projects.flatMap((p) => [p.name, p.roleOrTech, ...p.highlights]),
      ...resumeData.education.flatMap((ed) => [ed.institution, ed.degree, ed.field]),
      ...resumeData.skills.flatMap((s) => [s.category, ...s.items]),
      ...resumeData.certifications.flatMap((c) => [c.name, c.issuer]),
    ]
      .join(' ')
      .trim();

    const words = chunks ? chunks.split(/\s+/).length : 0;
    return { words };
  }, [resumeData]);

  const showNotice = (msg: string) => {
    setToastBanner(msg);
    window.setTimeout(() => {
      setToastBanner((prev) => (prev === msg ? null : prev));
    }, 3500);
  };

  const handleSelectTemplate = (template: ResumeTemplate) => {
    setActiveTemplateId(template.id);
    setCustomLayout({ ...template.layout });
    showNotice(`Applied "${template.name}" template.`);
  };

  const handleUpdateLayout = (patch: Partial<TemplateLayoutConfig>) => {
    setCustomLayout((prev) => ({ ...prev, ...patch }));
  };

  const handleAddAiTemplate = (newTemplate: ResumeTemplate) => {
    setCustomTemplates((prev) => [newTemplate, ...prev]);
    setActiveTemplateId(newTemplate.id);
    setCustomLayout({ ...newTemplate.layout });
  };

  const handleSelectSectionFromPreview = (section: SectionId | 'personal') => {
    setFocusedSection(section);
    setActiveTab('content');
    if (isMobileViewport) {
      setMobileView('editor');
    }
  };

  const handleQuickSaveFile = () => {
    const jsonString = serializeResumeBundle(
      resumeData,
      activeTemplateId,
      customLayout,
      customTemplates
    );
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const slug =
      resumeData.personal.fullName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') || 'resume';
    const a = document.createElement('a');
    a.href = url;
    a.download = `${slug}-foliopress.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showNotice(`Saved "${slug}-foliopress.json" locally.`);
  };

  const handleQuickLoadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const text = String(ev.target?.result || '');
        const restored = parseAndValidateResumeBundle(text);
        setResumeData(restored.resumeData);
        if (restored.activeTemplateId) setActiveTemplateId(restored.activeTemplateId);
        if (restored.customLayout) setCustomLayout(restored.customLayout);
        if (restored.customTemplates) setCustomTemplates(restored.customTemplates);
        showNotice(`Restored "${restored.resumeData.personal.fullName}" from file.`);
      } catch {
        showNotice('Invalid resume JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleTriggerPrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors">
      {/* Strict 3-Zone Top Bar Contract (non-printing) */}
      <header className="no-print flex items-center justify-between gap-8 px-6 py-3.5 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('content');
          }}
          className="text-lg font-bold tracking-tight text-zinc-900 dark:text-white whitespace-nowrap shrink-0 font-display"
        >
          FolioPress
        </a>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Workspace sections"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          {(
            [
              { id: 'content', label: 'Resume Content' },
              { id: 'templates', label: 'AI Templates' },
              { id: 'customize', label: 'Customize Layout' },
              { id: 'data', label: 'Save & Export' },
            ] as { id: WorkspaceTab; label: string }[]
          ).map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => setActiveTab(navItem.id)}
              className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                activeTab === navItem.id
                  ? 'border-zinc-900 dark:border-white text-zinc-900 dark:text-white font-semibold'
                  : 'border-transparent hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {navItem.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleTriggerPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Export PDF
          </button>
        </div>
      </header>

      {/* Secondary Studio Utility Bar (non-printing) */}
      <div className="no-print px-4 sm:px-6 py-2 bg-zinc-100/80 dark:bg-zinc-900/70 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Template quick selector + 1-page / 2-page dataset toggle + Quiet unboxed metrics */}
        <div className="flex flex-wrap items-center gap-2.5 max-w-full">
          <div
            role="group"
            aria-label="Quick template selector"
            className="flex items-center gap-1 p-0.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md max-w-full overflow-x-auto"
          >
            {allTemplates.slice(0, 4).map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleSelectTemplate(tpl)}
                className={`px-2.5 py-1 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 ${
                  activeTemplateId === tpl.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
                }`}
              >
                {tpl.name}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              const isExtended = resumeData.experience.length > 2;
              const targetSource = isExtended
                ? INITIAL_RESUME_DATA
                : TWO_PAGE_EXTENDED_RESUME_DATA;
              setResumeData((prev) => ({
                ...targetSource,
                personal: prev.personal,
                sectionOrder: prev.sectionOrder,
                hiddenSections: prev.hiddenSections,
              }));
              showNotice(
                isExtended
                  ? 'Switched to 1-Page Standard Resume'
                  : 'Switched to 2-Page Extended Resume'
              );
            }}
            className="px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <FileText className="w-3.5 h-3.5 inline mr-1 -mt-0.5" />
            {resumeData.experience.length > 2
              ? 'Load 1-Page Sample'
              : 'Load 2-Page Sample'}
          </button>

          {/* Unboxed Editorial Readout (Zero-Pill Discipline) */}
          <div className="hidden xl:flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums pl-1">
            <span>{editorialMetrics.words} words</span>
            <span aria-hidden="true">·</span>
            <span>
              {pages.length} {pages.length === 1 ? 'A4 sheet' : 'A4 sheets'}
            </span>
            <span aria-hidden="true">·</span>
            <span>Local-first</span>
          </div>
        </div>

        {/* Right: Save/Load JSON, Zoom, and Dark Mode Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleQuickSaveFile}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" />
            Save File
          </button>

          <input
            ref={quickLoadInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleQuickLoadFile}
            className="hidden"
            aria-label="Quick load saved resume file"
          />

          <button
            type="button"
            onClick={() => quickLoadInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-300 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Upload className="w-3.5 h-3.5" />
            Load File
          </button>

          <div className="hidden sm:flex items-center gap-1 px-2 py-0.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-300">
            <button
              type="button"
              aria-label="Zoom out preview"
              onClick={() =>
                setZoom((z) => Math.max(0.4, Number((z - 0.08).toFixed(2))))
              }
              className="p-0.5 hover:text-zinc-900 dark:hover:text-white"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="px-1">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              aria-label="Zoom in preview"
              onClick={() =>
                setZoom((z) => Math.min(1.0, Number((z + 0.08).toFixed(2))))
              }
              className="p-0.5 hover:text-zinc-900 dark:hover:text-white"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            type="button"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            onClick={() => setDarkMode((d) => !d)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 dark:text-zinc-200 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                Light UI
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-zinc-600" />
                Dark UI
              </>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation & Editor/Preview Switcher (visible < md) */}
      <div className="no-print md:hidden px-4 py-2 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 space-y-2">
        <div className="grid grid-cols-2 gap-1 p-1 bg-zinc-100 dark:bg-zinc-800 rounded-md">
          <button
            type="button"
            onClick={() => setMobileView('editor')}
            className={`py-1.5 text-xs font-semibold rounded-xs transition-colors ${
              mobileView === 'editor'
                ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Edit Resume
          </button>
          <button
            type="button"
            onClick={() => setMobileView('preview')}
            className={`py-1.5 text-xs font-semibold rounded-xs transition-colors ${
              mobileView === 'preview'
                ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white shadow-2xs'
                : 'text-zinc-600 dark:text-zinc-400'
            }`}
          >
            Live A4 Preview ({pages.length}p)
          </button>
        </div>

        {mobileView === 'editor' && (
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {(
              [
                { id: 'content', label: 'Content' },
                { id: 'templates', label: 'AI Templates' },
                { id: 'customize', label: 'Layout' },
                { id: 'data', label: 'Save / PDF' },
              ] as { id: WorkspaceTab; label: string }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`px-2.5 py-1 text-xs font-medium rounded-xs whitespace-nowrap shrink-0 ${
                  activeTab === t.id
                    ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900'
                    : 'text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Status Toast Banner */}
      {toastBanner && (
        <div
          role="status"
          className="no-print fixed bottom-4 right-4 z-40 px-4 py-2.5 rounded-md bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-xs font-medium shadow-lg"
        >
          {toastBanner}
        </div>
      )}

      {/* Main Split Studio Workspace */}
      <main className="flex-1 max-w-[1600px] w-full mx-auto grid grid-cols-1 md:grid-cols-12 gap-0 md:gap-8 px-4 sm:px-6 py-6 print:!block print:!p-0 print:!m-0 print:!max-w-none">
        {/* Left Pane: Form / Templates / Customizer / Data */}
        <div
          className={`no-print md:col-span-5 lg:col-span-5 xl:col-span-5 ${
            isMobileViewport && mobileView === 'preview' ? 'hidden' : 'block'
          }`}
        >
          {activeTab === 'content' && (
            <ResumeFormEditor
              resumeData={resumeData}
              onChange={setResumeData}
              activeSection={focusedSection}
              onSelectSection={setFocusedSection}
            />
          )}

          {(activeTab === 'templates' || activeTab === 'customize') && (
            <TemplateAndAiStudio
              templates={allTemplates}
              activeTemplateId={activeTemplateId}
              customLayout={customLayout}
              onSelectTemplate={handleSelectTemplate}
              onUpdateLayout={handleUpdateLayout}
              onAddAiTemplate={handleAddAiTemplate}
              mode={activeTab === 'templates' ? 'templates' : 'customize'}
            />
          )}

          {activeTab === 'data' && (
            <DataAndExportPanel
              resumeData={resumeData}
              activeTemplateId={activeTemplateId}
              customLayout={customLayout}
              customTemplates={customTemplates}
              pageCount={pages.length}
              onRestoreBundle={(restored) => {
                setResumeData(restored.resumeData);
                if (restored.activeTemplateId) {
                  setActiveTemplateId(restored.activeTemplateId);
                }
                if (restored.customLayout) {
                  setCustomLayout(restored.customLayout);
                }
                if (restored.customTemplates) {
                  setCustomTemplates(restored.customTemplates);
                }
              }}
              onTriggerPrint={handleTriggerPrint}
            />
          )}
        </div>

        {/* Right Pane: Architectural Print Drafting Stage & Live Paginated A4 Preview */}
        <div
          className={`md:col-span-7 lg:col-span-7 xl:col-span-7 ${
            isMobileViewport && mobileView === 'editor'
              ? 'hidden print:block'
              : 'block'
          }`}
        >
          <div className="md:sticky md:top-6 bg-zinc-200/60 dark:bg-zinc-900/80 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:16px_16px] border border-zinc-300/80 dark:border-zinc-800 rounded-xl p-3 sm:p-6 flex flex-col items-center overflow-x-auto print:!bg-transparent print:!bg-none print:!border-none print:!p-0 print:!rounded-none">
            <A4ResumePreview
              resumeData={resumeData}
              layout={customLayout}
              pages={pages}
              scale={zoom}
              activeSection={focusedSection}
              onSelectSection={handleSelectSectionFromPreview}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
