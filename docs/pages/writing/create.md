# 文章字段

文章保存在 `src/content/posts/`，支持 `.md` 和 `.mdx`。Front Matter 必填标题和发布日期。

## 创建文章

```bash npm
npm run new-post -- coast --title "沿海散步" --category 随笔
```

```bash pnpm
pnpm run new-post coast --title "沿海散步" --category 随笔
```

默认生成 `coast.md`。`--mdx` 使用 MDX，`--draft` 创建草稿。

```yaml {2-3}
---
title: 沿海散步
date: 2026-06-21
description: 从码头走到灯塔的五公里。
category: 随笔
tags: [摄影, 旅行]
cover: /images/coast.webp
---
```

## 内容与排序

| 字段 | 默认行为 |
| --- | --- |
| `slug` | 根据文件相对路径生成[文章地址](compatibility.md) |
| `date`、`updated` | 发布与更新日期。日期按 UTC 展示，仅需日期时使用 `YYYY-MM-DD`。无效日期会阻止构建 |
| `description` | 从正文提取约 110 个字符。可用 `<!-- more -->` 指定摘要边界 |
| `cover` | 省略时自动生成封面，支持本地路径和完整网址 |
| `category`、`tags` | 一个主分类，默认「未分类」。标签为字符串数组，自动去除首尾空格、空项与重复项 |
| `series`、`seriesOrder` | 同名文章归入[系列](../pages/series.md)，序号小的排在前面 |
| `lang` | 沿用站点语言 |

## 展示与访问

| 字段 | 作用 |
| --- | --- |
| `pinned`、`sticky` | [首页置顶](../pages/home.md#文章置顶)与排序权重 |
| `draft`、`hidden`、`home` | [草稿、隐藏和首页可见性](visibility.md) |
| `external` | 将置顶文章设为[外链卡片](external.md) |
| `toc`、`aside` | 控制本篇目录和整个侧栏，默认开启 |
| `sidebarPosts` | 覆盖[全站推荐](../customization/sidebar.md)，空数组隐藏 |
| `comment`、`copyright` | 允许本篇评论与版权声明，受全站开关限制 |
| `random` | 是否参与随机文章，默认开启 |
| `encrypted`、`password`、`passwordHint` | [正文加密](visibility.md)，默认关闭 |

## 图片路径

`public/images/coast.webp` 对应 `/images/coast.webp`，配置和正文共用该路径。

```markdown
![傍晚的海岸](/images/coast.webp)
```
