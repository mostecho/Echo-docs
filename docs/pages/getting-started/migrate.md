# 迁移博客

先备份旧站的文章、图片、附件和评论数据，并从旧站 sitemap 或文章列表保存一份公开网址。按 [安装](install.md) 从 `Echo-demo` 创建独立的新站目录，先挑一两篇有图片、站内链接或评论的文章验证。

## 找到正文和附件

| 旧站使用的框架或平台 | 去哪里找 | 迁移时检查 |
| --- | --- | --- |
| Hexo | 文章在 `source/_posts/`，草稿在 `source/_drafts/`，图片可能在 `source/` 或文章的同名目录 | 把标签插件语法改成 Markdown 或 Echo 组件。旧链接用到 `abbrlink` 时，可按 [字段转换](../writing/compatibility.md) 保留编号。 |
| Astro | 常见于 `src/content/`。自定义目录看内容集合的加载配置，静态文件通常在 `public/` | MDX 中需要保留的 `import`、组件和样式一起迁移，或用 Echo 的组件替换。 |
| Hugo | 正文通常在 `content/`，图片可能和文章同目录，也可能在 `static/` | 将 TOML 或 JSON 文章头部转为 YAML，改写短代码和图片路径。 |
| Jekyll | 文章通常在 `_posts/`，图片和附件常放在 `assets/` | 日期只写在文件名时，补到 `date`。将正文里的 Liquid 标签改成 Markdown 链接或对应组件。 |
| WordPress | 后台 **工具 → 导出**，图片和附件另行备份 | 将导出的 XML 转成 Markdown，核对图片地址、分类和草稿状态。 |

如果手上已经有 Markdown 或 MDX 文件，直接复制到 `src/content/posts/`。待整理的草稿用 `draft: true`，私密原文留在私有备份中。每篇至少填写 `title` 和 `date`（也可用 `published`）。分类、封面、置顶等按 [字段转换](../writing/compatibility.md) 核对。

## 修改图片和站内链接

复制图片和附件到 `public/`。下面用一张自己的照片和一篇已迁移的文章演示写法。发布到 GitHub Pages 仓库子目录时，主题会自动给这些站内路径加上仓库前缀。

```markdown {1-3}
![海岸](/images/coast.webp)
[下载记录](/files/first-post/notes.pdf)
[查看写作示例](/posts/writing/#文字与清单)
```

上例图片需要放到新站的 `public/images/coast.webp`。文章链接也要换成迁移后实际存在的路径与标题。自己的附件放到 `public/files/first-post/notes.pdf` 后，才能用上面的下载地址。链接需匹配文件名的大小写，文章锚点要按新页面的标题核对。原站的专用语法可改用普通 Markdown 或 [Echo 文章组件](../widgets/blocks.md)。在 [演示文章](/posts/writing/#文字与清单)可以查看标题锚点的实际效果。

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
