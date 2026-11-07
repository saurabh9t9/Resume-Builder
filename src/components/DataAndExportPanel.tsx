import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  FileJson,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import {
  ResumeData,
  ResumeTemplate,
  TemplateLayoutConfig,
} from '../types/resume';
import {
  INITIAL_RESUME_DATA,
  TWO_PAGE_EXTENDED_RESUME_DATA,
  parseAndValidateResumeBundle,
  serializeResumeBundle,
} from '../utils/resumeLogic';

interface DataAndExportPanelProps {
  resumeData: ResumeData;
  activeTemplateId: string;
  customLayout: TemplateLayoutConfig;
  customTemplates: ResumeTemplate[];
  pageCount: number;
  onRestoreBundle: (restored: {
    resumeData: ResumeData;
    activeTemplateId?: string;
    customLayout?: TemplateLayoutConfig;
    customTemplates?: ResumeTemplate[];
  }) => void;
  onTriggerPrint: () => void;
}

export const DataAndExportPanel: React.FC<DataAndExportPanelProps> = ({
  resumeData,
  activeTemplateId,
  customLayout,
  customTemplates,
  pageCount,
  onRestoreBundle,
  onTriggerPrint,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [jsonInputText, setJsonInputText] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleDownloadJsonFile = () => {
    setErrorMessage(null);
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
    setStatusMessage(`Saved "${slug}-foliopress.json" to your device.`);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMessage(null);
    setStatusMessage(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = String(event.target?.result || '');
        const restored = parseAndValidateResumeBundle(text);
        onRestoreBundle(restored);
        setStatusMessage(
          `Restored resume for "${restored.resumeData.personal.fullName}" from ${file.name}.`
        );
      } catch (err: unknown) {
        setErrorMessage(
          err instanceof Error ? err.message : 'Could not parse resume JSON file.'
        );
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePasteRestore = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);
    if (!jsonInputText.trim()) {
      setErrorMessage('Paste a saved JSON snapshot before clicking Restore.');
      return;
    }
    try {
      const restored = parseAndValidateResumeBundle(jsonInputText);
      onRestoreBundle(restored);
      setJsonInputText('');
      setStatusMessage(
        `Restored resume for "${restored.resumeData.personal.fullName}" from JSON snapshot.`
      );
    } catch (err: unknown) {
      setErrorMessage(
        err instanceof Error ? err.message : 'Invalid JSON snapshot.'
      );
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Vector PDF Export Section (Single-Elevation Hairline Container) */}
      <section className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 divide-y divide-zinc-200 dark:divide-zinc-800">
        <div className="p-5 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Selectable Vector A4 PDF Export
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Generates a true vector PDF with 100% selectable, copyable, ATS-readable text and exact A4 page breaks
            </p>
          </div>
          <button
            type="button"
            onClick={onTriggerPrint}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-3.5 h-3.5" />
            Print / Save as PDF
          </button>
        </div>

        <div className="px-5 py-3.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-600 dark:text-zinc-400 font-mono tabular-nums">
          <span>
            Output: <strong className="text-zinc-900 dark:text-white">{pageCount} {pageCount === 1 ? 'A4 Sheet' : 'A4 Sheets'} (210 × 297 mm)</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Text Layer: <strong className="text-zinc-900 dark:text-white">100% Selectable DOM</strong>
          </span>
          <span aria-hidden="true">·</span>
          <span>
            Storage: <strong className="text-emerald-700 dark:text-emerald-400">Local-First On-Device</strong>
          </span>
        </div>
      </section>

      {/* Local File Save & Restore */}
      <section className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 divide-y divide-zinc-200 dark:divide-zinc-800">
        <div className="p-5 space-y-4">
          <div>
            <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
              Local File Backup (.json)
            </h2>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Save your entire resume, section order, and custom templates to a portable file on your device and load it back anytime
            </p>
          </div>

          {statusMessage && (
            <div
              role="status"
              className="p-3 rounded-md bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60 text-xs text-emerald-800 dark:text-emerald-300 flex items-center gap-2"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{statusMessage}</span>
            </div>
          )}

          {errorMessage && (
            <div
              role="alert"
              className="p-3 rounded-md bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-xs text-red-700 dark:text-red-300"
            >
              {errorMessage}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleDownloadJsonFile}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              Save Data as File (.json)
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileUpload}
              className="hidden"
              aria-label="Upload saved resume JSON file"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-zinc-700 dark:text-zinc-200 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              <Upload className="w-3.5 h-3.5" />
              Load Saved File (.json)
            </button>
          </div>
        </div>

        {/* Direct JSON Snapshot Paste/Inspect */}
        <form onSubmit={handlePasteRestore} className="p-5 space-y-2.5">
          <div className="flex items-center justify-between">
            <label
              htmlFor="json-snapshot-textarea"
              className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 flex items-center gap-1.5"
            >
              <FileJson className="w-3.5 h-3.5 text-zinc-600 dark:text-zinc-400" />
              Direct JSON Snapshot Inspector / Importer
            </label>
            <button
              type="button"
              onClick={() => {
                setJsonInputText(
                  serializeResumeBundle(
                    resumeData,
                    activeTemplateId,
                    customLayout,
                    customTemplates
                  )
                );
                setStatusMessage('Loaded current resume state into JSON editor.');
              }}
              className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
            >
              Copy Current State into Box
            </button>
          </div>
          <textarea
            id="json-snapshot-textarea"
            rows={5}
            value={jsonInputText}
            onChange={(e) => setJsonInputText(e.target.value)}
            placeholder='Paste a saved FolioPress .json file content here and click "Restore from JSON"...'
            className="w-full px-3 py-2 text-xs font-mono bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-md text-zinc-900 dark:text-zinc-100 focus:outline-none focus:border-zinc-900 dark:focus:border-zinc-300"
          />
          <div className="flex justify-end">
            <button
              type="submit"
              className="px-3.5 py-1.5 text-xs font-semibold text-white bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 rounded-md transition-colors whitespace-nowrap shrink-0"
            >
              Restore from JSON
            </button>
          </div>
        </form>
      </section>

      {/* Sample Profiles for 1-Page & 2-Page Testing */}
      <section className="border border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-900/90 p-5 space-y-3">
        <div>
          <h2 className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
            Reference Datasets
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Switch between a standard 1-page resume and an extended 2-page dossier to inspect automatic A4 page breaking
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              onRestoreBundle({ resumeData: INITIAL_RESUME_DATA });
              setStatusMessage('Loaded Standard 1-Page Sample Resume.');
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load Standard 1-Page Sample
          </button>
          <button
            type="button"
            onClick={() => {
              onRestoreBundle({ resumeData: TWO_PAGE_EXTENDED_RESUME_DATA });
              setStatusMessage(
                'Loaded Extended 2-Page Sample Resume (splits cleanly across 2 A4 sheets).'
              );
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Load Extended 2-Page Dossier
          </button>
        </div>
      </section>
    </div>
  );
};
