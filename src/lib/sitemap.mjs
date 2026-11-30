import { writeFile } from 'node:fs/promises';
import { pageUrl } from './page-url.mjs';

/** @param {URL | undefined} site @returns {import('astro').AstroIntegration} */
export function buildSitemap(site) {
  return {
    name: 'blue-heaven-sitemap',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        if (!site) {
          logger.warn('Set SITE_URL to generate the production sitemap and absolute SEO URLs.');
          return;
        }

        const errorPages = [pageUrl('/404/', site), pageUrl('/500/', site)];
        const urls = [...new Set(pages.map(({ pathname }) => pageUrl(pathname, site)))].sort();
        const entries = urls
          .filter((url) => !errorPages.includes(url))
          .map((url) => `  <url><loc>${url.replaceAll('&', '&amp;')}</loc></url>`);

        await writeFile(new URL('sitemap.xml', dir), [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...entries,
          '</urlset>',
          '',
        ].join('\n'));
        logger.info(`Generated sitemap.xml with ${entries.length} page URLs.`);
      },
    },
  };
}
