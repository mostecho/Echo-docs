# 静态托管

使用 Netlify、Vercel 或自己的服务器时，先设置公开网址，再构建并发布 `dist/`。GitHub 用户也可以直接使用[内置部署工作流](github-pages.md)。

## 正式构建

在「站点与作者 → 发布地址」填写完整网址，例如 `https://your-domain.com/blog/`。也可以直接修改 `src/config.ts`。

```ts
// siteConfig
publicUrl: 'https://your-domain.com/blog/',
```

若托管平台已提供 `SITE_URL`，面板中留空即可。

以下命令按锁文件安装依赖，检查并构建正式站点。

```bash npm
npm ci
npm run verify:production
```

```bash pnpm
pnpm install --frozen-lockfile
pnpm run verify:production
```

正式构建要求有效公开网址，拒绝 localhost、IP 和占位域名。Netlify、Vercel 等平台设置构建命令 `npm run build`、输出目录 `dist`。

构建会先在临时目录生成并检查页面、站内资源、RSS 和搜索。检查通过才替换原有 `dist/`。如果构建命令失败，旧目录可能仍能打开，请以退出状态为准。启用站点地图时使用字面量 `seoConfig.sitemap.enable: true`，关闭时用 `false`。

## 本地预览构建

```bash npm
npm run build -- --local
npm run preview
```

```bash pnpm
pnpm run build --local
pnpm run preview
```

预览构建带 `noindex`，`robots.txt` 禁止抓取且无 Sitemap。上线时重新运行正式构建。
