# Echo 博客主题

Echo 是一款基于 Astro 的个人博客主题。用 Markdown 写文章和说说，在本地配置面板换头像、调配色、整理导航，最后发布为静态网站。

## 从这里开始

1. [安装 Echo](pages/getting-started/install.md)，在电脑上预览自己的空白博客。
2. 打开[配置面板](pages/configuration/panel.md)，换上自己的资料，写下[第一篇文章](pages/getting-started/first-blog.md)。
3. 发布到 [GitHub Pages](pages/deployment/github-pages.md) 或[其他静态托管平台](pages/deployment/hosting.md)。

已有博客？可以直接看[迁移文章与图片](pages/getting-started/migrate.md)或[升级与回退](pages/getting-started/upgrade.md)。

## 主题实景

<!-- preview -->

截图来自 Echo 的[示例文章](/posts/)。新站保留主题和配置，不含示例文章与作者资料。

## 快速建站

安装 [Node.js](https://nodejs.org/) 22.23.4 或更高版本，在准备存放博客的文件夹里打开终端。选择 pnpm 前请先[安装 pnpm](https://pnpm.io/installation)。

```bash npm
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog
cd my-blog
npm run dev
```

```bash pnpm
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog --pm pnpm
cd my-blog
pnpm run dev
```

打开终端显示的地址，通常是 `http://localhost:4331/`。看到「还没有文章」就可以开始写作了。[安装遇到问题？](pages/help/troubleshooting.md)

## 常用入口

| 想做什么 | 去哪里 |
| --- | --- |
| 改首页卡片、置顶文章 | [首页布局](pages/pages/home.md) · [外链卡片](pages/writing/external.md) |
| 添加图片、视频和图表 | [媒体组件](pages/widgets/media.md) · [图表写法](pages/widgets/charts.md) · [组件实演](/posts/components/) |
| 记录日常和个人经历 | [说说](pages/pages/moments.md) · [关于页](pages/pages/about.md) · [图库](pages/pages/gallery.md) |
| 找配置文件或命令 | [目录结构](pages/getting-started/files.md) · [常用命令](pages/getting-started/install.md#常用命令) |
