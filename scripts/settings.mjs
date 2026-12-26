import { existsSync } from 'node:fs';

if (existsSync('.env')) process.loadEnvFile('.env');

function siteURL(value, fallback, name) {
  const url = new URL(value?.trim() || fallback);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.search || url.hash) {
    throw new Error(`${name} 请填写完整的 http(s) 地址，可包含部署子路径。`);
  }
  url.pathname = url.pathname.replace(/\/+$/, '') + '/';
  return url.href;
}

export const siteUrl = siteURL(process.env.SITE_URL, 'http://localhost:4332/', 'SITE_URL');
export const demoUrl = siteURL(process.env.DEMO_URL, 'https://mostecho.github.io/Echo-demo/', 'DEMO_URL');
