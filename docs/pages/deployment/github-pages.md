# GitHub Pages

Echo 自带 GitHub Pages 工作流。第一次设置好仓库后，向 `main` 分支推送文章就会自动发布。

## 首次部署

在 GitHub 新建空仓库，跳过 README、许可证和 `.gitignore`。在自己的博客根目录打开终端。已有 Git 仓库时跳过第一行。

```bash
git init
git status --short
```

检查待提交的文件，排除私密草稿、未公开素材和本机 `.env`。如果使用 pnpm 11，请提交 `pnpm-lock.yaml` 和 `pnpm-workspace.yaml`。npm 用户提交 `package-lock.json`。一个博客只保留一种包管理器的锁文件。

将下面的 `your-name` 和 `my-blog` 换成刚建好的仓库地址。若 `git remote -v` 已列出 `origin`，请先确认它指向自己的仓库，再跳过设置远程地址的那一行。

```bash {4}
git add .
git commit -m "Create my Echo blog"
git branch -M main
git remote add origin https://github.com/your-name/my-blog.git
git push -u origin main
```

打开仓库的 **Settings → Pages**，将 **Source** 设为 **GitHub Actions**。若首次推送时还没设置 Pages，在 **Actions → Deploy blog to GitHub Pages** 点击 **Run workflow**。部署成功后，从工作流结果打开网站。

若 Git 要求填写提交身份，先设置 `git config user.name "你的名字"` 和 `git config user.email "你的邮箱"`，再重试提交。认证操作见 [GitHub 的上传指南](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)。

```text
用户名.github.io 仓库 → https://用户名.github.io/
普通 echo 仓库 → https://用户名.github.io/echo/
```

新站的 `.github/workflows/deploy.yml` 根据锁文件运行 `npm ci` 或 `pnpm install --frozen-lockfile`。已有站点升级时保留原工作流，切换工具前请核对部署文件。

工作流从 Pages 设置读取 `SITE_URL`，自动生成根路径或仓库子路径，无需修改源码的 `base`。

## 本地模拟仓库路径

```bash
# macOS / Linux
export SITE_URL=https://your-name.github.io/echo/
npm run build
node scripts/check-output.mjs
npm run preview
# 预览时打开终端地址下的 /echo/
```

Windows PowerShell 使用 `$env:SITE_URL = 'https://your-name.github.io/echo/'` 设置地址，然后运行同样的 npm 和 node 命令。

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
```

自定义域名在 GitHub Pages 设置中配置，再按服务要求设置 DNS。正式网址变化后重新构建并更新外部服务的允许来源。

## 以后怎样发布一篇文章

首次部署成功后，仓库和 Pages 设置可以沿用。假设这次写的是 `hello.md`，图片放在 `public/images/hello/`，在自己的博客目录操作。

1. 本地预览文章，确认标题、图片和链接都能打开。需要公开时把 `draft` 改成 `false`。
2. 保存并停止开发服务器，运行 `npm run verify` 或 `pnpm run verify`。有错误时先看输出里的第一个文件名。
3. 执行下面的命令，只暂存这次需要发布的文件。没有图片时跳过第二行。

```bash
git add src/content/posts/hello.md
git add public/images/hello/
git diff --cached --name-only
```

确认文件清单里没有本地设置、私人素材或无关草稿，再提交。

```bash
git commit -m "发布第一篇文章"
git push
```

4. 打开 GitHub 仓库的 **Actions**，找到刚才的提交。构建和部署均成功后，在 Pages 地址末尾加 `posts/hello/`，用新窗口打开。若自定义过 `slug`，按实际地址访问。

## 线上和本地不一样

| 现象 | 优先检查 |
| --- | --- |
| 推送后没有出现新的部署 | 是否推送到了自己仓库的 `main` 分支，Actions 是否启用 |
| 构建成功，部署失败 | Pages 的 Source 是否选了 GitHub Actions，打开失败的部署步骤查看提示 |
| 文章存在，照片不显示 | 在 GitHub 仓库中逐层找到照片，核对大小写、后缀和目录。文章路径示例见[添加照片](../writing/create.md#添加照片) |
| 所有样式或链接都失效 | 检查是否把仓库名重复加进路径，按上面的本地模拟步骤复现 |
| 直接访问文章没问题，首页没有它 | 检查 [文章可见性](../writing/visibility.md)，尤其是 `home` 和 `hidden` |
