# 外链卡片

让首页置顶卡片直接打开文档站、项目主页等外部网站。卡片使用文章文件配置，点击后在新窗口打开链接。

## 新建卡片

新建 `src/content/posts/site-link.md`，复制以下内容。

```yaml {6-7}
---
title: Echo 使用文档                  # 卡片标题，必填
date: 2026-12-16                      # 必填，权重相同时按发布时间排序
description: 安装、配置、写作与部署。 # 卡片摘要，建议填写
cover: /demo/signal.webp              # 封面，省略自动生成
sticky: 10                           # 非零数值开启置顶，数值越大越靠前
external: https://mostecho.github.io/Echo-docs/ # 完整 HTTP/HTTPS 地址
category: 文档                       # 卡片左上角的分类文字
home: true                           # false 隐藏卡片，默认 true
hidden: false                        # true 隐藏卡片，默认 false
draft: false                         # true 仅开发预览可见
---
```

效果与演示站首页的“Echo 使用文档”卡片相同。外链卡片展示封面、分类、标题和摘要，省略阅读时间、字数、日期和标签。正文可以留空，未填写 `description` 时会从正文提取摘要。

## 显示规则

- `sticky: 10` 会自动开启置顶，也可使用 `pinned: true`，默认权重为 1。同权重按发布时间从新到旧排列。
- 卡片需要开启置顶、`home: true`、`hidden: false`。草稿仅在 `npm run dev` 中显示。
- 外链卡片仅出现在首页置顶区，首页文章数、分类和标签统计仅计算站内文章。
- 外链卡片无站内文章页，也不加入文章列表、归档、分类、标签、系列、搜索、RSS、Sitemap、随机文章、侧栏推荐和上下篇。

## 注意事项

- 将 `external` 换成目标网页的完整地址。相对路径、邮件地址和其他协议无法通过配置校验。
- 填写 `external` 后，如果未开启置顶，卡片会从公开列表中消失。请同时设置 `sticky` 或 `pinned`。
- 恢复为站内文章时，删除 `external` 字段，补充正文。文章地址仍由 `slug`、`abbrlink` 或文件路径决定。
- 文档站地址与博客演示站地址分别填写。卡片的目标地址填写文档网址时，文档站的 `DEMO_URL` 仍应填写博客演示站网址。

首页轮播和分页设置见 [首页](../pages/home.md)，其他字段见 [新建文章](create.md)。
