# 静态托管

## 正式构建

```dotenv
# .env 或托管平台构建环境
SITE_URL=https://your-domain.com/
```

```bash
npm ci
npm run build
# 发布 dist/ 目录
```

正式构建要求有效公开网址，拒绝 localhost、IP 和占位域名。Netlify、Vercel 等平台设置构建命令 `npm run build`、输出目录 `dist`，并配置 `SITE_URL`。

## 本地预览构建

```bash
npm run build:preview
npm run preview
```

预览构建带 `noindex`，`robots.txt` 禁止抓取且无 Sitemap。上线时重新运行正式构建。


## 更新主题

先备份文章、说说、`src/config.ts`、`src/data/`、`custom.css`、`public/` 和图库原图。合并新版源码后安装依赖并验证。

```bash
npm ci
npm run images
npm run verify
```

