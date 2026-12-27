# GitHub Pages

内置工作流 `.github/workflows/deploy.yml` 在推送至 `main` 时执行检查、构建和部署。

## 仓库设置

在仓库 **Settings → Pages → Source** 选择 **GitHub Actions**。工作流自动获取 `SITE_URL`，包含仓库路径和自定义域名。

| 仓库 | 站点地址 |
| --- | --- |
| `your-name.github.io` | `https://your-name.github.io/` |
| `blog` | `https://your-name.github.io/blog/` |

npm 项目提交 `package-lock.json`，pnpm 项目提交 `pnpm-lock.yaml` 和 `pnpm-workspace.yaml`。工作流根据锁文件选择安装命令。

<details id="推送源码">
<summary>将本地博客推送到空仓库</summary>

```bash
git init
git add .
git diff --cached --name-only
```

确认暂存区不含私密草稿、未公开素材或本机环境变量。

```bash
git commit -m "Create blog"
git branch -M main
git remote add origin https://github.com/your-name/blog.git
git push -u origin main
```

</details>

## 部署变量

在 **Settings → Secrets and variables → Actions → Variables** 中设置[公开变量](../configuration/environment.md)。站点标题、主题、搜索、评论、音乐和统计参数已接入工作流。自定义变量需在构建步骤的 `env` 中声明。

本地 `.env` 不随部署上传。`ALGOLIA_ADMIN_API_KEY` 仅用于独立的索引同步任务。

## 本地模拟仓库路径

在 `.env` 中设置完整站点地址，含仓库名和末尾斜杠。

```dotenv
SITE_URL=https://your-name.github.io/blog/
```

```bash npm
npm run build
npm run preview
```

```bash pnpm
pnpm run build
pnpm run preview
```

主题为配置和正文中的站内路径自动补全 `/blog/`。自定义组件使用 `sitePath()`，CSS 地址规则见[自定义样式](../customization/styles.md)。

## 部署排查

| 现象 | 检查项 |
| --- | --- |
| 没有部署记录 | 推送分支、Actions 是否启用 |
| Pages 配置失败 | 核对 Source 后在 Actions 重新运行工作流 |
| 样式或图片 404 | 资源文件名大小写、仓库名前缀是否重复 |
| 文章未发布 | [可见性设置](../writing/visibility.md)和本次构建状态 |
