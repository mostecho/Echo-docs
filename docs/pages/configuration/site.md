# 站点信息

编辑 `src/config.ts` 中对应对象。

## 站点信息

```ts {2-4}
// siteConfig
title: env('PUBLIC_BLOG_TITLE', 'Echo'), // 站点、浏览器、RSS 标题
subtitle: '记录学习和生活。',
description: '分享文章、作品和日常。', // 搜索与分享摘要
url: siteHome().href,                  // 保留，由 SITE_URL 生成
lang: 'zh-CN',                         // HTML 语言，也可填 en
since: '2026-01-01',                   // 运行天数起点
favicon: '/favicon.svg',               // public/favicon.svg
```

正式地址在 `.env` 填写。仓库子路径一起写入，末尾保留斜杠。

```dotenv
SITE_URL=https://your-name.github.io/echo/
PUBLIC_BLOG_TITLE=Echo
# PUBLIC_BLOG_TITLE 优先于 title 的默认字符串
```

## 作者资料

```ts {2-4}
// authorConfig
name: 'Echo',
avatar: '/avatar.webp',              // 空字符串显示名字首字
bio: '正在学习 Astro，喜欢记录。',   // 首页和文章侧栏简介
techStack: ['Astro', '摄影', '阅读'], // [] 隐藏首页胶囊
location: '',                       // 供自定义组件读取
motto: '慢慢写，认真记录。',         // 关于页姓名下方文字
social: [
  { name: 'GitHub', href: 'https://github.com/mostecho/Echo-demo', icon: 'github' },
  // { name: '邮件', href: 'mailto:you@example.com', icon: 'mail' },
  { name: 'RSS', href: '/rss.xml', icon: 'rss', rail: true },
],
```

社交链接显示在首页作者卡和关于页，`rail: true` 同时显示在导航栏。`location` 目前只提供数据。

演示站的 GitHub 图标链接到主题仓库。创建自己的博客后，可以把这条链接的 `href` 换成你的 GitHub 主页或自己的项目地址。

查看 [首页](/) 和 [关于页](/about/)。技能、经历、人格卡见 [关于页配置](../pages/about.md)。
