import type { LangCode } from '../types/rosco';

export const CANONICAL_ORIGIN = 'https://roscocue.bastelar.com';
export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

export interface LanguageMeta {
  code: LangCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMeta[] = [
  { code: 'en', name: 'English', nativeName: 'English', dir: 'ltr' },
  { code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr' },
  { code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr' },
  { code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr' },
  { code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr' },
  { code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr' },
  { code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr' },
  { code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr' },
];

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return SUPPORTED_LANGUAGES.some((item) => item.code === value);
}

export function getLanguageMeta(lang: LangCode): LanguageMeta {
  return SUPPORTED_LANGUAGES.find((item) => item.code === lang) ?? SUPPORTED_LANGUAGES[0];
}

export function buildCanonicalUrl(lang: LangCode): string {
  if (lang === 'en') {
    return `${CANONICAL_ORIGIN}/`;
  }
  return `${CANONICAL_ORIGIN}/?lang=${lang}`;
}

/**
 * Forces every Amazon product or search link onto https://www.amazon.es
 * with the required tag=bastelar-21 affiliate parameter.
 */
export function buildAmazonEsAffiliateUrl(searchTermsOrUrl: string): string {
  const trimmed = searchTermsOrUrl.trim();
  let targetUrl: URL;

  if (/^https?:\/\//i.test(trimmed)) {
    const parsed = new URL(trimmed);
    targetUrl = new URL(parsed.pathname + parsed.search, 'https://www.amazon.es');
  } else {
    targetUrl = new URL('/s', 'https://www.amazon.es');
    targetUrl.searchParams.set('k', trimmed);
  }

  targetUrl.protocol = 'https:';
  targetUrl.hostname = 'www.amazon.es';
  targetUrl.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return targetUrl.toString();
}
