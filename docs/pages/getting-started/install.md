# 安装

第一次使用 Echo，准备一个空目录或还不存在的目录名。新站包含完整主题源码，不带演示文章、说说或照片。已有站点请看[升级与回退](upgrade.md)，其他博客迁入请看[迁移博客](migrate.md)。

## 检查 Node.js

安装 [Node.js](https://nodejs.org/) **22.23.4 或更高版本**，推荐满足要求的 LTS 版本。npm 和 npx 随 Node.js 提供。想用 pnpm 的话，请先[安装 pnpm](https://pnpm.io/installation)，本文使用 pnpm 11。

```bash
node --version
npm --version
```

使用 pnpm 时也检查 `pnpm --version`。在实际运行项目的终端检查版本。如果 VS Code 显示的版本较旧，见 [Node 版本问题](../help/troubleshooting.md#node-版本不满足要求)。

## 创建博客

选择一种方式即可。推荐直接运行官方安装器，安装包由 Echo-demo 的 GitHub Pages 工作流在通过测试后生成。不需要注册 npm 账号，也不用下载演示站。

### 使用安装器

新建一个用于存放项目的文件夹，在 VS Code 中打开，选择菜单“终端 → 新建终端”。如果你在桌面的 `Blogs` 文件夹运行下面的命令，博客会出现在 `Blogs/my-blog`。请勿把个人博客放在演示源码或文档仓库里面。

**使用 npm**

```bash
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog
cd my-blog
npm run dev
```

**使用 pnpm 11**

```bash
npx https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz init my-blog --pm pnpm
cd my-blog
pnpm run dev
```

如果 npx 提示要安装 `create-astro-echo`，先核对上方的官方地址。确认后输入 `y` 并回车。第二组命令用 npx 启动安装器，博客依赖交给 pnpm 安装。

默认地址是 `http://localhost:4331/`，以终端实际显示为准。你现在可以[写第一篇文章](first-blog.md)。需要关闭预览时，回到终端按 `Ctrl+C`。下次打开 `my-blog` 文件夹，只需运行 `npm run dev` 或 `pnpm run dev`。

### 先下载安装包

也可以下载 [create-astro-echo.tgz](https://mostecho.github.io/Echo-demo/downloads/create-astro-echo.tgz) 和 [SHA256 校验值](https://mostecho.github.io/Echo-demo/downloads/SHA256SUMS)。在安装包所在目录运行 `npx ./create-astro-echo.tgz init my-blog`。用 pnpm 可在末尾加 `--pm pnpm`。这种方式仍需要联网安装项目依赖。

如果从其他目录启动 npx，文件路径前加 `file:`，例如 `npx file:../create-astro-echo.tgz init`。使用 `pnpm dlx` 执行本地包需要绝对路径，例如 macOS 或 Linux 可运行 `pnpm dlx "$PWD/create-astro-echo.tgz" init my-blog`。

### 从源码创建

克隆 [Echo-demo](https://github.com/mostecho/Echo-demo) 得到带示例的演示站。已下载 [源码压缩包](https://github.com/mostecho/Echo-demo/archive/refs/heads/main.zip) 时，解压后进入含 `package.json` 的目录从第三行开始。

```bash {4}
git clone https://github.com/mostecho/Echo-demo.git
cd Echo-demo
npm install
npm run create -- ../my-blog
cd ../my-blog
npm run dev
```

第三行安装生成模板的工具，第四行在同级目录创建独立博客并安装依赖。使用支持 `init` 的源码时，要创建 pnpm 博客，可把第四行改成 `npm run create -- init ../my-blog --pm pnpm`，最后用 `pnpm run dev`。也可以在全新克隆中依次用 `pnpm install`、`pnpm run create init ../my-blog`。请在 `my-blog` 初始化自己的 Git 仓库，演示站可以单独保留用于对照[示例文章](/posts/components/)。

### 使用独立 ZIP

下载[空白主题 echo-theme.zip](https://mostecho.github.io/Echo-demo/downloads/echo-theme.zip)，解压后在含 `package.json` 和 `echo-theme.json` 的目录执行以下命令。GitHub 自动生成的 Source code 和 Code → Download ZIP 属于上一节的演示源码。

```bash
npm install
npm run dev
```

## 安装选项

| 场景 | 做法 |
| --- | --- |
| 在现有空目录初始化 | 安装包放在上一级目录，运行 `npx file:../create-astro-echo.tgz init` |
| 指定包管理器 | 加上 `--pm npm` 或 `--pm pnpm`，默认跟随 npx 或 pnpm dlx |
| 仅生成源码 | 在命令末尾加 `--no-install`，稍后进入博客目录运行对应的 `install` |
| 下载依赖中断 | 进入已生成的目录执行 `npm install` 或 `pnpm install`，不要重跑 `init` |
| 目标非空 | 换个目录，安装器会保留原文件，包括隐藏文件 |

## npm install 和 npm ci 怎么选

| 场景 | npm | pnpm |
| --- | --- | --- |
| 本地首次安装、主动调整依赖 | `npm install` | `pnpm install` |
| 部署、严格复现已提交的依赖 | `npm ci` | `pnpm install --frozen-lockfile` |
| 只修改文章或主题配置 | `npm run dev` | `pnpm run dev` |

`npm install` 在锁定版本满足项目要求时沿用它，依赖要求变动时可更新锁文件。`npm ci` 要求锁文件存在且与依赖清单一致，会先删除已有的 `node_modules/`，不会改写锁文件。适合自动构建或需要干净重装的时候。详见 [npm install](https://docs.npmjs.com/cli/v11/commands/npm-install/)、[npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci/) 和 [pnpm install](https://pnpm.io/cli/install)。

每个博客选一种包管理器。提交 `package.json` 和对应的锁文件，npm 用 `package-lock.json`，pnpm 用 `pnpm-lock.yaml` 并保留 `pnpm-workspace.yaml`。若使用 `--no-install`，在第一次部署前先完成本地安装并提交锁文件。

## 确认安装结果

- 安装阶段的 `prepare` 会显示 Echo 版本、仓库和启动命令。版本来自 `echo-theme.json`。终端较窄、自动构建或禁用安装脚本时输出可能精简或省略。
- `src/content/posts/` 和 `src/content/moments/` 里只有 `.gitkeep`，空集合提示不影响启动。图库、友链、工具和时间轴默认关闭，设置位置见[目录结构](files.md)。
- 如果提示 `Missing script: "create"`，请回到 Echo-demo 源码目录。生成的博客不含建站工具。其他问题见[常见问题](../help/troubleshooting.md)。

## 本地预览

开发服务支持保存后自动刷新。按 `Ctrl+C` 停止服务。若默认端口被占用，运行 `npm run dev -- --port 4400` 或 `pnpm run dev --port 4400`，打开 `http://localhost:4400/`。正式网址在[部署](../deployment/hosting.md)时设置。

## 常用命令

| 目的 | npm | pnpm |
| --- | --- | --- |
| 打开[配置面板](../configuration/panel.md) | `npm run config` | `pnpm run config` |
| 启动写作环境 | `npm run dev` | `pnpm run dev` |
| 创建文章 | `npm run new-post -- hello` | `pnpm run new-post hello` |
| 配置体检 | `npm run doctor` | `pnpm run doctor` |
| 完整检查和本地构建 | `npm run verify` | `pnpm run verify` |
| 仅构建本地预览 | `npm run build -- --local` | `pnpm run build --local` |
| 预览上一次构建 | `npm run preview` | `pnpm run preview` |
| 正式构建，需设置 `SITE_URL` | `npm run build` | `pnpm run build` |

## 旧命令与维护工具

从 0.1.13 开始，日常操作用上面的命令即可。少用的维护工具可以直接交给 Node 运行，npm 和 pnpm 用户的写法相同。升级后若有自己编写的自动任务，检查是否用过左栏命令。

| 旧命令 | 当前写法 | 用途 |
| --- | --- | --- |
| `npm run setup` | `node scripts/setup.mjs` | 在终端设置站点信息，也可使用配置面板 |
| `npm run clean` | `node src/lib/echo-cli.mjs clean` | 清理本地构建和缓存 |
| `npm run images` | `node scripts/optimize-images.mjs` | 添加原图后更新[图库](../pages/gallery.md) |
| `npm run search:sync` | `node scripts/sync-algolia.mjs` | 仅在配置 Algolia 后同步索引 |
| `npm run theme:upgrade -- ../echo-theme` | `node scripts/upgrade.mjs ../echo-theme` | 预检[主题升级](upgrade.md) |

清理前先停止开发和预览服务。清理只会移除 `dist/`、`.astro/`、`node_modules/.astro/` 和 `node_modules/.vite/`，不会清除文章、配置、依赖、安装包或升级备份。清理后可以直接启动开发服务，静态预览前需要重新构建。

迁移旧脚本时，将 `npm run build:preview` 改为 `npm run build -- --local`，将 `npm run check` 改为 `npm exec -- astro check`。部署流程仍可使用 `npm run verify:production`。

接下来可以[写第一篇文章](first-blog.md)，也可以[迁移已有博客](migrate.md)。
