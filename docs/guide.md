# Echo 使用文档

用 Echo 写博客，平时只需要编辑 Markdown 文件。第一次建站，先在自己的电脑上打开一个空白博客，再换上头像、写文章，最后发布到网上。

## 快速建站

先安装 [Node.js](https://nodejs.org/) 22.23.4 或更高版本。在存放博客的文件夹里打开终端，复制下面三行。安装器来自 [Echo-demo 项目](https://github.com/mostecho/Echo-demo)，不会带入示例文章和作者资料。

```bash
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog
cd my-blog
npm run dev
```

看到本地地址后，在浏览器中打开它。首页提示“还没有文章”就说明安装成功了。用 pnpm、下载 ZIP 或遇到安装问题，请看[安装详解](pages/getting-started/install.md)。

## 第一次用 Echo

1. **换成自己的资料**。保持预览窗口运行，在 `my-blog` 另开终端，执行 `npm run config`。跟着[配置面板](pages/configuration/panel.md)改站点名、头像和导航。
2. **写出第一篇文章**。运行 `npm run new-post -- hello`，打开 `src/content/posts/hello.md`。按[第一次建站](pages/getting-started/first-blog.md)添加摘要、封面和分类。
3. **让别人也能打开**。先运行 `npm run verify`，确认通过后选择 [GitHub Pages](pages/deployment/github-pages.md) 或[其他静态托管](pages/deployment/hosting.md)。

已有内容可以直接看[迁移博客](pages/getting-started/migrate.md)、[字段转换](pages/writing/compatibility.md)和[旧链接](pages/deployment/old-links.md)。已经在使用 Echo 的站长请按[升级与回退](pages/getting-started/upgrade.md)操作。

## 按功能查找

| 想做什么 | 阅读页面 |
| --- | --- |
| 在浏览器修改主题、检查配置和撤回改动 | [配置面板](pages/configuration/panel.md) |
| 调整首页卡片、轮播和分页 | [首页](pages/pages/home.md) |
| 让首页置顶卡片打开其他网站 | [外链卡片](pages/writing/external.md) |
| 设置文章侧栏和推荐阅读 | [文章页](pages/pages/article.md)、[自定义侧栏](pages/customization/sidebar.md) |
| 添加视频和音乐 | [说说](pages/pages/moments.md) |
| 设置人格卡、技能和经历 | [关于页](pages/pages/about.md) |
| 设置文章列表、归档、分类和标签 | [文章列表](pages/pages/posts.md)、[归档页](pages/pages/archive.md)、[分类页](pages/pages/categories.md)、[标签页](pages/pages/tags.md) |
| 整理连载文章 | [系列页](pages/pages/series.md) |
| 添加友链和留言 | [友链页](pages/pages/friends.md)、[留言板](pages/pages/guestbook.md) |
| 展示照片、工具和建站记录 | [图库页](pages/pages/gallery.md)、[工具页](pages/pages/tools.md)、[时间轴](pages/pages/timeline.md) |
| 插入提示、标签页和折叠内容 | [内容组件](pages/widgets/blocks.md) |
| 展示公式、流程图和图表 | [公式与图表](pages/widgets/charts.md) |
| 接入搜索、评论和统计 | [搜索](pages/services/search.md)、[评论](pages/services/comments.md)、[统计](pages/services/analytics.md) |
| 排查路径和日期问题 | [注意事项](pages/help/notes.md)、[常见问题](pages/help/troubleshooting.md) |

## 对照文章效果

在[文章列表](/posts/)里选一篇示例，或直接打开[写作示例](/posts/writing/)和[组件实演](/posts/components/)。展开“查看写法”即可复制 Markdown。示例里的图片和文章地址属于 Echo-demo，复制到自己博客后记得替换。

按 `Ctrl K`、`⌘ K` 或 `/` 搜索字段和命令。比如输入 `封面`、`sidebar.featured` 或 `pnpm`，用方向键选择结果，按回车跳到对应小节。
