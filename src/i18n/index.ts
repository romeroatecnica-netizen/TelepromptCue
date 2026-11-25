import { isSupportedLang, type SupportedLang } from '../constants/seo';
import { ar } from './ar';
import { de } from './de';
import { en } from './en';
import { es } from './es';
import { fr } from './fr';
import { hi } from './hi';
import { ja } from './ja';
import { pt } from './pt';
import { ru } from './ru';
import type { TranslationDict } from './types';
import { zh } from './zh';

export const TRANSLATIONS: Record<SupportedLang, TranslationDict> = {
  en,
  es,
  fr,
  de,
  pt,
  ar,
  hi,
  ru,
  zh,
  ja,
};

export function getDictionary(lang: SupportedLang): TranslationDict {
  return TRANSLATIONS[lang] ?? en;
}

export function detectInitialLanguage(): SupportedLang {
  if (typeof window === 'undefined') return 'en';

  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang')?.toLowerCase().split('-')[0];
  if (isSupportedLang(queryLang)) {
    return queryLang;
  }

  try {
    const saved = localStorage.getItem('telepromptcue_lang');
    if (isSupportedLang(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage restriction
  }

  const navLangs = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const candidate of navLangs) {
    const base = candidate?.toLowerCase().split('-')[0];
    if (isSupportedLang(base)) {
      return base;
    }
  }

  return 'en';
}
