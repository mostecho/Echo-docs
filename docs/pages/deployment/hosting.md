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

每次创建博客都会复制一份主题源码。更新时先提交或备份自己的文章、说说、`src/config.ts`、`src/data/`、`src/styles/custom.css`、`public/`、图库原图和本地环境配置。然后在新目录获取新版主题，对照变更合并代码和依赖锁文件。自定义过的源码也需要一起对照。

```bash
npm ci
npm run images # 变更图库原图后运行
npm run verify
```

先在本地检查首页、文章和自定义页面，再提交并部署。若升级修改了已有网址，按 [旧链接](old-links.md) 处理。

