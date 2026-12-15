# GitHub Pages

主题仓库已包含 `.github/workflows/deploy.yml`，用于发布博客。

## 首次部署

1. 将主题源码放入自己的 GitHub 仓库。
2. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。
3. 推送到 `main` 分支，或在 **Actions** 手动运行部署工作流。
4. 等待部署任务成功，打开 Pages 给出的地址。

```text
用户名.github.io 仓库 → https://用户名.github.io/
普通 echo 仓库 → https://用户名.github.io/echo/
```

工作流从 Pages 设置读取 `SITE_URL`，自动生成根路径或仓库子路径，无需修改源码的 `base`。

## 本地模拟仓库路径

```bash
SITE_URL=https://your-name.github.io/echo/ npm run build
SITE_URL=https://your-name.github.io/echo/ node scripts/check-output.mjs
SITE_URL=https://your-name.github.io/echo/ npm run preview
# 预览时打开终端地址下的 /echo/
```

替换 `your-name` 和 `echo`。检查脚本会验证图片、链接、canonical 和 RSS。

## 配置部署变量

仓库 **Settings → Secrets and variables → Actions → Variables** 可填写现有工作流使用的公开配置。

```dotenv
PUBLIC_BLOG_TITLE=Echo
PUBLIC_BLOG_THEME=system
PUBLIC_SEARCH_PROVIDER=local
PUBLIC_COMMENT_PROVIDER=none
PUBLIC_TWIKOO_ENV_ID=
PUBLIC_UMAMI_ID=
PUBLIC_UMAMI_SRC=https://cloud.umami.is/script.js
```

Algolia 公开变量也已接入。新增其他环境变量时，在构建步骤的 `env` 中显式传入。

```yaml
# .github/workflows/deploy.yml → Check and build... → env
PUBLIC_METING_API: ${{ vars.PUBLIC_METING_API }}
PUBLIC_GA4_ID: ${{ vars.PUBLIC_GA4_ID }}
```

不要把 `ALGOLIA_ADMIN_API_KEY` 加到前端公开变量中。

## 发布前检查

```bash
npm run verify
npm run test:content
# 两条命令依次运行，避免共享构建目录发生冲突
```

自定义域名在 GitHub Pages 设置中配置，再按服务要求设置 DNS。正式网址变化后重新构建并更新外部服务的允许来源。
