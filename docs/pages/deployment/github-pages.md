# GitHub Pages

主题仓库已包含 `.github/workflows/deploy.yml`，用于发布博客。

## 首次部署

1. 在 GitHub 建一个自己的空仓库，跳过创建 README、许可证和 `.gitignore`，这些文件已经在主题里。
2. 在含 `package.json` 的项目目录提交并推送源码。将下面的用户名和仓库名换成自己的。已有本地仓库可以跳过 `git init`。从克隆开始时，先用 `git remote -v` 检查 `origin`，已有地址时用 `git remote set-url origin <自己的仓库地址>`。
3. 仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。若推送时还没设置 Pages，在 **Actions → Deploy blog to GitHub Pages** 点击 **Run workflow**。
4. 等部署成功后，从 Pages 设置或工作流结果打开站点。

提交前用 `git status --short` 确认本机 `.env`、个人草稿和未公开素材没有被加入。

```bash {6-7}
git init
git add .
git status --short
git commit -m "Create my Echo blog"
git branch -M main
git remote add origin https://github.com/your-name/my-blog.git
git push -u origin main
```

若 Git 要求填写提交身份，先设置 `git config user.name "你的名字"` 和 `git config user.email "你的邮箱"`，再重试提交。认证操作见 [GitHub 的上传指南](https://docs.github.com/en/migrations/importing-source-code/using-the-command-line-to-import-source-code/adding-locally-hosted-code-to-github)。

```text
用户名.github.io 仓库 → https://用户名.github.io/
普通 echo 仓库 → https://用户名.github.io/echo/
```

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
npm run test:content
# 两条命令依次运行，避免共享构建目录发生冲突
```

自定义域名在 GitHub Pages 设置中配置，再按服务要求设置 DNS。正式网址变化后重新构建并更新外部服务的允许来源。
