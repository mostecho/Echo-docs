# 文章迁移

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
| `slug` / `abbrlink` / 文件路径 | 按此顺序确定地址 |

空字符串也属于已填写值，建议直接删除不使用的别名。`pinned: false` 与 `sticky: 2` 同时存在时仍会置顶。`sticky: 0` 本身不触发置顶。

## 转换例子

```yaml
# 原文章可以保留的兼容写法
title: 字段迁移示例
published: 2026-12-16
lastmod: 2026-12-17
image: /demo/arcade.webp
categories: [前端, Astro]
sticky: 3
comments: false
abbrlink: 10086
```

效果等同于下面的主要字段与排序结果。

```yaml
title: 字段迁移示例
date: 2026-12-16
updated: 2026-12-17
cover: /demo/arcade.webp
category: 前端
pinned: true
sticky: 3          # 置顶权重 3
comment: false
slug: "10086"      # 地址 /posts/10086/
```

`abbrlink` 的数字会转换为字符串。正文中的 Hexo 标签需按 [文章组件](../widgets/blocks.md) 改写。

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

改地址后，旧链接需自行设置重定向。实际例子见 [兼容字段演示](/posts/compatibility-demo/)。
