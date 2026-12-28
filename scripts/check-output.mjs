import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { docPages } from './docs.mjs';
import { demoUrl, siteUrl } from './settings.mjs';

const site = new URL(siteUrl);
const demo = new URL(demoUrl);
const demoDist = process.env.DEMO_DIST;
const targets = new Set();
const isFile = path => existsSync(path) && statSync(path).isFile();
let links = 0;
const index = JSON.parse(readFileSync('dist/search.json', 'utf8'));
assert.equal(index.length, docPages.length);

for (const page of docPages) {
  const route = page.id === 'index' ? '' : page.id + '/';
  const url = new URL(route, site);
  const html = readFileSync(join('dist', route, 'index.html'), 'utf8');
  assert.ok(html.includes(`rel="canonical" href="${url.href}"`), page.id + ' canonical');
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, page.id + ' duplicate IDs');
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, page.id + ' page heading');
  assert.equal((html.match(/aria-current="page"/g) || []).length, 1, page.id + ' active navigation');
  assert.ok(html.includes(`href="${url.pathname}" aria-current="page"`), page.id + ' active page URL');
  const source = 'href="https://github.com/mostecho/Echo-docs/edit/main/docs/' + page.file + '"';
  assert.ok(html.includes(source), page.id + ' source');
  assert.doesNotMatch(html.replace(source, ''), /href="(?!https?:)[^"]*\.md(?:#|")/, page.id);
  assert.ok(!html.includes('class="site-link"') && !html.includes('id="search-data"'));
  assert.ok(html.includes(`data-index="${site.pathname}search.json?v=`));
  const record = index.find(entry => entry.href === url.pathname);
  assert.equal(record?.title, page.title, page.id + ' search result');
  for (const { anchor } of record.sections) {
    if (anchor) assert.ok(html.includes(`id="${anchor}"`), page.id + ' search anchor ' + anchor);
  }

  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const target = new URL(href.replaceAll('&amp;', '&'), url);
    if (target.href.startsWith(demoUrl)) {
      if (demoDist && !targets.has(target.href)) {
        const path = join(demoDist, decodeURIComponent(target.pathname.slice(demo.pathname.length)));
        const file = isFile(path) ? path : join(path, 'index.html');
        assert.ok(isFile(file), page.id + ' missing demo target ' + href);
        if (target.hash) assert.ok(readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), page.id + ' missing demo anchor ' + href);
        targets.add(target.href);
      }
      continue;
    }
    if (target.origin !== site.origin) continue;
    assert.ok(target.pathname.startsWith(site.pathname), page.id + ' path ' + href);
    const path = join('dist', decodeURIComponent(target.pathname.slice(site.pathname.length)));
    const file = isFile(path) ? path : join(path, 'index.html');
    assert.ok(isFile(file), page.id + ' missing file ' + href);
    if (target.hash) {
      const content = readFileSync(file, 'utf8');
      assert.ok(content.includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), page.id + ' anchor ' + href);
    }
    links++;
  }
}

console.log(`Checked ${docPages.length} documentation pages and ${links} internal links at ${siteUrl}.`);
if (demoDist) console.log('Checked ' + targets.size + ' distinct demo targets.');
