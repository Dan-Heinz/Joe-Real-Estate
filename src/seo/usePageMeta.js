import { useEffect } from 'react';
import {
  ROUTE_META,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_ALT,
} from './metadata';

function upsertMeta(attrName, attrValue, content) {
  let tag = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

export function usePageMeta(routeKey) {
  useEffect(() => {
    const meta = ROUTE_META[routeKey] || ROUTE_META['/'];

    document.title = meta.title;
    upsertMeta('name', 'description', meta.description);
    upsertMeta('name', 'robots', meta.robots);

    // Open Graph
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:type', meta.ogType || 'website');
    if (meta.canonical) {
      upsertMeta('property', 'og:url', meta.canonical);
    }
    upsertMeta('property', 'og:image', meta.ogImage);
    upsertMeta('property', 'og:image:width', String(OG_IMAGE_WIDTH));
    upsertMeta('property', 'og:image:height', String(OG_IMAGE_HEIGHT));
    upsertMeta('property', 'og:image:alt', OG_IMAGE_ALT);
    upsertMeta('property', 'og:site_name', 'Joe Prindle Real Estate');
    upsertMeta('property', 'og:locale', 'en_US');

    // Twitter
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', meta.ogImage);
    upsertMeta('name', 'twitter:image:alt', OG_IMAGE_ALT);

    // Canonical
    const existingCanon = document.head.querySelector('link[rel="canonical"]');
    if (meta.canonical) {
      let canon = existingCanon;
      if (!canon) {
        canon = document.createElement('link');
        canon.setAttribute('rel', 'canonical');
        document.head.appendChild(canon);
      }
      canon.setAttribute('href', meta.canonical);
    } else if (existingCanon) {
      existingCanon.remove();
    }

    // JSON-LD structured data (skip DOM rewrite if SSR scripts already match)
    const desiredJson = (meta.jsonLd || []).map((schema) => JSON.stringify(schema));
    const existingScripts = Array.from(
      document.head.querySelectorAll('script[data-seo-jsonld="true"]')
    );
    const alreadyMatches =
      existingScripts.length === desiredJson.length &&
      existingScripts.every((node, i) => node.textContent === desiredJson[i]);

    if (!alreadyMatches) {
      existingScripts.forEach((node) => node.remove());
      desiredJson.forEach((jsonStr) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-jsonld', 'true');
        script.textContent = jsonStr;
        document.head.appendChild(script);
      });
    }
  }, [routeKey]);
}
