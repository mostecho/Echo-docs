# 自定义侧栏

默认侧栏包含文章目录和作者信息。可以为全站指定推荐文章，也可以给单篇文章安排阅读顺序。

## 关闭侧栏的两组推荐

演示站和 0.1.5 起的新站已经默认关闭。已有博客在配置面板的文章设置里清空推荐文章，把最近更新数量设为 `0`。也可以直接修改 `src/data/article.ts` 中 `articleConfig.sidebar` 内的两个字段，保留其余配置。

```ts
featured: [] as string[],
recentLimit: 0,
```

若某一篇仍有推荐，检查它的 Front Matter 是否单独写了 `sidebarPosts`。删除该字段即可跟随全站设置。请保留 `aside: true` 和 `toc: true` 或使用它们的默认值，这样仍能看到目录。文末相关文章由 `articleConfig.related` 控制，404 页的列表在 `src/data/404.ts` 中设置。

## 给所有文章推荐入门教程

以下示例重新启用推荐并展示三篇最近更新。请把演示文章标识换成本站的文章标识，合并到 `src/data/article.ts` 的 `sidebar` 中。

```ts {4-5}
sidebar: {
  author: true,
  info: true,
  featuredTitle: '从这里开始',
  featured: ['writing', 'image-pipeline', 'publish'],
  recentLimit: 3,
},
```

填写文章地址 `/posts/` 后的部分，顺序与显示顺序一致。嵌套文章如 `/posts/notes/astro/`，填写 `notes/astro`。

## 单篇指定阅读顺序

在文章头部添加。

```yaml
sidebarPosts:
  - writing
  - image-pipeline
  - publish
```

此数组整体覆盖全站推荐。重复项、自身、草稿、隐藏文章、外链卡片和不存在的 slug 自动跳过。

```yaml
sidebarPosts: [] # 本篇隐藏推荐阅读，作者、目录和最近更新继续由各自开关控制
```

## 精简侧栏

```ts
// src/data/article.ts → articleConfig
sidebar: {
  author: true,   // 使用 authorConfig.name / avatar / bio 和 siteConfig.subtitle
  info: false,    // 隐藏文章信息卡
  featuredTitle: '推荐阅读',
  featured: [],
  recentLimit: 0, // 隐藏最近更新
},
toc: true,        // 保留目录
```

单篇 `aside: false` 隐藏右侧栏，系列导航移到正文后。作者资料修改见 [站点与作者](../configuration/site.md)。

## 个性内容放在哪里

首页作者胶囊用 `authorConfig.techStack`，首页卡片开关在 `homeConfig.tiles`，关于页的图片卡片、人格卡和经历在 `aboutConfig`。配置见 [首页](../pages/home.md) 和 [关于页](../pages/about.md)。

## 新增自己的侧栏卡片

新建 `src/components/MySidebar.astro`，复制以下内容。

```astro {8,13-15}
---
import { sitePath } from '../lib/paths';
---

<section class="glass focus-dim p-5" aria-label="我的近况">
  <h2 class="mb-3 text-sm font-semibold">我的近况</h2>
  <img
    src={sitePath('/images/coast.webp')}
    alt="最近拍摄的海岸"
    class="mb-3 aspect-video w-full rounded-xl object-cover"
    loading="lazy"
  />
  <p class="text-sm text-fg-2">正在整理旅行照片，也在学习 Astro。</p>
  <a href={sitePath('/gallery/')} class="mt-3 inline-block text-sm text-accent">
    查看我的相册
  </a>
</section>
```

在 `src/pages/posts/[...slug].astro` 顶部的 `---` 内加入导入。

```astro
import MySidebar from '../../components/MySidebar.astro';
```

找到带 `data-post-sidebar` 的 `<aside>`，在目录的 `{toc.length > 0 && (…)}` 之后插入一行。

```astro
<MySidebar />
```

效果是在文章右侧显示图片、近况和相册链接。图片换成 `public/` 中自己的文件，文字直接编辑，链接与图片地址保留 `sitePath()`，它会添加 GitHub Pages 仓库前缀。单篇 `aside: false` 时卡片随侧栏一起隐藏。

保留现有目录的 `data-*` 属性，供滚动高亮使用。若只保留自定义卡片，并关闭所有内建侧栏内容，将文章页原有的 `showAside` 定义替换为下面一行，让单篇 `aside` 字段控制侧栏显示。

```ts
const showAside = post.data.aside;
```
