# 路径重定向

文章默认地址为 `/posts/<slug>/`。重命名文件时，可用固定的 `slug` 保持原地址。需要额外入口时，按路径类型设置跳转。

## 目录路径

在 `astro.config.mjs` 的 `defineConfig` 中设置 `redirects`。

```js
redirects: {
  '/notes/': `${site.base.replace(/\/$/, '')}/posts/coast/`,
},
```

部署在 `/blog/` 时，`/blog/notes/` 指向 `/blog/posts/coast/`。GitHub Pages 使用静态 HTML 完成跳转。

## HTML 文件

例如为 `/archives/coast.html` 保留入口，在 `public/archives/coast.html` 中使用相对路径。

```html
<!doctype html>
<html lang="zh-CN">
  <meta charset="utf-8">
  <title>文章跳转</title>
  <meta http-equiv="refresh" content="0;url=../posts/coast/">
  <a href="../posts/coast/">阅读文章</a>
</html>
```

跨域名跳转需要在原域名的托管平台或 CDN 设置。RSS 地址变更应使用 HTTP 重定向。
