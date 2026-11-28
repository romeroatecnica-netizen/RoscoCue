import { useEffect } from 'react';
import {
  buildCanonicalUrl,
  CANONICAL_ORIGIN,
  getLanguageMeta,
  SUPPORTED_LANGUAGES,
} from '../config/site';
import { EDITORIAL_I18N } from '../data/editorialI18n';
import { UI_I18N } from '../data/i18n';
import type { LangCode } from '../types/rosco';

interface SeoHeadManagerProps {
  lang: LangCode;
}

export function SeoHeadManager({ lang }: SeoHeadManagerProps) {
  useEffect(() => {
    const ui = UI_I18N[lang];
    const editorial = EDITORIAL_I18N[lang];
    const meta = getLanguageMeta(lang);
    const canonicalUrl = buildCanonicalUrl(lang);

    document.documentElement.lang = lang;
    document.documentElement.dir = meta.dir;
    document.title = ui.seoTitle;

    const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    setMetaTag('name', 'description', ui.seoDescription);
    setMetaTag('property', 'og:url', canonicalUrl);
    setMetaTag('property', 'og:title', ui.seoTitle);
    setMetaTag('property', 'og:description', ui.seoDescription);
    setMetaTag('name', 'twitter:title', ui.seoTitle);
    setMetaTag('name', 'twitter:description', ui.seoDescription);

    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    // Ensure x-default and all 10 hreflang links strictly use CANONICAL_ORIGIN
    const ensureAlternate = (hreflang: string, href: string) => {
      let link = document.querySelector(
        `link[rel="alternate"][hreflang="${hreflang}"]`
      ) as HTMLLinkElement | null;
      if (!link) {
        link = document.createElement('link');
        link.setAttribute('rel', 'alternate');
        link.setAttribute('hreflang', hreflang);
        document.head.appendChild(link);
      }
      link.setAttribute('href', href);
    };

    ensureAlternate('x-default', `${CANONICAL_ORIGIN}/`);
    for (const item of SUPPORTED_LANGUAGES) {
      ensureAlternate(item.code, buildCanonicalUrl(item.code));
    }

    // Dynamic Schema.org JSON-LD (WebApplication + HowTo + FAQPage)
    const jsonLdPayload = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebApplication',
          name: 'RoscoCue',
          url: canonicalUrl,
          inLanguage: lang,
          applicationCategory: 'GameApplication',
          operatingSystem: 'All',
          browserRequirements: 'Requires JavaScript',
          description: ui.seoDescription,
          offers: {
            '@type': 'Offer',
            price: '0',
            priceCurrency: 'USD',
          },
        },
        {
          '@type': 'HowTo',
          name: editorial.guideHeading,
          description: editorial.guideLead,
          inLanguage: lang,
          step: editorial.sections.map((sec, i) => ({
            '@type': 'HowToStep',
            position: i + 1,
            name: sec.title,
            text: sec.body,
          })),
        },
        {
          '@type': 'FAQPage',
          inLanguage: lang,
          mainEntity: editorial.faqs.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };

    let ldScript = document.getElementById('roscocue-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'roscocue-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify(jsonLdPayload);
  }, [lang]);

  return null;
}
