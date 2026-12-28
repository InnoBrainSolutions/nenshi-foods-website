import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const ssrDir = path.join(rootDir, 'dist-ssr');
const publicDir = path.join(rootDir, 'public');

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHeadTags(seo) {
  const lines = [
    `<title>${escapeHtml(seo.title)}</title>`,
    `    <meta name="description" content="${escapeAttr(seo.description)}" />`,
    `    <meta name="author" content="Nenshi Foods" />`,
    `    <meta name="robots" content="${escapeAttr(seo.robots)}" />`,
    `    <meta name="theme-color" content="#1A0F08" />`
  ];

  if (seo.canonical) {
    lines.push(`    <link rel="canonical" href="${escapeAttr(seo.canonical)}" />`);
  }

  lines.push(
    `    <meta property="og:type" content="${escapeAttr(seo.ogType || 'website')}" />`,
    `    <meta property="og:url" content="${escapeAttr(seo.canonical || 'https://www.nenshifoods.in/')}" />`,
    `    <meta property="og:site_name" content="Nenshi Foods" />`,
    `    <meta property="og:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta property="og:description" content="${escapeAttr(seo.description)}" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
    `    <meta property="og:image:type" content="image/jpeg" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`,
    `    <meta name="twitter:image:alt" content="${escapeAttr(seo.ogImageAlt)}" />`
  );

  if (seo.article) {
    lines.push(
      `    <meta property="article:published_time" content="${escapeAttr(seo.article.publishedTime)}" />`,
      `    <meta property="article:modified_time" content="${escapeAttr(seo.article.modifiedTime)}" />`
    );
  }

  if (seo.preloadImage?.href) {
    const attrs = [
      `rel="preload"`,
      `as="image"`,
      `href="${escapeAttr(seo.preloadImage.href)}"`,
      `fetchpriority="high"`
    ];
    if (seo.preloadImage.srcSet) {
      attrs.push(`imagesrcset="${escapeAttr(seo.preloadImage.srcSet)}"`);
    }
    if (seo.preloadImage.sizes) {
      attrs.push(`imagesizes="${escapeAttr(seo.preloadImage.sizes)}"`);
    }
    lines.push(`    <link ${attrs.join(' ')} />`);
  }

  if (seo.jsonLd) {
    lines.push(
      `    <script type="application/ld+json">${JSON.stringify(seo.jsonLd)}</script>`
    );
  }

  return lines.join('\n');
}

// lastmod is only written where a real modification date is known. Google ignores
// changefreq and priority, and distrusts a lastmod that changes on every build.
function buildSitemapXml(pages) {
  const urls = pages
    .map((seo) => {
      const lines = [`    <loc>${escapeHtml(seo.canonical)}</loc>`];
      if (seo.lastModified) lines.push(`    <lastmod>${seo.lastModified}</lastmod>`);
      for (const image of seo.sitemapImages || []) {
        lines.push(`    <image:image><image:loc>${escapeHtml(image)}</image:loc></image:image>`);
      }
      return `  <url>\n${lines.join('\n')}\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>
`;
}

async function run() {
  const templatePath = path.join(distDir, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf-8');

  const ssrEntryPath = path.join(ssrDir, 'entry-server.js');
  const { render, INDEXABLE_ROUTES } = await import(pathToFileURL(ssrEntryPath).href);

  const routesToRender = [...INDEXABLE_ROUTES, '/404'];

  const indexablePages = [];

  for (const route of routesToRender) {
    const { html: appHtml, seo } = render(route);
    if (INDEXABLE_ROUTES.includes(route)) indexablePages.push(seo);
    const seoHeadBlock = buildSeoHeadTags(seo);

    const renderedPage = template
      .replace(
        /<!-- SEO_HEAD_START -->[\s\S]*?<!-- SEO_HEAD_END -->/,
        `<!-- SEO_HEAD_START -->\n    ${seoHeadBlock}\n    <!-- SEO_HEAD_END -->`
      )
      .replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    let outputFile;
    if (route === '/') {
      outputFile = path.join(distDir, 'index.html');
    } else if (route === '/404') {
      outputFile = path.join(distDir, '404.html');
    } else {
      const cleanRel = route.replace(/^\/|\/$/g, '');
      outputFile = path.join(distDir, cleanRel, 'index.html');
    }

    fs.mkdirSync(path.dirname(outputFile), { recursive: true });
    fs.writeFileSync(outputFile, renderedPage, 'utf-8');
    console.log(`[prerender] ${route.padEnd(24)} -> ${path.relative(rootDir, outputFile)}`);
  }

  // Synchronize sitemap.xml in both dist/ and public/
  const sitemapXml = buildSitemapXml(indexablePages);
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf-8');
  console.log(`[prerender] sitemap.xml updated with ${INDEXABLE_ROUTES.length} canonical www URLs`);

  // Clean up temporary SSR bundle directory
  fs.rmSync(ssrDir, { recursive: true, force: true });
}

run().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
