import {
  CANONICAL_ORIGIN,
  getCanonicalUrl,
  SUPPORTED_LANGUAGES,
  type SupportedLang,
} from '../constants/seo';
import type { TranslationDict } from '../i18n/types';

interface FooterProps {
  lang: SupportedLang;
  onChangeLang: (lang: SupportedLang) => void;
  t: TranslationDict;
}

export function Footer({ lang, onChangeLang, t }: FooterProps) {
  return (
    <footer className="print:hidden border-t border-slate-200 bg-white">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="max-w-xl space-y-2">
            <p className="font-display text-base font-extrabold text-slate-900">
              TelepromptCue
            </p>
            <p className="text-sm text-slate-600">{t.footer.tagline}</p>
            <p className="text-xs text-slate-500 leading-relaxed">
              {t.footer.privacyNotice}
            </p>
          </div>

          <div className="text-xs text-slate-500 space-y-1.5">
            <p className="font-semibold text-slate-700">{t.footer.canonicalLabel}</p>
            <a
              href={getCanonicalUrl(lang)}
              className="font-mono text-blue-700 hover:underline break-all"
            >
              {getCanonicalUrl(lang)}
            </a>
          </div>
        </div>

        <div className="pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="text-slate-500 font-medium">{t.footer.languagesLabel}:</span>
            {SUPPORTED_LANGUAGES.map((item) => (
              <a
                key={item.code}
                href={getCanonicalUrl(item.code)}
                hrefLang={item.code}
                onClick={(e) => {
                  e.preventDefault();
                  onChangeLang(item.code);
                }}
                className={`transition-colors ${
                  item.code === lang
                    ? 'font-semibold text-blue-700 underline underline-offset-4'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.nativeName}
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-500 whitespace-nowrap">
            © {new Date().getFullYear()} TelepromptCue · {CANONICAL_ORIGIN.replace('https://', '')}
          </p>
        </div>
      </div>
    </footer>
  );
}
