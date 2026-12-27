# 新建文章

文章放在 `src/content/posts/`，支持 Markdown 和 MDX。下面的命令都在自己的博客根目录运行。

## 创建文件

```bash npm
npm run new-post -- hello --title "我的第一篇文章" --category 随笔
```

```bash pnpm
pnpm run new-post hello --title "我的第一篇文章" --category 随笔
```

命令会生成 `src/content/posts/hello.md`。需要 MDX 草稿时，换一个文件名，在命令末尾加上 `--mdx --draft`。

也可手动在 `src/content/posts/` 下创建 `.md` 或 `.mdx`。头部两个 `---` 之间是 Front Matter。

## 发第一篇时只填这些

下面这份可以直接放进空白的 `hello.md`。如果文件由命令生成，请替换原有内容，避免出现两套头部。日期换成你的实际发布日期。

```markdown
---
title: "周六的散步"
date: 2026-12-16
category: 生活
tags: [散步, 摄影]
description: 从图书馆走到河边的一小时。
---

## 从图书馆出发

今天带了一台旧相机。
```

在浏览器打开 `/posts/hello/`。想保留这个地址时，直接改 `title`，保留文件名。标题里有英文冒号和空格时建议包一对英文引号。分类填一个名字，多个标签用英文逗号分隔。

## 添加照片

把照片放在 `public/images/hello/river.webp`。正文空一行后写 `![傍晚的河边](/images/hello/river.webp)`。想让它同时成为封面，在文章头部结束标记（第二个 `---`）之前增加 `cover: /images/hello/river.webp`。路径从 `/` 开始，省略 `public` 和仓库名。

## 完整字段示例

```yaml {2-3,5}
---
title: 我的第一篇文章        # 必填
date: 2026-12-16             # 必填，兼容字段 published
updated: 2026-12-17          # 可选，最后更新日期
slug: first-post            # 地址 /posts/first-post/，省略用文件路径
description: 介绍这篇文章。  # 列表、搜索和分享摘要
category: 随笔              # 单个主分类，默认“未分类”
tags: [Astro, 学习]          # 多个标签，默认 []
# cover: /images/coast.webp      # public 下的图片或完整网址，省略自动生成封面
lang: zh-CN                 # 本篇 HTML 语言，省略沿用站点
series: 建站入门            # 同名文章组成系列
seriesOrder: 1              # 系列顺序，数字小的先显示
pinned: false               # 首页置顶
sticky: 0                   # 数字越大，置顶排序越靠前
home: true                  # 是否在首页显示
hidden: false               # 是否从公开列表移除
draft: false                # true 仅开发预览显示
# external: https://example.com/ # 可选，改为外链卡片时取消注释，并开启置顶
encrypted: false            # 加密正文，开启时还需 password
# password: "换成自己的密码"
# passwordHint: 密码提示
toc: true                   # 本篇目录，还需全局开启
comment: true               # 本篇评论，还需接入 Twikoo
aside: true                 # 文章侧栏
# sidebarPosts: [hello, notes] # 可选，填本站文章标识。省略沿用全站，[] 隐藏
copyright: true             # 本篇版权声明
random: true                # 是否参加随机文章
---
从这里开始写正文。
```

`title` 和 `date`（或 `published`）必填，其余按需填写。布尔值使用 `true / false`，日期建议使用 `YYYY-MM-DD`。

## 自动摘要

`description` 留空时，公开正文自动提取约 110 个字符。也可用分隔符限定摘要范围。

```markdown
这段介绍会作为摘要来源。

<!-- more -->

这里开始正文的其他内容。
```

加密文章使用固定加密提示摘要。兼容字段的转换见 [字段转换](compatibility.md)，公开范围见 [文章可见性](visibility.md)。首页跳转到其他网站的写法见 [外链卡片](external.md)。
