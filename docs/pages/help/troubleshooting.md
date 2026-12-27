# 常见问题

先看终端中第一条报错。用文档搜索输入报错里的关键词，或从本页目录跳到相应步骤。

## Node 版本不满足要求

```bash
node --version
npm --version
```

Node.js 最低版本为 `22.23.4`。更新后重新打开 VS Code 和终端。如果两处的版本不同，在 macOS 或 Linux 运行 `command -v node`，在 Windows 运行 `where.exe node`，对照安装路径。

已安装 nvm 的 macOS 或 Linux 用户可以在博客根目录读取 `.nvmrc`，切换到项目使用的版本。

```bash
nvm install
nvm use
```

如果提示找不到 `package.json`，在终端进入创建好的博客目录或 ZIP 解压目录。Windows PowerShell 若限制运行 `npm.ps1`，可在 VS Code 中切换到命令提示符，或把命令里的 `npm` 换成 `npm.cmd`。

## 安装器找不到或目录非空

- 如果只输入包名后返回 E404，请改用[安装页](../getting-started/install.md)的完整 HTTPS 地址。也能下载 ZIP，解压后运行 `npm install`。
- 本地文件报 `ENOENT` 时检查文件名和路径。用 `pnpm dlx` 执行本地安装包请传绝对路径，也可以在文件所在目录用 `npx ./create-astro-echo.tgz init my-blog --pm pnpm`。
- `init` 不加目录名时写入当前目录，已有安装包或隐藏文件也会阻止创建。可指定一个不存在的子目录。已有博客请看[升级与回退](../getting-started/upgrade.md)。
- 没有找到 pnpm 时先[安装 pnpm](https://pnpm.io/installation)。若文件已经生成，在新站内运行 `pnpm install`。部署提示锁文件过期时，在本地检查依赖改动，运行 `pnpm install` 和 `pnpm run verify`，确认后提交更新的 `pnpm-lock.yaml`。

## npm 安装警告

```bash
npm ci
npm run verify
```

`EBADENGINE` 先检查 Node，原生依赖平台问题应在当前系统重新安装。`deprecated` 需根据具体依赖链判断。可用 `npm explain 包名` 查来源，升级后重新验证，避免直接强制升级破坏锁文件。

- `npm ci` 报 `EUSAGE` 或提示依赖清单不一致时，确认 `package.json` 和 `package-lock.json` 来自同一次提交或同一个安装包。仅当你主动修改了依赖，才需要运行 `npm install` 更新并检查锁文件。
- 安装器已经创建目录但下载失败时，进入该目录重新运行 `npm install`。请保留已生成的文件。
- 提示开发依赖不完整时，运行 `npm ci --include=dev`。如果设置了 `NODE_ENV=production` 或省略开发依赖，可能缺少 TypeScript 和 Vite。
- 开发服务端口被占用时，运行 `npm run dev -- --port 4400`。以终端实际输出的地址为准。
- 清理提示服务正在运行时，先在对应终端按 Ctrl+C。对于通过 Astro 启动的后台服务，可运行 `npm exec -- astro dev stop` 或 `npm exec -- astro preview stop`。如果提示符号链接，先确认链接目标，不要直接删除目标目录。

## npm ci 提示 ENOTEMPTY

如果错误中的 `rmdir` 路径位于 `node_modules/` 下，表示 npm 在清理旧依赖时发现目录仍有内容。先停止开发服务，关闭正在查看该目录的访达或文件管理器窗口，再试一次 `npm ci`。macOS 上可以用 `ls -la` 检查报错目录中是否仍有 `.DS_Store`。

如果仍然失败，把博客根目录中的 `node_modules` 移到项目外的临时位置，保留 `package.json` 和 `package-lock.json`，再回到博客根目录运行以下命令。

```bash
npm ci --include=dev
npm run dev
```

确认页面正常后再处理旧依赖。`node src/lib/echo-cli.mjs clean` 会保留依赖，无法代替这一步。如果错误路径指向文章、配置或其他目录，先核对具体路径，不要套用上述操作。

## 找不到 Astro 或反复出现带编号的副本

遇到 `astro: command not found`、缺少 `typescript` 或 `npm ls --all` 显示大量 `extraneous` 时，先确认在博客根目录，再检查 `package.json` 和 `package-lock.json` 是否来自同一版本。保留锁文件，停止开发服务后运行 `npm ci` 重建依赖，再运行 `npm run verify`。它已经包含类型检查。

如果 `node_modules` 或 `dist` 下反复出现 `src 2`、`dist 2` 等副本，检查工作目录是否正在跨设备同步。建议在不参与同步的目录中开发，用 Git 同步源码和锁文件，每台设备单独安装依赖。迁移前备份未提交的文章、配置和本地 `.env`。源码里有重名文件时先比较内容，避免按文件名批量删除。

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

检查浏览器网络请求和服务允许来源。评论先确认 `PUBLIC_COMMENT_PROVIDER=twikoo` 和环境 ID。网易云使用单曲链接与可用 Meting 接口。流程图请检查构建日志和源码。统计图或乐谱加载失败时，恢复网络后点「重试」。布局变化和加载失败的处理方法见[公式与图表](../widgets/charts.md)。

## 搜索找不到新文章

本地和 Pagefind 重新构建，Algolia 执行 `node scripts/sync-algolia.mjs`。隐藏、草稿和加密正文的搜索范围见 [可见性](../writing/visibility.md)。
