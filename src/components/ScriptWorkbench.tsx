import { useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FilePlus2,
  Link2,
  Printer,
  Search,
  Trash2,
  Upload,
} from 'lucide-react';
import { getCanonicalUrl, type SupportedLang } from '../constants/seo';
import type { SampleScriptPreset, TranslationDict } from '../i18n/types';
import type { PrompterSettings, ScriptItem } from '../types/teleprompter';
import {
  countWords,
  estimateDurationSeconds,
  formatTimeMMSS,
} from '../utils/teleprompterMath';

interface ScriptWorkbenchProps {
  lang: SupportedLang;
  scripts: ScriptItem[];
  activeScript: ScriptItem;
  settings: PrompterSettings;
  onSelectScript: (id: string) => void;
  onUpdateActiveScript: (patch: Partial<Pick<ScriptItem, 'title' | 'body' | 'notes'>>) => void;
  onCreateScript: () => void;
  onDuplicateScript: (id: string) => void;
  onDeleteScript: (id: string) => void;
  onLoadSample: (sample: SampleScriptPreset) => void;
  onExportJson: () => void;
  onImportJsonFile: (rawJson: string) => boolean;
  t: TranslationDict;
}

export function ScriptWorkbench({
  lang,
  scripts,
  activeScript,
  settings,
  onSelectScript,
  onUpdateActiveScript,
  onCreateScript,
  onDuplicateScript,
  onDeleteScript,
  onLoadSample,
  onExportJson,
  onImportJsonFile,
  t,
}: ScriptWorkbenchProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [importStatus, setImportStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredScripts = scripts.filter((item) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.body.toLowerCase().includes(q) ||
      item.notes.toLowerCase().includes(q)
    );
  });

  const handleCopyCanonicalLink = async () => {
    const url = getCanonicalUrl(lang);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      // Fallback copy via temporary input if clipboard API is restricted
      const input = document.createElement('input');
      input.value = url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2200);
    }
  };

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportJsonFile(text);
      setImportStatus(ok ? 'success' : 'error');
    } catch {
      setImportStatus('error');
    } finally {
      event.target.value = '';
      window.setTimeout(() => setImportStatus('idle'), 3500);
    }
  };

  return (
    <section
      aria-label={t.workbench.editorHeading}
      className="print:hidden grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
    >
      {/* Left Column: Script Editor & Sample Presets */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.workbench.editorHeading}
          </h2>
          <span className="text-xs font-medium text-emerald-700">
            {t.workbench.savedLocally}
          </span>
        </div>

        {/* Sample Scripts Bar */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-600 me-1">
            {t.workbench.samplesLabel}:
          </span>
          {t.workbench.samples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => onLoadSample(sample)}
              className="h-8 px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-medium text-slate-700 transition-colors cursor-pointer whitespace-nowrap"
            >
              {sample.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => onUpdateActiveScript({ body: '' })}
            className="h-8 px-3 rounded-lg border border-slate-200 hover:border-red-200 hover:bg-red-50 hover:text-red-700 text-xs font-medium text-slate-600 transition-colors cursor-pointer whitespace-nowrap"
          >
            {t.workbench.clearScript}
          </button>
        </div>

        {/* Script Title */}
        <div className="space-y-1.5">
          <label
            htmlFor="script-title-input"
            className="block text-xs font-semibold text-slate-700"
          >
            {t.workbench.scriptTitleLabel}
          </label>
          <input
            id="script-title-input"
            type="text"
            value={activeScript.title}
            onChange={(e) => onUpdateActiveScript({ title: e.target.value })}
            placeholder={t.workbench.scriptTitlePlaceholder}
            className="w-full h-10 px-3.5 text-sm text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
          />
        </div>

        {/* Script Body */}
        <div className="space-y-1.5">
          <label
            htmlFor="script-body-textarea"
            className="block text-xs font-semibold text-slate-700"
          >
            {t.workbench.scriptBodyLabel}
          </label>
          <textarea
            id="script-body-textarea"
            rows={10}
            value={activeScript.body}
            onChange={(e) => onUpdateActiveScript({ body: e.target.value })}
            placeholder={t.workbench.scriptBodyPlaceholder}
            className="w-full p-3.5 text-sm leading-relaxed text-slate-900 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15 resize-y"
          />
        </div>

        {/* Local Production Notes */}
        <div className="space-y-1.5">
          <label
            htmlFor="script-notes-textarea"
            className="block text-xs font-semibold text-slate-700"
          >
            {t.workbench.notesLabel}
          </label>
          <textarea
            id="script-notes-textarea"
            rows={2}
            value={activeScript.notes}
            onChange={(e) => onUpdateActiveScript({ notes: e.target.value })}
            placeholder={t.workbench.notesPlaceholder}
            className="w-full p-3 text-xs sm:text-sm text-slate-700 bg-slate-50/70 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15 resize-y"
          />
        </div>
      </div>

      {/* Right Column: Local Script Library + JSON Backup + Print */}
      <div
        id="library"
        className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            {t.workbench.libraryHeading}
          </h2>
          <button
            type="button"
            onClick={onCreateScript}
            className="h-9 px-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <FilePlus2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.workbench.newScript}</span>
          </button>
        </div>

        {/* Filter Input */}
        <div className="relative">
          <Search
            className="w-4 h-4 text-slate-400 pointer-events-none absolute start-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.workbench.searchPlaceholder}
            className="w-full h-9 ps-9 pe-3 text-xs sm:text-sm text-slate-900 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:bg-white focus:border-blue-600"
          />
        </div>

        {/* Script List */}
        <div className="max-h-[290px] overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-lg">
          {filteredScripts.length === 0 ? (
            <p className="p-4 text-xs text-slate-500 text-center">
              {t.workbench.emptyLibrary}
            </p>
          ) : (
            filteredScripts.map((item) => {
              const isSelected = item.id === activeScript.id;
              const words = countWords(item.body);
              const duration = formatTimeMMSS(estimateDurationSeconds(words, settings.wpm));

              return (
                <div
                  key={item.id}
                  className={`p-3 flex items-start justify-between gap-3 transition-colors ${
                    isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => onSelectScript(item.id)}
                    className="flex-1 text-start min-w-0 cursor-pointer"
                  >
                    <p
                      className={`text-sm font-semibold truncate ${
                        isSelected ? 'text-blue-800' : 'text-slate-900'
                      }`}
                    >
                      {item.title.trim() || t.workbench.untitled}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                      {words} {t.metrics.words} · {duration}
                    </p>
                  </button>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => onDuplicateScript(item.id)}
                      title={t.workbench.duplicateScript}
                      aria-label={t.workbench.duplicateScript}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-slate-900 hover:bg-slate-200/70 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={scripts.length <= 1}
                      onClick={() => onDeleteScript(item.id)}
                      title={t.workbench.deleteScript}
                      aria-label={t.workbench.deleteScript}
                      className="h-8 w-8 inline-flex items-center justify-center rounded-md text-slate-500 hover:text-red-600 hover:bg-red-50 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* JSON Export / Import, Copy Link & Print Actions */}
        <div className="pt-2 border-t border-slate-100 grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={onExportJson}
            className="h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.workbench.exportJson}</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.workbench.importJson}</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={handleCopyCanonicalLink}
            className="h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
            ) : (
              <Link2 className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{copiedLink ? t.workbench.copiedLink : t.workbench.copyLink}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="h-9 px-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.workbench.printScript}</span>
          </button>
        </div>

        {importStatus !== 'idle' ? (
          <p
            role="status"
            className={`text-xs font-medium px-3 py-2 rounded-lg border ${
              importStatus === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : 'bg-red-50 border-red-200 text-red-700'
            }`}
          >
            {importStatus === 'success' ? t.workbench.importSuccess : t.workbench.importError}
          </p>
        ) : null}
      </div>
    </section>
  );
}
