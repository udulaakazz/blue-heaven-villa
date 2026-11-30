// @ts-check
import { defineConfig } from 'astro/config';
import { buildSitemap } from './src/lib/sitemap.mjs';

const siteUrl = process.env.SITE_URL?.trim();
const site = siteUrl && URL.canParse(siteUrl) ? new URL(siteUrl) : undefined;

if (siteUrl && (!site || site.protocol !== 'https:' || site.href !== `${site.origin}/`)) {
  throw new Error('SITE_URL must be the public HTTPS origin, such as https://example.com.');
}

export default defineConfig({
  site: site?.origin,
  integrations: [buildSitemap(site)],
});
