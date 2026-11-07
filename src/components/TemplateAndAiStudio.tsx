import React, { useState } from 'react';
import { Check, Loader2, Sliders, Wand2 } from 'lucide-react';
import {
  ColumnsMode,
  DensityLevel,
  FontPairingId,
  HeaderStyle,
  ResumeTemplate,
  SectionDividerStyle,
  TemplateLayoutConfig,
} from '../types/resume';

interface TemplateAndAiStudioProps {
  templates: ResumeTemplate[];
  activeTemplateId: string;
  customLayout: TemplateLayoutConfig;
  onSelectTemplate: (template: ResumeTemplate) => void;
  onUpdateLayout: (patch: Partial<TemplateLayoutConfig>) => void;
  onAddAiTemplate: (newTemplate: ResumeTemplate) => void;
  mode: 'templates' | 'customize';
}

const PRESET_PROMPTS = [
  'Minimalist Nordic Monospace with right sidebar and warm terracotta accents',
  'Executive Wall Street Finance with centered literary serif and deep navy rules',
  'Bauhaus Architectural Grid with bold banner header and forest green ink',
];

const ACCENT_SWATCHES = [
  { name: 'Zurich Crimson', hex: '#991B1B' },
  { name: 'Oxford Navy', hex: '#1E3A8A' },
  { name: 'Nordic Pine', hex: '#065F46' },
  { name: 'Sienna Terracotta', hex: '#9A3412' },
  { name: 'Carbon Ink', hex: '#0F172A' },
  { name: 'Cobalt Blue', hex: '#1D4ED8' },
];

const SIDEBAR_BG_SWATCHES = [
  { name: 'Cool Alabaster', hex: '#F8FAFC' },
  { name: 'Studio Slate', hex: '#F1F5F9' },
  { name: 'Warm Parchment', hex: '#FAF8F5' },
  { name: 'Soft Sage', hex: '#ECFDF5' },
  { name: 'Warm Sand', hex: '#FFF7ED' },
];

export const TemplateAndAiStudio: React.FC<TemplateAndAiStudioProps> = ({
  templates,
  activeTemplateId,
  customLayout,
  onSelectTemplate,
  onUpdateLayout,
  onAddAiTemplate,
  mode,
}) => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiNotice, setAiNotice] = useState<string | null>(null);

  const handleGenerateAiTemplate = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = aiPrompt.trim();
    if (!trimmed) {
      setAiError('Enter a style, industry, or layout description to generate a template.');
      return;
    }

    setIsGenerating(true);
    setAiError(null);
    setAiNotice(null);

    try {
      const response = await fetch('/api/templates/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: trimmed }),
      });

      const data = await response.json();
      if (!response.ok || !data.template) {
        throw new Error(data.error || 'Failed to generate template');
      }

      const newTemplate: ResumeTemplate = {
        id: `ai-template-${Date.now()}`,
        name: data.template.name || 'Custom AI Studio Layout',
        description:
          data.template.description || `Generated from "${trimmed}"`,
        category: data.template.category || 'Custom AI',
        isAiGenerated: true,
        layout: data.template.layout,
      };

      onAddAiTemplate(newTemplate);
      setAiPrompt('');
      setAiNotice(`Created and applied "${newTemplate.name}".`);
    } catch (err: unknown) {
      setAiError(
        err instanceof Error ? err.message : 'Unable to generate AI template.'
      );
    } finally {
      setIsGenerating(false);
    }
  };

  /**
   * Renders a miniature proportional A4 schematic diagram of the template's layout
   */
  const renderMiniSchematic = (layout: TemplateLayoutConfig) => {
    const isSplit = layout.columns === 'sidebar-split';
    const isBanner = layout.headerStyle === 'banner';
    const isCentered = layout.headerStyle === 'centered';

    return (
      <div
        aria-hidden="true"
        className="w-14 h-20 rounded-xs bg-white border border-zinc-300 dark:border-zinc-700 shadow-2xs overflow-hidden flex flex-col shrink-0 select-none"
      >
        {/* Schematic Header */}
        <div
          style={{
            backgroundColor: isBanner ? layout.headerBg : '#FFFFFF',
            borderBottomColor: layout.accentColor,
          }}
          className={`px-1.5 py-1 border-b ${
            isCentered ? ' flex flex-col items-center' : ''
          }`}
        >
          <div
            style={{
              backgroundColor: isBanner ? '#FFFFFF' : '#0F172A',
            }}
            className="h-1 w-7 rounded-full"
          />
          <div
            style={{
              backgroundColor: isBanner ? 'rgba(255,255,255,0.6)' : layout.accentColor,
            }}
            className="h-0.5 w-5 rounded-full mt-0.5"
          />
        </div>

        {/* Schematic Body */}
        {isSplit ? (
          <div
            className={`flex-1 flex ${
              layout.sidebarPosition === 'right' ? 'flex-row-reverse' : 'flex-row'
            }`}
          >
            <div
              style={{ backgroundColor: layout.sidebarBg || '#F1F5F9' }}
              className="w-5 p-1 space-y-1 border-r border-zinc-200"
            >
              <div
                style={{ backgroundColor: layout.accentColor }}
                className="h-0.5 w-3 rounded-full"
              />
              <div className="h-0.5 w-full bg-zinc-300 rounded-full" />
              <div className="h-0.5 w-2.5 bg-zinc-300 rounded-full" />
              <div
                style={{ backgroundColor: layout.accentColor }}
                className="h-0.5 w-3 rounded-full mt-1"
              />
              <div className="h-0.5 w-full bg-zinc-300 rounded-full" />
            </div>
            <div className="flex-1 p-1.5 space-y-1">
              <div
                style={{ backgroundColor: layout.accentColor }}
                className="h-0.5 w-5 rounded-full"
              />
              <div className="h-0.5 w-full bg-zinc-200 rounded-full" />
              <div className="h-0.5 w-4/5 bg-zinc-200 rounded-full" />
              <div
                style={{ backgroundColor: layout.accentColor }}
                className="h-0.5 w-5 rounded-full mt-1"
              />
              <div className="h-0.5 w-full bg-zinc-200 rounded-full" />
              <div className="h-0.5 w-3/4 bg-zinc-200 rounded-full" />
            </div>
          </div>
        ) : (
          <div className="flex-1 p-1.5 space-y-1.5">
            <div
              style={{ backgroundColor: layout.accentColor }}
              className="h-0.5 w-6 rounded-full"
            />
            <div className="space-y-0.5">
              <div className="h-0.5 w-full bg-zinc-200 rounded-full" />
              <div className="h-0.5 w-5/6 bg-zinc-200 rounded-full" />
            </div>
            <div
              style={{ backgroundColor: layout.accentColor }}
              className="h-0.5 w-6 rounded-full"
            />
            <div className="space-y-0.5">
              <div className="h-0.5 w-full bg-zinc-200 rounded-full" />
              <div className="h-0.5 w-4/5 bg-zinc-200 rounded-full" />
              <div className="h-0.5 w-3/4 bg-zinc-200 rounded-full" />
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6 pb-12">
      {mode === 'templates' && (
        <>
          {/* AI Template Architect Panel */}
          <section className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 p-5 space-y-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                  <Wand2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  AI Template Architect
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  Describe your target industry, typography, column structure, or color palette and let AI synthesize a custom A4 template
                </p>
              </div>
            </div>

            <form onSubmit={handleGenerateAiTemplate} className="space-y-3">
              <div>
                <label
                  htmlFor="ai-template-prompt"
                  className="block text-[11px] font-semibold text-zinc-600 dark:text-zinc-400 mb-1"
                >
                  Template Design Prompt
                </label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    id="ai-template-prompt"
                    type="text"
                    value={aiPrompt}
                    onChange={(e) => {
                      setAiPrompt(e.target.value);
                      if (aiError) setAiError(null);
                    }}
                    placeholder="e.g. Minimalist Nordic monospace with right sidebar and terracotta ink..."
                    className="flex-1 px-3.5 py-2 text-sm bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-300"
                  />
                  <button
                    type="submit"
                    disabled={isGenerating}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white disabled:opacity-60 rounded-md transition-colors whitespace-nowrap shrink-0"
                  >
                    {isGenerating ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3.5 h-3.5" />
                        Generate AI Template
                      </>
                    )}
                  </button>
                </div>
              </div>

              {aiError && (
                <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                  {aiError}
                </p>
              )}

              {aiNotice && (
                <p role="status" className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  {aiNotice}
                </p>
              )}

              <div className="pt-1">
                <span className="block text-[11px] text-zinc-500 dark:text-zinc-400 mb-1.5">
                  Quick architectural directions:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_PROMPTS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setAiPrompt(preset);
                        setAiError(null);
                      }}
                      className="text-left text-xs px-2.5 py-1 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          </section>

          {/* Template Gallery (Single-Elevation Divided List with Mini Wireframes) */}
          <section className="space-y-3">
            <div className="flex items-baseline justify-between px-0.5">
              <div>
                <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                  Select A4 Architecture ({templates.length} Available)
                </h2>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Each template reconfigures typography, column hierarchy, masthead, and section dividers
                </p>
              </div>
            </div>

            <div className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 divide-y divide-zinc-200 dark:divide-zinc-800 overflow-hidden">
              {templates.map((tpl) => {
                const isSelected = tpl.id === activeTemplateId;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    aria-label={`Select template ${tpl.name}`}
                    onClick={() => onSelectTemplate(tpl)}
                    className={`w-full text-left p-4 transition-colors flex items-start justify-between gap-4 ${
                      isSelected
                        ? 'bg-zinc-50 dark:bg-zinc-800/50'
                        : 'hover:bg-zinc-50/60 dark:hover:bg-zinc-800/25'
                    }`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      {renderMiniSchematic(tpl.layout)}

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400">
                          <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                            {tpl.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {tpl.layout.columns === 'sidebar-split'
                              ? `Two-Column (${tpl.layout.sidebarPosition} sidebar)`
                              : 'Single-Column Grid'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[11px]">
                            {tpl.layout.fontPairing}
                          </span>
                          {tpl.isAiGenerated && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-blue-600 dark:text-blue-400 font-semibold">
                                AI Synthesized
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                          {tpl.name}
                        </h3>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {tpl.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          isSelected
                            ? 'bg-zinc-900 border-zinc-900 text-white dark:bg-white dark:border-white dark:text-zinc-900'
                            : 'border-zinc-300 dark:border-zinc-700'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </span>
                      <div className="flex items-center gap-1">
                        <span
                          style={{ backgroundColor: tpl.layout.accentColor }}
                          className="w-3 h-3 rounded-xs border border-black/10"
                          title={`Accent: ${tpl.layout.accentColor}`}
                        />
                        <span
                          style={{ backgroundColor: tpl.layout.headerBg }}
                          className="w-3 h-3 rounded-xs border border-black/10"
                          title={`Header: ${tpl.layout.headerBg}`}
                        />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </>
      )}

      {/* Fine-Grained Layout Customizer (Single-Elevation Hairline Grid) */}
      <section className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 divide-y divide-zinc-200 dark:divide-zinc-800">
        <div className="p-5">
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
            Customize A4 Layout & Typography
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Override any structural or typographic parameter on the active template
          </p>
        </div>

        {/* Column Architecture */}
        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Column Structure
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['single', 'sidebar-split'] as ColumnsMode[]).map((colMode) => (
                <button
                  key={colMode}
                  type="button"
                  onClick={() => onUpdateLayout({ columns: colMode })}
                  className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                    customLayout.columns === colMode
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                      : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {colMode === 'single'
                    ? 'Single Column Editorial'
                    : 'Asymmetric Split Sidebar'}
                </button>
              ))}
            </div>
          </div>

          {customLayout.columns === 'sidebar-split' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-zinc-100 dark:border-zinc-800">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Sidebar Position
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['left', 'right'] as const).map((pos) => (
                    <button
                      key={pos}
                      type="button"
                      onClick={() => onUpdateLayout({ sidebarPosition: pos })}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md border capitalize ${
                        customLayout.sidebarPosition === pos
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                          : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {pos} Sidebar
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label
                  htmlFor="sidebar-width-range"
                  className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5 font-mono tabular-nums"
                >
                  Sidebar Width: {customLayout.sidebarWidthPercent}%
                </label>
                <input
                  id="sidebar-width-range"
                  type="range"
                  min={26}
                  max={38}
                  value={customLayout.sidebarWidthPercent}
                  onChange={(e) =>
                    onUpdateLayout({ sidebarWidthPercent: Number(e.target.value) })
                  }
                  className="w-full accent-zinc-900 dark:accent-white"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Sidebar Paper Tint
                </label>
                <div className="flex flex-wrap gap-2">
                  {SIDEBAR_BG_SWATCHES.map((swatch) => (
                    <button
                      key={swatch.hex}
                      type="button"
                      onClick={() => onUpdateLayout({ sidebarBg: swatch.hex })}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs border ${
                        customLayout.sidebarBg === swatch.hex
                          ? 'border-zinc-900 dark:border-white font-semibold'
                          : 'border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      <span
                        style={{ backgroundColor: swatch.hex }}
                        className="w-3 h-3 rounded-full border border-zinc-300"
                      />
                      {swatch.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Typography Pairing & Masthead */}
        <div className="p-5 space-y-4">
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Typography Pairing
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(
                [
                  { id: 'swiss-sans', label: 'Swiss Sans (Jakarta + Public)' },
                  { id: 'editorial-serif', label: 'Editorial Serif (Fraunces + Lora)' },
                  { id: 'technical-mono', label: 'Technical Mono (JetBrains Mono)' },
                  { id: 'geometric-modern', label: 'Geometric (Bricolage Grotesque)' },
                ] as { id: FontPairingId; label: string }[]
              ).map((font) => (
                <button
                  key={font.id}
                  type="button"
                  onClick={() => onUpdateLayout({ fontPairing: font.id })}
                  className={`px-3 py-2 text-xs font-medium rounded-md border text-left transition-colors ${
                    customLayout.fontPairing === font.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                      : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {font.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Masthead Architecture
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(
                [
                  { id: 'split', label: 'Split Grid' },
                  { id: 'centered', label: 'Centered' },
                  { id: 'banner', label: 'Dark Banner' },
                  { id: 'left-aligned', label: 'Left Classic' },
                ] as { id: HeaderStyle; label: string }[]
              ).map((hStyle) => (
                <button
                  key={hStyle.id}
                  type="button"
                  onClick={() =>
                    onUpdateLayout({
                      headerStyle: hStyle.id,
                      headerBg: hStyle.id === 'banner' ? '#0F172A' : '#FFFFFF',
                      headerText: hStyle.id === 'banner' ? '#F8FAFC' : '#0F172A',
                    })
                  }
                  className={`px-3 py-2 text-xs font-medium rounded-md border transition-colors ${
                    customLayout.headerStyle === hStyle.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                      : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {hStyle.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Section Divider Rule
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {(
                [
                  { id: 'thick-rule', label: 'Thick Rule' },
                  { id: 'double-line', label: 'Double Line' },
                  { id: 'bracket', label: 'Mono Bracket' },
                  { id: 'hairline', label: 'Hairline' },
                  { id: 'minimal', label: 'Minimal' },
                ] as { id: SectionDividerStyle; label: string }[]
              ).map((div) => (
                <button
                  key={div.id}
                  type="button"
                  onClick={() => onUpdateLayout({ sectionDivider: div.id })}
                  className={`px-2.5 py-2 text-xs font-medium rounded-md border transition-colors ${
                    customLayout.sectionDivider === div.id
                      ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                      : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                  }`}
                >
                  {div.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Density, Page Margins & Accent Ink */}
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Vertical Rhythm & Density
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['compact', 'comfortable', 'spacious'] as DensityLevel[]).map(
                  (d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => onUpdateLayout({ density: d })}
                      className={`px-2.5 py-1.5 text-xs font-medium rounded-md border capitalize transition-colors ${
                        customLayout.density === d
                          ? 'bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 border-zinc-900 dark:border-white'
                          : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800'
                      }`}
                    >
                      {d}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="page-margin-slider"
                className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 font-mono tabular-nums"
              >
                A4 Page Margin: {customLayout.pageMarginMm} mm
              </label>
              <input
                id="page-margin-slider"
                type="range"
                min={12}
                max={20}
                value={customLayout.pageMarginMm}
                onChange={(e) =>
                  onUpdateLayout({ pageMarginMm: Number(e.target.value) })
                }
                className="w-full accent-zinc-900 dark:accent-white mt-1"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
              Editorial Accent Ink
            </label>
            <div className="flex items-center gap-2">
              <label
                htmlFor="custom-accent-picker"
                className="text-xs text-zinc-500 dark:text-zinc-400"
              >
                Custom Hex:
              </label>
              <input
                id="custom-accent-picker"
                type="color"
                value={customLayout.accentColor}
                onChange={(e) => onUpdateLayout({ accentColor: e.target.value })}
                className="w-6 h-6 rounded border border-zinc-300 cursor-pointer"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {ACCENT_SWATCHES.map((swatch) => (
              <button
                key={swatch.hex}
                type="button"
                onClick={() => onUpdateLayout({ accentColor: swatch.hex })}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs border transition-colors ${
                  customLayout.accentColor.toLowerCase() ===
                  swatch.hex.toLowerCase()
                    ? 'border-zinc-900 dark:border-white bg-zinc-100 dark:bg-zinc-800 font-semibold text-zinc-900 dark:text-white'
                    : 'border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300'
                }`}
              >
                <span
                  style={{ backgroundColor: swatch.hex }}
                  className="w-3 h-3 rounded-full"
                />
                {swatch.name}
              </button>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Display Skill Proficiency Meters
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={customLayout.showSkillBars}
              onClick={() =>
                onUpdateLayout({ showSkillBars: !customLayout.showSkillBars })
              }
              className={`px-3 py-1 text-xs font-semibold rounded-md border transition-colors ${
                customLayout.showSkillBars
                  ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white dark:text-zinc-900 dark:border-white'
                  : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {customLayout.showSkillBars ? 'Shown' : 'Hidden'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
