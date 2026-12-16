# 常见问题

## Node 版本不满足要求

```bash
node --version
command -v node
npm --version
```

最低版本为 `22.23.4`。在 VS Code 集成终端和系统终端分别查看实际路径，统一 shell 的版本管理器初始化。项目的 `.nvmrc` 可供已安装的 nvm 使用。

```bash
nvm install
nvm use
```

如果提示找不到 `package.json`，在终端进入创建好的博客目录或 ZIP 解压目录。Windows PowerShell 若限制运行 `npm.ps1`，可在 VS Code 中切换到命令提示符，或把命令里的 `npm` 换成 `npm.cmd`。

## npm 安装警告

```bash
npm ci
npm run check
npm run verify
```

`EBADENGINE` 先检查 Node，原生依赖平台问题应在当前系统重新安装。`deprecated` 需根据具体依赖链判断。可用 `npm explain 包名` 查来源，升级后重新验证，避免直接强制升级破坏锁文件。

## 文章无法生成

```bash
npm run doctor
```

检查 `title`、`date / published`、YAML 缩进、重复 `slug`，以及文章是否为 `draft: true`。日期值和布尔值按 [文章字段](../writing/create.md) 填写。

## 图片或 GitHub Pages 链接 404

```bash
SITE_URL=https://your-name.github.io/echo/ npm run build
SITE_URL=https://your-name.github.io/echo/ node scripts/check-output.mjs
```

检查文件大小写、图片是否在 `public/`、图库是否生成。自动处理的路径只写一次 `/images/...`，自定义代码使用 `sitePath`。

## 配置改了没变化

检查 `.env` 和部署变量是否覆盖默认值，重启开发服务，线上重新构建。外观默认值还受浏览器已保存的读者选择影响，可在外观面板调整。

## 评论、音乐、图表加载失败

检查浏览器网络请求和服务允许来源。评论先确认 `PUBLIC_COMMENT_PROVIDER=twikoo` 和环境 ID；网易云使用单曲链接与可用 Meting 接口；图表 JSON 去掉注释和尾逗号，流程图检查语法，再点击重试。

## 搜索找不到新文章

本地和 Pagefind 重新构建，Algolia 执行 `npm run search:sync`。隐藏、草稿和加密正文的搜索范围见 [可见性](../writing/visibility.md)。
