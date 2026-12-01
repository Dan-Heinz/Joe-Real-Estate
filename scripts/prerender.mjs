import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  ROUTE_META,
  OG_IMAGE_WIDTH,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_ALT,
} from '../src/seo/metadata.js';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const templatePath = path.join(distDir, 'index.html');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHead(meta, route) {
  const jsonLdTags = (meta.jsonLd || [])
    .map(
      (schema) =>
        `    <script type="application/ld+json" data-seo-jsonld="true">${JSON.stringify(
          schema
        )}</script>`
    )
    .join('\n');

  const preloadHero =
    route === '/'
      ? `    <link rel="preload" as="image" href="/images/hero-estate.webp" type="image/webp" fetchpriority="high" />`
      : '';

  return [
    `    <title>${escapeHtml(meta.title)}</title>`,
    `    <meta name="description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="robots" content="${escapeHtml(meta.robots)}" />`,
    meta.canonical ? `    <link rel="canonical" href="${escapeHtml(meta.canonical)}" />` : '',
    preloadHero,
    `    <meta property="og:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta property="og:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta property="og:type" content="${escapeHtml(meta.ogType || 'website')}" />`,
    meta.canonical ? `    <meta property="og:url" content="${escapeHtml(meta.canonical)}" />` : '',
    `    <meta property="og:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta property="og:image:width" content="${OG_IMAGE_WIDTH}" />`,
    `    <meta property="og:image:height" content="${OG_IMAGE_HEIGHT}" />`,
    `    <meta property="og:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />`,
    `    <meta property="og:site_name" content="Joe Prindle Real Estate" />`,
    `    <meta property="og:locale" content="en_US" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeHtml(meta.title)}" />`,
    `    <meta name="twitter:description" content="${escapeHtml(meta.description)}" />`,
    `    <meta name="twitter:image" content="${escapeHtml(meta.ogImage)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeHtml(OG_IMAGE_ALT)}" />`,
    jsonLdTags,
  ]
    .filter(Boolean)
    .join('\n');
}

async function prerender() {
  const template = fs.readFileSync(templatePath, 'utf-8');
  const serverEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  const routesToPrerender = [
    { route: '/', metaKey: '/', output: path.join(distDir, 'index.html') },
    { route: '/regions/', metaKey: '/regions', output: path.join(distDir, 'regions', 'index.html') },
    { route: '/404', metaKey: '/404', output: path.join(distDir, '404.html') },
  ];

  for (const { route, metaKey, output } of routesToPrerender) {
    const appHtml = render(route);
    const meta = ROUTE_META[metaKey];
    const seoHead = buildSeoHead(meta, route);

    let html = template.replace(
      /<!--seo-head-start-->[\s\S]*?<!--seo-head-end-->/,
      seoHead
    );
    html = html.replace('<!--app-html-->', appHtml);

    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, html, 'utf-8');
    console.log(`Prerendered ${route} -> ${path.relative(rootDir, output)}`);
  }

  fs.rmSync(ssrDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
