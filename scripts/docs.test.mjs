import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { docPages, renderDocs } from './docs.mjs';

test('documentation examples avoid removed demo article addresses', async () => {
  const removed = /\/posts\/(?:features|markdown-demo|mdx-demo|blocks-demo|media-demo|charts-demo|personalize|encrypted-demo|compatibility-demo)(?:\/|["')#\s])/;
  for (const page of docPages) {
    assert.doesNotMatch(await readFile(`docs/${page.file}`, 'utf8'), removed, page.file);
  }
});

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
    assert.ok(index.includes(`href="${demoUrl}posts/"`));
    assert.ok(index.includes(`href="${base}writing/external/"`));
    assert.ok(index.includes(`href="${base}getting-started/first-blog/"`));
    assert.ok(index.includes(`href="${base}getting-started/migrate/"`));
    assert.doesNotMatch(index, /href="[^"]*\.md(?:#|")/);
    const search = JSON.parse(index.match(/id="search-data">([^<]*)</)[1]);
    assert.equal(search.length, docPages.length);
    assert.ok(search.find(page => page.title.includes('MDX')).text.includes('<Callout'));
    assert.ok(search.find(page => page.title === '站点信息').text.includes('PUBLIC_BLOG_TITLE'));

    const nested = await renderDocs({ page: 'customization/sidebar', siteUrl, demoUrl });
    assert.ok(nested.includes(`href="${base}pages/article/"`));

    const external = await renderDocs({ page: 'writing/external', siteUrl, demoUrl });
    assert.match(external, /class="line highlighted"/);
    assert.ok(external.includes(`href="${base}writing/create/"`));
    assert.ok(search.find(page => page.title === '外链卡片').text.includes('external:'));
    assert.ok(search.find(page => page.title === '迁移博客').text.includes('Echo-demo'));
  }
});
