# 站点信息

`src/config.ts` 中的 `siteConfig` 控制站点标识和元数据，`authorConfig` 提供作者资料。两者可在[配置面板](panel.md)的「站点与作者」中调整。

## 名称与网址

```ts {2-4}
// siteConfig
title: env('PUBLIC_BLOG_TITLE', '山海之间'),
subtitle: '沿海散步，偶尔远行。',
description: '南屿的摄影手记、旅行路线与器材笔记。',
publicUrl: '', // 使用 GitHub Pages 自动部署时留空
url: siteHome().href,
lang: 'zh-CN',
since: '2026-01-01',
favicon: '/favicon.svg',
```

| 字段 | 影响范围 |
| --- | --- |
| `title` | 浏览器标题、RSS 和友链资料。`PUBLIC_BLOG_TITLE` 优先 |
| `subtitle` | 首页标题、作者卡和座右铭的备用文字。留空时首页标题只显示站名 |
| `description` | 默认页面摘要、友链、分享信息和 RSS。留空依次取作者简介、副标题、站名 |
| `publicUrl` | 正式发布地址，包含子路径。部署平台的 `SITE_URL` 优先 |
| `url` | 根据发布地址生成，保留 `siteHome().href` |
| `lang` | 页面 HTML 语言。单篇文章的 `lang` 优先 |
| `since` | 页脚运行天数起点，格式 `YYYY-MM-DD` |
| `favicon` | 浏览器图标，默认 `public/favicon.svg` |

如需为 iPhone 和 iPad 单独设置主屏幕图标，在 `public/` 放入 `apple-touch-icon.png`，推荐 180 × 180 像素。构建时会自动识别。

## 作者资料

```ts {2-4}
// authorConfig
name: '南屿',
avatar: '/images/avatar.webp',
bio: '摄影师，住在海边。',
techStack: ['摄影', '旅行', '设计'],
motto: '沿海散步。',
social: [
  { name: 'GitHub', href: 'https://github.com/your-name', icon: 'github', rail: true },
  { name: '邮件', href: 'mailto:you@example.com', icon: 'mail' },
  { name: 'RSS', href: '/rss.xml', icon: 'rss' },
],
```

- **头像**　`avatar` 接受完整网址或 `public/` 下的路径。留空显示昵称首字。导航图标优先取 `navConfig.logo.image`。
- **简介**　`bio` 用于首页和文章侧栏。[关于页](../pages/about.md)可用 `aboutConfig.intro` 单独覆盖。
- **个人标签**　`techStack` 按数组顺序展示，空数组隐藏。
- **社交链接**　首页和关于页展示可见链接，[文章作者卡](../pages/article.md#调整作者卡片)取前三个。`rail: true` 同时显示在导航栏。
