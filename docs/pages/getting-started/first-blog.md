# 第一次建站

完成 [安装](install.md) 后，在含 `package.json` 的目录操作。写文章只需要改 Markdown 文件。

## 换成自己的资料

运行 `npm run setup` 可设置站点名、作者、简介和主色。按回车保留当前值。要改头像，把图片放到 `public/avatar.webp`，在 `src/config.ts` 找到 `authorConfig`，替换其中的 `avatar` 字段。

```ts {2}
// src/config.ts → authorConfig
avatar: '/avatar.webp', // 对应 public/avatar.webp
```

主页、关于页等各有自己的配置，位置见 [目录结构](files.md)。

## 写第一篇文章

```bash {1}
npm run new-post -- hello --title "你好，Echo" --category 随笔
npm run dev
```

打开 `src/content/posts/hello.md`，可以直接替换为以下内容。

```markdown {2-3,5}
---
title: 你好，Echo
date: 2026-12-16 # 换成文章发布日期
category: 随笔
tags: [Astro, 随笔]
---

这是我的第一篇文章。
```

保存后，在浏览器打开 `http://localhost:4331/posts/hello/`。如果终端显示其他地址，使用那个地址并加上 `/posts/hello/`。更多字段见 [新建文章](../writing/create.md)。

## 清理示例

- 保留刚创建的文章，按需删除 `src/content/posts/` 中的示例文件。首页文档外链对应 `echo-docs.md`。
- 删除 `src/content/moments/` 中不需要的示例说说，替换 `src/data/about.ts` 等页面中的示例资料。在 `src/config.ts` 的 `authorConfig.social` 中可以替换或删除演示站的 GitHub 链接。
- 删除 `public/demo/` 之前，先替换头像、封面和示例图片的引用。VS Code 全局搜索 `/demo/` 可找到使用位置。
- 删掉示例文章后，可在 `src/data/article.ts` 的 `sidebar.featured` 中换成自己的文章地址标识，例如 `['hello']`。

## 检查并发布

```bash
npm run verify # 检查配置、类型、测试和本地预览产物
```

通过后按 [GitHub Pages](../deployment/github-pages.md) 上传源码并部署。本站已有工作流，仓库启用 GitHub Actions 后即可用它构建。
