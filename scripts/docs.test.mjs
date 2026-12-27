import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { buildSearch, docPages, renderDocs } from './docs.mjs';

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
    assert.ok(index.includes(`href="${demoUrl}posts/components/"`));
    assert.doesNotMatch(index, /echo-docs\.md|首页文档卡片|清理示例/);
    for (const [group, heading] of Object.entries({
      blocks: '标签页', media: '音频与视频', cards: '时间线', charts: '图表与乐谱',
    })) {
      const widgets = await renderDocs({ page: 'widgets/' + group, siteUrl, demoUrl });
      assert.ok(widgets.includes(`href="${demoUrl}posts/components/#${encodeURIComponent(heading)}"`), group);
    }
    assert.ok(index.includes(`href="${base}writing/external/"`));
    assert.ok(index.includes(`href="${base}getting-started/first-blog/"`));
    assert.ok(index.includes(`href="${base}getting-started/migrate/"`));
    const edit = 'href="https://github.com/mostecho/Echo-docs/edit/main/docs/guide.md"';
    assert.ok(index.includes(edit));
    assert.doesNotMatch(index.replace(edit, ''), /href="[^"]*\.md(?:#|")/);
    assert.doesNotMatch(index, /id="search-data"|site-link|查看演示站/);
    assert.ok(index.includes(`data-index="${base}search.json"`));
    const records = await buildSearch(siteUrl);
    const search = records.map(record => ({
      ...record, text: record.sections.map(section => section.text).join(' '),
    }));
    assert.ok(records.every(record => record.href.startsWith(base)));
    assert.ok(records.find(record => record.title === '关于页').sections.some(s => s.anchor && s.text.includes('experiences')));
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

test('the quick start and install guide use the same official installer for npm and pnpm', async () => {
  const home = await readFile('docs/guide.md', 'utf8');
  const guide = await readFile('docs/pages/getting-started/install.md', 'utf8');
  const command = 'npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog';
  assert.ok(home.includes(command));
  for (const pm of ['npm', 'pnpm']) {
    const option = pm === 'npm' ? '' : ' --pm pnpm';
    assert.ok(guide.includes(`${command}${option}\ncd my-blog\n${pm} run dev`));
  }
});
