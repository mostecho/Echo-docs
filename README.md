# <img src="public/favicon.svg" width="30" height="30" alt="" /> Echo 文档

Echo 主题的独立文档站，使用 Astro 生成静态页面。配置示例、文件路径和效果链接与 [Echo-demo](https://github.com/mostecho/Echo-demo) 对照维护。

## 本地预览

需要 Node.js 22.23.4 或更高版本。

```bash
npm install
npm run dev
# 打开 http://localhost:4332/
```

也可以在全新检出的目录使用 pnpm 11，依次运行 `pnpm install`、`pnpm run dev`。构建用 `pnpm run build`。文档仓库 CI 使用 npm，请保留 `package-lock.json`，无需提交本地生成的 pnpm 锁文件。

开发和预览默认使用 4332 端口。需要临时换端口时，运行 `npm run dev -- --port 4401`，或在构建后运行 `npm run preview -- --port 4401`。

文档内容在 `docs/`，栏目和顺序在 `scripts/docs.mjs` 的 `docGroups`，布局在 `docs/template.html`，页面样式与交互在 `public/guide.css` 和 `public/guide.js`，搜索索引由 `src/pages/search.json.js` 按小节生成。

用 `npm test` 单独检查文档渲染，`npm run build` 会依次执行测试、静态构建和链接检查。若本地依赖损坏，请保留 `package-lock.json` 并运行 `npm ci` 重新安装。

## 维护教程

- 优先说明配置位置、默认值、选项与约束。把不常用的方案放入带有唯一 `id` 的 `<details>`，首行使用 `<summary>`。搜索结果会定位并展开该小节。
- 相邻的两个命令块分别标记为 `bash npm` 和 `bash pnpm`，即可切换包管理器。普通代码块继续使用原语言名。
- 首页的 `<!-- preview -->` 在构建时替换为主题实景。更新截图请使用演示站，替换 `public/previews/` 下对应的 JPG。桌面比例为 16∶10，手机为竖屏。
- 更新面板字段时，在同级目录准备装好依赖的 Echo-demo 源码。运行 `node scripts/fields.mjs` 从空白主题生成字段索引，`node scripts/fields.mjs --check` 校验索引和安装链接版本。独立构建文档无需主题仓库。

## 地址配置

复制 `.env.example` 为 `.env` 后修改。博客演示站可在另一个终端启动。

```dotenv
# 本地开发时 SITE_URL 可留空，正式构建时填写文档站地址
SITE_URL=https://your-name.github.io/echo-docs/
# 文章和页面的实演链接会跳到此地址
DEMO_URL=https://your-name.github.io/echo/
```

把 `your-name` 和仓库名换成自己的地址，保留末尾斜杠。部署在仓库子路径时，页面、搜索和资源链接会自动添加前缀。

## GitHub Pages

1. 将此目录作为独立仓库提交，默认分支使用 `main`。
2. 在 **Settings → Pages → Source** 选择 **GitHub Actions**。
3. 默认链接到 [Echo 官方演示站](https://mostecho.github.io/Echo-demo/)。使用自己的演示站时，在 **Settings → Secrets and variables → Actions → Variables** 设置 `DEMO_URL`。
4. 推送代码，或在 **Actions** 手动运行部署工作流。

工作流自动读取文档站的 Pages 地址并设置 `SITE_URL`。自定义域名也从 Pages 设置读取。

## 构建

```bash
npm run build
# 自动检查页面、搜索数据、内部链接和锚点，输出到 dist/
npm run preview
# 本地预览上一步的构建结果
```

主题源码单独维护。更新配置字段时，同步修改这里的配置示例和注意事项。

## 联合检查博客示例

如果同级的 Echo-demo 已完成构建并生成安装下载文件，可在文档站构建时设置 `DEMO_DIST=../Echo-demo/dist`。例如在 macOS 或 Linux 上运行 `DEMO_DIST=../Echo-demo/dist npm run build`，会额外核对文章地址、图片路径、下载文件及章节锚点。仅维护文档时可以省略这个变量。
