# 页脚

在[配置面板](panel.md)的「页脚与 404」设置版权年份和运行天数。手动修改时，打开 `src/config.ts`。

## 版权与运行天数

```ts
// footerConfig
startYear: 2026, // 版权年份范围
runtime: true,  // 从 siteConfig.since 计算运行天数
links: [
  { name: '关于', href: '/about/' },
  { name: 'RSS', href: '/rss.xml' },
],
beian: [],      // [{ name: '备案号', href: '查询网址' }]
note: '记录每一次进步。',
poweredBy: true,
theme: { name: 'Echo', href: '' }, // 可补主题仓库网址
license: {
  name: 'Apache-2.0',
  href: 'https://www.apache.org/licenses/LICENSE-2.0',
},
```

文章版权另见 [文章页](../pages/article.md)。

## 搜索与分享信息

```ts
// seoConfig
defaultImage: '/images/share.webp', // 无文章封面时使用，空值不输出图片
twitter: { card: 'summary_large_image', site: '' }, // site 可填 @账号
verification: {
  google: '', // 搜索平台 meta 标签中的 content 值
  bing: '',
  baidu: '',
  yandex: '',
},
jsonLd: true, // WebSite / BlogPosting 结构化数据
robots: { enable: true, disallow: ['/guestbook/'] },
rss: { enable: true, limit: 30 },
sitemap: { enable: true },
```

正式网址由 `SITE_URL` 统一生成，影响 canonical、分享、RSS 和 Sitemap。

`robots.enable: false` 输出禁止抓取规则。`rss.enable: false` 隐藏入口并生成空 RSS。本地预览禁止收录且省略 Sitemap，发布使用 `npm run build`。
