# 旧链接

迁移时尽量保留已有地址。Echo 文章地址是 `/posts/<slug>/`，子目录部署时前面还有仓库名。迁移前保存旧站 sitemap 或文章地址，再做一张旧地址到新地址的对照表。

## 地址相同时保留

```yaml {4}
---
title: 迁移后的文章
date: 2025-08-16
slug: '10086' # 地址 /posts/10086/
---
```

旧站已经使用 `/posts/10086/` 时可以直接保留。若旧站用的是 `/archives/10086.html`，则需要为旧路径设置跳转。还应检查分类、附件和订阅地址。

## 旧地址以斜杠结尾

编辑现有的 `astro.config.mjs`，在 `defineConfig({ ... })` 的第一层加入以下字段。保留其他配置。

```js {3}
// astro.config.mjs → defineConfig({ ... })
redirects: {
  '/old-notes/': `${site.base.replace(/\/$/, '')}/posts/hello/`,
},
```

左侧写旧路径，右侧写新路径。保留右侧的 `site.base` 计算，Echo 会从 `SITE_URL` 取部署前缀。部署在 `/blog/` 时，这个例子从 `/blog/old-notes/` 跳到 `/blog/posts/hello/`。GitHub Pages 上 Astro 会生成跳转用的 HTML。

## 旧地址以 .html 结尾

在 `public/archives/10086.html` 放置一个同名静态文件，保留旧地址的完整文件路径。以下示例中的 `../posts/10086/` 从 `archives/` 返回站点根目录，所以部署在仓库子路径时也适用。目标文章使用上面的 `slug: '10086'`。

```html {6,9}
<!doctype html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <title>文章已迁移</title>
  <meta http-equiv="refresh" content="0;url=../posts/10086/">
  <meta name="robots" content="noindex">
</head>
<body><a href="../posts/10086/">打开新地址</a></body>
</html>
```

如果托管平台支持配置 HTTP 301，也可以在平台上为旧地址设置永久跳转。

## 换域名或仓库路径

如果旧网址的域名或前缀不在新部署的范围内，要在仍能访问旧地址的部署上设置跳转。例如从 `/old-blog/` 搬到 `/new-blog/` 时，继续由旧仓库处理 `/old-blog/` 下的请求。订阅地址也变了时，在支持 HTTP 重定向的旧站或 CDN 为旧 RSS 地址做转发，并在新站公布新的订阅地址。阅读器通常需要 HTTP 重定向才能跟随。

## 验证真实路径

将示例网址换成自己的正式网址。构建后打开旧 URL，确认跳转和目标页面都正常。

```bash
SITE_URL=https://your-name.github.io/blog/ npm run build
SITE_URL=https://your-name.github.io/blog/ node scripts/check-output.mjs
SITE_URL=https://your-name.github.io/blog/ npm run preview
# 在终端显示的地址下打开 /blog/old-notes/ 或 /blog/archives/10086.html
```

Windows PowerShell 的变量写法见 [本地模拟仓库路径](github-pages.md#本地模拟仓库路径)。
