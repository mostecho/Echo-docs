# 静态托管

使用 Netlify、Vercel 或自己的服务器时，先设置公开网址，再构建并发布 `dist/`。GitHub 用户也可以直接使用[内置部署工作流](github-pages.md)。

## 正式构建

```dotenv
# .env 或托管平台构建环境
SITE_URL=https://your-domain.com/
```

先在本地安装依赖并提交锁文件。下面第一行安装依赖，第二行检查并构建网站。

```bash npm
npm ci
npm run verify:production
```

```bash pnpm
pnpm install --frozen-lockfile
pnpm run verify:production
```

正式构建要求有效公开网址，拒绝 localhost、IP 和占位域名。Netlify、Vercel 等平台设置构建命令 `npm run build`、输出目录 `dist`，并配置 `SITE_URL`。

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

## 更新主题

将可信新版解压到旧站旁边，在旧博客根目录运行 `node scripts/upgrade.mjs ../echo-theme` 预检。确认后再使用 `--apply`。完整操作、0.1.0 的首次升级、冲突处理和回退见[升级与回退](../getting-started/upgrade.md)。

升级不会覆盖部署工作流、环境文件和托管平台配置。对照新版发行说明单独核对这些选项。先在本地检查首页、文章和自定义页面，再提交并部署。若升级修改了已有网址，按[旧链接](old-links.md)处理。
