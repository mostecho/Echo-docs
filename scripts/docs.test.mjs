import assert from 'node:assert/strict';
import { test } from 'node:test';
import { docPages, renderDocs } from './docs.mjs';

test('documentation keeps separate site and demo URLs, search data and highlighted code', async () => {
  const demoUrl = 'https://demo-check.github.io/echo/';
  for (const siteUrl of ['https://docs-check.github.io/', 'https://docs-check.github.io/echo-docs/']) {
    const base = new URL(siteUrl).pathname;
    const site = await renderDocs({ page: 'configuration/site', siteUrl, demoUrl });
    assert.ok(site.includes(`href="${base}configuration/site/" aria-current="page"`));
    assert.match(site, /class="line highlighted"/);
    assert.match(site, /--shiki-light/);
    assert.match(site, /--shiki-dark/);

    const index = await renderDocs({ siteUrl, demoUrl });
    assert.ok(index.includes(`href="${base}pages/home/"`));
    assert.ok(index.includes(`href="${demoUrl}posts/features/"`));
    assert.doesNotMatch(index, /href="[^"]*\.md(?:#|")/);
    const search = JSON.parse(index.match(/id="search-data">([^<]*)</)[1]);
    assert.equal(search.length, docPages.length);
    assert.ok(search.find(page => page.title.includes('MDX')).text.includes('<Callout'));
    assert.ok(search.find(page => page.title === '站点信息').text.includes('PUBLIC_BLOG_TITLE'));

    const nested = await renderDocs({ page: 'customization/sidebar', siteUrl, demoUrl });
    assert.ok(nested.includes(`href="${base}pages/article/"`));
  }
});
