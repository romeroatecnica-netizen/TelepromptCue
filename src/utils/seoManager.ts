import {
  CANONICAL_ORIGIN,
  getAllHreflangLinks,
  getCanonicalUrl,
  getLanguageMeta,
  type SupportedLang,
} from '../constants/seo';
import type { TranslationDict } from '../i18n/types';

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string): void {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function syncSeoHead(lang: SupportedLang, t: TranslationDict): void {
  const meta = getLanguageMeta(lang);
  const canonicalUrl = getCanonicalUrl(lang);
  const hreflangs = getAllHreflangLinks();

  document.documentElement.lang = meta.bcp47;
  document.documentElement.dir = meta.dir;
  document.title = t.seo.title;

  upsertMeta('name', 'description', t.seo.description);
  upsertMeta('property', 'og:title', t.seo.title);
  upsertMeta('property', 'og:description', t.seo.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:locale', meta.bcp47.replace('-', '_'));
  upsertMeta('name', 'twitter:title', t.seo.title);
  upsertMeta('name', 'twitter:description', t.seo.description);

  // Sync canonical <link rel="canonical">
  let canonicalEl = document.head.querySelector('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);

  // Sync <link rel="alternate" hreflang="...">
  const existingAlternates = document.head.querySelectorAll('link[rel="alternate"][hreflang]');
  existingAlternates.forEach((node) => node.remove());

  hreflangs.forEach(({ hreflang, href }) => {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', href);
    document.head.appendChild(link);
  });

  // Sync JSON-LD structured data (WebApplication + HowTo + FAQPage)
  const jsonLdPayload = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        '@id': `${CANONICAL_ORIGIN}/#webapp`,
        name: 'TelepromptCue',
        url: canonicalUrl,
        inLanguage: meta.bcp47,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'All',
        browserRequirements: 'Requires JavaScript. Works offline in modern browsers.',
        description: t.seo.description,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
        },
        featureList: t.seo.schemaFeatures,
      },
      {
        '@type': 'HowTo',
        '@id': `${CANONICAL_ORIGIN}/#howto`,
        name: t.seo.howToTitle,
        description: t.seo.howToDescription,
        inLanguage: meta.bcp47,
        step: t.seo.howToSteps.map((step, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: step.name,
          text: step.text,
        })),
      },
      {
        '@type': 'FAQPage',
        '@id': `${CANONICAL_ORIGIN}/#faq`,
        inLanguage: meta.bcp47,
        mainEntity: t.editorial.faqs.map((item) => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.a,
          },
        })),
      },
    ],
  };

  let ldScript = document.getElementById('telepromptcue-jsonld') as HTMLScriptElement | null;
  if (!ldScript) {
    ldScript = document.createElement('script');
    ldScript.id = 'telepromptcue-jsonld';
    ldScript.type = 'application/ld+json';
    document.head.appendChild(ldScript);
  }
  ldScript.textContent = JSON.stringify(jsonLdPayload);
}
