# 迁移博客

先备份旧站的文章、图片、附件和评论数据，并从旧站 sitemap 或文章列表保存一份公开网址。按 [安装](install.md) 创建一个独立的 Echo 项目，先挑一两篇有图片、站内链接或评论的文章验证。

## 找到正文和附件

| 旧站 | 常见位置 | 需要处理的内容 |
| --- | --- | --- |
| Hexo / Solitude | `source/_posts/`、`source/` | 同名附件目录、Hexo 标签插件、`<!-- more -->` 摘要 |
| Astro 主题（如 Fuwari、Shirone） | `src/content/` 或独立内容目录、`public/` | 文章集合路径、MDX 导入和主题专用组件 |
| Hugo | `content/`、`static/` | 把 TOML 或 JSON 头部整理成 YAML，处理同目录资源和 shortcode |
| Jekyll | `_posts/`、`assets/` | 从日期文件名补齐 `date`，替换 Liquid 标签和模板 |
| WordPress 等 CMS | 先导出 Markdown，再整理附件 | 检查导出的头部、媒体地址、草稿和私密内容 |

复制文章到 `src/content/posts/`，正文使用 `.md` 或 `.mdx`。待整理的草稿用 `draft: true`，私密原文留在私有备份中。每篇至少填写 `title` 和 `date`（也可用 `published`）。分类、封面、置顶等按 [字段转换](../writing/compatibility.md) 核对。

## 修改图片和站内链接

复制图片和附件到 `public/`。文章图片和内部链接可用以下写法，发布到 GitHub Pages 仓库子目录时，主题会自动加上仓库前缀。

```markdown {1-3}
![湖面](/images/first-post/lake.jpg)
[下载记录](/files/first-post/notes.pdf)
[阅读第二篇](/posts/second-post/#准备工作)
```

上例图片对应 `public/images/first-post/lake.jpg`，附件对应 `public/files/first-post/notes.pdf`。链接里写文件实际的大小写，文章锚点要按新页面的标题检查。旧主题的专用语法可改用普通 Markdown 或 [Echo 文章组件](../widgets/blocks.md)。MDX 中导入的自定义组件和样式需要一起迁移，或改写为 Echo 已支持的等价写法。

## 重新填写站点配置

按照 [站点信息](../configuration/site.md)、[导航](../configuration/navigation.md) 和各页面配置重新填写名字、头像、菜单、友链或关于页。配置原有服务时，先核对新地址和原数据的关联方式。

- **评论** · Echo 使用 Twikoo，可连接原有实例。它用页面路径关联评论，包含部署子路径和末尾斜杠。路径改变时，先备份并核对旧评论是否需要在后端重新映射。其他评论系统的数据需要单独迁移。见 [评论](../services/comments.md)。
- **搜索** · 本地搜索和 Pagefind 会重新构建索引。继续使用 Algolia 时，按 [搜索](../services/search.md) 配置并同步。
- **域名和订阅** · 按 [旧链接](../deployment/old-links.md) 核对文章、RSS、附件和域名。先用临时部署验证，再切换旧站域名。

## 切站前检查

```bash
npm run doctor  # 定位缺少字段、重复地址、封面文件等问题
npm run verify  # 检查类型、测试和构建出的站内链接
```

检查新旧网址各一遍，再确认图片、分类、评论、搜索和 RSS。保留旧站备份，等跳转和数据验证通过后再下线旧部署。
