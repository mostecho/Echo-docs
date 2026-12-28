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
    for (const icon of ['favicon.svg', 'apple-touch-icon.png']) {
      assert.ok(site.includes(`href="${base}${icon}"`));
    }
    assert.ok(site.includes(`src="${base}echo.svg" alt="Echo"`));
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
    assert.ok(index.includes(`href="${base}configuration/fields/"`));
    const edit = 'href="https://github.com/mostecho/Echo-docs/edit/main/docs/guide.md"';
    assert.ok(index.includes(edit));
    assert.doesNotMatch(index.replace(edit, ''), /href="[^"]*\.md(?:#|")/);
    assert.doesNotMatch(index, /id="search-data"|site-link|查看演示站/);
    for (const file of ['guide.css', 'guide.js', 'search.json']) {
      const prefix = base + file + '?v=';
      const version = index.split(prefix)[1]?.split('"')[0];
      assert.match(version, /^[a-f0-9]{12}$/);
      assert.ok(site.includes(prefix + version));
    }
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
    assert.ok(search.find(page => page.title === '环境变量').text.includes('PUBLIC_BLOG_THEME'));
  }
});

test('installation uses a versioned cache key for npm and pnpm', async () => {
  const home = await readFile('docs/guide.md', 'utf8');
  const guide = await readFile('docs/pages/getting-started/install.md', 'utf8');
  const version = guide.match(/create-astro-echo\.tgz\?v=(\d+\.\d+\.\d+)"/)?.[1];
  assert.ok(version);
  const command = `npx "https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz?v=${version}" init my-blog`;
  assert.ok(home.includes('pages/getting-started/install.md'));
  for (const pm of ['npm', 'pnpm']) {
    const option = pm === 'npm' ? '' : ' --pm pnpm';
    assert.ok(guide.includes(`${command}${option}\ncd my-blog\n${pm} run dev`));
  }
});

test('guide previews and command selectors work at a deployment subpath', async () => {
  const siteUrl = 'https://docs-check.github.io/notes/';
  const html = await renderDocs({ siteUrl });
  for (const name of ['home', 'article', 'about', 'mobile']) {
    assert.ok(html.includes(`href="/notes/previews/${name}.jpg"`));
  }
  assert.ok(html.includes('src="/notes/previews/home.jpg"'));
  assert.doesNotMatch(html, /<!-- preview -->|<iframe/);
  for (const page of ['getting-started/install', 'getting-started/first-blog',
    'deployment/github-pages', 'writing/create', 'configuration/panel', 'deployment/hosting']) {
    const doc = await renderDocs({ page, siteUrl });
    const managers = [...doc.matchAll(/<pre [^>]*data-pm="(\w+)"/g)].map(m => m[1]);
    assert.match(managers.join(','), /^npm,pnpm(?:,npm,pnpm)*$/, page);
    assert.doesNotMatch(doc, /src="[^"]*\/previews\//);
  }
});

test('search locates individual configuration keys and alternative installation methods', async () => {
  const siteUrl = 'https://docs-check.github.io/';
  const install = await renderDocs({ siteUrl, page: 'getting-started/install' });
  const index = await buildSearch(siteUrl);
  const examples = index.find(row => row.href === '/getting-started/install/').sections;
  for (const anchor of ['从源码创建', '使用独立-zip']) {
    assert.ok(install.includes(`<details id="${anchor}">`));
    assert.ok(examples.some(section => section.anchor === anchor && section.heading && section.text));
  }
  const fields = index.find(page => page.title === '字段索引').sections;
  const keys = fields.filter(s => /(?:Config|commentDefaults)\./.test(s.heading));
  assert.equal(keys.length, 119);
  assert.equal(new Set(keys.map(s => s.anchor)).size, keys.length);
  assert.ok(keys.every(s => s.text.startsWith('默认 ') && s.text.includes('src/')));
  const experiences = keys.find(s => s.heading.endsWith('aboutConfig.experiences'));
  assert.ok(experiences.text.includes('src/data/about.ts'));
  assert.ok(!experiences.text.includes('guestbook.ts'));
  assert.ok(keys.some(s => s.heading.includes('themeConfig.accentHue') && s.text.includes('32')));
  assert.equal(docPages.length, new Set(docPages.map(page => page.id)).size);
});

test('public pages describe the current theme only', async () => {
  const data = JSON.stringify(await buildSearch('https://docs-check.github.io/'));
  assert.doesNotMatch(data, /旧版|早期版本|升级与回退|旧命令|第一次建站|你好，Echo|0\.1\.\d+ 起/);
});
