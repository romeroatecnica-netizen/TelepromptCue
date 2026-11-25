export const CANONICAL_ORIGIN = 'https://telepromptcue.bastelar.com';

export type SupportedLang =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export interface LanguageMeta {
  code: SupportedLang;
  nativeName: string;
  englishName: string;
  bcp47: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: readonly LanguageMeta[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', bcp47: 'en', dir: 'ltr' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', bcp47: 'es', dir: 'ltr' },
  { code: 'fr', nativeName: 'Français', englishName: 'French', bcp47: 'fr', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', bcp47: 'de', dir: 'ltr' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', bcp47: 'pt', dir: 'ltr' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', bcp47: 'ar', dir: 'rtl' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', bcp47: 'hi', dir: 'ltr' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', bcp47: 'ru', dir: 'ltr' },
  { code: 'zh', nativeName: '中文', englishName: 'Chinese', bcp47: 'zh-Hans', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', bcp47: 'ja', dir: 'ltr' },
] as const;

export const SUPPORTED_LANG_CODES: readonly SupportedLang[] = SUPPORTED_LANGUAGES.map((l) => l.code);

export function isSupportedLang(value: string | null | undefined): value is SupportedLang {
  if (!value) return false;
  return (SUPPORTED_LANG_CODES as readonly string[]).includes(value);
}

export function getLanguageMeta(lang: SupportedLang): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0];
}

export function getCanonicalUrl(lang: SupportedLang): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

export function getAllHreflangLinks(): Array<{ hreflang: string; href: string }> {
  const entries: Array<{ hreflang: string; href: string }> = SUPPORTED_LANGUAGES.map((meta) => ({
    hreflang: meta.code,
    href: getCanonicalUrl(meta.code),
  }));
  entries.push({
    hreflang: 'x-default',
    href: `${CANONICAL_ORIGIN}/`,
  });
  return entries;
}
