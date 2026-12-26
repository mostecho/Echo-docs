import { defineConfig } from 'astro/config';
import { siteUrl } from './scripts/settings.mjs';

const site = new URL(siteUrl);

export default defineConfig({
  site: site.origin,
  base: site.pathname,
  server: { port: 4332 },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
