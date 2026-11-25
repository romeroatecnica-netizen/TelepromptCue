import { Globe, Maximize2 } from 'lucide-react';
import { SUPPORTED_LANGUAGES, type SupportedLang } from '../constants/seo';
import type { TranslationDict } from '../i18n/types';

interface HeaderProps {
  lang: SupportedLang;
  onChangeLang: (lang: SupportedLang) => void;
  onOpenCleanView: () => void;
  t: TranslationDict;
}

export function Header({ lang, onChangeLang, onOpenCleanView, t }: HeaderProps) {
  return (
    <header className="print:hidden sticky top-0 z-30 bg-[#F8FAFC]/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#studio"
          className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded"
        >
          TelepromptCue
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
          <a
            href="#studio"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.studio}
          </a>
          <a
            href="#library"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.library}
          </a>
          <a
            href="#guide"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.guide}
          </a>
          <a
            href="#faq"
            className="hover:text-slate-900 hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            {t.nav.faq}
          </a>
        </nav>

        {/* Zone 3: Language Switcher + Primary Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="relative flex items-center">
            <Globe
              className="w-4 h-4 text-slate-500 pointer-events-none absolute start-2.5"
              aria-hidden="true"
            />
            <select
              aria-label={t.nav.languageLabel}
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as SupportedLang)}
              className="h-9 ps-8 pe-7 text-xs sm:text-sm font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:border-slate-300 focus-visible:outline-2 focus-visible:outline-blue-600 cursor-pointer"
            >
              {SUPPORTED_LANGUAGES.map((item) => (
                <option key={item.code} value={item.code}>
                  {item.nativeName}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={onOpenCleanView}
            className="h-9 px-3.5 sm:px-4 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 active:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.cleanView}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
