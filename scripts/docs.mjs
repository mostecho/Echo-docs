import { hash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { posix } from 'node:path';
import { satteri } from '@astrojs/markdown-satteri';

export const docGroups = [
  ['开始使用', [
    ['index', 'guide.md', '主题介绍'],
    ['getting-started/install', 'pages/getting-started/install.md', '安装 Echo'],
    ['getting-started/first-blog', 'pages/getting-started/first-blog.md', '配置总览'],
    ['getting-started/files', 'pages/getting-started/files.md', '目录结构'],
  ]],
  ['站点配置', [
    ['configuration/panel', 'pages/configuration/panel.md', '配置面板'],
    ['configuration/fields', 'pages/configuration/fields.md', '字段索引'],
    ['configuration/site', 'pages/configuration/site.md', '站点信息'],
    ['configuration/appearance', 'pages/configuration/appearance.md', '外观'],
    ['configuration/navigation', 'pages/configuration/navigation.md', '导航'],
    ['configuration/footer', 'pages/configuration/footer.md', '页脚与收录'],
    ['configuration/environment', 'pages/configuration/environment.md', '环境变量'],
  ]],
  ['写作', [
    ['writing/create', 'pages/writing/create.md', '文章字段'],
    ['writing/markdown', 'pages/writing/markdown.md', 'Markdown 与 MDX'],
    ['writing/visibility', 'pages/writing/visibility.md', '文章可见性'],
    ['writing/external', 'pages/writing/external.md', '外链卡片'],
    ['writing/compatibility', 'pages/writing/compatibility.md', '字段与地址'],
  ]],
  ['外挂标签', [
    ['widgets/blocks', 'pages/widgets/blocks.md', '内容组件'],
    ['widgets/media', 'pages/widgets/media.md', '媒体组件'],
    ['widgets/cards', 'pages/widgets/cards.md', '卡片组件'],
    ['widgets/charts', 'pages/widgets/charts.md', '公式与图表'],
  ]],
  ['博客布局', [
    ['pages/home', 'pages/pages/home.md', '首页'],
    ['pages/article', 'pages/pages/article.md', '文章页'],
    ['pages/posts', 'pages/pages/posts.md', '文章列表'],
    ['pages/archive', 'pages/pages/archive.md', '归档页'],
    ['pages/categories', 'pages/pages/categories.md', '分类页'],
    ['pages/tags', 'pages/pages/tags.md', '标签页'],
    ['pages/series', 'pages/pages/series.md', '系列页'],
  ]],
  ['独立页面', [
    ['pages/moments', 'pages/pages/moments.md', '说说页'],
    ['pages/about', 'pages/pages/about.md', '关于页'],
    ['pages/friends', 'pages/pages/friends.md', '友链页'],
    ['pages/guestbook', 'pages/pages/guestbook.md', '留言板'],
    ['pages/gallery', 'pages/pages/gallery.md', '图库页'],
    ['pages/tools', 'pages/pages/tools.md', '工具页'],
    ['pages/timeline', 'pages/pages/timeline.md', '时间轴'],
    ['pages/404', 'pages/pages/404.md', '404 页'],
  ]],
  ['服务接入', [
    ['services/search', 'pages/services/search.md', '搜索'],
    ['services/comments', 'pages/services/comments.md', '评论'],
    ['services/analytics', 'pages/services/analytics.md', '统计'],
  ]],
  ['自定义', [
    ['customization/styles', 'pages/customization/styles.md', '自定义样式'],
    ['customization/sidebar', 'pages/customization/sidebar.md', '自定义侧栏'],
  ]],
  ['部署', [
    ['deployment/github-pages', 'pages/deployment/github-pages.md', 'GitHub Pages'],
    ['deployment/hosting', 'pages/deployment/hosting.md', '静态托管'],
    ['deployment/old-links', 'pages/deployment/old-links.md', '路径重定向'],
    ['help/troubleshooting', 'pages/help/troubleshooting.md', '常见问题'],
  ]],
];
export const docPages = docGroups.flatMap(([group, items]) =>
  items.map(([id, file, title]) => ({ id, file, title, group }))
);
const escape = value => String(value).replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]
);
const pagePath = id => id === 'index' ? '' : id + '/';
let renderer;
let cached;

/** Reuse Astro's highlighter and mark the code lines listed as {2,4-6}. */
function highlightedLines() {
  return {
    pre(node) {
      const name = this.options.meta?.__raw?.trim();
      if (name === 'npm' || name === 'pnpm') node.properties['data-pm'] = name;
    },
    line(node, number) {
      const ranges = this.options.meta?.__raw?.match(/\{([\d, -]+)\}/)?.[1];
      if (ranges?.split(',').some(range => {
        const [first, last = first] = range.trim().split('-').map(Number);
        return number >= first && number <= last;
      })) this.addClassToHast(node, 'highlighted');
    },
  };
}

function getRenderer() {
  renderer ??= satteri({ features: { smartPunctuation: false } }).createRenderer({
    syntaxHighlight: 'shiki',
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      transformers: [highlightedLines()],
    },
  });
  return renderer;
}

let builtPages;
function loadDocs() {
  // A static build renders every route from the same source snapshot.
  if (import.meta.env?.PROD) return builtPages ??= readDocs();
  return readDocs();
}

async function readDocs() {
  const sources = await Promise.all(docPages.map(async page =>
    ({ ...page, source: await readFile('docs/' + page.file, 'utf8') })
  ));
  // A cached stylesheet, script or search index can otherwise outlive its HTML.
  const [style, script] = await Promise.all(['guide.css', 'guide.js'].map(file => readFile('public/' + file)));
  const rev = content => hash('sha256', content, 'hex').slice(0, 12);
  const assets = { style: rev(style), script: rev(script), search: rev(JSON.stringify(sources)) };
  const key = JSON.stringify(assets);
  if (cached?.key === key) return cached.value;
  const value = (async () => {
    const markdown = await getRenderer();
    const pages = await Promise.all(sources.map(async page => {
      const rendered = await markdown.render(page.source);
      return { ...page, code: rendered.code, headings: rendered.metadata.headings };
    }));
    const byFile = new Map(pages.map(page => [page.file, page]));
    for (const page of pages) {
      for (const [, href] of page.code.matchAll(/href="([^"]*)"/g)) {
        const [path, hash] = href.split('#');
        const target = path ? byFile.get(posix.normalize(posix.join(posix.dirname(page.file), path))) : page;
        if (path.endsWith('.md') && !target) throw new Error('找不到文档 ' + href + '，来源 ' + page.file);
        if (target && hash && !target.headings.some(heading => heading.slug === decodeURIComponent(hash)))
          throw new Error('文档锚点不存在 ' + href + '，来源 ' + page.file);
      }
    }
    return { pages, assets };
  })();
  cached = { key, value };
  return value;
}

function preview(origin) {
  const views = [
    ['home', '首页', '首页的置顶文章、作者卡与分类'],
    ['article', '文章', '深色模式下的文章封面、正文和侧栏'],
    ['about', '关于', '关于页的个人简介与生涯时间轴'],
    ['mobile', '手机', '手机上的深色首页和导航'],
  ];
  const links = views.map(([key, label, alt], i) =>
    `<a href="${new URL('previews/' + key + '.jpg', origin).pathname}" data-alt="${alt}" data-view="${key}"` +
    (i === 0 ? ' aria-current="true"' : '') + '>' + label + '</a>'
  ).join('');
  const home = new URL('previews/home.jpg', origin).pathname;
  return `<section class="preview" aria-label="主题实景">
    <div class="view-bar"><div class="views">${links}</div>
      <button type="button" class="zoom" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m16 16 5 5M7 10h6M10 7v6"/></svg>放大</button>
    </div>
    <a class="shot" href="${home}"><img src="${home}" width="1360" height="850" alt="${views[0][2]}"></a>
    <dialog class="lightbox" aria-label="主题实景大图"><button type="button" aria-label="关闭大图">×</button><img alt=""></dialog>
  </section>`;
}

export async function renderDocs({ page: id = 'index', siteUrl = '', demoUrl = 'https://mostecho.github.io/Echo-demo/', local = false } = {}) {
  const { pages, assets } = await loadDocs();
  const index = pages.findIndex(page => page.id === id);
  if (index < 0) throw new Error('找不到文档页面 ' + id);
  const page = pages[index];
  const template = await readFile('docs/template.html', 'utf8');
  const origin = siteUrl || 'http://localhost:4332/';
  const demo = new URL(demoUrl);
  const hrefFor = target => new URL(pagePath(target), origin).pathname;
  const byFile = new Map(pages.map(entry => [entry.file, entry.id]));
  const code = page.code.replace(/href="([^"]*)"/g, (attribute, href) => {
    const [path, hash] = href.split('#');
    const target = byFile.get(posix.normalize(posix.join(posix.dirname(page.file), path)));
    if (target) return 'href="' + hrefFor(target) + (hash ? '#' + hash : '') + '"';
    if (path.startsWith('/') && !path.startsWith('//')) {
      return 'href="' + escape(new URL(demo.pathname.replace(/\/$/, '') + href, demo).href) + '"';
    }
    return attribute;
  });
  const nav = docGroups.map(([group, items]) =>
    '<details open><summary>' + escape(group) + '</summary>' + items.map(([target, , title]) =>
      '<a href="' + hrefFor(target) + '"' + (id === target ? ' aria-current="page"' : '') + '>' + escape(title) + '</a>'
    ).join('') + '</details>'
  ).join('');
  const section = id === 'getting-started/first-blog' ? 'configuration' : id.split('/')[0];
  const shortcuts = [
    ['指南', 'index', ['index', 'getting-started', 'help']],
    ['配置', 'getting-started/first-blog', ['configuration', 'pages', 'services', 'customization']],
    ['写作', 'writing/create', ['writing', 'widgets']],
    ['部署', 'deployment/github-pages', ['deployment']],
  ].map(([title, dest, sections]) =>
    '<a href="' + hrefFor(dest) + '"' + (sections.includes(section) ? ' aria-current="true"' : '') + '>' + title + '</a>'
  ).join('');
  const outline = page.headings.filter(heading => heading.depth === 2 || (heading.depth === 3 && id !== 'configuration/fields')).map(heading =>
    '<a class="depth-' + heading.depth + '" href="#' + heading.slug + '">' + escape(heading.text) + '</a>'
  ).join('');
  const adjacent = [pages[index - 1], pages[index + 1]].map((entry, i) => entry
    ? '<a href="' + hrefFor(entry.id) + '"><span>' + (i ? '下一页' : '上一页') + '</span>' + escape(entry.title) + '</a>'
    : '<span></span>'
  ).join('');
  const description = plain(page.code.match(/<p>([\s\S]*?)<\/p>/)?.[1] ?? page.title).slice(0, 145);
  const metadata = [
    '<link rel="stylesheet" href="' + new URL('guide.css', origin).pathname + '?v=' + assets.style + '">',
    '<script defer src="' + new URL('guide.js', origin).pathname + '?v=' + assets.script + '"></script>',
    '<meta name="description" content="' + escape(description) + '">',
    '<link rel="icon" type="image/svg+xml" href="' + new URL('favicon.svg', origin).pathname + '">',
    '<link rel="apple-touch-icon" sizes="180x180" href="' + new URL('apple-touch-icon.png', origin).pathname + '">',
    '<link rel="canonical" href="' + new URL(pagePath(id), origin).href + '">',
    ...(local ? ['<meta name="robots" content="noindex, nofollow">'] : []),
  ].join('\n');
  const slots = {
    layout: id === 'index' ? 'intro' : id === 'configuration/fields' ? 'fields' : 'guide',
    title: escape(page.title + ' · Echo 文档'),
    metadata, brand: hrefFor('index'), navigation: nav, outline, adjacent, shortcuts,
    wordmark: new URL('echo.svg', origin).pathname,
    github: new URL('github.svg', origin).pathname,
    source: 'https://github.com/mostecho/Echo-docs/edit/main/docs/' + page.file,
    guide: code.replace('<!-- preview -->', () => preview(origin)),
    'search-url': new URL('search.json', origin).pathname + '?v=' + assets.search,
    'mobile-outline': outline ? '<details class="mobile-outline"><summary>本页内容</summary><nav aria-label="本页内容">' + outline + '</nav></details>' : '',
  };
  return template.replace(/<!-- ([\w-]+) -->/g, (match, name) => slots[name] ?? match);
}

// Index the actual rendered sections. Headings inside fenced examples must never
// become navigation targets, and code examples should be searchable as text.
function plain(html) {
  const entities = { amp: '&', quot: '"', lt: '<', gt: '>', apos: "'", '#39': "'" };
  return html.replace(/<\/(?:p|li|td|th|pre|summary|h[1-6])>/g, ' ')
    .replace(/<[^>]+>/g, '').replace(/&(amp|lt|gt|quot|apos|#39);/g, (_, key) => entities[key])
    .replace(/\s+/g, ' ').trim();
}

export async function buildSearch(siteUrl) {
  const { pages } = await loadDocs();
  return pages.map(({ id, title, group, code }) => {
    const sections = code.split(/(?=<(?:h[23]|details) id=")/).map(part => {
      const match = part.match(/^<h[23] id="([^"]+)">([\s\S]+?)<\/h[23]>/)
        ?? part.match(/^<details id="([^"]+)">\s*<summary>(.*?)<\/summary>/);
      return {
        anchor: match?.[1] ?? '',
        heading: match ? plain(match[2]) : '',
        text: plain(part.slice(match?.[0].length ?? 0)),
      };
    });
    return { title, group, href: new URL(pagePath(id), siteUrl).pathname, sections };
  });
}
