# 字段转换

迁移文章时也要迁移封面。下方的 `/images/arcade.webp` 对应新站的 `public/images/arcade.webp`，可替换成自己的图片。

现有 Markdown / MDX 文章可复制到 `src/content/posts/`。先检查头部字段，再处理正文中原主题的专用语法。

## 字段优先级

| 可用写法 | Echo 处理结果 |
| --- | --- |
| `date` / `published` | 使用 `date`，缺失时使用 `published` |
| `updated` / `lastmod` | 使用 `updated`，缺失时使用 `lastmod` |
| `cover` / `image` | 使用 `cover`，缺失时使用 `image` |
| `category` / `categories` | 使用 `category`，否则读取 `categories` |
| `categories: [前端, Astro]` | 只取第一项“前端”作为主分类 |
| `comments` / `comment` | `comments` 优先，均未填写时开启 |
| `pinned` / `sticky` | 任一为真或非零即置顶，数字 `sticky` 同时作为权重 |
| `slug` / `abbrlink` / 文件路径 | 按此顺序确定地址。把纯数字的 `slug` 写成带引号的字符串 |

`pinned: false` 与 `sticky: 2` 同时存在时仍会置顶。只使用 `sticky: 0` 时保持普通文章。日期、标题、分类等正文头部字段尽量填写有效值，选填字段可以省略。

## 转换例子

```yaml {3-9}
---
title: 字段迁移示例
published: 2026-12-16
lastmod: 2026-12-17
image: /images/arcade.webp
categories: [前端, Astro]
sticky: 3
comments: false
abbrlink: 10086
---
```

也可以整理成下面的写法。第二分类 `Astro` 如果仍要保留，可自行加入标签。

```yaml {3-10}
---
title: 字段迁移示例
date: 2026-12-16
updated: 2026-12-17
cover: /images/arcade.webp
category: 前端
tags: [Astro]       # 手动保留旧站的第二分类
pinned: true
sticky: 3          # 置顶权重 3
comment: false
slug: "10086"      # 地址 /posts/10086/
---
```

`abbrlink` 的数字会转换为字符串。需要保留前导零时写成 `abbrlink: '00123'`。标签使用字符串数组，例如 `tags: ['123', Astro]`。旧主题的 `permalink`、`url`、`aliases` 需要从旧站抄下实际地址，再按 [旧链接](../deployment/old-links.md) 处理。

## 文件名到地址

```text
Hello World.md → /posts/hello-world/
notes/Astro.md → /posts/notes/astro/
手记.md → /posts/手记/

slug: getting-started → /posts/getting-started/
abbrlink: 12345 → /posts/12345/
```

默认文件路径去掉扩展名、转小写、空白转连字符，并移除其他非法符号，子目录保留。自定义 `slug` 建议使用小写字母、数字、连字符，避免空值和重复。

```bash
npm run doctor
# 检查重复地址和头部错误
```

正文、附件和旧站服务的处理步骤见 [迁移博客](../getting-started/migrate.md)。
