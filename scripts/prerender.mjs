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
    `    <meta property="og:image" content="${escapeAttr(seo.ogImage)}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />`,
    `    <meta name="twitter:description" content="${escapeAttr(seo.description)}" />`,
    `    <meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />`
  );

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

function buildSitemapXml(routes) {
  const lastmod = new Date().toISOString().slice(0, 10);
  const urls = routes
    .map((route) => {
      const priority =
        route === '/'
          ? '1.0'
          : route === '/mithai/' || route === '/gift-boxes/'
            ? '0.9'
            : route.startsWith('/mithai/')
              ? '0.8'
              : route.startsWith('/blog/')
                ? '0.6'
                : '0.3';
      const changefreq = route === '/privacy-terms/' ? 'yearly' : 'weekly';
      return `  <url>
    <loc>https://www.nenshifoods.in${route}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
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

  for (const route of routesToRender) {
    const { html: appHtml, seo } = render(route);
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
  const sitemapXml = buildSitemapXml(INDEXABLE_ROUTES);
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
