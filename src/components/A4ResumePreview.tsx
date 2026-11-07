import React from 'react';
import {
  PaginatedPage,
  PaginatedSectionSlice,
  ResumeData,
  SectionId,
  TemplateLayoutConfig,
} from '../types/resume';

interface A4ResumePreviewProps {
  resumeData: ResumeData;
  layout: TemplateLayoutConfig;
  pages: PaginatedPage[];
  scale: number;
  activeSection?: SectionId | 'personal';
  onSelectSection?: (section: SectionId | 'personal') => void;
}

export const A4ResumePreview: React.FC<A4ResumePreviewProps> = ({
  resumeData,
  layout,
  pages,
  scale,
  activeSection,
  onSelectSection,
}) => {
  const { personal } = resumeData;

  const getFontFamilyStyle = (): React.CSSProperties => {
    switch (layout.fontPairing) {
      case 'editorial-serif':
        return { fontFamily: "'Lora', Georgia, serif" };
      case 'technical-mono':
        return { fontFamily: "'Public Sans', -apple-system, sans-serif" };
      case 'geometric-modern':
        return { fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif" };
      case 'swiss-sans':
      default:
        return { fontFamily: "'Public Sans', -apple-system, sans-serif" };
    }
  };

  const getHeadingFontStyle = (): React.CSSProperties => {
    switch (layout.fontPairing) {
      case 'editorial-serif':
        return { fontFamily: "'Fraunces', 'Cormorant Garamond', Georgia, serif" };
      case 'technical-mono':
        return { fontFamily: "'JetBrains Mono', 'IBM Plex Mono', monospace" };
      case 'geometric-modern':
        return { fontFamily: "'Bricolage Grotesque', -apple-system, sans-serif" };
      case 'swiss-sans':
      default:
        return { fontFamily: "'Plus Jakarta Sans', -apple-system, sans-serif" };
    }
  };

  const spacingClass =
    layout.density === 'compact'
      ? 'space-y-2.5 text-[11.8px] leading-[1.38]'
      : layout.density === 'spacious'
      ? 'space-y-4 text-[13px] leading-[1.52]'
      : 'space-y-3 text-[12.2px] leading-[1.44]';

  const itemGapClass =
    layout.density === 'compact'
      ? 'space-y-2'
      : layout.density === 'spacious'
      ? 'space-y-3.5'
      : 'space-y-2.5';

  const contactItems = [
    personal.email,
    personal.phone,
    personal.location,
    personal.website,
    personal.linkedin,
  ].filter(Boolean);

  const interactiveMastheadProps = onSelectSection
    ? {
        onClick: () => onSelectSection('personal'),
        title: 'Click to edit Personal Masthead',
      }
    : {};

  const mastheadHoverClass = onSelectSection
    ? `cursor-pointer transition-shadow rounded-xs ${
        activeSection === 'personal'
          ? 'ring-1 ring-blue-600/50 print:ring-0'
          : 'hover:ring-1 hover:ring-zinc-400/60 print:ring-0'
      }`
    : '';

  const renderHeader = () => {
    if (layout.headerStyle === 'banner') {
      return (
        <header
          {...interactiveMastheadProps}
          style={{
            backgroundColor: layout.headerBg || '#0F172A',
            color: layout.headerText || '#F8FAFC',
            padding: `${layout.pageMarginMm}mm`,
          }}
          className={`border-b border-slate-200 ${mastheadHoverClass}`}
        >
          <div className="flex flex-col justify-between gap-2">
            <div>
              <h1
                style={getHeadingFontStyle()}
                className="text-[26px] font-bold tracking-tight leading-tight"
              >
                {personal.fullName || 'Your Name'}
              </h1>
              {personal.jobTitle && (
                <p
                  className="text-[13.5px] font-medium mt-1 opacity-90"
                  style={
                    layout.fontPairing === 'technical-mono'
                      ? { fontFamily: "'JetBrains Mono', monospace" }
                      : undefined
                  }
                >
                  {personal.jobTitle}
                </p>
              )}
            </div>
            {contactItems.length > 0 && (
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] opacity-85 pt-1.5 border-t border-white/15">
                {contactItems.map((item, idx) => (
                  <React.Fragment key={idx}>
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{item}</span>
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </header>
      );
    }

    if (layout.headerStyle === 'centered') {
      return (
        <header
          {...interactiveMastheadProps}
          className={`text-center pb-4 mb-4 border-b border-slate-300 ${mastheadHoverClass}`}
        >
          <h1
            style={{ ...getHeadingFontStyle(), color: '#0F172A' }}
            className="text-[28px] font-bold tracking-tight leading-tight"
          >
            {personal.fullName || 'Your Name'}
          </h1>
          {personal.jobTitle && (
            <p
              style={{ color: layout.accentColor }}
              className="text-[13.5px] font-semibold mt-1 tracking-wide"
            >
              {personal.jobTitle}
            </p>
          )}
          {contactItems.length > 0 && (
            <div className="flex flex-wrap justify-center items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-600 mt-2">
              {contactItems.map((item, idx) => (
                <React.Fragment key={idx}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{item}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </header>
      );
    }

    if (layout.headerStyle === 'split') {
      return (
        <header
          {...interactiveMastheadProps}
          style={{ borderBottomColor: layout.accentColor }}
          className={`pb-4 mb-4 border-b-2 flex justify-between items-start gap-6 ${mastheadHoverClass}`}
        >
          <div className="max-w-[62%]">
            <h1
              style={{ ...getHeadingFontStyle(), color: '#0F172A' }}
              className="text-[27px] font-bold tracking-tight leading-none"
            >
              {personal.fullName || 'Your Name'}
            </h1>
            {personal.jobTitle && (
              <p
                style={{ color: layout.accentColor }}
                className="text-[13.5px] font-semibold mt-1.5 leading-snug"
              >
                {personal.jobTitle}
              </p>
            )}
          </div>
          {contactItems.length > 0 && (
            <div className="text-right text-[11.5px] text-slate-600 space-y-0.5 shrink-0">
              {contactItems.map((item, idx) => (
                <div key={idx} className="leading-snug">
                  {item}
                </div>
              ))}
            </div>
          )}
        </header>
      );
    }

    // Default: left-aligned
    return (
      <header
        {...interactiveMastheadProps}
        className={`pb-3.5 mb-4 border-b border-slate-300 ${mastheadHoverClass}`}
      >
        <h1
          style={{ ...getHeadingFontStyle(), color: '#0F172A' }}
          className="text-[26px] font-bold tracking-tight leading-tight"
        >
          {personal.fullName || 'Your Name'}
        </h1>
        {personal.jobTitle && (
          <p
            style={{ color: layout.accentColor }}
            className="text-[13.5px] font-semibold mt-0.5"
          >
            {personal.jobTitle}
          </p>
        )}
        {contactItems.length > 0 && (
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] text-slate-600 mt-2">
            {contactItems.map((item, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{item}</span>
              </React.Fragment>
            ))}
          </div>
        )}
      </header>
    );
  };

  const renderSectionHeading = (title: string, isContinuation: boolean, index: number) => {
    const displayTitle = isContinuation ? `${title} (Continued)` : title;

    if (layout.sectionDivider === 'bracket') {
      return (
        <div className="mb-2.5 pb-1 border-b border-slate-300 flex items-center justify-between">
          <h2
            style={{ ...getHeadingFontStyle(), color: layout.accentColor }}
            className="text-[12px] font-bold tracking-wider uppercase"
          >
            [ 0{index + 1} / {displayTitle} ]
          </h2>
        </div>
      );
    }

    if (layout.sectionDivider === 'double-line') {
      return (
        <div
          style={{ borderColor: layout.accentColor }}
          className="mb-2.5 pb-1 border-b-[3px] border-double"
        >
          <h2
            style={{ ...getHeadingFontStyle(), color: layout.accentColor }}
            className="text-[14px] font-bold tracking-wide"
          >
            {displayTitle}
          </h2>
        </div>
      );
    }

    if (layout.sectionDivider === 'thick-rule') {
      return (
        <div
          style={{ borderBottomColor: layout.accentColor }}
          className="mb-2.5 pb-1 border-b-2"
        >
          <h2
            style={{ ...getHeadingFontStyle(), color: layout.accentColor }}
            className="text-[13px] font-bold tracking-wide uppercase"
          >
            {displayTitle}
          </h2>
        </div>
      );
    }

    if (layout.sectionDivider === 'minimal') {
      return (
        <div className="mb-2">
          <h2
            style={{ ...getHeadingFontStyle(), color: layout.accentColor }}
            className="text-[13px] font-bold tracking-tight"
          >
            {displayTitle}
          </h2>
        </div>
      );
    }

    // Default: hairline
    return (
      <div className="mb-2.5 pb-1 border-b border-slate-200">
        <h2
          style={{ ...getHeadingFontStyle(), color: layout.accentColor }}
          className="text-[13px] font-bold tracking-tight"
        >
          {displayTitle}
        </h2>
      </div>
    );
  };

  const renderSlice = (slice: PaginatedSectionSlice, idx: number, isSidebar = false) => {
    const isFocused = activeSection === slice.sectionId;
    return (
      <section
        key={`${slice.sectionId}-${idx}-${slice.isContinuation ? 'cont' : 'main'}`}
        data-section-id={slice.sectionId}
        onClick={
          onSelectSection ? () => onSelectSection(slice.sectionId) : undefined
        }
        title={onSelectSection ? `Click to edit ${slice.title}` : undefined}
        className={`select-text rounded-xs transition-shadow ${
          onSelectSection
            ? isFocused
              ? 'ring-1 ring-blue-600/50 print:ring-0 cursor-pointer'
              : 'hover:ring-1 hover:ring-zinc-400/50 print:ring-0 cursor-pointer'
            : ''
        }`}
      >
        {renderSectionHeading(slice.title, slice.isContinuation, idx)}

        {slice.sectionId === 'summary' && slice.summaryText && (
          <p className="text-slate-700 leading-relaxed">{slice.summaryText}</p>
        )}

        {slice.sectionId === 'experience' && slice.experienceItems && (
          <div className={itemGapClass}>
            {slice.experienceItems.map((exp) => (
              <div key={exp.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <h3 className="font-bold text-slate-900 text-[13.5px]">
                    {exp.role}
                  </h3>
                  <span className="text-[11.5px] font-mono tabular-nums text-slate-500 shrink-0">
                    {exp.startDate} — {exp.endDate}
                  </span>
                </div>
                <div className="flex justify-between items-baseline gap-2 text-[12px] text-slate-600 mb-1">
                  <span
                    style={{ color: layout.accentColor }}
                    className="font-semibold"
                  >
                    {exp.company}
                  </span>
                  {exp.location && <span>{exp.location}</span>}
                </div>
                {exp.highlights.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700">
                    {exp.highlights.filter(Boolean).map((bullet, bIdx) => (
                      <li key={bIdx} className="pl-0.5 leading-snug">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {slice.sectionId === 'projects' && slice.projectItems && (
          <div className={itemGapClass}>
            {slice.projectItems.map((proj) => (
              <div key={proj.id} className="break-inside-avoid">
                <div className="flex justify-between items-baseline gap-2">
                  <div className="flex items-baseline gap-2 flex-wrap">
                    <h3 className="font-bold text-slate-900 text-[13px]">
                      {proj.name}
                    </h3>
                    {proj.roleOrTech && (
                      <span className="text-[11.5px] text-slate-600">
                        · {proj.roleOrTech}
                      </span>
                    )}
                  </div>
                  <span className="text-[11.5px] font-mono tabular-nums text-slate-500 shrink-0">
                    {proj.date}
                  </span>
                </div>
                {proj.link && (
                  <div
                    style={{ color: layout.accentColor }}
                    className="text-[11px] font-mono mb-1"
                  >
                    {proj.link}
                  </div>
                )}
                {proj.highlights.length > 0 && (
                  <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700">
                    {proj.highlights.filter(Boolean).map((bullet, bIdx) => (
                      <li key={bIdx} className="pl-0.5 leading-snug">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        )}

        {slice.sectionId === 'education' && slice.educationItems && (
          <div className={itemGapClass}>
            {slice.educationItems.map((edu) => (
              <div key={edu.id} className="break-inside-avoid">
                <div
                  className={
                    isSidebar
                      ? 'space-y-0.5'
                      : 'flex justify-between items-baseline gap-2'
                  }
                >
                  <h3 className="font-bold text-slate-900 text-[13px]">
                    {edu.institution}
                  </h3>
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 block shrink-0">
                    {edu.startDate} — {edu.endDate}
                  </span>
                </div>
                <div className="text-[12px] text-slate-700 font-medium">
                  {edu.degree}
                  {edu.field ? ` · ${edu.field}` : ''}
                </div>
                {(edu.gpaOrHonors || edu.location) && (
                  <div className="text-[11.5px] text-slate-500 mt-0.5">
                    {[edu.gpaOrHonors, edu.location].filter(Boolean).join(' · ')}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {slice.sectionId === 'skills' && slice.skillGroups && (
          <div className={isSidebar ? 'space-y-2.5' : 'space-y-1.5'}>
            {slice.skillGroups.map((group) => (
              <div key={group.id} className="break-inside-avoid">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-bold text-slate-900 text-[12px]">
                    {group.category}:
                  </span>
                  {layout.showSkillBars && typeof group.level === 'number' && (
                    <span className="text-[10.5px] font-mono tabular-nums text-slate-500">
                      {group.level * 20}%
                    </span>
                  )}
                </div>
                <div className="text-slate-700 text-[12px] leading-snug mt-0.5">
                  {group.items.filter(Boolean).join(' · ')}
                </div>
                {layout.showSkillBars && typeof group.level === 'number' && (
                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
                    <div
                      style={{
                        width: `${Math.min(100, Math.max(20, group.level * 20))}%`,
                        backgroundColor: layout.accentColor,
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {slice.sectionId === 'certifications' && slice.certificationItems && (
          <div className="space-y-1.5">
            {slice.certificationItems.map((cert) => (
              <div
                key={cert.id}
                className={
                  isSidebar
                    ? 'space-y-0.5'
                    : 'flex justify-between items-baseline gap-2'
                }
              >
                <div className="text-[12px]">
                  <span className="font-semibold text-slate-900">
                    {cert.name}
                  </span>
                  {cert.issuer && (
                    <span className="text-slate-600"> · {cert.issuer}</span>
                  )}
                </div>
                {cert.year && (
                  <span className="text-[11px] font-mono tabular-nums text-slate-500 shrink-0">
                    {cert.year}
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    );
  };

  return (
    <div
      data-testid="a4-preview-stage"
      className="flex flex-col items-center gap-10 print-only-container"
    >
      {pages.map((page) => {
        const isSplit = layout.columns === 'sidebar-split';
        const isBannerHeader = layout.headerStyle === 'banner' && page.includeHeader;
        const paddingMm = layout.pageMarginMm;

        // 210mm x 297mm at 96dpi is 794px x 1123px
        const PAGE_WIDTH_PX = 794;
        const PAGE_HEIGHT_PX = 1123;

        return (
          <div key={page.pageNumber} className="flex flex-col items-center">
            {/* Non-printing Architectural Page Spec Header */}
            <div className="no-print flex items-center justify-between gap-4 w-full mb-2.5 px-1 text-[11px] text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">
              <span>
                Sheet 0{page.pageNumber} / 0{pages.length} · ISO 216 A4 (210 × 297 mm)
              </span>
              <span>Click any section to edit · Vector DOM</span>
            </div>

            {/* Scaled wrapper for screen preview, native 210x297mm in print */}
            <div
              style={{
                width: `${Math.round(PAGE_WIDTH_PX * scale)}px`,
                height: `${Math.round(PAGE_HEIGHT_PX * scale)}px`,
              }}
              className="relative transition-all duration-150 ease-out print:!w-[210mm] print:!h-[297mm]"
            >
              <article
                aria-label={`A4 Resume Page ${page.pageNumber}`}
                data-page-number={page.pageNumber}
                style={{
                  ...getFontFamilyStyle(),
                  width: `${PAGE_WIDTH_PX}px`,
                  height: `${PAGE_HEIGHT_PX}px`,
                  transform: `scale(${scale})`,
                  transformOrigin: 'top left',
                }}
                className="a4-page-sheet bg-white text-slate-900 shadow-[0_14px_40px_-12px_rgba(15,23,42,0.22)] dark:shadow-[0_18px_48px_-12px_rgba(0,0,0,0.65)] ring-1 ring-zinc-900/10 dark:ring-white/15 flex flex-col justify-between overflow-hidden select-text"
              >
                <div className="flex-1 flex flex-col h-full overflow-hidden">
                  {isBannerHeader && renderHeader()}

                  {isSplit ? (
                    <div
                      className={`flex-1 flex ${
                        layout.sidebarPosition === 'right'
                          ? 'flex-row-reverse'
                          : 'flex-row'
                      } h-full overflow-hidden`}
                    >
                      {/* Sidebar Column */}
                      <aside
                        style={{
                          width: `${layout.sidebarWidthPercent}%`,
                          backgroundColor: layout.sidebarBg || '#F8FAFC',
                          padding: `${paddingMm}mm`,
                        }}
                        className={`${spacingClass} border-slate-200 ${
                          layout.sidebarPosition === 'right'
                            ? 'border-l'
                            : 'border-r'
                        } h-full`}
                      >
                        {page.sidebarSlices.map((slice, sIdx) =>
                          renderSlice(slice, sIdx, true)
                        )}
                      </aside>

                      {/* Main Content Column */}
                      <div
                        style={{
                          width: `${100 - layout.sidebarWidthPercent}%`,
                          padding: `${paddingMm}mm`,
                        }}
                        className={`${spacingClass} h-full flex flex-col justify-between`}
                      >
                        <div className={spacingClass}>
                          {!isBannerHeader && page.includeHeader && renderHeader()}
                          {page.mainSlices.map((slice, mIdx) =>
                            renderSlice(slice, mIdx, false)
                          )}
                        </div>

                        {pages.length > 1 && (
                          <footer className="pt-2 border-t border-slate-200 flex justify-between items-center text-[10.5px] font-mono tabular-nums text-slate-400">
                            <span>{personal.fullName}</span>
                            <span>
                              Page {page.pageNumber} / {pages.length}
                            </span>
                          </footer>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{ padding: `${paddingMm}mm` }}
                      className="flex-1 flex flex-col justify-between h-full"
                    >
                      <div className={spacingClass}>
                        {!isBannerHeader && page.includeHeader && renderHeader()}
                        {page.mainSlices.map((slice, mIdx) =>
                          renderSlice(slice, mIdx, false)
                        )}
                      </div>

                      {pages.length > 1 && (
                        <footer className="pt-2 border-t border-slate-200 flex justify-between items-center text-[10.5px] font-mono tabular-nums text-slate-400">
                          <span>{personal.fullName}</span>
                          <span>
                            Page {page.pageNumber} / {pages.length}
                          </span>
                        </footer>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </div>
          </div>
        );
      })}
    </div>
  );
};
