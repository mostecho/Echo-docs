# 第一次建站

完成 [安装](install.md) 后，在含 `package.json` 的目录操作。写文章只需要改 Markdown 文件。

## 先认清两个终端

| 窗口 | 运行什么 | 什么时候关闭 |
| --- | --- | --- |
| 预览窗口 | `npm run dev` | 写作期间保持运行，结束时按 `Ctrl+C` |
| 操作窗口 | `npm run config` 或新建文章的命令 | 配置保存完按 `Ctrl+C` 退出面板，就能继续输入下一条命令 |

两个窗口都在同一个博客目录打开。如果安装时已经启动了预览，直接保留那个窗口即可。在 VS Code 里点终端区域的加号可以再开一个终端。

## 换成自己的资料

你可以先在 [配置面板](../configuration/panel.md) 修改作者资料、头像、配色和社交链接。若不想使用面板，运行 `node scripts/setup.mjs` 可设置站点名、作者、简介和主色。按回车保留当前值。要改头像，把图片放到 `public/avatar.webp`，在 `src/config.ts` 找到 `authorConfig`，替换其中的 `avatar` 字段。头像暂时留空时，主题会显示名字首字。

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

使用 pnpm 时改用下面这组命令。传递文章参数时省去 npm 的 `--` 分隔符。

```bash
pnpm run new-post hello --title "你好，Echo" --category 随笔
pnpm run dev
```

如果已运行开发服务，另开终端只执行第一行。创建命令会保护同名文章。已有 `hello.md` 时，直接编辑原文件，或换一个新文件名。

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

## 让第一篇文章出现在首页

1. 保存后打开首页和文章列表。想把它放到首页大卡片，在文章头部加 `pinned: true`。如果有 `home: false` 或 `hidden: true`，先移除。正式构建会略过 `draft: true` 的文章。
2. 想加照片，先把照片放到 `public/images/hello/sea.webp`，再在正文写 `![海面](/images/hello/sea.webp)`。没有图片时可省略 `cover`。
3. 在正文空行后粘贴下面的内容，保存后应出现带标题的提示框。更多实例可以在[互动文章](/posts/components/)里试用。复制演示内容时记得换掉示例图片和文章链接。

```markdown
:::tip[这篇文章的第一条提示]

按 **Ctrl + F** 可以在本页查找文字。

:::
```

4. 有多篇文章后，可在 `src/data/article.ts` 的 `sidebar.featured` 填写想推荐的文章标识，例如 `['hello']`。侧栏会跳过当前文章。
5. 在 `src/config.ts` 核对 `siteConfig.since` 和 `footerConfig.startYear`。初始值取自模板生成日期，可以改为自己的建站日期和年份。

如果首页出现了整套演示文章，先检查终端是否仍在 `Echo-demo` 目录。新站在旁边的 `my-blog`，可以按 `Ctrl+C` 停掉演示站，再在新目录启动。已经在旧版写过文章的用户请先备份并按[升级流程](upgrade.md)操作。

## 检查并发布

```bash
npm run verify # 检查配置、类型、测试和本地预览产物
```

通过后按 [GitHub Pages](../deployment/github-pages.md) 上传源码并部署。本站已有工作流，仓库启用 GitHub Actions 后即可用它构建。
