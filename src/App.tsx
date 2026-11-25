import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdSlot } from './components/AdSlot';
import { EditorialSeoSection } from './components/EditorialSeoSection';
import { Footer } from './components/Footer';
import { GearAffiliateSection } from './components/GearAffiliateSection';
import { Header } from './components/Header';
import { PrintView } from './components/PrintView';
import { ScriptWorkbench } from './components/ScriptWorkbench';
import { TeleprompterStage } from './components/TeleprompterStage';
import type { SupportedLang } from './constants/seo';
import { detectInitialLanguage, getDictionary } from './i18n';
import type { SampleScriptPreset } from './i18n/types';
import type {
  PrompterSettings,
  ScriptItem,
  TelepromptBackupPayload,
} from './types/teleprompter';
import { syncSeoHead } from './utils/seoManager';
import {
  DEFAULT_SETTINGS,
  generateScriptId,
  parseBackupJson,
} from './utils/teleprompterMath';

const STORAGE_KEY = 'telepromptcue_state_v1';

interface PersistedWorkspace {
  activeScriptId: string;
  settings: PrompterSettings;
  scripts: ScriptItem[];
}

function loadInitialWorkspace(initialLang: SupportedLang): PersistedWorkspace {
  const dict = getDictionary(initialLang);
  const defaultSample = dict.workbench.samples[0];
  const fallbackScript: ScriptItem = {
    id: generateScriptId(),
    title: defaultSample.title,
    body: defaultSample.body,
    notes: defaultSample.notes,
    updatedAt: new Date().toISOString(),
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = parseBackupJson(raw);
      if (parsed) {
        return {
          activeScriptId: parsed.activeScriptId,
          settings: parsed.settings,
          scripts: parsed.scripts,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    activeScriptId: fallbackScript.id,
    settings: DEFAULT_SETTINGS,
    scripts: [fallbackScript],
  };
}

export default function App() {
  const [lang, setLang] = useState<SupportedLang>(() => detectInitialLanguage());
  const [workspace, setWorkspace] = useState<PersistedWorkspace>(() =>
    loadInitialWorkspace(detectInitialLanguage()),
  );
  const [isCleanView, setIsCleanView] = useState(false);

  const t = useMemo(() => getDictionary(lang), [lang]);

  // Sync SEO head tags, HTML lang/dir, canonical, hreflang, and JSON-LD whenever language changes
  useEffect(() => {
    syncSeoHead(lang, t);
    try {
      localStorage.setItem('telepromptcue_lang', lang);
    } catch {
      // Ignore
    }
  }, [lang, t]);

  // Persist workspace scripts and settings in localStorage
  useEffect(() => {
    try {
      const payload: TelepromptBackupPayload = {
        app: 'TelepromptCue',
        version: 1,
        exportedAt: new Date().toISOString(),
        activeScriptId: workspace.activeScriptId,
        settings: workspace.settings,
        scripts: workspace.scripts,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [workspace]);

  // Lock body scroll during distraction-free Clean View
  useEffect(() => {
    if (!isCleanView) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isCleanView]);

  const handleChangeLang = useCallback((nextLang: SupportedLang) => {
    setLang(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    }
  }, []);

  const activeScript = useMemo(() => {
    return (
      workspace.scripts.find((s) => s.id === workspace.activeScriptId) ??
      workspace.scripts[0]
    );
  }, [workspace.scripts, workspace.activeScriptId]);

  const handleUpdateSettings = useCallback((patch: Partial<PrompterSettings>) => {
    setWorkspace((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        ...patch,
      },
    }));
  }, []);

  const handleUpdateActiveScript = useCallback(
    (patch: Partial<Pick<ScriptItem, 'title' | 'body' | 'notes'>>) => {
      setWorkspace((prev) => ({
        ...prev,
        scripts: prev.scripts.map((item) =>
          item.id === prev.activeScriptId
            ? {
                ...item,
                ...patch,
                updatedAt: new Date().toISOString(),
              }
            : item,
        ),
      }));
    },
    [],
  );

  const handleSelectScript = useCallback((id: string) => {
    setWorkspace((prev) => ({
      ...prev,
      activeScriptId: id,
    }));
  }, []);

  const handleCreateScript = useCallback(() => {
    const newItem: ScriptItem = {
      id: generateScriptId(),
      title: `${t.workbench.untitled} ${workspace.scripts.length + 1}`,
      body: '',
      notes: '',
      updatedAt: new Date().toISOString(),
    };
    setWorkspace((prev) => ({
      ...prev,
      activeScriptId: newItem.id,
      scripts: [newItem, ...prev.scripts],
    }));
  }, [t.workbench.untitled, workspace.scripts.length]);

  const handleDuplicateScript = useCallback((id: string) => {
    setWorkspace((prev) => {
      const source = prev.scripts.find((s) => s.id === id);
      if (!source) return prev;
      const copy: ScriptItem = {
        ...source,
        id: generateScriptId(),
        title: `${source.title || t.workbench.untitled} (Copy)`,
        updatedAt: new Date().toISOString(),
      };
      return {
        ...prev,
        activeScriptId: copy.id,
        scripts: [copy, ...prev.scripts],
      };
    });
  }, [t.workbench.untitled]);

  const handleDeleteScript = useCallback((id: string) => {
    setWorkspace((prev) => {
      if (prev.scripts.length <= 1) return prev;
      const nextScripts = prev.scripts.filter((s) => s.id !== id);
      const nextActive =
        prev.activeScriptId === id ? nextScripts[0].id : prev.activeScriptId;
      return {
        ...prev,
        activeScriptId: nextActive,
        scripts: nextScripts,
      };
    });
  }, []);

  const handleLoadSample = useCallback((sample: SampleScriptPreset) => {
    setWorkspace((prev) => ({
      ...prev,
      scripts: prev.scripts.map((item) =>
        item.id === prev.activeScriptId
          ? {
              ...item,
              title: sample.title,
              body: sample.body,
              notes: sample.notes,
              updatedAt: new Date().toISOString(),
            }
          : item,
      ),
    }));
  }, []);

  const handleExportJson = useCallback(() => {
    const payload: TelepromptBackupPayload = {
      app: 'TelepromptCue',
      version: 1,
      exportedAt: new Date().toISOString(),
      activeScriptId: workspace.activeScriptId,
      settings: workspace.settings,
      scripts: workspace.scripts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const dateStamp = new Date().toISOString().slice(0, 10);
    const link = document.createElement('a');
    link.href = url;
    link.download = `telepromptcue-backup-${dateStamp}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, [workspace]);

  const handleImportJsonFile = useCallback((rawJson: string): boolean => {
    const parsed = parseBackupJson(rawJson);
    if (!parsed) return false;
    setWorkspace({
      activeScriptId: parsed.activeScriptId,
      settings: parsed.settings,
      scripts: parsed.scripts,
    });
    return true;
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      {!isCleanView ? (
        <Header
          lang={lang}
          onChangeLang={handleChangeLang}
          onOpenCleanView={() => setIsCleanView(true)}
          t={t}
        />
      ) : null}

      <main className="flex-1 w-full max-w-[1240px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Hero Intro (hidden in Clean View and Print) */}
        {!isCleanView ? (
          <section className="print:hidden space-y-2.5 max-w-4xl">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-extrabold text-slate-900 tracking-tight leading-tight text-balance">
              {t.hero.h1}
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
              {t.hero.subtitle}
            </p>
            <p className="text-xs text-slate-500">
              {t.hero.privacyBadge}
            </p>
          </section>
        ) : null}

        {/* Core Teleprompter Stage & Controls */}
        <TeleprompterStage
          script={activeScript}
          settings={workspace.settings}
          onUpdateSettings={handleUpdateSettings}
          isCleanView={isCleanView}
          onToggleCleanView={setIsCleanView}
          t={t}
        />

        {!isCleanView ? (
          <>
            {/* Script Editor & Local Library */}
            <ScriptWorkbench
              lang={lang}
              scripts={workspace.scripts}
              activeScript={activeScript}
              settings={workspace.settings}
              onSelectScript={handleSelectScript}
              onUpdateActiveScript={handleUpdateActiveScript}
              onCreateScript={handleCreateScript}
              onDuplicateScript={handleDuplicateScript}
              onDeleteScript={handleDeleteScript}
              onLoadSample={handleLoadSample}
              onExportJson={handleExportJson}
              onImportJsonFile={handleImportJsonFile}
              t={t}
            />

            {/* Media.net Mid Ad Slot */}
            <AdSlot placement="top" t={t} />

            {/* Contextual Creator Gear Recommendations */}
            <GearAffiliateSection t={t} />

            {/* SEO Editorial Guide & Interactive FAQ */}
            <EditorialSeoSection t={t} />

            {/* Media.net Bottom Ad Slot */}
            <AdSlot placement="bottom" t={t} />
          </>
        ) : null}

        {/* Dedicated Clean Paper Print View */}
        <PrintView
          script={activeScript}
          settings={workspace.settings}
          t={t}
        />
      </main>

      {!isCleanView ? (
        <Footer lang={lang} onChangeLang={handleChangeLang} t={t} />
      ) : null}
    </div>
  );
}
