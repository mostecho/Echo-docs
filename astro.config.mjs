import { defineConfig } from 'astro/config';
import { siteUrl } from './scripts/settings.mjs';

const site = new URL(siteUrl);

export default defineConfig({
  site: site.origin,
  base: site.pathname,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
});
