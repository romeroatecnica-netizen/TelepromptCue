export const AMAZON_AFFILIATE_TAG = 'bastelar-21';
export const AMAZON_ES_ORIGIN = 'https://www.amazon.es';

/**
 * Forces every Amazon link or search query exclusively onto https://www.amazon.es
 * and ensures the Amazon Spain affiliate tag (tag=bastelar-21) is present.
 */
export function buildAmazonEsAffiliateUrl(urlOrSearchQuery: string): string {
  const trimmed = urlOrSearchQuery.trim();
  if (!trimmed) {
    return `${AMAZON_ES_ORIGIN}/?tag=${AMAZON_AFFILIATE_TAG}`;
  }

  let targetUrl: URL;
  if (/^https?:\/\//i.test(trimmed)) {
    const parsed = new URL(trimmed);
    targetUrl = new URL(`${parsed.pathname}${parsed.search}`, AMAZON_ES_ORIGIN);
  } else if (trimmed.startsWith('/')) {
    targetUrl = new URL(trimmed, AMAZON_ES_ORIGIN);
  } else {
    targetUrl = new URL('/s', AMAZON_ES_ORIGIN);
    targetUrl.searchParams.set('k', trimmed);
  }

  targetUrl.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return targetUrl.toString();
}
